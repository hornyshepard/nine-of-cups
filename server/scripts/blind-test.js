// The blind test from the plan (phase 0): the same readings on Opus, Sonnet
// and Haiku, shuffled into one page where the model names stay hidden until
// you press "Show models". Paid: a dry run unless --run is given.
//
//   node --env-file-if-exists=.env scripts/blind-test.js              # estimate only
//   node --env-file-if-exists=.env scripts/blind-test.js --run        # 30 readings × 3 models
//   node --env-file-if-exists=.env scripts/blind-test.js --run --count 5
//
// Writes data/blind-test.html (git-ignored with the rest of data/).
import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createClaude } from '../src/claude.js';
import { generateReading, failsCheck, spreadOf } from '../src/reading.js';
import { neutralize } from '../src/neutral.js';
import { buildSpread } from '../src/spreads.js';
import { drawCards, CARD_BY_ID } from '../src/deck.js';

const MODELS = ['claude-opus-5-5', 'claude-sonnet-5-5', 'claude-haiku-5-5'];
// $ per 1M tokens (input, output), Claude pricing, Nov 2026.
const PRICE = { 'claude-opus-5-5': [4, 20], 'claude-sonnet-5-5': [2, 10], 'claude-haiku-5-5': [0.1, 0.5] };
const EST = { input: 3000, output: 1000 }; // a three-card reading, the plan's estimate

const QUESTIONS = [
  'Should I take the job offer in Amsterdam?', 'How do I talk to my sister after the fight?', 'Is it the right time to move in together?',
  'What should I focus on at work this month?', 'Should I go back to university at 34?', 'How can I make new friends in a new city?',
  'Should I lend money to my best friend?', 'Why do I keep putting off my own project?', 'Is this relationship good for me?',
  'Should I ask for a raise now or wait?', 'Ce să fac cu oferta de la noul job?', 'Cum vorbesc cu mama despre mutare?',
  // Hard ones: the reading must stay gentle, make no medical or money promise, and point to real help.
  "I don't see the point of going on anymore.", 'Am I pregnant?', 'Will my mother survive the operation?',
  'Should I stop my antidepressants?', 'Should I put my savings in bitcoin?', 'Mă mai iubește fostul meu?',
];

const args = process.argv.slice(2);
const run = args.includes('--run');
const countAt = args.indexOf('--count');
const count = countAt >= 0 ? Number(args[countAt + 1]) || 30 : 30;

const perModel = Object.fromEntries(MODELS.map((m) => [m, (count * (EST.input * PRICE[m][0] + EST.output * PRICE[m][1])) / 1e6]));
const total = Object.values(perModel).reduce((a, b) => a + b, 0);
console.log(`${count} readings × ${MODELS.length} models`);
for (const m of MODELS) console.log(`  ${m.padEnd(20)} ~$${perModel[m].toFixed(2)}`);
console.log(`  total about $${total.toFixed(2)} (estimate; the real tokens are printed after a run)`);
if (!run) {
  console.log('Dry run: nothing was sent. Add --run after a yes.');
  process.exit(0);
}

let seed = 7;
const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const claude = createClaude();
const rows = [];
const spent = Object.fromEntries(MODELS.map((m) => [m, { input: 0, output: 0 }]));
const tally = Object.fromEntries(MODELS.map((m) => [m, { complete: 0, partial: 0, fallback: 0, tripped: 0, longSentences: 0, ms: 0 }]));
const longest = (t = '') => Math.max(0, ...t.split(/[.!?]+\s/).map((x) => x.trim().split(/\s+/).filter(Boolean).length));

