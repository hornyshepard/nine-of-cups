import { test } from 'node:test';
import assert from 'node:assert/strict';
import { appDay, localHour } from '../src/days.js';
import { DECK, drawCards } from '../src/deck.js';
import { createFieldParser, fallbackFields, generateReading, buildPrompt } from '../src/reading.js';
import { fakeClaude } from './helpers.js';

test('a day starts at 04:00 local time', () => {
  const tz = 'Europe/Bucharest'; // UTC+2 in November
  assert.equal(appDay(Date.parse('2026-11-14T23:30:00Z'), tz), '2026-11-14'); // 01:30 on the 15th
  assert.equal(appDay(Date.parse('2026-11-15T01:59:00Z'), tz), '2026-11-14'); // 03:59
  assert.equal(appDay(Date.parse('2026-11-15T02:00:00Z'), tz), '2026-11-15'); // 04:00
  assert.equal(localHour(Date.parse('2026-11-14T23:30:00Z'), tz), 1);
});

test('the deck has 78 distinct cards in the fixed order', () => {
  assert.equal(DECK.length, 78);
  assert.equal(new Set(DECK.map((c) => c.id)).size, 78);
  assert.deepEqual(DECK.slice(20, 24).map((c) => c.id), ['major_20', 'major_21', 'cups_01', 'cups_02']);
  assert.equal(DECK.at(-1).name, 'King of Pentacles');
  const cards = drawCards(3);
  assert.equal(new Set(cards.map((c) => c.id)).size, 3);
});

test('the parser splits labels, even split across chunks and spelled "CARD 1"', () => {
  const events = [];
  const p = createFieldParser(['TITLE', 'CARD_1', 'READING', 'ASK'], (e, d) => events.push([e, d]));
  const text = 'TITLE: The quiet cup\nCARD 1: The Moon asks you to wait.\nREADING: Line one.\nLine two.\nLine three.\nASK: What can rest?';
  for (let i = 0; i < text.length; i += 3) p.feed(text.slice(i, i + 3));
  const fields = p.end();
  assert.deepEqual(fields, {
    TITLE: 'The quiet cup',
    CARD_1: 'The Moon asks you to wait.',
    READING: 'Line one.\nLine two.\nLine three.',
    ASK: 'What can rest?',
  });
  assert.deepEqual(events.filter(([e]) => e === 'field_start').map(([, d]) => d.label), ['TITLE', 'CARD_1', 'READING', 'ASK']);
  assert.equal(events.filter(([e, d]) => e === 'delta' && d.label === 'TITLE').map(([, d]) => d.text).join(''), 'The quiet cup');
});

test('a colon inside a sentence does not start a field', () => {
  const p = createFieldParser(['TITLE', 'READING'], () => {});
  p.feed('TITLE: Two cups\nREADING: You know this: the answer is close.\nNote: rest.');
  assert.deepEqual(p.end(), { TITLE: 'Two cups', READING: 'You know this: the answer is close.\nNote: rest.' });
});

const reading = { id: 'r_test', brand: 'bad_star', situation: 'New job?', topic: 'work', cards: [{ id: 'major_16', reversed: false }] };

test('the prompt names the voice, the cards and the fields in order', () => {
  const { system, user } = buildPrompt(reading);
  assert.match(system, /same language/);
  assert.match(user, /The Tower/);
  assert.match(user, /TITLE: .*\nCARD_1: .*\nREADING: .*\nDO: .*\nHOUR: /);
});

test('the fallback fills every field of each brand', () => {
  for (const [brand, cards] of [
    ['nine_of_cups', [{ id: 'cups_09', reversed: false }, { id: 'swords_03', reversed: true }, { id: 'major_00', reversed: false }]],
    ['bad_star', [{ id: 'major_16', reversed: false }]],
    ['lull', [{ id: 'major_18', reversed: true }]],
  ]) {
    const f = fallbackFields({ id: 'r_1', brand, cards });
    for (const [k, v] of Object.entries(f)) assert.ok(v && v.length > 3, `${brand} ${k}`);
  }
});

test('a full model answer is complete', async () => {
  const claude = fakeClaude({ text: 'TITLE: Not today, darling\nCARD_1: The Tower says no.\nREADING: Wait a week.\nDO: Write the email, do not send it.\nHOUR: 4:44 pm' });
  const r = await generateReading({ claude, reading, emit: () => {} });
  assert.equal(r.status, 'complete');
  assert.equal(r.fields.HOUR, '4:44 pm');
});

test('a missing field is filled from the cards and marked partial', async () => {
  const claude = fakeClaude({ text: 'TITLE: Not today\nCARD_1: The Tower says no.\nREADING: Wait.', stop: 'max_tokens' });
  const r = await generateReading({ claude, reading, emit: () => {} });
  assert.equal(r.status, 'partial');
  assert.match(r.fields.DO, /^Today/);
});

test('a refusal or an error before any text gives the fallback', async () => {
  const refused = await generateReading({ claude: fakeClaude({ text: '', stop: 'refusal' }), reading, emit: () => {} });
  assert.equal(refused.status, 'fallback');
  const failed = await generateReading({ claude: fakeClaude({ text: 'x', throwAt: 0 }), reading, emit: () => {} });
  assert.equal(failed.status, 'fallback');
});

test('a certain prediction is replaced by the fallback text', async () => {
  const claude = fakeClaude({ text: 'TITLE: Yes\nCARD_1: You will definitely get it.\nREADING: Go.\nDO: Apply.\nHOUR: 9 am' });
  const r = await generateReading({ claude, reading, emit: () => {} });
  assert.equal(r.status, 'partial');
  assert.doesNotMatch(r.fields.CARD_1, /definitely/);
});

test('a switch to a fallback model resets the stream', async () => {
  const events = [];
  const claude = fakeClaude({
    script: async function* () {
      yield { type: 'text', text: 'TITLE: Half' };
      yield { type: 'reset' };
      yield { type: 'text', text: 'TITLE: Whole\nCARD_1: a\nREADING: b\nDO: c\nHOUR: d' };
      yield { type: 'stop', reason: 'end_turn' };
    },
  });
  const r = await generateReading({ claude, reading, emit: (e) => events.push(e) });
  assert.ok(events.includes('reset'));
  assert.equal(r.fields.TITLE, 'Whole');
  assert.equal(r.status, 'complete');
});
