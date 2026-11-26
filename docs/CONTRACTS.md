# Tarot app: backend contracts (v2, 14 Nov 2026)

Built in `server/` (how to run it: `server/README.md`). The client is in `client/`.

**Since 26 Nov 2026 the server calls no AI** (see "v5: readings written ahead of time" at the end). Parts below that describe Claude, the neutral frame, follow-ups or `ai_consent` are kept for history and marked *removed*.

These contracts match the screen list from the design chat (Ask → Draw → Reading → Progress). All three brands (Nine of Cups, Bad Star, lull) use the same API. The brand changes only the config, the spread and the reading fields.

## Basics
- Base path `/api`, JSON. A reading streams over Server-Sent Events (SSE).
- Auth: an anonymous device user. `POST /api/users` returns a `token`. After that, every call sends `Authorization: Bearer <token>`.
- Every call sends `X-Brand: nine_of_cups | bad_star | lull` and `X-Timezone: Europe/Bucharest`. "Today" is the user's local date, and a new day starts at 04:00 local time, not at midnight. The server keeps the person's zone and takes a new one from `X-Timezone` at most once every 24 hours (so switching zones cannot open a second day); a daily reading is never given for a day before the last one. A reading at 01:30 on 15 Nov still counts for 14 Nov. This rule applies to the daily limit, streaks, check-ins, the Bad Star calendar and the lull nights.
- Errors always look like this: `{ "error": { "code": "already_read_today", "message": "...", "reading_id": "r_..." } }`.

| code | HTTP | the screen does |
|---|---|---|
| `invalid_input` | 400 | shows the field error |
| `unauthorized` | 401 | creates the user again |
| `already_read_today` | 409 | opens today's reading (`reading_id`) |
| `draw_expired` | 410 | starts a new draw |
| `not_found` | 404 | the reading or draw is gone, back to Ask |
| `rate_limited` | 429 | "try again in a moment": `POST /users` from one address, more than 5 a minute or 30 an hour (`Retry-After: 60`) |
| `daily_limit` | 429 | shows the message: the reading budget is used (free: 2 planners in 24 hours; everyone: 10 new readings in 24 hours) |
| `server_error` | 500 | retry |

- An `invalid_input` about one field also carries `field` (`situation`, `topic`, `slots`, `mood`, `landed`, `name`).

## Card object (used everywhere)
```json
{ "id": "cups_09", "name": "Nine of Cups", "number": 9, "suit": "cups",
  "arcana": "minor", "reversed": false, "image": "/cards/cups_09.jpg",
  "position": "what you bring", "first_time": true }
```
- Full 78-card Rider-Waite deck. `suit` is `major | wands | cups | swords | pentacles`.
- `reversed` is true about 28% of the time.
- `first_time` drives the "NEW" flag (Nine of Cups).
- The server draws the cards, never the client. This way a pick cannot be re-rolled.
- `image` is a path the client resolves against its own card art. The server serves no images yet.

## 1. Ask

### `POST /api/users`
- Sends `{ "name": "Ana" }`.
- Returns `{ "user_id", "token" }`.

### `GET /api/today`
The data for the Ask screen. Returns:
```json
{ "name": "Ana", "date": "2026-11-14", "day_number": 31, "joined_at": "2026-10-15", "streak": 4, "readings_left": 1,
  "today_reading": null,
  "pending_checkin": { "reading_id": "r_..", "date": "2026-11-13", "title": "Not today, darling" } }
```
- The screen states map like this:
  - while the call loads: **loading profile**;
  - `readings_left: 0` with `today_reading` set: **already read today** (show that reading);
  - otherwise: **ready**.
- `pending_checkin` is always null outside Bad Star.

### `POST /api/checkins` (Bad Star)
- Sends `{ "reading_id", "landed": true }`.
- Returns `{ "hit_rate": { "landed": 9, "total": 14 }, "unlocks": [] }`.

## 2. Draw

