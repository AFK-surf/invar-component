"""Which lines of an outline run round its body and which round a hole in it.

A toned icon is its outline over its own body in a paler ink. What is body is not said again by hand: the solid drawing
says it. Every white that the outline closes in is body where the solid has ink and a hole where it has none, and a line
goes by the whites that no line further in has. A line that is open counts where ink closes it, or where the solid
spans its ends.

Where the lines cannot say it the drawing lies on its own solid, as long as that fits it. One that does not, whose seams
leave white beside a line or whose edge looks out from under it, gets a bed: a white is all body or none of it is, what the
solid has where no line closes in is body as far as it goes, and the edge of either is under the lines. A drawing
that knows better gives its `body` itself, or none (`gen_invar_icons.drawing`).

It takes shapely to see the whites, and the set is generated without it. So what is found is kept in scripts/icon_tones.txt,
with a mark of the drawings it was found in: a digit for each line, or the points of the bed in 64ths of a unit. Run after any drawing has changed (`gen_invar_icons.py` does):

    python3 scripts/icon_tones.py
"""
from hashlib import sha1
from math import dist
from multiprocessing import Pool
from pathlib import Path

from icon_draw import PEN, RATIO, arcs, curve, drawn, rounded, wall

PLAIN, BODY, HOLE = range(3)
KEPT = Path(__file__).with_suffix(".txt")
INKED = .62     # so much of the way round a line has to be ink, or its white is open
SPECK = .15     # a white smaller than this has no tone to show
FILLED = .3     # so much of a white has to be ink in the solid, or it is a window in it
RIM = .3        # half of what is too slim to be seen as the white between a tone and a line
SLIM = .45      # and as a tone with air beside it
SLIP = 6        # what is no larger, and has air on two of its five sides, is the edge of a mass behind a line
SPOILT = .3     # what an own solid may show wrong, in square units
SLACK = .15     # half of what is too slim to be drawn in the edge of a bed
EDGE = PEN/2+.12    # a bed goes a little past the middle of its lines: where a corner is cut and not rounded its line lies farther out
HIDDEN = .14    # and that far to either side of there it is under the line, whatever pen and corner it has
SEEN = .06      # what an edge that is seen may be off, where MOST points are enough for it
MOST = 64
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


def nothing(lines):
    """A hole in no body: the lines have it that there is none."""
    return [HOLE, *lines[1:]]


def tones(drawing):
    """`PLAIN`, `BODY` or `HOLE` for every line of the outline. All plain, where the lines cannot say what the solid does."""
    from shapely import LineString, Polygon
    parts = drawing["parts"]
    answer = [PLAIN]*len(parts)
    if drawing.get("body") == []:
        return nothing(answer)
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


def pieces(area):
    return [p for p in getattr(area, "geoms", [area]) if p.geom_type == "Polygon" and p.area > 1e-6]


def spread(drawing, pen=PEN):
    """The whites that are body, what is body beside the lines that do not close, and how much of it the own solid shows wrong."""
    from shapely import Polygon
    from shapely.ops import unary_union
    ink, full = drawn(drawing, pen=pen), drawn(drawing, solid=True, pen=pen)
    whites = [Polygon(ring) for piece in pieces(ink) for ring in piece.interiors]
    within = unary_union(whites).buffer(.01)
    shut, spoilt = [], 0
    for white in whites:
        seen = white.difference(ink)
        inked = full.intersection(seen).area
        if full.intersection(white).area < FILLED*white.area:
            spoilt += inked
        else:
            shut.append(white)
            spoilt += seen.area-inked
    beside = full.difference(within).difference(ink)
    wide = beside.buffer(-SLIM).buffer(SLIM+.02)
    near = ink.buffer(.06)
    bare = lambda p: 1-p.exterior.intersection(near).length/p.exterior.length
    # (a slip that looks out from behind a line is no body of its own)
    open_ = unary_union([p for p in pieces(beside.intersection(wide)) if p.area > 4*SPECK and (p.area > SLIP or bare(p) < .4)])
    spoilt += beside.area-open_.area
    if not open_.is_empty:
        filled = open_.union(ink).buffer(RIM).buffer(-RIM).difference(ink).difference(within)
        hairs = unary_union([p for p in pieces(filled.difference(open_)) if p.distance(open_) < .05])
        spoilt += hairs.area
        open_ = open_.union(hairs)
    return ink, shut, open_, spoilt


