# Plus, asks, notifications and the iOS app: where it stands (17 Nov 2026)

Built from the product plan of 16 Nov 2026 ("Planul Nine of Cups" artifact, with Dumitru's comments) in another session, on the branch `claude/plus-plan`, then fast-forwarded into `main`. The API is in `docs/CONTRACTS.md`, section v3; how to run the app on iOS is in `README.md`.

## Done
- Plus vs free, with `402 plus_required`; price sets T1 (default), T1 east, T2 (cheap weekly + monthly), T3; no lifetime (`server/src/plus.js`).
- One ask a day from the server (`server/src/arbiter.js`): notifications, review, the Plus card, the one personal offer (€2.99 first month, 3 real days).
- Notification scheduler (`server/src/notify.js`): copy from the comments, one a day, no reminder after reading, weekly "go deeper", win-back at 30 and 90 days, trial reminder with date and price, auto pause after 5 ignored. Delivery only logs for now.
- Weekly streak pause (`streak_paused`).
- Cost per reading (model, tokens) and a model per route; every route still on Opus 5.5. `server/scripts/blind-test.js` is the paid blind test (dry run by default, about $1.46 for 30 readings × 3 models), not run yet.
- Client: the Plus sheet, the asks, Plus marks, reminders in You, history and the month in Deck, no double-tap zoom.
- The iOS app (Capacitor 8, `ios/`), tried on the Simulator and on Dumitru's iPhone. `client/config.js` points the app at `http://Dumitrus-MacBook-Pro.local:8880`; the phone must be on the same Wi-Fi as the Mac. Signing team is set in the project. Free Apple account: the app on the phone expires after 7 days (Run again).

## After pulling this in
- Restart the server on 8880 so it runs the new code (the database gets the new columns by itself).
- `npm install --ignore-scripts` once (Capacitor), and `npm run ios:sync` after any change in `client/`, then Run in Xcode.

## Not done yet
- Real purchases (RevenueCat) and real push (APNs/FCM): they wait for the store accounts. The client calls `window.NineStore.purchase / restore / requestPush / requestReview` when they exist; the server has the RevenueCat webhook (`BILLING_WEBHOOK_SECRET`).
- Offline mode, the blurred 4th and 5th cards as a teaser, streak S2/S3, price T4, the app icon.
- Optional for design work: load the screens from the Mac (Capacitor `server.url`) so changes show on the phone without Xcode.
