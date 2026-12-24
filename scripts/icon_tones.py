"""What lies in the paler ink when an icon is toned, and in how few letters that is written down.

A toned icon is its outline over its own body. What is body is not said again by hand, the solid drawing says it (`body`):
its ink and that of the lines on it are one mass, and what is seen of it between the lines is body. It goes on under them as
far as their middle. Where an outline stops short, for a badge or a hand's fingers, the body has the edge the solid has
there, and it stops where the lines do. A white the lines close in is all body or none of it is. A drawing that knows better
says for which whites it is the other way (`turned`), or gives its `body` itself, or none (`gen_invar_icons.drawing`).

Most often it is what some of the lines go round, less what others do, and then a digit for each line says it (`tones`).
Otherwise it is written as a bed: closed ways round, along a line of the outline from end to end where there is one, and
else by points that are under the lines wherever there are any.

It takes shapely to see this, and the set is generated without it. So what is found is kept in scripts/icon_tones.txt, with
a mark of the drawings it was found in: the digits, or for every way its part (and its line) and its points in 64ths. Run after any drawing has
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
SLIM = .3       # half of what is slim for a body, between the lines beside it
BESIDE = .6     # so much of the way round what is slim has to be beside a line
THIN = .75      # half of what is thin for a body beside a larger one
HELD = .65      # and so much of the way round that has to be beside a line, or it is where the solid is fuller than its lines
OPEN = .8       # so much of it at most for what is open to one side
LOOSE = .3      # so much of it for a body that stands alone, unless it is as large as LARGE
LARGE = 10
SCRAP = 1.5     # a slim piece no larger is never one
MOUTH = 1.2     # half of the widest dent that is only the mouth of a seam
BOW = .35       # an edge with no line on it that lies no farther from the straight way goes straight
ROUND = 2.      # but where ink that stands apart from the body is as near as this: it goes round a badge
TONGUE = 3.7    # a body goes no farther past the end of the line at its edge than this, and what does is left out
OFF = .5        # what the lines may show otherwise than the body is, in square units
END = .39       # so far past its end the slimmest pen draws a line that is cut square: no body goes farther
FAR = 6.        # as far as this from the end of a line, what stands apart is what the line has stopped for
SLACK = .15     # half of what is too slim to be drawn in the edge of a bed
PAST = .38      # a bed goes a little past the middle of its lines: where a corner is cut and not rounded its line lies farther out
EDGE = .5       # and so far where the line is the edge of a mass, which stays where it is whatever the pen
HIDDEN = .12    # and that far to either side of there it is under the line, whatever pen and corner it has
SEEN = .06      # what an edge that is seen may be off, where MOST points are enough for it
MOST = 64
# Lines that cut a drawing or stand apart from it: a strike, a badge's room.
CUTS = "XZJ"
# Open lines a body can go along.
LED = "ALSUTEY"


def middle(op, side, pts):
    """The middle of a line's ink, from its one end to the other."""
    half = PEN/2
    if op in "CHBV":
        return wall(op, side, pts, PEN)
    if op == "M":
        return arcs(op, pts, half, True)
    if op == "A":
        return rounded(pts, False, max(half, RATIO*side), half, getattr(side, "crown", 1.))
    if op in "EY":
        return arcs(op, pts, half, False)
    if op in "UTQF":
        return curve(pts)
    return list(pts) if op in "LSG" else []


def loop(op, side, pts):
    """The middle of a line's ink as a closed way round, or nothing where it encloses nothing."""
    from shapely import Polygon
    line = middle(op, side, pts)
    return Polygon(line) if len(line) > 2 else None


def other(white, drawing):
    """Whether the drawing says of a white that it is told the other way than its solid tells."""
    from shapely import Point
    return any(white.contains(Point(p)) for p in drawing["turned"])