### `POST /api/draws`
- Sends `{ "situation": "max 400 chars", "topic": "love | work | decision | today | null" }`.
- Returns:
```json
{ "draw_id": "d_..", "spread": { "slots": 9, "picks": 3,
  "positions": ["what you bring", "what's in the way", "what to do"] },
  "expires_at": "..." }
```
- Spread per brand:

| brand | slots | picks | positions |
|---|---|---|---|
| Nine of Cups | 9 | 3 | what you bring / what's in the way / what to do |
| Bad Star | 1 (the cut) | 1 | the verdict |
| lull | 3 | 1 | one card |

- The animation (shuffle, cut, fan) is client only. No call happens during it.
- The daily limit is checked here and gives `409 already_read_today`.

### `POST /api/draws/{draw_id}/pick`
- Sends `{ "slots": [2, 5, 7] }`. These are slot indexes in pick order. Bad Star sends `[0]`.
- Returns `{ "cards": [Card, ...], "reading_id": "r_..", "unlocks": [Event] }`.
- Needs no `X-Brand` (the draw knows its brand). The same holds for `/readings/...`.
- The reading starts generating on the server at this moment, so lull's hold-to-reveal hides the wait.
- The daily reading is used up here, not at `POST /draws`. An abandoned draw costs nothing.

## 3. Reading

### `GET /api/readings/{id}/stream` (SSE)
- The server keeps every event, so a reconnect with `Last-Event-ID` replays what was missed.
- A finished reading replays at once.

Events:
```
event: field_start   data: {"label":"TITLE"}
event: delta         data: {"label":"TITLE","text":"The cup "}
event: field_end     data: {"label":"TITLE","text":"The cup is already full"}
...
event: done          data: {"status":"complete|partial|fallback","reading": Reading}
event: reset         data: {}   // the API switched to a fallback model: clear all streamed text
event: error         data: {"code":"server_error"}   // only if the server itself broke
```
- Auth: the stream needs the `Authorization` header too. A browser `EventSource` cannot send headers, so read the stream with `fetch` and a reader. Send `Last-Event-ID` as a header when you reconnect.
- The `reading` on `done` is the final text. Always render from it at the end, because a field that failed the after-check is replaced there and was not streamed.
- Field order per brand:
  - Nine of Cups: `TITLE, CARD_1, CARD_2, CARD_3, READING, DO`.
  - Bad Star: `TITLE, CARD_1, READING, DO, HOUR`.
  - lull: `TITLE, CARD_1, READING, ASK`.
- The `status` on `done` sets the screen state:
  - `complete`: **done**.
  - `partial`: some written pieces were missing; those fields are filled from the card meanings (**cut short**).
  - `fallback`: no written texts were found. The whole text is built from the card meanings (**refused or failed**).
- Text rules are enforced on the server, in the prompt and in a check after:
  - same language as `situation`;
  - for reflection only;
  - no health, legal or money advice;
  - no certain predictions.

### `GET /api/readings/{id}`
Returns the full Reading:
```json
{ "id": "r_..", "date": "2026-11-14", "brand": "lull", "situation": "...", "topic": null,
  "cards": [Card], "fields": { "TITLE": "...", "CARD_1": "...", "READING": "...", "ASK": "..." },
  "status": "complete", "do_accepted": false, "mood": null, "landed": null }
```

### `POST /api/readings/{id}/do`
- Sends `{}` ("I'll do it").
- Returns `{ "do_accepted": true, "unlocks": [] }`.

### `PUT /api/readings/{id}/mood` (lull)
- Sends `{ "mood": "calm | heavy | clear | restless" }`.
- Returns `{ "mood": "calm" }`.

### Read again (demo only)
- `POST /api/draws` with the header `X-Demo: 1` skips the daily limit.
- It is only allowed while the server runs with `DEMO=1`.

## 4. Progress

### `GET /api/progress`
The shape depends on the brand.

