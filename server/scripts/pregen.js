// One-off: writes every piece of reading text the app needs, once, with the Message Batches API.
// The app then builds readings from these pieces (src/assemble.js) and never calls Claude.
//
// What is written: one request per card × upright/reversed × tone × area of life.
// Each answer holds the card's text for every position role it can take in that area
// (the positions of spreads.js share roles: "what helps" and "what you can do" are both
// `advice`), plus the pieces the whole reading is built from: title, gist, a line for the
// reading, plan steps, if/then lines, things to avoid, the step for today, and a tip.
//
//   node --env-file=.env scripts/pregen.js estimate             # free: counts tokens, prints the cost
//   node --env-file=.env scripts/pregen.js sample --n 3         # a few live calls (cents), prints the text and real tokens
//   node --env-file=.env scripts/pregen.js submit --yes         # creates the batch (this is the spend)
//   node --env-file=.env scripts/pregen.js status
//   node --env-file=.env scripts/pregen.js collect              # downloads, checks, writes texts/<tone>.json
//   node --env-file=.env scripts/pregen.js submit --missing --yes   # only the requests that failed or were rejected
//
// Options: --tones gentle,direct (default) | gentle,direct,default   --model claude-opus-5-5   --only major_00,cups_09

import Anthropic from '@anthropic-ai/sdk';
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { DECK } from '../src/deck.js';
import { AREAS } from '../src/spreads.js';
import { failsCheck } from '../src/reading.js';

const here = path.dirname(fileURLToPath(import.meta.url));
export const TEXTS_DIR = path.join(here, '..', 'texts');
const STATE = path.join(TEXTS_DIR, 'pregen-batch.json');

// ---------- what is asked ----------

export const ALL_TONES = ['gentle', 'direct', 'default'];
export const AREA_KEYS = ['general', ...Object.keys(AREAS)];

const ROLE_TEXT = {
  situation: 'the heart of it: what is going on now',
  past: 'what led here',
  obstacle: 'what is in the way, often from the inside',
  advice: 'what helps, what they can do',
  outcome: 'where it goes if nothing changes (use "might" or "could")',
  theme: 'the theme of a stretch of time (today, a week, a month, a year); it is also "your card for today"',
  segment: 'the note for one slice of a longer plan (one day, one week or one month); never name a day or a month',
  area: 'what this part of life holds in the time ahead',
  area_advice: 'their move in this part of life: one thing to do with this card',
};

// The roles each area needs. "general" covers a question with no topic, no question at all,
// and the theme and time slices of a planner; a life area covers a question with a topic and
// the two area cards of a planner.
export const ROLES = {
  general: ['situation', 'past', 'obstacle', 'advice', 'outcome', 'theme', 'segment'],
  area: ['situation', 'past', 'obstacle', 'advice', 'outcome', 'area', 'area_advice'],
};
export const rolesFor = (area) => (area === 'general' ? ROLES.general : ROLES.area);

// The pieces of the whole reading, beside the role texts.
const PIECES = {
  title: 'a title for a reading led by this card: the answer in 2 to 5 plain words, like "Stay, for now" or "Say it once"',
  gist: 'the whole reading in one plain sentence under 20 words, as if this card leads it',
  together: 'one sentence under 22 words on what this card adds when read with other cards; start with the card\'s name',
  plan_1: 'a first concrete step, under 15 words, no number',
  plan_2: 'a second concrete step that follows the first, under 15 words, no number',
  plan_3: 'a third concrete step, under 15 words, no number',
  if_then_1: 'one line "If …, …": a thing that might happen or a feeling, then what to do; under 18 words',
  if_then_2: 'a second, different "If …, …" line, under 18 words',
  avoid_1: 'one concrete thing not to do, under 12 words, no "Avoid" at the start',
  avoid_2: 'a second, different thing not to do, under 12 words',
  do: 'one small thing to do today, under 15 words',
};
const TIP = 'one concrete tip for this part of life over the time ahead, one sentence under 20 words';

export function fieldsFor(area) {
  const f = {};
  for (const r of rolesFor(area)) f[`role_${r}`] = `the card in the position "${ROLE_TEXT[r]}": what it means for them, 1 or 2 short sentences, under 30 words`;
  Object.assign(f, PIECES);
  if (area !== 'general') f.tip = TIP;
  return f;
}

const schemaFor = (area) => {
  const keys = Object.keys(fieldsFor(area));
  return { type: 'object', properties: Object.fromEntries(keys.map((k) => [k, { type: 'string' }])), required: keys, additionalProperties: false };
};