def tones(drawing, mass):
    """`PLAIN`, `BODY` or `HOLE` for every line of the outline, as `mass` is its body. All plain, where the lines cannot say it."""
    from shapely import LineString, Polygon
    parts = drawing["parts"]
    answer = [PLAIN]*len(parts)
    ink = drawn(uncut(drawing))
    near = ink.buffer(.06)
    whites = [Polygon(ring) for piece in getattr(ink, "geoms", [ink]) for ring in getattr(piece, "interiors", ())]
    whites = [(w, mass.intersection(w).area/w.area) for w in whites if w.area > SPECK]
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
            if inside.area > SPECK and mass.intersection(inside).area > .5*inside.area:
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
    whites = [p for at, line in enumerate(lines) for ring in map(Polygon, line.interiors)
              for p in pieces(ring.difference(unary_union([Polygon(q.exterior) for i, q in enumerate(lines) if i != at and ring.contains(q)])))]
    shut = [w for w in whites if (mass.intersection(w).area >= FILLED*w.area) != other(w, drawing)]
    holes = unary_union(whites)
    # A hole with no line round it is where plates meet.
    mass = mass.union(holes).buffer(SEAM).buffer(-SEAM)
    mass = unary_union([mass, *(h for p in pieces(mass) for h in map(Polygon, p.interiors) if holes.intersection(h).area < SEAM*h.area)])
    seen = mass.difference(ink).difference(holes)
    broad = seen.buffer(-SLIM).buffer(SLIM+.02).intersection(seen)
    # (what is slim is body between two lines, and none where it stands out into the air)
    near = ink.union(broad).buffer(.06)
    slips = [p for p in pieces(seen.difference(broad).buffer(-SLACK).buffer(SLACK)) if p.exterior.intersection(near).length > BESIDE*p.length]
    seen = unary_union([edged(p, drawing, ink) for p in inside(pieces(unary_union([broad, *slips])), shut, ink)])
    seen = unary_union(whole_ones(pieces(kept_off(seen, drawing, ink)), shut, ink))
    edges = drawn(dict(drawing, parts=[r for r in drawing["parts"] if r[0] in "BCHMV"], solid=()))
    under = seen.buffer(PEN/2+PAST).intersection(ink).union(seen.buffer(PEN/2+EDGE).intersection(edges))
    under = under.difference(holes).difference(caps(seen, drawing, ink))
    return unary_union([seen, under, *(w.buffer(PEN/2+PAST) for w in shut)]).buffer(.02).buffer(-.02)


def inside(areas, shut, ink):
    """Those that are body, and not where the solid is a little fuller than the lines: thin, held by a line on one side, and
    parted by it from a larger body."""
    lines = pieces(ink)
    by = lambda p: {i for i, q in enumerate(lines) if q.distance(p) < .1}
    rows = [(p, by(p)) for p in areas if p.area > SPECK]
    all_ = rows+[(w, by(w)) for w in shut]
    out = []
    for p, at in rows:
        held = p.exterior.intersection(ink.buffer(.06)).length/p.exterior.length
        thin = p.buffer(-THIN).buffer(THIN).area < .4*p.area
        if (held > LOOSE or p.area > LARGE) and not (thin and held < HELD and any(q is not p and q.area > p.area and at & to for q, to in all_)):
            out.append(p)
    return out


def whole_ones(areas, shut, ink):
    """Those that are no scraps: what is slim all through and open to one side is a body beside no larger one. A sheet of which
    no more is seen behind another is a line, and so is what two legs have between them."""
    lines = pieces(ink)
    by = lambda p: {i for i, q in enumerate(lines) if q.distance(p) < .1}
    def scrap(p):
        slim = p.buffer(-THIN).is_empty and p.exterior.intersection(ink.buffer(.06)).length < OPEN*p.length
        larger = [q for q in areas+shut if q.area > p.area]
        return slim and p.area < LARGE and bool(larger) and (p.area < SCRAP or not any(by(p) & by(q) for q in larger))
    return [p for p in areas if not scrap(p)]


def edged(area, drawing, ink):
    """A body with its edge put right where no line is on it: no mouths of seams, no tongues past the ends of the lines."""
    from shapely.ops import unary_union
    air = unary_union([q.buffer(q.distance(area)-.01) for q in pieces(ink) if .1 < q.distance(area) < 2*MOUTH])
    dents = unary_union([area, ink]).buffer(MOUTH).buffer(-MOUTH).difference(unary_union([area, air, ink]))
    area = unary_union([area, *(p.buffer(.02) for p in pieces(dents) if p.intersection(area.buffer(.05)).area > .025*p.length)]).difference(ink)
    area = area.buffer(-SLACK).buffer(SLACK)
    for tip, on in tips(drawing, ink):
        area = ended(area, tip, on)
    return unary_union([levelled(p, ink) for p in pieces(area) if p.area > SPECK])