Nine of Cups:
```json
{ "seen": 23, "total": 78, "by_suit": { "major": 6, "wands": 4, "cups": 5, "swords": 3, "pentacles": 5 },
  "rank": "Knight", "next_rank": { "name": "Queen", "at": 40 },
  "streak": 4, "wishes_done": 7, "cards": [{ "id": "cups_09", "seen": true, "first_seen": "2026-11-02" }] }
```
- `cards` always has all 78 cards, in a fixed order: majors 0-21, then cups, wands, swords, pentacles (ace to king). A card not seen yet has `seen: false` and `first_seen: null`, and the screen shows it as a locked placeholder.
- Rank by cards seen: Page 0-19, Knight 20-39, Queen 40-59, King 60-78.

Bad Star:
```json
{ "hit_rate": { "landed": 9, "total": 14 },
  "calendar": [{ "date": "2026-11-13", "result": "landed | missed | open | none" }],
  "history": [{ "date", "reading_id", "card": "The Tower", "verdict": "...", "landed": true }],
  "titles": [{ "id": "stubborn", "name": "The Stubborn", "reason": "You said no four times, then did it anyway.", "earned_at": "..." }] }
```
- `history[].verdict` is the reading's TITLE.
- `titles` is newest first, so the screen shows `titles[0]` as the latest title.

lull:
```json
{ "step": 7, "total": 22,
  "journey": [
    { "step": 1, "card": "major_00", "label": "the start", "gradient": null, "date": "2026-11-08", "mood": "calm" },
    { "step": 10, "card": "major_09", "label": "the lantern", "gradient": null, "date": null, "mood": null } ] }
```
- One step per night with a reading.
- `label` is the reading's TITLE. A step not read yet has no TITLE, so it takes the fixed name of its major.
- The last entry is always the next step, with `date: null`, so the path can draw the next node. Before tonight's reading that is tonight's step; after it, tomorrow's. Its `label` is the fixed name. After 22 nights there is no next entry.
- The fixed names (confirmed by Dumitru, 14 Nov 2026) are below. They are always lowercase, always with "the". The client writes the roman numeral beside each name (0, i … xxi).

| # | major | name | # | major | name |
|---|---|---|---|---|---|
| 0 | The Fool | the start | 11 | Justice | the balance |
| 1 | The Magician | the spark | 12 | The Hanged Man | the pause |
| 2 | The High Priestess | the hush | 13 | Death | the clearing |
| 3 | The Empress | the room | 14 | Temperance | the blend |
| 4 | The Emperor | the keeper | 15 | The Devil | the knot |
| 5 | The Hierophant | the teacher | 16 | The Tower | the break |
| 6 | The Lovers | the pair | 17 | The Star | the well |
| 7 | The Chariot | the drive | 18 | The Moon | the fog |
| 8 | Strength | the courage | 19 | The Sun | the warmth |
| 9 | The Hermit | the lantern | 20 | Judgement | the call |
| 10 | Wheel of Fortune | the wheel | 21 | The World | the whole |

- `gradient` is optional and null for now. The client builds the gradient from the card (the suit picks the hue family, the number shifts it).
- A missed night does not break or reset anything.
- The order of the majors is fixed (0 to 21).

## v2: onboarding, reading modes, planner (14 Nov 2026)

v1 still works unchanged: a draw without `mode` is the brand's old spread. Nine of Cups now uses the modes below.

