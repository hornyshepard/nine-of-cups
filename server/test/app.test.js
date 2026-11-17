import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ApiError } from '../src/app.js';
import { fakeClaude, setup, readOnce, seq, TZ } from './helpers.js';

const NINE = 'TITLE: The cup is full\nCARD_1: a\nCARD_2: b\nCARD_3: c\nREADING: d e f\nDO: Call her.';
const STAR = 'TITLE: Not today, darling\nCARD_1: a\nREADING: b\nDO: c\nHOUR: 4:44 pm';
const LULL = 'TITLE: The slow tide\nCARD_1: a\nREADING: one\ntwo\nthree\nASK: What can wait?';

const ctx = (brand) => ({ brand, tz: TZ });
const expectError = (fn, code) => assert.throws(fn, (e) => e instanceof ApiError && e.code === code);

test('Ask → Draw → Reading, then the daily limit', async () => {
  const { app, user } = setup({ claude: fakeClaude({ text: NINE }) });
  const t0 = app.today(user, ctx('nine_of_cups'));
  assert.equal(t0.readings_left, 1);
  assert.equal(t0.day_number, 1);
  assert.equal(t0.today_reading, null);

  const draw = app.createDraw(user, { situation: 'Should I call my sister?', topic: 'love' }, ctx('nine_of_cups'));
  assert.deepEqual(draw.spread, { slots: 9, picks: 3, positions: ['what you bring', "what's in the way", 'what to do'] });

  // An abandoned draw costs nothing: a second draw is still allowed.
  const draw2 = app.createDraw(user, { situation: 'Should I call my sister?' }, ctx('nine_of_cups'));
  const picked = app.pick(user, draw2.draw_id, { slots: [1, 4, 7] }, { tz: TZ });
  assert.equal(picked.cards.length, 3);
  assert.ok(picked.cards.every((c) => c.first_time && c.image.startsWith('/cards/')));
  assert.ok(picked.unlocks.some((u) => u.type === 'streak_updated' && u.streak === 1));

  await app.settled(picked.reading_id);
  const r = app.getReading(user, picked.reading_id);
  assert.equal(r.status, 'complete');
  assert.equal(r.fields.DO, 'Call her.');

  const t1 = app.today(user, ctx('nine_of_cups'));
  assert.equal(t1.readings_left, 0);
  assert.equal(t1.today_reading.id, r.id);
  const e = (() => { try { app.createDraw(user, { situation: 'again' }, ctx('nine_of_cups')); } catch (err) { return err; } })();
  assert.equal(e.code, 'already_read_today');
  assert.equal(e.extra.reading_id, r.id);
  expectError(() => app.pick(user, draw.draw_id, { slots: [0, 1, 2] }, { tz: TZ }), 'already_read_today');
});

test('the stream replays from Last-Event-ID and ends with done', async () => {
  const { app, user } = setup({ claude: fakeClaude({ text: STAR }) });
  const { picked } = await readOnce(app, user, 'bad_star');
  const all = [];
  const sub = app.subscribe(user, picked.reading_id, 0, (ev) => all.push(ev));
  assert.ok(sub.finished);
  assert.equal(all.at(-1).event, 'done');
  assert.equal(all.at(-1).data.status, 'complete');
  assert.equal(all.at(-1).data.reading.fields.TITLE, 'Not today, darling');
  assert.deepEqual(all.map((e) => e.seq), all.map((_, i) => i + 1));

  const rest = [];
  app.subscribe(user, picked.reading_id, all.length - 2, (ev) => rest.push(ev));
  assert.deepEqual(rest.map((e) => e.seq), [all.length - 1, all.length]);
});

