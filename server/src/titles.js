import { addDays } from './days.js';

// Bad Star titles, approved by Dumitru on 14 Nov 2026. Each is earned once.
// The rule functions get the user's Bad Star readings, oldest first.
export const TITLES = {
  first: { name: 'The Newcomer', reason: 'First verdict in. The star has your number now.' },
  believer: { name: 'The Believer', reason: "Three in a row. You're starting to trust me." },
  skeptic: { name: 'The Skeptic', reason: 'Three misses. You keep coming back anyway.' },
  stubborn: { name: 'The Stubborn', reason: 'You said no four times, then did it anyway.' },
  oracle: { name: 'The Oracle', reason: "{n} of {total} landed. Who's the psychic now?" },
  honest: { name: 'The Honest', reason: 'Fourteen straight answers. No lying to the stars.' },
  regular: { name: 'The Regular', reason: 'Seven days. This is a habit now.' },
  devoted: { name: 'The Devoted', reason: 'Thirty days. The star clears your evenings.' },
  night_owl: { name: 'The Night Owl', reason: 'Five verdicts after midnight. Go to sleep.' },
  upside_down: { name: 'The Upside-Down', reason: 'Three reversed. Your luck reads better on its head.' },
  chosen: { name: 'The Chosen', reason: "You pulled the Star itself. Don't let it go to your head." },
  survivor: { name: 'The Survivor', reason: 'The Tower fell on you and you came back. Respect.' },
};

const counted = (readings) => readings.filter((r) => !r.demo);
const answered = (readings) => counted(readings).filter((r) => r.landed !== null);
const lastN = (arr, n) => (arr.length >= n ? arr.slice(-n) : null);
const hasCard = (r, id) => r.cards.some((c) => c.id === id);

function streakEndingAt(readings, day) {
  const days = new Set(readings.map((r) => r.day));
  let n = 0;
  while (days.has(day)) { n++; day = addDays(day, -1); }
  return n;
}

// After a pick; the last reading is the one just drawn.
export function titlesOnPick(readings) {
  const rs = counted(readings);
  const cur = rs.at(-1);
  if (!cur) return [];
  const out = [];
  if (rs.length === 1) out.push('first');
  const streak = streakEndingAt(rs, cur.day);
  if (streak >= 7) out.push('regular');
  if (streak >= 30) out.push('devoted');
  if (rs.filter((r) => r.local_hour < 4).length >= 5) out.push('night_owl');
  if (lastN(rs, 3)?.every((r) => r.cards[0].reversed)) out.push('upside_down');
  if (hasCard(cur, 'major_17')) out.push('chosen');
  const prev = rs.at(-2);
  if (prev && prev.day === addDays(cur.day, -1) && hasCard(prev, 'major_16')) out.push('survivor');
  return out;
}

export function titlesOnCheckin(readings) {
  const a = answered(readings);
  const out = [];
  if (lastN(a, 3)?.every((r) => r.landed)) out.push('believer');
  if (lastN(a, 3)?.every((r) => !r.landed)) out.push('skeptic');
  const landed = a.filter((r) => r.landed).length;
  if (a.length >= 10 && landed / a.length >= 0.7) out.push('oracle');
  if (a.length >= 14) out.push('honest');
  return out;
}

// After "I'll do it" on `readingId`: the 4 check-ins before it were all misses.
export function titlesOnDo(readings, readingId) {
  const rs = counted(readings);
  const idx = rs.findIndex((r) => r.id === readingId);
  if (idx === -1) return [];
  const before = answered(rs.slice(0, idx));
  return lastN(before, 4)?.every((r) => !r.landed) ? ['stubborn'] : [];
}
