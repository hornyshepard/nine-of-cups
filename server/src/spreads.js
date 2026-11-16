// Spreads for the reading modes: a question, no question, and the planner
// (life areas over a period). Each position gets its own interpretation.

export const MODES = ['question', 'open', 'planner'];

export const AREAS = {
  love: 'love and relationships',
  work: 'work and career',
  money: 'money and resources',
  self: 'yourself and your growth',
  home: 'home and family',
  friends: 'friends and social life',
  travel: 'travel and new places',
  creativity: 'creativity and play',
};

export const PERIODS = {
  today: { label: 'today', days: 1 },
  week: { label: 'this week', days: 7 },
  month: { label: 'this month', days: 30 },
  '3_months': { label: 'the next 3 months', days: 91 },
  '6_months': { label: 'the next 6 months', days: 182 },
  '12_months': { label: 'the next 12 months', days: 365 },
};

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

// One card per segment of the period, as readers lay out week and year spreads.
function segments(period, day) {
  if (period === 'week') {
    // One card per day, starting today.
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(`${day}T12:00:00Z`);
      d.setUTCDate(d.getUTCDate() + i);
      return d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'short', timeZone: 'UTC' });
    });
  }
  if (period === 'month') return ['week 1', 'week 2', 'week 3', 'week 4'];
  const months = { '3_months': 3, '6_months': 6, '12_months': 12 }[period];
  if (!months) return [];
  const first = Number(day.slice(5, 7)) - 1;
  return Array.from({ length: months }, (_, i) => MONTHS[(first + i) % 12]);
}

const QUESTION = {
  1: [{ label: 'the answer to sit with', role: 'advice' }],
  3: [
    { label: 'the heart of it', role: 'situation' },
    { label: "what's in the way", role: 'obstacle' },
    { label: 'what helps', role: 'advice' },
  ],
  5: [
    { label: 'the heart of it', role: 'situation' },
    { label: 'what led here', role: 'past' },
    { label: "what's in the way", role: 'obstacle' },
    { label: 'what you can do', role: 'advice' },
    { label: 'where it goes if nothing changes', role: 'outcome' },
  ],
};

const OPEN = {
  1: [{ label: 'your card for today', role: 'theme' }],
  3: [
    { label: 'what surrounds you', role: 'situation' },
    { label: 'what asks for attention', role: 'obstacle' },
    { label: 'what to lean into', role: 'advice' },
  ],
};

export const SIZES = { question: [1, 3, 5], open: [1, 3] };

// Builds the positions and the output fields for a reading.
// positions: [{ label, role, area?, segment? }]; fields: { LABEL: what to write }.
export function buildSpread({ mode, size, areas = [], period, day }) {
  let positions;
  if (mode === 'question') positions = QUESTION[size];
  else if (mode === 'open') positions = OPEN[size];
  else {
    positions = [{ label: `the theme of ${PERIODS[period].label}`, role: 'theme' }];
    for (const a of areas) {
      positions.push({ label: `${a}: what it holds`, role: 'area', area: a });
      positions.push({ label: `${a}: your move`, role: 'area_advice', area: a });
    }
    for (const s of segments(period, day)) positions.push({ label: s, role: 'segment', segment: s });
  }

  const fields = { TITLE: 'the answer in 2 to 5 plain words, like "Stay, for now" or "Talk to her first"' };
  fields.GIST = 'the whole reading in one plain sentence, under 20 words: what the cards say they should do or know';
  positions.forEach((p, i) => {
    fields[`CARD_${i + 1}`] = `card ${i + 1} in its position "${p.label}"${p.area ? ` (about ${AREAS[p.area]})` : ''}: what it means for them, 1 or 2 short sentences, under 30 words`;
  });
  for (const a of areas) {
    fields[`AREA_${a.toUpperCase()}`] = `one concrete tip for ${AREAS[a]} over ${PERIODS[period].label}, one sentence under 20 words`;
  }
  fields.READING = positions.length > 1
    ? 'what the cards say together, 2 short sentences, under 35 words'
    : 'what this card asks of them, 1 or 2 short sentences';
  // The action part: what to do, what to do when something happens, what not to do.
  const when = mode === 'planner' ? PERIODS[period].label : 'the next days';
  fields.PLAN = `a short action plan for ${when}: exactly 3 lines, each starting "1. ", "2. ", "3. ", each a concrete step under 15 words, in order`;
  fields.IF_THEN = 'what to do when something happens or they feel something: 2 or 3 lines, each a condition then what to do, under 18 words, fully in their language (English "If …, …", Romanian "Dacă …, …"), about their real situation (for example "If she goes quiet, give her a day, then ask once.")';
  fields.AVOID = 'what to avoid: 2 or 3 lines, each one concrete thing not to do in their situation, under 12 words';
  fields.DO = mode === 'planner'
    ? `one first step for ${period === 'today' ? 'today' : 'this week'}, under 15 words`
    : 'one small thing to do today, under 15 words';

  return { positions, labels: Object.keys(fields), fields };
}
