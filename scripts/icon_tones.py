"""Which lines of an outline run round its body and which round a hole in it.

A toned icon is its outline over its own body in a paler ink. What is body is not said again by hand: the solid drawing
says it. Every white that the outline closes in is body where the solid has ink and a hole where it has none, and a line
goes by the whites that no line further in has. A line that is open counts where ink closes it, or where the solid
spans its ends. Where neither says it a drawing gives its `body` itself, or none (`gen_invar_icons.drawing`).

It takes shapely to see the whites, and the set is generated without it. So what is found is kept in scripts/icon_tones.txt,
with a mark of the drawings it was found in. Run after any drawing has changed (`gen_invar_icons.py` does):

    python3 scripts/icon_tones.py
"""
from hashlib import sha1
from multiprocessing import Pool
from pathlib import Path

from icon_draw import PEN, RATIO, arcs, curve, drawn, rounded, wall

PLAIN, BODY, HOLE = range(3)
KEPT = Path(__file__).with_suffix(".txt")
INKED = .62     # so much of the way round a line has to be ink, or its white is open
SPECK = .15     # a white smaller than this has no tone to show
"""Lines that cut a drawing or stand apart from it: a strike, a badge's room."""
CUTS = "XZJ"


def loop(op, side, pts):
    """The middle of a line's ink as a closed way round, or nothing where it encloses nothing."""
    from shapely import Polygon
    half = PEN/2
    if op in "CH":
        line = wall(op, side, pts, PEN)
    elif op in "BV":
        line = wall(op, side, pts, PEN)
    elif op == "M":
        line = arcs(op, pts, half, True)
    elif op == "A":
        line = rounded(pts, False, max(half, RATIO*side), half, getattr(side, "crown", 1.))
    elif op in "EY":
        line = arcs(op, pts, half, False)
    elif op in "UTQF":
        line = curve(pts)
    elif op in "LSG" and len(pts) > 2:
        line = list(pts)
    else:
        return None
    return Polygon(line) if len(line) > 2 else None


def tones(drawing):
    """`PLAIN`, `BODY` or `HOLE` for every line of the outline. All plain, where the lines cannot say what the solid does."""
    from shapely import LineString, Polygon
    parts = drawing["parts"]
    answer = [PLAIN]*len(parts)
    if drawing.get("body") == []:
        return [HOLE, *answer[1:]]      # a hole in nothing: the lines have it that there is no body
    if drawing.get("dark") or drawing.get("body"):
        return answer
    bare = dict(drawing, parts=[r for r in parts if r[0] not in CUTS], solid=[r for r in drawing["solid"] if r[0] not in CUTS])
    ink, full = drawn(bare), drawn(bare, solid=True)
    near = ink.buffer(.06)
    whites = [Polygon(ring) for piece in getattr(ink, "geoms", [ink]) for ring in getattr(piece, "interiors", ())]
    whites = [(w, full.intersection(w).area/w.area) for w in whites if w.area > SPECK]
    loops = []
    for i, (op, part, side, pts) in enumerate(parts):
        if part in (drawing.get("hidden") or ()):
            continue
        area = loop(op, side, pts)
        if area is None:
            continue
        ends = LineString([area.exterior.coords[-2], area.exterior.coords[0]])
        round_ = area.exterior.length
        area = area.buffer(0)
        if area.area < SPECK:
            continue
        shut = (round_-ends.length+ends.intersection(near).length)/round_
        loops.append((area.area, i, op, area, shut))
    loops.sort(key=lambda row: row[0])
    taken = []
    for _, i, op, area, shut in loops:
        own = [(w, s) for w, s in whites if not any(w is t for t in taken) and w.intersection(area).area > .5*w.area]
        taken += [w for w, _ in own]
        if op == "F":
            inside = area.difference(ink)
            if inside.area > SPECK and full.intersection(inside).area > .5*inside.area:
                answer[i] = BODY
            continue
        if shut < INKED or not own:
            continue
        solid = sum(w.area*s for w, s in own)/sum(w.area for w, _ in own)
        answer[i] = BODY if solid >= .5 else HOLE
    bodies = [row for row in loops if answer[row[1]] == BODY]
    for _, i, _, area, _ in loops:
        if answer[i] == HOLE and not any(area.representative_point().within(b[3]) for b in bodies):
            answer[i] = PLAIN
    def painted(white):
        """How much of a white gets the paler ink: a body adds one turn, a hole takes one."""
        turns = [(white, 0)]
        for row in loops:
            if answer[row[1]]:
                by = 1 if answer[row[1]] == BODY else -1
                turns = [(piece, n+m) for area, n in turns
                         for piece, m in ((area.intersection(row[3]), by), (area.difference(row[3]), 0)) if piece.area > .01]
        return sum(area.area for area, n in turns if n)/white.area
    if any(painted(white) < .9 if solid >= .5 else painted(white) > .1 for white, solid in whites if not .3 <= solid < .5):
        return [PLAIN]*len(parts)
    return answer


def mark(drawings):
    """What the drawings are, as they are written down: another machine's last digit is no other drawing."""
    grid = lambda v: round(v*384)
    rows = [(name, bool(g["dark"]), g["body"] is None, list(g["hidden"]),
             [[(kind, part, grid(side), [(grid(x), grid(y)) for x, y in pts]) for kind, part, side, pts in g[look] or ()]
              for look in ("parts", "solid", "body")]) for name, g in drawings.items()]
    return sha1(repr(rows).encode()).hexdigest()


def kept(drawings):
    """The tones of every drawing, by its name, or nothing where they were found in other drawings."""
    said = dict(line.split() for line in KEPT.read_text().splitlines()) if KEPT.exists() else {}
    if said.pop("of", None) != mark(drawings):
        return None
    return {name: [int(tone) for tone in said.get(name, "")] or [PLAIN]*len(g["parts"]) for name, g in drawings.items()}


def keep(drawings):
    """Finds them anew."""
    with Pool() as pool:
        found = zip(drawings, pool.map(tones, drawings.values(), 32))
    KEPT.write_text("\n".join([f"of {mark(drawings)}", *(f"{name} {''.join(map(str, row))}" for name, row in found if any(row))])+"\n")


if __name__ == "__main__":
    from gen_invar_icons import masters
    keep(masters())
