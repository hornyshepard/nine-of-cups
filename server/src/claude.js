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
  // The rewrite of the question is a short classification: Haiku does it for a fortieth of the price (25 Nov 2026).
  neutral: process.env.MODEL_NEUTRAL || 'claude-haiku-5-5',
};

// Server-side fallbacks exist for Opus and Sonnet; Haiku has none.
const fallbackOpts = (model) => (model.startsWith('claude-haiku') ? {} : {
  betas: ['server-side-fallback-2026-07-01'],
  fallbacks: 'default',
});

// The system prompt is the same for every reading of a brand, so it is cached.
const cachedSystem = (system) => [{ type: 'text', text: system, cache_control: { type: 'ephemeral' } }];

// After a fallback, the top-level usage covers only the attempt that answered; `iterations` has every
// attempt, the declined one too, and that one is billed (audit 25 Nov 2026). The larger of the two is kept.
const usageOf = (u = {}) => {
  const sum = (k) => Math.max(u[k] ?? 0, (u.iterations ?? []).reduce((n, it) => n + (it[k] ?? 0), 0));
  return {
    input_tokens: sum('input_tokens'),
    output_tokens: sum('output_tokens'),
    cache_read_tokens: sum('cache_read_input_tokens'),
    cache_write_tokens: sum('cache_creation_input_tokens'),
  };
};

// Streams one reading. Yields { type: 'text', text }, and last { type: 'stop', reason, model, usage }.
// A switch to a fallback model needs nothing here: the API keeps the text so far and the fallback
// model goes on from it, on the same stream. (Until 25 Nov 2026 the switch threw that text away.)
export function createClaude({ apiKey = process.env.ANTHROPIC_API_KEY, client: given = null } = {}) {
  // Time limits (audit 25 Nov 2026): the SDK default is 10 minutes and 2 retries, so a stuck call held
  // a reading open for half an hour. A reading that runs out of time ends with the card meanings.
  const client = given ?? new Anthropic({ apiKey, maxRetries: 1 }); // `client`: a stand-in, for tests
  return {
    // One short structured answer: { data } (JSON matching `schema`, or null) and its { usage }. Used for the neutral frame.
    async complete({ system, user, schema, model = MODELS.neutral }) {
      const res = await client.beta.messages.create({
        model,
        max_tokens: 2000,
        ...fallbackOpts(model),
        output_config: { effort: 'low', format: { type: 'json_schema', schema } },
        system: cachedSystem(system),
        messages: [{ role: 'user', content: user }],
      }, { timeout: 30_000 });
      if (res.stop_reason === 'refusal') throw new Error('refused');
      const text = res.content.find((b) => b.type === 'text')?.text;
      return { data: text ? JSON.parse(text) : null, usage: usageOf(res.usage) };
    },

    async *stream({ system, user, model = MODEL, maxTokens = 8000 }) {
      const stream = client.beta.messages.stream({
        model,
        max_tokens: maxTokens, // set by the number of cards (maxTokensFor in reading.js)
        ...fallbackOpts(model),
        output_config: { effort: 'low' },
        system: cachedSystem(system),
        messages: [{ role: 'user', content: user }],
      }, { timeout: 120_000 });
      for await (const event of stream) {
        if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
          yield { type: 'text', text: event.delta.text };
        }
      }
      const final = await stream.finalMessage();
      yield { type: 'stop', reason: final.stop_reason, model: final.model, usage: usageOf(final.usage) };
    },
  };
}
