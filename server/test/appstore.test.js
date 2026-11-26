import { test } from 'node:test';
import assert from 'node:assert/strict';
import { openDb } from '../src/db.js';
import { createApp } from '../src/app.js';
import { createHttpServer } from '../src/server.js';
import { buildPrompt } from '../src/reading.js';
import { fakeClaude, setup, readOnce, TZ } from './helpers.js';

// App Store review of 18 Nov 2026: account deletion (5.1.1(v)), an optional name (5.1.1(x)),
// the yes to AI readings (5.1.2), offers by push only after a yes (4.5.4), reporting a reading (1.2).

const ctx = { brand: 'nine_of_cups', tz: TZ };
const NOC = 'TITLE: t\nCARD_1: a\nCARD_2: b\nCARD_3: c\nREADING: r\nDO: d';

test('deleting the account removes the person and everything stored for them', async () => {
  const { app, user, db } = setup({ claude: fakeClaude({ text: NOC }) });
  const { picked } = await readOnce(app, user, 'nine_of_cups');
  app.trackEvent(user, { type: 'reading_reported', payload: { reading_id: picked.reading_id } }, ctx);
  const other = app.userByToken(app.createUser({ name: 'Bo' }, { tz: TZ }).token);
  await readOnce(app, other, 'nine_of_cups');

  assert.deepEqual(app.deleteMe(user), { ok: true });
  assert.equal(app.userByToken(user.token), undefined);
  for (const table of ['readings', 'draws', 'titles', 'user_prompts', 'devices', 'notifications', 'events']) {
    assert.equal(db.prepare(`SELECT COUNT(*) AS n FROM ${table} WHERE user_id = ?`).get(user.id).n, 0, table);
  }
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM reading_events WHERE reading_id = ?').get(picked.reading_id).n, 0);
  // Someone else's data stays.
  assert.ok(db.prepare('SELECT COUNT(*) AS n FROM readings WHERE user_id = ?').get(other.id).n > 0);
});

test('a reading still being written when the account goes leaves nothing behind', async () => {
  const { app, user, db } = setup({ claude: fakeClaude({ text: NOC }) });
  const draw = app.createDraw(user, { situation: 'Should I move?' }, { ...ctx, demo: false });
  const picked = app.pick(user, draw.draw_id, { slots: [0, 1, 2] }, { tz: TZ });
  const running = app.settled(picked.reading_id);
  app.deleteMe(user);
  await running;
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM reading_events WHERE reading_id = ?').get(picked.reading_id).n, 0);
});

test('DELETE /api/me over HTTP: the token stops working, and CORS allows DELETE', async () => {
  const app = createApp({ db: openDb(), claude: fakeClaude({ text: NOC }) });
  const server = createHttpServer(app);
  await new Promise((r) => server.listen(0, r));
  const base = `http://127.0.0.1:${server.address().port}/api`;
  try {
    const { token } = await (await fetch(`${base}/users`, { method: 'POST', headers: { 'x-timezone': TZ }, body: '{"name":""}' })).json();
    const auth = { authorization: `Bearer ${token}` };
    const pre = await fetch(`${base}/me`, { method: 'OPTIONS' });
    assert.match(pre.headers.get('access-control-allow-methods'), /DELETE/);
    const del = await fetch(`${base}/me`, { method: 'DELETE', headers: auth });
    assert.equal(del.status, 200);
    assert.equal((await fetch(`${base}/me`, { headers: auth })).status, 401);
  } finally {
    server.close();
  }
});

test('the name is optional, and an empty name stays out of the prompt', async () => {
  const claude = fakeClaude({ text: NOC });
  const { app } = setup({ claude });
  const { token } = app.createUser({}, { tz: TZ });
  app.updateMe(app.userByToken(token), { ai_consent: true }, ctx);
  const nameless = app.userByToken(token);
  assert.equal(app.getMe(nameless, ctx).name, '');
  assert.equal(app.updateMe(nameless, { name: '' }, ctx).name, '');
  assert.throws(() => app.updateMe(nameless, { name: 'x'.repeat(41) }, ctx), { code: 'invalid_input' });
  await readOnce(app, nameless, 'nine_of_cups');
  assert.ok(!/Their name/.test(claude.calls.at(-1).user));
});

test('no to AI readings: Claude is never called, the reading comes from the card meanings; yes again turns it back on', async () => {
  const claude = fakeClaude({ text: NOC });
  const { app, user } = setup({ claude });
  assert.equal(app.updateMe(user, { ai_consent: false }, ctx).ai_consent, false);
  const { reading } = await readOnce(app, user, 'nine_of_cups');
  assert.equal(claude.calls.length, 0);
  assert.equal(claude.neutralCalls.length, 0);
  assert.equal(reading.status, 'fallback');
  // A fresh lookup, as each HTTP request does: `user` still holds the yes given in setup.
  assert.equal(app.updateMe(app.userByToken(user.token), { ai_consent: true }, ctx).ai_consent, true);
  assert.throws(() => app.updateMe(user, { ai_consent: 'yes' }, ctx), { code: 'invalid_input' });
});

test('no answer yet is not a yes: Claude is not called until the person agrees (audit 25 Nov, item 6)', async () => {
  const claude = fakeClaude({ text: NOC });
  const { app, user } = setup({ claude, ai: false });
  assert.equal(app.getMe(user, ctx).ai_consent, false);
  const { reading } = await readOnce(app, user, 'nine_of_cups');
  assert.equal(claude.calls.length, 0);
  assert.equal(claude.neutralCalls.length, 0);
  assert.equal(reading.status, 'fallback');
});

test('the yes to AI readings is recorded once', () => {
  const { app, user, db } = setup();
  app.updateMe(user, { ai_consent: true }, ctx);
  const at = db.prepare('SELECT ai_consent_at FROM users WHERE id = ?').get(user.id).ai_consent_at;
  assert.ok(at);
  app.updateMe(app.userByToken(user.token), { ai_consent: true }, ctx);
  assert.equal(db.prepare('SELECT ai_consent_at FROM users WHERE id = ?').get(user.id).ai_consent_at, at);
});

test('offers by push start off and can be turned on', () => {
  const { app, user } = setup();
  assert.equal(app.getNotifications(user).offers, false);
  assert.equal(app.updateNotifications(user, { offers: true }).offers, true);
  assert.throws(() => app.updateNotifications(user, { offers: 'yes' }), { code: 'invalid_input' });
});

test('a reading can be reported', () => {
  const { app, user, db } = setup();
  app.trackEvent(user, { type: 'reading_reported', payload: { reading_id: 'r_x' } }, ctx);
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM events WHERE type = 'reading_reported'").get().n, 1);
});

test('the reading prompt points to real help for self-harm or danger', () => {
  const { system } = buildPrompt({ brand: 'nine_of_cups', mode: 'open', cards: [], situation: '', profile: null });
  assert.match(system, /crisis line/);
});