const SYSTEM = `You write the text of a tarot app, ahead of time. The app later puts readings together from your pieces, so every piece must stand on its own.

Who reads it: people on a phone, often in a second language. They may have written a question you will never see, or none.

Write simply. This matters most:
- Short sentences, at most 15 words each. Everyday words a 12-year-old knows.
- Say it straight. No poetry, no metaphors, no "energy", no "invites you to", no "the universe", no tarot jargon (no suits, majors, arcana, "reversed" in the text).
- Speak to the person as "you". Start with the point. Never pad.
- Be concrete for the part of life you are given: name real things in it (a talk, a bill, a shift at work, a friend's message), not abstractions.

How to read (think it, don't write it):
- A reversed card means the thing is blocked, held inside, or not ready yet. Never "the opposite" or a bad omen.
- A court card can be a person in their life or a side of themselves.
- An outcome is where things go if nothing changes; their choices can change it.

Rules that always hold:
- This is for reflection, not fate. Their choices stay theirs. No certain predictions: say "might" or "could".
- Never give health, legal or money advice, and never mention death, illness or pregnancy.
- Never guess or describe how the person feels.
- Never name another card, a person's name, a day of the week or a month.
- Pieces will be mixed with pieces about other cards, so do not say "this card" or "as above"; name the card where the instructions say so.
- Write in English.

Answer with the JSON object only.`;

const TONE_LINE = {
  gentle: 'Tone: gentle. Soft and warm, still clear and concrete.',
  direct: 'Tone: plain. Say it plainly and briefly, still kind.',
  default: 'Tone: warm and clear.',
};

const AREA_LINE = (area) => (area === 'general'
  ? 'Part of life: none given. Write for life in general and for today; it must fit someone who asked nothing, or asked something you cannot see.'
  : `Part of life: ${AREAS[area]}. Every piece is about this part of life.`);

export function userPrompt(card, reversed, tone, area) {
  const fields = fieldsFor(area);
  return [
    `Card: ${card.name}${reversed ? ', reversed' : ''}. Traditional meaning: ${reversed ? card.reversed : card.upright}.`,
    AREA_LINE(area),
    TONE_LINE[tone],
    '',
    'Write these pieces:',
    ...Object.entries(fields).map(([k, v]) => `- ${k}: ${v}`),
  ].join('\n');
}

export const customId = (cardId, reversed, tone, area) => `${cardId}-${reversed ? 'rev' : 'up'}-${tone}-${area}`;
export const parseId = (id) => { const [cardId, o, tone, area] = id.split('-'); return { cardId, reversed: o === 'rev', tone, area }; };

function paramsFor(card, reversed, tone, area, model) {
  return {
    model,
    max_tokens: 4000,
    output_config: { effort: 'low', format: { type: 'json_schema', schema: schemaFor(area) } },
    system: [{ type: 'text', text: SYSTEM, cache_control: { type: 'ephemeral' } }],
    messages: [{ role: 'user', content: userPrompt(card, reversed, tone, area) }],
  };
}

function allRequests({ tones, model, only }) {
  const cards = only ? DECK.filter((c) => only.includes(c.id)) : DECK;
  const out = [];
  for (const card of cards) for (const reversed of [false, true]) for (const tone of tones) for (const area of AREA_KEYS) {
    out.push({ custom_id: customId(card.id, reversed, tone, area), params: paramsFor(card, reversed, tone, area, model) });
  }
  return out;
}

// ---------- checks on an answer ----------

const words = (s) => s.trim().split(/\s+/).filter(Boolean).length;
const LIMITS = { title: 6, gist: 24, together: 26, plan_1: 17, plan_2: 17, plan_3: 17, if_then_1: 21, if_then_2: 21, avoid_1: 14, avoid_2: 14, do: 17, tip: 24 };
const OTHER_CARD = new RegExp(`\\b(${DECK.map((c) => c.name).join('|')})\\b`);
const BANNED = /\b(energy|energies|universe|(card|cards|it|this) invites you|arcana|reversed|death|dying|illness|pregnan\w*|monday|tuesday|wednesday|thursday|friday|saturday|sunday|january|february|march|april|june|july|august|september|october|november|december)\b/i;

// Returns a list of problems; empty means the answer can ship.
export function problemsWith(data, { cardId, area }) {
  const own = DECK.find((c) => c.id === cardId).name;
  const out = [];
  for (const k of Object.keys(fieldsFor(area))) {
    const v = data?.[k];
    if (typeof v !== 'string' || !v.trim()) { out.push(`${k}: empty`); continue; }
    if (failsCheck(v)) out.push(`${k}: a certain prediction or advice`);
    // The card may name itself, "reversed" included ("Death reversed adds …").
    const rest = v.replace(new RegExp(`(${own}|${own.replace(/^The /, '')})(,? reversed)?`, 'g'), '');
    if (BANNED.test(rest)) out.push(`${k}: "${rest.match(BANNED)[0]}"`);
    const other = rest.match(OTHER_CARD);
    if (other) out.push(`${k}: names ${other[0]}`);
    const max = k.startsWith('role_') ? 34 : LIMITS[k];
    if (max && words(v) > max) out.push(`${k}: ${words(v)} words`);
  }
  if (data?.together && !data.together.includes(own.replace(/^The /, ''))) out.push('together: does not name the card');
  return out;
}

