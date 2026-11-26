import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fakeClaude, setup, readOnce, givePlus, clock, TZ } from './helpers.js';
import { createNotifier, dueNotification, inQuietHours } from '../src/notify.js';
import { choosePrompt } from '../src/arbiter.js';
import { planFromStoreEvent } from '../src/plus.js';

// v3 (17 Nov 2026): Plus, the arbiter of asks, notifications, cost per reading.

const ctx = { brand: 'nine_of_cups', tz: TZ };
const NOC = 'TITLE: t\nCARD_1: a\nCARD_2: b\nCARD_3: c\nREADING: r\nDO: d';

function expectError(fn, code, status) {
  try { fn(); } catch (err) {
    assert.equal(err.code, code);
    if (status) assert.equal(err.status, status);
    return err;
  }
  assert.fail(`expected ${code}`);
}

test('free: five cards, long planners and a second follow-up ask for Plus (402)', async () => {
  const { app, user } = setup({ claude: fakeClaude({ text: '' }) });
  let err = expectError(() => app.createDraw(user, { mode: 'question', size: 5, situation: 'Move?' }, ctx), 'plus_required', 402);
  assert.equal(err.extra.entitlement, 'five_cards');
  err = expectError(() => app.createDraw(user, { mode: 'planner', areas: ['love'], period: 'month' }, ctx), 'plus_required');
  assert.equal(err.extra.entitlement, 'planner_long');
  app.createDraw(user, { mode: 'planner', areas: ['love'], period: 'week' }, ctx); // a week stays free

  const draw = app.createDraw(user, { mode: 'question', size: 3, situation: 'Move to Lisbon?' }, ctx);
  const picked = app.pick(user, draw.draw_id, { slots: [0, 1, 2] }, { tz: TZ });
  await app.settled(picked.reading_id);
  const f = app.followUp(user, picked.reading_id, { question: 'And work?' }, { tz: TZ });
  assert.equal(f.followups_left, 0);
  await app.settled(f.reading_id);
  err = expectError(() => app.followUp(user, picked.reading_id, { question: 'And love?' }, { tz: TZ }), 'plus_required');
  assert.equal(err.extra.entitlement, 'followups_3');
  const r = app.getReading(user, picked.reading_id);
  assert.equal(r.followups_limit, 1);
  assert.equal(r.followups_left, 0);
  // the daily reading itself is never behind Plus
  assert.equal(app.today(user, ctx).plan, 'free');
});

test('Plus: the same calls go through, and /today and /me carry the plan', async () => {
  const { app, user } = setup({ claude: fakeClaude({ text: '' }), plus: true });
  app.createDraw(user, { mode: 'question', size: 5, situation: 'Move?' }, ctx);
  const t = app.today(user, ctx);
  assert.equal(t.plan, 'plus');
  assert.ok(t.entitlements.includes('five_cards'));
  assert.ok(t.renews_at);
  assert.equal(app.getMe(user, { tz: TZ }).plan, 'plus');
});

test('every reading records its model and tokens; deep readings and Plus can use their own model', async () => {
  const claude = fakeClaude({ text: NOC });
  const { app, user, db } = setup({ claude });
  const { reading } = await readOnce(app, user, 'nine_of_cups');
  const row = db.prepare('SELECT model, input_tokens, output_tokens, cache_read_tokens FROM readings WHERE id = ?').get(reading.id);
  assert.equal(row.model, 'claude-opus-5-5'); // every route stays on Opus until the blind test
  assert.equal(row.input_tokens, 1000);
  assert.equal(row.output_tokens, 300);
  assert.equal(row.cache_read_tokens, 800);
  assert.equal(claude.calls.at(-1).model, 'claude-opus-5-5');
});

