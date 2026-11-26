import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ApiError } from '../src/app.js';
import { birthCards, yearCard, zodiacOf, decanCard, parseBirthDate } from '../src/astro.js';
import { buildSpread, PERIODS } from '../src/spreads.js';
import { fallbackFields } from '../src/reading.js';
import { fakeTexts, setup, seq, TZ } from './helpers.js';

const ctx = { brand: 'nine_of_cups', tz: TZ };
const expectError = (fn, code) => assert.throws(fn, (e) => e instanceof ApiError && e.code === code);

test('birth cards follow Greer, with the worked examples', () => {
  assert.deepEqual(birthCards(1969, 4, 7), ['major_18', 'major_09']); // Moon, Hermit
  assert.deepEqual(birthCards(1966, 10, 24), ['major_02']); // High Priestess, a single
  assert.deepEqual(birthCards(1970, 1, 1), ['major_19', 'major_10', 'major_01']); // Sun, Wheel, Magician
  assert.equal(yearCard(10, 24, 2011), 'major_11'); // Justice, Greer's example
  assert.equal(yearCard(10, 24, 2026), 'major_08'); // Strength
  assert.equal(yearCard(4, 7, 2026), 'major_12'); // Hanged Man
});

test('a sum of 22 gives The Fool and The Emperor', async () => {
  const { cardsFromSum } = await import('../src/astro.js');
  assert.deepEqual(cardsFromSum(22), ['major_00', 'major_04']);
  assert.deepEqual(cardsFromSum(2020), ['major_04']);
});

test('zodiac sign, its major and the decan card', () => {
  assert.deepEqual(zodiacOf(4, 7), { sign: 'Aries', card: 'major_04', element: 'fire' });
  assert.equal(zodiacOf(12, 25).sign, 'Capricorn');
  assert.equal(zodiacOf(1, 10).sign, 'Capricorn');
  assert.equal(zodiacOf(1, 20).sign, 'Aquarius');
  assert.equal(decanCard(3, 22), 'wands_02'); // early Aries
  assert.equal(decanCard(4, 7), 'wands_03'); // mid Aries
  assert.equal(decanCard(1, 15), 'pentacles_04'); // late Capricorn, across the new year
  assert.equal(parseBirthDate('2026-02-30'), null);
});

test('profile: onboarding saves the answers and computes the cards', () => {
  const { app, user } = setup();
  const me0 = app.getMe(user, ctx);
  assert.equal(me0.onboarded, false);
  assert.equal(me0.reversals, false); // off until they choose
  const me = app.updateMe(user, { birth_date: '1969-04-07', areas: ['love', 'work'], tone: 'direct', reversals: true, onboarded: true }, ctx);
  assert.deepEqual(me.birth_cards, ['major_18', 'major_09']);
  assert.equal(me.year_card, 'major_12');
  assert.equal(me.zodiac.sign, 'Aries');
  assert.equal(me.zodiac.decan_card, 'wands_03');
  assert.deepEqual(me.areas, ['love', 'work']);
  assert.equal(me.onboarded, true);
  assert.equal(app.today(app.userByToken(user.token), ctx).onboarded, true);
  expectError(() => app.updateMe(user, { birth_date: '2099-01-01' }, ctx), 'invalid_input');
  // The app shows this message as it is: no field names from the API (audit 25 Nov 2026).
  assert.throws(() => app.updateMe(user, { birth_date: '2099-01-01' }, ctx), (e) => !/_/.test(e.message));
  assert.throws(() => app.updateMe(user, { birth_date: '1990-02-31' }, ctx), (e) => e.code === 'invalid_input' && !/_|YYYY/.test(e.message));
  expectError(() => app.updateMe(user, { areas: ['luck'] }, ctx), 'invalid_input');
  expectError(() => app.updateMe(user, { tone: 'mean' }, ctx), 'invalid_input');
});

