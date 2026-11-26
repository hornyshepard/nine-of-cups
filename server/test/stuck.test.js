// Audit of 25 Nov 2026, item 9: a reading that fails, or is cut off by a restart, must not stay
// `streaming` for good. It ends with the card meanings and a `done` event.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../src/app.js';
import { fakeClaude, setup, clock, TZ } from './helpers.js';

const NOC = 'TITLE: t\nCARD_1: a\nCARD_2: b\nCARD_3: c\nREADING: r\nDO: d';
const ctx = { brand: 'nine_of_cups', tz: TZ };
const lastEvent = (db, id) => db.prepare('SELECT event, data FROM reading_events WHERE reading_id = ? ORDER BY seq DESC LIMIT 1').get(id);

function draw(app, user) {
  const d = app.createDraw(user, { situation: 'Should I move?' }, { ...ctx, demo: false });
  return app.pick(user, d.draw_id, { slots: [...Array(d.spread.picks).keys()] }, { tz: TZ });
}

test('a reading whose generation fails ends with the card meanings, not stuck', async () => {
  const { app, user, db } = setup({ claude: fakeClaude({ text: NOC }) });
  // The final write fails, as on a full disk.
  const prepare = db.prepare.bind(db);
  db.prepare = (sql) => {
    if (sql.startsWith('UPDATE readings SET fields = ?, status = ?, model')) throw new Error('disk full');
    return prepare(sql);
  };
  const picked = draw(app, user);
  await app.settled(picked.reading_id);
  db.prepare = prepare;
  const reading = app.getReading(user, picked.reading_id);
  assert.equal(reading.status, 'fallback');
  assert.ok(reading.fields.TITLE);
  const ev = lastEvent(db, picked.reading_id);
  assert.equal(ev.event, 'done');
  assert.equal(JSON.parse(ev.data).status, 'fallback');
  // A follow-up is possible again.
  assert.ok(app.followUp(user, picked.reading_id, { question: 'And then?' }, { tz: TZ }).reading_id);
});

test('a reading cut off by a restart is finished with the card meanings when the server starts', async () => {
  const now = clock();
  // Claude never answers: the server "stops" mid-reading.
  const hang = { ...fakeClaude(), stream: async function* () { await new Promise(() => {}); } };
  const { app, user, db } = setup({ now, claude: hang });
  const picked = draw(app, user);
  assert.equal(app.getReading(user, picked.reading_id).status, 'streaming');

  const restarted = createApp({ db, claude: fakeClaude({ text: NOC }), now });
  const reading = restarted.getReading(restarted.userByToken(user.token), picked.reading_id);
  assert.equal(reading.status, 'fallback');
  assert.equal(lastEvent(db, picked.reading_id).event, 'done');
});