test('input is checked', () => {
  const { app, user } = setup();
  expectError(() => app.createDraw(user, { situation: 'x'.repeat(401) }, ctx('lull')), 'invalid_input');
  expectError(() => app.createDraw(user, { situation: 'ok', topic: 'money' }, ctx('lull')), 'invalid_input');
  const d = app.createDraw(user, { situation: 'ok' }, ctx('lull'));
  expectError(() => app.pick(user, d.draw_id, { slots: [3] }, { tz: TZ }), 'invalid_input');
  expectError(() => app.pick(user, d.draw_id, { slots: [0, 1] }, { tz: TZ }), 'invalid_input');
});

test('a draw expires after 30 minutes', () => {
  const { app, user, now } = setup();
  const d = app.createDraw(user, { situation: 'ok' }, ctx('lull'));
  now.add(31 * 60_000);
  expectError(() => app.pick(user, d.draw_id, { slots: [0] }, { tz: TZ }), 'draw_expired');
});

test('demo readings skip the limit only when the server allows it', async () => {
  const off = setup({ claude: fakeClaude({ text: LULL }) });
  await readOnce(off.app, off.user, 'lull');
  expectError(() => off.app.createDraw(off.user, { situation: 'again' }, { ...ctx('lull'), demo: true }), 'already_read_today');

  const on = setup({ claude: fakeClaude({ text: LULL }), demo: true });
  await readOnce(on.app, on.user, 'lull');
  const again = await readOnce(on.app, on.user, 'lull', { demo: true });
  assert.equal(again.reading.status, 'complete');
  assert.equal(on.app.progress(on.user, ctx('lull')).step, 1); // the demo night does not count
});

test('a reading at 01:30 counts for the day before', async () => {
  const { app, user, now } = setup({ claude: fakeClaude({ text: LULL }) });
  await readOnce(app, user, 'lull'); // 14 Nov, 12:00
  now.set('2026-11-14T23:30:00Z'); // 15 Nov, 01:30 local
  expectError(() => app.createDraw(user, { situation: 'again' }, ctx('lull')), 'already_read_today');
  now.set('2026-11-15T02:00:00Z'); // 15 Nov, 04:00 local
  const t = app.today(user, ctx('lull'));
  assert.equal(t.date, '2026-11-15');
  assert.equal(t.readings_left, 1);
});

test('Nine of Cups progress: all 78 cards, ranks, wishes, streak', async () => {
  const { app, user, now } = setup({ claude: fakeClaude({ text: NINE }) });
  const { reading } = await readOnce(app, user, 'nine_of_cups');
  const done = app.acceptDo(user, reading.id);
  assert.deepEqual(done.unlocks.map((u) => [u.type, u.wishes_done]), [['wish_done', 1]]);
  now.days(1);
  await readOnce(app, user, 'nine_of_cups');

  const p = app.progress(user, ctx('nine_of_cups'));
  assert.equal(p.cards.length, 78);
  assert.equal(p.cards[0].id, 'major_00');
  assert.equal(p.cards[22].id, 'cups_01');
  assert.equal(p.cards.filter((c) => c.seen).length, p.seen);
  assert.ok(p.seen >= 3 && p.seen <= 6);
  assert.equal(Object.values(p.by_suit).reduce((a, b) => a + b, 0), p.seen);
  assert.equal(p.rank, 'Page');
  assert.deepEqual(p.next_rank, { name: 'Knight', at: 20 });
  assert.equal(p.streak, 2);
  assert.equal(p.wishes_done, 1);
});

test('Nine of Cups: rank_up when 20 cards are seen', async () => {
  // Fixed randomness: reading d gets deck cards 3d, 3d+1, 3d+2 (the pool
  // shrinks by one after each pick), never reversed. 7 readings = 21 cards.
  const values = [];
  for (let d = 0; d < 7; d++) for (let k = 0; k < 3; k++) values.push((3 * d + 0.5) / (78 - k), 0.9);
  const { app, user, now } = setup({ claude: fakeClaude({ text: NINE }), random: seq(values) });
  const ups = [];
  for (let i = 0; i < 7; i++) {
    const { picked } = await readOnce(app, user, 'nine_of_cups');
    ups.push(...picked.unlocks.filter((u) => u.type === 'rank_up').map((u) => [i, u.rank]));
    now.days(1);
  }
  assert.equal(app.progress(user, ctx('nine_of_cups')).seen, 21);
  assert.deepEqual(ups, [[6, 'Knight']]);
});

