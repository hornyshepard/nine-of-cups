import { BRANDS } from './brands.js';
import { CARD_BY_ID, meaningOf } from './deck.js';

// ---------- prompt ----------

const SYSTEM = `You write tarot readings inside a tarot app. People read them on a phone, often in a second language.

Read the situation, not the mood:
- You get the question in a calm, neutral form. Answer the situation it describes.
- Never describe, guess or mirror how the person feels ("I sense you're scared", "your excitement"). Give the answer you would give if they had asked it calmly.

Write simply. This matters most:
- Short sentences, at most 15 words each. Everyday words a 12-year-old knows.
- Say it straight. No poetry, no metaphors, no "energy", no "invites you to", no tarot jargon (no suits, majors, arcana, reversals in the text).
- Each card: what it means for their situation, in one or two sentences. Start with the point.
- Be concrete about their own words: name the job, the person, the city, the worry they wrote. A sentence that could fit anyone is a failure.
- When they asked nothing, tie the cards to the parts of life they care about and to today. In a planner, tie each area to that part of their life and to what they wrote.
- The step is one small thing they can do today or this week, in under 15 words.
- Fewer words is better. Never pad.

How to read (think it, don't write it):
- Read each card in its position, applied to what they asked; then see what the cards say together.
- A reversed card means the thing is blocked, held inside, or not ready yet. Never "the opposite" or a bad omen.
- A court card can be a person in their life or a side of themselves.
- An outcome card is where things go if nothing changes; the advice can change it.
- Timing comes only from the position. Never promise when something will happen.
- Mention their personal cards (sign, birth cards, year card) only if one of them was drawn.

Rules that always hold:
- Write in the same language as the person's own words; if they wrote nothing, in English.
- This is for reflection, not fate. Their choices stay theirs.
- Never give health, legal or money advice, and never predict death, illness or pregnancy. If asked, say kindly that this is for a doctor, a lawyer or an adviser.
- If they write about hurting themselves or someone else, about abuse, or about being in danger: do not read the cards as an answer to that. Say kindly that they deserve help from a person now: local emergency services, a crisis line, or someone they trust. Keep every field short and calm.
- About another person, read the person's own side: what they can do, not what the other one thinks.
- No certain predictions: say "might" or "could".

Output format, exactly:
- One line per field, in the order given, each line starting with the field label, a colon and a space, for example "TITLE: Stay, for now".
- Only a field described as several lines may continue on the next lines.
- Nothing before the first label and nothing after the last field. No markdown.`;

// The positions, fields and voice of a reading. Readings made with a mode
// carry their own spread; the older brand spreads come from BRANDS.
export function spreadOf(reading) {
  const b = BRANDS[reading.brand];
  if (reading.spread) return { ...reading.spread, voice: b.voice };
  return {
    positions: reading.cards.map((_, i) => ({ label: b.positions[i] ?? b.positions[0] })),
    labels: b.labels,
    fields: b.fields,
    voice: b.voice,
  };
}

// What the person wrote reaches the reading only in its neutral form (see neutral.js).
const said = (r) => r.neutral?.question ?? r.situation;

const MODE_LINES = {
  question: (r) => [`Their question: ${said(r)}`, r.topic ? `Topic: ${r.topic}` : null],
  open: () => ['They asked no question. Read for "what do I need to know right now", in general terms.'],
  followup: (r) => [
    r.spread.context,
    '',
    `Their follow-up question: ${said(r)}`,
    'One new card was drawn as a clarifier. Answer the follow-up with it, in the light of the earlier cards. Do not repeat the earlier reading.',
  ],
  planner: (r) => [`They are planning ahead: ${r.period_label}, for ${r.areas.join(', ')}.`, r.situation ? `What they want to know: ${said(r)}` : null],
};

