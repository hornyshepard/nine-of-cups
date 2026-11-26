// The AI parts (audit 25 Nov 2026, AI review): the fallback switch, and what the cost cap counts.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createClaude } from '../src/claude.js';
import { generateReading, buildPrompt } from '../src/reading.js';
import { buildSpread } from '../src/spreads.js';

// A stand-in for the Anthropic client: replays raw stream events, then the final message.
function fakeClient(events, final) {
  return {
    beta: {
      messages: {
        stream: () => ({
          async *[Symbol.asyncIterator]() { yield* events; },
          finalMessage: async () => final,
        }),
        create: async () => final,
      },
    },
  };
}
const text = (t) => ({ type: 'content_block_delta', delta: { type: 'text_delta', text: t } });
const block = (type) => ({ type: 'content_block_start', content_block: { type } });

test('a fallback model that takes over mid-stream continues the text; nothing is thrown away', async () => {
  // The API keeps the declined partial and the fallback model goes on from it (no "reset").
  const events = [block('text'), text('TITLE: Stay\nGIST: Wait a little.\nCARD_1: The Mag'), block('fallback'), block('text'),
    text('ician says you have what you need.\nCARD_2: b\nCARD_3: c\nREADING: d\nPLAN: e\nIF_THEN: f\nAVOID: g\nDO: h')];
  const final = { stop_reason: 'end_turn', model: 'claude-opus-5', usage: { input_tokens: 10, output_tokens: 50 } };
  const claude = createClaude({ client: fakeClient(events, final) });
  const reading = {
    id: 'r_1', brand: 'nine_of_cups', mode: 'question', situation: 'Should I stay?', neutral: { question: 'Should I stay?' },
    cards: [{ id: 'major_01', reversed: false }, { id: 'cups_09', reversed: false }, { id: 'major_09', reversed: false }],
    spread: buildSpread({ mode: 'question', size: 3 }), profile: { name: 'Ana', tone: 'gentle', areas: [] },
  };
  assert.ok(buildPrompt(reading).user);
  const r = await generateReading({ claude, reading, emit: () => {} });
  assert.equal(r.status, 'complete');
  assert.equal(r.fields.TITLE, 'Stay');
  assert.equal(r.fields.CARD_1, 'The Magician says you have what you need.');
});

test('the tokens of a declined attempt count too: usage.iterations is summed', async () => {
  const final = { stop_reason: 'end_turn', model: 'claude-opus-5', usage: { input_tokens: 10, output_tokens: 50,
    iterations: [{ type: 'message', input_tokens: 10, output_tokens: 40 }, { type: 'fallback_message', input_tokens: 10, output_tokens: 50 }] } };
  const claude = createClaude({ client: fakeClient([text('TITLE: x')], final) });
  let stop;
  for await (const ev of claude.stream({ system: 's', user: 'u' })) if (ev.type === 'stop') stop = ev;
  assert.equal(stop.usage.output_tokens, 90);
  assert.equal(stop.usage.input_tokens, 20);
});

test('the daily output cap counts the rewrite of the question as well as the reading', async () => {
  const { setup, fakeClaude, TZ } = await import('./helpers.js');
  // The fake reading costs 300 output tokens and the fake rewrite 100: 400 is over a cap of 350.
  const claude = fakeClaude({ text: 'TITLE: Hush\nCARD_1: a\nREADING: one\nASK: What now?' });
  const { app, user } = setup({ claude, dailyOutputTokens: 350 });
  const ask = async (situation, area) => {
    const d = app.createDraw(user, { mode: 'planner', areas: [area], period: 'today', situation }, { brand: 'lull', tz: TZ });
    const p = app.pick(user, d.draw_id, { slots: [...Array(d.spread.picks).keys()] }, { tz: TZ });
    await app.settled(p.reading_id);
    return app.getReading(user, p.reading_id);
  };
  await ask('Will it work out?', 'love');
  assert.equal(claude.calls.length, 1);
  const second = await ask('And at work?', 'work');
  assert.equal(claude.calls.length, 1);
  assert.equal(second.status, 'fallback');
});

test('the rewrite of the question goes to Haiku, without the fallback beta Haiku does not have', async () => {
  let sent = null;
  const final = { stop_reason: 'end_turn', content: [{ type: 'text', text: '{"question":"What now?","area":"other","charge":"neutral"}' }], usage: { input_tokens: 5, output_tokens: 7 } };
  const client = { beta: { messages: { create: async (req) => { sent = req; return final; } } } };
  const { data, usage } = await createClaude({ client }).complete({ system: 's', user: 'u', schema: {} });
  assert.equal(sent.model, 'claude-haiku-5-5');
  assert.equal(sent.betas, undefined);
  assert.equal(data.question, 'What now?');
  assert.equal(usage.output_tokens, 7);
});
