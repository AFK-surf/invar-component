"""Which bends of a drawn curve are corners, so that they answer to the corner setting.

A frame says how long its side is and gets its corners from the setting. A curve has them drawn into it: this finds them
in the finished drawing, once and for every setting, and the renderer does what the record says.

A corner is a tight circle between two lines that go on without it. What is not one: the end of an oval, whose sides go
on bending the same way; a round end or a bowl, which is two bends with next to no line between them; a wave; the arm of
an antler. A contour that is round somewhere is a body, and only what is tighter than the pen is a corner of it. Living
things are such bodies throughout, and so is what a shard calls `soft`.

Where a gap or another plate cuts a corner off, its circle still has the middle of the corner it was, or of the one it
runs round. What is a corner in one contour is one in every contour of the icon that shares the middle.
"""
from collections import namedtuple
from math import atan2, ceil, cos, degrees, dist, hypot, sin, tan

from icon_quality import PEN, trace

# In degrees. Less is a slant. More is the round end of a bar.
TURN = 15, 168
# The widest circle of a frame, and of a body, where a wider one is the form of the thing.
WIDEST = 4.5
TIGHT = 1.25
TIP = 140, .75  # what lives has fingers and a tail, and they are round at their ends: so much of a turn, and no tighter
BOWED = 12.   # wider than that it is a side that bows, not a round
# A bend in the middle of an open line that is wider than this is an arm or a hose.
ARM = 2.25
# So much wider a circle beside a corner is a line, to the eye.
WIDER = 2.5
# Two bends with less than this between them, as a part of their circle, are one.
ONE = .4
# The end of a bar that stands for a line.
BAR = 1.3
CAPSULE = 1.8   # with nothing but two such ends
# How far a corner may come out where its circle was, also as a part of that circle, and how far out of the box of the
# drawing. A point of a star that went on until its sides meet would be a needle.
REACH = 2.5
MITRE = 1.7
SPILL = .9
# What is left of the white between a corner and what stands before it.
WHITE = .75
# The middles of two circles that run round each other, drawn to the ladder and not to each other.
MIDDLE = .4
STEPS = 80
SQUARE = 88   # the end of a bar: cut like the end of a line

# A line or a circle of a contour. `ways`: how it sets out and how it arrives; `ends`: from where to where; `r`: 0 for a line.
Bend = namedtuple("Bend", "start pieces ways ends turn r long middle")
Contour = namedtuple("Contour", "bends closed smooth inside")


def _piece(q):
    long = dist(q[0], q[3])

    def way(*pairs):
        for i, j in pairs:
            d = dist(q[i], q[j])
            if d > long*1e-3+1e-9:
                return (q[j][0]-q[i][0])/d, (q[j][1]-q[i][1])/d
        return 0., 0.
    a, b = way((0,1),(0,2),(0,3)), way((2,3),(1,3),(0,3))
    turn = atan2(a[0]*b[1]-a[1]*b[0], a[0]*b[0]+a[1]*b[1])
    return a, b, turn, 0 if abs(turn) < .01 else long/2/abs(sin(turn/2)), q[0], q[3], long


def _on(a, b):
    """Whether what arrives as `a` goes on as `b` without a break."""
    return a[0]*b[0]+a[1]*b[1] > .98


def contour(points):
    """The lines and circles of a chain of cubics. A circle drawn in several pieces is one."""
    parts = [_piece(points[i:i+4]) for i in range(0, len(points)-1, 3)]
    n = len(parts)
    closed = dist(points[0], points[-1]) < 1e-6

    def same(one, two):
        if not _on(one[1], two[0]) or bool(one[3]) != bool(two[3]):
            return False
        return (one[2] > 0) == (two[2] > 0) and abs(one[3]-two[3]) < .05*one[3] if one[3] else one[1][0]*two[0][0]+one[1][1]*two[0][1] > .9999

    start = next((i for i in range(n) if not same(parts[i-1], parts[i])), 0) if closed else 0
    bends, i = [], 0
    while i < n:
        run = [parts[(start+i)%n]]
        while i+len(run) < n and same(run[-1], parts[(start+i+len(run))%n]):
            run.append(parts[(start+i+len(run))%n])
        a, b, p, q = run[0][0], run[-1][1], run[0][4], run[-1][5]
        # (a radius is a quarter of a unit or more: what the measuring adds must not tell one tooth of a gear from the next)
        turn, r = sum(x[2] for x in run), round(run[0][3], 2)
        side = 1 if turn > 0 else -1
        bends.append(Bend((start+i)%n, len(run), (a,b), (p,q), round(degrees(turn),1), r, r*abs(turn) if r else dist(p,q),
                          (p[0]-side*a[1]*r, p[1]+side*a[0]*r)))
        i += len(run)
    smooth = [_on(x.ways[1], y.ways[0]) for x, y in zip(bends, bends[1:]+bends[:1])]
    if not closed:
        smooth[-1] = False
    area = sum(p[0]*q[1]-q[0]*p[1] for p, q in zip(points[::3], points[3::3])) if closed else 0
    return Contour(bends, closed, smooth, area)


