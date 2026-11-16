import Anthropic from '@anthropic-ai/sdk';

export const MODEL = 'claude-opus-5-5';

// Streams one reading. Yields { type: 'text', text }, { type: 'reset' } when
// the API switched to a fallback model mid-stream (the text so far is void),
// and last { type: 'stop', reason }.
export function createClaude({ apiKey = process.env.ANTHROPIC_API_KEY } = {}) {
  const client = new Anthropic({ apiKey });
  return {
    // One short structured answer (JSON matching `schema`), used for the neutral frame.
    async complete({ system, user, schema }) {
      const res = await client.beta.messages.create({
        model: MODEL,
        max_tokens: 2000,
        betas: ['server-side-fallback-2026-07-01'],
        fallbacks: 'default',
        output_config: { effort: 'low', format: { type: 'json_schema', schema } },
        system,
        messages: [{ role: 'user', content: user }],
      });
      if (res.stop_reason === 'refusal') throw new Error('refused');
      const text = res.content.find((b) => b.type === 'text')?.text;
      return text ? JSON.parse(text) : null;
    },

    async *stream({ system, user }) {
      const stream = client.beta.messages.stream({
        model: MODEL,
        max_tokens: 8000, // a 12-month planner has up to 21 cards
        betas: ['server-side-fallback-2026-07-01'],
        fallbacks: 'default',
        output_config: { effort: 'low' },
        system,
        messages: [{ role: 'user', content: user }],
      });
      for await (const event of stream) {
        if (event.type === 'content_block_start' && event.content_block.type === 'fallback') {
          yield { type: 'reset' };
        } else if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
          yield { type: 'text', text: event.delta.text };
        }
      }
      const final = await stream.finalMessage();
      yield { type: 'stop', reason: final.stop_reason };
    },
  };
}