### Profile: `GET /api/me`, `PUT /api/me`
- `PUT` takes any of: `name`, `birth_date` (`YYYY-MM-DD` or `null`), `areas` (list of `love, work, money, self, home, friends, travel, creativity`), `tone` (`gentle | direct`), `reversals` (bool), `onboarded: true`.
- Both return the profile:
```json
{ "name": "Ana", "birth_date": "1969-04-07",
  "zodiac": { "sign": "Aries", "card": "major_04", "element": "fire", "decan_card": "wands_03" },
  "birth_cards": ["major_18", "major_09"], "year_card": "major_12",
  "areas": ["love", "work"], "tone": "gentle", "reversals": false, "onboarded": true }
```
- Birth cards (Mary K. Greer): month + day + full year, add the digits until 22 or less (22 = The Fool), then down to one digit. 1-3 cards: 7 Apr 1969 → Moon, Hermit; 24 Oct 1966 → High Priestess; 1 Jan 1970 → Sun, Wheel, Magician.
- Year card: birth month + birth day + this year, reduced the same way (calendar year).
- Sign → major and decan → minor: Golden Dawn. Only the birth date is asked; tarot needs no birth time or place.
- New users start with `reversals: false`. Onboarding asks.
- `GET /api/today` now also returns `onboarded` and `plans` (planner readings still running: `reading_id, period, areas, date, until, title`).

### Modes: `POST /api/draws`
| mode | body | cards |
|---|---|---|
| `question` | `situation` (required), `topic`, `size` 1, 3 or 5 | 1: the answer to sit with. 3: the heart of it, what's in the way, what helps. 5: also what led here, and where it goes if nothing changes |
| `open` | `size` 1 or 3 (no question) | 1: your card for today. 3: what surrounds you, what asks for attention, what to lean into |
| `planner` | `areas` (1-4), `period` (`today, week, month, 3_months, 6_months, 12_months`), optional `situation` | 1 theme card + 2 per area (what it holds, your move) + 1 per segment: 7 days, 4 weeks, or one per month |

- `spread.positions` is now a list of objects: `{ label, role, area?, segment? }`. `role` is one of `situation, obstacle, advice, past, outcome, theme, area, area_advice, segment`.
- `spread.slots`: 9 for up to 3 cards, otherwise `picks × 2 + 2` (the client deals big spreads after one cut).
- Limits: `question` and `open` share the one daily reading (`409 already_read_today`). A planner reading for a period can't be redrawn for an area until that period is over (`409 already_planned`, with `reading_id` and `until`). The planner doesn't use up the daily reading. Free: 2 planner readings in any 24 hours; everyone: 10 new readings in any 24 hours (`429 daily_limit`).
- Cards come back with `role`, `area` and `segment` too. With `reversals: false` no card is reversed.

### Reading fields per mode
- Every card is read on its own: `CARD_1` … `CARD_n`, one per position.
- *Removed 26 Nov 2026.* **The neutral frame** (15 Nov 2026): before a `question`, a planner note or a follow-up is read, the server rewrites it once, out of sight. The facts stay; the emotional charge, the presuppositions, and yes/no, "when" and someone-else framings go. The reading prompt sees only this neutral form and is told never to mirror the person's mood, so the same situation gets the same kind of answer however it was asked. The rewrite is stored on the reading (`neutral`) and never returned to the client; the client shows the person's own words. If the rewrite call fails, a local clean-up strips the loudest charge words. `FOCUS` is gone.
- `planner` has one `AREA_<AREA>` per area (e.g. `AREA_LOVE`): a recommendation for that part of life over the period.
- Then `READING` (the spread as a whole) and `DO` (one step).
- `GIST`: the whole reading in one plain sentence (shown first, under the title).
- The action part, one item per line: `PLAN` (exactly 3 numbered steps), `IF_THEN` (2-3 "if this happens, do that" lines), `AVOID` (2-3 things not to do).
- Order: `TITLE`, `GIST`, `CARD_1..n`, `AREA_*`?, `READING`, `PLAN`, `IF_THEN`, `AVOID`, `DO`.
- The text is written short and plain on purpose: sentences under 15 words, no tarot jargon, about the person's own words.
- `GET /api/readings/{id}` also returns `mode`, `areas`, `period`.

