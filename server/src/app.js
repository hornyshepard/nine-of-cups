import { randomBytes, timingSafeEqual } from 'node:crypto';
import { hashToken } from './db.js';
import { EventEmitter } from 'node:events';
import { BRANDS, MOODS, TOPICS, LULL_STEP_NAMES, RANKS } from './brands.js';
import { DECK, SUITS, CARD_BY_ID, REVERSED_CHANCE, drawCards } from './deck.js';
import { appDay, addDays, daysBetween, localHour } from './days.js';
import { generateReading, spreadOf, fallbackFields } from './reading.js';
import { neutralize } from './neutral.js';
import { zodiacOf, decanCard, birthCards, yearCard, parseBirthDate } from './astro.js';
import { MODES, AREAS, PERIODS, SIZES, buildSpread } from './spreads.js';
import { titlesOnPick, titlesOnDo, titlesOnCheckin, TITLES } from './titles.js';
import { MODELS } from './claude.js';
import { CURRENCY, FREE_LIMITS, OFFER, isPlus, everSubscribed, planOut, priceSet, productsFor, planFromStoreEvent } from './plus.js';
import { choosePrompt, activeOffer, ANSWERS } from './arbiter.js';

export class ApiError extends Error {
  constructor(status, code, message, extra = {}) {
    super(message);
    this.status = status;
    this.code = code;
    this.extra = extra;
  }
}

const DRAW_TTL_MS = 30 * 60_000;
const MAX_FOLLOWUPS = 3;
const DAY_MS = 86_400_000;
// New readings (follow-ups not counted) one person can start in any 24 hours, Plus included.
const READINGS_PER_DAY = 10;
const TZ_CHANGE_MS = DAY_MS;
const id = (prefix) => `${prefix}_${randomBytes(9).toString('base64url')}`;

