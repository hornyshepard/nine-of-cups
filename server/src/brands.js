// What differs between the three brands: the spread, the reading fields,
// and the voice Claude writes in. Everything else is shared.

export const BRANDS = {
  nine_of_cups: {
    slots: 9,
    picks: 3,
    positions: ['what you bring', "what's in the way", 'what to do'],
    labels: ['TITLE', 'CARD_1', 'CARD_2', 'CARD_3', 'READING', 'DO'],
    voice: 'Warm and generous, like a friend who wants your wish to come true.',
    fields: {
      TITLE: 'a short title for the reading, 2 to 6 words',
      CARD_1: 'one sentence on card 1 in its position',
      CARD_2: 'one sentence on card 2 in its position',
      CARD_3: 'one sentence on card 3 in its position',
      READING: 'exactly 3 sentences that tie the cards to the situation',
      DO: 'the wish for today: one small, concrete thing to do today, one sentence',
    },
  },
  bad_star: {
    slots: 1,
    picks: 1,
    positions: ['the verdict'],
    labels: ['TITLE', 'CARD_1', 'READING', 'DO', 'HOUR'],
    voice: 'Blunt, cheeky and funny, a verdict with attitude, never cruel.',
    fields: {
      TITLE: 'the verdict, 2 to 6 words',
      CARD_1: 'one sentence on the card as the verdict',
      READING: '2 or 3 sentences on the situation',
      DO: 'one small, concrete thing to do today, one sentence',
      HOUR: 'a playful lucky hour for today, for example "4:44 pm, while the kettle boils"',
    },
  },
  lull: {
    slots: 3,
    picks: 1,
    positions: ['tonight'],
    labels: ['TITLE', 'CARD_1', 'READING', 'ASK'],
    voice: 'Calm, soft and slow, like a voice before sleep. Short words, no exclamation marks.',
    fields: {
      TITLE: 'a quiet title, 2 to 5 words',
      CARD_1: 'one sentence on the card',
      READING: 'exactly 3 short lines, each on its own line',
      ASK: 'one gentle question to sit with tonight',
    },
  },
};

export const BRAND_IDS = Object.keys(BRANDS);

export const TOPICS = ['love', 'work', 'decision', 'today'];

export const MOODS = ['calm', 'heavy', 'clear', 'restless'];

// lull: the fixed name of each of the 22 majors, step 1 = major 0.
export const LULL_STEP_NAMES = [
  'the start', 'the spark', 'the hush', 'the room', 'the keeper', 'the teacher',
  'the pair', 'the drive', 'the courage', 'the lantern', 'the wheel', 'the balance',
  'the pause', 'the clearing', 'the blend', 'the knot', 'the break', 'the well',
  'the fog', 'the warmth', 'the call', 'the whole',
];

// Nine of Cups: rank by distinct cards seen.
export const RANKS = [
  { name: 'Page', at: 0 },
  { name: 'Knight', at: 20 },
  { name: 'Queen', at: 40 },
  { name: 'King', at: 60 },
];
