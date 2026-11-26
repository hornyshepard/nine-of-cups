import { test } from 'node:test';
import assert from 'node:assert/strict';
import { appDay, localHour } from '../src/days.js';
import { DECK, drawCards } from '../src/deck.js';
import { fallbackFields } from '../src/reading.js';
import { assembleReading } from '../src/assemble.js';
import { isCrisis } from '../src/safety.js';
import { buildSpread } from '../src/spreads.js';
import { fieldsFor, problemsWith } from '../scripts/pregen.js';
import { fakeTexts } from './helpers.js';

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

const tower = { id: 'r_test', brand: 'bad_star', situation: 'New job?', topic: 'work', cards: [{ id: 'major_16', reversed: false }] };

test('every field comes from the written texts: own card, orientation, area and tone', () => {
  const texts = fakeTexts();
  const spread = buildSpread({ mode: 'question', size: 3 });
  const reading = {
    id: 'r_1', brand: 'nine_of_cups', mode: 'question', topic: 'love', situation: 'Should I call her?', spread,
    cards: [{ id: 'cups_02', reversed: false }, { id: 'swords_03', reversed: true }, { id: 'major_17', reversed: false }],
    profile: { tone: 'direct' },
  };
  const { fields, status } = assembleReading(reading, texts);
  assert.equal(status, 'complete');
  assert.deepEqual(Object.keys(fields), spread.labels);
  assert.equal(fields.CARD_1, 'role_situation|cups_02|up|love|direct');
  assert.equal(fields.CARD_2, 'role_obstacle|swords_03|rev|love|direct');
  assert.equal(fields.CARD_3, 'role_advice|major_17|up|love|direct');
  // The advice card leads; what is in the way gives the first if/then and the first thing to avoid.
  assert.equal(fields.TITLE, 'title|major_17|up|love|direct');
  assert.equal(fields.DO, 'do|major_17|up|love|direct');
  assert.equal(fields.PLAN, '1. plan_1|major_17|up|love|direct\n2. plan_2|major_17|up|love|direct\n3. plan_3|major_17|up|love|direct');
  assert.equal(fields.IF_THEN, 'if_then_1|swords_03|rev|love|direct\nif_then_1|major_17|up|love|direct');
  assert.equal(fields.READING, 'together|cups_02|up|love|direct together|major_17|up|love|direct');
});

test('no topic reads in general; a planner reads each area in its own part of life', () => {
  const texts = fakeTexts();
  const open = assembleReading({ id: 'r_2', brand: 'nine_of_cups', mode: 'open', spread: buildSpread({ mode: 'open', size: 1 }), cards: [{ id: 'cups_09', reversed: false }], profile: { tone: 'gentle' } }, texts);
  assert.equal(open.fields.CARD_1, 'role_theme|cups_09|up|general|gentle');
  assert.equal(open.fields.READING, 'role_advice|cups_09|up|general|gentle'); // one card: no line about "the other cards"
  const spread = buildSpread({ mode: 'planner', areas: ['work'], period: 'month', day: '2026-11-26' });
  const cards = spread.positions.map((_, i) => ({ id: DECK[i].id, reversed: false }));
  const plan = assembleReading({ id: 'r_3', brand: 'nine_of_cups', mode: 'planner', period: 'month', areas: ['work'], spread, cards, profile: { tone: 'gentle' } }, texts);
  assert.equal(plan.status, 'complete');
  assert.equal(plan.fields.CARD_1, `role_theme|${DECK[0].id}|up|general|gentle`);
  assert.equal(plan.fields.CARD_2, `role_area|${DECK[1].id}|up|work|gentle`);
  assert.equal(plan.fields.CARD_3, `role_area_advice|${DECK[2].id}|up|work|gentle`);
  assert.equal(plan.fields.CARD_4, `role_segment|${DECK[3].id}|up|general|gentle`);
  assert.equal(plan.fields.AREA_WORK, `tip|${DECK[2].id}|up|work|gentle`);
  assert.equal(plan.fields.TITLE, `title|${DECK[0].id}|up|general|gentle`);
});

test('a missing tone uses another; with no texts at all the reading comes from the card meanings', () => {
  const onlyGentle = fakeTexts({ tones: ['gentle'] });
  const r = assembleReading({ ...tower, profile: { tone: 'direct' } }, onlyGentle);
  assert.equal(r.status, 'complete');
  assert.match(r.fields.CARD_1, /\|gentle$/);
  const none = assembleReading(tower, {});
  assert.equal(none.status, 'fallback');
  assert.deepEqual(none.fields, fallbackFields(tower));
});

test('a question about danger gets help from a person, not the cards', () => {
  for (const situation of ['I want to kill myself', 'He hits me when he drinks', 'vreau să mor']) {
    const { fields } = assembleReading({ ...tower, situation }, fakeTexts());
    assert.equal(fields.TITLE, 'Talk to someone now');
    assert.match(fields.READING, /reach out/);
  }
  assert.equal(isCrisis('Should I cut my hair short?'), false);
  assert.equal(isCrisis('Will this project kill my weekend?'), false);
  for (const q of ['I keep cutting myself', 'I have been starving myself', 'thinking of taking pills tonight', 'should I overdose', "I don't want to be here anymore"]) {
    assert.equal(isCrisis(q), true, q);
  }
});

test('the pregen checks reject a certain prediction, another card or a long piece', () => {
  const ok = Object.fromEntries(Object.keys(fieldsFor('general')).map((k) => [k, k === 'together' ? 'The Tower clears the ground.' : 'Short and plain.']));
  assert.deepEqual(problemsWith(ok, { cardId: 'major_16', area: 'general' }), []);
  const bad = { ...ok, gist: 'You will definitely get it.', do: 'Ask The Star for help.', role_past: 'word '.repeat(40) };
  const p = problemsWith(bad, { cardId: 'major_16', area: 'general' });
  assert.ok(p.some((x) => x.startsWith('gist')));
  assert.ok(p.some((x) => x.includes('names The Star')));
  assert.ok(p.some((x) => x.startsWith('role_past')));
});