def _next(line, at, way):
    """The bend beside another where the line goes on without a break, or None."""
    n = len(line.bends)
    if n < 2 or not line.smooth[at if way > 0 else at-1]:
        return None
    return (at+way) % n


def _bent(line, at, way):
    """The bend beside another, with next to no line between them, or None."""
    there, one = _next(line, at, way), line.bends[at]
    if there is not None and not line.bends[there].r and line.bends[there].long < ONE*one.r:
        there = _next(line, there, way)
    two = None if there is None or there == at else line.bends[there]
    return two if two and two.r > one.r/WIDER and (two.turn > 0) != (one.turn > 0) and abs(one.turn) > 60 and abs(two.turn) > 50 else None


def _together(line, at):
    """Through how much a bend turns with those that follow it at once, the same way."""
    one = line.bends[at]
    turn = one.turn
    for way in (1, -1):
        here = at
        while True:
            there = _next(line, here, way)
            gap = 0
            if there is not None and not line.bends[there].r:
                gap, there = line.bends[there].long, _next(line, there, way)
            if there is None or there == at:
                break
            two = line.bends[there]
            if not two.r or (two.turn > 0) != (one.turn > 0) or gap >= ONE*min(one.r, two.r) or not 1/WIDER < two.r/one.r < WIDER:
                break
            turn, here = turn+two.turn, there
    return abs(turn)


def _wave(line, at):
    """Whether a bend that is wider than the pen is one of an even wave: each side of it leads into its like, turned over."""
    one = line.bends[at]
    beside = [None if i is None or line.bends[i].r else _next(line, i, way) for way in (-1, 1) for i in [_next(line, at, way)]]
    like = [abs(b.r-one.r) < .1 and abs(b.turn+one.turn) < 5 for i in beside if i is not None for b in [line.bends[i]]]
    return one.r > TIGHT and not line.closed and bool(like) and all(like)


def _level(bend):
    """Whether a bend is a right angle that stands level, as those of a frame are."""
    return all(min(abs(x),abs(y)) < .05 for x,y in bend.ways) and abs(bend.turn) > 85


def _alone(line, at, mass):
    """What a bend is by what is beside it: "corner", "end", "form", or "cut" where that is gone. None: neither here nor there."""
    one = line.bends[at]
    turn, r = abs(one.turn), one.r
    if not r or turn < TURN[0]:
        return None
    beside = [None if i is None else line.bends[i] for i in (_next(line, at, -1), _next(line, at, 1))]
    if turn > TURN[1]:
        # (a ring is no bar: a nought keeps its rounds)
        bar = 0 if line.closed and not mass else CAPSULE if len(line.bends) == 4 else BAR
        return "end" if turn < 192 and r <= bar and all(b and not b.r for b in beside) else "form"
    whole = _together(line, at)
    # (the end of a bar may be two corners that all but meet)
    if r > WIDEST or whole > max(140, turn+20) and not (mass and r <= BAR and turn > 60 and whole < 192):
        return "form"
    # What is much tighter than the bend itself is the broken edge of a cut.
    beside = [None if b and 0 < b.r < r/WIDER else b for b in beside]
    along = [b for b in beside if b and b.r and (b.turn > 0) == (one.turn > 0)]
    # (a plate as low as its two corners has them beside each other, and one of them may be small)
    if len(along) == 1 and mass and _level(one) and _level(along[0]):
        return "corner"
    if len(along) == 2 or along and (along[0].r < 4*r or r > 2):
        return "form"
    if r >= 1 and not _level(one) and any(b and 0 < b.r < WIDER*r for b in (_bent(line, at, way) for way in (-1, 1))):
        return "form"
    if _wave(line, at):
        return "form"
    if None in beside:
        return "cut" if any(b and not b.r for b in beside) else "form"
    if r > TIGHT and turn > 60 and r*tan(turn/2/57.29578) > 2*min([b.long for b in beside if not b.r] or [99]):
        return "cut"
    if not line.closed and r > ARM and sum(abs(b.r-r) < .1 for b in line.bends) < 2:
        # (where both sides are longer than the circle it is the corner of an arrow or of a page behind)
        return "corner" if _level(one) and all(b.r or b.long > r for b in beside) else "form"
    return "corner"


