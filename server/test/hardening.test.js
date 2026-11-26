// Audit of 25 Nov 2026, medium and low items on the server: hashed tokens, the webhook secret,
// time fields, open streams, headers.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { openDb, hashToken } from '../src/db.js';
import { createApp } from '../src/app.js';
import { createHttpServer, MAX_STREAMS_PER_USER } from '../src/server.js';
import { fakeClaude, setup, TZ } from './helpers.js';

const NOC = 'TITLE: t\nCARD_1: a\nCARD_2: b\nCARD_3: c\nREADING: r\nDO: d';

test('the database keeps a hash of the token, not the token; old tokens still work after the upgrade', () => {
  const dir = mkdtempSync(join(tmpdir(), 'noc-'));
  try {
    const file = join(dir, 'db.sqlite');
    const db = openDb(file);
    const app = createApp({ db, claude: fakeClaude() });
    const { token } = app.createUser({ name: 'Ana' }, { tz: TZ });
    const stored = db.prepare('SELECT token FROM users').get().token;
    assert.notEqual(stored, token);
    assert.equal(stored, hashToken(token));
    assert.ok(app.userByToken(token));
    assert.equal(app.userByToken(stored), undefined); // the hash itself does not sign in
    // A row from before the change, with the token in clear.
    db.prepare("INSERT INTO users (id, token, name, created_at, joined_day) VALUES ('u_old', 'oldtokenoldtokenoldtokenoldtoken', '', 0, '2026-11-01')").run();
    db.close();
    const reopened = createApp({ db: openDb(file), claude: fakeClaude() });
    assert.equal(reopened.userByToken('oldtokenoldtokenoldtokenoldtoken')?.id, 'u_old');
    assert.ok(reopened.userByToken(token));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('the webhook takes the secret with or without "Bearer", and nothing close to it', () => {
  const { app, user, now } = setup();
  process.env.BILLING_WEBHOOK_SECRET = 'shh';
  try {
    const ev = { event: { type: 'INITIAL_PURCHASE', id: 'e1', app_user_id: user.id, product_id: 'plus_yearly', expiration_at_ms: now() + 86400_000 } };
    for (const bad of ['', 'sh', 'shhh', 'Bearer sh', 'SHH']) assert.throws(() => app.billingWebhook(ev, bad), { code: 'unauthorized' });
    assert.deepEqual(app.billingWebhook(ev, 'shh'), { ok: true });
    assert.deepEqual(app.billingWebhook({ event: { ...ev.event, id: 'e2' } }, 'Bearer shh'), { ok: true });
  } finally {
    delete process.env.BILLING_WEBHOOK_SECRET;
  }
});

test('a time that is not a string is a 400, not a 500', () => {
  const { app, user } = setup();
  for (const daily of [['08:00'], 800, { h: 8 }]) assert.throws(() => app.updateNotifications(user, { daily }), { code: 'invalid_input' });
  assert.throws(() => app.updateNotifications(user, { quiet: [['21:00'], '08:00'] }), { code: 'invalid_input' });
  assert.equal(app.updateNotifications(user, { daily: '07:30' }).daily, '07:30');
});

test('one person can hold only a few streams open; the API sends nosniff', async () => {
  // A reading that never finishes, so every stream stays open.
  const claude = fakeClaude({ script: async function* hang() { await new Promise(() => {}); } });
  const { app, user } = setup({ claude });
  const d = app.createDraw(user, { situation: 'Should I move?' }, { brand: 'nine_of_cups', tz: TZ, demo: false });
  const { reading_id } = app.pick(user, d.draw_id, { slots: [...Array(d.spread.picks).keys()] }, { tz: TZ });
  const server = createHttpServer(app);
  await new Promise((r) => server.listen(0, r));
  const base = `http://127.0.0.1:${server.address().port}/api`;
  const own = user.token;
  const controllers = [];
  try {
    const open = async () => {
      const c = new AbortController();
      controllers.push(c);
      return fetch(`${base}/readings/${reading_id}/stream`, { headers: { authorization: `Bearer ${own}` }, signal: c.signal });
    };
    for (let i = 0; i < MAX_STREAMS_PER_USER; i++) assert.equal((await open()).status, 200);
    const refused = await open();
    assert.equal(refused.status, 429);
    assert.equal(refused.headers.get('x-content-type-options'), 'nosniff');
    // Closing one frees a place.
    controllers[0].abort();
    await new Promise((r) => setTimeout(r, 50));
    assert.equal((await open()).status, 200);
  } finally {
    for (const c of controllers) c.abort();
    server.closeAllConnections();
    server.close();
  }
});

test('store events: a repeat or a late older event changes nothing; a refund ends Plus now; grace keeps it; a transfer moves it', () => {
  const { app, user, now } = setup();
  process.env.BILLING_WEBHOOK_SECRET = 'shh';
  const send = (type, extra = {}) => app.billingWebhook({ event: { type, app_user_id: user.id, product_id: 'plus_monthly', ...extra } }, 'shh');
  const plan = (u = user) => app.plusInfo(u, { brand: 'nine_of_cups' });
  const t0 = now();
  try {
    send('INITIAL_PURCHASE', { id: 'a', event_timestamp_ms: t0, expiration_at_ms: t0 + 30 * 86400_000 });
    send('RENEWAL', { id: 'b', event_timestamp_ms: t0 + 2000, expiration_at_ms: t0 + 60 * 86400_000 });
    // The expiry of the first period arrives after the renewal.
    assert.equal(send('EXPIRATION', { id: 'c', event_timestamp_ms: t0 + 1000, expiration_at_ms: t0 + 30 * 86400_000 }).ignored, 'older event');
    assert.equal(send('RENEWAL', { id: 'b', event_timestamp_ms: t0 + 2000, expiration_at_ms: t0 + 60 * 86400_000 }).ignored, 'duplicate');
    assert.equal(plan().plan, 'plus');
    assert.equal(Date.parse(plan().renews_at), t0 + 60 * 86400_000);

    // Payment failed: Plus stays until the grace period ends.
    now.days(61);
    send('BILLING_ISSUE', { id: 'd', event_timestamp_ms: now(), grace_period_expiration_at_ms: now() + 16 * 86400_000 });
    assert.equal(plan().plan, 'plus');

    // Refunded: Plus ends now, not at the end of the period.
    send('CANCELLATION', { id: 'e', event_timestamp_ms: now() + 1, cancel_reason: 'CUSTOMER_SUPPORT', expiration_at_ms: now() + 16 * 86400_000 });
    assert.equal(plan().plan, 'free');

    // A transfer moves Plus to the other account.
    send('RENEWAL', { id: 'f', event_timestamp_ms: now() + 2, expiration_at_ms: now() + 30 * 86400_000 });
    const other = app.userByToken(app.createUser({ name: 'Bo' }, { tz: TZ }).token);
    app.billingWebhook({ event: { type: 'TRANSFER', id: 'g', transferred_from: [user.id], transferred_to: [other.id] } }, 'shh');
    assert.equal(plan(other).plan, 'plus');
    assert.equal(plan().plan, 'free');
  } finally {
    delete process.env.BILLING_WEBHOOK_SECRET;
  }
});

test('the day starts at 04:00 on daylight-saving days too', async () => {
  const { appDay } = await import('../src/days.js');
  // Bucharest moves to summer time on 29 Mar 2026 at 03:00. 04:30 that morning is 01:30 UTC.
  assert.equal(appDay(Date.parse('2026-03-29T01:30:00Z'), 'Europe/Bucharest'), '2026-03-29');
  assert.equal(appDay(Date.parse('2026-03-29T00:59:00Z'), 'Europe/Bucharest'), '2026-03-28'); // 02:59
  // Back to winter time on 25 Oct 2026 at 04:00 → 03:00. The second 03:30 is 01:30 UTC.
  assert.equal(appDay(Date.parse('2026-10-25T01:30:00Z'), 'Europe/Bucharest'), '2026-10-24');
  assert.equal(appDay(Date.parse('2026-10-25T02:00:00Z'), 'Europe/Bucharest'), '2026-10-25'); // 04:00
});

test('the week planner reminder comes on the plan\'s last day, whatever day it started on', async () => {
  const { dueNotification } = await import('../src/notify.js');
  const user = { tone: 'gentle', notif_daily: null, notif_deep: 1, notif_planner: 1, notif_monthly: 0, notif_quiet: '21:00-08:00', notif_paused: 0 };
  // Started Wednesday 18 Nov, so it ends Tuesday 24 Nov. 18:00 in Bucharest is 16:00 UTC.
  const readings = [{ day: '2026-11-18', mode: 'planner', period: 'week' }];
  const due = dueNotification({ user, brand: 'nine_of_cups', nowMs: Date.parse('2026-11-24T16:00:00Z'), tz: TZ, readings, sent: [], offer: null });
  assert.equal(due?.kind, 'planner_end');
});
