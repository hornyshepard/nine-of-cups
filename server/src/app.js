import { randomBytes } from 'node:crypto';
import { EventEmitter } from 'node:events';
import { BRANDS, MOODS, TOPICS, LULL_STEP_NAMES, RANKS } from './brands.js';
import { DECK, SUITS, CARD_BY_ID, REVERSED_CHANCE, drawCards } from './deck.js';
import { appDay, addDays, daysBetween, localHour } from './days.js';
import { generateReading, spreadOf } from './reading.js';
import { neutralize } from './neutral.js';
import { zodiacOf, decanCard, birthCards, yearCard, parseBirthDate } from './astro.js';
import { MODES, AREAS, PERIODS, SIZES, buildSpread } from './spreads.js';
import { titlesOnPick, titlesOnDo, titlesOnCheckin, TITLES } from './titles.js';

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
const id = (prefix) => `${prefix}_${randomBytes(9).toString('base64url')}`;

// The core of the API, without HTTP. `now` and `random` are injectable for tests.
export function createApp({ db, claude, demo = false, now = () => Date.now(), random = Math.random }) {
  const live = new EventEmitter();
  live.setMaxListeners(0);

  // ---------- helpers ----------

  const q = (sql) => db.prepare(sql);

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
      out.followups_left = Math.max(0, MAX_FOLLOWUPS - out.followups.length);
    }
    return out;
  }

  const followupsOf = (id) => q('SELECT * FROM readings WHERE parent_id = ? ORDER BY created_at').all(id).map(rowToReading);

  // Days in a row ending today or yesterday (a streak is not lost until a day is skipped).
  function streakOf(days, today) {
    const set = new Set(days);
    let day = set.has(today) ? today : addDays(today, -1);
    let n = 0;
    while (set.has(day)) { n++; day = addDays(day, -1); }
    return n;
  }

  const countedDays = (readings) => [...new Set(readings.filter((r) => !r.demo).map((r) => r.day))];

  function ownReading(user, readingId) {
    const row = q('SELECT * FROM readings WHERE id = ? AND user_id = ?').get(readingId, user.id);
    if (!row) throw new ApiError(404, 'not_found', 'No such reading.');
    return rowToReading(row);
  }

  // ---------- users ----------

  function createUser({ name }, { tz }) {
    if (typeof name !== 'string' || !name.trim() || name.length > 40) {
      throw new ApiError(400, 'invalid_input', 'name must be 1 to 40 characters.', { field: 'name' });
    }
    const user = { id: id('u'), token: randomBytes(24).toString('base64url') };
    // Reversals start off: many readers skip them, and onboarding asks.
    q('INSERT INTO users (id, token, name, created_at, joined_day, reversals) VALUES (?, ?, ?, ?, ?, 0)')
      .run(user.id, user.token, name.trim(), now(), appDay(now(), tz));
    return { user_id: user.id, token: user.token };
  }

  function userByToken(token) {
    return token ? q('SELECT * FROM users WHERE token = ?').get(token) : undefined;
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
    };
  }

  function getMe(user, { tz }) {
    return profileOf(user, tz);
  }

  function updateMe(user, body, { tz }) {
    const set = {};
    if ('name' in body) {
      if (typeof body.name !== 'string' || !body.name.trim() || body.name.length > 40) {
        throw new ApiError(400, 'invalid_input', 'name must be 1 to 40 characters.', { field: 'name' });
      }
      set.name = body.name.trim();
    }
    if ('birth_date' in body) {
      if (body.birth_date !== null && !parseBirthDate(body.birth_date)) {
        throw new ApiError(400, 'invalid_input', 'birth_date must be YYYY-MM-DD or null.', { field: 'birth_date' });
      }
      if (body.birth_date && body.birth_date > appDay(now(), tz)) {
        throw new ApiError(400, 'invalid_input', 'birth_date cannot be in the future.', { field: 'birth_date' });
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
    for (const [k, v] of Object.entries(set)) q(`UPDATE users SET ${k} = ? WHERE id = ?`).run(v, user.id);
    return profileOf(q('SELECT * FROM users WHERE id = ?').get(user.id), tz);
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

  function today(user, { brand, tz }) {
    const day = appDay(now(), tz);
    const readings = readingsOf(user, brand);
    const todays = readings.find((r) => r.day === day && !r.demo && isDaily(r));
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
      readings_left: todays ? 0 : 1,
      today_reading: todays ? readingOut(todays) : null,
      pending_checkin: pending,
      plans: activePlans(readings, day),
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
  function assertCanRead(user, brand, tz, isDemo, mode = null, period = null, areas = []) {
    if (isDemo) return;
    const day = appDay(now(), tz);
    const readings = readingsOf(user, brand).filter((r) => !r.demo);
    if (mode !== 'planner') {
      const existing = readings.find((r) => r.day === day && isDaily(r));
      if (existing) throw new ApiError(409, 'already_read_today', 'You already had your reading today.', { reading_id: existing.id });
      return;
    }
    const plan = activePlans(readings, day).find((p) => p.period === period && p.areas.some((a) => areas.includes(a)));
    if (plan) {
      throw new ApiError(409, 'already_planned', `You already read ${PERIODS[period].label} for ${plan.areas.join(', ')}. It runs until ${plan.until}.`, { reading_id: plan.reading_id, until: plan.until });
    }
  }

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
      assertCanRead(user, brand, tz, isDemo, mode);
      spread = buildSpread({ mode, size });
    } else if (mode === 'planner') {
      areas = body.areas;
      period = body.period;
      if (!Array.isArray(areas) || !areas.length || areas.length > 4 || !areas.every((a) => a in AREAS) || new Set(areas).size !== areas.length) {
        throw new ApiError(400, 'invalid_input', `areas must be 1 to 4 of ${Object.keys(AREAS).join(', ')}.`, { field: 'areas' });
      }
      if (!(period in PERIODS)) throw new ApiError(400, 'invalid_input', `period must be one of ${Object.keys(PERIODS).join(', ')}.`, { field: 'period' });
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
      if (last && daysBetween(last, reading.day) > 1 && brand !== 'lull') {
        unlocks.push(logEvent(user, brand, 'streak_broken', { previous: streakOf(prevDays, last) }));
      }
      unlocks.push(logEvent(user, brand, 'streak_updated', { streak: streakOf([...prevDays, reading.day], reading.day) }));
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
    const { n } = q('SELECT COUNT(*) AS n FROM reading_events WHERE reading_id = ?').get(readingId);
    const seq = n + 1;
    q('INSERT INTO reading_events (reading_id, seq, event, data) VALUES (?, ?, ?, ?)').run(readingId, seq, event, JSON.stringify(data));
    live.emit(readingId, { seq, event, data });
  }

  function startGeneration(user, reading) {
    const done = (async () => {
      // The neutral frame: the reading only ever sees the calm, fact-only form of what they wrote.
      if (reading.situation && ['question', 'planner', 'followup'].includes(reading.mode)) {
        reading.neutral = await neutralize({ claude, text: reading.situation, mode: reading.mode });
        q('UPDATE readings SET neutral = ? WHERE id = ?').run(JSON.stringify(reading.neutral), reading.id);
      }
      const result = await generateReading({ claude, reading, emit: (e, d) => storeEvent(reading.id, e, d) });
      if (result.error) console.error('claude call failed, using the card meanings:', reading.id, result.error.message);
      q('UPDATE readings SET fields = ?, status = ? WHERE id = ?').run(JSON.stringify(result.fields), result.status, reading.id);
      const full = readingOut(ownReading(user, reading.id));
      logEvent(user, reading.brand, 'reading_completed', { reading_id: reading.id, status: result.status });
      storeEvent(reading.id, 'done', { status: result.status, reading: full });
    })().catch((err) => {
      console.error('reading generation failed', reading.id, err);
      storeEvent(reading.id, 'error', { code: 'server_error' });
    });
    generations.set(reading.id, done);
  }
  const generations = new Map();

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
    if (earlier.length >= MAX_FOLLOWUPS) {
      throw new ApiError(409, 'followup_limit', `A reading takes up to ${MAX_FOLLOWUPS} follow-up questions. Start a new reading for more.`);
    }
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
      reading_id: reading.id, parent_id: root.id, followups_left: MAX_FOLLOWUPS - earlier.length - 1,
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

  return {
    createUser, userByToken, getMe, updateMe, today, checkin, createDraw, pick, subscribe, getReading,
    acceptDo, setMood, progress, followUp,
    // For tests: wait until a reading's generation has finished.
    settled: (readingId) => generations.get(readingId),
  };
}