test('spreads: sizes, planner positions per area and per period', () => {
  assert.equal(buildSpread({ mode: 'question', size: 5 }).positions.length, 5);
  assert.ok(!buildSpread({ mode: 'question', size: 3 }).labels.includes('FOCUS'));
  const week = buildSpread({ mode: 'planner', areas: ['love'], period: 'week', day: '2026-11-14' });
  assert.equal(week.positions.length, 1 + 2 + 7);
  assert.equal(week.positions[3].label, 'Saturday 14 Nov');
  const year = buildSpread({ mode: 'planner', areas: ['love', 'work', 'money', 'self'], period: '12_months', day: '2026-11-14' });
  assert.equal(year.positions.length, 1 + 8 + 12);
  assert.equal(year.positions[9].segment, 'November');
  assert.equal(year.positions.at(-1).segment, 'October');
  assert.deepEqual(year.labels.filter((l) => l.startsWith('AREA_')), ['AREA_LOVE', 'AREA_WORK', 'AREA_MONEY', 'AREA_SELF']);
  assert.equal(buildSpread({ mode: 'planner', areas: ['travel'], period: 'today', day: '2026-11-14' }).positions.length, 3);
});

test('question mode: a 5-card reading, read card by card', async () => {
  const { app, user } = setup({ plus: true });
  app.updateMe(user, { birth_date: '1969-04-07', tone: 'gentle', reversals: true, onboarded: true }, ctx);
  const draw = app.createDraw(user, { mode: 'question', size: 5, situation: 'Will he call me back?' }, ctx);
  assert.equal(draw.spread.picks, 5);
  assert.equal(draw.spread.slots, 12);
  const picked = app.pick(user, draw.draw_id, { slots: [0, 1, 2, 3, 4] }, { tz: TZ });
  assert.equal(picked.cards[4].position, 'where it goes if nothing changes');
  await app.settled(picked.reading_id);
  const r = app.getReading(user, picked.reading_id);
  assert.equal(r.mode, 'question');
  assert.equal(r.status, 'complete');
  // Each card is read in its own position; the question stays as the person wrote it.
  assert.equal(r.situation, 'Will he call me back?');
  assert.match(r.fields.CARD_5, /^role_outcome\|/);
  assert.match(r.fields.CARD_4, /^role_advice\|/);
  assert.match(r.fields.TITLE, new RegExp(`^title\\|${r.cards[3].id}\\|`)); // the advice card leads
  // the daily reading is used up
  expectError(() => app.createDraw(user, { mode: 'open', size: 1 }, ctx), 'already_read_today');
});

test('open mode needs no situation; reversals off keeps cards upright', async () => {
  const { app, user } = setup({ random: () => 0.01, texts: {} });
  const draw = app.createDraw(user, { mode: 'open', size: 3 }, ctx);
  const picked = app.pick(user, draw.draw_id, { slots: [0, 1, 2] }, { tz: TZ });
  assert.ok(picked.cards.every((c) => !c.reversed));
  await app.settled(picked.reading_id);
  const r = app.getReading(user, picked.reading_id);
  assert.equal(r.status, 'fallback');
  assert.equal(Object.keys(r.fields).length, 10); // TITLE, GIST, 3 cards, READING, PLAN, IF_THEN, AVOID, DO
  assert.equal(r.fields.PLAN.split('\n').length, 3);
  expectError(() => app.createDraw(user, { mode: 'open', size: 2 }, ctx), 'invalid_input');
});

