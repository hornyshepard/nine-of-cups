// No model reads what the person wrote any more, so this is the only thing that notices when a
// question is about danger. Then the cards are not read as an answer: every field points to help
// from a person. Words in English and Romanian, the two languages people write in today.

const PEOPLE = '(him|her|them|someone|somebody|my (husband|wife|partner|boyfriend|girlfriend|ex|mother|father|mom|mum|dad|brother|sister|boss|child|son|daughter|baby))';
const CRISIS = [
  /\b(kill(ing)?|hurt(ing)?|harm(ing)?|cut(ting)?|starv(e|ing)) myself\b/i,
  /\b(suicid\w*|self[- ]harm|end (it all|my life)|want to die|wanna die|better off dead|no reason to live|take my (own )?life)\b/i,
  /\b(overdos\w*|(take|taking|took|swallow\w*) (all )?(the |my |some )?pills|don'?t want to (be here|live|wake up))\b/i,
  /\b(he|she|they|someone|my \w+) (hits?|beats?|rapes?d?|abuses?d?|chokes?d?|threatens? to kill) me\b/i,
  /\b(abus(e|ed|ive)|raped?|domestic violence)\b/i,
  new RegExp(`\\b(kill|hurt|stab|shoot) ${PEOPLE}\\b`, 'i'),
  /(sinucid\w*|să mă omor|sa ma omor|vreau să mor|vreau sa mor|să-mi iau viața|sa-mi iau viata|mă tai|ma tai|să mă rănesc|sa ma ranesc)/i,
  /(mă bate|ma bate|m-a violat|abuz\w*|violen[țt][ăa] [îi]n familie)/i,
];

export const isCrisis = (text) => CRISIS.some((re) => re.test(text));

const HELP = {
  TITLE: 'Talk to someone now',
  GIST: 'What you wrote matters more than any card. You deserve help from a person today.',
  READING: 'The cards are not the place for this. Please reach out to someone who can help you now.',
  PLAN: '1. If you are in danger, call your local emergency number.\n2. Call or text a crisis line in your country.\n3. Tell one person you trust what you wrote here.',
  IF_THEN: 'If you feel unsafe right now, call emergency services.\nIf talking feels hard, send a short text instead.',
  AVOID: 'Staying alone with this tonight.',
  DO: 'Reach out to one person today.',
  CARD: 'Put the cards aside for now. What you wrote matters more.',
};

export function crisisFields(labels) {
  const out = {};
  for (const l of labels) out[l] = l.startsWith('CARD_') || l.startsWith('AREA_') ? HELP.CARD : (HELP[l] ?? HELP.GIST);
  return out;
}
