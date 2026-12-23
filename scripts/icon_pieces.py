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

EDGE, CELL, ACROSS = 80, 192, 20    # the sheet: 20 icons a row, one every 192 pixels
UNIT = 6                            # pixels to a unit of 16 on it
SPECK = 12                          # pixels: less is the grain of an edge
INK = 150


def parts(sheet, index):
    """(pieces of ink, enclosed whites, the widest place of the narrowest of those) of one cell."""
    y, x = EDGE+index//ACROSS*CELL, EDGE+index%ACROSS*CELL
    ink = (sheet[y:y+CELL, x:x+CELL] < INK).astype(np.uint8)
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
    sheets = {}
    for pen in ("light", "hairline", "heavy"):
        sheets[pen] = cv.imread(str(args.dir/f"overview-{pen}.png"), 0)
        if sheets[pen] is None:
            parser.error(f"no overview-{pen}.png in {args.dir}")
    usual = [parts(sheets["light"], i) for i in range(len(icons.MASTER_ORDER))]
    changed = False
    for pen in ("hairline", "heavy"):
        found = [parts(sheets[pen], i) for i in range(len(usual))]
        for k, what in enumerate(("pieces", "holes")):
            odd = [f"{name} {a[k]}->{b[k]}" for name, a, b in zip(icons.MASTER_ORDER, usual, found) if a[k] != b[k]]
            changed = changed or bool(odd)
            print(f"{pen}: {what}: {', '.join(odd) or 'as at the usual pen'}")
        if pen == "heavy":
            tight = sorted((b[2], name) for name, b in zip(icons.MASTER_ORDER, found) if b[2] < args.narrow*1.5)
            print(f"heavy: narrow: {len(tight)}: "+", ".join(f"{name} {w:.2f}" for w, name in tight))
    return int(changed)


if __name__ == "__main__":
    sys.exit(main())
