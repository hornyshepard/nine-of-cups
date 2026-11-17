import Anthropic from '@anthropic-ai/sdk';

export const MODEL = 'claude-opus-5-5';

// Which model reads what. Every route stays on Opus 5.5 until the blind test
// (scripts/blind-test.js) shows a cheaper model reads as well; then set
// MODEL_FREE / MODEL_PLUS in server/.env. MODEL_DEEP covers five-card spreads
// and planners of a month or longer.
export const MODELS = {
  free: process.env.MODEL_FREE || MODEL,
  plus: process.env.MODEL_PLUS || MODEL,
  deep: process.env.MODEL_DEEP || MODEL,
  neutral: process.env.MODEL_NEUTRAL || MODEL,
};

// Server-side fallbacks exist for Opus and Sonnet; Haiku has none.
const fallbackOpts = (model) => (model.startsWith('claude-haiku') ? {} : {
  betas: ['server-side-fallback-2026-07-01'],
  fallbacks: 'default',
});

// The system prompt is the same for every reading of a brand, so it is cached.
const cachedSystem = (system) => [{ type: 'text', text: system, cache_control: { type: 'ephemeral' } }];

const usageOf = (u = {}) => ({
  input_tokens: u.input_tokens ?? 0,
  output_tokens: u.output_tokens ?? 0,
  cache_read_tokens: u.cache_read_input_tokens ?? 0,
  cache_write_tokens: u.cache_creation_input_tokens ?? 0,
});

// Streams one reading. Yields { type: 'text', text }, { type: 'reset' } when
// the API switched to a fallback model mid-stream (the text so far is void),
// and last { type: 'stop', reason, model, usage }.
export function createClaude({ apiKey = process.env.ANTHROPIC_API_KEY } = {}) {
  const client = new Anthropic({ apiKey });
  return {
    // One short structured answer (JSON matching `schema`), used for the neutral frame.
    async complete({ system, user, schema, model = MODELS.neutral }) {
      const res = await client.beta.messages.create({
        model,
        max_tokens: 2000,
        ...fallbackOpts(model),
        output_config: { effort: 'low', format: { type: 'json_schema', schema } },
        system: cachedSystem(system),
        messages: [{ role: 'user', content: user }],
      });
      if (res.stop_reason === 'refusal') throw new Error('refused');
      const text = res.content.find((b) => b.type === 'text')?.text;
      return text ? JSON.parse(text) : null;
    },

    async *stream({ system, user, model = MODEL }) {
      const stream = client.beta.messages.stream({
        model,
        max_tokens: 8000, // a 12-month planner has up to 21 cards
        ...fallbackOpts(model),
        output_config: { effort: 'low' },
        system: cachedSystem(system),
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
      yield { type: 'stop', reason: final.stop_reason, model: final.model, usage: usageOf(final.usage) };
    },
  };
}
