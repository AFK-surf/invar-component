"""Exact cutting of plates made only of straight lines and true circles.

A shape is a list of closed loops. A loop is a list of segments, either
("L", p, q) or ("A", centre, radius, start, sweep) in radians on the y-down
grid. An outer loop has its inside on the clockwise normal of its direction, a
hole has it on the same side, so growing a shape moves every edge outwards.
Joining, cutting and growing keep circles as circles: nothing is sampled except
the test of which side of a loop a point is on.
"""
from functools import wraps
from math import acos, asin, atan2, cos, degrees, dist, hypot, pi, sin, sqrt

from icon_geom import belt, chain, circle_arc, fillet_chain, line

PEN = 1.5      # every line of ink
AIR = 1.       # the gap between two plates, and a line cut out of one
HALO = AIR+PEN/2  # the same gap, measured to the axis of a pen line
SLASH = "X", 0, AIR, [(2.375, 2.375), (13.625, 13.625)]  # off: joined on the upper side, clear by AIR on the lower
TIP = .5       # ink ends in a circle no smaller than this
EASE = .25     # what is taken off a corner that a cut leaves behind


def _at(c, r, a):
    return c[0]+r*cos(a), c[1]+r*sin(a)


def first(s):
    return s[1] if s[0] == "L" else _at(s[1], s[2], s[3])


def last(s):
    return s[2] if s[0] == "L" else _at(s[1], s[2], s[3]+s[4])


def _way(s, end):
    """Unit direction at the start or the end of a segment."""
    if s[0] == "L":
        d = dist(s[1], s[2])
        return (s[2][0]-s[1][0])/d, (s[2][1]-s[1][1])/d
    a, k = s[3]+(s[4] if end else 0), 1 if s[4] > 0 else -1
    return -k*sin(a), k*cos(a)


def _back(s):
    return ("L", s[2], s[1]) if s[0] == "L" else ("A", s[1], s[2], s[3]+s[4], -s[4])


def _turn(u, v):
    return atan2(u[0]*v[1]-u[1]*v[0], u[0]*v[0]+u[1]*v[1])


def _length(s):
    return dist(s[1], s[2]) if s[0] == "L" else abs(s[4])*s[2]


def segments(points):
    """Read a cubic chain back as the lines and circles it was drawn from."""
    out = []
    for i in range(0, len(points)-1, 3):
        a, b, c, d = points[i:i+4]
        u, v = (b[0]-a[0], b[1]-a[1]), (d[0]-c[0], d[1]-c[1])
        sweep = _turn(u, v)
        if abs(sweep) < 1e-6:
            out.append(("L", a, d))
            continue
        r = dist(a, d)/2/sin(abs(sweep)/2)
        n, k = hypot(*u), 1 if sweep > 0 else -1
        o = a[0]-k*r*u[1]/n, a[1]+k*r*u[0]/n
        out.append(("A", o, r, atan2(a[1]-o[1], a[0]-o[0]), sweep))
    return _merge(out)


def _merge(loop):
    """Neighbours on one line or one circle are one segment."""
    out = []
    for s in loop:
        if _length(s) < 1e-6:
            continue
        if out:
            t = out[-1]
            if s[0] == t[0] == "L" and abs(_turn(_way(t, 1), _way(s, 0))) < 1e-6:
                out[-1] = ("L", t[1], s[2])
                continue
            if s[0] == t[0] == "A" and dist(s[1], t[1]) < 1e-6 and abs(s[2]-t[2]) < 1e-6 and s[4]*t[4] > 0:
                out[-1] = ("A", t[1], t[2], t[3], t[4]+s[4])
                continue
        out.append(s)
    return out


def _wrap(loop):
    loop = _merge(loop)
    if len(loop) > 1:
        joined = _merge([loop[-1], loop[0]])
        if len(joined) == 1:
            loop = joined+loop[1:-1]
    return loop


