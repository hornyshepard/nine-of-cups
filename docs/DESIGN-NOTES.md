# Nine of Cups: premium round (15 Nov 2026)

What the references teach, and where each lesson goes in the app.

## The 11 references

| # | Reference | What makes it expensive | Where it goes |
|---|---|---|---|
| 1 | Breathing app, blurred portrait (are.na 31420729) | One sentence per screen, tiny thin type, huge empty space, monochrome | Onboarding and the draw screen: one idea per screen |
| 2 | Leather wallet with tabs (42024926) | A real object as the hero: stitching, metal, coloured tabs peeking out, "swipe to unlock" | Today: the deck as an object in the middle, the three ways to read peeking out like tabs |
| 3 | "Happy Tuesday" sentence (31612804) | The screen is a sentence; facts are bright chips with tiny icons inside the text, the glue words are dim | Today: the greeting is a sentence with your year card, your streak and your plans inside it |
| 4 | "Inspired people" orbit (23177034) | A centre object with rings of small items around it; one big title, one wide button | Celebrations (new rank) and the Deck screen |
| 5 | Weather widget on grass (32274868) | Smoked glass that takes the colour behind it, nested glass tiles, a huge thin number | All panels: smoked glass with hairlines, tiles inside panels, big thin numbers |
| 6 | AI OS: coverflow and orb cluster (45695496) | Centre card forward, side cards turned in 3D; a dial with ticks; glossy orbs per item | Reading: the cards as a coverflow; the period as a tick dial |
| 7 | Smart home, fire scale (46847286) | Objects that glow, a vertical scale where the centre value is big and the rest fade | Cards glow in their suit colour; the period picker fades its neighbours |
| 8 | Icon row + vertical list menu (48195900, animated) | Two axes: pick across, then the list below slides; the chosen item is white | The three ways to read: a row of three, the details slide in below |
| 9 | Health bento tiles (43198673) | Every tile has its own grainy glow gradient; thin rulers and tick marks; dotted numbers | Deck: a bento of suits, each in its own colour, with tick rulers |
| 10 | Black onboarding in a ring (31140917, animated) | One ring stays while the steps change inside it; options blur in and out; the chosen pill turns white with a tick | Onboarding |
| 11 | Nube, fog and frosted cards (41387843) | Objects melt into fog at their edges (progressive blur), pill navigation, restraint | Edges of scrolling content fade into the background; the tab bar |

## From the repos
- **canvas-ui** (MIT + Commons Clause, keep the David Haz notice in any ported file): the motion values are what we take now:
  - easing `cubic-bezier(0.23, 1, 0.32, 1)`;
  - sheets use `cubic-bezier(0.32, 0.72, 0, 1)`;
  - stagger 60 ms;
  - page-in 240 ms with an 8 px rise;
  - panels open with `clip-path: inset(0 0 98% 0 round 1rem)` → `inset(0 round 1rem)`.

  Its WebGL Ripple and Liquid effects are for a later round. They need to share the one WebGL context we already use for the gradient, because phones limit how many can run.
- **originkit**: the repo holds no component code, only a plugin that downloads components with an account and a key. Nothing copied.

## The system
- **Ground:** near-black velvet plum (`#0C0610`), with the living gradient kept low and dark under it.
- **Panels:** smoked glass:
  - white at 6-9 % with a 28 px blur;
  - a 1 px hairline at 14 %;
  - an inner top highlight.
  
  Contrast comes from light, not from white boxes.
- **Light:** one colour only, the brand pink (`224, 90, 155`), on a plum ground. It sits behind cards, tiles and rulers. Dumitru, 15 Nov 2026: no other colours, so the earlier glow per suit (rose, amber, ice blue, sage, violet) is gone. The ground's indigo was turned to plum too.
- **Text:**
  - bright `#F7F1F5` for facts;
  - dim at 45 % for glue words and labels.
  
  Cormorant Garamond 400 for big thin display and numbers; Hanken Grotesk 300 for text.
- **Actions:** one white pill per screen, everything else quiet.
- **Motion:** the canvas-ui values above. Reduced motion turns all of it off.
- **Effects (18 Nov 2026, Dumitru: "toate"):** from Paper Shaders, in `client/fx.js`; the why is in `research/visual-effects/REPORT.md`.
  - the background moved from ReactDrops to a Paper mesh gradient, in the same colours (738 KB → 80 KB);
  - card back: a ring of smoke, like a cup seen from above, drawn once;
  - rays behind the cards as they turn; a glowing edge while the reading waits; fluted glass that clears on the first painted card; a whole-screen moment for a new rank.
  - Rule: the background plus at most two short-lived effects at once; each moment closes when it ends.