### Follow-up questions: `POST /api/readings/{id}/followups` (*removed 26 Nov 2026*: the route is gone, readings have no `followups`)
- Sends `{ "question": "..." }` (1-400 characters), on a finished reading. Returns `201 { reading_id, parent_id, followups_left, cards: [Card], unlocks }`.
- One clarifier card is drawn from the cards not already on the table (`role: "clarifier"`), and read with the earlier cards and answer as context.
- Up to 3 per reading (`409 followup_limit`). Before the first reading finishes: `409 reading_not_ready`. A follow-up of a follow-up hangs on the same first reading.
- It streams like any reading (`/readings/{reading_id}/stream`). Fields: `TITLE, CARD_1, READING, IF_THEN, DO`.
- `GET /api/readings/{id}` of a first reading includes `followups: [Reading]` and `followups_left`. Follow-ups don't use up the daily reading.

## Events (what the backend records and returns)
Each write returns `unlocks: [Event]` for the events the screen should celebrate. The same events go to the analytics log.

| event | when | payload | brand |
|---|---|---|---|
| `reading_started` | pick | reading_id, cards | all |
| `reading_completed` | stream done | status | all |
| `card_first_seen` | pick | card_id | all (UI: Nine of Cups) |
| `streak_updated` | first reading of the day | streak | all |
| `streak_broken` | first reading after a gap | previous | Nine of Cups, Bad Star |
| `rank_up` | seen crosses 20/40/60 | rank | Nine of Cups |
| `wish_done` | DO accepted | wishes_done | Nine of Cups |
| `checkin_answered` | check-in | landed, hit_rate | Bad Star |
| `title_earned` | rule matched | title | Bad Star |
| `mood_saved` | mood | mood | lull |
| `journey_step` | pick | step | lull |

## Bad Star titles (approved by Dumitru, 14 Nov 2026)
- Each title is earned once, at the write that triggers it (pick, do or check-in).
- It comes back in `unlocks` as a `title_earned` event.
- The `reason` is fixed copy per title. `{n}` is filled in by the server.
- Every rule uses only data the server already keeps.

| id | title | rule | checked at | reason |
|---|---|---|---|---|
| `first` | The Newcomer | first reading | pick | "First verdict in. The star has your number now." |
| `believer` | The Believer | 3 check-ins in a row answered "landed" | check-in | "Three in a row. You're starting to trust me." |
| `skeptic` | The Skeptic | 3 check-ins in a row answered "missed" | check-in | "Three misses. You keep coming back anyway." |
| `stubborn` | The Stubborn | 4 "missed" in a row, then the next DO is accepted | do | "You said no four times, then did it anyway." |
| `oracle` | The Oracle | hit rate ≥ 70% over at least 10 check-ins | check-in | "{n} of {total} landed. Who's the psychic now?" |
| `honest` | The Honest | 14 check-ins answered, any answer | check-in | "Fourteen straight answers. No lying to the stars." |
| `regular` | The Regular | 7-day streak | pick | "Seven days. This is a habit now." |
| `devoted` | The Devoted | 30-day streak | pick | "Thirty days. The star clears your evenings." |
| `night_owl` | The Night Owl | 5 readings between 00:00 and 04:00 | pick | "Five verdicts after midnight. Go to sleep." |
| `upside_down` | The Upside-Down | 3 reversed verdict cards in a row | pick | "Three reversed. Your luck reads better on its head." |
| `chosen` | The Chosen | draws The Star (major_17) | pick | "You pulled the Star itself. Don't let it go to your head." |
| `survivor` | The Survivor | draws The Tower, then reads again the next day | pick | "The Tower fell on you and you came back. Respect." |


## v3: asks, notifications, Plus, cost per reading (17 Nov 2026)

From the product plan of 16 Nov 2026 and Dumitru's comments on it. v1 and v2 calls work unchanged.

### What is free and what is Plus
- The daily reading is always free. Free also has: 1 and 3 cards, planners for today and a week, the last 30 days of history, the counts of the month.
- Plus adds the entitlements `five_cards`, `planner_long` (month, 3, 6, 12 months), `history_full`, `month_recap`.
- A free call to a Plus part returns `402 plus_required` with `entitlement`. The screen opens the Plus sheet.
- `GET /api/today` and `GET /api/me` now also return `plan` (`free | plus`), `entitlements`, `trial`, `renews_at`, `ends_at`.

