# Nine of Cups

A daily tarot app. You ask something, or nothing, or plan ahead by area of life; you draw; each card is read on its own, then together, with a short plan of what to do.

- `server/`: Node 24, no framework, SQLite (`node:sqlite`), no runtime dependencies. It serves the API at `/api` and the client at `/`.
- **No live AI.** Every reading is put together from text written once, ahead of time (`server/texts/`, written by `server/scripts/pregen.js`). The app and the server make no call to Anthropic, and production needs no API key.
- `client/`: plain HTML, CSS and JS, no build step.
- `docs/CONTRACTS.md`: the API. `docs/DESIGN-NOTES.md`: the look and where it came from.

## Run

```bash
npm install
npm run demo                         # http://localhost:8880/?demo=1
```

- `npm start` runs without demo mode: one daily reading.
- `npm test` runs the server tests.
- Behind a proxy, set `TRUST_PROXY=1` so the limit on new accounts per address sees the real address. The server takes the last address in `X-Forwarded-For`, so it expects exactly one proxy in front of it (for example Fly, Render or nginx), and that proxy must add to the header, not pass it through untouched.
- Until `server/texts/` exists, readings are built from the card meanings. To write the texts once, see `server/README.md` (the only step that needs an Anthropic key, in `server/.env`).
- On a deployed server, set `NODE_ENV=production`; demo mode then refuses to start. Set `CORS_ORIGIN=capacitor://localhost` if only the iOS app calls the API (the default `*` is safe, because the API uses bearer tokens and no cookies, but it is wider than needed).
- Login tokens are stored as a SHA-256 hash. An older database is converted the first time the new server opens it.

## How a reading works

1. The person writes a question (or not), or picks parts of life to plan, and draws.
2. Each card gets the text written for that card, upright or reversed, in its position (the heart of it, what's in the way, what helps…), for the part of life (a topic, a planner area, or general) and the tone they chose.
3. The rest comes from the leading card: the title, the reading in one line, a plan, "if this happens" lines, what to avoid, and one step for today.
4. In Ask, the question is the header and the cards are read below it. The texts cannot answer the exact words, so the app does not pretend to.
5. A question about self-harm, abuse or danger is not read: the app points to emergency services, a crisis line and a person they trust (`server/src/safety.js`).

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