def area(loop):
    total = 0.
    for s in loop:
        p, q = first(s), last(s)
        total += (p[0]*q[1]-p[1]*q[0])/2
        if s[0] == "A":
            total += s[2]**2*(s[4]-sin(s[4]))/2
    return total


def solid(points):
    """A closed cubic chain as a shape of one outer loop."""
    loop = _wrap(segments(points))
    return [loop if area(loop) > 0 else [_back(s) for s in reversed(loop)]]


class Line(list):
    """A line as a shape. As a tool it cuts a gap of AIR. `plates` inks the same
    line with the pen: `runs` are its axes, so it grows and thins with every
    other line of the set. A line that has become part of a body has no axis
    left; `inked` is that body with the line at the pen's width."""
    def __init__(self, gap, inked, runs=None):
        super().__init__(gap)
        self.inked, self.runs = inked, runs


def inked(shape):
    return shape.inked() if isinstance(shape, Line) else shape


def _weigh(w, draw, *runs):
    """A line of no given width, or of the pen's, is a `Line`. Any other width is a plate."""
    return draw(w) if w and w != PEN else Line(draw(w or AIR), lambda: draw(PEN), list(runs))


def _lined(op):
    """What is done to a line is done to its ink and to its axes."""
    name = op.__name__

    @wraps(op)
    def run(shape, *rest, **named):
        others = [inked(x) for x in rest] if name == "join" else rest
        if not isinstance(shape, Line):  # a line joined to a body is ink as well
            return op(shape, *others, **named)
        runs = shape.runs
        if name == "join":
            runs = runs+[r for x in rest for r in x.runs] if runs and all(isinstance(x, Line) and x.runs for x in rest) else None
        elif name in ("shift", "turn", "mirror"):
            runs = runs and [(kind, [p if kind == "K" and i else op.at(p, *rest, **named) for i, p in enumerate(pts)]) for kind, pts in runs]
        elif name != "ease":
            runs = None
        return Line(op(shape, *rest, **named), lambda: op(shape.inked(), *others, **named), runs)
    return run


# Primitives.
def disc(cx, cy, r):
    return [[("A", (cx, cy), r, -pi/2, 2*pi)]]


def poly(pts, r=EASE):
    """A plate with straight sides. A corner too sharp for its radius takes a
    larger one where the sides leave room; zero stays a declared corner."""
    n = len(pts)
    given = [r]*n if isinstance(r, (float, int)) else list(r)
    sides = [_line_way(pts[i], pts[(i+1) % n]) for i in range(n)]
    way = 1 if sum(p[0]*q[1]-p[1]*q[0] for p, q in zip(pts, pts[1:]+pts[:1])) > 0 else -1
    bends = [_turn(sides[i-1], sides[i]) for i in range(n)]
    held = [blunt(b, k) if k and b*way > 0 else k for b, k in zip(bends, given)]
    try:
        return solid(fillet_chain(pts, held, True))
    except ValueError:
        return solid(fillet_chain(pts, given, True))


def _line_way(p, q):
    d = dist(p, q)
    return (q[0]-p[0])/d, (q[1]-p[1])/d


def blunt(bend, r):
    """The least radius, on the quarter ladder, that keeps a corner from ending
    in a point: ink half a pen wide reaches to within .12 of its tip."""
    while r < TIP and (TIP-r)*(1/max(cos(min(abs(bend), 3.1)/2), .02)-1) > .12:
        r += .25
    return r


def box(x0, y0, x1, y1, r=EASE):
    return poly([(x0, y0), (x1, y0), (x1, y1), (x0, y1)], r)


def round_(*wheels):
    return solid(belt(*wheels))


def ring(cx, cy, r, w=None):
    """A round line, r to its outside."""
    return _weigh(w, lambda w: cut(disc(cx, cy, r), disc(cx, cy, r-w)), ("U", circle_arc(cx, cy, r-PEN/2, 90, 450)))