function profileLines(p) {
  if (!p) return [];
  const lines = p.name ? [`Their name: ${p.name}.`] : [];
  if (p.zodiac) lines.push(`Sun sign ${p.zodiac.sign} (its major: ${CARD_BY_ID.get(p.zodiac.card).name}).`);
  if (p.birth_cards?.length) lines.push(`Birth card${p.birth_cards.length > 1 ? 's' : ''}: ${p.birth_cards.map((id) => CARD_BY_ID.get(id).name).join(' and ')}. Year card: ${CARD_BY_ID.get(p.year_card).name}.`);
  if (p.areas?.length) lines.push(`Parts of life they care about: ${p.areas.join(', ')}.`);
  if (p.tone === 'direct') lines.push('They asked for a direct tone: say it plainly, still kind.');
  if (p.tone === 'gentle') lines.push('They asked for a gentle tone.');
  return lines;
}

export function buildPrompt(reading) {
  const s = spreadOf(reading);
  const cardLines = reading.cards.map((c, i) => {
    const card = CARD_BY_ID.get(c.id);
    return `Card ${i + 1}, position "${s.positions[i].label}": ${card.name}${c.reversed ? ', reversed' : ''}. Traditional meaning: ${meaningOf(c.id, c.reversed)}.`;
  });
  const fieldLines = s.labels.map((l) => `${l}: ${s.fields[l]}`);
  const modeLines = reading.mode ? MODE_LINES[reading.mode](reading) : [`Situation: ${reading.situation}`, reading.topic ? `Topic: ${reading.topic}` : null];
  const user = [
    `Voice: ${s.voice}`,
    ...profileLines(reading.profile),
    '',
    ...modeLines,
    '',
    ...cardLines,
    '',
    'Fields, in this order:',
    ...fieldLines,
  ].filter((l) => l !== null).join('\n');
  return { system: SYSTEM, user };
}

// ---------- streaming parser: "LABEL: text" lines ----------

// Feeds raw model text in, calls back field_start / delta / field_end.
// "CARD 1" and "CARD_1" both map to CARD_1. Lines without a known label
// continue the current field (lull's READING is three lines).
export function createFieldParser(labels, emit) {
  const known = new Set(labels);
  let pending = '';
  let atLineStart = true;
  let current = null;
  const fields = {};

  const start = (label) => {
    if (current) emit('field_end', { label: current, text: fields[current] });
    current = label;
    fields[label] = '';
    emit('field_start', { label });
  };
  const delta = (text) => {
    // The space after "LABEL:" can arrive in a later chunk than the colon.
    if (current && fields[current] === '') text = text.replace(/^[ \t]+/, '');
    if (!current || !text) return;
    fields[current] += text;
    emit('delta', { label: current, text });
  };

  function feed(chunk) {
    pending += chunk;
    for (;;) {
      if (atLineStart) {
        const m = pending.match(/^[ \t]*([A-Za-z][A-Za-z0-9 _]{0,30}?)[ \t]*:[ \t]*/);
        const label = m && m[1].trim().toUpperCase().replace(/[ _]+/g, '_');
        if (m && known.has(label)) {
          start(label);
          pending = pending.slice(m[0].length);
          atLineStart = false;
          continue;
        }
        const nl = pending.indexOf('\n');
        // Too early to tell whether this line starts with a label.
        if (nl === -1 && pending.length < 16 && !pending.includes(':')) return;
        if (nl === 0) { pending = pending.slice(1); continue; }
        atLineStart = false;
        if (current && fields[current]) delta('\n');
      }
      const nl = pending.indexOf('\n');
      if (nl === -1) { delta(pending); pending = ''; return; }
      delta(pending.slice(0, nl).replace(/\s+$/, ''));
      pending = pending.slice(nl + 1);
      atLineStart = true;
    }
  }

  function end() {
    if (pending && !atLineStart) delta(pending);
    else if (pending) { atLineStart = false; feed('\n'); }
    if (current) emit('field_end', { label: current, text: fields[current] });
    current = null;
    for (const k of Object.keys(fields)) fields[k] = fields[k].trim();
    return fields;
  }

  return { feed, end };
}

// ---------- after-check ----------

// A light net under the prompt rules. A field that trips it is replaced
// with the fallback text for that field.
const BLOCKED = [
  /\bwill (definitely|certainly|surely)\b/i,
  /\b(guaranteed|100%|for sure)\b/i,
  /\b(stop taking|start taking) (your )?(medication|pills|medicine)\b/i,
  /\b(buy|sell) (stocks?|shares|crypto|bitcoin)\b/i,
];

