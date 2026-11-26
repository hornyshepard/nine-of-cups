# Nine of Cups

A daily tarot app. You ask something, or nothing, or plan ahead by area of life; you draw; each card is read on its own, then together, with a short plan of what to do.

- `server/`: Node 24, no framework, SQLite (`node:sqlite`), the Claude SDK. It serves the API at `/api` and the client at `/`.
- `client/`: plain HTML, CSS and JS, no build step.
- `docs/CONTRACTS.md`: the API. `docs/DESIGN-NOTES.md`: the look and where it came from.

## Run

```bash
npm install
cp server/.env.example server/.env   # then put your Anthropic key in it
npm run demo                         # http://localhost:8880/?demo=1
```

- `npm start` runs without demo mode: one daily reading.
- `npm test` runs the server tests. They use a fake Claude, so they cost nothing.
- Behind a proxy, set `TRUST_PROXY=1` so the limit on new accounts per address sees the real address. The server takes the last address in `X-Forwarded-For`, so it expects exactly one proxy in front of it (for example Fly, Render or nginx), and that proxy must add to the header, not pass it through untouched.
- Without a key, readings are built from the card meanings.
- On a deployed server, set `NODE_ENV=production`; demo mode then refuses to start. Set `CORS_ORIGIN=capacitor://localhost` if only the iOS app calls the API (the default `*` is safe, because the API uses bearer tokens and no cookies, but it is wider than needed).
- Login tokens are stored as a SHA-256 hash. An older database is converted the first time the new server opens it.
- `DAILY_OUTPUT_TOKENS` (default 300,000, about 150 readings or $8 a day on Opus) caps the output tokens the whole server spends in any 24 hours. Past it, readings are built from the card meanings, and the server logs it. Set it to `0` to turn the cap off.

## How a reading works

1. The person writes a question (or not) and draws.
2. **The neutral frame:** out of sight, the question is rewritten once. The facts stay; the mood and the presuppositions go. Only that version reaches the reading, so the answer does not mirror the person's state. With `?demo=1&debug=1`, the reading shows what the cards saw.
3. Claude reads each card in its position, then the spread, in short plain sentences. Then it gives a plan, "if this happens" lines, what to avoid, and one step for today.
4. Up to 3 follow-up questions per reading, each with one clarifier card.

Data lives in `server/data/` (git-ignored).

## The iOS app (Capacitor)

The same client, packed as an iOS app (`ios/`, Capacitor 8 with Swift Package Manager).

```bash
npm install --ignore-scripts      # Capacitor itself
npm run ios                       # copies client/ into the app and opens Xcode
```

- The app talks to the server named in `client/config.js` (`nativeApi`). The Simulator reaches the Mac at `localhost`; a real iPhone needs the Mac's address on the same Wi-Fi, and the server running.
- `nativeDemo: true` uses the demo server's stand-in store, so Plus can be tried without App Store accounts. Run the server with `DEMO=1`. `DEMO=1` is for a local server only: the server refuses to start with it when `TRUST_PROXY=1` or `NODE_ENV=production` is set.
- After any change in `client/`, run `npm run ios:sync` (or `npm run ios`).
- For the App Store: fill `ios/config.release.js` (HTTPS server, privacy and terms pages, support email), run `npm run ios:release`, then Product → Archive in Xcode. The script refuses to run while a field is empty. The Release build also drops the local network exceptions from `Info.plist`. `npm run ios:sync` puts the test setup back.
- The account token is kept in the Keychain (`ios/App/App/NineViewController.swift`), so it survives iOS clearing the web view's storage.
- Everything in `client/` ships in the app. The card paintings live in `art/` at the root; only the WebP faces in `client/art/cards/` go in.
- Not wired yet: real purchases (RevenueCat), push (APNs) and the native review prompt. The client calls `window.NineStore.purchase / restore / requestPush / requestReview / prices` when they exist. `prices(ids)` must answer `{ [id]: { price, currency, intro: { price } | null } }` from StoreKit, so the paywall shows the store's prices in the person's currency. Without it, the server's list prices in euros show.