### `GET /api/plus`
`{ plan, entitlements, trial, renews_at, ends_at, currency: "EUR", products: [{ id, period, price, trial_days }], offer, free }`
- `products` is the price set from `PLUS_PRICES` (`t1` default: €39.99 a year with 7 free days, €5.99 a month; `t1_east`, `t2` cheap weekly + monthly, `t3` monthly only). No lifetime plan.
- `offer` is the one personal offer while it runs: `{ product: { id, price, then, intro_months }, ends_at }`, otherwise null.

### `POST /api/billing/webhook`
RevenueCat's webhook. `Authorization` must carry `BILLING_WEBHOOK_SECRET` (without it set, the endpoint does not exist). `app_user_id` is our `user_id`. Purchases, renewals and un-cancellations set `plus_until`; a cancellation keeps Plus until the period ends; an expiration ends it. Logged as `trial_started`, `plus_started`, `plus_cancelled`, `plus_expired`.

### `POST /api/plus/dev` (demo server only)
`{ product_id }`, `{ offer: true }` or `{ plan: "free" }`. Stands in for the store, so the whole flow can be tried without store accounts.

### The arbiter of asks
- `GET /api/today` returns `prompt`: at most one ask a day, `{ id, type, ...data }` or null. `type` is `notifications` (with `suggested_time`), `review`, `plus_card` or `offer` (with `product`, `ends_at`). The same ask comes back until it is answered.
- `POST /api/prompts/{id}` with `{ answer: "yes" | "not_now" | "dismissed", time? }`. `yes` on `notifications` with `time` turns the daily reminder on.
- The rules: nothing before onboarding and the first finished reading. Notifications first (asked again once after 14 days, then never); review from day 5 after a good moment (20 cards seen or 3 wishes), at most 3 a year, 120 days apart; the Plus card once in days 7-10 and once 30 days later; the offer once, after 7 active days without Plus, with a real 3-day deadline. Plus users get no Plus asks.
- `GET /api/today` also returns `offer` (the running offer) and `notifications_paused`.

### Notifications
- `GET /api/me/notifications`, `PUT /api/me/notifications`: `{ daily: "HH:MM" | null, deep, planner, monthly, quiet: ["21:00", "08:00"], paused }`. Setting `daily` lifts an automatic pause.
- `POST /api/devices` `{ platform: "ios" | "android" | "web", token }`. `POST /api/notifications/{id}/opened` when the person opens one.
- The scheduler runs every minute (`NOTIFY=off` turns it off). One notification a day at most, all kinds together, never in quiet hours, in the person's time zone (kept from `X-Timezone`, changed at most once a day):
  - the daily reminder at the chosen time, only if the person hasn't read today (morning copy before 16:00, evening copy after);
  - after reading, at most once a week: "Want to go deeper on today's card?";
  - Sunday 18:00 when a week planner ends; the 1st at 09:00 for last month's readers ("November in cards is ready. December's reading is waiting too.");
  - the offer, once; a win-back at 30 and 90 days away, then nothing;
  - the trial reminder 2 days before the end, with the date and the price, even when reminders are paused.
- After 5 reminders in a row with no open, reminders pause (`notif_disabled` with `reason: "ignored"`).
- Delivery is a `sender` plug-in (`server/src/notify.js`). Until the platform decision it logs; APNs and FCM plug in there.

### History and the month
- `GET /api/history`: `{ readings: [{ id, date, mode, period, title, cards, do_accepted }], hidden, limit_days }`. Free: 30 days, `hidden` counts the rest.
- `GET /api/recap?month=YYYY-MM` (default: last month): `{ month, readings, days, locked }`, and for Plus also `returning` (cards drawn twice or more), `new_cards`, `top_suit`, `wishes_done`, `titles`.

