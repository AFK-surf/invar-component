#!/usr/bin/env python3
"""Does every drawing hold together at the thinnest and the boldest pen? An aid, not a gate.

    icon_pieces.py DIR [--narrow .75]

DIR holds the three overview sheets of the shot suite (`overview-hairline.png`, `overview-light.png`,
`overview-heavy.png`). At the usual pen a drawing has so many pieces of ink and so many enclosed
whites. The other two pens may change how wide they are, never how many there are:

    pieces  a mass parted from its rim (it does not reach far enough under it), or two marks grown together
    holes   a white that closed up, or one that broke through
    narrow  an enclosed white at the boldest pen whose widest place is under `--narrow` of the usual pen

Exit status 1 if any piece or hole is gained or lost. A narrow white is a question for the eye.
"""
import argparse
from pathlib import Path
import sys

import cv2 as cv
import numpy as np

import gen_invar_icons as icons
from icon_sheet import cells

UNIT = 6                            # pixels to a unit of 16 on it
SPECK = 12                          # pixels: less is the grain of an edge
INK = 150


def parts(cell):
    """(pieces of ink, enclosed whites, the widest place of the narrowest of those) of one icon."""
    ink = (cell < INK).astype(np.uint8)
    count, _, stats, _ = cv.connectedComponentsWithStats(ink, connectivity=8)
    pieces = sum(stats[i, 4] > SPECK for i in range(1, count))
    count, labels, stats, _ = cv.connectedComponentsWithStats(1-ink, connectivity=4)
    whites = [i for i in range(1, count) if stats[i, 4] > SPECK and i != labels[0, 0]]
    depth = cv.distanceTransform(1-ink, cv.DIST_L2, 5) if whites else None
    return pieces, len(whites), min((2*depth[labels == i].max()/UNIT for i in whites), default=99.)


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("dir", type=Path)
    parser.add_argument("--narrow", type=float, default=.75, help="of the usual pen")
    args = parser.parse_args()
    names, sheets = list(icons.masters()), {}
    for pen in ("light", "hairline", "heavy"):
        sheets[pen] = [parts(cell) for cell in cells(args.dir/f"overview-{pen}.png")[:len(names)]]
    usual = sheets["light"]
    changed = False
    for pen in ("hairline", "heavy"):
        found = sheets[pen]
        for k, what in enumerate(("pieces", "holes")):
            odd = [f"{name} {a[k]}->{b[k]}" for name, a, b in zip(names, usual, found) if a[k] != b[k]]
            changed = changed or bool(odd)
            print(f"{pen}: {what}: {', '.join(odd) or 'as at the usual pen'}")
        if pen == "heavy":
            tight = sorted((b[2], name) for name, b in zip(names, found) if b[2] < args.narrow*1.5)
            print(f"heavy: narrow: {len(tight)}: "+", ".join(f"{name} {w:.2f}" for w, name in tight))
    return int(changed)


if __name__ == "__main__":
    sys.exit(main())
