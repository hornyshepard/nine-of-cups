"""Make the web card faces (client/art/cards/<id>.webp) from the generated paintings.

The paintings live here, in art/ at the project root, not in client/: everything in client/
goes into the iOS app, and the PNGs are about 6 MB each. Only the WebP faces ship.

Run from anywhere: python3 art/build-cards.py
Needs Pillow with WebP. See docs/CARD-ART.md.

For each card it takes the chosen take below, or else majors/<id>.png or minors/<id>.png, crops the 2:3 painting
to the card's 5:8.4 from the middle (the top and bottom stay, the numeral and name sit there),
and saves a 600 x 1008 WebP.
"""
from pathlib import Path
from PIL import Image

ART = Path(__file__).resolve().parent
OUT = ART.parent / 'client' / 'art' / 'cards'

# The chosen take where it is not majors/<id>.png. Change a line here when a better take lands.
CHOSEN = {
    'major_02': 'samples/major_02-2',
    'major_06': 'samples/major_06-2',
    'major_13': 'samples/major_13',
    'major_17': 'samples/major_17-2',
    'cups_01': 'samples/cups_01-2',
    'cups_09': 'samples/cups_09',
    # Retakes of 24 Nov 2026: take 1 had painted bands (wands_08 also an extra figure).
    'cups_06': 'minors/cups_06-2',
    'wands_03': 'minors/wands_03-2',
    'wands_08': 'minors/wands_08-2',
    'wands_14': 'minors/wands_14-2',
    'pentacles_01': 'minors/pentacles_01-2',
    'pentacles_02': 'minors/pentacles_02-2',
    'pentacles_05': 'minors/pentacles_05-2',
    'pentacles_08': 'minors/pentacles_08-2',
}


def sources():
    found = {p.stem: p for d in ('majors', 'minors') for p in (ART / d).glob('*.png') if '-' not in p.stem}
    found.update({card: ART / f'{take}.png' for card, take in CHOSEN.items()})
    return dict(sorted(found.items()))


def build(card, src):
    im = Image.open(src).convert('RGB')
    w, h = im.size
    cw = round(h * 5 / 8.4)
    x = (w - cw) // 2
    im = im.crop((x, 0, x + cw, h)).resize((600, 1008), Image.LANCZOS)
    out = OUT / f'{card}.webp'
    im.save(out, 'WEBP', quality=80, method=6)
    return out.stat().st_size


if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    total = 0
    for card, src in sources().items():
        size = build(card, src)
        total += size
        print(f'{card:10} {src.relative_to(ART)}  {size // 1024} KB')
    print(f'{total // 1024} KB in {OUT.relative_to(ART.parent)}')