test('the arbiter: nothing before the first reading, then notifications, review, the Plus card, the offer', () => {
  const user = { onboarded_at: 1, joined_day: '2026-11-01', notif_daily: null };
  const r = (day, extra = {}) => ({ day, do_accepted: false, ...extra });
  const base = { user, day: '2026-11-01', readings: [], history: [], plus: false, nowMs: Date.parse('2026-11-01T10:00:00Z') };
  assert.equal(choosePrompt(base), null);
  assert.equal(choosePrompt({ ...base, user: { ...user, onboarded_at: null }, readings: [r('2026-11-01')] }), null);
  assert.equal(choosePrompt({ ...base, readings: [r('2026-11-01')] }).type, 'notifications');

  // "Not now" once: asked again after 14 days, then never.
  const no = (type, day, answer = 'not_now', data = {}) => ({ type, shown_day: day, answer, data });
  const after = (day) => ({ ...base, day, readings: [r('2026-11-01')] });
  assert.notEqual(choosePrompt({ ...after('2026-11-04'), history: [no('notifications', '2026-11-01')] })?.type, 'notifications');
  assert.equal(choosePrompt({ ...after('2026-11-15'), history: [no('notifications', '2026-11-01')] }).type, 'notifications');
  const asked = [no('notifications', '2026-11-01'), no('notifications', '2026-11-15')];
  assert.notEqual(choosePrompt({ ...after('2026-12-30'), history: asked })?.type, 'notifications');

  // Review: from day 5, after a good moment.
  const goodUser = { ...user, notif_daily: '08:00' };
  const three = [r('2026-11-01', { do_accepted: true }), r('2026-11-02', { do_accepted: true }), r('2026-11-03', { do_accepted: true })];
  assert.equal(choosePrompt({ ...base, user: goodUser, day: '2026-11-04', readings: three }), null);
  assert.equal(choosePrompt({ ...base, user: goodUser, day: '2026-11-05', readings: three }).type, 'review');

  // The Plus card on days 7-10; never for Plus users.
  const reviewed = [no('review', '2026-11-05', 'yes')];
  assert.equal(choosePrompt({ ...base, user: goodUser, day: '2026-11-08', readings: three, history: reviewed }).type, 'plus_card');
  assert.equal(choosePrompt({ ...base, user: goodUser, day: '2026-11-08', readings: three, history: reviewed, plus: true }), null);

  // The offer: after 7 active days, once, with a real 3-day deadline.
  const week = Array.from({ length: 7 }, (_, i) => r(`2026-11-0${i + 1}`));
  const seen = [...reviewed, no('plus_card', '2026-11-08', 'dismissed')];
  const offer = choosePrompt({ ...base, user: goodUser, day: '2026-11-09', readings: week, history: seen });
  assert.equal(offer.type, 'offer');
  assert.equal(offer.data.product.price, 2.99);
  assert.equal(offer.data.ends_at, new Date(base.nowMs + 3 * 86400_000).toISOString());
  assert.equal(choosePrompt({ ...base, user: goodUser, day: '2026-11-20', readings: week, history: [...seen, no('offer', '2026-11-09', 'dismissed', offer.data)] }), null);
});

test('one ask a day through /today, answered with POST /prompts; "Remind me" turns the reminder on', async () => {
  const { app, user, now } = setup({ claude: fakeClaude({ text: NOC }) });
  app.updateMe(user, { onboarded: true }, { tz: TZ });
  assert.equal(app.today(user, ctx).prompt, null); // nothing before the first reading
  await readOnce(app, user, 'nine_of_cups');
  const p = app.today(user, ctx).prompt;
  assert.equal(p.type, 'notifications');
  assert.equal(app.today(user, ctx).prompt.id, p.id); // the same ask until it is answered
  app.answerPrompt(user, p.id, { answer: 'yes', time: '20:00' });
  assert.equal(app.today(user, ctx).prompt, null); // and nothing else the same day
  assert.equal(app.getNotifications(user).daily, '20:00');
  now.days(1);
  assert.equal(app.today(user, ctx).prompt, null); // nothing left to ask yet
});

test('the offer shows in /today and /plus until its deadline', async () => {
  const { app, user, now } = setup({ claude: fakeClaude({ text: NOC }) });
  app.updateMe(user, { onboarded: true }, { tz: TZ });
  app.updateNotifications(user, { daily: '08:00' });
  for (let i = 0; i < 7; i++) { await readOnce(app, user, 'nine_of_cups'); now.days(1); }
  let t = app.today(user, ctx);
  // other asks (review, the Plus card) come first, one a day
  while (t.prompt && t.prompt.type !== 'offer') { app.answerPrompt(user, t.prompt.id, { answer: 'dismissed' }); now.days(1); t = app.today(user, ctx); }
  assert.equal(t.prompt.type, 'offer');
  assert.equal(t.offer.product.id, 'plus_monthly_offer');
  assert.equal(app.plusInfo(user, ctx).offer.product.price, 2.99);
  now.days(4);
  assert.equal(app.today(user, ctx).offer, null);
});

test('a former subscriber gets no free trial and no offer (audit 25 Nov 2026, item 11)', async () => {
  const { app, user, now, db } = setup({ claude: fakeClaude({ text: NOC }) });
  givePlus(db, user.id, now, { days: -1 }); // Plus ran out yesterday
  app.updateMe(user, { onboarded: true }, { tz: TZ });
  app.updateNotifications(user, { daily: '08:00' });
  for (let i = 0; i < 7; i++) { await readOnce(app, user, 'nine_of_cups'); now.days(1); }
  const shown = [];
  for (let i = 0; i < 5; i++) {
    const t = app.today(user, ctx);
    assert.equal(t.offer, null);
    if (t.prompt) { shown.push(t.prompt.type); app.answerPrompt(user, t.prompt.id, { answer: 'dismissed' }); }
    now.days(1);
  }
  assert.ok(!shown.includes('offer'), shown.join(', '));
  const info = app.plusInfo(user, ctx);
  assert.equal(info.plan, 'free');
  assert.equal(info.offer, null);
  assert.ok(info.products.every((p) => !p.trial_days));
  // Someone who never had Plus still sees the trial.
  const other = app.userByToken(app.createUser({ name: 'Bo' }, { tz: TZ }).token);
  assert.ok(app.plusInfo(other, ctx).products.some((p) => p.trial_days));
});

