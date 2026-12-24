"""Look at drawings before anything is built, and at a whole set without its names.

    python3 scripts/icon_proof.py anchor kettle --out proof.png
    python3 scripts/icon_proof.py --trial draft.py --out proof.png [names]
    python3 scripts/icon_proof.py --crowded
    python3 scripts/icon_proof.py --trial draft.py NAME --over kept.png --out over.png [--part 3.5,5,12.5,12]
    python3 scripts/icon_proof.py --render overview-light.png --blind DIR [names]

The first form draws masters from their geometry, outline and solid side by side
and the outline at 16 and at 12 px. `--trial` takes a file with a `draw(add)` of its own, so a new
drawing can be judged before it enters a shard, beside the masters that are named. Both print what the
gates would say, whites too small to survive (`holes`), and how far each drawing
sits from its optical middle. `--crowded` goes through the whole set and names the
outlines with more small whites than 12 px can show. `--over` is for a drawing that has to keep the look of a
picture (dark on white, outside the checkout): the two at one height over each other, grey where they agree,
red where only the picture has ink, blue where only the drawing has. `--part` looks at one piece of it from
near, brought to its own height: figures in a ring say nothing in the sum of the ring. The last form cuts a native overview into numbered
sheets and keeps the key in DIR/key.json, for a reader who has not seen the names.

Needs numpy, OpenCV and shapely, like the other offline audits. The ink comes from
`icon_draw.py`, which follows the renderer and can be held against a native picture.
"""
import argparse
import ast
import importlib.util
import inspect
import json
import math
from pathlib import Path
import random
import sys
import textwrap

import cv2 as cv
import numpy as np
from shapely import Polygon

sys.path.insert(0, str(Path(__file__).resolve().parent))
import gen_invar_icons as gen
import icon_place
import icon_quality as quality
from icon_draw import drawn as ink
from icon_sheet import cells

HOLE = 1.2       # the least disc an enclosed white must take, in units of 16
PIXEL = 16/12    # one pixel at 12 px: two or more whites under it and the drawing is a grey patch
WHEELS = "bike", # rings with a fork that ends on the hub, so the white goes round it
MASS = .3, .9    # solid share between line and silhouette: half of each reads as neither
ZOOM, SUPER = 6, 4
PEN = quality.PEN


def holes(area, least=HOLE):
    """Enclosed whites that cannot take a disc of `least`: grey smudges at 16 px."""
    found = []
    for piece in getattr(area, "geoms", [area]):
        for ring in getattr(piece, "interiors", ()):
            white = Polygon(ring)
            if white.area > .05 and white.buffer(-least/2).is_empty:
                found.append((white.centroid.x, white.centroid.y))
    return found


def crowded(area):
    """The small whites of an outline that has more than one. A single one, the slot
    of a card or the eye of a hook, costs a detail. Two cost the drawing."""
    small = holes(area, PIXEL+.01)
    return small if len(small) > 1 else []


def mass(area):
    """How much of the ink is solid, which is what stays when no line of the pen fits."""
    return area.buffer(-.95).buffer(.95).area/area.area


def picture(area, size):
    """Coverage of the 16-unit square at `size` pixels, dark on white."""
    side = size*SUPER
    image = np.full((side, side), 255, np.uint8)
    for piece in sorted(getattr(area, "geoms", [area]), key=lambda p: -p.envelope.area):
        if piece.is_empty or not isinstance(piece, Polygon):
            continue
        for ring, tone in [(piece.exterior, 20)]+[(r, 255) for r in piece.interiors]:
            cv.fillPoly(image, [np.rint(np.asarray(ring.coords)*side/16*16).astype(np.int32)], tone, cv.LINE_AA, 4)
    return cv.resize(image, (size, size), interpolation=cv.INTER_AREA)


