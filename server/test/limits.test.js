// Limits on what costs a call to Claude (audit of 17 Nov 2026, P0 #2): accounts per address,
// the time zone, planners on free, and a budget of readings a day for everyone.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { openDb } from '../src/db.js';
import { createApp } from '../src/app.js';
import { createHttpServer, rateLimiter } from '../src/server.js';
import { fakeClaude, clock, setup, readOnce, givePlus, TZ } from './helpers.js';

const brand = 'lull';
const text = 'TITLE: Hush\nCARD_1: a\nREADING: one\nASK: What now?';

function expectError(fn, code, status) {
  assert.throws(fn, (e) => e.code === code && (status === undefined || e.status === status));
}

async function plan(app, user, areas, tz = TZ) {
  const draw = app.createDraw(user, { mode: 'planner', areas, period: 'today' }, { brand, tz });
  const picked = app.pick(user, draw.draw_id, { slots: [...Array(draw.spread.picks).keys()] }, { tz });
  await app.settled(picked.reading_id);
  return picked;
}

test('the time zone changes at most once a day', () => {
  const now = clock();
  const { app, user } = setup({ now, claude: fakeClaude({ text }) });
  assert.equal(app.zoneFor(user, TZ), TZ);
  // An hour later, another zone is ignored: the kept one stays.
  now.add(3_600_000);
  assert.equal(app.zoneFor(user, 'Pacific/Kiritimati'), TZ);
  // A day later it is taken.
  now.days(1);
  assert.equal(app.zoneFor(user, 'Pacific/Kiritimati'), 'Pacific/Kiritimati');
  assert.equal(app.userByToken(user.token).tz, 'Pacific/Kiritimati');
});

test('switching far time zones does not give a second daily reading', async () => {
  const now = clock(Date.parse('2026-11-14T18:00:00Z'));
  const claude = fakeClaude({ text });
  const app = createApp({ db: openDb(), claude, now });
  const { token } = app.createUser({ name: 'Ana' }, { tz: 'Pacific/Kiritimati' });
  const user = app.userByToken(token);
  // 18:00 UTC is 15 Nov in Kiritimati (UTC+14) and 14 Nov in Etc/GMT+12 (UTC-12).
  const first = app.createDraw(user, { situation: 'Will it rain?' }, { brand, tz: 'Pacific/Kiritimati' });
  const picked = app.pick(user, first.draw_id, { slots: [...Array(first.spread.picks).keys()] }, { tz: 'Pacific/Kiritimati' });
  await app.settled(picked.reading_id);
  // Over HTTP the zone would stay Kiritimati for a day; even sent straight in, an earlier day stays closed.
  expectError(() => app.createDraw(user, { situation: 'Again?' }, { brand, tz: 'Etc/GMT+12' }), 'already_read_today', 409);
});

test('free: two planners a day; Plus: more', async () => {
  const now = clock();
  const { app, user, db } = setup({ now, claude: fakeClaude({ text }) });
  await plan(app, user, ['love']);
  await plan(app, user, ['work']);
  expectError(() => app.createDraw(user, { mode: 'planner', areas: ['money'], period: 'today' }, { brand, tz: TZ }), 'daily_limit', 429);
  // The daily reading is not a planner: it still works.
  await readOnce(app, user, brand);
  // A day later there are two again.
  now.days(1);
  await plan(app, user, ['money']);
  givePlus(db, user.id, now);
  await plan(app, user, ['self']);
  await plan(app, user, ['home']);
});

test('everyone has a budget of 10 new readings in any 24 hours', async () => {
  const now = clock();
  const { app, user } = setup({ now, plus: true, claude: fakeClaude({ text }) });
  const areas = ['love', 'work', 'money', 'self', 'home', 'friends', 'travel', 'creativity'];
  for (const a of areas) await plan(app, user, [a]);
  await readOnce(app, user, brand);
  // 9 so far; a week planner makes 10.
  const d = app.createDraw(user, { mode: 'planner', areas: ['love'], period: 'week' }, { brand, tz: TZ });
  const p = app.pick(user, d.draw_id, { slots: [...Array(d.spread.picks).keys()] }, { tz: TZ });
  await app.settled(p.reading_id);
  expectError(() => app.createDraw(user, { mode: 'planner', areas: ['work'], period: 'week' }, { brand, tz: TZ }), 'daily_limit', 429);
  // Demo readings do not count; 24 hours later the budget is back.
  now.days(1);
  await plan(app, user, ['love']);
});

test('the account limiter: per minute and per hour, per address', () => {
  let t = 0;
  const allow = rateLimiter({ perMinute: 2, perHour: 3, now: () => t });
  assert.ok(allow('a'));
  assert.ok(allow('a'));
  assert.ok(!allow('a'));
  assert.ok(allow('b'));
  t += 61_000;
  assert.ok(allow('a'));
  assert.ok(!allow('a')); // 3 in the hour
  t += 3_600_000;
  assert.ok(allow('a'));
});