test('the store webhook sets and ends Plus; it needs the secret', () => {
  const { app, user, now } = setup();
  process.env.BILLING_WEBHOOK_SECRET = 'shh';
  try {
    const ev = (type, extra = {}) => ({ event: { type, app_user_id: user.id, product_id: 'plus_yearly', expiration_at_ms: now() + 7 * 86400_000, period_type: 'TRIAL', ...extra } });
    expectError(() => app.billingWebhook(ev('INITIAL_PURCHASE'), 'Bearer nope'), 'unauthorized');
    app.billingWebhook(ev('INITIAL_PURCHASE'), 'Bearer shh');
    let plan = app.plusInfo(user, ctx);
    assert.equal(plan.plan, 'plus');
    assert.equal(plan.trial, true);
    app.billingWebhook(ev('CANCELLATION'), 'shh');
    plan = app.plusInfo(user, ctx);
    assert.equal(plan.plan, 'plus'); // still Plus until the period ends
    assert.equal(plan.renews_at, null);
    assert.ok(plan.ends_at);
    app.billingWebhook(ev('EXPIRATION', { expiration_at_ms: now() - 1 }), 'shh');
    assert.equal(app.plusInfo(user, ctx).plan, 'free');
    assert.deepEqual(app.billingWebhook({ event: { type: 'INITIAL_PURCHASE', app_user_id: 'u_nobody' } }, 'shh'), { ok: true, ignored: 'unknown user' });
  } finally {
    delete process.env.BILLING_WEBHOOK_SECRET;
  }
  assert.equal(planFromStoreEvent({ type: 'BILLING_ISSUE' }), null);
});

test('history: free sees 30 days, Plus everything; the month recap is counts for free', async () => {
  const { app, user, now, db } = setup({ claude: fakeClaude({ text: NOC }) });
  for (let i = 0; i < 3; i++) { await readOnce(app, user, 'nine_of_cups'); now.days(10); }
  let h = app.history(user, ctx);
  assert.equal(h.readings.length, 2);
  assert.equal(h.hidden, 1);
  assert.equal(h.limit_days, 30);
  givePlus(db, user.id, now);
  h = app.history(user, ctx);
  assert.equal(h.readings.length, 3);
  assert.equal(h.hidden, 0);
  const rc = app.recap(user, { ...ctx, month: '2026-11' });
  assert.equal(rc.month, '2026-11');
  assert.equal(rc.readings, 2);
  assert.equal(rc.locked, false);
  assert.ok('returning' in rc);
});

test('notification rules: one a day, the chosen time, no reminder after reading, quiet hours', () => {
  const tz = TZ;
  const at = (iso) => Date.parse(iso);
  const user = { tone: 'gentle', notif_daily: '08:00', notif_deep: 1, notif_planner: 1, notif_monthly: 1, notif_quiet: '21:00-08:00', notif_paused: 0 };
  const readings = [{ day: '2026-11-13', mode: 'question' }];
  const due = (nowIso, extra = {}) => dueNotification({ user, brand: 'nine_of_cups', nowMs: at(nowIso), tz, readings, sent: [], offer: null, ...extra });

  // 08:00 in Bucharest is 06:00 UTC
  assert.equal(due('2026-11-14T05:59:00Z'), null);
  const morning = due('2026-11-14T06:00:00Z');
  assert.equal(morning.kind, 'morning');
  assert.equal(morning.body, 'How are you feeling today? Your card is waiting.');
  assert.equal(due('2026-11-14T08:30:00Z'), null); // more than an hour late: skipped, not sent late
  assert.equal(due('2026-11-14T06:00:00Z', { sent: [{ kind: 'morning', day: '2026-11-14', sent_at: 0 }] }), null);
  // read already: the weekly invitation to go deeper instead
  const read = [...readings, { day: '2026-11-14', mode: 'question' }];
  assert.equal(due('2026-11-14T06:00:00Z', { readings: read }).kind, 'deep');
  assert.equal(due('2026-11-14T06:00:00Z', { readings: read, sent: [{ kind: 'deep', day: '2026-11-10', sent_at: 0 }] }), null);
  // evening reminder copy in the direct tone
  const evening = dueNotification({ user: { ...user, notif_daily: '20:00', tone: 'direct' }, brand: 'nine_of_cups', nowMs: at('2026-11-14T18:05:00Z'), tz, readings, sent: [], offer: null });
  assert.equal(evening.body, 'Today’s card is still waiting. A new one comes at 4 am.');
  assert.ok(inQuietHours('22:00') && inQuietHours('07:59') && !inQuietHours('08:00') && !inQuietHours('20:59'));
  // paused: nothing but the trial reminder
  assert.equal(due('2026-11-14T06:00:00Z', { user: { ...user, notif_paused: 1 } }), null);
});

