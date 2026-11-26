import { openDb } from '../src/db.js';
import { createApp } from '../src/app.js';

// A fake Claude: streams `text` in small chunks, then stops with `stop`.
// `neutral` turns what the person wrote into the neutral frame (default: "calm: <text>");
// pass `neutral: null` to make that call fail.
export function fakeClaude({ text = '', stop = 'end_turn', chunk = 7, throwAt = null, script = null, neutral = (t) => `calm: ${t}` } = {}) {
  const calls = [];
  const neutralCalls = [];
  return {
    calls,
    neutralCalls,
    async complete({ user }) {
      const written = user.split('\n\n').slice(1).join('\n\n');
      neutralCalls.push(written);
      if (!neutral) throw new Error('down');
      return { data: { question: neutral(written), area: 'other', charge: 'negative' }, usage: { input_tokens: 400, output_tokens: 100, cache_read_tokens: 0, cache_write_tokens: 0 } };
    },
    async *stream(prompt) {
      calls.push(prompt);
      if (script) { yield* script(); return; }
      for (let i = 0; i < text.length; i += chunk) {
        if (throwAt !== null && i >= throwAt) throw new Error('network down');
        yield { type: 'text', text: text.slice(i, i + chunk) };
      }
      if (throwAt !== null && throwAt >= text.length) throw new Error('network down');
      yield { type: 'stop', reason: stop, model: prompt.model ?? null, usage: { input_tokens: 1000, output_tokens: 300, cache_read_tokens: 800, cache_write_tokens: 0 } };
    },
  };
}

// A clock the test can move. Starts on 14 Nov 2026, 12:00 in Bucharest.
export function clock(start = Date.parse('2026-11-14T10:00:00Z')) {
  let t = start;
  const now = () => t;
  now.set = (iso) => { t = Date.parse(iso); };
  now.add = (ms) => { t += ms; };
  now.days = (n) => { t += n * 86400_000; };
  return now;
}

// A random source that cycles through fixed values.
export function seq(values) {
  let i = 0;
  return () => values[i++ % values.length];
}

export const TZ = 'Europe/Bucharest';

// `plus: true` gives the user a year of Plus, as the store would.
// `ai: false` leaves the AI question unanswered; by default the user has said yes, as onboarding asks.
export function setup({ claude = fakeClaude(), now = clock(), random = Math.random, demo = false, plus = false, ai = true, dailyOutputTokens } = {}) {
  const db = openDb();
  const app = createApp({ db, claude, now, random, demo, dailyOutputTokens });
  const { token } = app.createUser({ name: 'Ana' }, { tz: TZ });
  if (plus) givePlus(db, app.userByToken(token).id, now);
  if (ai) app.updateMe(app.userByToken(token), { ai_consent: true }, { tz: TZ });
  // The database keeps only a hash of the token; tests keep the token itself, as the app does.
  const user = { ...app.userByToken(token), token };
  return { app, user, now, claude, db };
}

export function givePlus(db, userId, now, { trial = false, days = 365 } = {}) {
  db.prepare('UPDATE users SET plus_until = ?, plus_trial = ?, plus_renews = 1, plus_product = ? WHERE id = ?')
    .run(now() + days * 86400_000, trial ? 1 : 0, 'plus_yearly', userId);
}

// Draw + pick + wait for the reading; returns the pick result and the done payload.
export async function readOnce(app, user, brand, { situation = 'Should I call my sister?', demo = false } = {}) {
  const draw = app.createDraw(user, { situation, topic: null }, { brand, tz: TZ, demo });
  const slots = [...Array(draw.spread.picks).keys()];
  const picked = app.pick(user, draw.draw_id, { slots }, { tz: TZ });
  await app.settled(picked.reading_id);
  return { draw, picked, reading: app.getReading(user, picked.reading_id) };
}