// The core of the API, without HTTP. `now` and `random` are injectable for tests.
// `dailyOutputTokens`: the most output tokens the whole server may spend in any 24 hours;
// past it every reading comes from the card meanings (audit 25 Nov 2026). Unset: no cap.
export function createApp({ db, claude, demo = false, now = () => Date.now(), random = Math.random, dailyOutputTokens = null }) {
  const claudeClient = claude;
  const live = new EventEmitter();
  live.setMaxListeners(0);

  // ---------- helpers ----------

  const q = (sql) => db.prepare(sql);
  const userRow = (userId) => q('SELECT * FROM users WHERE id = ?').get(userId);
  const plusNow = (userId) => isPlus(userRow(userId), now());
  const followupLimit = (userId) => (plusNow(userId) ? MAX_FOLLOWUPS : FREE_LIMITS.followups);
  const plusRequired = (entitlement, message) => new ApiError(402, 'plus_required', message, { entitlement });

  function logEvent(user, brand, type, payload) {
    q('INSERT INTO events (user_id, brand, type, payload, created_at) VALUES (?, ?, ?, ?, ?)')
      .run(user.id, brand, type, JSON.stringify(payload), now());
    return { type, ...payload };
  }

  function readingsOf(user, brand) {
    return q('SELECT * FROM readings WHERE user_id = ? AND brand = ? ORDER BY created_at').all(user.id, brand).map(rowToReading);
  }

  function rowToReading(r) {
    return {
      ...r,
      cards: JSON.parse(r.cards),
      fields: JSON.parse(r.fields),
      spread: r.spread ? JSON.parse(r.spread) : null,
      areas: JSON.parse(r.areas ?? '[]'),
      profile: r.profile ? JSON.parse(r.profile) : null,
      neutral: r.neutral ? JSON.parse(r.neutral) : null,
      period_label: r.period ? PERIODS[r.period].label : null,
      do_accepted: !!r.do_accepted,
      landed: r.landed === null ? null : !!r.landed,
      demo: !!r.demo,
    };
  }

  // `positions` comes from the reading's spread (see spreadOf).
  function cardOut(c, pos, firstTime = false) {
    const card = CARD_BY_ID.get(c.id);
    return {
      id: card.id, name: card.name, number: card.number, suit: card.suit, arcana: card.arcana,
      reversed: c.reversed, image: `/cards/${card.id}.jpg`,
      position: pos.label, role: pos.role ?? null, area: pos.area ?? null, segment: pos.segment ?? null,
      first_time: firstTime,
    };
  }

  function readingOut(r, { withFollowups = true } = {}) {
    const { positions } = spreadOf(r);
    const out = {
      id: r.id, date: r.day, brand: r.brand, mode: r.mode ?? null, situation: r.situation, topic: r.topic,
      areas: r.areas, period: r.period ?? null, parent_id: r.parent_id ?? null,
      cards: r.cards.map((c, i) => cardOut(c, positions[i], c.first_time)),
      fields: r.fields, status: r.status, do_accepted: r.do_accepted, mood: r.mood, landed: r.landed,
    };
    // Only on a demo server: the hidden neutral question, so the team can check it.
    if (demo && r.neutral) out.neutral_debug = r.neutral.question;
    if (withFollowups && !r.parent_id) {
      out.followups = followupsOf(r.id).map((f) => readingOut(f, { withFollowups: false }));
      const limit = followupLimit(r.user_id);
      out.followups_left = Math.max(0, limit - out.followups.length);
      out.followups_limit = limit;
    }
    return out;
  }

  const followupsOf = (id) => q('SELECT * FROM readings WHERE parent_id = ? ORDER BY created_at').all(id).map(rowToReading);

  // Days in a row ending today or yesterday (a streak is not lost until a day is skipped).
  // One weekly pause (plan of 16 Nov 2026, streak S1): a single missed day is
  // covered on its own when no other pause was used in the 6 days before it.
  // Paused days keep the streak but do not add to it.
  function streakInfo(days, today) {
    const sorted = [...new Set(days)].filter((d) => d <= today).sort();
    let n = 0;
    let last = null;
    let lastPause = null;
    const pauseFree = (day) => !lastPause || daysBetween(lastPause, day) >= 7;
    for (const d of sorted) {
      const gap = last ? daysBetween(last, d) : 1;
      if (gap === 1) n++;
      else if (gap === 2 && pauseFree(addDays(d, -1))) { lastPause = addDays(d, -1); n++; }
      else n = 1;
      last = d;
    }
    // Still alive: read today or yesterday, or the day before with yesterday paused.
    const yesterday = addDays(today, -1);
    let pending = false;
    if (!last || (last !== today && last !== yesterday)) {
      if (last && last === addDays(today, -2) && pauseFree(yesterday)) pending = true;
      else n = 0;
    }
    const pauses_left = pending || (lastPause && daysBetween(lastPause, today) < 7) ? 0 : 1;
    return { streak: n, pauses_left };
  }
  const streakOf = (days, today) => streakInfo(days, today).streak;

  const countedDays = (readings) => [...new Set(readings.filter((r) => !r.demo).map((r) => r.day))];

  function ownReading(user, readingId) {
    const row = q('SELECT * FROM readings WHERE id = ? AND user_id = ?').get(readingId, user.id);
    if (!row) throw new ApiError(404, 'not_found', 'No such reading.');
    return rowToReading(row);
  }

  // ---------- users ----------

  // The name is optional (App Store 5.1.1(x)): an empty name is allowed.
  function createUser({ name = '' }, { tz }) {
    if (typeof name !== 'string' || name.length > 40) {
      throw new ApiError(400, 'invalid_input', 'name must be up to 40 characters.', { field: 'name' });
    }
    const user = { id: id('u'), token: randomBytes(24).toString('base64url') };
    // Reversals start off: many readers skip them, and onboarding asks.
    q('INSERT INTO users (id, token, name, created_at, joined_day, reversals, tz, tz_set_at) VALUES (?, ?, ?, ?, ?, 0, ?, ?)')
      .run(user.id, hashToken(user.token), name.trim(), now(), appDay(now(), tz), tz, now());
    return { user_id: user.id, token: user.token };
  }

  function userByToken(token) {
    return token ? q('SELECT * FROM users WHERE token = ?').get(hashToken(token)) : undefined;
  }

  // The person's time zone decides which day it is. It is kept on the person and changes at most
  // once a day: otherwise switching X-Timezone between far zones gives two daily readings in one
  // day (audit of 17 Nov 2026). Someone who really travels gets the new zone within a day.
  function zoneFor(user, tz) {
    if (user.tz === tz) return tz;
    if (!user.tz || now() - (user.tz_set_at ?? 0) >= TZ_CHANGE_MS) {
      q('UPDATE users SET tz = ?, tz_set_at = ? WHERE id = ?').run(tz, now(), user.id);
      user.tz = tz;
      user.tz_set_at = now();
      return tz;
    }
    return user.tz;
  }

  // ---------- profile (onboarding) ----------

  // The profile with the cards computed from the birth date. Snapshotted into
  // every reading so the prompt can use it.
  function profileOf(user, tz) {
    const b = parseBirthDate(user.birth_date);
    const year = Number(appDay(now(), tz).slice(0, 4));
    return {
      name: user.name,
      birth_date: user.birth_date ?? null,
      zodiac: b ? { ...zodiacOf(b.month, b.day), decan_card: decanCard(b.month, b.day) } : null,
      birth_cards: b ? birthCards(b.year, b.month, b.day) : [],
      year_card: b ? yearCard(b.month, b.day, year) : null,
      areas: JSON.parse(user.areas ?? '[]'),
      tone: user.tone ?? 'gentle',
      reversals: user.reversals !== 0,
      onboarded: !!user.onboarded_at,
      ai_consent: !!user.ai_consent_at, // only a recorded yes counts; no answer yet is not a yes (5.1.2)
    };
  }

  function getMe(user, { tz }) {
    return { ...profileOf(user, tz), ...planOut(user, now()), notifications: notifPrefs(user) };
  }

  function updateMe(user, body, { tz }) {
    const set = {};
    if ('name' in body) {
      if (typeof body.name !== 'string' || body.name.length > 40) {
        throw new ApiError(400, 'invalid_input', 'name must be up to 40 characters.', { field: 'name' });
      }
      set.name = body.name.trim();
    }
    if ('birth_date' in body) {
      if (body.birth_date !== null && !parseBirthDate(body.birth_date)) {
        throw new ApiError(400, 'invalid_input', 'Enter your birth date as a full date.', { field: 'birth_date' });
      }
      if (body.birth_date && body.birth_date > appDay(now(), tz)) {
        throw new ApiError(400, 'invalid_input', 'Your birth date cannot be in the future.', { field: 'birth_date' });
      }
      set.birth_date = body.birth_date;
    }
    if ('areas' in body) {
      const a = body.areas;
      if (!Array.isArray(a) || a.length > Object.keys(AREAS).length || !a.every((x) => x in AREAS) || new Set(a).size !== a.length) {
        throw new ApiError(400, 'invalid_input', `areas must be a list of ${Object.keys(AREAS).join(', ')}.`, { field: 'areas' });
      }
      set.areas = JSON.stringify(a);
    }
    if ('tone' in body) {
      if (!['gentle', 'direct'].includes(body.tone)) throw new ApiError(400, 'invalid_input', 'tone must be gentle or direct.', { field: 'tone' });
      set.tone = body.tone;
    }
    if ('reversals' in body) {
      if (typeof body.reversals !== 'boolean') throw new ApiError(400, 'invalid_input', 'reversals must be true or false.', { field: 'reversals' });
      set.reversals = body.reversals ? 1 : 0;
    }
    if (body.onboarded === true && !user.onboarded_at) set.onboarded_at = now();
    // The yes or no to AI readings (App Store 5.1.2(i)). No: readings come from the card meanings only.
    if ('ai_consent' in body) {
      if (typeof body.ai_consent !== 'boolean') throw new ApiError(400, 'invalid_input', 'ai_consent must be true or false.', { field: 'ai_consent' });
      if (body.ai_consent) { set.ai_declined = 0; if (!user.ai_consent_at) set.ai_consent_at = now(); } else { set.ai_declined = 1; set.ai_consent_at = null; }
    }
    for (const [k, v] of Object.entries(set)) q(`UPDATE users SET ${k} = ? WHERE id = ?`).run(v, user.id);
    const fresh = userRow(user.id);
    return { ...profileOf(fresh, tz), ...planOut(fresh, now()), notifications: notifPrefs(fresh) };
  }

  // ---------- 1. Ask ----------

  const isDaily = (r) => r.mode !== 'planner' && r.mode !== 'followup';

  // Planner readings still running: made less than one period ago.
  function activePlans(readings, day) {
    return readings
      .filter((r) => r.mode === 'planner' && !r.demo && daysBetween(r.day, day) < PERIODS[r.period].days)
      .map((r) => ({
        reading_id: r.id, period: r.period, areas: r.areas, date: r.day,
        until: addDays(r.day, PERIODS[r.period].days - 1), title: r.fields.TITLE ?? null,
      }));
  }

  function today(user, { brand, tz, demo: isDemo = false }) {
    const day = appDay(now(), tz);
    const readings = readingsOf(user, brand);
    const todays = readings.find((r) => r.day === day && !r.demo && isDaily(r));
    // The same check the draw makes, so Home never offers a reading the draw then refuses (audit 25 Nov 2026).
    let canRead = true;
    try { assertCanRead(user, brand, tz, isDemo); } catch (err) { if (!(err instanceof ApiError)) throw err; canRead = false; }
    let pending = null;
    if (brand === 'bad_star') {
      const y = readings.findLast((r) => r.day === addDays(day, -1) && !r.demo && r.landed === null);
      if (y) pending = { reading_id: y.id, date: y.day, title: y.fields.TITLE ?? null };
    }
    return {
      name: user.name,
      onboarded: !!user.onboarded_at,
      date: day,
      day_number: daysBetween(user.joined_day, day) + 1,
      joined_at: user.joined_day,
      streak: streakOf(countedDays(readings), day),
      pauses_left: streakInfo(countedDays(readings), day).pauses_left,
      readings_left: canRead ? 1 : 0,
      today_reading: todays ? readingOut(todays) : null,
      pending_checkin: pending,
      plans: activePlans(readings, day),
      ...planOut(userRow(user.id), now()),
      prompt: promptFor(userRow(user.id), brand, day, readings),
      offer: activeOffer(promptHistory(user, brand), now(), userRow(user.id)),
      notifications_paused: !!userRow(user.id).notif_paused,
    };
  }

  function checkin(user, { reading_id, landed }, { brand, tz }) {
    if (brand !== 'bad_star') throw new ApiError(400, 'invalid_input', 'Check-ins exist only in Bad Star.');
    if (typeof landed !== 'boolean') throw new ApiError(400, 'invalid_input', 'landed must be true or false.', { field: 'landed' });
    const r = ownReading(user, reading_id);
    if (r.brand !== brand) throw new ApiError(404, 'not_found', 'No such reading.');
    if (r.day >= appDay(now(), tz)) throw new ApiError(400, 'invalid_input', "Today's reading can be checked in from tomorrow.");
    if (r.landed !== null) throw new ApiError(400, 'invalid_input', 'This reading already has a check-in.');
    q('UPDATE readings SET landed = ?, checked_in_at = ? WHERE id = ?').run(landed ? 1 : 0, now(), r.id);
    const readings = readingsOf(user, brand);
    const unlocks = [logEvent(user, brand, 'checkin_answered', { reading_id: r.id, landed, hit_rate: hitRate(readings) })];
    unlocks.push(...awardTitles(user, brand, titlesOnCheckin(readings)));
    return { hit_rate: hitRate(readings), unlocks };
  }

  // ---------- 2. Draw ----------

  // One daily reading (a question or no question) per day. A planner reading
  // for an area and a period cannot be redrawn until that period is over.
  // Every reading costs a call to Claude, so on top of the rules above there is a budget per
  // person over the last 24 hours (not per calendar day, so time zones cannot stretch it).
  function assertCanRead(user, brand, tz, isDemo, mode = null, period = null, areas = []) {
    if (isDemo) return;
    const day = appDay(now(), tz);
    const readings = readingsOf(user, brand).filter((r) => !r.demo);
    assertBudget(user);
    if (mode !== 'planner') {
      const existing = readings.find((r) => r.day === day && isDaily(r));
      if (existing) throw new ApiError(409, 'already_read_today', 'You already had your reading today.', { reading_id: existing.id });
      // Days only move forward: a zone change cannot reopen a day before the last daily reading.
      const latest = readings.findLast(isDaily);
      if (latest && latest.day > day) throw new ApiError(409, 'already_read_today', 'You already had your reading today.', { reading_id: latest.id });
      return;
    }
    const plan = activePlans(readings, day).find((p) => p.period === period && p.areas.some((a) => areas.includes(a)));
    if (plan) {
      throw new ApiError(409, 'already_planned', `You already read ${PERIODS[period].label} for ${plan.areas.join(', ')}. It runs until ${plan.until}.`, { reading_id: plan.reading_id, until: plan.until });
    }
    if (!plusNow(user.id)) {
      // Across brands: each brand is the same Claude bill (audit 25 Nov 2026).
      const plans = q("SELECT COUNT(*) AS n FROM readings WHERE user_id = ? AND demo = 0 AND mode = 'planner' AND created_at > ?")
        .get(user.id, now() - DAY_MS).n;
      if (plans >= FREE_LIMITS.planners_per_day) throw dailyLimit();
    }
  }

  // Every reading, follow-ups included and across all brands, is a call to Claude (audit 25 Nov 2026).
  function assertBudget(user) {
    const lastDay = q('SELECT COUNT(*) AS n FROM readings WHERE user_id = ? AND demo = 0 AND created_at > ?')
      .get(user.id, now() - DAY_MS).n;
    if (lastDay >= READINGS_PER_DAY) throw dailyLimit();
  }

  const dailyLimit = () => new ApiError(429, 'daily_limit', "That's all the readings for today. The cards will be here tomorrow.");

  function validText(value, field, { required }) {
    if (value === undefined || value === null || value === '') {
      if (required) throw new ApiError(400, 'invalid_input', `${field} must be 1 to 400 characters.`, { field });
      return null;
    }
    if (typeof value !== 'string' || !value.trim() || value.length > 400) {
      throw new ApiError(400, 'invalid_input', `${field} must be 1 to 400 characters.`, { field });
    }
    return value.trim();
  }

  function createDraw(user, body, { brand, tz, demo: wantsDemo }) {
    const { mode = null, topic = null } = body;
    const isDemo = demo && wantsDemo;
    if (mode !== null && !MODES.includes(mode)) throw new ApiError(400, 'invalid_input', `mode must be one of ${MODES.join(', ')}.`, { field: 'mode' });
    if (topic !== null && !TOPICS.includes(topic)) {
      throw new ApiError(400, 'invalid_input', `topic must be one of ${TOPICS.join(', ')} or null.`, { field: 'topic' });
    }

    let spread = null;
    let areas = [];
    let period = null;
    const situation = validText(body.situation, 'situation', { required: mode === null || mode === 'question' });
    if (mode === 'question' || mode === 'open') {
      const size = body.size ?? 3;
      if (!SIZES[mode].includes(size)) throw new ApiError(400, 'invalid_input', `size must be one of ${SIZES[mode].join(', ')}.`, { field: 'size' });
      if (!FREE_LIMITS.question_sizes.includes(size) && !plusNow(user.id)) throw plusRequired('five_cards', 'Five-card spreads are part of Plus.');
      assertCanRead(user, brand, tz, isDemo, mode);
      spread = buildSpread({ mode, size });
    } else if (mode === 'planner') {
      areas = body.areas;
      period = body.period;
      if (!Array.isArray(areas) || !areas.length || areas.length > 4 || !areas.every((a) => a in AREAS) || new Set(areas).size !== areas.length) {
        throw new ApiError(400, 'invalid_input', `areas must be 1 to 4 of ${Object.keys(AREAS).join(', ')}.`, { field: 'areas' });
      }
      if (!(period in PERIODS)) throw new ApiError(400, 'invalid_input', `period must be one of ${Object.keys(PERIODS).join(', ')}.`, { field: 'period' });
      if (!FREE_LIMITS.planner_periods.includes(period) && !plusNow(user.id)) throw plusRequired('planner_long', 'Plans for a month or longer are part of Plus.');
      assertCanRead(user, brand, tz, isDemo, mode, period, areas);
      spread = buildSpread({ mode, areas, period, day: appDay(now(), tz) });
    } else {
      assertCanRead(user, brand, tz, isDemo);
    }

    const b = BRANDS[brand];
    const picks = spread ? spread.positions.length : b.picks;
    const slots = spread ? (picks <= 3 ? 9 : Math.min(78, picks * 2 + 2)) : b.slots;
    const positions = spread ? spread.positions : b.positions.map((label) => ({ label }));
    const draw = { id: id('d'), expires_at: now() + DRAW_TTL_MS };
    q(`INSERT INTO draws (id, user_id, brand, situation, topic, demo, created_at, expires_at, mode, spread, areas, period)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
      .run(draw.id, user.id, brand, situation ?? '', topic, isDemo ? 1 : 0, now(), draw.expires_at,
        mode, spread && JSON.stringify({ ...spread, slots }), JSON.stringify(areas), period);
    return {
      draw_id: draw.id,
      spread: { slots, picks, positions: spread ? positions : b.positions },
      expires_at: new Date(draw.expires_at).toISOString(),
    };
  }

  function pick(user, drawId, { slots }, { tz }) {
    const draw = q('SELECT * FROM draws WHERE id = ? AND user_id = ?').get(drawId, user.id);
    if (!draw) throw new ApiError(404, 'not_found', 'No such draw.');
    if (draw.used || draw.expires_at < now()) throw new ApiError(410, 'draw_expired', 'This draw is over. Start a new one.');
    const brand = draw.brand;
    const spread = draw.spread ? JSON.parse(draw.spread) : null;
    const picks = spread ? spread.positions.length : BRANDS[brand].picks;
    const maxSlots = spread ? spread.slots : BRANDS[brand].slots;
    if (!Array.isArray(slots) || slots.length !== picks || new Set(slots).size !== slots.length
      || !slots.every((s) => Number.isInteger(s) && s >= 0 && s < maxSlots)) {
      throw new ApiError(400, 'invalid_input', `Pick ${picks} different slot(s) between 0 and ${maxSlots - 1}.`, { field: 'slots' });
    }
    const areas = JSON.parse(draw.areas ?? '[]');
    assertCanRead(user, brand, tz, !!draw.demo, draw.mode, draw.period, areas);

    const profile = profileOf(q('SELECT * FROM users WHERE id = ?').get(user.id), tz);
    const before = readingsOf(user, brand);
    const seen = new Set(before.flatMap((r) => r.cards.map((c) => c.id)));
    const cards = drawCards(picks, random).map((c) => ({
      ...c, reversed: profile.reversals && c.reversed, first_time: !seen.has(c.id),
    }));
    if (spread) delete spread.slots;
    const reading = {
      id: id('r'), brand, day: appDay(now(), tz), situation: draw.situation, topic: draw.topic, cards,
      mode: draw.mode, spread, areas, period: draw.period, profile,
      period_label: draw.period ? PERIODS[draw.period].label : null,
    };
    q('UPDATE draws SET used = 1 WHERE id = ?').run(draw.id);
    q(`INSERT INTO readings (id, user_id, brand, draw_id, day, local_hour, created_at, demo, situation, topic, cards, mode, spread, areas, period, profile)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
      .run(reading.id, user.id, brand, draw.id, reading.day, localHour(now(), tz), now(), draw.demo, reading.situation, reading.topic,
        JSON.stringify(cards), reading.mode, spread && JSON.stringify(spread), JSON.stringify(areas), reading.period, JSON.stringify(profile));

    const unlocks = pickEvents(user, brand, reading, before, !!draw.demo);
    startGeneration(user, reading);
    const { positions } = spreadOf(reading);
    return { cards: cards.map((c, i) => cardOut(c, positions[i], c.first_time)), reading_id: reading.id, unlocks };
  }

  function pickEvents(user, brand, reading, before, isDemo) {
    const unlocks = [logEvent(user, brand, 'reading_started', { reading_id: reading.id, cards: reading.cards.map((c) => c.id) })];
    for (const c of reading.cards.filter((c) => c.first_time)) unlocks.push(logEvent(user, brand, 'card_first_seen', { card_id: c.id }));
    if (isDemo) return unlocks;

    const prevDays = countedDays(before);
    if (!prevDays.includes(reading.day)) {
      const last = prevDays.at(-1);
      const nowInfo = streakInfo([...prevDays, reading.day], reading.day);
      if (last && daysBetween(last, reading.day) > 1 && brand !== 'lull') {
        const previous = streakOf(prevDays, last);
        if (nowInfo.streak > 1) unlocks.push(logEvent(user, brand, 'streak_paused', { streak: nowInfo.streak, pauses_left: nowInfo.pauses_left }));
        else unlocks.push(logEvent(user, brand, 'streak_broken', { previous }));
      }
      unlocks.push(logEvent(user, brand, 'streak_updated', { streak: nowInfo.streak }));
    }
    if (brand === 'nine_of_cups') {
      const seenBefore = new Set(before.flatMap((r) => r.cards.map((c) => c.id))).size;
      const seenNow = seenBefore + reading.cards.filter((c) => c.first_time).length;
      const rank = rankFor(seenNow);
      if (rank.name !== rankFor(seenBefore).name) unlocks.push(logEvent(user, brand, 'rank_up', { rank: rank.name }));
    }
    if (brand === 'lull') unlocks.push(logEvent(user, brand, 'journey_step', { step: lullSteps(before) + 1 }));
    if (brand === 'bad_star') {
      const all = readingsOf(user, brand);
      unlocks.push(...awardTitles(user, brand, titlesOnPick(all)));
    }
    return unlocks;
  }

  // ---------- 3. Reading ----------

  function storeEvent(readingId, event, data) {
    if (deletedReadings.has(readingId)) return; // the account was deleted while this reading was being written
    const { n } = q('SELECT COUNT(*) AS n FROM reading_events WHERE reading_id = ?').get(readingId);
    const seq = n + 1;
    q('INSERT INTO reading_events (reading_id, seq, event, data) VALUES (?, ?, ?, ?)').run(readingId, seq, event, JSON.stringify(data));
    live.emit(readingId, { seq, event, data });
  }

  // Someone who said no to AI readings (or has not said yes) never reaches Claude: the reading comes from the card meanings.
  const NO_AI = {
    complete: async () => { throw new Error('no AI: the person said no'); },
    stream: async function* stream() { throw new Error('no AI: the person said no'); },
  };

  function overSpend() {
    if (!dailyOutputTokens) return false;
    const spent = q('SELECT COALESCE(SUM(output_tokens), 0) AS n FROM readings WHERE created_at > ?').get(now() - DAY_MS).n;
    if (spent < dailyOutputTokens) return false;
    console.error(`daily output budget reached (${spent} of ${dailyOutputTokens} tokens): readings use the card meanings`);
    return true;
  }

  function startGeneration(user, reading) {
    // Claude only after a recorded yes: someone who said no, or has not answered yet, gets the card meanings.
    const declined = !q('SELECT ai_consent_at FROM users WHERE id = ?').get(user.id)?.ai_consent_at;
    const claude = declined || overSpend() ? NO_AI : claudeClient;
    let rewriteUsage = null;
    const done = (async () => {
      // The neutral frame: the reading only ever sees the calm, fact-only form of what they wrote.
      if (reading.situation && ['question', 'planner', 'followup'].includes(reading.mode)) {
        const { usage, ...neutral } = await neutralize({ claude, text: reading.situation, mode: reading.mode });
        reading.neutral = neutral;
        rewriteUsage = usage ?? null;
        q('UPDATE readings SET neutral = ? WHERE id = ?').run(JSON.stringify(reading.neutral), reading.id);
      }
      const result = await generateReading({ claude, reading, model: modelFor(user, reading), emit: (e, d) => storeEvent(reading.id, e, d) });
      if (result.error && !declined) console.error('claude call failed, using the card meanings:', reading.id, result.error.message);
      // The tokens of a reading include its neutral rewrite, so the daily cap counts both (audit 25 Nov 2026).
      const add = (k) => (result.usage?.[k] == null && rewriteUsage?.[k] == null ? null : (result.usage?.[k] ?? 0) + (rewriteUsage?.[k] ?? 0));
      const u = { input_tokens: add('input_tokens'), output_tokens: add('output_tokens'), cache_read_tokens: add('cache_read_tokens') };
      q('UPDATE readings SET fields = ?, status = ?, model = ?, input_tokens = ?, output_tokens = ?, cache_read_tokens = ? WHERE id = ?')
        .run(JSON.stringify(result.fields), result.status, result.model ?? null, u.input_tokens ?? null, u.output_tokens ?? null, u.cache_read_tokens ?? null, reading.id);
      const full = readingOut(ownReading(user, reading.id));
      logEvent(user, reading.brand, 'reading_completed', { reading_id: reading.id, status: result.status });
      storeEvent(reading.id, 'done', { status: result.status, reading: full });
    })().catch((err) => {
      console.error('reading generation failed, using the card meanings:', reading.id, err);
      finishWithMeanings(reading.id);
    });
    generations.set(reading.id, done);
    // Both shrink again once the reading is written (audit 25 Nov 2026: they only grew).
    done.finally(() => { if (generations.get(reading.id) === done) generations.delete(reading.id); deletedReadings.delete(reading.id); });
  }

  // A reading that failed, or was cut off by a restart, ends with the card meanings and a `done`
  // event. Otherwise it stays `streaming` for good: the spinner never ends and follow-ups are refused.
  function finishWithMeanings(readingId) {
    try {
      const row = q("SELECT * FROM readings WHERE id = ? AND status = 'streaming'").get(readingId);
      if (!row || deletedReadings.has(readingId)) return;
      const r = rowToReading(row);
      q("UPDATE readings SET fields = ?, status = 'fallback' WHERE id = ?").run(JSON.stringify(fallbackFields(r)), readingId);
      storeEvent(readingId, 'done', { status: 'fallback', reading: readingOut(rowToReading(q('SELECT * FROM readings WHERE id = ?').get(readingId))) });
    } catch (err) {
      console.error('could not finish the reading', readingId, err);
      storeEvent(readingId, 'error', { code: 'server_error' });
    }
  }
  const generations = new Map();
  const deletedReadings = new Set();

  // The deep reading (five cards, plans of a month or longer) has its own model;
  // otherwise Plus and free can read on different models (see claude.js).
  function modelFor(user, reading) {
    const deep = (reading.mode === 'question' && reading.cards.length === 5)
      || (reading.mode === 'planner' && !FREE_LIMITS.planner_periods.includes(reading.period));
    if (deep) return MODELS.deep;
    return plusNow(user.id) ? MODELS.plus : MODELS.free;
  }

  // Replays stored events after `afterSeq`, then follows live ones until done.
  function subscribe(user, readingId, afterSeq, send) {
    ownReading(user, readingId);
    let closed = false;
    let last = afterSeq;
    const finish = () => { closed = true; live.off(readingId, onLive); };
    const onLive = (ev) => {
      if (closed || ev.seq <= last) return;
      last = ev.seq;
      send(ev);
      if (ev.event === 'done' || ev.event === 'error') finish();
    };
    live.on(readingId, onLive);
    for (const row of q('SELECT * FROM reading_events WHERE reading_id = ? AND seq > ? ORDER BY seq').all(readingId, afterSeq)) {
      onLive({ seq: row.seq, event: row.event, data: JSON.parse(row.data) });
      if (closed) break;
    }
    return { close: finish, get finished() { return closed; } };
  }

  function getReading(user, readingId) {
    return readingOut(ownReading(user, readingId));
  }

  // A follow-up question on a finished reading: one clarifier card, read in
  // the light of the cards already on the table. Up to MAX_FOLLOWUPS each.
  function followUp(user, readingId, { question }, { tz }) {
    let root = ownReading(user, readingId);
    if (root.parent_id) root = ownReading(user, root.parent_id);
    const text = validText(question, 'question', { required: true });
    if (root.status === 'streaming') throw new ApiError(409, 'reading_not_ready', 'Wait for the reading to finish first.');
    const earlier = followupsOf(root.id);
    const limit = followupLimit(user.id);
    if (earlier.length >= limit && limit < MAX_FOLLOWUPS) throw plusRequired('followups_3', 'More follow-up questions are part of Plus.');
    if (earlier.length >= MAX_FOLLOWUPS) {
      throw new ApiError(409, 'followup_limit', `A reading takes up to ${MAX_FOLLOWUPS} follow-up questions. Start a new reading for more.`);
    }
    if (!root.demo) assertBudget(user);
    const profile = profileOf(q('SELECT * FROM users WHERE id = ?').get(user.id), tz);
    const onTable = new Set([...root.cards, ...earlier.flatMap((f) => f.cards)].map((c) => c.id));
    // Drawn from what is left of the deck, never a card already on the table.
    const pool = DECK.filter((c) => !onTable.has(c.id));
    const card = { id: pool[Math.floor(random() * pool.length)].id, reversed: random() < REVERSED_CHANCE };
    const seen = new Set(readingsOf(user, root.brand).flatMap((r) => r.cards.map((c) => c.id)));
    const cards = [{ ...card, reversed: profile.reversals && card.reversed, first_time: !seen.has(card.id) }];

    const rootSpread = spreadOf(root);
    const context = [
      `Earlier ${root.mode === 'planner' ? `planner reading (${PERIODS[root.period].label}, ${root.areas.join(', ')})` : 'reading'}${root.situation ? `, about: ${root.neutral?.question ?? root.situation}` : ''}.`,
      ...root.cards.map((c, i) => `Earlier card ${i + 1}, "${rootSpread.positions[i].label}": ${CARD_BY_ID.get(c.id).name}${c.reversed ? ', reversed' : ''}.`),
      root.fields.GIST ? `Earlier answer in short: ${root.fields.GIST}` : (root.fields.TITLE ? `Earlier answer: ${root.fields.TITLE}` : null),
      ...earlier.map((f) => `Earlier follow-up: ${f.neutral?.question ?? f.situation} → ${f.fields.TITLE ?? ''}`),
    ].filter(Boolean).join('\n');
    const spread = {
      positions: [{ label: 'the clarifier', role: 'clarifier' }],
      labels: ['TITLE', 'CARD_1', 'READING', 'IF_THEN', 'DO'],
      fields: {
        TITLE: 'the answer to the follow-up in 2 to 5 plain words',
        CARD_1: 'what the new card says about the follow-up question, 1 or 2 short sentences, under 30 words',
        READING: 'the answer to the follow-up, linking the new card to the earlier cards by name where it helps, 2 or 3 short sentences, under 45 words',
        IF_THEN: 'what to do when something happens, about this follow-up: 2 lines, each a condition then what to do, under 18 words, fully in their language (English "If …, …", Romanian "Dacă …, …")',
        DO: 'one small thing to do, under 15 words',
      },
      context,
    };
    const reading = {
      id: id('r'), brand: root.brand, day: appDay(now(), tz), situation: text, topic: null, cards,
      mode: 'followup', spread, areas: [], period: null, profile, parent_id: root.id,
    };
    q(`INSERT INTO readings (id, user_id, brand, draw_id, day, local_hour, created_at, demo, situation, topic, cards, mode, spread, areas, period, profile, parent_id)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
      .run(reading.id, user.id, root.brand, root.draw_id, reading.day, localHour(now(), tz), now(), root.demo ? 1 : 0, text, null,
        JSON.stringify(cards), 'followup', JSON.stringify(spread), '[]', null, JSON.stringify(profile), root.id);
    const unlocks = cards.filter((c) => c.first_time).map((c) => logEvent(user, root.brand, 'card_first_seen', { card_id: c.id }));
    unlocks.unshift(logEvent(user, root.brand, 'followup_asked', { reading_id: reading.id, parent_id: root.id }));
    startGeneration(user, reading);
    return {
      reading_id: reading.id, parent_id: root.id, followups_left: limit - earlier.length - 1,
      cards: cards.map((c) => cardOut(c, spread.positions[0], c.first_time)), unlocks,
    };
  }

  function acceptDo(user, readingId) {
    const r = ownReading(user, readingId);
    if (!BRANDS[r.brand].labels.includes('DO')) throw new ApiError(400, 'invalid_input', 'This reading has no DO.');
    const unlocks = [];
    if (!r.do_accepted) {
      q('UPDATE readings SET do_accepted = 1, do_accepted_at = ? WHERE id = ?').run(now(), r.id);
      if (r.brand === 'nine_of_cups') {
        unlocks.push(logEvent(user, r.brand, 'wish_done', { wishes_done: wishesDone(readingsOf(user, r.brand)) }));
      }
      if (r.brand === 'bad_star') unlocks.push(...awardTitles(user, r.brand, titlesOnDo(readingsOf(user, r.brand), r.id)));
    }
    return { do_accepted: true, unlocks };
  }

  function setMood(user, readingId, { mood }) {
    const r = ownReading(user, readingId);
    if (r.brand !== 'lull') throw new ApiError(400, 'invalid_input', 'Moods exist only in lull.');
    if (!MOODS.includes(mood)) throw new ApiError(400, 'invalid_input', `mood must be one of ${MOODS.join(', ')}.`, { field: 'mood' });
    q('UPDATE readings SET mood = ? WHERE id = ?').run(mood, r.id);
    logEvent(user, r.brand, 'mood_saved', { reading_id: r.id, mood });
    return { mood };
  }

  // ---------- 4. Progress ----------

  const rankFor = (seen) => RANKS.findLast((r) => seen >= r.at);
  const wishesDone = (readings) => readings.filter((r) => r.do_accepted).length;
  const lullSteps = (readings) => countedDays(readings).length;

  function hitRate(readings) {
    const answered = readings.filter((r) => r.landed !== null);
    return { landed: answered.filter((r) => r.landed).length, total: answered.length };
  }

  function progress(user, { brand, tz }) {
    const day = appDay(now(), tz);
    const readings = readingsOf(user, brand);
    if (brand === 'nine_of_cups') {
      const firstSeen = new Map();
      for (const r of readings) for (const c of r.cards) if (!firstSeen.has(c.id)) firstSeen.set(c.id, r.day);
      const bySuit = Object.fromEntries(['major', ...SUITS].map((s) => [s, 0]));
      for (const cid of firstSeen.keys()) bySuit[CARD_BY_ID.get(cid).suit]++;
      const rank = rankFor(firstSeen.size);
      const next = RANKS[RANKS.indexOf(rank) + 1] ?? null;
      return {
        seen: firstSeen.size, total: DECK.length, by_suit: bySuit,
        rank: rank.name, next_rank: next && { name: next.name, at: next.at },
        streak: streakOf(countedDays(readings), day), wishes_done: wishesDone(readings),
        cards: DECK.map((c) => ({ id: c.id, seen: firstSeen.has(c.id), first_seen: firstSeen.get(c.id) ?? null })),
      };
    }
    if (brand === 'bad_star') {
      const counted = readings.filter((r) => !r.demo);
      const byDay = new Map(counted.map((r) => [r.day, r]));
      const from = counted[0]?.day ?? day;
      const calendar = [];
      for (let d = from; d <= day; d = addDays(d, 1)) {
        const r = byDay.get(d);
        calendar.push({ date: d, result: !r ? 'none' : r.landed === null ? 'open' : r.landed ? 'landed' : 'missed' });
      }
      const titles = q('SELECT title_id, earned_at FROM titles WHERE user_id = ? AND brand = ? ORDER BY earned_at DESC, rowid DESC').all(user.id, brand);
      return {
        hit_rate: hitRate(counted),
        calendar,
        history: counted.slice().reverse().map((r) => ({
          date: r.day, reading_id: r.id, card: CARD_BY_ID.get(r.cards[0].id).name,
          verdict: r.fields.TITLE ?? null, landed: r.landed,
        })),
        titles: titles.map((t) => ({ id: t.title_id, ...titleText(t.title_id, counted), earned_at: new Date(t.earned_at).toISOString() })),
      };
    }
    // lull: one step per night with a reading, no penalty for missed nights.
    const nights = countedDays(readings);
    const byDay = new Map();
    for (const r of readings.filter((r) => !r.demo)) if (!byDay.has(r.day)) byDay.set(r.day, r);
    const journey = nights.slice(0, 22).map((d, i) => {
      const r = byDay.get(d);
      return {
        step: i + 1, card: `major_${String(i).padStart(2, '0')}`,
        label: r.fields.TITLE || LULL_STEP_NAMES[i], gradient: null, date: d, mood: r.mood,
      };
    });
    // The next node on the path: tonight's step, or tomorrow's once tonight is read.
    if (nights.length < 22) {
      const i = nights.length;
      journey.push({ step: i + 1, card: `major_${String(i).padStart(2, '0')}`, label: LULL_STEP_NAMES[i], gradient: null, date: null, mood: null });
    }
    return { step: Math.min(nights.length, 22), total: 22, journey };
  }

  // ---------- titles (Bad Star) ----------

  function titleText(titleId, readings) {
    const t = TITLES[titleId];
    const hr = hitRate(readings);
    return { name: t.name, reason: t.reason.replace('{n}', hr.landed).replace('{total}', hr.total) };
  }

  function awardTitles(user, brand, titleIds) {
    const out = [];
    for (const t of titleIds) {
      const res = q('INSERT OR IGNORE INTO titles (user_id, brand, title_id, earned_at) VALUES (?, ?, ?, ?)').run(user.id, brand, t, now());
      if (res.changes) out.push(logEvent(user, brand, 'title_earned', { title: { id: t, ...titleText(t, readingsOf(user, brand)) } }));
    }
    return out;
  }

  // ---------- asks (the arbiter) ----------

  function promptHistory(user, brand) {
    return q('SELECT * FROM user_prompts WHERE user_id = ? AND brand = ? ORDER BY shown_at').all(user.id, brand)
      .map((h) => ({ ...h, data: JSON.parse(h.data) }));
  }

  const promptOut = (h) => ({ id: h.id, type: h.type, ...h.data });

  // At most one ask a day: the one already shown today until it is answered,
  // otherwise whatever the arbiter picks, recorded as shown.
  function promptFor(user, brand, day, readings) {
    const history = promptHistory(user, brand);
    const todays = history.filter((h) => h.shown_day === day);
    if (todays.length) return todays.find((h) => !h.answer) ? promptOut(todays.find((h) => !h.answer)) : null;
    const finished = readings.filter((r) => !r.demo && !r.parent_id && r.status !== 'streaming');
    const seenCards = new Set(readings.flatMap((r) => r.cards.map((c) => c.id))).size;
    const pick = choosePrompt({ user, day, readings: finished, history, plus: isPlus(user, now()), nowMs: now(), seenCards });
    if (!pick) return null;
    const row = { id: id('p'), type: pick.type, data: pick.data };
    q('INSERT INTO user_prompts (id, user_id, brand, type, data, shown_at, shown_day) VALUES (?, ?, ?, ?, ?, ?, ?)')
      .run(row.id, user.id, brand, row.type, JSON.stringify(row.data), now(), day);
    logEvent(user, brand, 'prompt_shown', { id: row.id, type: row.type });
    return promptOut(row);
  }

  function answerPrompt(user, promptId, { answer, time }) {
    const row = q('SELECT * FROM user_prompts WHERE id = ? AND user_id = ?').get(promptId, user.id);
    if (!row) throw new ApiError(404, 'not_found', 'No such prompt.');
    if (!ANSWERS.includes(answer)) throw new ApiError(400, 'invalid_input', `answer must be one of ${ANSWERS.join(', ')}.`, { field: 'answer' });
    if (!row.answer) {
      q('UPDATE user_prompts SET answer = ?, answered_at = ? WHERE id = ?').run(answer, now(), row.id);
      logEvent(user, row.brand, 'prompt_answered', { id: row.id, type: row.type, answer });
    }
    // "Remind me" on the notifications ask turns the daily reminder on at the chosen time.
    if (row.type === 'notifications' && answer === 'yes') updateNotifications(user, { daily: time ?? '08:00' }, { brand: row.brand });
    return { id: row.id, type: row.type, answer: row.answer ?? answer };
  }

  // ---------- notifications ----------

  // A string check first: RegExp.test turns ['08:00'] into "08:00" and lets an array through (audit 25 Nov 2026).
  const isTime = (t) => typeof t === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(t);

  function notifPrefs(user) {
    const [from, to] = (user.notif_quiet ?? '21:00-08:00').split('-');
    return {
      daily: user.notif_daily ?? null, deep: !!user.notif_deep, planner: !!user.notif_planner,
      monthly: !!user.notif_monthly, offers: !!user.notif_offers, quiet: [from, to], paused: !!user.notif_paused,
    };
  }

  function getNotifications(user) {
    return notifPrefs(userRow(user.id));
  }

  function updateNotifications(user, body, { brand = 'nine_of_cups' } = {}) {
    const set = {};
    if ('daily' in body) {
      if (body.daily !== null && !isTime(body.daily)) throw new ApiError(400, 'invalid_input', 'daily must be "HH:MM" or null.', { field: 'daily' });
      set.notif_daily = body.daily;
      if (body.daily) set.notif_paused = 0; // turning reminders on again lifts the automatic pause
    }
    for (const k of ['deep', 'planner', 'monthly', 'offers']) {
      if (k in body) {
        if (typeof body[k] !== 'boolean') throw new ApiError(400, 'invalid_input', `${k} must be true or false.`, { field: k });
        set[`notif_${k}`] = body[k] ? 1 : 0;
      }
    }
    if ('quiet' in body) {
      const qv = body.quiet;
      if (!Array.isArray(qv) || qv.length !== 2 || !qv.every(isTime)) throw new ApiError(400, 'invalid_input', 'quiet must be ["HH:MM", "HH:MM"].', { field: 'quiet' });
      set.notif_quiet = qv.join('-');
    }
    if ('paused' in body) {
      if (typeof body.paused !== 'boolean') throw new ApiError(400, 'invalid_input', 'paused must be true or false.', { field: 'paused' });
      set.notif_paused = body.paused ? 1 : 0;
    }
    const before = userRow(user.id);
    for (const [k, v] of Object.entries(set)) q(`UPDATE users SET ${k} = ? WHERE id = ?`).run(v, user.id);
    if ('notif_daily' in set && before.notif_daily && !set.notif_daily) logEvent(user, brand, 'notif_disabled', { reason: 'user' });
    return notifPrefs(userRow(user.id));
  }

  function addDevice(user, { platform, token }) {
    if (!['ios', 'android', 'web'].includes(platform)) throw new ApiError(400, 'invalid_input', 'platform must be ios, android or web.', { field: 'platform' });
    if (typeof token !== 'string' || !token || token.length > 4096) throw new ApiError(400, 'invalid_input', 'token must be a string.', { field: 'token' });
    q('INSERT OR IGNORE INTO devices (user_id, platform, token, created_at) VALUES (?, ?, ?, ?)').run(user.id, platform, token, now());
    return { platform, registered: true };
  }

  function notificationOpened(user, notifId) {
    const n = q('SELECT * FROM notifications WHERE id = ? AND user_id = ?').get(notifId, user.id);
    if (!n) throw new ApiError(404, 'not_found', 'No such notification.');
    if (!n.opened_at) {
      q('UPDATE notifications SET opened_at = ? WHERE id = ?').run(now(), n.id);
      logEvent(user, n.brand, 'notif_opened', { id: n.id, kind: n.kind });
    }
    return { opened: true };
  }

  // ---------- Plus ----------

  function plusInfo(user, { brand }) {
    const fresh = userRow(user.id);
    return {
      ...planOut(fresh, now()),
      currency: CURRENCY, // the list prices; the app shows the store's own prices when it has them
      products: productsFor(fresh),
      offer: activeOffer(promptHistory(user, brand), now(), fresh),
      free: FREE_LIMITS,
    };
  }

  // Compared in constant time (audit 25 Nov 2026), so the answer time does not leak the secret.
  const sameSecret = (given, secret) => {
    const a = Buffer.from(String(given)); const b = Buffer.from(secret);
    return a.length === b.length && timingSafeEqual(a, b);
  };

  // The store's webhook (RevenueCat): Authorization must carry BILLING_WEBHOOK_SECRET.
  function billingWebhook(body, authorization) {
    const secret = process.env.BILLING_WEBHOOK_SECRET;
    if (!secret) throw new ApiError(404, 'not_found', 'No such endpoint.');
    if (!sameSecret(authorization.replace(/^Bearer\s+/i, ''), secret)) throw new ApiError(401, 'unauthorized', 'Bad webhook secret.');
    const ev = body?.event;
    if (ev?.type === 'TRANSFER') return transferPlus(ev);
    if (!ev || typeof ev.app_user_id !== 'string') throw new ApiError(400, 'invalid_input', 'event.app_user_id is missing.');
    const user = userRow(ev.app_user_id);
    if (!user) return { ok: true, ignored: 'unknown user' }; // anonymous store ids before the app logs in
    // The store may send an event twice, and not in order (audit 25 Nov 2026).
    if (ev.id && q('SELECT 1 FROM billing_events WHERE id = ?').get(String(ev.id))) return { ok: true, ignored: 'duplicate' };
    const at = Number(ev.event_timestamp_ms) || null;
    if (at && user.plus_event_at && at < user.plus_event_at) return { ok: true, ignored: 'older event' };
    const change = planFromStoreEvent(ev, now());
    if (!change) return { ok: true, ignored: ev.type };
    for (const [k, v] of Object.entries(change.set)) q(`UPDATE users SET ${k} = ? WHERE id = ?`).run(v, user.id);
    if (at) q('UPDATE users SET plus_event_at = ? WHERE id = ?').run(at, user.id);
    if (ev.id) q('INSERT INTO billing_events (id, user_id, received_at) VALUES (?, ?, ?)').run(String(ev.id), user.id, now());
    if (change.event) logEvent(user, 'nine_of_cups', change.event, { product: ev.product_id, store: ev.store ?? null, type: ev.type });
    return { ok: true };
  }

  // The subscription moved to another account (the person signed in to the store elsewhere and restored):
  // the plan goes with it, and the account it left has no Plus.
  const PLAN_COLUMNS = ['plus_until', 'plus_trial', 'plus_product', 'plus_renews', 'plus_event_at'];
  function transferPlus(ev) {
    const from = (ev.transferred_from ?? []).map((uid) => userRow(uid)).find((u) => u?.plus_product);
    const to = (ev.transferred_to ?? []).map((uid) => userRow(uid)).find(Boolean);
    if (!from || !to) return { ok: true, ignored: 'unknown user' };
    for (const k of PLAN_COLUMNS) q(`UPDATE users SET ${k} = ? WHERE id = ?`).run(from[k], to.id);
    // plus_product stays on the old account: it did subscribe once, so it gets no trial (item 11).
    q('UPDATE users SET plus_until = NULL, plus_trial = 0, plus_renews = 0 WHERE id = ?').run(from.id);
    logEvent(to, 'nine_of_cups', 'plus_transferred', { from: from.id });
    return { ok: true };
  }

  // Demo server only: stands in for the store, so the whole Plus flow can be tried without accounts.
  function devPlus(user, { product_id = 'plus_yearly', plan = 'plus', offer = false }) {
    if (!demo) throw new ApiError(404, 'not_found', 'No such endpoint.');
    if (plan === 'free') {
      q('UPDATE users SET plus_until = NULL, plus_trial = 0, plus_renews = 0, plus_product = NULL WHERE id = ?').run(user.id);
      return planOut(userRow(user.id), now());
    }
    const product = offer ? OFFER.product : priceSet().find((p) => p.id === product_id);
    if (!product) throw new ApiError(400, 'invalid_input', 'Unknown product.', { field: 'product_id' });
    const trialDays = everSubscribed(userRow(user.id)) ? 0 : product.trial_days;
    const days = trialDays || { week: 7, month: 30, year: 365 }[product.period];
    const ev = {
      type: 'INITIAL_PURCHASE', app_user_id: user.id, product_id: product.id,
      period_type: trialDays ? 'TRIAL' : 'NORMAL', expiration_at_ms: now() + days * 86400_000,
    };
    const change = planFromStoreEvent(ev);
    for (const [k, v] of Object.entries(change.set)) q(`UPDATE users SET ${k} = ? WHERE id = ?`).run(v, user.id);
    logEvent(user, 'nine_of_cups', change.event, { product: product.id, store: 'demo' });
    return planOut(userRow(user.id), now());
  }

  // reading_reported: "Report this reading" (App Store 1.2); someone must look at these within a day.
  const CLIENT_EVENTS = ['paywall_viewed', 'paywall_closed', 'plus_card_tapped', 'review_requested', 'reading_reported'];

  // Deletes the account and everything stored for it (App Store 5.1.1(v)). The token stops working at once.
  // A running store subscription is not cancelled here: that stays in the phone's Settings.
  function deleteMe(user) {
    const readingIds = q('SELECT id FROM readings WHERE user_id = ?').all(user.id).map((r) => r.id);
    for (const rid of readingIds) {
      if (generations.has(rid)) deletedReadings.add(rid);
      generations.delete(rid);
      q('DELETE FROM reading_events WHERE reading_id = ?').run(rid);
    }
    for (const table of ['readings', 'draws', 'titles', 'user_prompts', 'devices', 'notifications', 'events', 'billing_events']) {
      q(`DELETE FROM ${table} WHERE user_id = ?`).run(user.id);
    }
    q('DELETE FROM users WHERE id = ?').run(user.id);
    return { ok: true };
  }

  function trackEvent(user, { type, payload = {} }, { brand }) {
    if (!CLIENT_EVENTS.includes(type)) throw new ApiError(400, 'invalid_input', `type must be one of ${CLIENT_EVENTS.join(', ')}.`, { field: 'type' });
    if (typeof payload !== 'object' || payload === null || JSON.stringify(payload).length > 1000) throw new ApiError(400, 'invalid_input', 'payload must be a small object.', { field: 'payload' });
    logEvent(user, brand, type, payload);
    return { ok: true };
  }

  // ---------- history and the month ----------

  // Free: the last 30 days. Plus: everything.
  function history(user, { brand, tz }) {
    const day = appDay(now(), tz);
    const all = readingsOf(user, brand).filter((r) => !r.demo && !r.parent_id).reverse();
    const full = plusNow(user.id);
    const shown = full ? all : all.filter((r) => daysBetween(r.day, day) < FREE_LIMITS.history_days);
    return {
      readings: shown.map((r) => ({
        id: r.id, date: r.day, mode: r.mode, period: r.period, title: r.fields.TITLE ?? null,
        cards: r.cards.map((c) => c.id), do_accepted: r.do_accepted,
      })),
      hidden: all.length - shown.length,
      limit_days: full ? null : FREE_LIMITS.history_days,
    };
  }

  // The month in cards. Free sees the counts; Plus sees the whole recap.
  function recap(user, { brand, tz, month }) {
    const day = appDay(now(), tz);
    const m = month ?? addDays(`${day.slice(0, 7)}-01`, -1).slice(0, 7);
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(m)) throw new ApiError(400, 'invalid_input', 'month must be YYYY-MM.', { field: 'month' });
    const all = readingsOf(user, brand).filter((r) => !r.demo);
    const inMonth = all.filter((r) => r.day.startsWith(m));
    const before = new Set(all.filter((r) => r.day < `${m}-01`).flatMap((r) => r.cards.map((c) => c.id)));
    const count = new Map();
    for (const r of inMonth) for (const c of r.cards) count.set(c.id, (count.get(c.id) ?? 0) + 1);
    const base = { month: m, readings: inMonth.filter((r) => !r.parent_id).length, days: new Set(inMonth.map((r) => r.day)).size };
    if (!plusNow(user.id)) return { ...base, locked: true };
    const bySuit = {};
    for (const [cid, n] of count) { const suit = CARD_BY_ID.get(cid).suit; bySuit[suit] = (bySuit[suit] ?? 0) + n; }
    return {
      ...base, locked: false,
      returning: [...count].filter(([, n]) => n >= 2).sort((a, b) => b[1] - a[1]).map(([id, times]) => ({ id, name: CARD_BY_ID.get(id).name, times })),
      new_cards: [...count.keys()].filter((cid) => !before.has(cid)).length,
      top_suit: Object.entries(bySuit).sort((a, b) => b[1] - a[1])[0]?.[0] ?? null,
      wishes_done: inMonth.filter((r) => r.do_accepted).length,
      titles: inMonth.filter((r) => !r.parent_id && r.fields.TITLE).map((r) => ({ date: r.day, title: r.fields.TITLE })),
    };
  }

  // On start nothing is being written yet, so every `streaming` reading was cut off by a restart.
  for (const { id: rid } of q("SELECT id FROM readings WHERE status = 'streaming'").all()) finishWithMeanings(rid);

  // Shared with the notification scheduler.
  const offerFor = (user, brand) => activeOffer(promptHistory(user, brand), now(), user);

  return {
    createUser, userByToken, zoneFor, getMe, updateMe, deleteMe, today, checkin, createDraw, pick, subscribe, getReading,
    acceptDo, setMood, progress, followUp,
    answerPrompt, getNotifications, updateNotifications, addDevice, notificationOpened,
    plusInfo, billingWebhook, devPlus, trackEvent, history, recap, offerFor,
    // For tests: wait until a reading's generation has finished.
    settled: (readingId) => generations.get(readingId),
  };
}
