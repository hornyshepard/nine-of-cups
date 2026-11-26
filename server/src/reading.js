import { BRANDS } from './brands.js';
import { CARD_BY_ID, meaningOf } from './deck.js';

// The spread of a reading, the check on written text, and the reading built from the card
// meanings alone: the fallback when a pre-written piece is missing (see assemble.js).

// The positions, fields and voice of a reading. Readings made with a mode
// carry their own spread; the older brand spreads come from BRANDS.
export function spreadOf(reading) {
  const b = BRANDS[reading.brand];
  if (reading.spread) return { ...reading.spread, voice: b.voice };
  return {
    positions: reading.cards.map((_, i) => ({ label: b.positions[i] ?? b.positions[0] })),
    labels: b.labels,
    fields: b.fields,
    voice: b.voice,
  };
}

// ---------- after-check ----------

// Certain predictions and medical or money advice. scripts/pregen.js rejects a written piece
// that trips it, so none ships.
const BLOCKED = [
  /\bwill (definitely|certainly|surely)\b/i,
  /\b(guaranteed|100%)\b/i,
  /(?<!\b(know|knows|known|sure what you know|is true) )\bfor sure\b/i, // "what you know for sure" is fine
  /\b(stop taking|start taking) (your )?(medication|pills|medicine)\b/i,
  /\b(buy|sell) (stocks?|shares|crypto|bitcoin)\b/i,
];

export function failsCheck(text) {
  return BLOCKED.some((re) => re.test(text));
}

// ---------- fallback, built from the card meanings ----------

const firstPhrase = (s) => s.split(',')[0].trim();

function hash(str) {
  let h = 0;
  for (const ch of str) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return h;
}

export function fallbackFields(reading) {
  const { id, brand, cards } = reading;
  const s = spreadOf(reading);
  const info = cards.map((c, i) => {
    const card = CARD_BY_ID.get(c.id);
    return {
      name: card.name + (c.reversed ? ' (reversed)' : ''),
      position: s.positions[i].label,
      role: s.positions[i].role,
      area: s.positions[i].area,
      meaning: meaningOf(c.id, c.reversed),
      key: firstPhrase(meaningOf(c.id, c.reversed)),
      reversed: c.reversed,
    };
  });
  // Upright keywords are not advice (Eight of Swords upright is "feeling
  // trapped"), so a card in a helping position is turned into a question to
  // act on, never "move toward" its keyword.
  const cap = (t) => t[0].toUpperCase() + t.slice(1);
  const lead = info[0];
  const doCard = info.find((c) => c.role === 'advice') ?? info[info.length - 1];
  const out = {
    // Never a card's shadow meaning as the headline: a neutral title instead.
    TITLE: reading.mode === 'planner' ? `Your ${reading.period_label?.replace(/^(the|this) /, '').replace(/^today$/, 'day') ?? 'time ahead'}` : reading.mode === 'question' ? 'An answer to sit with' : 'Your cards for today',
    READING: info.length > 1
      ? `${info.map((c) => `${c.name} brings ${c.key}`).join('; ')}. Read them as one story: where they meet is where your attention can go.`
      : `${cap(lead.meaning)}. Sit with where this shows up in your day.`,
  };
  const roleLine = {
    situation: 'This is the heart of it right now.',
    past: 'This is what led here.',
    obstacle: 'This is what stands in the way, often from the inside.',
    advice: 'Look at where this shows up, and what one small step would change it.',
    outcome: 'This is where things go if nothing changes; the advice is your lever.',
    theme: 'This colours the whole stretch of time.',
    area: 'This is what this part of life holds.',
    area_advice: 'Ask yourself what one small step with this would look like.',
    segment: 'Let this be the note for this part of the time.',
    clarifier: 'This is the card for your follow-up.',
  };
  info.forEach((c, i) => { out[`CARD_${i + 1}`] = `${cap(c.meaning)}. ${roleLine[c.role] ?? ''}`.trim(); });
  out.DO = reading.mode === 'question' ? 'Today, take one small step toward what you asked about.' : 'Today, take one small step toward what matters most to you.';

  // The text can't truly read their words, but it can hold them
  // up next to the cards, so the reading is about their question, not anyone's.
  const said = reading.situation?.trim();
  if (said) {
    const quote = `"${said.length > 90 ? `${said.slice(0, 87).trimEnd()}…` : said}"`;
    const ask = {
      situation: 'This is the heart of your question',
      past: 'This is what led to it',
      obstacle: 'This is what stands in the way, often from the inside',
      advice: 'For your question, ask yourself where this shows up, and what one small step would change it',
      outcome: 'If nothing changes, this is where it goes; the advice is your lever',
      theme: 'With what you wrote in mind, this colours the whole stretch of time',
      area_advice: 'With what you wrote in mind, what one small step with this would you take',
      clarifier: 'This is what the new card adds to your follow-up',
    };
    info.forEach((c, i) => {
      if (ask[c.role]) out[`CARD_${i + 1}`] = `${cap(c.meaning)}. ${ask[c.role]}${c.role === 'area_advice' ? '?' : '.'}`;
    });
    if (info.length > 1) out.READING = `About ${quote}: ${info.map((c) => `${c.name} brings ${c.key}`).join('; ')}. Where these meet in your situation is where your attention can go.`;
    out.DO = 'Today, take one small step toward what you asked about.';
  } else if (reading.profile?.areas?.length && reading.mode === 'open') {
    const areas = reading.profile.areas.slice(0, 3).join(', ');
    out.READING = `${info.length > 1 ? `${info.map((c) => `${c.name} brings ${c.key}`).join('; ')}.` : `${cap(lead.meaning)}.`} Look for it today in ${areas}: that is where it is most likely to show.`;
  }
  const h = hash(id);
  const hour = (h % 12) + 1;
  const minute = String((h >> 4) % 60).padStart(2, '0');
  out.HOUR = `${hour}:${minute} ${h & 1 ? 'pm' : 'am'}, give or take a coffee.`;
  out.ASK = `Where did ${doCard.key} show up for you today?`;
  if (brand === 'lull') out.READING = info.flatMap((c) => [`${c.name}.`, `${c.meaning[0].toUpperCase()}${c.meaning.slice(1)}.`, 'Let it rest here tonight.']).join('\n');
  for (const area of new Set(info.map((c) => c.area).filter(Boolean))) {
    const [holds, move] = info.filter((c) => c.area === area);
    out[`AREA_${area.toUpperCase()}`] = `In ${area}, ${holds.name} brings ${holds.key}. For your move, ${move.name} asks: where does ${move.key} show up, and what small step would you take with it?`;
  }
  if (reading.mode === 'planner') out.DO = 'This week, take one small step in the part of life that matters most now.';
  const hard = info.find((c) => c.role === 'obstacle') ?? info.find((c) => c.reversed) ?? lead;
  out.PLAN = [
    `1. Write down what ${lead.key} means for you right now.`,
    `2. Pick one thing about ${hard.key} you can change.`,
    `3. Take that one small step this week.`,
  ].join('\n');
  out.IF_THEN = [
    `If you feel stuck, come back to ${doCard.key}.`,
    'If doubt grows, talk it through with someone you trust.',
  ].join('\n');
  out.AVOID = [
    'Deciding while you feel rushed.',
    `Ignoring ${hard.key} and hoping it passes.`,
  ].join('\n');
  out.FOCUS = reading.situation;
  out.GIST = 'Each card shows one side of it. Read them slowly, then take one small step.';
  return Object.fromEntries(s.labels.map((l) => [l, out[l]]));
}
