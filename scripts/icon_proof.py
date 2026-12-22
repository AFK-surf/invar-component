"""Look at drawings before anything is built, and at a whole set without its names.

    python3 scripts/icon_proof.py anchor kettle --out proof.png
    python3 scripts/icon_proof.py --trial draft.py --out proof.png
    python3 scripts/icon_proof.py --crowded
    python3 scripts/icon_proof.py --render overview-light.png --blind DIR [names]

The first form draws masters from their geometry, outline and solid side by side
and once at 16 px. `--trial` takes a file with a `draw(add)` of its own, so a new
drawing can be judged beside others before it enters a shard. Both print what the
gates would say, whites too small to survive (`holes`), and how far each drawing
sits from its optical middle. `--crowded` goes through the whole set and names the
outlines with more small whites than 12 px can show. The last form cuts a native overview into numbered
sheets and keeps the key in DIR/key.json, for a reader who has not seen the names.

Needs numpy, OpenCV and shapely, like the other offline audits. The native render
stays the reference: this one leaves out optical growth, and it skips the kinds
only the oldest masters use.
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
from shapely import LineString, Point, Polygon
from shapely.ops import unary_union

sys.path.insert(0, str(Path(__file__).resolve().parent))
import gen_invar_icons as gen
import icon_place
import icon_quality as quality

KINDS = "PVBCKDALSGUTQE"
HOLE = 1.2       # the least disc an enclosed white must take, in units of 16
PIXEL = 16/12    # one pixel at 12 px: two or more whites under it and the drawing is a grey patch
WHEELS = "bike", # rings with a fork that ends on the hub, so the white goes round it
MASS = .3, .9    # solid share between line and silhouette: half of each reads as neither
ZOOM, SUPER = 6, 4
PEN = quality.PEN


def flat(points, n=24):
    return [quality.cubic(points[i:i+4], t/n) for i in range(0, len(points)-1, 3) for t in range(n)]+[points[-1]]


def ink(runs, solid=False):
    """The area a run of parts covers, or None when a kind is not known here."""
    plates, drawn = Polygon(), []

    def shell(area):
        drawn.append(area if solid else area.difference(area.buffer(-PEN, 32)))
    for op, _, _, pts in runs:
        if op not in KINDS:
            return None
        if op == "P":
            plates = plates.symmetric_difference(Polygon(flat(pts)).buffer(0))
        elif op == "V":
            shell(Polygon(flat(pts)).buffer(0))
        elif op == "B":
            shell(Polygon(pts))
        elif op == "C":
            shell(Point(pts[0]).buffer(pts[1][0], 32))
        elif op in "KD":
            drawn.append(Point(pts[0]).buffer(pts[1][0], 32))
        elif op == "E":
            (cx, cy), (r, _), (start, sweep) = pts[:3]  # the outside of the ring
            drawn.append(LineString([(cx+(r-PEN/2)*math.cos(start+sweep*a/64), cy+(r-PEN/2)*math.sin(start+sweep*a/64)) for a in range(65)]).buffer(PEN/2, 32))
        elif op == "A":
            line = LineString(pts)
            drawn.append(min((line.parallel_offset(PEN/2, side) for side in ("left", "right")), key=lambda x: x.length).buffer(PEN/2, 32))
        else:
            drawn.append(LineString(pts if op in "LSG" else flat(pts)).buffer(PEN/2, 32))
    return unary_union([plates, *drawn])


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
    out = []
    for rule in ("craft", "cut", "stature", "slab", "specks"):
        out += [f"{rule}: {e}" for e in getattr(quality, rule)(name, drawing)]
    for rule in ("air", "stand", "seam", "tips"):
        out += [f"{rule}: {e}" for e in getattr(quality, rule)(drawing)]
    area = ink(drawing["parts"])
    if area is not None:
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

    def add(name, family, *parts, pivots=(), solid=(), hidden=(), **_):
        art[name] = dict(family=family, parts=list(parts), solid=list(solid), pivots=list(pivots), hidden=hidden, dx=0, rotation=())
    # Statement by statement, so one drawing that cannot be built hides no other.
    body, scope = ast.parse(textwrap.dedent(inspect.getsource(module.draw))).body[0].body, {**vars(module), "add": add}
    for step in body:
        try:
            exec(compile(ast.Module([step], []), str(path), "exec"), scope)
        except (ValueError, NameError, IndexError, ZeroDivisionError) as error:
            print(f"line {module.draw.__code__.co_firstlineno-1+step.lineno}: {error}")
    return art


def sheet(art, columns=8):
    side, cell, high = 16*ZOOM, 16*ZOOM*2+48, 16*ZOOM+34
    page = np.full((high*math.ceil(len(art)/columns), cell*columns), 255, np.uint8)
    for i, (name, drawing) in enumerate(art.items()):
        x, y = i % columns*cell, i//columns*high
        for j, (runs, solid) in enumerate(((drawing["parts"], False), (drawing["solid"] or drawing["parts"], True))):
            area = ink(runs, solid)
            if area is not None:
                page[y+6:y+6+side, x+6+j*(side+6):x+6+j*(side+6)+side] = picture(area, side)
                if not j:
                    page[y+6:y+22, x+cell-22:x+cell-6] = picture(area, 16)
        cv.putText(page, name, (x+8, y+high-10), cv.FONT_HERSHEY_SIMPLEX, .4, 90, 1, cv.LINE_AA)
    return page


def blind(render, folder, names, columns=10, rows=6, seed=1):
    """Numbered sheets of a native overview, shuffled, with the names kept apart."""
    order = gen.MASTER_ORDER
    image = cv.imread(str(render))
    pitch = image.shape[1]*48//1000
    names = list(names or order)
    random.Random(seed).shuffle(names)
    folder.mkdir(parents=True, exist_ok=True)
    (folder/"key.json").write_text(json.dumps(names))
    margin, near = image.shape[1]*20//1000, pitch*5//24
    for s in range(0, len(names), columns*rows):
        page = np.full((rows*170, columns*180, 3), 255, np.uint8)
        for j, name in enumerate(names[s:s+columns*rows]):
            i = order.index(name)
            x0, y0 = margin+i % 20*pitch+near, margin+i//20*pitch+near
            tile = image[y0:y0+pitch*7//12, x0:x0+pitch*7//12]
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
    parser.add_argument("--render", type=Path, help="a native overview picture")
    parser.add_argument("--blind", type=Path, help="folder for numbered sheets cut from --render")
    parser.add_argument("--crowded", action="store_true", help="name the outlines of the set that close up at 12 px")
    args = parser.parse_args()
    if args.crowded:
        close = {name: len(found) for name, drawing in gen.masters().items()
                 if name not in WHEELS and (area := ink(drawing["parts"])) is not None and (found := crowded(area))}
        print("\n".join(f"{name}: {n} whites under one pixel at 12 px" for name, n in close.items()) or "no outline is crowded at 12 px")
        raise SystemExit(bool(close))
    if args.blind:
        if not args.render:
            parser.error("--blind needs --render")
        blind(args.render, args.blind, args.names)
        raise SystemExit
    masters = trial(args.trial) if args.trial else gen.masters()
    chosen = {n: masters[n] for n in (args.names or masters)}
    for name, drawing in chosen.items():
        for line in judge(name, drawing):
            print(f"{name}: {line}")
    if args.out:
        cv.imwrite(str(args.out), sheet(chosen))
        print(f"{len(chosen)} drawings in {args.out}")
