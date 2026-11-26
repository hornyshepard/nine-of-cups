// Builds a reading from text written once, ahead of time (scripts/pregen.js → texts/<tone>.json).
// No model is called: every card gets the piece written for its card, its orientation, the
// part of life and the role of its position; the whole reading is put together from the
// pieces of the leading cards. A piece that is missing falls back to the card meanings
// (fallbackFields), so the app works before the texts exist and if one is ever lost.
//
// This file has no Node imports besides the texts loader, so the same code can run in the app
// if the server goes away.

import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { spreadOf, fallbackFields } from './reading.js';
import { crisisFields, isCrisis } from './safety.js';

const TEXTS_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'texts');
export const TONES = ['gentle', 'direct', 'default'];

// { gentle: { cards: … }, direct: { cards: … } }, from whichever tone files exist.
export function loadTexts(dir = TEXTS_DIR) {
  const out = {};
  for (const tone of TONES) {
    const file = path.join(dir, `${tone}.json`);
    if (existsSync(file)) out[tone] = JSON.parse(readFileSync(file, 'utf8'));
  }
  return out;
}

// The older brand spreads have positions without roles.
const BRAND_ROLES = {
  nine_of_cups: ['situation', 'obstacle', 'advice'],
  bad_star: ['advice'],
  lull: ['theme'],
};

// A question with a topic chip reads in that part of life; everything else in "general".
const TOPIC_AREA = { love: 'love', work: 'work' };

export function areaOf(reading, pos) {
  if (pos.area) return pos.area;
  if (pos.role === 'theme' || pos.role === 'segment') return 'general';
  return TOPIC_AREA[reading.topic] ?? 'general';
}

function toneOrder(tone) {
  const first = tone === 'direct' ? 'direct' : tone === 'default' ? 'default' : 'gentle';
  return [first, ...TONES.filter((t) => t !== first)];
}

// The piece set for one card in one area: the reading's own tone first, then any other tone,
// then the general area. null when nothing was written for this card.
function piecesFor(texts, tone, card, area) {
  const o = card.reversed ? 'rev' : 'up';
  for (const t of toneOrder(tone)) {
    const byArea = texts[t]?.cards?.[card.id]?.[o];
    if (byArea?.[area]) return { own: byArea[area], general: byArea.general ?? byArea[area] };
  }
  for (const t of toneOrder(tone)) {
    const byArea = texts[t]?.cards?.[card.id]?.[o];
    if (byArea?.general) return { own: byArea.general, general: byArea.general };
  }
  return null;
}

const pick = (p, key) => p?.own?.[key] ?? p?.general?.[key] ?? null;

// Returns { fields, status }: status `complete` when every field came from the written texts,
// `partial` when some fell back to the card meanings, `fallback` when none were found.
export function assembleReading(reading, texts = {}) {
  const s = spreadOf(reading);
  if (reading.situation && isCrisis(reading.situation)) return { fields: crisisFields(s.labels), status: 'complete' };

  const fallback = fallbackFields(reading);
  const tone = reading.profile?.tone ?? 'gentle';
  const roles = reading.cards.map((_, i) => s.positions[i].role ?? BRAND_ROLES[reading.brand]?.[i] ?? 'situation');
  const info = reading.cards.map((c, i) => {
    const pos = { ...s.positions[i], role: roles[i] };
    return { card: c, pos, pieces: piecesFor(texts, tone, c, areaOf(reading, pos)) };
  });

  // The card that leads: the advice (or the theme of a plan), else the last one.
  const lead = info.find((x) => x.pos.role === 'advice') ?? info.find((x) => x.pos.role === 'theme') ?? info.at(-1);
  // The card that is hard: what is in the way, else the first other card.
  const hard = info.find((x) => x.pos.role === 'obstacle') ?? info.find((x) => x !== lead) ?? lead;
  // The cards read together: the heart of it and the lead, or the theme and the first area.
  const first = info.find((x) => x !== lead) ?? lead;
  const lines = (a, b) => [...new Set([a, b].filter(Boolean))].join('\n');

  const out = {
    TITLE: pick(lead.pieces, 'title'),
    GIST: pick(lead.pieces, 'gist'),
    READING: info.length > 1
      ? [pick(first.pieces, 'together'), pick(lead.pieces, 'together')].every(Boolean) ? `${pick(first.pieces, 'together')} ${pick(lead.pieces, 'together')}` : null
      // One card: its "together" line talks about other cards, so READING is what helps (or, when
      // the card already sits in the advice position, the heart of it).
      : pick(lead.pieces, lead.pos.role === 'advice' ? 'role_situation' : 'role_advice'),
    PLAN: ['plan_1', 'plan_2', 'plan_3'].every((k) => pick(lead.pieces, k))
      ? ['plan_1', 'plan_2', 'plan_3'].map((k, i) => `${i + 1}. ${pick(lead.pieces, k)}`).join('\n') : null,
    IF_THEN: lines(pick(hard.pieces, 'if_then_1'), hard === lead ? pick(lead.pieces, 'if_then_2') : pick(lead.pieces, 'if_then_1')) || null,
    AVOID: lines(pick(hard.pieces, 'avoid_1'), hard === lead ? pick(lead.pieces, 'avoid_2') : pick(lead.pieces, 'avoid_1')) || null,
    DO: pick(lead.pieces, 'do'),
  };
  info.forEach((x, i) => { out[`CARD_${i + 1}`] = x.pieces?.own?.[`role_${x.pos.role}`] ?? x.pieces?.general?.[`role_${x.pos.role}`] ?? null; });
  for (const area of new Set(info.map((x) => x.pos.area).filter(Boolean))) {
    const move = info.find((x) => x.pos.area === area && x.pos.role === 'area_advice');
    out[`AREA_${area.toUpperCase()}`] = move?.pieces?.own?.tip ?? null;
  }

  // Fields that were never written ahead (the lucky hour, lull's question and its three-line
  // reading, the focus) always come from the card meanings, and count as complete.
  const local = new Set(['HOUR', 'ASK', 'FOCUS', ...(reading.brand === 'lull' ? ['READING'] : [])]);
  const fields = {};
  let fromTexts = 0;
  let missing = 0;
  for (const l of s.labels) {
    if (local.has(l)) fields[l] = fallback[l];
    else if (out[l]) { fields[l] = out[l]; fromTexts++; } else { fields[l] = fallback[l]; missing++; }
  }
  const status = !missing ? 'complete' : fromTexts ? 'partial' : 'fallback';
  return { fields, status };
}