### Streak
- One free pause a week: a single missed day keeps the streak when no other pause was used in the 7 days before. New event `streak_paused` (`streak`, `pauses_left`); `GET /api/today` returns `pauses_left`. Two missed days, or a second gap within the week, still give `streak_broken`. The screen says "A new streak starts today." without the number lost.

### Cost per reading (*removed 26 Nov 2026*: no model is called; the columns stay empty)
- Each reading stores `model`, `input_tokens`, `output_tokens`, `cache_read_tokens` (internal, not returned). The system prompt is cached.
- Models per route (`server/.env`): `MODEL_FREE`, `MODEL_PLUS`, `MODEL_DEEP` (five cards, planners of a month or longer), `MODEL_NEUTRAL`. All default to `claude-opus-5-5` until the blind test (`server/scripts/blind-test.js`, a dry run unless `--run`) decides.

### Events added
`streak_paused`, `prompt_shown`, `prompt_answered`, `notif_sent`, `notif_opened`, `notif_disabled`, `paywall_viewed`, `paywall_closed`, `plus_card_tapped`, `review_requested`, `reading_reported` (the last five sent by the client with `POST /api/events`), `trial_started`, `plus_started`, `plus_cancelled`, `plus_expired`.

## v4: App Store review fixes (18 Nov 2026)

From the App Store review of 18 Nov 2026 (`docs/APP-STORE-REVIEW-2026-11-18.md`).

- `DELETE /api/me`: deletes the account and every row stored for it (readings, their events, draws, titles, asks, devices, notifications, events). Returns `{ ok: true }`; the token stops working at once. A store subscription is not cancelled; the app says so before deleting.
- `name` is optional in `POST /api/users` and `PUT /api/me`: 0 to 40 characters. An empty name stays out of the prompt.
- *Removed 26 Nov 2026:* `PUT /api/me` took `ai_consent: true | false`; `GET /api/me` returns `ai_consent`. `false` means readings never reach Claude: they come from the card meanings (`status: "fallback"`). The first yes is stored in `users.ai_consent_at`.
- `GET|PUT /api/me/notifications` has `offers` (default `false`). The personal offer goes out by push only when it is `true`.
- `POST /api/events` also takes `reading_reported` with `{ reading_id }` ("Report this reading").

## v5: readings written ahead of time (26 Nov 2026)

- The server calls no AI and needs no API key. Every reading is put together from texts written once by `server/scripts/pregen.js` (Message Batches) and stored in `server/texts/<tone>.json`.
- A text exists per card × upright/reversed × tone (`gentle`, `direct`) × area (`general` and the 8 areas) × position role. Positions with the same role share a text ("what helps" and "what you can do" are both `advice`).
- Which area: a planner's area cards use their own area; a `question` with topic `love` or `work` uses it; everything else uses `general`.
- The whole reading comes from the leading card (the `advice` card, else the `theme`, else the last card): `TITLE`, `GIST`, `PLAN`, `DO`. `READING` joins a line from the first card and the lead. `IF_THEN` and `AVOID` take a line from the card in the way (`obstacle`) and one from the lead. `AREA_<AREA>` is the tip of that area's "your move" card. `HOUR`, `ASK` and lull's three-line `READING` always come from the card meanings.
- The events of a reading (`field_start`, `delta`, `field_end`, `done`) still go out in order, so the stream contract is unchanged; they arrive at once.
- A question that mentions self-harm, abuse or danger (English and Romanian words, `server/src/safety.js`) is not read: every field points to emergency services, a crisis line and a person they trust.
- Removed: `POST /api/readings/{id}/followups`, `followups`, `followups_left`, `followups_limit` on readings, the `followups_3` entitlement, `ai_consent` on `/me` (an older app may still send it; it is ignored), `neutral_debug`, `DAILY_OUTPUT_TOKENS`, `MODEL_*`.
- `reading_reported` stays: the app's "Something off in this reading?" sends it, so a wrong text can be fixed.