test('over HTTP, too many new accounts from one address get 429', async () => {
  const server = createHttpServer(createApp({ db: openDb(), claude: fakeClaude() }), { accountLimit: { perMinute: 2, perHour: 10 } });
  await new Promise((r) => server.listen(0, r));
  const url = `http://127.0.0.1:${server.address().port}/api/users`;
  const make = () => fetch(url, { method: 'POST', headers: { 'content-type': 'application/json', 'x-timezone': TZ }, body: '{}' });
  try {
    assert.equal((await make()).status, 201);
    assert.equal((await make()).status, 201);
    const third = await make();
    assert.equal(third.status, 429);
    assert.equal(third.headers.get('retry-after'), '60');
    assert.equal((await third.json()).error.code, 'rate_limited');
  } finally {
    server.close();
  }
});

test('over HTTP, the kept time zone decides the day', async () => {
  const now = clock(Date.parse('2026-11-14T18:00:00Z'));
  const app = createApp({ db: openDb(), claude: fakeClaude({ text }), now });
  const server = createHttpServer(app);
  await new Promise((r) => server.listen(0, r));
  const base = `http://127.0.0.1:${server.address().port}/api`;
  const call = (method, path, { token, tz = TZ } = {}) => fetch(base + path, {
    method, headers: { 'content-type': 'application/json', 'x-brand': brand, 'x-timezone': tz, ...(token && { authorization: `Bearer ${token}` }) },
  }).then((r) => r.json());
  try {
    const { token } = await call('POST', '/users', { tz: 'Europe/Bucharest' });
    assert.equal((await call('GET', '/today', { token })).date, '2026-11-14');
    // Sending a zone where it is already 15 Nov does not move the day.
    assert.equal((await call('GET', '/today', { token, tz: 'Pacific/Kiritimati' })).date, '2026-11-14');
    now.days(1);
    assert.equal((await call('GET', '/today', { token, tz: 'Pacific/Kiritimati' })).date, '2026-11-16');
  } finally {
    server.close();
  }
});

// Audit of 25 Nov 2026, item 8: the cost of one free account.

test('follow-ups count toward the budget of 10 Claude readings in any 24 hours', async () => {
  const now = clock();
  const { app, user } = setup({ now, plus: true, claude: fakeClaude({ text }) });
  for (const a of ['love', 'work', 'money', 'self', 'home', 'friends', 'travel', 'creativity']) await plan(app, user, [a]);
  const { picked } = await readOnce(app, user, brand);
  // 9 readings; one follow-up makes 10.
  const f = app.followUp(user, picked.reading_id, { question: 'And then?' }, { tz: TZ });
  await app.settled(f.reading_id);
  expectError(() => app.followUp(user, picked.reading_id, { question: 'And after?' }, { tz: TZ }), 'daily_limit', 429);
  expectError(() => app.createDraw(user, { mode: 'planner', areas: ['love'], period: 'week' }, { brand, tz: TZ }), 'daily_limit', 429);
});

test('free: the two planners a day are counted across brands', async () => {
  const { app, user } = setup({ claude: fakeClaude({ text }) });
  await plan(app, user, ['love']);
  await plan(app, user, ['work']);
  expectError(() => app.createDraw(user, { mode: 'planner', areas: ['money'], period: 'today' }, { brand: 'nine_of_cups', tz: TZ }), 'daily_limit', 429);
});

test('max_tokens follows the number of cards', async () => {
  const claude = fakeClaude({ text });
  const { app, user } = setup({ claude });
  await plan(app, user, ['love']);
  const one = claude.calls[0].maxTokens;
  assert.ok(one >= 1500 && one < 8000, `one card: ${one}`);
});

test('past the daily output budget of the whole server, readings come from the card meanings', async () => {
  // The fake Claude reports 300 output tokens a reading.
  const claude = fakeClaude({ text });
  const { app, user } = setup({ claude, dailyOutputTokens: 300 });
  await plan(app, user, ['love']);
  assert.equal(claude.calls.length, 1);
  const p = await plan(app, user, ['work']);
  assert.equal(claude.calls.length, 1);
  assert.equal(app.getReading(user, p.reading_id).status, 'fallback');
});

test('demo mode refuses to run on a deployed server (audit 25 Nov 2026, item 12)', async () => {
  const { demoProblem } = await import('../src/server.js');
  assert.equal(demoProblem({ DEMO: '1' }), null);
  assert.equal(demoProblem({ TRUST_PROXY: '1', NODE_ENV: 'production' }), null);
  assert.match(demoProblem({ DEMO: '1', TRUST_PROXY: '1' }), /DEMO=1/);
  assert.match(demoProblem({ DEMO: '1', NODE_ENV: 'production' }), /DEMO=1/);
});

test('Home offers no reading once the day budget is used up, as the draw refuses it (audit 25 Nov 2026)', async () => {
  const { app, user } = setup({ plus: true, claude: fakeClaude({ text }) });
  const first = await plan(app, user, ['love']);
  for (const a of ['work', 'money', 'self', 'home', 'friends', 'travel', 'creativity']) await plan(app, user, [a]);
  for (const question of ['And then?', 'And after?']) await app.settled(app.followUp(user, first.reading_id, { question }, { tz: TZ }).reading_id);
  expectError(() => app.createDraw(user, { situation: 'x' }, { brand, tz: TZ }), 'daily_limit', 429);
  assert.equal(app.today(user, { brand, tz: TZ }).readings_left, 0);
});