// ---------- cost ----------

// Batch prices, half the standard list price ($ per million tokens), from the pricing table of 3 Nov 2026.
const PRICE = {
  'claude-opus-5-5': { in: 2.0, out: 10.0 },
  'claude-sonnet-5-5': { in: 1.0, out: 5.0 },
};

// Output per answer: the visible JSON is counted from a written example of the right length; thinking
// at low effort is a guess until `sample` measures it, so the estimate shows a range.
const THINKING = { low: 150, high: 800 };

async function estimate({ client, tones, model, only }) {
  const reqs = allRequests({ tones, model, only });
  const general = reqs.find((r) => r.custom_id.endsWith('-general'));
  const area = reqs.find((r) => !r.custom_id.endsWith('-general'));
  const count = async (r) => (await client.messages.countTokens({ model, system: r.params.system, messages: r.params.messages, output_config: r.params.output_config })).input_tokens;
  const inGeneral = await count(general);
  const inArea = await count(area);
  const exampleOut = async (a) => {
    const text = JSON.stringify(Object.fromEntries(Object.keys(fieldsFor(a)).map((k) => [k, 'word '.repeat(k.startsWith('role_') ? 24 : (LIMITS[k] ?? 14) - 3).trim()])));
    return (await client.messages.countTokens({ model, messages: [{ role: 'user', content: text }] })).input_tokens - 8;
  };
  const outGeneral = await exampleOut('general');
  const outArea = await exampleOut('love');
  const n = reqs.length;
  const nGeneral = reqs.filter((r) => r.custom_id.endsWith('-general')).length;
  const nArea = n - nGeneral;
  const input = nGeneral * inGeneral + nArea * inArea;
  const visible = nGeneral * outGeneral + nArea * outArea;
  const lines = [
    `Requests: ${n} (${only ? only.length : DECK.length} cards × 2 × ${tones.length} tone${tones.length > 1 ? 's' : ''} [${tones.join(', ')}] × ${AREA_KEYS.length} areas)`,
    `Input: ${inGeneral}–${inArea} tokens a request, ${(input / 1e6).toFixed(2)}M in all (counted with count_tokens; the system prompt is too short to cache, so it is counted in full)`,
    `Output: ~${outGeneral}–${outArea} tokens of text a request, plus thinking at low effort (${THINKING.low}–${THINKING.high} assumed)`,
    '',
  ];
  for (const [m, p] of Object.entries(PRICE)) {
    const cost = (th) => (input * p.in + (visible + n * th) * p.out) / 1e6;
    lines.push(`${m.padEnd(18)} batch: $${cost(THINKING.low).toFixed(0)} – $${cost(THINKING.high).toFixed(0)}${m === model ? '   ← the model this run uses' : ''}`);
  }
  lines.push('', 'Size of the result: about ' + Math.round((n * (outGeneral + outArea) / 2) * 4.2 / 1e6 * 10) / 10 + ' MB of JSON before gzip.');
  return lines.join('\n');
}

// ---------- results ----------

function readState() { return existsSync(STATE) ? JSON.parse(readFileSync(STATE, 'utf8')) : { batches: [] }; }
function writeState(s) { mkdirSync(TEXTS_DIR, { recursive: true }); writeFileSync(STATE, `${JSON.stringify(s, null, 2)}\n`); }

const tonePath = (tone) => path.join(TEXTS_DIR, `${tone}.json`);
function readTexts(tone) {
  return existsSync(tonePath(tone)) ? JSON.parse(readFileSync(tonePath(tone), 'utf8')) : { tone, cards: {} };
}

// texts/<tone>.json: { tone, model, written, cards: { <cardId>: { up: { <area>: { role_…, title, … } }, rev: { … } } } }
function store(all, { cardId, reversed, tone, area }, data, model) {
  const t = (all[tone] ??= readTexts(tone));
  t.model = model;
  t.written = new Date().toISOString().slice(0, 10);
  const o = reversed ? 'rev' : 'up';
  ((t.cards[cardId] ??= {})[o] ??= {})[area] = data;
}

function textOf(message) {
  if (message.stop_reason === 'refusal') return { error: 'refused' };
  if (message.stop_reason === 'max_tokens') return { error: 'cut off at max_tokens' };
  const text = message.content.find((b) => b.type === 'text')?.text;
  try { return { data: JSON.parse(text) }; } catch { return { error: 'not JSON' }; }
}