export function failsCheck(text) {
  return BLOCKED.some((re) => re.test(text));
}

// ---------- fallback, built from the card meanings ----------

const firstPhrase = (s) => s.split(',')[0].trim();

function hash(str) {
  let h = 0;
  for (const ch of str) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return h;
}

export function fallbackFields(reading) {
  const { id, brand, cards } = reading;
  const s = spreadOf(reading);
  const info = cards.map((c, i) => {
    const card = CARD_BY_ID.get(c.id);
    return {
      name: card.name + (c.reversed ? ' (reversed)' : ''),
      position: s.positions[i].label,
      role: s.positions[i].role,
      area: s.positions[i].area,
      meaning: meaningOf(c.id, c.reversed),
      key: firstPhrase(meaningOf(c.id, c.reversed)),
      reversed: c.reversed,
    };
  });
  // Upright keywords are not advice (Eight of Swords upright is "feeling
  // trapped"), so a card in a helping position is turned into a question to
  // act on, never "move toward" its keyword.
  const cap = (t) => t[0].toUpperCase() + t.slice(1);
  const lead = info[0];
  const doCard = info.find((c) => c.role === 'advice') ?? info[info.length - 1];
  const out = {
    // Never a card's shadow meaning as the headline: a neutral title instead.
    TITLE: reading.mode === 'planner' ? `Your ${reading.period_label?.replace(/^(the|this) /, '').replace(/^today$/, 'day') ?? 'time ahead'}` : reading.mode === 'question' ? 'An answer to sit with' : 'Your cards for today',
    READING: info.length > 1
      ? `${info.map((c) => `${c.name} brings ${c.key}`).join('; ')}. Read them as one story: where they meet is where your attention can go.`
      : `${cap(lead.meaning)}. Sit with where this shows up in your day.`,
  };
  const roleLine = {
    situation: 'This is the heart of it right now.',
    past: 'This is what led here.',
    obstacle: 'This is what stands in the way, often from the inside.',
    advice: 'Look at where this shows up, and what one small step would change it.',
    outcome: 'This is where things go if nothing changes; the advice is your lever.',
    theme: 'This colours the whole stretch of time.',
    area: 'This is what this part of life holds.',
    area_advice: 'Ask yourself what one small step with this would look like.',
    segment: 'Let this be the note for this part of the time.',
    clarifier: 'This is the card for your follow-up.',
  };
  info.forEach((c, i) => { out[`CARD_${i + 1}`] = `${cap(c.meaning)}. ${roleLine[c.role] ?? ''}`.trim(); });
  out.DO = reading.mode === 'question' ? 'Today, take one small step toward what you asked about.' : 'Today, take one small step toward what matters most to you.';

  // Without Claude the text can't truly read their words, but it can hold them
  // up next to the cards, so the reading is about their question, not anyone's.
  const said = reading.situation?.trim();
  if (said) {
    const quote = `"${said.length > 90 ? `${said.slice(0, 87).trimEnd()}…` : said}"`;
    const ask = {
      situation: 'This is the heart of your question',
      past: 'This is what led to it',
      obstacle: 'This is what stands in the way, often from the inside',
      advice: 'For your question, ask yourself where this shows up, and what one small step would change it',
      outcome: 'If nothing changes, this is where it goes; the advice is your lever',
      theme: 'With what you wrote in mind, this colours the whole stretch of time',
      area_advice: 'With what you wrote in mind, what one small step with this would you take',
      clarifier: 'This is what the new card adds to your follow-up',
    };
    info.forEach((c, i) => {
      if (ask[c.role]) out[`CARD_${i + 1}`] = `${cap(c.meaning)}. ${ask[c.role]}${c.role === 'area_advice' ? '?' : '.'}`;
    });
    if (info.length > 1) out.READING = `About ${quote}: ${info.map((c) => `${c.name} brings ${c.key}`).join('; ')}. Where these meet in your situation is where your attention can go.`;
    out.DO = 'Today, take one small step toward what you asked about.';
  } else if (reading.profile?.areas?.length && reading.mode === 'open') {
    const areas = reading.profile.areas.slice(0, 3).join(', ');
    out.READING = `${info.length > 1 ? `${info.map((c) => `${c.name} brings ${c.key}`).join('; ')}.` : `${cap(lead.meaning)}.`} Look for it today in ${areas}: that is where it is most likely to show.`;
  }
  const h = hash(id);
  const hour = (h % 12) + 1;
  const minute = String((h >> 4) % 60).padStart(2, '0');
  out.HOUR = `${hour}:${minute} ${h & 1 ? 'pm' : 'am'}, give or take a coffee.`;
  out.ASK = `Where did ${doCard.key} show up for you today?`;
  if (brand === 'lull') out.READING = info.flatMap((c) => [`${c.name}.`, `${c.meaning[0].toUpperCase()}${c.meaning.slice(1)}.`, 'Let it rest here tonight.']).join('\n');
  for (const area of new Set(info.map((c) => c.area).filter(Boolean))) {
    const [holds, move] = info.filter((c) => c.area === area);
    out[`AREA_${area.toUpperCase()}`] = `In ${area}, ${holds.name} brings ${holds.key}. For your move, ${move.name} asks: where does ${move.key} show up, and what small step would you take with it?`;
  }
  if (reading.mode === 'planner') out.DO = 'This week, take one small step in the part of life that matters most now.';
  const hard = info.find((c) => c.role === 'obstacle') ?? info.find((c) => c.reversed) ?? lead;
  out.PLAN = [
    `1. Write down what ${lead.key} means for you right now.`,
    `2. Pick one thing about ${hard.key} you can change.`,
    `3. Take that one small step this week.`,
  ].join('\n');
  out.IF_THEN = [
    `If you feel stuck, come back to ${doCard.key}.`,
    'If doubt grows, talk it through with someone you trust.',
  ].join('\n');
  out.AVOID = [
    'Deciding while you feel rushed.',
    `Ignoring ${hard.key} and hoping it passes.`,
  ].join('\n');
  out.FOCUS = reading.situation;
  out.GIST = 'Each card shows one side of it. Read them slowly, then take one small step.';
  return Object.fromEntries(s.labels.map((l) => [l, out[l]]));
}

