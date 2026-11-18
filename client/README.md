# Nine of Cups: the client

The tarot app for the Nine of Cups brand. It is plain HTML, CSS and JS with no build step, and it talks to `../server` through the API in `../docs/CONTRACTS.md` (v2).

## Run

Start the server (`../server/README.md`). It serves this folder at `http://localhost:8880/`, with the API at `/api` on the same address.

- Served from any other address (a real domain, the Mac's `.local` name), it calls `/api` on that same address.
- Opened from a file, or from another local dev server (`localhost` on a port other than 8880), it calls `http://localhost:8880/api`.
- In development you can point it at another server with `?api=http://localhost:9000`. Only local addresses are accepted, because the user's token is sent to that host.
- Add `?demo=1` to skip the daily limit. The server must run with `DEMO=1`.

## Screens

- **Onboarding** (first visit, 8 steps):
  1. what the app is;
  2. the three ways to read;
  3. "one card at a time", plus the note that this is for reflection;
  4. name;
  5. birth date (optional; only the date);
  6. your cards: sign, birth/soul, year;
  7. the parts of life to look at;
  8. tone and reversed cards.
- **Today**: greeting, your year card, streak, then three ways to read:
  - **Ask the cards**: a question, with 1, 3 or 5 cards.
  - **Just draw**: no question, 1 or 3 cards.
  - **Plan ahead**: 1 to 4 life areas and a period (today to 12 months).
  
  Plans that are still running are listed under the three.
- **Draw**:
  - up to 5 cards: a fan of face-down cards, picked one by one into labelled places;
  - the planner (up to 21 cards): cut one of three piles, then the cards are dealt.
- **Reading**: the title and the question as the cards read it, then one card at a time, large: each lies face down until it scrolls into view, then rises, turns over, and its text comes up under it. On a reading just drawn, a card stays soft until its own text starts. After the cards comes the summary: in short, together, what to do, and one step with "I'll do it". Planner readings keep a small row of all their cards at the top, show the theme and area cards large with a recommendation per area, and the day, week or month timeline compact. It streams from `/readings/{id}/stream` and renders from `done.reading` at the end.
- **Deck**: rank, cards seen per suit, streak, wishes, all 78 cards.
- **You**: your personal cards and settings (birth date, areas, tone, reversed cards).

## Look

- Grain + glass:
  - the background is a slow Paper Shaders mesh gradient, low and dark (plum with a wine light);
  - a light SVG grain sits on top;
  - every surface is frosted glass.
- Type is serif only: Cormorant Garamond for display, Newsreader for text.
- Motion:
  - views rise and unblur;
  - cards fan out, flip and are dealt;
  - the gradient drifts.
- Effects (`fx.js`, see `../research/visual-effects/REPORT.md`; try them one by one in `lab.html`):
  - the card back is a ring of smoke, drawn once at start and then kept as a picture;
  - pink rays behind the table while the cards turn over;
  - on a reading just drawn, the first card glows at its edge until the text starts, and a painted face sits under fluted glass that clears as the title, the gist and the card's text come in;
  - a new rank gets the whole screen for a moment (tap to go on).
  - Each effect is one WebGL canvas, and phones allow few, so only the background stays; every moment closes when it ends.
- With reduced motion, only the still card back stays: no moving background (a still CSS gradient shows instead), no moments, and all animations are cut to an instant. Without WebGL the CSS look stays.
- `vendor/paper-shaders.js` is Paper Shaders 0.0.82 with only the shaders we use (Apache-2.0, `vendor/LICENSE-PaperShaders.txt`, `vendor/NOTICE-PaperShaders.txt`). Rebuild it from `@paper-design/shaders` with esbuild (`--format=iife --global-name=PaperShaders`) if a shader is added.
- `vendor/reactdrops.js` is no longer loaded by the app; `lab.html` still uses it to compare the old background and the glass orb. Licence: ReactDrops Component License, see `vendor/LICENSE-ReactDrops.txt`.

Card art is drawn in `app.js` from the card id. The server's `image` path is not used yet.