test('planner: per-area cards, one reading per area and period, separate from the daily one', async () => {
  const { app, user, now } = setup({ plus: true });
  const d = app.createDraw(user, { mode: 'planner', areas: ['love', 'work'], period: 'month' }, ctx);
  assert.equal(d.spread.picks, 1 + 4 + 4);
  assert.equal(d.spread.slots, 20);
  const picked = app.pick(user, d.draw_id, { slots: [...Array(9).keys()] }, { tz: TZ });
  assert.deepEqual(picked.cards.map((c) => c.area), [null, 'love', 'love', 'work', 'work', null, null, null, null]);
  await app.settled(picked.reading_id);
  const r = app.getReading(user, picked.reading_id);
  assert.match(r.fields.AREA_LOVE, new RegExp(`^tip\\|${r.cards[2].id}\\|up\\|love\\|`));
  assert.equal(r.period, 'month');

  // same period and an overlapping area: no redraw; another area or period is fine
  expectError(() => app.createDraw(user, { mode: 'planner', areas: ['work'], period: 'month' }, ctx), 'already_planned');
  app.createDraw(user, { mode: 'planner', areas: ['travel'], period: 'month' }, ctx);
  app.createDraw(user, { mode: 'planner', areas: ['work'], period: 'week' }, ctx);
  // the daily reading is still free
  app.createDraw(user, { mode: 'open', size: 1 }, ctx);

  const t = app.today(user, ctx);
  assert.equal(t.readings_left, 1);
  assert.deepEqual(t.plans.map((p) => [p.period, p.areas, p.until]), [['month', ['love', 'work'], '2026-12-13']]);
  now.days(30);
  assert.equal(app.today(user, ctx).plans.length, 0);
  app.createDraw(user, { mode: 'planner', areas: ['work'], period: 'month' }, ctx);
});

test('planner input is checked', () => {
  const { app, user } = setup();
  expectError(() => app.createDraw(user, { mode: 'planner', areas: [], period: 'week' }, ctx), 'invalid_input');
  expectError(() => app.createDraw(user, { mode: 'planner', areas: ['love', 'work', 'money', 'self', 'home'], period: 'week' }, ctx), 'invalid_input');
  expectError(() => app.createDraw(user, { mode: 'planner', areas: ['love'], period: 'decade' }, ctx), 'invalid_input');
  expectError(() => app.createDraw(user, { mode: 'tea_leaves' }, ctx), 'invalid_input');
  expectError(() => app.createDraw(user, { mode: 'question', size: 3 }, ctx), 'invalid_input'); // a question needs words
});

test('the card-meaning planner fills every field', () => {
  const spread = buildSpread({ mode: 'planner', areas: ['love'], period: '3_months', day: '2026-11-14' });
  const reading = {
    id: 'r_x', brand: 'nine_of_cups', mode: 'planner', situation: '', areas: ['love'], period: '3_months',
    period_label: 'the next 3 months', spread, profile: null,
    cards: spread.positions.map((_, i) => ({ id: `major_${String(i).padStart(2, '0')}`, reversed: false })),
  };
  assert.equal(spread.positions[3].label, 'November');
  const f = fallbackFields(reading);
  assert.deepEqual(Object.keys(f), spread.labels);
  assert.ok(Object.values(f).every((v) => typeof v === 'string' && v.length));
});

test('the card-meaning plan has a title that reads as English ("Your week", not "Your this week")', () => {
  const titles = Object.entries(PERIODS).map(([period, { label }]) => {
    const spread = buildSpread({ mode: 'planner', areas: ['love'], period, day: '2026-11-25' });
    const reading = { id: `r_${period}`, brand: 'nine_of_cups', mode: 'planner', situation: '', areas: ['love'], period, period_label: label, spread, profile: null,
      cards: spread.positions.map((_, i) => ({ id: `major_${String(i % 22).padStart(2, '0')}`, reversed: false })) };
    return fallbackFields(reading).TITLE;
  });
  assert.deepEqual(titles, ['Your day', 'Your week', 'Your month', 'Your next 3 months', 'Your next 6 months', 'Your next 12 months']);
});

test('no follow-ups, and nothing the person wrote is rewritten or sent anywhere', async () => {
  const { app, user } = setup();
  assert.equal(typeof app.followUp, 'undefined');
  const loaded = "I'm so scared he hates me now, will he ever forgive me??";
  const draw = app.createDraw(user, { mode: 'question', size: 3, situation: loaded }, ctx);
  const picked = app.pick(user, draw.draw_id, { slots: [0, 1, 2] }, { tz: TZ });
  await app.settled(picked.reading_id);
  const r = app.getReading(user, picked.reading_id);
  assert.equal(r.situation, loaded);
  assert.equal(r.status, 'complete');
  assert.equal('followups' in r, false);
});