def _body(line, kinds):
    """A contour with a round of its own keeps every one that is wider than the pen, but where two long sides meet: the
    shoulders of a shield are corners, whatever its foot is."""
    side = 1 if line.inside >= 0 else -1
    if not any(k == "form" and (not line.closed or b.turn*side > 0) and TIGHT < b.r < BOWED and abs(b.turn) > 60 for k, b in zip(kinds, line.bends)):
        return kinds
    def meets(at):
        beside = [_next(line, at, way) for way in (-1, 1)]
        long = line.bends[at].r*(1 if _level(line.bends[at]) else 2)
        return all(i is not None and not line.bends[i].r and line.bends[i].long >= long for i in beside)
    return ["form" if k == "corner" and b.r > TIGHT and (not line.closed or b.turn*side > 0) and not meets(i) else k
            for i, (k, b) in enumerate(zip(kinds, line.bends))]


def _out(bend):
    """Which way a bend points."""
    x, y = (a-b for a,b in zip(*bend.ways))
    size = hypot(x, y) or 1
    return x/size, y/size


def around(one, two):
    """Whether two bends are the same corner, or one runs round the other at the width of a gap, of a line or of a road."""
    return dist(one.middle, two.middle) < MIDDLE and abs(one.r-two.r) < 3.6 and dist(_out(one), _out(two)) < .3


def _declared(points, r, closed):
    """The corners of a frame, whose radius the row says."""
    n = len(points)
    for i in range(n) if closed else range(1, n-1):
        p, q, s = points[i-1], points[i], points[(i+1)%n]
        a, b = (((v[0]-u[0])/dist(u,v), (v[1]-u[1])/dist(u,v)) for u,v in ((p,q),(q,s)))
        turn = atan2(a[0]*b[1]-a[1]*b[0], a[0]*b[0]+a[1]*b[1])
        far = r*tan(abs(turn)/2) if abs(turn) < 3 else 0
        if far:
            side = 1 if turn > 0 else -1
            on = q[0]-a[0]*far, q[1]-a[1]*far
            yield Bend(i, 1, (a,b), (on,(q[0]+b[0]*far,q[1]+b[1]*far)), degrees(turn), r, r*abs(turn), (on[0]-side*a[1]*r, on[1]+side*a[0]*r))


def _notch(line, kind, i):
    """The valley between two teeth: what cuts into a body and runs from one corner straight into the next is as hard."""
    bend = line.bends[i]
    if not line.closed or kind[i] != "form" or bend.r > ARM or not 95 < abs(bend.turn) < 150 or (bend.turn > 0) == (line.inside > 0):
        return False
    return all(kind[j % len(kind)] == "corner" and line.bends[j % len(kind)].turn*bend.turn < 0 for j in (i-1, i+1))


def verdicts(rows, soft=False):
    """For every row the contour and what each of its bends is, or None where the row is no chain of cubics.
    `rows`: those of the outline and of the solid together, since one says what the other has lost. `soft`: whether the
    drawing is, or the parts of it that are."""
    gentle = [soft if isinstance(soft, bool) else row[1] in soft for row in rows]
    lines = [contour(points) if kind in "PVUTQF" else None for kind,_,_,points in rows]
    kinds = [line and _body(line, [_alone(line, i, row[0] in "PQF") for i in range(len(line.bends))]) for line,row in zip(lines,rows)]
    kinds = [["form" if k == "end" or k in ("corner","cut") and b.r >= (TIP[1] if abs(b.turn) > TIP[0] else TIGHT) else k
              for k,b in zip(kind,line.bends)] if line and soft else kind for line,kind,soft in zip(lines,kinds,gentle)]
    known = [(b,k) for line,kind in zip(lines,kinds) if line for b,k in zip(line.bends,kind) if k in ("corner","form")]
    known += [(b,"corner") for kind,_,side,points in rows if kind in "BGAL" and side for b in _declared(points, side/4, kind in "BG")]

    def settled(line, bend, kind, soft):
        near = {k for b,k in known if around(b,bend)}
        if abs(bend.turn) > TURN[1]:
            # (an arch in a wall is as narrow as a bar where the pen has taken its share: the outline says what it is)
            return "form" if near == {"form"} else kind
        if kind not in ("cut","form"):
            return kind
        if "corner" in near:
            return "corner"
        if kind == "form" or near:
            return "form"
        # A right angle that stands level is one of a frame, but for the one a gap leaves in a plate: that goes round
        # something, which would have said that it is a corner.
        frame = _level(bend) and not soft and (not line.closed or (bend.turn > 0) == (line.inside > 0))
        return "corner" if bend.r <= TIGHT or frame else "form"

    def whole(line, kind, soft):
        now = [settled(line,b,k,soft) for b,k in zip(line.bends,kind)]
        # (what a gap has left of a corner is as round as those of the same plate that it has left whole)
        rounds = [b.r for b,k in zip(line.bends,now) if k == "corner" and b.r > TIGHT]
        now = ["corner" if k == "cut" and abs(b.turn) < 91 and any(abs(r-b.r) < .1 for r in rounds) else j for b,k,j in zip(line.bends,kind,now)]
        return ["corner" if _notch(line,now,i) else k for i,k in enumerate(now)]
    return [(line, whole(line,kind,soft)) if line else None for line,kind,soft in zip(lines,kinds,gentle)]


