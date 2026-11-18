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
- **Reading**: the title, the question as the cards read it, then every card on its own in its position. Planner readings add a recommendation per area and a day, week or month timeline. Then the cards together, and one step with "I'll do it". It streams from `/readings/{id}/stream` and renders from `done.reading` at the end.
- **Deck**: rank, cards seen per suit, streak, wishes, all 78 cards.
- **You**: your personal cards and settings (birth date, areas, tone, reversed cards).

## Look

- Grain + glass:
  - the background is ReactDrops' Fluid Glass Gradient, tuned soft (plum, pink and lilac on pearl);
  - a light SVG grain sits on top;
  - every surface is frosted glass.
- Type is serif only: Cormorant Garamond for display, Newsreader for text.
- Motion:
  - views rise and unblur;
  - cards fan out, flip and are dealt;
  - the gradient drifts.
- With reduced motion, the WebGL gradient is not mounted (a still CSS gradient shows instead) and all animations are cut to an instant.
- `vendor/` holds a prebuilt ReactDrops bundle (React + gsap + the components). Licence: ReactDrops Component License, see `vendor/LICENSE-ReactDrops.txt`.

Card art is drawn in `app.js` from the card id. The server's `image` path is not used yet.
