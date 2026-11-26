// Plus: what is free, what Plus adds, and what it costs (plan of 16 Nov 2026,
// decisions from Dumitru's comments: no lifetime, at most two plans on screen).
// The daily reading stays free for everyone, always.

export const ENTITLEMENTS = ['five_cards', 'followups_3', 'planner_long', 'history_full', 'month_recap'];

export const FREE_LIMITS = {
  followups: 1, // Plus: 3
  history_days: 30, // Plus: all
  planner_periods: ['today', 'week'], // Plus: also month, 3, 6 and 12 months
  planners_per_day: 2, // in any 24 hours; Plus: up to the budget of 10 readings a day
  question_sizes: [1, 3], // Plus: also 5
};

// Price sets. T1 is the default; T2 is the cheap-weekly test. Prices are what
// the store shows, VAT included. The store's own product ids must match `id`.
export const PRICE_SETS = {
  t1: [
    { id: 'plus_yearly', period: 'year', price: 39.99, trial_days: 7 },
    { id: 'plus_monthly', period: 'month', price: 5.99, trial_days: 0 },
  ],
  t1_east: [
    { id: 'plus_yearly_east', period: 'year', price: 24.99, trial_days: 7 },
    { id: 'plus_monthly_east', period: 'month', price: 3.99, trial_days: 0 },
  ],
  t2: [
    { id: 'plus_monthly', period: 'month', price: 5.99, trial_days: 0 },
    { id: 'plus_weekly', period: 'week', price: 1.99, trial_days: 0 },
  ],
  t3: [
    { id: 'plus_monthly_499', period: 'month', price: 4.99, trial_days: 0 },
  ],
};

export const CURRENCY = 'EUR';

// The one personal offer: the first month for less, once per person, after
// 7 active days without Plus. The deadline is real and never restarts.
export const OFFER = {
  product: { id: 'plus_monthly_offer', period: 'month', price: 2.99, intro_months: 1, then: 5.99 },
  after_active_days: 7,
  lasts_days: 3,
};

export function priceSet(name = process.env.PLUS_PRICES || 't1') {
  return PRICE_SETS[name] ?? PRICE_SETS.t1;
}

export function isPlus(user, nowMs) {
  return !!user.plus_until && user.plus_until > nowMs;
}

// Apple gives the free trial and the intro offer only to someone who never subscribed
// (audit 25 Nov 2026). plus_product is set on the first purchase and stays after Plus ends.
export const everSubscribed = (user) => !!user.plus_product;

// The products to show this person: without the free trial once they have subscribed before.
export const productsFor = (user) => (everSubscribed(user) ? priceSet().map((p) => ({ ...p, trial_days: 0 })) : priceSet());

export const entitlementsOf = (user, nowMs) => (isPlus(user, nowMs) ? ENTITLEMENTS : []);

export function planOut(user, nowMs) {
  const plus = isPlus(user, nowMs);
  return {
    plan: plus ? 'plus' : 'free',
    entitlements: entitlementsOf(user, nowMs),
    trial: plus && !!user.plus_trial,
    renews_at: plus && user.plus_renews ? new Date(user.plus_until).toISOString() : null,
    ends_at: plus && !user.plus_renews ? new Date(user.plus_until).toISOString() : null,
  };
}

// RevenueCat webhook events → the user's plan. Returns the update and the
// analytics event to log, or null when the event changes nothing.
// https://www.revenuecat.com/docs/integrations/webhooks/event-types-and-fields
export function planFromStoreEvent(ev, nowMs = Date.now()) {
  const until = Number(ev.expiration_at_ms) || null;
  const trial = ev.period_type === 'TRIAL' ? 1 : 0;
  switch (ev.type) {
    case 'INITIAL_PURCHASE':
      return { set: { plus_until: until, plus_trial: trial, plus_product: ev.product_id, plus_renews: 1 }, event: trial ? 'trial_started' : 'plus_started' };
    case 'RENEWAL':
    case 'PRODUCT_CHANGE':
    case 'UNCANCELLATION':
      return { set: { plus_until: until, plus_trial: trial, plus_product: ev.product_id, plus_renews: 1 }, event: ev.type === 'RENEWAL' && ev.is_trial_conversion ? 'plus_started' : null };
    case 'NON_RENEWING_PURCHASE':
      return { set: { plus_until: until, plus_trial: 0, plus_product: ev.product_id, plus_renews: 0 }, event: 'plus_started' };
    case 'CANCELLATION':
      // A refund (Apple's support refunded it) ends Plus now; a plain cancel lets the paid period run out.
      if (ev.cancel_reason === 'CUSTOMER_SUPPORT') return { set: { plus_until: Math.min(until ?? nowMs, nowMs), plus_renews: 0, plus_trial: 0 }, event: 'plus_refunded' };
      return { set: { plus_renews: 0 }, event: 'plus_cancelled' };
    case 'BILLING_ISSUE':
      // The store keeps trying to charge during the grace period, and Plus stays on until it ends.
      return ev.grace_period_expiration_at_ms ? { set: { plus_until: Number(ev.grace_period_expiration_at_ms) }, event: 'plus_billing_issue' } : null;
    case 'EXPIRATION':
      return { set: { plus_until: until, plus_renews: 0, plus_trial: 0 }, event: 'plus_expired' };
    default:
      return null;
  }
}