def judge(name, drawing):
    """What the gates and the eye would say of one drawing."""
    out = list(quality.faults(name, drawing))
    count = 1+max(part for _, part, *_ in drawing["parts"]+list(drawing["solid"]))
    if len(drawing["pivots"]) not in (0, count):
        out.append(f"pivots: {len(drawing['pivots'])} for {count} parts, give one for each, or a single one that holds them all")
    area = ink(drawing)
    out += [f"holes: a white under {HOLE:g} wide at {x:.1f},{y:.1f}" for x, y in holes(area)]
    if small := crowded(area):
        out.append(f"crowded: {len(small)} whites under one pixel at 12 px: draw fewer parts, each larger")
    if MASS[0] < mass(area) < MASS[1]:
        out.append(f"mass: {mass(area):.0%} of the outline is solid, neither a line drawing nor a silhouette")
    seat = icon_place.offset(drawing)
    if seat and any(seat[1]):
        out.append(f"seat: {seat[0][0]:+.2f},{seat[0][1]:+.2f} from the middle, move {seat[1][0]:+g},{seat[1][1]:+g}")
    return out


def trial(path):
    """The drawings of a draft file with a draw(add) of its own."""
    folder = Path(__file__).resolve().parent/"icon_shards"
    spec = importlib.util.spec_from_file_location("icon_shards._trial", path, submodule_search_locations=None)
    module = importlib.util.module_from_spec(spec)
    module.__package__ = "icon_shards"
    sys.path.insert(0, str(folder.parent))
    spec.loader.exec_module(module)
    art = {}

    def add(name, *parts, **more):
        art[name] = gen.drawing(name, *parts, **more)
    # Statement by statement, so one drawing that cannot be built hides no other.
    body, scope = ast.parse(textwrap.dedent(inspect.getsource(module.draw))).body[0].body, {**vars(module), "add": add}
    for step in body:
        try:
            exec(compile(ast.Module([step], []), str(path), "exec"), scope)
        except (AssertionError, ValueError, NameError, IndexError, ZeroDivisionError) as error:
            print(f"line {module.draw.__code__.co_firstlineno-1+step.lineno}: {error}")
    return art


def sheet(art, columns=8):
    side, cell, high = 16*ZOOM, 16*ZOOM*2+48, 16*ZOOM+34
    page = np.full((high*math.ceil(len(art)/columns), cell*columns), 255, np.uint8)
    for i, (name, drawing) in enumerate(art.items()):
        x, y = i % columns*cell, i//columns*high
        for j in (0, 1):
            area = ink(drawing, solid=bool(j))
            page[y+6:y+6+side, x+6+j*(side+6):x+6+j*(side+6)+side] = picture(area, side)
            if not j:
                page[y+6:y+22, x+cell-22:x+cell-6] = picture(area, 16)
                page[y+30:y+42, x+cell-20:x+cell-8] = picture(area, 12)
        cv.putText(page, name, (x+8, y+high-10), cv.FONT_HERSHEY_SIMPLEX, .4, 90, 1, cv.LINE_AA)
    return page