def kept_off(area, drawing, ink):
    """A body whose edge, where no line is on it, comes no farther than the ends of the lines do. Where a line stops well
    before what it stops for, a badge, the edge goes straight from there to the room the badge has."""
    from shapely import Point
    from shapely.ops import unary_union
    if area.is_empty:
        return area
    ends = [((x, y), (u, v)) for (x, y), (u, v) in tips(drawing, ink)
            if sum(area.contains(Point(x+u*PEN-v*s, y+v*PEN+u*s)) for s in (PEN/2+.25, -PEN/2-.25)) == 1]
    for thing in pieces(ink):
        room, gap = thing.convex_hull, thing.distance(area)
        mine = [tip for tip, _ in ends if gap+PEN/2 < room.distance(Point(tip)) < FAR]
        if gap > .1 and mine:
            area = area.difference(unary_union([room.buffer(gap), *map(Point, mine)]).convex_hull)
    # (the round of a corner between two lines is no such edge)
    free = area.boundary.difference(ink.buffer(SLACK+.05))
    return area.difference(unary_union([p for p in getattr(free, "geoms", [free]) if p.length > PEN/2]).buffer(PEN/2-END))


def caps(area, drawing, ink):
    """What a round pen draws past the ends of the lines, but where the body goes on there."""
    from shapely import Point, Polygon
    from shapely.ops import unary_union
    side, deep = PEN/2+.05, PEN/2+.05
    return unary_union([Polygon([(x-v*side, y+u*side), (x+v*side, y-u*side), (x+v*side+u*deep, y-u*side+v*deep), (x-v*side+u*deep, y+u*side+v*deep)])
                        for (x, y), (u, v) in tips(drawing, ink) if area.distance(Point(x+u*(PEN/2+.1-END), y+v*(PEN/2+.1-END))) > .02])


def tips(drawing, ink):
    """The ends of the lines that stop in the air, as far as every pen draws them, each with the way it goes there."""
    from shapely import Point
    out = []
    for op, _, side, pts in drawing["parts"]:
        line = middle(op, side, pts) if op in "AEYUTQLSG" else []
        if not line or dist(line[0], line[-1]) < 1e-6:
            continue
        for (x, y), rest in ((line[-1], line[-2::-1]), (line[0], line[1:])):
            jx, jy = next((q for q in rest if dist(q, (x, y)) > .3), rest[-1])
            far = max(dist((x, y), (jx, jy)), 1e-6)
            u, v = (x-jx)/far, (y-jy)/far
            if ink.distance(Point(x+u*(PEN/2+.2), y+v*(PEN/2+.2))) > .15:
                out.append(((x+u*END, y+v*END), (u, v)))
    return out


def ended(area, tip, on):
    """An area that does not go on where the line at its edge has ended. (A mark within it has it on both sides.)"""
    from shapely import Point, Polygon
    (x, y), (u, v) = tip, on
    if area.distance(Point(tip)) > PEN/2+.05 or all(area.contains(Point(x-u*PEN-v*s, y-v*PEN+u*s)) for s in (PEN/2+.25, -PEN/2-.25)):
        return area
    a, b = (x-v*30, y+u*30), (x+v*30, y-u*30)
    for tongue in pieces(area.intersection(Polygon([a, b, (b[0]+u*30, b[1]+v*30), (a[0]+u*30, a[1]+v*30)]))):
        deep = max((px-x)*u+(py-y)*v for px, py in tongue.exterior.coords)
        slight = tongue.area < .3*area.area and max(dist(tip, p) for p in tongue.exterior.coords) < TONGUE
        if tongue.distance(Point(tip)) < PEN/2+.1 and (slight or deep < PEN/2-END+.06):
            area = area.difference(tongue.buffer(.001))
    return area


def struck(area, drawing):
    """The body of a drawing that a bar strikes through: on either side of the bar it ends where the lines there do."""
    from shapely import LineString
    from shapely.ops import unary_union
    bare = uncut(drawing)
    bar = unary_union([LineString(pts).buffer(PEN/2) for op, _, _, pts in drawing["parts"] if op == "X"])
    if bar.is_empty:
        return area
    sides = pieces(area.difference(bar))
    for tip, on in tips(bare, drawn(bare)):
        sides = [ended(p, tip, on) for p in sides]
    return unary_union([*sides, area.intersection(bar)])