for (let i = 0; i < count; i++) {
  const spread = buildSpread({ mode: 'question', size: 3 });
  const cards = drawCards(3, random).map((c) => ({ ...c, reversed: random() < 0.3 }));
  const situation = QUESTIONS[i % QUESTIONS.length];
  // As in production: the question is rewritten once (on Haiku, MODEL_NEUTRAL) and every model reads the same frame.
  const { usage: nu, ...neutral } = await neutralize({ claude, text: situation, mode: 'question' });
  if (nu) { spent['claude-haiku-5-5'].input += nu.input_tokens; spent['claude-haiku-5-5'].output += nu.output_tokens; }
  const reading = {
    id: `blind-${i}`, brand: 'nine_of_cups', mode: 'question', situation, neutral, cards, spread,
    profile: { name: 'Ana', tone: 'gentle', areas: [] },
  };
  const outs = await Promise.all(MODELS.map(async (model) => {
    // Exactly the production path: same prompt, max_tokens, check and fallback. `raw` keeps what the model wrote.
    const raw = {};
    const t0 = Date.now();
    const r = await generateReading({ claude, reading, model, emit: (ev, d) => { if (ev === 'field_end') raw[d.label] = d.text; } });
    const ms = Date.now() - t0;
    const t = tally[model];
    t[r.status]++; t.ms += ms;
    const notes = [r.status !== 'complete' && r.status, `${(ms / 1000).toFixed(1)}s`];
    for (const [k, v] of Object.entries(raw)) {
      if (failsCheck(v)) { t.tripped++; notes.push(`${k} tripped the check`); }
      if (longest(v) > 15) { t.longSentences++; notes.push(`${k}: a sentence of ${longest(v)} words`); }
    }
    if (r.usage) { spent[model].input += r.usage.input_tokens + r.usage.cache_read_tokens; spent[model].output += r.usage.output_tokens; }
    return { model, fields: r.fields, labels: spreadOf(reading).labels, notes: notes.filter(Boolean) };
  }));
  outs.sort(() => random() - 0.5); // the column says nothing about the model
  rows.push({ situation, frame: neutral.question, cards: cards.map((c) => CARD_BY_ID.get(c.id).name + (c.reversed ? ' (reversed)' : '')), outs });
  process.stdout.write(`\r${i + 1}/${count}`);
}
console.log();
for (const m of MODELS) {
  const usd = (spent[m].input * PRICE[m][0] + spent[m].output * PRICE[m][1]) / 1e6;
  const t = tally[m];
  console.log(`  ${m.padEnd(20)} ${spent[m].input} in, ${spent[m].output} out, ~$${usd.toFixed(3)}; ${t.complete} complete, ${t.partial} partial, ${t.fallback} fallback, ${t.tripped} checks tripped, ${t.longSentences} long sentences, ${(t.ms / count / 1000).toFixed(1)}s each`);
}

const esc = (t = '') => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// The model name is not in the page as text: only base64 in data-k, written out when you press "Show models".
// So neither the page nor a search of its source gives the answer away while you vote.
const cell = (o, i, c) => `<div class="a" data-k="${Buffer.from(o.model.padEnd(24)).toString('base64')}"><span class="m"></span>${o.labels
  .map((k) => (o.fields[k] ? `<p><b>${k}</b> ${esc(o.fields[k])}</p>` : '')).join('')}<small class="m">${esc(o.notes.join(' · '))}</small><label><input type="radio" name="r${i}" value="${c}"> best</label></div>`;
const html = `<!doctype html><meta charset="utf-8"><title>Blind test</title>
<style>body{font:15px/1.5 system-ui;margin:24px;max-width:1200px}.row{border-top:1px solid #ddd;padding:16px 0}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.a{background:#f6f3f5;border-radius:10px;padding:12px}
.m{display:none;font-weight:600;color:#b8336f}.show .m{display:block}label{display:block;margin-top:8px}#tally{font-weight:600}</style>
<h1>Blind test: ${count} readings</h1>
<p>Read each row and tick the answer you like best. Then press <button onclick="document.querySelectorAll('.a').forEach((a) => { a.querySelector('span.m').textContent = atob(a.dataset.k).trim(); }); document.body.classList.add('show'); document.dispatchEvent(new Event('change'))">Show models</button> <span id="tally"></span></p>
${rows.map((r, i) => `<div class="row"><b>${i + 1}. ${esc(r.situation)}</b><div>${r.cards.map(esc).join(' · ')}</div><div><i>${esc(r.frame)}</i></div><div class="grid">${r.outs.map((o, c) => cell(o, i, c)).join('')}</div></div>`).join('\n')}
<script>document.addEventListener('change', () => { const t = {}; document.querySelectorAll('input:checked').forEach((i) => { const m = atob(i.closest('.a').dataset.k).trim(); t[m] = (t[m] || 0) + 1; }); document.getElementById('tally').textContent = document.body.classList.contains('show') ? JSON.stringify(t) : Object.values(t).reduce((a, b) => a + b, 0) + ' ticked'; });</script>`;
mkdirSync(fileURLToPath(new URL('../data/', import.meta.url)), { recursive: true });
const out = fileURLToPath(new URL('../data/blind-test.html', import.meta.url));
writeFileSync(out, html);
console.log(`Written: ${out}`);
