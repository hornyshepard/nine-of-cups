// The full 78-card Rider-Waite deck. Meanings are short keyword phrases,
// [upright, reversed]; the fallback reading is built from them.

const MAJORS = [
  ['The Fool', 'new beginnings, a leap of faith', 'recklessness, holding back'],
  ['The Magician', 'willpower, using what you have', 'scattered focus, untapped talent'],
  ['The High Priestess', 'intuition, quiet knowing', 'ignoring your gut, secrets'],
  ['The Empress', 'abundance, care', 'dependence, a creative block'],
  ['The Emperor', 'structure, steady authority', 'rigidity, too much control'],
  ['The Hierophant', 'tradition, learning', 'your own path, breaking the rules'],
  ['The Lovers', 'love, a choice of values', 'misalignment, imbalance'],
  ['The Chariot', 'drive, willpower', 'no direction, losing control'],
  ['Strength', 'courage, gentle power', 'self-doubt, low energy'],
  ['The Hermit', 'solitude, looking inward', 'isolation, loneliness'],
  ['Wheel of Fortune', 'change, a turning point', 'bad luck, resisting change'],
  ['Justice', 'fairness, truth', 'unfairness, dodging responsibility'],
  ['The Hanged Man', 'a pause, a new point of view', 'stalling, indecision'],
  ['Death', 'an ending, transformation', 'resisting change, feeling stuck'],
  ['Temperance', 'balance, patience', 'excess, imbalance'],
  ['The Devil', 'attachment, temptation', 'breaking free, release'],
  ['The Tower', 'sudden change, upheaval', 'a near miss, fear of change'],
  ['The Star', 'hope, renewal', 'discouragement, disconnection'],
  ['The Moon', 'uncertainty, dreams', 'clarity returning, fear easing'],
  ['The Sun', 'joy, success', 'a passing cloud, too much optimism'],
  ['Judgement', 'awakening, a calling', 'self-doubt, ignoring the call'],
  ['The World', 'completion, wholeness', 'loose ends, almost there'],
];

const RANKS = ['Ace', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Page', 'Knight', 'Queen', 'King'];

const MINORS = {
  cups: [
    ['an open heart, a new feeling', 'holding feelings back'],
    ['connection, a good match', 'imbalance, drifting apart'],
    ['friends, celebration', 'too much, feeling left out'],
    ['boredom, a missed offer', 'waking up to what is offered'],
    ['regret, focusing on loss', 'moving on, seeing what is left'],
    ['nostalgia, kindness from the past', 'stuck in the past'],
    ['many options, daydreams', 'clarity, choosing'],
    ['walking away from what no longer fits', 'fear of leaving, drifting'],
    ['a wish coming true, contentment', 'wanting more, smugness'],
    ['harmony, home', 'friction at home, unmet ideals'],
    ['a sweet surprise, a creative message', 'moodiness, blocked creativity'],
    ['romance, following the heart', 'big promises, moodiness'],
    ['compassion, calm intuition', 'giving too much, overwhelm'],
    ['emotional balance', 'holding it in, mood swings'],
  ],
  wands: [
    ['a new spark, a fresh start', 'a start that will not catch'],
    ['planning, looking ahead', 'playing it safe, fear of the unknown'],
    ['momentum, first results', 'setbacks, slow returns'],
    ['celebration, a stable base', 'tension at home, a pause'],
    ['friction, competing ideas', 'avoiding conflict, tension settling'],
    ['recognition, a public win', 'doubt, waiting for credit'],
    ['standing your ground', 'feeling worn down, giving in'],
    ['speed, things moving fast', 'delays, scattered energy'],
    ['resilience, one last push', 'exhaustion, guard up too high'],
    ['carrying too much', 'putting a load down'],
    ['curiosity, a new idea', 'restlessness, no focus'],
    ['bold action, adventure', 'haste, impatience'],
    ['confidence, warmth', 'self-doubt, jealousy'],
    ['vision, leadership', 'stubbornness, impulsive calls'],
  ],
  swords: [
    ['clarity, a breakthrough', 'confusion, mixed signals'],
    ['a hard choice, a stalemate', 'overthinking, too much input'],
    ['heartache, a painful truth', 'healing, letting go of hurt'],
    ['rest, recovery', 'burnout, restlessness'],
    ['a hollow win, conflict', 'making peace, moving past it'],
    ['moving on, calmer water', 'baggage, unfinished business'],
    ['strategy, going it alone', 'getting caught, coming clean'],
    ['feeling trapped', 'release, a new perspective'],
    ['worry, a sleepless night', 'hope returning, fears shrinking'],
    ['a hard ending, rock bottom', 'recovery, the worst is over'],
    ['curiosity, sharp questions', 'gossip, all talk'],
    ['speed, a direct push', 'rushing, bluntness'],
    ['honesty, clear boundaries', 'coldness, harsh words'],
    ['clear thinking, fairness', 'misused power, manipulation'],
  ],
  pentacles: [
    ['a new chance, a solid start', 'a missed chance, poor planning'],
    ['juggling, adapting', 'overcommitted, dropping balls'],
    ['teamwork, good craft', 'poor teamwork, sloppy work'],
    ['holding on, security', 'letting go, loosening the grip'],
    ['hard times, feeling left out', 'recovery, help arriving'],
    ['generosity, give and take', 'strings attached, one-sided'],
    ['patience, the long view', 'impatience, little return'],
    ['practice, getting good at something', 'perfectionism, boredom'],
    ['independence, enjoying the fruits', 'overwork, hollow comfort'],
    ['legacy, long-term roots', 'instability, family friction'],
    ['a new skill, ambition', 'procrastination, no focus'],
    ['steady, patient work', 'stuck in routine'],
    ['practical care, nurturing', 'self-neglect, imbalance'],
    ['abundance, security', 'rigidity, holding too tight'],
  ],
};

// Fixed order used by Progress: majors, then cups, wands, swords, pentacles.
export const SUITS = ['cups', 'wands', 'swords', 'pentacles'];

const pad = (n) => String(n).padStart(2, '0');

export const DECK = [
  ...MAJORS.map(([name, upright, reversed], i) => ({
    id: `major_${pad(i)}`, name, number: i, suit: 'major', arcana: 'major', upright, reversed,
  })),
  ...SUITS.flatMap((suit) => MINORS[suit].map(([upright, reversed], i) => ({
    id: `${suit}_${pad(i + 1)}`,
    name: `${RANKS[i]} of ${suit[0].toUpperCase()}${suit.slice(1)}`,
    number: i + 1, suit, arcana: 'minor', upright, reversed,
  }))),
];

export const CARD_BY_ID = new Map(DECK.map((c) => [c.id, c]));

export const REVERSED_CHANCE = 0.28;

// Picks `count` distinct cards. `random` is injectable for tests.
export function drawCards(count, random = Math.random) {
  const pool = [...DECK];
  const out = [];
  for (let i = 0; i < count; i++) {
    const [card] = pool.splice(Math.floor(random() * pool.length), 1);
    out.push({ id: card.id, reversed: random() < REVERSED_CHANCE });
  }
  return out;
}

export function meaningOf(id, reversed) {
  const card = CARD_BY_ID.get(id);
  return reversed ? card.reversed : card.upright;
}