def _least(bend, others, box):
    """How round a corner stays at least, as a part of its circle: a sharp one would run into what stands before it, or far
    out of the drawing."""
    half = abs(bend.turn)/2/57.29578
    out = _out(bend)
    apex = [m+o*bend.r for m,o in zip(bend.middle,out)]
    far = bend.r*(1/cos(half)-1)
    others = [p for p in others if dist(apex,p) < REACH+PEN]
    white = min((dist(apex,p) for p in others), default=9)

    def fits(least):
        go = far*(1-least)
        if go > min(REACH, MITRE*bend.r):
            return False
        x, y = apex[0]+out[0]*go, apex[1]+out[1]*go
        if max(box[0]-x, box[1]-y, x-box[2], y-box[3]) > SPILL:
            return False
        # (one that is joined to its neighbour has no white to keep)
        return white < PEN/2 or go < .1 or all(dist((x,y),p) >= min(white, PEN)*WHITE for p in others)
    return next((i for i in range(STEPS) if fits(i/STEPS)), STEPS)


def corners(*looks, soft=False, hidden=()):
    """For every row its corners, as (first cubic, how many, how round at least in eightieths of the circle that is drawn,
    or `SQUARE` for the end of a bar). `looks`: the rows of the outline, and those of the solid after them. `hidden`: the parts that
    come only while it moves, and ask for no room."""
    found = iter(verdicts([row for rows in looks for row in rows], soft))
    return [corner for rows in looks for corner in _kept(rows, [next(found) for _ in rows], hidden)]


def _ends(line, kinds, own):
    """Two corners with next to nothing between them are the end of a bar, as one round end is, and are cut as one."""
    n = len(line.bends)
    for i in range(n if line.closed else n-2):
        one, gap, two = (line.bends[(i+k)%n] for k in range(3))
        if n > 4 and not gap.r and one.r and abs(one.r-two.r) < .1 and one.r+gap.long/2 <= BAR and gap.long < ONE*one.r and kinds[i] == kinds[(i+2)%n] == "corner" \
                and TURN[1] < abs(one.turn+two.turn) < 192 and all(not line.bends[(i+k)%n].r for k in (-1, 3)):
            own = [c for c in own if c[0] not in (one.start, two.start)]+[(one.start, one.pieces+gap.pieces+two.pieces, SQUARE)]
    return own


def _kept(rows, found, hidden=()):
    """The corners of one look, whose verdicts are `found`: each as round as what else is drawn there asks."""
    paths = [trace(kind,points) if part not in hidden else [] for kind,part,_,points in rows]
    cloud = [p for path in paths for p in path]
    box = [f((p[i] for p in cloud), default=8) for f in (min,max) for i in (0,1)]
    # The bends of every row: of a curve all it has, of a frame the corners it says.
    bent = [one[0].bends if one else [*_declared(points, side/4, kind in "BG")] if kind in "BGA" and side else () for (kind,_,side,points), one in zip(rows, found)]
    out = []
    for at, one in enumerate(found):
        own = []
        if one:
            for bend, kind in zip(one[0].bends, one[1]):
                if kind == "end":
                    own.append((bend.start, bend.pieces, SQUARE))
                elif kind == "corner":
                    # (what goes round the same corner makes room for it)
                    others = [p for i,path in enumerate(paths) if i != at and not any(around(b,bend) for b in bent[i]) for p in path]
                    own.append((bend.start, bend.pieces, _least(bend, others, box)))
            own = _ends(one[0], one[1], own)
            # Two that are alike stay alike: neither shoulder of a plug is harder than the other.
            alike = {at: (round(b.r*4), round(abs(b.turn)/5)) for b in one[0].bends for at in [b.start]}
            own = [(at, n, least if least == SQUARE else max(l for a,_,l in own if l != SQUARE and alike[a] == alike[at])) for at,n,least in own]
        out.append(sorted(c for c in own if c[2] != STEPS))
    return out
