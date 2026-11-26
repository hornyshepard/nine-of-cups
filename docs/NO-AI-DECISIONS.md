# No live AI: what is left to decide (26 Nov 2026)

Done: the app makes no call to Anthropic. Readings are put together from pre-written texts (`server/src/assemble.js`). Two things wait for a decision before more is built.

## 1. Keep the server, or put everything on the phone?

Without Claude, the server only stores data, runs the rules (daily limit, streaks, planners, titles, asks) and sends reminders.

**What moving it to the phone takes:**

| Part | Today | On the phone | Work |
|---|---|---|---|
| The rules (`app.js`, `arbiter.js`, `titles.js`, `spreads.js`, `assemble.js`) | Node, sync calls on SQLite | The same files run in the web view. Only `node:crypto` (ids) and `EventEmitter` need small browser stand-ins | Small |
| `db.js` (10 tables) | `node:sqlite` | **sql.js** (SQLite in WebAssembly, ~1 MB) has the same sync `prepare / get / all / run` shape, so `app.js` keeps working. The database is saved to a file with `@capacitor/filesystem` after each write. iOS backs that folder up to iCloud | Medium: an adapter, saving, and a first-launch migration of the existing account |
| `days.js` | pure | runs as is (`Intl`) | None |
| `notify.js` | server push, scheduler every minute | `@capacitor/local-notifications`: the daily reminder at the chosen time, cancelled once today's reading is done. Quiet hours, "pause after 5 ignored" and the planner ending are scheduled locally. The offer, trial-end and win-back are scheduled when the app is last open | Medium |
| Plus | RevenueCat webhook → server | RevenueCat SDK on the phone gives the entitlement. No webhook | Smaller than with a server |
| Texts (`server/texts/*.json`) | read by the server | shipped in the app (~5.5 MB, ~1.5 MB compressed) | None |
| Account, token, Keychain, delete account | server | no account at all; "Delete my data" clears the file | Removes code |
| Events and "Something off in this reading?" | `events` table | lost. Replace with a "Tell us" mail with the card and position, or a small analytics service | Small |

**What you lose:** your own analytics, reports landing on a server, readings on a second device (CloudKit can add that later), and a way to change the rules without an app update.

**What you gain:** no hosting, no API key, no server to secure, no database of people's questions. The privacy label becomes "Data Not Collected" if no analytics are added. The privacy page shrinks to a few lines. The App Store blockers about the server URL, privacy URL hosting and `TRUST_PROXY` go away.

**Recommendation: put it on the phone.** The logic is already a pure module over a database, so it moves almost as is. About 2 to 3 days: sql.js adapter and saving, local notifications, RevenueCat on the phone, removing the account and token, updating the tests to run against sql.js. Tell me yes or no before I build it.

## 2. What Plus offers now (your call)

Live readings were the reason to pay. What Plus has today: five-card spreads, plans of a month to a year, full history, the month recap. Follow-ups are gone. Each reading now costs nothing to serve, so the price no longer has to cover a model bill.

| Option | What Plus is | Price idea | For | Against |
|---|---|---|---|---|
| **A. Keep the subscription, add more** | Today's Plus + new spreads (Celtic Cross, relationship, yes/no), each with its own position texts | €3.99 a month / €24.99 a year | Keeps the plan that is built | App Review asks what a subscription keeps giving (3.1.2). New spreads need new texts (a small batch, ~$3–6 each) |
| **B. One-time unlock** | Same content as A, bought once ("Nine of Cups, complete") | €9.99 to €14.99 once | Honest now that nothing costs per month. Simple to explain and to review | Less income over time. The offer, trial and win-back pushes go away |
| **C. Art and collection** | Alternate painted decks, the full card gallery with a long page per card (pre-written: 156 pages, ~$3), the month recap | One-time per deck, or a small subscription | Fits the painted deck; art is the visible difference | Needs new art work before launch |
| **D. No Plus in v1** | Everything free. Decide later with real usage | — | v1 already ships with `plus: false`. Nothing to build | No income at launch |

If I had to pick: **D for v1, then B**. The subscription logic can stay in the code, off, until there is a reason to sell.
