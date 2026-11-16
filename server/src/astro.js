// Personal cards from the birth date: the zodiac sign and its major
// (Golden Dawn), the birth cards (Mary K. Greer) and this year's card.

const SIGNS = [
  // [name, from month, from day, major id, element]
  ['Capricorn', 12, 22, 'major_15', 'earth'],
  ['Aquarius', 1, 20, 'major_17', 'air'],
  ['Pisces', 2, 19, 'major_18', 'water'],
  ['Aries', 3, 21, 'major_04', 'fire'],
  ['Taurus', 4, 20, 'major_05', 'earth'],
  ['Gemini', 5, 21, 'major_06', 'air'],
  ['Cancer', 6, 21, 'major_07', 'water'],
  ['Leo', 7, 23, 'major_08', 'fire'],
  ['Virgo', 8, 23, 'major_09', 'earth'],
  ['Libra', 9, 23, 'major_11', 'air'],
  ['Scorpio', 10, 23, 'major_13', 'water'],
  ['Sagittarius', 11, 22, 'major_14', 'fire'],
];

export function zodiacOf(month, day) {
  const md = month * 100 + day;
  // Walk the year from Aquarius; Capricorn wraps around the new year.
  let sign = SIGNS[0];
  for (const s of SIGNS.slice(1)) if (md >= s[1] * 100 + s[2]) sign = s;
  if (md >= 1222) sign = SIGNS[0];
  return { sign: sign[0], card: sign[3], element: sign[4] };
}

const digitSum = (n) => String(n).split('').reduce((a, d) => a + Number(d), 0);
const major = (n) => `major_${String(n).padStart(2, '0')}`;

// Greer: add month + day + full year, then add the digits until 22 or less.
// That is the Personality card; adding its digits down to one digit gives the
// Soul card. 22 = The Fool with The Emperor (2+2); 19 = Sun, Wheel, Magician.
export function cardsFromSum(total) {
  let n = total;
  while (n > 22) n = digitSum(n);
  const cards = [major(n === 22 ? 0 : n)];
  while (n >= 10) {
    n = digitSum(n);
    cards.push(major(n));
  }
  return cards;
}

// The decan minor (Golden Dawn): pips 2-4 for cardinal signs, 5-7 fixed,
// 8-10 mutable, in the suit of the sign's element. Decans by date are an
// approximation of the sun's degree.
const SUIT_OF = { fire: 'wands', earth: 'pentacles', air: 'swords', water: 'cups' };
const FIRST_PIP = {
  Aries: 2, Cancer: 2, Libra: 2, Capricorn: 2,
  Taurus: 5, Leo: 5, Scorpio: 5, Aquarius: 5,
  Gemini: 8, Virgo: 8, Sagittarius: 8, Pisces: 8,
};

export function decanCard(month, day) {
  const z = zodiacOf(month, day);
  const s = SIGNS.find((x) => x[0] === z.sign);
  const start = Date.UTC(2001, s[1] - 1, s[2]);
  let at = Date.UTC(2001, month - 1, day);
  if (at < start) at = Date.UTC(2002, month - 1, day);
  const decan = Math.min(2, Math.floor((at - start) / 86400_000 / 10));
  return `${SUIT_OF[z.element]}_${String(FIRST_PIP[z.sign] + decan).padStart(2, '0')}`;
}

export function birthCards(year, month, day) {
  return cardsFromSum(year + month + day);
}

// The personal year card: birth month + birth day + the current year.
export function yearCard(month, day, year) {
  return cardsFromSum(year + month + day)[0];
}

export function parseBirthDate(s) {
  const m = typeof s === 'string' && s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return null;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const date = new Date(Date.UTC(y, mo - 1, d));
  if (date.getUTCMonth() !== mo - 1 || y < 1900) return null;
  return { year: y, month: mo, day: d };
}
