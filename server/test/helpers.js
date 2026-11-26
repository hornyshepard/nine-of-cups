import { openDb } from '../src/db.js';
import { createApp } from '../src/app.js';
import { DECK } from '../src/deck.js';
import { AREA_KEYS, fieldsFor } from '../scripts/pregen.js';

// Stand-in texts for every card, orientation, tone and area, in the shape scripts/pregen.js
// writes. Each piece names where it came from: "do|cups_09|up|love|gentle".
export function fakeTexts({ tones = ['gentle', 'direct'] } = {}) {
  const out = {};
  for (const tone of tones) {
    const cards = {};
    for (const card of DECK) {
      cards[card.id] = {};
      for (const o of ['up', 'rev']) {
        cards[card.id][o] = Object.fromEntries(AREA_KEYS.map((area) => [area,
          Object.fromEntries(Object.keys(fieldsFor(area)).map((k) => [k, `${k}|${card.id}|${o}|${area}|${tone}`]))]));
      }
    }
    out[tone] = { tone, cards };
  }
  return out;
}
const TEXTS = fakeTexts();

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
// `texts: {}` runs without any written texts, so every reading comes from the card meanings.
export function setup({ texts = TEXTS, now = clock(), random = Math.random, demo = false, plus = false } = {}) {
  const db = openDb();
  const app = createApp({ db, texts, now, random, demo });
  const { token } = app.createUser({ name: 'Ana' }, { tz: TZ });
  if (plus) givePlus(db, app.userByToken(token).id, now);
  // The database keeps only a hash of the token; tests keep the token itself, as the app does.
  const user = { ...app.userByToken(token), token };
  return { app, user, now, db, texts };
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

// Puts a finished reading back to `streaming` without its `done` event, as a server that
// stopped mid-reading leaves it. Readings are built at once now, so tests need this to see one open.
export function stopMidReading(db, readingId) {
  db.prepare("UPDATE readings SET status = 'streaming' WHERE id = ?").run(readingId);
  db.prepare("DELETE FROM reading_events WHERE reading_id = ? AND event = 'done'").run(readingId);
}
