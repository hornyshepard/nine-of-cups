# Nine of Cups waitlist page: hosting plan (not deployed)

Waiting for Dumitru's yes. Nothing below exists on Cloudflare yet.

## What it creates (one Cloudflare account, picked by Dumitru)
1. One Worker `nine-of-cups` with static assets: serves `index.html`, `privacy.html`, `cards.json` and `cards/*.webp`,
   and answers `/api/event`, `/api/join`, `/api/leave`, `/api/stats`. Public on the free address
   `https://nine-of-cups.<account-subdomain>.workers.dev`.
   (The brief said Pages; the cf CLI deploys Workers, and a Worker with static assets does the same job at the same cost.
   The code in `functions/api/` moves into one Worker entry file at deploy time; the handlers stay the same.)
2. One D1 database `nine-of-cups-waitlist`, made from `schema.sql`: `waitlist` (email, arm, consent text, time) and
   `counts` (day, arm, view/draw/join totals). No IP addresses, no names.
3. One secret `STATS_KEY`, for `GET /api/stats?key=…` (read-only totals per day and arm, never emails).

## What it costs
Nothing on the free plans: Workers free = 100,000 requests a day; D1 free = 5 GB and 5 million row reads a day.
A paid ad test at this size stays far below both. A custom domain is optional and is the only thing that costs money (~10-15 USD a year).

## Before it goes live
- Fill `[OWNER NAME]`, `[COUNTRY]` and `[SUPPORT EMAIL]` in `privacy.html` (the same blanks as the app's privacy page).
- The 50% promise must work at launch: an App Store offer code (or introductory offer) for the waitlist emails.
  The app has no purchases yet (`plus: false`, RevenueCat not wired).
- The price block next to the form shows Plus monthly €5.99 struck, €2.99 for the first month, then €5.99/month
  (from `client/core/plus.js`: `PRICE_SETS.t1` plus_monthly and `OFFER` plus_monthly_offer). If plus.js changes, change the page.
  Euro, like the app. If the test country becomes the US, switch the block to the matching USD tier ($5.99 → $2.99).
- The page counts as live (sends counts, saves sign-ups) on `*.pages.dev` and localhost and `*.workers.dev`; for a custom domain add
  `data-live="1"` on `<html>` or extend the `LIVE` test in `index.html`.

## Measurement for Vetto
- Tracked links `/go/<code>` redirect to `https://…/?a=A` and `?a=B`. The arm is kept for the visit and saved with each sign-up.
- Each evening: open `/api/stats?key=…` and type views, draws and joins per arm and day into Vetto.
- Right after the deploy: open the page once, pull a card, then check that `/api/stats` shows 1 view and 1 draw for today.

## Live since 1 Dec 2026
- https://nineofcups.app (and www.nineofcups.app), plus https://nine-of-cups.jetskibay.workers.dev.
  Account: Flume x JetSkiBay (where the domain was bought). Worker `nine-of-cups`.
- Deploy project: `~/Projects/nine-of-cups/web` (cf 1.0 RC + Vite plugin 2 RC). Static files in `web/public/`
  (copy from `site/` after a change), API in `web/src/`. Deploy: `cd web && CLOUDFLARE_ACCOUNT_ID=5a26e51ac81f3db15acfd2c29ee91734 npx cf deploy`.
- D1 `nine-of-cups-waitlist` (id ffadd7f9-c049-407a-b0d0-49ea8575bc24), EU jurisdiction.
- STATS_KEY lives only on the Mac in `~/.config/nine-of-cups/stats-key` (and `secrets.json` for `--secrets-file`), never in the repo.
- hello@nineofcups.app is on the privacy page; Email Routing must be turned on in the dashboard (the cf login has no email permission).