def bar(p, q, w=None, round_ends=True):
    """A straight line. Its ends stop at p and q, caps included."""
    h = PEN/2/max(dist(p, q), PEN)
    a, b = ((p[0]+t*(q[0]-p[0]), p[1]+t*(q[1]-p[1])) for t in (h, 1-h))
    return _weigh(w, lambda w: _bar(p, q, w, round_ends), ("K", [a, (PEN/2, 0)]) if dist(a, b) < .01 else ("L", [a, b]))


def _bar(p, q, w, round_ends):
    d = dist(p, q)
    u = (q[0]-p[0])/d, (q[1]-p[1])/d
    h = w/2
    if round_ends:
        a = atan2(u[1], u[0])
        s, e = (p[0]+h*u[0], p[1]+h*u[1]), (q[0]-h*u[0], q[1]-h*u[1])
        if d < w+1e-6:
            return disc((p[0]+q[0])/2, (p[1]+q[1])/2, h)
        n = -u[1]*h, u[0]*h
        return [[("A", s, h, a+pi/2, pi), ("L", (s[0]-n[0], s[1]-n[1]), (e[0]-n[0], e[1]-n[1])),
                 ("A", e, h, a-pi/2, pi), ("L", (e[0]+n[0], e[1]+n[1]), (s[0]+n[0], s[1]+n[1]))]]
    n = -u[1]*h, u[0]*h
    pts = [(p[0]-n[0], p[1]-n[1]), (q[0]-n[0], q[1]-n[1]), (q[0]+n[0], q[1]+n[1]), (p[0]+n[0], p[1]+n[1])]
    return [[("L", a, b) for a, b in zip(pts, pts[1:]+pts[:1])]]


def ribbon(points, w=None, round_ends=True):
    """A line along an open cubic chain with tangent joints."""
    return _weigh(w, lambda w: _ribbon(points, w, round_ends), ("U", list(points)))


def _ribbon(points, w, round_ends):
    run, h = segments(points), w/2
    sides = []
    for path in (run, [_back(s) for s in reversed(run)]):
        side = []
        for s in path:
            if s[0] == "L":
                u = _way(s, 0)
                n = -u[1]*h, u[0]*h
                side.append(("L", (s[1][0]-n[0], s[1][1]-n[1]), (s[2][0]-n[0], s[2][1]-n[1])))
            else:
                r = s[2]+(h if s[4] > 0 else -h)
                if r < 1e-6:
                    if r < -1e-6:
                        raise ValueError("a line wider than its bend")
                    continue
                side.append(("A", s[1], r, s[3], s[4]))
        u = _way(path[-1], 1)
        cap = ([("A", last(path[-1]), h, atan2(-u[0], u[1]), pi)] if round_ends else
               [("L", last(side[-1]), (2*last(path[-1])[0]-last(side[-1])[0], 2*last(path[-1])[1]-last(side[-1])[1]))])
        sides += side+cap
    return [_wrap(sides)]


def arc(cx, cy, r, a0, a1, w=None, round_ends=True):
    """A line along a circle, in degrees."""
    return ribbon(circle_arc(cx, cy, r, a0, a1), w, round_ends)


# Moving.
def _map(shape, point, turn=0., flip=False):
    out = []
    for loop in shape:
        new = []
        for s in loop:
            if s[0] == "L":
                new.append(("L", point(s[1]), point(s[2])))
            elif flip:
                new.append(("A", point(s[1]), s[2], pi-s[3], -s[4]))
            else:
                new.append(("A", point(s[1]), s[2], s[3]+turn, s[4]))
        out.append([_back(s) for s in reversed(new)] if flip else new)
    return out


def _shifted(p, dx, dy=0.):
    return p[0]+dx, p[1]+dy


def _turned(p, angle, about=(8, 8)):
    c, s = cos(angle*pi/180), sin(angle*pi/180)
    return (about[0]+c*(p[0]-about[0])-s*(p[1]-about[1]), about[1]+s*(p[0]-about[0])+c*(p[1]-about[1]))


def _mirrored(p, x=8.):
    return 2*x-p[0], p[1]


