"""What lies in the paler ink when an icon is toned, and in how few letters that is written down.

A toned icon is its outline over its own body. What is body is not said again by hand, the solid drawing says it (`body`):
its ink and that of the lines on it are one mass, and the body is the mass as far as the middle of the lines round it. So
where an outline stops short, for a badge or a hand's fingers, the body stops with the ends of its lines. A white the lines
close in is all body or none of it is. A drawing that knows better gives its `body` itself, or none
(`gen_invar_icons.drawing`).

Most often it is what some of the lines go round, less what others do, and then a digit for each line says it (`tones`).
Otherwise it is written as a bed: closed ways round, whose edge is under the lines wherever there are any.

It takes shapely to see this, and the set is generated without it. So what is found is kept in scripts/icon_tones.txt, with
a mark of the drawings it was found in: the digits, or the points of the bed in 64ths of a unit. Run after any drawing has
changed (`gen_invar_icons.py` does):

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
FILLED = .57     # so much of a white has to be ink in the solid, or it is a window in it
SEAM = .3       # half of what is too slim to part two masses
MARK = 12       # a hole no larger, with a mark of the outline in it, is only the room of that mark
ROOM = .9       # half of the widest seam that parts one thing into plates
SLIM = .8       # half of what is slim for a body, from middle to middle of the lines beside it
BESIDE = .6     # so much of the way round what is slim has to be beside a line
BOW = .9        # an edge with no line on it that lies no farther from the straight way goes straight
ROUND = 2.      # but where ink that stands apart from the body is as near as this all along: it goes round a badge
OFF = .5        # what the lines may show otherwise than the body is, in square units
SLACK = .15     # half of what is too slim to be drawn in the edge of a bed
PAST = .12      # a bed goes a little past the middle of its lines: where a corner is cut and not rounded its line lies farther out
HIDDEN = .14    # and that far to either side of there it is under the line, whatever pen and corner it has
SEEN = .06      # what an edge that is seen may be off, where MOST points are enough for it
MOST = 64
# Lines that cut a drawing or stand apart from it: a strike, a badge's room.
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
    return answer


def pieces(area):
    return [p for p in getattr(area, "geoms", [area]) if p.geom_type == "Polygon" and p.area > 1e-6]


def uncut(drawing):
    """It without what strikes it through or makes room in it: that cuts its bed as well."""
    return dict(drawing, parts=[r for r in drawing["parts"] if r[0] not in CUTS], solid=[r for r in drawing["solid"] if r[0] not in CUTS])


def carved(run):
    """A line cut out of a mass. It is ink in the outline, and either way the body goes on under it."""
    op, _, _, pts = run
    return op == "G" or op == "Q" and dist(pts[0], pts[-1]) > 1e-6


def whole(full, ink):
    """The masses of a solid, those of one thing joined. What hangs together in the outline is one thing, however many plates
    it is cut into; a badge is another, and keeps the room round it."""
    from shapely import Polygon
    from shapely.ops import unary_union
    full = unary_union([full, *(hole for p in pieces(full) for hole in map(Polygon, p.interiors) if hole.area < MARK and ink.intersection(hole).area > SPECK)])
    things = []
    for line in pieces(ink):
        mine = [p for p in pieces(full) if p.intersection(line).area > SPECK]
        for other in [t for t in things if any(p in t for p in mine)]:
            things.remove(other)
            mine += [p for p in other if p not in mine]
        things.append(mine)
    seams = []
    for plates in things:
        seam = unary_union(plates).buffer(ROOM).buffer(-ROOM).difference(full) if len(plates) > 1 else Polygon()
        seams += [p for p in pieces(seam) if sum(p.distance(plate) < .01 for plate in plates) > 1]
    return unary_union([full, ink, *(p.buffer(.01) for p in seams)])


def body(drawing):
    """What is body, as an area as far as the middle of its lines."""
    from shapely import Polygon
    from shapely.ops import unary_union
    ink = drawn(drawing)
    mass = whole(drawn(dict(drawing, solid=[r for r in drawing["solid"] if not carved(r)]), solid=True), ink)
    # (a white is as far as what stands in it: the hole of a nut is a white of its own)
    lines = pieces(ink)
    whites = [p for at, line in enumerate(lines) for ring in line.interiors
              for p in pieces(Polygon(ring).difference(unary_union([Polygon(q.exterior) for i, q in enumerate(lines) if i != at])))]
    shut = [w for w in whites if mass.intersection(w).area >= FILLED*w.area]
    holes = unary_union(whites).buffer(PEN/2-PAST)
    mass = mass.union(holes).buffer(SEAM).buffer(-SEAM-PEN/2+PAST).difference(holes)
    broad = mass.buffer(-SLIM).buffer(SLIM)
    # (what is slim is body between two lines, and none where it stands out into the air)
    near = ink.union(broad).buffer(.06)
    slips = [p for p in pieces(mass.difference(broad).difference(ink).buffer(-SLACK).buffer(SLACK)) if p.exterior.intersection(near).length > BESIDE*p.length]
    mass = unary_union([broad, *(p.buffer(PEN/2).intersection(mass) for p in slips)]).buffer(SLIM).buffer(-SLIM).difference(holes)
    mass = unary_union([levelled(p, ink) for p in pieces(mass) if p.difference(ink).area > SPECK])
    return unary_union([mass, *(w.buffer(PEN/2+PAST) for w in shut)])


def levelled(piece, ink):
    """An area whose edge goes straight from line to line where it has none on it."""
    from shapely import LineString, Point, Polygon
    from shapely.ops import unary_union
    apart = unary_union([p for p in pieces(ink) if p.distance(piece) > .1])
    line = list(piece.exterior.segmentize(.1).coords)[:-1]
    free = [ink.distance(Point(p)) > .06 for p in line]
    start = next((i for i in range(len(line)) if free[i-1] and not free[i]), None)
    if start is None:
        return piece
    line, free = line[start:]+line[:start], free[start:]+free[:start]
    out, i = [], 0
    while i < len(line):
        j = i
        while j < len(line) and free[j]:
            j += 1
        if j-i > 2:
            edge, way = line[i:j], LineString([line[i-1], line[j%len(line)]])
            beside = not apart.is_empty and all(apart.distance(Point(p)) < ROUND for p in edge)
            if beside or way.length < .3 or max(way.distance(Point(p)) for p in edge) > BOW:
                out += edge
            i = j
        else:
            out += line[i:max(j, i+1)]
            i = max(j, i+1)
    return Polygon(out, piece.interiors).buffer(0) if len(out) > 2 else piece


def shown(drawing, lines):
    """What the lines of a drawing go round when they are marked so, less the holes."""
    from shapely.ops import unary_union
    rows = [(loop(op, side, pts).buffer(0), tone) for (op, _, side, pts), tone in zip(drawing["parts"], lines) if tone]
    in_, out = (unary_union([a for a, tone in rows if tone == which]) for which in (BODY, HOLE))
    return in_.difference(out)


def bed(area, drawing):
    """An area as (part, points) of closed ways round, each with the part that is there in the solid."""
    from shapely.ops import unary_union
    ink = drawn(drawing)
    look = drawing["solid"] or drawing["parts"]
    masses = {part: drawn(dict(drawing, parts=[r for r in look if r[1] == part], solid=()), solid=True) for part in sorted({r[1] for r in look})}
    owned = {}
    for piece in pieces(area):
        owned.setdefault(max(masses, key=lambda part: masses[part].intersection(piece).area), []).append(piece)
    return [(part, slit(way, ink)) for part, areas in owned.items() for way in pieces(plain(unary_union(areas), ink)) if way.area > SPECK]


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
    """What is written down of one: the tones of its lines, or behind a bar the part and the points of every way round its bed.
    `whole`: what is seen in it struck through. The body is that one's, as far as both are drawn alike."""
    if drawing["dark"] or drawing["body"] is not None:
        return ""
    bare = uncut(drawing)
    ink = drawn(bare)
    if whole and ink.difference(drawn(whole).buffer(.1)).area < 1:
        area = body(whole) if whole["body"] is None else drawn(dict(whole, parts=whole["body"], solid=()), solid=True)
    else:
        area = body(bare)
    lines = tones(drawing)
    if shown(drawing, lines).symmetric_difference(area).difference(ink).buffer(-.1).buffer(.1).area <= OFF:
        return "".join(map(str, lines)) if any(lines) else ""
    return "".join(f"| {part} "+" ".join(f"{round(x*64)},{round(y*64)}" for x, y in way) for part, way in bed(area, bare))


if __name__ == "__main__":
    from gen_invar_icons import masters
    keep(masters())