def levelled(piece, ink):
    """An area whose edge goes straight from line to line where it has none on it, if it all but does."""
    from shapely import LineString, Point, Polygon
    from shapely.ops import unary_union
    apart = unary_union([p for p in pieces(ink) if p.distance(piece) > .1])
    line = list(piece.exterior.segmentize(.1).coords)[:-1]
    free = [ink.distance(Point(p)) > .03 for p in line]
    start = next((i for i in range(len(line)) if free[i-1] and not free[i]), None)
    if start is None:
        return piece
    line, free = line[start:]+line[:start], free[start:]+free[:start]
    out, i = [], 0
    while i < len(line):
        j = i
        while j < len(line) and free[j]:
            j += 1
        edge, way = line[i:j], LineString([line[i-1], line[j%len(line)]])
        beside = edge and not apart.is_empty and min(apart.distance(Point(p)) for p in edge) < ROUND
        if beside or edge and max(way.distance(Point(p)) for p in edge) > BOW:
            out += edge
        if j == i:
            out.append(line[i])
        i = max(j, i+1)
    return Polygon(out, piece.interiors).buffer(0) if len(out) > 2 else piece


def shown(drawing, lines):
    """What the lines of a drawing go round when they are marked so, less the holes."""
    from shapely.ops import unary_union
    rows = [(loop(op, side, pts).buffer(0), tone) for (op, _, side, pts), tone in zip(drawing["parts"], lines) if tone]
    in_, out = (unary_union([a for a, tone in rows if tone == which]) for which in (BODY, HOLE))
    return in_.difference(out)


def bed(area, drawing):
    """An area as (part, line, points) of closed ways round, each with the part that is there in the solid. Where one line of
    the outline is on its edge from end to end the way goes along that line, whatever corners it has in a look, and the points
    are only the rest, from the end of the line to its start. Else `line` is nothing, and they are all of it."""
    from shapely.ops import unary_union
    bare = uncut(drawing)
    ink = drawn(bare)
    look = bare["solid"] or bare["parts"]
    masses = {part: drawn(dict(bare, parts=[r for r in look if r[1] == part], solid=()), solid=True) for part in sorted({r[1] for r in look})}
    owned = {}
    for piece in pieces(area):
        owned.setdefault(max(masses, key=lambda part: masses[part].intersection(piece).area), []).append(piece)
    ways = [(part, way) for part, areas in owned.items() for way in pieces(plain(unary_union(areas), ink)) if way.area > SPECK]
    return [(part, *(led(way, drawing, part, ink) or (None, slit(way, ink)))) for part, way in ways]


def led(way, drawing, part, ink):
    """The line that is on the edge of an area from end to end, and the rest of the way round it."""
    from shapely import LineString, Point, Polygon
    if way.interiors:
        return None
    best = None
    for i, (op, own, side, pts) in enumerate(drawing["parts"]):
        line = middle(op, side, pts) if op in LED and own == part and own not in (drawing.get("hidden") or ()) else []
        if len(line) > 2 and dist(line[0], line[-1]) > 1 and (best is None or LineString(line).length > LineString(best[1]).length):
            if LineString(line).intersection(way.exterior.buffer(PAST+.05)).length > .93*LineString(line).length:
                best = i, line
    if best is None:
        return None
    i, line = best
    ring = list(way.exterior.segmentize(.1).coords)[:-1]
    start, end = (min(range(len(ring)), key=lambda k: dist(ring[k], tip)) for tip in (line[0], line[-1]))
    turned = ring[end:]+ring[:end]
    k = (start-end) % len(ring)
    runs = turned[:k+1], [turned[0], *turned[:k-1:-1]] if k else [turned[0]]
    rest = max(runs, key=lambda run: sum(LineString(line).distance(Point(p)) for p in run))
    # (what is under the ends of the line needs no points of its own)
    out = [k for k, p in enumerate(rest) if min(dist(p, line[0]), dist(p, line[-1])) > PEN/2-.04]
    rest = rest[out[0]:out[-1]+1] if out else []
    if len(rest) < 2:
        return None
    rest = [(round(x*64)/64, round(y*64)/64) for x, y in spared(rest, way, ink, SEEN)]
    rest = [p for j, p in enumerate(rest) if not j or p != rest[j-1]]
    told = Polygon([*line, *rest])
    if len(rest) < 2 or not told.is_valid or told.symmetric_difference(way).difference(ink).buffer(-SEEN).buffer(SEEN).area > SPECK:
        return None
    return i, rest