def shift(shape, dx, dy=0.):
    return _map(shape, lambda p: _shifted(p, dx, dy))


def turn(shape, angle, about=(8, 8)):
    return _map(shape, lambda p: _turned(p, angle, about), angle*pi/180)


def mirror(shape, x=8.):
    return _map(shape, lambda p: _mirrored(p, x), flip=True)


for _op, _at_point in ((shift, _shifted), (turn, _turned), (mirror, _mirrored)):
    _op.at = _at_point
shift, turn, mirror = _lined(shift), _lined(turn), _lined(mirror)


# Cutting.
def _angle_in(s, a):
    """Travelled fraction at which an arc passes angle a, or None."""
    k = 1 if s[4] > 0 else -1
    t = ((a-s[3])*k) % (2*pi)
    if t > 2*pi-1e-9:
        t = 0.
    return t/abs(s[4]) if t <= abs(s[4])+1e-9 else None


def _meet(s, t):
    """Points on two segments, as the fraction along the first."""
    if s[0] == t[0] == "L":
        (x, y), (u, v) = s[1], s[2]
        (a, b), (c, d) = t[1], t[2]
        den = (u-x)*(d-b)-(v-y)*(c-a)
        if abs(den) < 1e-12:
            return []
        i = ((a-x)*(d-b)-(b-y)*(c-a))/den
        j = ((a-x)*(v-y)-(b-y)*(u-x))/den
        return [i] if -1e-9 <= i <= 1+1e-9 and -1e-9 <= j <= 1+1e-9 else []
    points = []
    if "L" in (s[0], t[0]):
        l, c = (s, t) if s[0] == "L" else (t, s)
        d = dist(l[1], l[2])
        u = _way(l, 0)
        w = c[1][0]-l[1][0], c[1][1]-l[1][1]
        along, off = w[0]*u[0]+w[1]*u[1], w[0]*u[1]-w[1]*u[0]
        if abs(off) < c[2]:
            h = sqrt(c[2]**2-off**2)
            points = [(l[1][0]+k*u[0], l[1][1]+k*u[1]) for k in (along-h, along+h) if -1e-9 <= k <= d+1e-9]
    else:
        d = dist(s[1], t[1])
        if 1e-9 < d < s[2]+t[2] and d > abs(s[2]-t[2]):
            k = acos((s[2]**2+d*d-t[2]**2)/(2*s[2]*d))
            a = atan2(t[1][1]-s[1][1], t[1][0]-s[1][0])
            points = [_at(s[1], s[2], a-k), _at(s[1], s[2], a+k)]
    out = []
    for p in points:
        if any(x[0] == "A" and _angle_in(x, atan2(p[1]-x[1][1], p[0]-x[1][0])) is None for x in (s, t)):
            continue
        out.append(dist(s[1], p)/dist(s[1], s[2]) if s[0] == "L" else
                   _angle_in(s, atan2(p[1]-s[1][1], p[0]-s[1][0])))
    return out


def _split(s, cuts):
    marks = [0.]+sorted(t for t in cuts if 1e-7 < t < 1-1e-7)+[1.]
    out = []
    for a, b in zip(marks, marks[1:]):
        if (b-a)*_length(s) < 1e-6:
            continue
        if s[0] == "L":
            (x, y), (u, v) = s[1], s[2]
            out.append(("L", (x+a*(u-x), y+a*(v-y)), (x+b*(u-x), y+b*(v-y))))
        else:
            out.append(("A", s[1], s[2], s[3]+a*s[4], (b-a)*s[4]))
    return out


def inside(shape, p):
    """Count what a ray to the right crosses. It runs a hair off the grid, so
    it never meets a joint."""
    x, y = p[0], p[1]+3.1e-8
    odd = False
    for loop in shape:
        for s in loop:
            if s[0] == "L":
                (a, b), (c, d) = s[1], s[2]
                if (b > y) != (d > y) and x < a+(y-b)*(c-a)/(d-b):
                    odd = not odd
            elif abs(y-s[1][1]) < s[2]:
                a = asin((y-s[1][1])/s[2])
                for t in (a, pi-a):
                    k = (t-s[3])*(1 if s[4] > 0 else -1) % (2*pi)
                    if k < abs(s[4]) and x < s[1][0]+s[2]*cos(t):
                        odd = not odd
    return odd


