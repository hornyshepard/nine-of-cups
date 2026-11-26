import { randomBytes } from 'node:crypto';
import { appDay, addDays, daysBetween, localClock } from './days.js';
import { isPlus, priceSet } from './plus.js';

// Push notifications (plan of 16 Nov 2026, "Notificări", with Dumitru's
// comments): one a day at most, only what the person asked for, in their tone.
// Never: fear of loss, guilt, fake urgency, promises about cards not yet drawn,
// a trial described as expiring, promos sent to everyone.

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const eur = (n) => `€${n.toFixed(2)}`;

// The copy, in English like the rest of the app. `gentle | direct` is the
// tone from the profile. Bad Star and lull only have their own daily lines;
// the other kinds use the shared copy.
const COPY = {
  nine_of_cups: {
    morning: { gentle: 'How are you feeling today? Your card is waiting.', direct: 'Your cards for today are ready. Let’s see what they say.' },
    evening: { gentle: 'A few hours left for today’s card. A new one comes at 4 am.', direct: 'Today’s card is still waiting. A new one comes at 4 am.' },
  },
  bad_star: {
    morning: { gentle: 'Your verdict for today is in, whenever you want it.', direct: 'Your verdict is in. Come and take it.' },
    evening: { gentle: 'Today’s verdict is still here. A new one comes at 4 am.', direct: 'Still no verdict today. A new one comes at 4 am.' },
  },
  lull: {
    morning: { gentle: 'Your card for tonight will be here, whenever you are.', direct: 'Tonight’s card is ready when you are.' },
    evening: { gentle: 'Tonight’s card is here, whenever you are.', direct: 'Tonight’s card is ready. One minute before sleep.' },
  },
};

const SHARED = {
  deep: () => 'Want to go deeper on today’s card?',
  planner_end: () => 'Your week with the cards is ending. Want to look back?',
  month: ({ month }) => `${MONTHS[(month + 11) % 12]} in cards is ready. ${MONTHS[month]}’s reading is waiting too.`,
  offer: ({ offer, endsWeekday }) => `Just for you: your first month of Plus for ${eur(offer.product.price)}. Until ${endsWeekday}.`,
  winback: () => 'A new moon, a new month. Your cards are here when you want them.',
  trial_end: ({ endDate, price, period }) => `Your free trial ends on ${endDate}. Then ${eur(price)} a ${period}.`,
};

export function copyFor(brand, kind, tone, vars = {}) {
  if (kind === 'morning' || kind === 'evening') return (COPY[brand] ?? COPY.nine_of_cups)[kind][tone === 'direct' ? 'direct' : 'gentle'];
  return SHARED[kind](vars);
}

const DEEP_EVERY_DAYS = 7;
const WINBACK_DAYS = [30, 90];
const AUTO_PAUSE_AFTER = 5;
const SEND_WINDOW_MIN = 60; // a reminder late by more than this is skipped, not sent hours late

const minutes = (hhmm) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3, 5));
const inWindow = (time, at) => minutes(time) >= minutes(at) && minutes(time) < minutes(at) + SEND_WINDOW_MIN;

export function inQuietHours(time, quiet = '21:00-08:00') {
  const [from, to] = quiet.split('-');
  const t = minutes(time);
  return minutes(from) <= minutes(to) ? t >= minutes(from) && t < minutes(to) : t >= minutes(from) || t < minutes(to);
}

