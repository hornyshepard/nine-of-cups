import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ApiError } from '../src/app.js';
import { birthCards, yearCard, zodiacOf, decanCard, parseBirthDate } from '../src/astro.js';
import { buildSpread, PERIODS } from '../src/spreads.js';
import { buildPrompt, fallbackFields } from '../src/reading.js';
import { fakeClaude, setup, seq, TZ } from './helpers.js';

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

const answer = (labels) => labels.map((l) => `${l}: text for ${l}`).join('\n');

test('question mode: a 5-card reading, read card by card', async () => {
  const spread = buildSpread({ mode: 'question', size: 5 });
  const claude = fakeClaude({ text: answer(spread.labels) });
  const { app, user } = setup({ claude, plus: true });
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
  const prompt = claude.calls[0].user;
  assert.match(prompt, /Their question: calm: Will he call me back\?/);
  assert.match(prompt, /Birth cards: The Moon and The Hermit/);
  assert.match(prompt, /Card 5, position "where it goes if nothing changes"/);
  assert.match(claude.calls[0].system, /blocked, held inside/);
  // the daily reading is used up
  expectError(() => app.createDraw(user, { mode: 'open', size: 1 }, ctx), 'already_read_today');
});

test('open mode needs no situation; reversals off keeps cards upright', async () => {
  const { app, user } = setup({ claude: fakeClaude({ text: '' }), random: () => 0.01 });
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
  const { app, user, now } = setup({ claude: fakeClaude({ text: '' }), plus: true });
  const d = app.createDraw(user, { mode: 'planner', areas: ['love', 'work'], period: 'month' }, ctx);
  assert.equal(d.spread.picks, 1 + 4 + 4);
  assert.equal(d.spread.slots, 20);
  const picked = app.pick(user, d.draw_id, { slots: [...Array(9).keys()] }, { tz: TZ });
  assert.deepEqual(picked.cards.map((c) => c.area), [null, 'love', 'love', 'work', 'work', null, null, null, null]);
  await app.settled(picked.reading_id);
  const r = app.getReading(user, picked.reading_id);
  assert.match(r.fields.AREA_LOVE, /^In love, /);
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

test('the planner prompt names the period, the areas and the positions', () => {
  const spread = buildSpread({ mode: 'planner', areas: ['love'], period: '3_months', day: '2026-11-14' });
  const reading = {
    id: 'r_x', brand: 'nine_of_cups', mode: 'planner', situation: '', areas: ['love'], period: '3_months',
    period_label: 'the next 3 months', spread, profile: null,
    cards: spread.positions.map((_, i) => ({ id: `major_${String(i).padStart(2, '0')}`, reversed: false })),
  };
  const { user } = buildPrompt(reading);
  assert.match(user, /planning ahead: the next 3 months, for love/);
  assert.match(user, /position "November"/);
  assert.match(user, /AREA_LOVE: /);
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

test('follow-ups: a clarifier card read against the first reading, up to 3', async () => {
  const claude = fakeClaude({ text: '' });
  const { app, user } = setup({ claude, random: seq([0.5, 0.9]), plus: true });
  const draw = app.createDraw(user, { mode: 'question', size: 3, situation: 'Should I take the job in Amsterdam?' }, ctx);
  const picked = app.pick(user, draw.draw_id, { slots: [0, 1, 2] }, { tz: TZ });
  expectError(() => app.followUp(user, picked.reading_id, { question: 'And my friends?' }, { tz: TZ }), 'reading_not_ready');
  await app.settled(picked.reading_id);

  const f = app.followUp(user, picked.reading_id, { question: 'What about my friends in Bucharest?' }, { tz: TZ });
  assert.equal(f.cards.length, 1);
  assert.equal(f.cards[0].role, 'clarifier');
  assert.ok(!picked.cards.some((c) => c.id === f.cards[0].id)); // a card not already on the table
  assert.equal(f.followups_left, 2);
  await app.settled(f.reading_id);
  const prompt = claude.calls.at(-1).user;
  assert.match(prompt, /Their follow-up question: calm: What about my friends in Bucharest\?/);
  assert.match(prompt, /about: calm: Should I take the job in Amsterdam\?/);
  assert.match(prompt, /Earlier card 1, "the heart of it"/);

  // A follow-up of a follow-up hangs on the same first reading
  const f2 = app.followUp(user, f.reading_id, { question: 'When should I tell them?' }, { tz: TZ });
  assert.equal(f2.parent_id, picked.reading_id);
  await app.settled(f2.reading_id);
  app.followUp(user, picked.reading_id, { question: 'One more?' }, { tz: TZ });
  expectError(() => app.followUp(user, picked.reading_id, { question: 'A fourth?' }, { tz: TZ }), 'followup_limit');

  const r = app.getReading(user, picked.reading_id);
  assert.equal(r.followups.length, 3);
  assert.equal(r.followups_left, 0);
  assert.equal(r.followups[0].situation, 'What about my friends in Bucharest?');
  assert.ok(r.followups[0].fields.CARD_1);
  // follow-ups don't use up the daily reading or show as today's reading
  assert.equal(app.today(user, ctx).today_reading.id, picked.reading_id);
  expectError(() => app.followUp(user, picked.reading_id, { question: '' }, { tz: TZ }), 'invalid_input');
});

test('the neutral frame: the reading never sees the loaded wording', async () => {
  const loaded = "I'm so scared he hates me now, will he ever forgive me??";
  const claude = fakeClaude({ text: '', neutral: () => 'What can I understand about the argument with my partner?' });
  const { app, user } = setup({ claude });
  const draw = app.createDraw(user, { mode: 'question', size: 3, situation: loaded }, ctx);
  const picked = app.pick(user, draw.draw_id, { slots: [0, 1, 2] }, { tz: TZ });
  await app.settled(picked.reading_id);
  assert.deepEqual(claude.neutralCalls, [loaded]);
  const prompt = claude.calls[0].user;
  assert.match(prompt, /Their question: What can I understand about the argument with my partner\?/);
  assert.doesNotMatch(prompt, /scared|hates|forgive/);
  assert.match(claude.calls[0].system, /Never describe, guess or mirror how the person feels/);
  // the user sees their own words, never the rewrite
  const r = app.getReading(user, picked.reading_id);
  assert.equal(r.situation, loaded);
  assert.equal(JSON.stringify(r).includes('argument with my partner'), false);
});

test('the neutral frame falls back to a local clean-up when the call fails', async () => {
  const claude = fakeClaude({ text: '', neutral: null });
  const { app, user } = setup({ claude });
  const draw = app.createDraw(user, { mode: 'question', size: 1, situation: 'Is this FINALLY the one!!' }, ctx);
  const picked = app.pick(user, draw.draw_id, { slots: [0] }, { tz: TZ });
  await app.settled(picked.reading_id);
  const prompt = claude.calls[0].user;
  assert.match(prompt, /Their question: Is this\s+\./);
  assert.doesNotMatch(prompt, /finally|the one|!/i);
});

test('open readings skip the neutral frame; follow-ups and planner notes use it', async () => {
  const claude = fakeClaude({ text: '' });
  const { app, user } = setup({ claude });
  const open = app.createDraw(user, { mode: 'open', size: 1 }, ctx);
  const o = app.pick(user, open.draw_id, { slots: [0] }, { tz: TZ });
  await app.settled(o.reading_id);
  assert.equal(claude.neutralCalls.length, 0);
  const plan = app.createDraw(user, { mode: 'planner', areas: ['work'], period: 'week', situation: 'My awful boss ruins everything' }, ctx);
  const p = app.pick(user, plan.draw_id, { slots: [...Array(plan.spread.picks).keys()] }, { tz: TZ });
  await app.settled(p.reading_id);
  assert.match(claude.calls.at(-1).user, /What they want to know: calm: My awful boss/);
  const f = app.followUp(user, o.reading_id, { question: 'Why does nothing ever work out?' }, { tz: TZ });
  await app.settled(f.reading_id);
  assert.match(claude.calls.at(-1).user, /Their follow-up question: calm: Why does nothing/);
});
