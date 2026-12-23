#!/usr/bin/env python3
"""Cuts the faces the playground's home page sets its looks in (packages/playground/assets/faces/*.woff2).

From the variable fonts of https://github.com/google/fonts (ofl/, SIL Open Font License 1.1, each licence beside its
face): the weight axis kept from 400 to 800, any optical size or width held at one place, and only the Latin the cards
set (Basic Latin, Latin-1, typographic punctuation, currency signs, arrows and the bullet). Each is asked for by the
page as a look that is set in it is likely next, never before the first frame.

    pip install fonttools brotli
    python3 scripts/subset_look_faces.py <dir of the .ttf files> packages/playground/assets/faces
"""

import sys
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

FACES = {
    "newsreader": {"opsz": 16},
    "geistmono": {},
    "jakarta": {},
    "spacegrotesk": {},
    "nunito": {},
    "bricolage": {"opsz": 24, "wdth": 100},
}
# A word space wider than the face's own, where that is too narrow to tell words apart at an interface's sizes
# (Plus Jakarta Sans: 0.17 em), in thousandths of an em.
SPACE = {"jakarta": 240}
KEPT = [*range(0x20, 0x7F), *range(0xA0, 0x100), 0x2010, 0x2011, 0x2012, 0x2013, 0x2014, 0x2018, 0x2019, 0x201C, 0x201D,
        0x2022, 0x2026, 0x20AC, 0x2190, 0x2191, 0x2192, 0x2193, 0x2212, 0x00D7]


def main():
    src, out = map(Path, sys.argv[1:3])
    out.mkdir(parents=True, exist_ok=True)
    for name, held in FACES.items():
        font = TTFont(src / f"{name}.ttf", recalcTimestamp=False)
        axis = next(a for a in font["fvar"].axes if a.axisTag == "wght")
        weights = (max(400, axis.minValue), min(800, axis.maxValue))
        opts = subset.Options()
        opts.hinting = False
        # (no `calt`: Plus Jakarta Sans turns a hyphen beside a figure into a minus, "30-day" set as "30 -day")
        opts.layout_features = ["kern", "mark", "ccmp", "locl", "liga", "tnum"]
        opts.notdef_outline = True
        cut = subset.Subsetter(opts)
        cut.populate(unicodes=KEPT)
        cut.subset(font)
        if name in SPACE:
            for code in (0x20, 0xA0):
                glyph = font.getBestCmap()[code]
                font["hmtx"][glyph] = (SPACE[name] * font["head"].unitsPerEm // 1000, 0)
        font = instancer.instantiateVariableFont(font, {**held, "wght": weights})
        font.flavor = "woff2"
        font.save(out / f"{name}.woff2")
        print(f"{name}.woff2: {(out / f'{name}.woff2').stat().st_size:,} B")


if __name__ == "__main__":
    main()