test('two skipped days break the streak (not in lull)', async () => {
  const { app, user, now } = setup({ claude: fakeClaude({ text: STAR }) });
  await readOnce(app, user, 'bad_star');
  now.days(1);
  await readOnce(app, user, 'bad_star');
  now.days(3);
  const { picked } = await readOnce(app, user, 'bad_star');
  assert.ok(picked.unlocks.some((u) => u.type === 'streak_broken' && u.previous === 2));
  assert.ok(picked.unlocks.some((u) => u.type === 'streak_updated' && u.streak === 1));
});

test('one skipped day uses the weekly pause; a second within 7 days breaks it', async () => {
  const { app, user, now } = setup({ claude: fakeClaude({ text: STAR }) });
  await readOnce(app, user, 'bad_star');
  now.days(1);
  await readOnce(app, user, 'bad_star');
  now.days(2); // one day missed
  let { picked } = await readOnce(app, user, 'bad_star');
  assert.ok(picked.unlocks.some((u) => u.type === 'streak_paused' && u.streak === 3 && u.pauses_left === 0));
  assert.ok(!picked.unlocks.some((u) => u.type === 'streak_broken'));
  assert.equal(app.today(user, ctx('bad_star')).pauses_left, 0);
  now.days(2); // another missed day, 2 days after the first pause
  ({ picked } = await readOnce(app, user, 'bad_star'));
  assert.ok(picked.unlocks.some((u) => u.type === 'streak_broken' && u.previous === 3));
  now.days(1);
  await readOnce(app, user, 'bad_star');
  now.days(6); // a week after the first pause: a new one is free
  assert.equal(app.today(user, ctx('bad_star')).pauses_left, 1);
});

test('Bad Star: check-in, hit rate, calendar, history', async () => {
  // A fixed card (the Fool, upright), so no card-based title can join in.
  const { app, user, now } = setup({ claude: fakeClaude({ text: STAR }), random: seq([0, 0.9]) });
  const { reading } = await readOnce(app, user, 'bad_star');
  expectError(() => app.checkin(user, { reading_id: reading.id, landed: true }, ctx('bad_star')), 'invalid_input');
  now.days(1);
  const t = app.today(user, ctx('bad_star'));
  assert.equal(t.day_number, 2);
  assert.deepEqual(t.pending_checkin, { reading_id: reading.id, date: '2026-11-14', title: 'Not today, darling' });
  const c = app.checkin(user, { reading_id: reading.id, landed: true }, ctx('bad_star'));
  assert.deepEqual(c.hit_rate, { landed: 1, total: 1 });
  assert.equal(app.today(user, ctx('bad_star')).pending_checkin, null);
  now.days(1);
  const p = app.progress(user, ctx('bad_star'));
  assert.deepEqual(p.calendar.map((d) => d.result), ['landed', 'none', 'none']);
  assert.equal(p.history[0].verdict, 'Not today, darling');
  assert.equal(p.history[0].landed, true);
  assert.deepEqual(p.titles.map((x) => x.id), ['first']);
});