// What, if anything, to send this person right now. Pure: the scheduler
// gathers the facts. Returns { kind, body, data? } or null.
//   readings: non-demo first readings, oldest first ({ day, mode, period, created_at })
//   sent: notifications already sent, oldest first ({ kind, day, sent_at })
//   offer: the person's running offer ({ product, ends_at }) or null
export function dueNotification({ user, brand, nowMs, tz, readings, sent, offer }) {
  const day = appDay(nowMs, tz);
  const clock = localClock(nowMs, tz);
  const plus = isPlus(user, nowMs);

  // Mandatory and outside every other rule: the trial reminder, 2 days before the end.
  if (plus && user.plus_trial && user.plus_renews && !sent.some((s) => s.kind === 'trial_end' && nowMs - s.sent_at < 10 * 86400_000)) {
    const endDay = appDay(user.plus_until, tz);
    if (daysBetween(day, endDay) <= 2 && clock.time >= '09:00' && !inQuietHours(clock.time, user.notif_quiet)) {
      const product = priceSet().find((p) => p.id === user.plus_product) ?? priceSet()[0];
      const end = new Date(user.plus_until);
      const endDate = end.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: tz });
      return { kind: 'trial_end', body: copyFor(brand, 'trial_end', user.tone, { endDate, price: product.price, period: product.period }) };
    }
  }

  if (user.notif_paused) return null;
  if (sent.some((s) => s.day === day)) return null; // one a day, all kinds together
  if (inQuietHours(clock.time, user.notif_quiet)) return null;

  const daily = readings.filter((r) => r.mode !== 'planner');
  const readToday = daily.some((r) => r.day === day);
  const lastDay = readings.at(-1)?.day ?? null;
  const at = user.notif_daily; // "08:00", "20:00" or null (no daily reminder)
  const sentKind = (k) => sent.filter((s) => s.kind === k);

  // The month that ended and the month ahead, on the 1st at 09:00, to people who read last month.
  if (user.notif_monthly && clock.date.endsWith('-01') && inWindow(clock.time, '09:00')) {
    const month = Number(clock.date.slice(5, 7)) - 1;
    const prev = addDays(clock.date, -1).slice(0, 7);
    if (readings.some((r) => r.day.startsWith(prev)) && !sentKind('month').some((s) => s.day.slice(0, 7) === day.slice(0, 7))) {
      return { kind: 'month', body: copyFor(brand, 'month', user.tone, { month }) };
    }
  }

  // A week planner that ends today, at 18:00 on its last day, whatever day it started on
  // (audit 25 Nov 2026: it was Sunday only, so only plans started on a Monday got it).
  if (user.notif_planner && inWindow(clock.time, '18:00')
    && readings.some((r) => r.mode === 'planner' && r.period === 'week' && addDays(r.day, 6) === day)) {
    return { kind: 'planner_end', body: copyFor(brand, 'planner_end', user.tone) };
  }

  const reminderTime = at ?? '12:00';

  // The personal offer, once, at the person's reminder time. A price offer is marketing,
  // so it goes out only to people who said yes to offers in You (App Store 4.5.4).
  if (offer && !plus && user.notif_offers && !sentKind('offer').length && inWindow(clock.time, reminderTime)) {
    const endsWeekday = WEEKDAYS[localClock(Date.parse(offer.ends_at), tz).weekday];
    return { kind: 'offer', body: copyFor(brand, 'offer', user.tone, { offer, endsWeekday }), data: { product: offer.product.id } };
  }

  // Coming back after 30 or 90 days away, once each, only to people who still have reminders on.
  if (at && lastDay && inWindow(clock.time, at)) {
    const away = daysBetween(lastDay, day);
    const step = WINBACK_DAYS.find((d) => away === d);
    if (step && !sentKind('winback').some((s) => daysBetween(lastDay, s.day) === step)) {
      return { kind: 'winback', body: copyFor(brand, 'winback', user.tone) };
    }
  }

  if (!at || !inWindow(clock.time, at)) return null;

  // Already read today: no reminder. At most once a week, the invitation to go deeper.
  if (readToday) {
    const lastDeep = sentKind('deep').at(-1);
    if (user.notif_deep && (!lastDeep || daysBetween(lastDeep.day, day) >= DEEP_EVERY_DAYS)) {
      return { kind: 'deep', body: copyFor(brand, 'deep', user.tone) };
    }
    return null;
  }
  // Only remind people who are still around: after 30 days away the win-back takes over.
  if (lastDay && daysBetween(lastDay, day) > WINBACK_DAYS[0]) return null;
  const kind = minutes(at) >= 16 * 60 ? 'evening' : 'morning';
  return { kind, body: copyFor(brand, kind, user.tone) };
}

// Sends to every device. Real APNs/FCM delivery plugs in here; until the
// platform decision (Capacitor + RevenueCat recommended) it only logs.
export const logSender = {
  async send({ device, body }) {
    console.log(`[push ${device.platform}] ${device.token.slice(0, 8)}…: ${body}`);
  },
};

export function createNotifier({ db, now = () => Date.now(), sender = logSender, brands = ['nine_of_cups'], getOffer }) {
  const q = (sql) => db.prepare(sql);

  async function tick() {
    const t = now();
    const users = q('SELECT DISTINCT u.* FROM users u JOIN devices d ON d.user_id = u.id').all();
    const out = [];
    for (const user of users) {
      const tz = user.tz || 'UTC';
      const devices = q('SELECT * FROM devices WHERE user_id = ?').all(user.id);
      for (const brand of brands) {
        const readings = q(`SELECT day, mode, period, created_at FROM readings
          WHERE user_id = ? AND brand = ? AND demo = 0 AND parent_id IS NULL ORDER BY created_at`).all(user.id, brand);
        if (!readings.length) continue;
        const sent = q('SELECT kind, day, sent_at, opened_at FROM notifications WHERE user_id = ? AND brand = ? ORDER BY sent_at').all(user.id, brand);
        const due = dueNotification({ user, brand, nowMs: t, tz, readings, sent, offer: getOffer?.(user, brand) ?? null });
        if (!due) continue;
        const id = `n_${randomBytes(9).toString('base64url')}`;
        q('INSERT INTO notifications (id, user_id, brand, kind, day, body, sent_at) VALUES (?, ?, ?, ?, ?, ?, ?)')
          .run(id, user.id, brand, due.kind, appDay(t, tz), due.body, t);
        q('INSERT INTO events (user_id, brand, type, payload, created_at) VALUES (?, ?, ?, ?, ?)')
          .run(user.id, brand, 'notif_sent', JSON.stringify({ id, kind: due.kind }), t);
        for (const device of devices) {
          try { await sender.send({ device, body: due.body, data: { id, kind: due.kind, brand, ...due.data } }); }
          catch (err) { console.error('push failed', device.platform, err.message); }
        }
        out.push({ user_id: user.id, brand, id, ...due });
        pauseIfIgnored(user, brand, t);
      }
    }
    return out;
  }

  // After 5 reminders in a row with no open, reminders pause until the person turns them back on.
  function pauseIfIgnored(user, brand, t) {
    const last = q(`SELECT opened_at FROM notifications WHERE user_id = ? AND brand = ? AND kind IN ('morning', 'evening', 'deep')
      ORDER BY sent_at DESC LIMIT ?`).all(user.id, brand, AUTO_PAUSE_AFTER);
    if (last.length === AUTO_PAUSE_AFTER && last.every((n) => !n.opened_at)) {
      q('UPDATE users SET notif_paused = 1 WHERE id = ?').run(user.id);
      q('INSERT INTO events (user_id, brand, type, payload, created_at) VALUES (?, ?, ?, ?, ?)')
        .run(user.id, brand, 'notif_disabled', JSON.stringify({ reason: 'ignored', after: AUTO_PAUSE_AFTER }), t);
    }
  }

  return { tick };
}
