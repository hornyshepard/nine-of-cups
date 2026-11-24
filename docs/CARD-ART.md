# Card art: the painted deck (16 Nov 2026)

The cards today are small line icons on white paper. They read as UI, not as something you would post. This round replaces the icon with a painting that fills the card.

The references are 8 paintings from the Figma file STUDY (page "Prosus"). This file says what they have in common, and how we turn that into prompts. The prompts are in `card-art-prompts.json`.

## What the references do

| What | In the references | Rule for our cards |
|---|---|---|
| Subject | One figure, or one head, in the centre. Nothing else competes. | One subject per card. At most one or two small props. |
| Faces | Idealised and calm: almond eyes, long straight nose, small closed mouth, smooth skin like porcelain or marble. Somewhere between a Renaissance portrait and an icon. Nobody smiles, nobody screams. | Every face is still and quiet. The feeling comes from the image, not the expression. |
| The idea | One impossible thing, shown as if it were normal: two heads joined in one, a head wrapped in paper, a dove flying out of a painted window, a hand over the eye with a red tear. | Each card is one visual metaphor for its meaning. Say it once, plainly. |
| Colour | Almost monochrome. One big field of colour (hot magenta, cobalt, umber) and one small accent in a different colour (a red ribbon, a red tear, a white dove, an egg). | One ground colour + one small accent. See the palette below. |
| Paint | Oil or tempera, smooth blended surfaces, matte, soft light from one side, gentle shadows. Fine canvas grain, a little age. | Painted, never photo, never 3D render, never glossy. |
| Space | Lots of empty ground around the subject. Flat, plain backgrounds. Sometimes a niche or an arched window as a frame inside the picture. | Leave the top 12 % and the bottom 16 % calm: the numeral and the name sit there. |
| Mood | Silent, slow, a little melancholic, dreamlike. | Same. |

Why this shares well: one subject and one strong colour still read at 60 px in a feed, and the impossible detail makes people look twice.

## Palette

The app has one light: brand pink `224, 90, 155` on a plum ground (see DESIGN-NOTES). The paintings stay inside that, plus two neutrals and two small accents.

- **Grounds** (one per card):
  - `magenta`: hot pink to rose, like the double-head reference. Brand colour.
  - `plum`: deep velvet plum, near-black, for night and inner cards.
  - `bone`: warm ivory and pale sandstone, for daylight and order.
- **Accents** (one per card, small): `crimson` (ribbon, thread, tear), `gold` (light, coins, crowns), `white` (a dove, a rose, an egg).

Cobalt, the second big colour in the references, is left out on purpose, to keep the one-colour rule. It is an easy addition if we want more variety between cards.

## The card layout with art

- The painting fills the whole card, edge to edge (ratio 5 : 8.4, we generate 2 : 3 and crop).
- The roman numeral at the top and the name at the bottom, in ivory Cormorant Garamond, on a soft dark fade.
- The thin inner border line stays.
- Reversed cards turn the painting, as the icon turns now.

## In the app (24 Nov 2026)

- All 78 cards have a painted face.
- The minors are made in 5 batches of at most 12 (`runs/batch1.svrun` … `batch5.svrun` in the Hypit project `productions/engine/nine-of-cups-minors/`; its `hy.sh` runs a build). All 5 batches landed on 24 Nov 2026; batch 5, made after the wording fix below, has no bands. The bands came from the layout's old "top eighth / bottom sixth" wording; it now asks only for generous empty space around the subject, the same flat tone from top to bottom.
- Retakes (`runs/retake1.svrun`, 24 Nov 2026): cups_06, wands_03, wands_08, wands_14, pentacles_01, 02, 05 and 08 had painted bands (wands_08 also an extra figure, so its prompt drops the style's "one idealized figure"). All 8 retakes came out clean and are in; they are the `-2` lines in `art/build-cards.py`. Kept as they are, though weaker: cups_05 and swords_06 (reads as a devotional Madonna and child).
- The faces are `client/art/cards/<id>.webp`, 600 × 1008, about 20 KB each. `python3 art/build-cards.py` makes them from the generated PNGs, which live in `art/` at the project root (not in `client/`, so they stay out of the iOS app). The chosen takes are listed at the top of the script.
- `face()` in `client/app.js` uses the painting when the id is in `PAINTED`; the `.tcard.art` rules in `client/styles.css` add the fade, the light inner border and the ivory numeral and name.
- Dumitru, 18 Nov 2026: take 1 of every major stays as it is. A take 2 is still prepared for 00, 01, 03, 04, 05, 07, 14, 15, 20 and 21 (`runs/take2.svrun` in the Hypit project), if we ever want it.

## The master prompt

Every card prompt is: `STYLE` + the card's scene + `ground` + `accent` + `LAYOUT`. The exact text is in `card-art-prompts.json`, so the deck stays consistent. Do not name a living artist in the prompts.

## Order of work

1. Six sample cards to judge the style: The Lovers, The High Priestess, The Star, Death, Ace of Cups, Nine of Cups.
2. When the style is approved: the 22 majors.
3. Then the 56 minors, by suit. Each suit keeps one ground and one motif so that the deck reads as four families:
   - cups: magenta, water and doves;
   - wands: bone, living branches;
   - swords: plum, air and feathers;
   - pentacles: bone, gold coins and gardens.