def overlaid(area, kept, part=None, size=1600):
    """A picture and a drawing at one height over each other, and how much of the ink of both they share."""
    def inked(image):
        """The dark of an image, cut to its ink."""
        dark = np.uint8(image < 128)
        if not dark.any():
            raise SystemExit("no ink to compare")
        x, y, w, h = cv.boundingRect(dark)
        return dark[y:y+h, x:x+w]*255

    def cropped(dark, box):
        high = len(dark)
        x0, y0, x1, y1 = (round(v*high) for v in box)
        piece = dark[max(y0, 0):y1, max(x0, 0):x1].copy()
        _, marks = cv.connectedComponents(np.uint8(piece > 127))
        cutoff = np.unique(np.concatenate((marks[0], marks[-1], marks[:, 0], marks[:, -1])))
        piece[np.isin(marks, cutoff[cutoff > 0])] = 0  # what runs on past the piece is not of it
        return inked(255-piece)
    drawn = picture(area, size)
    x, y, _, h = cv.boundingRect(np.uint8(drawn < 128))
    new, old = inked(drawn), inked(kept)
    if part:  # said in units of the drawing, and taken at the same place of both
        box = [(v*size/16-start)/h for v, start in zip(part, (x, y, x, y))]
        new, old = cropped(new, box), cropped(old, box)
    high = 700
    new, old = (cv.resize(im, (max(1, round(im.shape[1]*high/len(im))), high), interpolation=cv.INTER_AREA) > 127 for im in (new, old))
    wide = max(new.shape[1], old.shape[1])
    new, old = (np.pad(im, ((0, 0), ((wide-im.shape[1])//2, (wide-im.shape[1]+1)//2))) for im in (new, old))
    page = np.full((high, wide, 3), 255, np.uint8)
    page[new & old], page[old & ~new], page[new & ~old] = (70, 70, 70), (40, 40, 230), (230, 140, 40)
    both = [cv.cvtColor(np.uint8(~im)*255, cv.COLOR_GRAY2BGR) for im in (old, new)]
    gap = np.full((high, 40, 3), 255, np.uint8)
    return np.pad(np.hstack([both[0], gap, both[1], gap, page]), ((20, 20), (20, 20), (0, 0)), constant_values=255), (new & old).sum()/(new | old).sum()


def blind(render, folder, names, columns=10, rows=6, seed=1):
    """Numbered sheets of a native overview, shuffled, with the names kept apart."""
    order = list(gen.masters())
    icons = dict(zip(order, cells(render)))
    side = len(icons[order[0]])
    names = list(names or order)
    random.Random(seed).shuffle(names)
    folder.mkdir(parents=True, exist_ok=True)
    (folder/"key.json").write_text(json.dumps(names))
    near, far = side*5//24, side*19//24
    for s in range(0, len(names), columns*rows):
        page = np.full((rows*170, columns*180, 3), 255, np.uint8)
        for j, name in enumerate(names[s:s+columns*rows]):
            tile = cv.cvtColor(icons[name][near:far, near:far], cv.COLOR_GRAY2BGR)
            x, y = j % columns*180, j//columns*170
            page[y+24:y+156, x+4:x+136] = cv.resize(tile, (132, 132), interpolation=cv.INTER_AREA)
            page[y+76:y+104, x+144:x+172] = cv.resize(tile, (28, 28), interpolation=cv.INTER_AREA)
            cv.putText(page, str(s+j+1), (x+6, y+18), cv.FONT_HERSHEY_SIMPLEX, .55, (40, 40, 200), 1, cv.LINE_AA)
        cv.imwrite(str(folder/f"sheet-{s//(columns*rows)+1}.png"), page)
    print(f"{len(names)} icons, key in {folder/'key.json'}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("names", nargs="*")
    parser.add_argument("--trial", type=Path, help="a file with a draw(add) of its own")
    parser.add_argument("--out", type=Path, help="where the proof sheet goes, outside the checkout")
    parser.add_argument("--over", type=Path, help="a picture whose look one drawing has to keep")
    parser.add_argument("--part", help="with --over, the piece to compare: left,top,right,bottom in units of 16")
    parser.add_argument("--render", type=Path, help="a native overview picture")
    parser.add_argument("--blind", type=Path, help="folder for numbered sheets cut from --render")
    parser.add_argument("--crowded", action="store_true", help="name the outlines of the set that close up at 12 px")
    args = parser.parse_args()
    if args.crowded:
        close = {name: len(found) for name, drawing in gen.masters().items()
                 if name not in WHEELS and (found := crowded(ink(drawing)))}
        print("\n".join(f"{name}: {n} whites under one pixel at 12 px" for name, n in close.items()) or "no outline is crowded at 12 px")
        raise SystemExit(bool(close))
    if args.blind:
        if not args.render:
            parser.error("--blind needs --render")
        blind(args.render, args.blind, args.names)
        raise SystemExit
    masters = gen.masters() if args.names or not args.trial else {}
    drafts = trial(args.trial) if args.trial else {}
    if args.over:  # a name may be a draft's
        masters, args.names = masters | drafts, args.names or list(drafts)
        drafts = {}
    chosen = {n: masters[n] for n in (args.names or masters)} | drafts
    for name, drawing in chosen.items():
        for line in judge(name, drawing):
            print(f"{name}: {line}")
    if args.over:
        kept = cv.imread(str(args.over), cv.IMREAD_GRAYSCALE)
        if kept is None or len(chosen) != 1 or not args.out:
            parser.error("--over takes a picture, one name and --out")
        page, share = overlaid(ink(next(iter(chosen.values()))), kept, args.part and [float(v) for v in args.part.split(",")])
        cv.imwrite(str(args.out), page)
        print(f"{share:.0%} of the ink of both is the same, {args.out}")
        raise SystemExit
    if args.out:
        cv.imwrite(str(args.out), sheet(chosen))
        print(f"{len(chosen)} drawings in {args.out}")