def _middle(s):
    return ((s[1][0]+s[2][0])/2, (s[1][1]+s[2][1])/2) if s[0] == "L" else _at(s[1], s[2], s[3]+s[4]/2)


def _pieces(a, b, keep_inside):
    edges = [t for loop in b for t in loop]
    return [piece for loop in a for s in loop
            for piece in _split(s, [t for e in edges for t in _meet(s, e)])
            if inside(b, _middle(piece)) == keep_inside]


def _stitch(pieces):
    loops, rest = [], list(pieces)
    while rest:
        run = [rest.pop(0)]
        while dist(last(run[-1]), first(run[0])) > 1e-5:
            i = min(range(len(rest)), key=lambda j: dist(last(run[-1]), first(rest[j])), default=None)
            if i is None or dist(last(run[-1]), first(rest[i])) > 1e-5:
                raise ValueError("edges of the two shapes lie on each other")
            run.append(rest.pop(i))
        loops.append(_wrap(run))
    return loops


@_lined
def cut(a, *tools):
    """What is left of a plate after the tools have gone through it."""
    for b in tools:
        a = _stitch(_pieces(a, b, False)+[_back(s) for s in _pieces(b, a, True)])
    return a


@_lined
def join(a, *others):
    for b in others:
        a = _stitch(_pieces(a, b, False)+_pieces(b, a, False))
    return a


@_lined
def common(a, b):
    return _stitch(_pieces(a, b, True)+_pieces(b, a, True))


def _cross(s, t, near):
    """Where two segments meet once both are carried on past their ends."""
    def whole(x):
        if x[0] == "A":
            return ("A", x[1], x[2], x[3]-(2*pi-abs(x[4]))/2*(1 if x[4] > 0 else -1), 2*pi if x[4] > 0 else -2*pi)
        u = _way(x, 0)
        return ("L", (x[1][0]-60*u[0], x[1][1]-60*u[1]), (x[2][0]+60*u[0], x[2][1]+60*u[1]))
    a, b = whole(s), whole(t)
    hits = [(a[1][0]+k*(a[2][0]-a[1][0]), a[1][1]+k*(a[2][1]-a[1][1])) if a[0] == "L" else _at(a[1], a[2], a[3]+k*a[4])
            for k in _meet(a, b)]
    return min(hits, key=lambda p: dist(p, near), default=None)


def _until(s, p, end):
    """The segment stopped (or started) at p, a point on its carrier."""
    if s[0] == "L":
        return ("L", s[1], p) if end else ("L", p, s[2])
    a, k = atan2(p[1]-s[1][1], p[0]-s[1][0]), 1 if s[4] > 0 else -1
    if end:
        t = ((a-s[3])*k) % (2*pi)
        return ("A", s[1], s[2], s[3], k*(t if t < 2*pi-1e-6 else 0))
    t = ((s[3]+s[4]-a)*k) % (2*pi)
    return ("A", s[1], s[2], a, k*(t if t < 2*pi-1e-6 else 0))


def _carry(s, d):
    """One edge moved outwards by d."""
    if s[0] == "L":
        u = _way(s, 0)
        return ("L", (s[1][0]+d*u[1], s[1][1]-d*u[0]), (s[2][0]+d*u[1], s[2][1]-d*u[0]))
    r = s[2]+(d if s[4] > 0 else -d)
    return ("A", s[1], r, s[3], s[4]) if r > 1e-6 else None


def almond(cx, cy, half, r, angle=0):
    """What two circles of radius r share: pointed, `half` long each way."""
    d = sqrt(r*r-half*half)
    return turn(common(disc(cx, cy-d, r), disc(cx, cy+d, r)), angle, (cx, cy))