def fits(drawing):
    """Whether a drawing can lie on its own solid, whatever pen its lines are drawn with."""
    return all(spread(drawing, pen)[-1] <= SPOILT for pen in (1, PEN, 2))


def tint(drawing):
    """The body of a drawing as an area, as far as the middle of its lines."""
    from shapely import Polygon
    from shapely.ops import unary_union
    said = tones(drawing)
    if drawing.get("body"):
        return drawn(dict(drawing, parts=drawing["body"], solid=()), solid=True)
    if any(said):
        area = Polygon()
        rows = [(loop(op, side, pts).buffer(0), tone) for (op, _, side, pts), tone in zip(drawing["parts"], said) if tone]
        body, holes = (unary_union([a for a, tone in rows if tone == which]) for which in (BODY, HOLE))
        return body.difference(holes)
    return drawn(drawing, solid=True) if drawing.get("body") is not None or fits(drawing) else filled(drawing)


def filled(drawing):
    """What a drawing goes round, by its lines first and by its solid where they do not close."""
    from shapely.ops import unary_union
    ink, shut, open_, _ = spread(drawing)
    return unary_union([*(white.buffer(EDGE) for white in shut), *(p.buffer(EDGE).intersection(ink.union(p)) for p in pieces(open_))])


def uncut(drawing):
    """It without what strikes it through or makes room in it: that cuts its bed as well."""
    return dict(drawing, parts=[r for r in drawing["parts"] if r[0] not in CUTS], solid=[r for r in drawing["solid"] if r[0] not in CUTS])


def bed(drawing, whole=None):
    """The body of a drawing that does not fit its own solid, as (part, points) of closed ways round, or nothing where it does.
    `whole`: what is seen in it struck through. The body is that one's, as far as both are drawn alike."""
    from shapely.ops import unary_union
    if drawing.get("dark") or drawing.get("body") is not None or fits(drawing):
        return None
    bare = uncut(drawing)
    ink = drawn(bare)
    alike = whole and ink.difference(drawn(whole).buffer(.1)).area < 1
    areas = pieces(tint(whole) if alike else filled(bare))
    # It goes with the part that is there in the solid.
    look = bare["solid"] or bare["parts"]
    masses = {part: drawn(dict(bare, parts=[r for r in look if r[1] == part], solid=()), solid=True) for part in sorted({r[1] for r in look})}
    owned = {}
    for area in areas:
        owned.setdefault(max(masses, key=lambda part: masses[part].intersection(area).area), []).append(area)
    return [(part, slit(area, ink)) for part, areas in owned.items() for area in pieces(plain(unary_union(areas), ink)) if area.area > SPECK]


def plain(area, ink):
    """An area without what is under the lines and never seen: slim ends, nicks, and holes that ink fills."""
    from shapely import Polygon
    from shapely.ops import unary_union
    shut = [Polygon(p.exterior, [r for r in p.interiors if Polygon(r).difference(ink).area > SPECK]) for p in pieces(area)]
    return unary_union(shut).buffer(-SLACK).buffer(2*SLACK).buffer(-SLACK)


