# Tarot server

The backend of the daily tarot app (Nine of Cups, Bad Star, lull). It implements `../docs/CONTRACTS.md`.

- Node 24+. One dependency, the Claude SDK (`@anthropic-ai/sdk`).
- Data lives in SQLite (Node's built-in `node:sqlite`), in one file.
- Each reading is one streamed Claude call:
  - model `claude-opus-5-5`, effort `low`;
  - `fallbacks: "default"`: if Claude declines, the API retries on another model by itself.
  - If everything fails, the reading is built from the card meanings, so the user always gets one.

## Run

```bash
npm install
npm test
```

```bash
ANTHROPIC_API_KEY=... PORT=8880 npm start
```

You can also put the settings in `tarot/server/.env` (git-ignored):

| name | default | what |
|---|---|---|
| `ANTHROPIC_API_KEY` | none | needed for real readings; without it every reading is the card-meaning fallback |
| `PORT` | `8880` | |
| `TAROT_DB` | `data/tarot.db` | the SQLite file (git-ignored) |
| `DEMO` | off | `1` lets `X-Demo: 1` skip the daily limit ("read again" in the prototype) |
| `CORS_ORIGIN` | `*` | set it to the app's origin once there is one |

## Cost

Each reading is one Claude call. The prompt is about 700 tokens and the answer about 300, plus a little thinking at effort `low`. At $4 / $20 per million tokens that comes to about 1 to 2 US cents per reading.

## Files

- `src/deck.js`: the 78 cards, their meanings, the draw.
- `src/brands.js`: what differs per brand (spread, fields, voice, lull names, ranks).
- `src/days.js`: the day starts at 04:00 local time.
- `src/reading.js`: the prompt, the `LABEL: text` stream parser, the after-check, the fallback.
- `src/titles.js`: the 12 Bad Star titles.
- `src/app.js`: the API logic without HTTP. `src/server.js`: HTTP and SSE. `src/main.js`: start.
- `test/`: `node --test`. A fake Claude is used, so tests never make a paid call.