def oval(cx, cy, half, flat, r, tall=0.):
    """A circle seen from the side: two arcs of radius flat, turned in at the ends by two of r.
    With `tall` it is the drum that stands under that face."""
    c = half-r
    d = sqrt((flat-r)**2-c*c)
    a = atan2(d, c)
    top, low = cy, cy+tall
    side = [[("L", (cx+half, top), (cx+half, low))], [("L", (cx-half, low), (cx-half, top))]] if tall else [[], []]
    return [[("A", (cx-c, top), r, pi, a), ("A", (cx, top+d), flat, pi+a, pi-2*a), ("A", (cx+c, top), r, -a, a), *side[0],
             ("A", (cx+c, low), r, 0., a), ("A", (cx, low-d), flat, a, pi-2*a), ("A", (cx-c, low), r, pi-a, a), *side[1]]]


def grow(shape, d=AIR):
    """Every edge moved outwards by d. Rounds keep their centres."""
    out = []
    for loop in shape:
        kept = [(s, _carry(s, d)) for s in loop]
        kept = [(s, t) for s, t in kept if t]
        if len(kept) == 1:
            out.append([kept[0][1]])
            continue
        new, n = [t for _, t in kept], len(kept)
        bridge = {}
        for i in range(n):
            j = (i+1) % n
            p, q = last(new[i]), first(new[j])
            if dist(p, q) < 1e-6:
                continue
            corner = last(kept[i][0])
            bend = _turn(_way(kept[i][0], 1), _way(kept[j][0], 0))
            if dist(corner, first(kept[j][0])) < 1e-6 and bend*d > 0:
                a = atan2(p[1]-corner[1], p[0]-corner[0])
                bridge[i] = ("A", corner, abs(d), a, bend)
                continue
            x = _cross(new[i], new[j], ((p[0]+q[0])/2, (p[1]+q[1])/2))
            if x is None:
                raise ValueError("a neck closes when it is moved")
            new[i], new[j] = _until(new[i], x, True), _until(new[j], x, False)
        out.append(_wrap([s for i in range(n) for s in ([new[i]]+([bridge[i]] if i in bridge else []))]))
    return out


def _fillet(s, t, r):
    """The largest circle of the ladder, r at most, that rounds the joint of s
    and t: its centre, radius, two contacts, bend, and what it takes of each."""
    bend = _turn(_way(s, 1), _way(t, 0))
    k = -1 if bend > 0 else 1
    while r >= .25-1e-9:
        a, b = _carry(s, k*r), _carry(t, k*r)
        o = _cross(a, b, last(s)) if a and b else None
        if o:
            ends = []
            for x in (s, t):
                if x[0] == "L":
                    u = _way(x, 0)
                    m = (o[0]-x[1][0])*u[0]+(o[1]-x[1][1])*u[1]
                    ends.append((x[1][0]+m*u[0], x[1][1]+m*u[1]))
                else:
                    ends.append(_at(x[1], x[2], atan2(o[1]-x[1][1], o[0]-x[1][0])))
            took = dist(ends[0], last(s)), dist(ends[1], first(t))
            if took[0] < _length(s) and took[1] < _length(t):
                return o, r, *ends, bend, took
        r -= .25
    raise ValueError(f"no room to ease the corner at {last(s)[0]:.2f},{last(s)[1]:.2f}")