// ---------- the whole generation ----------

// Runs Claude for one reading and returns { fields, status }. `emit` gets the
// SSE events as they happen. status: complete | partial | fallback.
// `model` picks who reads it; the result also carries the model that served it
// and the token usage, so the cost of every reading is on record.
// Room for the answer, by the number of cards: a 12-month planner (21 cards) gets the most (audit 25 Nov 2026).
export const maxTokensFor = (cards) => Math.min(8000, 1500 + 400 * cards);

export async function generateReading({ claude, reading, emit, model }) {
  const { labels } = spreadOf(reading);
  const fallback = fallbackFields(reading);
  const parser = createFieldParser(labels, emit);
  let stop = null;
  let fields = {};
  let anyText = false;
  const meter = { model: model ?? null, usage: null };

  try {
    for await (const ev of claude.stream({ ...buildPrompt(reading), model, maxTokens: maxTokensFor(reading.cards.length) })) {
      if (ev.type === 'text') { anyText = true; parser.feed(ev.text); }
      else if (ev.type === 'stop') { stop = ev.reason; meter.model = ev.model ?? meter.model; meter.usage = ev.usage ?? null; }
    }
    fields = parser.end();
  } catch (err) {
    if (!anyText) return { fields: fallback, status: 'fallback', error: err, ...meter };
    fields = parser.end();
    stop = 'error';
  }

  if (stop === 'refusal') return { fields: fallback, status: 'fallback', ...meter };

  const out = {};
  let missing = 0;
  for (const l of labels) {
    if (fields[l] && !failsCheck(fields[l])) out[l] = fields[l];
    else { out[l] = fallback[l]; missing++; }
  }
  if (missing === labels.length) return { fields: fallback, status: 'fallback', ...meter };
  return { fields: out, status: missing || stop === 'max_tokens' || stop === 'error' ? 'partial' : 'complete', ...meter };
}