async function collect({ client }) {
  const state = readState();
  const all = {};
  const report = { written: 0, rejected: {}, failed: {} };
  const usage = { input: 0, output: 0 };
  for (const b of state.batches) {
    const batch = await client.messages.batches.retrieve(b.id);
    if (batch.processing_status !== 'ended') { console.log(`${b.id} is still ${batch.processing_status}; collect again later.`); return; }
    for await (const r of await client.messages.batches.results(b.id)) {
      const id = parseId(r.custom_id);
      if (r.result.type !== 'succeeded') { report.failed[r.custom_id] = r.result.type; continue; }
      const m = r.result.message;
      usage.input += m.usage.input_tokens + (m.usage.cache_read_input_tokens ?? 0) + (m.usage.cache_creation_input_tokens ?? 0);
      usage.output += m.usage.output_tokens;
      const { data, error } = textOf(m);
      if (error) { report.failed[r.custom_id] = error; continue; }
      const problems = problemsWith(data, id);
      if (problems.length) { report.rejected[r.custom_id] = problems; continue; }
      store(all, id, data, m.model);
      delete report.failed[r.custom_id];
      delete report.rejected[r.custom_id]; // a later resend replaces an earlier rejection
      report.written++;
    }
  }
  for (const [tone, t] of Object.entries(all)) writeFileSync(tonePath(tone), `${JSON.stringify(t)}\n`);
  writeFileSync(path.join(TEXTS_DIR, 'pregen-report.json'), `${JSON.stringify({ ...report, usage }, null, 2)}\n`);
  console.log(`Written: ${report.written}. Rejected by the checks: ${Object.keys(report.rejected).length}. Failed: ${Object.keys(report.failed).length}.`);
  console.log(`Tokens: ${usage.input} in, ${usage.output} out. Details in texts/pregen-report.json. Rerun the gaps with: submit --missing --yes`);
}

function missing(reqs, tones) {
  const have = new Set();
  for (const tone of tones) {
    for (const [cardId, os] of Object.entries(readTexts(tone).cards)) {
      for (const [o, areas] of Object.entries(os)) for (const area of Object.keys(areas)) have.add(customId(cardId, o === 'rev', tone, area));
    }
  }
  return reqs.filter((r) => !have.has(r.custom_id));
}

// ---------- main ----------

const arg = (name, fallback) => { const i = process.argv.indexOf(`--${name}`); return i === -1 ? fallback : process.argv[i + 1]; };
const flag = (name) => process.argv.includes(`--${name}`);

async function main() {
  const cmd = process.argv[2] ?? 'estimate';
  const tones = arg('tones', 'gentle,direct').split(',');
  if (tones.some((t) => !ALL_TONES.includes(t))) throw new Error(`--tones must be from ${ALL_TONES.join(', ')}`);
  const model = arg('model', 'claude-opus-5-5');
  const only = arg('only', null)?.split(',') ?? null;
  const client = new Anthropic();

  if (cmd === 'estimate') {
    console.log(await estimate({ client, tones, model, only }));
  } else if (cmd === 'sample') {
    // Live calls at the standard price (no batch discount), so a few cost cents.
    const n = Number(arg('n', 3));
    const reqs = allRequests({ tones, model, only });
    const picks = Array.from({ length: n }, (_, i) => reqs[Math.floor((i + 0.5) * reqs.length / n)]);
    for (const r of picks) {
      const m = await client.messages.create(r.params);
      const { data, error } = textOf(m);
      console.log(`\n=== ${r.custom_id}  (${m.usage.input_tokens} in, ${m.usage.output_tokens} out)`);
      if (error) { console.log(error); continue; }
      for (const [k, v] of Object.entries(data)) console.log(`${k.padEnd(18)} ${v}`);
      const p = problemsWith(data, parseId(r.custom_id));
      if (p.length) console.log('PROBLEMS:', p.join('; '));
    }
  } else if (cmd === 'submit') {
    let reqs = allRequests({ tones, model, only });
    if (flag('missing')) reqs = missing(reqs, tones);
    console.log(await estimate({ client, tones, model, only }));
    console.log(`\nThis submits ${reqs.length} requests.`);
    if (!flag('yes')) { console.log('Nothing sent. Add --yes to submit.'); return; }
    if (!reqs.length) return;
    const batch = await client.messages.batches.create({ requests: reqs });
    const state = readState();
    state.batches.push({ id: batch.id, requests: reqs.length, model, tones, created: new Date().toISOString() });
    writeState(state);
    console.log(`Batch ${batch.id} created. Check with: status`);
  } else if (cmd === 'status') {
    for (const b of readState().batches) {
      const s = await client.messages.batches.retrieve(b.id);
      console.log(b.id, s.processing_status, JSON.stringify(s.request_counts));
    }
  } else if (cmd === 'collect') {
    await collect({ client });
  } else {
    throw new Error(`unknown command ${cmd}`);
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch((err) => { console.error(err.message); process.exit(1); });
}