@_lined
def ease(shape, r=EASE):
    """Take every hard corner off with one small circle, a sharper one with a larger."""
    out = []
    for loop in shape:
        loop = list(loop)
        n = len(loop)
        fillets = {}
        for i in range(n):
            s, t = loop[i], loop[(i+1) % n]
            bend = _turn(_way(s, 1), _way(t, 0))
            if n > 1 and abs(bend) >= .009:
                fillets[i] = _fillet(s, t, blunt(bend, r) if bend > 0 else r)
        # Two corners share the edge between them. The larger gives way.
        while True:
            tight = [i for i in range(n) if i in fillets and (i-1) % n in fillets
                     and fillets[i][5][0]+fillets[(i-1) % n][5][1] > _length(loop[i])+1e-6]
            if not tight:
                break
            i = max((tight[0], (tight[0]-1) % n), key=lambda i: fillets[i][1])
            fillets[i] = _fillet(loop[i], loop[(i+1) % n], fillets[i][1]-.25)
        new = list(loop)
        for i, (_, _, p, q, *_) in fillets.items():
            j = (i+1) % n
            new[i], new[j] = _until(new[i], p, True), _until(new[j], q, False)
        run = []
        for i in range(n):
            run.append(new[i])
            if i in fillets:
                o, size, p, q, bend, _ = fillets[i]
                a, b = atan2(p[1]-o[1], p[0]-o[0]), atan2(q[1]-o[1], q[0]-o[0])
                sweep = (b-a) % (2*pi)
                run.append(("A", o, size, a, sweep if bend > 0 else sweep-2*pi))
        out.append(_wrap(run))
    return out


def trim(points, shape):
    """The runs of an open or closed cubic chain that lie clear of a shape."""
    run = segments(points)
    edges = [t for loop in shape for t in loop]
    pieces = [p for s in run for p in _split(s, [t for e in edges for t in _meet(s, e)]) if not inside(shape, _middle(p))]
    runs = []
    for p in pieces:
        if runs and dist(last(runs[-1][-1]), first(p)) < 1e-6:
            runs[-1].append(p)
        else:
            runs.append([p])
    if len(runs) > 1 and dist(last(runs[-1][-1]), first(runs[0][0])) < 1e-6:
        runs[0] = runs.pop()+runs[0]
    return [rail(_merge(r)) for r in runs]


def rail(run, closed=False):
    """Segments as the cubic chain the generator encodes."""
    parts, p = [], first(run[0])
    for i, s in enumerate(run):
        if s[0] == "L":
            part = line(p, last(s))
        else:
            part = circle_arc(*s[1], s[2], degrees(s[3]), degrees(s[3]+s[4]))
            part[0] = p
        if closed and i == len(run)-1:
            part[-1] = first(run[0])
        parts.append(part)
        p = part[-1]
    return chain(*parts, closed=closed)


def plates(part, *shapes):
    """Some shapes as the ink of one moving part: a body is a solid run, a line is drawn with the pen."""
    out = []
    for shape in shapes:
        if isinstance(shape, Line) and shape.runs:
            out += [(kind, part, 0, pts) for kind, pts in shape.runs]
        else:
            out += [("P", part, 0, rail(loop, True)) for loop in inked(shape)]
    return tuple(out)


def sill(shape, w=None):
    """A plate cut out to an even line along its edge, for a mark that is a window."""
    return _weigh(w, lambda w: cut(shape, ease(grow(shape, -w), .25)))


def pen(*points, part=0):
    """A straight run of the pen, given by the points its axis passes."""
    return 'L', part, 0, list(points)


def fold(part, x, y, across, up, r=1.):
    """The turned-down corner of a sheet, as a line: from the wall at `up` round the point (x, y) to the wall at `across`.

    A solid fold is the darkest spot of its drawing. The line starts a unit or more before the sheet's cut corner does and
    not where the cut begins, so the white in the fold is no thin triangle: a disc of two units lies in it at
    the usual pen, and one of a unit and a quarter at the boldest.
    """
    return 'Q', part, 0, fillet_chain([(x, up), (x, y), (across, y)], [r])


def shell(part, shape):
    """The same loops as closed rails of the pen's weight."""
    return tuple(("V", part, 0, rail(loop, True)) for loop in shape)


def rails(part, runs):
    """Open pen lines, such as `trim` leaves."""
    return tuple(("U", part, 0, run) for run in runs)


def apart(shape):
    """The pieces of a shape without holes, each a shape of its own."""
    return [[loop] for loop in shape]
