# Tarot server

The backend of the daily tarot app (Nine of Cups, Bad Star, lull). It implements `../docs/CONTRACTS.md`.

- Node 24+. No runtime dependencies. Data lives in SQLite (Node's built-in `node:sqlite`), in one file.
- **The server calls no AI and needs no API key.** Each reading is put together from text written once, ahead of time (`texts/<tone>.json`), by card, orientation, position role, area of life and tone (`src/assemble.js`).
- A piece that is missing falls back to the card meanings, so the server works before the texts exist.

## Run

```bash
npm install
npm test
```

```bash
PORT=8880 npm start
```

You can also put the settings in `server/.env` (git-ignored):

| name | default | what |
|---|---|---|
| `PORT` | `8880` | |
| `TAROT_DB` | `data/tarot.db` | the SQLite file (git-ignored) |
| `DEMO` | off | `1` lets `X-Demo: 1` skip the daily limit ("read again" in the prototype) |
| `CORS_ORIGIN` | `*` | set it to the app's origin once there is one |
| `ANTHROPIC_API_KEY` | none | only for `scripts/pregen.js`; the server never reads it |

## Writing the texts (once)

`scripts/pregen.js` writes every piece with the Message Batches API (half price, results within 24 hours). The SDK is a dev dependency, for this script only.

```bash
npm run pregen -- estimate                 # free: counts tokens, prints the cost
npm run pregen -- sample --n 3             # a few live calls (cents), prints the text
npm run pregen -- submit --yes             # the batch: the one real spend
npm run pregen -- status
npm run pregen -- collect                  # checks every answer, writes texts/gentle.json and texts/direct.json
npm run pregen -- submit --missing --yes   # only what failed or was rejected
```

- One request per card × upright/reversed × tone × area: 78 × 2 × 2 × 9 = 2,808. Positions that share a role share a text.
- `collect` rejects a piece with a certain prediction, a banned word (energy, universe, death, a weekday, a month…), another card's name, or too many words. Rejected ones are listed in `texts/pregen-report.json`.

## Files

- `src/deck.js`: the 78 cards, their meanings, the draw.
- `src/spreads.js`: the spreads of each mode, their positions and roles.
- `src/assemble.js`: a reading from the written texts. `src/reading.js`: the spread of a reading, the text check, the card-meaning fallback.
- `src/safety.js`: a question about self-harm, abuse or danger gets help from a person instead of the cards.
- `src/brands.js`: what differs per brand (spread, fields, voice, lull names, ranks).
- `src/days.js`: the day starts at 04:00 local time.
- `src/titles.js`: the 12 Bad Star titles.
- `src/app.js`: the API logic without HTTP. `src/server.js`: HTTP and SSE. `src/main.js`: start.
- `test/`: `node --test`. Stand-in texts are built in `test/helpers.js`.
