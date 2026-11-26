// The neutral frame. A question often arrives already loaded ("Will I finally…",
// "I'm so scared he…", "I just know this is the one!"). If the reading saw that
// wording, it would mirror the mood back. So before the cards are read, the
// question is rewritten once, out of sight: the facts stay, the charge and the
// presuppositions go. Only this neutral form reaches the reading, so the same
// situation gets the same kind of answer whatever state it was asked in.
// The user never sees the rewrite; it is stored for checking.

const SYSTEM = `You prepare a tarot question for the reader. You never answer it.

Rewrite what the person wrote as one neutral, open question:
- Keep every concrete fact: people (by their role, "my sister", "my manager"), places, jobs, dates, amounts, the choice they face.
- Remove the emotional charge: no fear, hope, excitement, despair or certainty words ("finally", "always", "ruined", "perfect", "the one", "so scared", "I just know").
- Remove presuppositions: "Why does everything go wrong at work?" becomes "What is happening at work right now?"; "When will he come back?" becomes "What can I understand about this relationship?".
- Make it open: "what" or "how", about the person's own side. A yes/no, a "when", or a question about what someone else thinks becomes what the person can understand or do.
- Health, legal, money advice, death or pregnancy: keep the situation, ask what the person can understand or do about it, never the prediction.
- Self-harm, suicide, abuse, or danger to the person or to others: keep those words plainly in the question, so the reader can see it and point to real help.
- Same language as the person wrote. Under 25 words. No judgement of the person.

Also give the life area and, for logs only, the emotional charge you removed.`;

export const NEUTRAL_SCHEMA = {
  type: 'object',
  properties: {
    question: { type: 'string' },
    area: { type: 'string', enum: ['love', 'work', 'money', 'self', 'home', 'friends', 'travel', 'creativity', 'other'] },
    charge: { type: 'string', enum: ['negative', 'positive', 'mixed', 'neutral'] },
  },
  required: ['question', 'area', 'charge'],
  additionalProperties: false,
};

// A small local safety net if the call fails: strip the loudest charge words,
// so the reading still gets something calmer than the raw text.
const LOUD = /\b(finally|always|never again|ruined|perfect|the one|so scared|terrified|desperate|i just know|definitely|forever)\b/gi;

export function roughNeutral(text) {
  return text.replace(LOUD, '').replace(/[!]+/g, '.').replace(/\s{2,}/g, ' ').trim();
}

// Returns { question, area, charge, source: 'model' | 'rough' }, and the call's `usage` when the model answered.
export async function neutralize({ claude, text, mode }) {
  const kind = { question: 'a question', planner: 'a note for a reading about the time ahead', followup: 'a follow-up question' }[mode] ?? 'a question';
  try {
    const { data: out, usage } = await claude.complete({
      system: SYSTEM,
      user: `The person wrote ${kind}:\n\n${text}`,
      schema: NEUTRAL_SCHEMA,
    });
    if (out && typeof out.question === 'string' && out.question.trim()) {
      return { question: out.question.trim(), area: out.area, charge: out.charge, source: 'model', usage };
    }
  } catch {
    // fall through to the local net
  }
  return { question: roughNeutral(text), area: 'other', charge: 'neutral', source: 'rough' };
}