test('notification rules: trial end, the month, the offer once, win-back at 30 and 90 days', () => {
  const tz = TZ;
  const at = (iso) => Date.parse(iso);
  const user = { tone: 'gentle', notif_daily: '08:00', notif_deep: 1, notif_planner: 1, notif_monthly: 1, notif_quiet: '21:00-08:00', notif_paused: 1 };
  const base = { user, brand: 'nine_of_cups', tz, readings: [{ day: '2026-11-13', mode: 'question' }], sent: [], offer: null };

  const trialUser = { ...user, plus_until: at('2026-11-23T10:00:00Z'), plus_trial: 1, plus_renews: 1, plus_product: 'plus_yearly' };
  const trial = dueNotification({ ...base, user: trialUser, nowMs: at('2026-11-21T08:00:00Z') });
  assert.equal(trial.kind, 'trial_end');
  assert.equal(trial.body, 'Your free trial ends on 23 Nov. Then €39.99 a year.');
  assert.ok(!/expire|cancel/i.test(trial.body));

  const awake = { ...user, notif_paused: 0 };
  const month = dueNotification({ ...base, user: awake, nowMs: at('2026-12-01T07:10:00Z'), readings: [{ day: '2026-11-20', mode: 'open' }] });
  assert.equal(month.kind, 'month');
  assert.equal(month.body, 'November in cards is ready. December’s reading is waiting too.');

  const offer = { product: { id: 'plus_monthly_offer', price: 2.99 }, ends_at: '2026-11-16T10:00:00.000Z' };
  // A price offer by push needs the yes to offers (App Store 4.5.4).
  assert.notEqual(dueNotification({ ...base, user: awake, nowMs: at('2026-11-14T06:00:00Z'), offer })?.kind, 'offer');
  const o = dueNotification({ ...base, user: { ...awake, notif_offers: 1 }, nowMs: at('2026-11-14T06:00:00Z'), offer });
  assert.equal(o.kind, 'offer');
  assert.equal(o.body, 'Just for you: your first month of Plus for €2.99. Until Monday.');
  assert.notEqual(dueNotification({ ...base, user: awake, nowMs: at('2026-11-14T06:00:00Z'), offer, sent: [{ kind: 'offer', day: '2026-11-10', sent_at: 0 }] })?.kind, 'offer');

  const away30 = dueNotification({ ...base, user: awake, nowMs: at('2026-12-13T06:00:00Z') });
  assert.equal(away30.kind, 'winback');
  assert.equal(dueNotification({ ...base, user: awake, nowMs: at('2026-12-20T06:00:00Z') }), null); // no daily nagging after 30 days away
  const away90 = dueNotification({ ...base, user: awake, nowMs: at('2027-02-11T06:00:00Z'), sent: [{ kind: 'winback', day: '2026-12-13', sent_at: 0 }] });
  assert.equal(away90.kind, 'winback');
});

test('the scheduler sends to devices, logs, and pauses after 5 ignored reminders', async () => {
  const now = clock(Date.parse('2026-11-14T05:00:00Z'));
  const { app, user, db } = setup({ claude: fakeClaude({ text: NOC }), now });
  await readOnce(app, user, 'nine_of_cups');
  app.today(user, ctx); // stores the time zone
  app.updateNotifications(user, { daily: '08:00', deep: false });
  app.addDevice(user, { platform: 'ios', token: 'apns-token-1234' });
  const pushed = [];
  const notifier = createNotifier({ db, now, sender: { send: async (m) => pushed.push(m) }, brands: ['nine_of_cups'] });
  for (let i = 0; i < 6; i++) {
    now.set(`2026-11-${15 + i}T06:00:00Z`);
    await notifier.tick();
    await notifier.tick(); // a second tick the same minute sends nothing more
  }
  assert.equal(pushed.length, 5);
  assert.equal(pushed[0].device.token, 'apns-token-1234');
  assert.equal(app.getNotifications(user).paused, true);
  const id = pushed[0].data.id;
  app.notificationOpened(user, id);
  app.updateNotifications(user, { daily: '08:00' }); // turning reminders back on lifts the pause
  assert.equal(app.getNotifications(user).paused, false);
});
