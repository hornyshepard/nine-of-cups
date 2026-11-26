import { daysBetween } from './days.js';
import { OFFER, isPlus, everSubscribed } from './plus.js';

// The one arbiter for in-app asks (plan of 16 Nov 2026, "Pop-up-uri"): the
// server picks at most one ask a day and the screens never decide on their own.
// Order: notifications, review, Plus (the Home card first, then the one offer).
// Errors and celebrations are not asks and never go through here.

export const PROMPT_TYPES = ['notifications', 'review', 'plus_card', 'offer'];
export const ANSWERS = ['yes', 'not_now', 'dismissed'];

const NOTIF_SECOND_ASK_AFTER = 14;
const REVIEW_FIRST_DAY = 5;
const REVIEW_MAX_A_YEAR = 3; // Apple's limit
const REVIEW_GAP_DAYS = 120;
const PLUS_CARD_DAYS = [7, 10];
const PLUS_CARD_AGAIN_AFTER = 30;

const ofType = (history, type) => history.filter((h) => h.type === type);

// `readings`: the user's finished, non-demo first readings (no follow-ups),
// oldest first. `history`: every ask shown before, oldest first.
// Returns { type, data } or null.
export function choosePrompt({ user, day, readings, history, plus, nowMs, seenCards = 0 }) {
  if (!user.onboarded_at || !readings.length) return null;
  const dayNumber = daysBetween(user.joined_day, day) + 1;

  // 1. Notifications: after the first reading; once more after 14 days; then never.
  const notif = ofType(history, 'notifications');
  if (!user.notif_daily && !notif.some((h) => h.answer === 'yes')) {
    const last = notif.at(-1);
    if (!last || (notif.length < 2 && last.answer && daysBetween(last.shown_day, day) >= NOTIF_SECOND_ASK_AFTER)) {
      return { type: 'notifications', data: { suggested_time: '08:00' } };
    }
  }

  // 2. Review: after a good moment (a new rank, or 3 wishes taken), from day 5.
  const reviews = ofType(history, 'review');
  const goodMoment = seenCards >= 20 || readings.filter((r) => r.do_accepted).length >= 3;
  const lastReview = reviews.at(-1);
  if (dayNumber >= REVIEW_FIRST_DAY && goodMoment
    && reviews.filter((h) => daysBetween(h.shown_day, day) < 365).length < REVIEW_MAX_A_YEAR
    && (!lastReview || daysBetween(lastReview.shown_day, day) >= REVIEW_GAP_DAYS)) {
    return { type: 'review', data: {} };
  }

  if (plus) return null;

  // 3a. The Plus card on Home: once in days 7-10, once more 30 days later, then never.
  const cards = ofType(history, 'plus_card');
  if (!cards.length && dayNumber >= PLUS_CARD_DAYS[0] && dayNumber <= PLUS_CARD_DAYS[1]) return { type: 'plus_card', data: {} };
  if (cards.length === 1 && daysBetween(cards[0].shown_day, day) >= PLUS_CARD_AGAIN_AFTER) return { type: 'plus_card', data: {} };

  // 3b. The one personal offer: after 7 active days without Plus, once per person, never to a former subscriber.
  const activeDays = new Set(readings.map((r) => r.day)).size;
  if (!everSubscribed(user) && activeDays >= OFFER.after_active_days && !ofType(history, 'offer').length) {
    return { type: 'offer', data: { product: OFFER.product, ends_at: new Date(nowMs + OFFER.lasts_days * 86400_000).toISOString() } };
  }
  return null;
}

// The offer still running, if any: shown, not expired, and the person has never had Plus.
export function activeOffer(history, nowMs, user) {
  if (isPlus(user, nowMs) || everSubscribed(user)) return null;
  const o = ofType(history, 'offer')[0];
  if (!o || Date.parse(o.data.ends_at) <= nowMs) return null;
  return o.data;
}