test('Bad Star titles: believer, skeptic, stubborn, oracle, honest', async () => {
  // Card choice is fixed to the Fool, upright, so no card-based titles fire.
  const { app, user, now } = setup({ claude: fakeClaude({ text: STAR }), random: seq([0, 0.9]) });
  const ids = [];
  const answers = [false, false, false, false, true, true, true, true, true, true, true, true, true, true];
  for (let i = 0; i < answers.length + 1; i++) {
    const { reading } = await readOnce(app, user, 'bad_star');
    ids.push(reading.id);
    now.days(1);
  }
  const earned = [];
  for (let i = 0; i < answers.length; i++) {
    if (i === 4) earned.push(...app.acceptDo(user, ids[4]).unlocks.map((u) => u.title?.id));
    earned.push(...app.checkin(user, { reading_id: ids[i], landed: answers[i] }, ctx('bad_star')).unlocks.map((u) => u.title?.id).filter(Boolean));
  }
  for (const t of ['skeptic', 'stubborn', 'believer', 'honest', 'regular']) {
    assert.ok(app.progress(user, ctx('bad_star')).titles.some((x) => x.id === t), t);
  }
  const p = app.progress(user, ctx('bad_star'));
  assert.deepEqual(p.hit_rate, { landed: 10, total: 14 });
  const oracle = p.titles.find((x) => x.id === 'oracle');
  assert.ok(oracle, 'oracle');
  assert.match(oracle.reason, /^\d+ of \d+ landed/);
  assert.equal(new Set(p.titles.map((x) => x.id)).size, p.titles.length); // each once
});

test('Bad Star titles from cards and hours', async () => {
  // major_17 = index 17 of the deck; random() * 78 → 17 when random = 17.5/78.
  const star = 17.5 / 78;
  const tower = 16.5 / 78;
  const { app, user, now } = setup({ claude: fakeClaude({ text: STAR }), random: seq([tower, 0.9, star, 0.1]) });
  await readOnce(app, user, 'bad_star'); // The Tower, upright
  now.days(1);
  const { picked } = await readOnce(app, user, 'bad_star'); // The Star, reversed
  const got = picked.unlocks.filter((u) => u.type === 'title_earned').map((u) => u.title.id);
  assert.deepEqual(got.sort(), ['chosen', 'survivor']);

  const owl = setup({ claude: fakeClaude({ text: STAR }) });
  owl.now.set('2026-11-14T23:00:00Z'); // 01:00 local
  let last;
  for (let i = 0; i < 5; i++) { last = await readOnce(owl.app, owl.user, 'bad_star'); owl.now.days(1); }
  assert.ok(last.picked.unlocks.some((u) => u.title?.id === 'night_owl'));
});

test('lull: journey with labels, the next step, moods, no penalty', async () => {
  const { app, user, now } = setup({ claude: fakeClaude({ text: LULL }) });
  const p0 = app.progress(user, ctx('lull'));
  assert.deepEqual(p0, { step: 0, total: 22, journey: [{ step: 1, card: 'major_00', label: 'the start', gradient: null, date: null, mood: null }] });

  const { reading, picked } = await readOnce(app, user, 'lull');
  assert.ok(picked.unlocks.some((u) => u.type === 'journey_step' && u.step === 1));
  assert.deepEqual(app.setMood(user, reading.id, { mood: 'calm' }), { mood: 'calm' });
  assert.equal(reading.fields.READING, 'one\ntwo\nthree');
  now.days(3); // missed nights
  const second = await readOnce(app, user, 'lull');
  assert.ok(!second.picked.unlocks.some((u) => u.type === 'streak_broken'));

  const p = app.progress(user, ctx('lull'));
  assert.equal(p.step, 2);
  assert.deepEqual(p.journey.map((j) => [j.step, j.card, j.label, j.mood, !!j.date]), [
    [1, 'major_00', 'The slow tide', 'calm', true],
    [2, 'major_01', 'The slow tide', null, true],
    [3, 'major_02', 'the hush', null, false],
  ]);
  expectError(() => app.setMood(user, reading.id, { mood: 'angry' }), 'invalid_input');
});

test('readings belong to their user', async () => {
  const { app, user } = setup({ claude: fakeClaude({ text: LULL }) });
  const { reading } = await readOnce(app, user, 'lull');
  const other = app.userByToken(app.createUser({ name: 'Bo' }, { tz: TZ }).token);
  expectError(() => app.getReading(other, reading.id), 'not_found');
  expectError(() => app.acceptDo(other, reading.id), 'not_found');
});
