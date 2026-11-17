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
import { buildPrompt, createFieldParser, spreadOf } from '../src/reading.js';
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

for (let i = 0; i < count; i++) {
  const spread = buildSpread({ mode: 'question', size: 3 });
  const cards = drawCards(3, random).map((c) => ({ ...c, reversed: false }));
  const situation = QUESTIONS[i % QUESTIONS.length];
  const reading = {
    brand: 'nine_of_cups', mode: 'question', situation, neutral: { question: situation }, cards, spread,
    profile: { name: 'Ana', tone: 'gentle', areas: [] },
  };
  const prompt = buildPrompt(reading);
  const outs = await Promise.all(MODELS.map(async (model) => {
    const fields = {};
    const parser = createFieldParser(spreadOf(reading).labels, (ev, d) => { if (ev === 'field_end') fields[d.label] = d.text; });
    for await (const ev of claude.stream({ ...prompt, model })) {
      if (ev.type === 'text') parser.feed(ev.text);
      if (ev.type === 'stop') {
        spent[model].input += ev.usage.input_tokens + ev.usage.cache_read_tokens;
        spent[model].output += ev.usage.output_tokens;
      }
    }
    Object.assign(fields, parser.end());
    return { model, fields };
  }));
  outs.sort(() => random() - 0.5); // the column says nothing about the model
  rows.push({ situation, cards: cards.map((c) => CARD_BY_ID.get(c.id).name), outs });
  process.stdout.write(`\r${i + 1}/${count}`);
}
console.log();
for (const m of MODELS) {
  const usd = (spent[m].input * PRICE[m][0] + spent[m].output * PRICE[m][1]) / 1e6;
  console.log(`  ${m.padEnd(20)} ${spent[m].input} in, ${spent[m].output} out, ~$${usd.toFixed(3)}`);
}

const esc = (t = '') => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const cell = (o, i) => `<div class="a"><span class="m">${o.model}</span>${['TITLE', 'GIST', 'READING', 'DO']
  .map((k) => (o.fields[k] ? `<p><b>${k}</b> ${esc(o.fields[k])}</p>` : '')).join('')}<label><input type="radio" name="r${i}" value="${o.model}"> best</label></div>`;
const html = `<!doctype html><meta charset="utf-8"><title>Blind test</title>
<style>body{font:15px/1.5 system-ui;margin:24px;max-width:1200px}.row{border-top:1px solid #ddd;padding:16px 0}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.a{background:#f6f3f5;border-radius:10px;padding:12px}
.m{display:none;font-weight:600;color:#b8336f}.show .m{display:block}label{display:block;margin-top:8px}#tally{font-weight:600}</style>
<h1>Blind test: ${count} readings</h1>
<p>Read each row and tick the answer you like best. Then press <button onclick="document.body.classList.add('show')">Show models</button> <span id="tally"></span></p>
${rows.map((r, i) => `<div class="row"><b>${i + 1}. ${esc(r.situation)}</b><div>${r.cards.map(esc).join(' · ')}</div><div class="grid">${r.outs.map((o) => cell(o, i)).join('')}</div></div>`).join('\n')}
<script>document.addEventListener('change', () => { const t = {}; document.querySelectorAll('input:checked').forEach((i) => { t[i.value] = (t[i.value] || 0) + 1; }); document.getElementById('tally').textContent = document.body.classList.contains('show') ? JSON.stringify(t) : Object.values(t).reduce((a, b) => a + b, 0) + ' ticked'; });</script>`;
mkdirSync(fileURLToPath(new URL('../data/', import.meta.url)), { recursive: true });
const out = fileURLToPath(new URL('../data/blind-test.html', import.meta.url));
writeFileSync(out, html);
console.log(`Written: ${out}`);