def slit(area, ink, seen=SEEN):
    """The edge of an area in as few points as it needs. A hole is reached by a slit no wider than nothing."""
    from shapely import Point
    deep = area.boundary.buffer(HIDDEN).intersection(ink.buffer(-HIDDEN))

    def spare(ring):
        ring = list(ring.segmentize(.25).coords)[:-1]
        hidden = [deep.contains(Point(p)) for p in ring]
        turn = next((i for i in range(len(ring)) if hidden[i] != hidden[i-1]), 0)
        ring, hidden = ring[turn:]+ring[:turn+1], hidden[turn:]+hidden[:turn+1]
        out, at = [ring[0]], 0
        for i in range(1, len(ring)):
            if i == len(ring)-1 or hidden[i] != hidden[at]:
                out += (across(ring[at:i+1], deep) if hidden[at] else thinned(ring[at:i+1], seen))[1:]
                at = i
        return out
    way = spare(area.exterior)
    for hole in area.interiors:
        ring = spare(hole)
        i, j = min(((i, j) for i in range(len(way)) for j in range(len(ring)-1)), key=lambda at: dist(way[at[0]], ring[at[1]]))
        way = way[:i+1]+ring[j:-1]+ring[:j+1]+way[i:]
    way = [(round(x*64)/64, round(y*64)/64) for x, y in way[:-1]]
    way = [p for i, p in enumerate(way) if p != way[i-1]]
    return way if len(way) <= MOST else slit(area, ink, seen*1.5)


def across(line, deep):
    """What is under a line may lie a little to its sides: from each point as far on as the way there is hidden."""
    from shapely import LineString
    out, i = [line[0]], 0
    while i < len(line)-1:
        j = i+1
        while j+1 < len(line) and j-i < len(line)//2 and deep.contains(LineString([line[i], line[j+1]])):
            j += 1
        out.append(line[j])
        i = j
    return out


def thinned(line, seen):
    """An edge that is seen, in the fewest points that nobody can tell from it."""
    from shapely import LineString
    middle = len(line)//2
    if len(line) > 2 and dist(line[0], line[-1]) < 1e-6:
        return thinned(line[:middle+1], seen)[:-1]+thinned(line[middle:], seen)
    return list(LineString(line).simplify(seen).coords)


def mark(drawings):
    """What the drawings are, as they are written down, and how they are looked at: another machine's last digit is no other drawing."""
    grid = lambda v: round(v*384)
    rows = [(name, bool(g["dark"]), g["body"] is None, list(g["hidden"]),
             [[(kind, part, grid(side), [(grid(x), grid(y)) for x, y in pts]) for kind, part, side, pts in g[look] or ()]
              for look in ("parts", "solid", "body")]) for name, g in drawings.items()]
    return sha1(repr(rows).encode()+Path(__file__).read_bytes()).hexdigest()


def kept(drawings):
    """The tones and the bed of every drawing, by its name, or nothing where they were found in other drawings."""
    said = dict(line.split(maxsplit=1) for line in KEPT.read_text().splitlines()) if KEPT.exists() else {}
    if said.pop("of", None) != mark(drawings):
        return None
    out = {}
    for name, g in drawings.items():
        lines, *ways = said.get(name, "").split("|")
        out[name] = ([int(tone) for tone in lines.strip()] or [PLAIN]*len(g["parts"]),
                     [(int(part), [tuple(int(v)/64 for v in p.split(",")) for p in way]) for part, *way in map(str.split, ways)])
    return out


def keep(drawings):
    """Finds them anew."""
    whole = [drawings.get(name.removesuffix("-off")) if name.endswith("-off") else None for name in drawings]
    with Pool() as pool:
        found = zip(drawings, pool.starmap(find, zip(drawings.values(), whole), 32))
    KEPT.write_text("\n".join([f"of {mark(drawings)}", *(f"{name} {said}" for name, said in found if said)])+"\n")


def find(drawing, whole=None):
    """What is written down of one: the tones of its lines, or behind a bar the part and the points of every way round its bed."""
    lines = tones(drawing)
    if not any(lines):
        ways = bed(drawing, whole)
        if ways:
            return "".join(f"| {part} "+" ".join(f"{round(x*64)},{round(y*64)}" for x, y in way) for part, way in ways)
        lines = nothing(lines) if ways == [] else lines
    return "".join(map(str, lines)) if any(lines) else ""


if __name__ == "__main__":
    from gen_invar_icons import masters
    keep(masters())