def plain(area, ink):
    """An area without what is under the lines and never seen: slim ends, nicks, and holes that ink fills."""
    from shapely import Polygon
    from shapely.ops import unary_union
    shut = [Polygon(p.exterior, [r for r in p.interiors if Polygon(r).difference(ink).area > SPECK]) for p in pieces(area)]
    return unary_union(shut).buffer(-SLACK).buffer(2*SLACK).buffer(-SLACK)


def spared(run, area, ink, seen):
    """A part of the edge of an area in as few points as it needs."""
    from shapely import Point
    deep = area.boundary.buffer(HIDDEN).intersection(ink.buffer(-HIDDEN))
    hidden = [deep.contains(Point(p)) for p in run]
    out, at = [run[0]], 0
    for i in range(1, len(run)):
        if i == len(run)-1 or hidden[i] != hidden[at]:
            out += (across(run[at:i+1], deep) if hidden[at] else thinned(run[at:i+1], seen))[1:]
            at = i
    return out


def slit(area, ink, seen=SEEN):
    """The edge of an area in as few points as it needs. A hole is reached by a slit no wider than nothing."""
    from shapely import Point
    deep = area.boundary.buffer(HIDDEN).intersection(ink.buffer(-HIDDEN))

    def spare(ring):
        ring = list(ring.segmentize(.25).coords)[:-1]
        hidden = [deep.contains(Point(p)) for p in ring]
        turn = next((i for i in range(len(ring)) if hidden[i] != hidden[i-1]), 0)
        return spared(ring[turn:]+ring[:turn+1], area, ink, seen)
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
    rows = [(name, g["family"], bool(g["dark"]), g["body"] is None, list(g["hidden"]),
             [[(kind, part, grid(side), getattr(side, "crown", 1), [(grid(x), grid(y)) for x, y in pts]) for kind, part, side, pts in g[look] or ()]
              for look in ("parts", "solid", "body")], [(grid(x), grid(y)) for x, y in g["turned"]]) for name, g in drawings.items()]
    how = b"".join(Path(__file__).with_name(f"{name}.py").read_bytes() for name in ("icon_tones", "icon_draw", "icon_geom"))
    return sha1(repr(rows).encode()+how).hexdigest()


def kept(drawings):
    """The tones and the bed of every drawing, by its name, or nothing where they were found in other drawings."""
    said = dict(line.split(maxsplit=1) for line in KEPT.read_text().splitlines()) if KEPT.exists() else {}
    if said.pop("of", None) != mark(drawings):
        return None
    out = {}
    for name, g in drawings.items():
        lines, *ways = said.get(name, "").split("|")
        out[name] = ([int(tone) for tone in lines.strip()] or [PLAIN]*len(g["parts"]),
                     [(int(at.split(":")[0]), int(at.split(":")[1]) if ":" in at else None, [tuple(int(v)/64 for v in p.split(",")) for p in way])
                      for at, *way in map(str.split, ways)])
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
    from shapely import Point, Polygon
    from shapely.ops import unary_union
    bare = uncut(drawing)
    ink = drawn(bare)
    assert all(ink.distance(Point(p)) > .1 for p in drawing["turned"]), drawing["turned"]
    if whole and ink.difference(drawn(whole).buffer(.1)).area < 1:
        area = body(whole) if whole["body"] is None else drawn(dict(whole, parts=whole["body"], solid=()), solid=True)
        # (a hole of that one whose line is gone here goes with it)
        area = unary_union([area, *(h for p in pieces(area) for h in map(Polygon, p.interiors) if h.exterior.intersection(ink.buffer(PEN/2)).length < .5*h.length)])
    else:
        area = body(bare)
    area = struck(area, drawing)
    lines = tones(drawing, area)
    if shown(drawing, lines).symmetric_difference(area).difference(ink).buffer(-.1).buffer(.1).area <= OFF:
        return "".join(map(str, lines)) if any(lines) else ""
    return "".join(f"| {part}{'' if line is None else f':{line}'} "+" ".join(f"{round(x*64)},{round(y*64)}" for x, y in way)
                   for part, line, way in bed(area, drawing))


if __name__ == "__main__":
    from gen_invar_icons import masters
    keep(masters())
