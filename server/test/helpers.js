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
      return { question: neutral(written), area: 'other', charge: 'negative' };
    },
    async *stream(prompt) {
      calls.push(prompt);
      if (script) { yield* script(); return; }
      for (let i = 0; i < text.length; i += chunk) {
        if (throwAt !== null && i >= throwAt) throw new Error('network down');
        yield { type: 'text', text: text.slice(i, i + chunk) };
      }
      if (throwAt !== null && throwAt >= text.length) throw new Error('network down');
      yield { type: 'stop', reason: stop };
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

export function setup({ claude = fakeClaude(), now = clock(), random = Math.random, demo = false } = {}) {
  const app = createApp({ db: openDb(), claude, now, random, demo });
  const { token } = app.createUser({ name: 'Ana' }, { tz: TZ });
  const user = app.userByToken(token);
  return { app, user, now, claude };
}

// Draw + pick + wait for the reading; returns the pick result and the done payload.
export async function readOnce(app, user, brand, { situation = 'Should I call my sister?', demo = false } = {}) {
  const draw = app.createDraw(user, { situation, topic: null }, { brand, tz: TZ, demo });
  const slots = [...Array(draw.spread.picks).keys()];
  const picked = app.pick(user, draw.draw_id, { slots }, { tz: TZ });
  await app.settled(picked.reading_id);
  return { draw, picked, reading: app.getReading(user, picked.reading_id) };
}
