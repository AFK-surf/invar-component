"""Development, Workspace drawings on the 16-unit grid.

Each rail is (kind, part, side or clearance, points). See KINDS in the compiler.
Arc angles are radians; constructions from icon_geom take degrees. Filled names
reuse their base outline.

Shared skeleton of this shard:
- graph nodes are rings of outer radius NODE; a connector is welded into a
  ring, ending WELD from its centre, so its cap sits in the ring's stroke and
  never reaches into the hole at any weight;
- free curves are cubic chains with uneven handles (slow start, fast finish);
- solid marks (stars, bars, the urgent tile) cut their counters as even-odd
  spots, one stroke width wide.
"""
from math import atan2, cos, degrees, dist, pi, sin, sqrt

import icon_cut as C
import icon_geom as G
from icon_cut import SLASH

NODE = 2.5
WELD = 2


def _p(x, y):
    return (round(x, 4), round(y, 4))


def arc(cx, cy, rx, ry, a0, a1, first=True):
    """Cubic chain of an elliptical arc, split into quarter turns at most."""
    steps = max(1, int(abs(a1 - a0) / (pi / 2) - 1e-9) + 1)
    out = [_p(cx + rx * cos(a0), cy + ry * sin(a0))] if first else []
    for i in range(steps):
        u = a0 + (a1 - a0) * i / steps
        v = a0 + (a1 - a0) * (i + 1) / steps
        h = 4 / 3 * (sin((v - u) / 2) / (1 + cos((v - u) / 2)))
        out += [
            _p(cx + rx * (cos(u) - h * sin(u)), cy + ry * (sin(u) + h * cos(u))),
            _p(cx + rx * (cos(v) + h * sin(v)), cy + ry * (sin(v) - h * cos(v))),
            _p(cx + rx * cos(v), cy + ry * sin(v)),
        ]
    return out


def seg(a, b):
    """A straight run written as a cubic, for mixing with curves."""
    return [_p(a[0] + (b[0] - a[0]) / 3, a[1] + (b[1] - a[1]) / 3),
            _p(a[0] + (b[0] - a[0]) * 2 / 3, a[1] + (b[1] - a[1]) * 2 / 3), _p(*b)]


def toward(a, b, d):
    """The point d along the way from a to b."""
    l = sqrt((b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2)
    return _p(a[0] + (b[0] - a[0]) * d / l, a[1] + (b[1] - a[1]) * d / l)


def joined(*pieces, closed=True):
    """Join circular pieces end to start, bridging any gap with a straight run."""
    runs = []
    for piece in pieces:
        if runs and dist(runs[-1][-1], piece[0]) > 1e-7:
            runs.append(G.line(runs[-1][-1], piece[0]))
        runs.append(piece)
    if closed and dist(runs[-1][-1], runs[0][0]) > 1e-7:
        runs.append(G.line(runs[-1][-1], runs[0][0]))
    return G.chain(*runs, closed=closed)


def star(x, y, cut, tip):
    """A four-point star cut by four equal circles, its points one small circle."""
    return G.four_circle_star(x, y, sqrt((cut + tip) ** 2 - tip * tip), tip)


def shell(points):
    return G.clockwise_shell(points)


def boxed(points, box=(1, 1, 15, 15)):
    """Scale a cubic chain uniformly about its centre so its curve fills the box."""
    xs, ys = [], []
    for i in range(0, len(points) - 3, 3):
        a, b, c, d = points[i:i + 4]
        for k in range(17):
            t = k / 16
            u = 1 - t
            xs.append(u ** 3 * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t ** 3 * d[0])
            ys.append(u ** 3 * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t ** 3 * d[1])
    f = min((box[2] - box[0]) / (max(xs) - min(xs)), (box[3] - box[1]) / (max(ys) - min(ys)))
    mx, my = (max(xs) + min(xs)) / 2, (max(ys) + min(ys)) / 2
    cx, cy = (box[0] + box[2]) / 2, (box[1] + box[3]) / 2
    return [(cx + (x - mx) * f, cy + (y - my) * f) for x, y in points]


def draw(add):
    add('chart-bar', 'tray',
        ('A', 0, 8, [(1, 1.75), (1, 15), (14.25, 15)]),
        ('L', 1, 0, [(5.25, 11), (5.25, 8.25)]),
        ('L', 2, 0, [(8.75, 11), (8.75, 2.75)]),
        ('L', 3, 0, [(12.25, 11), (12.25, 5.5)]),
    )
    add('chart-line', 'tray',
        ('A', 0, 8, [(1, 1.75), (1, 15), (14.25, 15)]),
        ('L', 1, 0, [(5, 10.25), (7.5, 6.25), (10, 9), (13.75, 3.5)]),
    )
    # A three-quarter disc and a smaller quarter pulled out along the
    # diagonal, both cut from true circles.
    def sector(c, r, a0, a1, f):
        """A slice whose two rim corners are eased by circles inside the rim."""
        run = (r - f) ** 2 - f * f
        lean = degrees(atan2(f, sqrt(run)))
        return G.belt((*c, r), (*G.polar(*c, r - f, a1 - lean), f), (*c, 0) if a1 - a0 > 180 else
                      (*G.polar(*c, f * sqrt(2), (a0 + a1) / 2), f), (*G.polar(*c, r - f, a0 + lean), f))
    add('hash', 'square',
        ('L', 0, 0, [(6, 1.75), (4, 14.25)]),
        ('L', 0, 0, [(12, 1.75), (10, 14.25)]),
        ('L', 0, 0, [(1.75, 4.75), (14.25, 4.75)]),
        ('L', 0, 0, [(1.75, 11.25), (14.25, 11.25)]),
    )
    add('code', 'tray',
        ('L', 0, 0, [(5, 4.25), (1.75, 8), (5, 11.75)]),
        ('L', 1, 0, [(11, 4.25), (14.25, 8), (11, 11.75)]),
    )
    add('terminal', 'tray',
        ('B', 0, 11, [(1, 2), (15, 2), (15, 14), (1, 14)]),
        ('G', 0, 0, [(5, 6.5), (6.5, 8), (5, 9.5)]),
        ('G', 1, 0, [(9, 9.5), (11, 9.5)]),
        pivots=[(8, 8), (10, 9.5)],
    )
    # A shell, a head and three pairs of legs, all in the pen. The head is an
    # arch on the shell: solid, it was the darkest spot of a column and ran
    # together with the front legs, and with feelers in its place the bug was
    # a tick. The arch is a circle as far as the shell, with a unit of
    # white in it: with straight sides it was a padlock. The legs spread as they go out, or their whites close with a
    # heavy pen.
    back = C.round_((8, 9.25, 4), (8, 11, 4))
    limbs = [('L', part, 0, [(8 + s * a, y), (8 + s * 6.25, z)]) for part, s in ((1, -1), (2, 1))
             for a, y, z in ((3.5, 7.75, 5.75), (3.75, 10.25, 10.25), (3.5, 12.75, 14.25))]
    face = ('U', 0, 0, G.circle_arc(8, 5, 2.25, 158, 382))
    add('bug', 'square', *C.shell(0, back), face, *limbs,
        solid=(*C.plates(0, C.ease(C.cut(back, C.bar((8, 8.5), (8, 16))), .25)), face, *limbs))
    # Git family: rings of one size at the corners of a square, every
    # connector welded into the rings it joins, so nothing hangs loose. The
    # branch leaves the trunk half way: the white over it is the white under
    # it. A frame wider than it is high gives an arrow more air, but in a
    # column these were wider than every icon over and under them.
    near, far = 3.75, 12.25
    a, b, c, d = (near, near), (far, near), (near, far), (far, far)
    TRUNK = ('L', 0, 0, [(near, near + WELD), (near, far - WELD)])
    add('git-branch', 'square',
        ('C', 1, 0, [a, (NODE, 0)]),
        ('C', 0, 0, [c, (NODE, 0)]),
        ('C', 2, 0, [b, (NODE, 0)]),
        TRUNK,
        ('U', 0, 0, G.fillet_chain([(far, near + WELD), (far, 7.75), (near, 7.75)], [2.0])),
    )
    # The request: the head on the right rises from its commit and turns
    # back towards the branch it targets, ending in an open arrow.
    pr = (
        ('C', 0, 0, [a, (NODE, 0)]),
        ('C', 0, 0, [c, (NODE, 0)]),
        TRUNK,
        ('C', 0, 0, [d, (NODE, 0)]),
        # Its tip stands level with the middle of the ring it asks for, and its arms end a unit from the line behind them.
        ('U', 0, 0, G.fillet_chain([(far, far - WELD), (far, near), (8.65, near)], [1.5])),
        ('L', 0, 0, G.arrowhead((7.75, near), 180, 2.25)),
    )
    # Two names, one drawing, so they move alike as well.
    for name in ('git-pull-request', 'git-pr'):
        add(name, 'square', *((k, (1 if i == 0 else 2) if k == 'C' else part, side, pts)
                              for i, (k, part, side, pts) in enumerate(pr)))
    add('workflow', 'square',
        ('B', 0, 8, [(1, 1), (6.5, 1), (6.5, 6.5), (1, 6.5)]),
        ('B', 0, 8, [(9.5, 9.5), (15, 9.5), (15, 15), (9.5, 15)]),
        ('U', 1, 0, G.fillet_chain([(3.75, 6), (3.75, 12.25), (10, 12.25)], [2.0])),
    )
    add('network', 'square',
        ('K', 0, 0, [(8, 2.75), (1.75, 0)]),
        ('L', 0, 0, [(8, 2.75), (8, 8)]),
        ('U', 0, 0, G.fillet_chain([(2.75, 13.25), (2.75, 8), (13.25, 8), (13.25, 13.25)], [1.75, 1.75])),
        ('K', 0, 0, [(2.75, 13.25), (1.75, 0)]),
        ('K', 0, 0, [(13.25, 13.25), (1.75, 0)]),
    )
    add('bot', 'square',
        ('B', 0, 14, [(2, 5), (14, 5), (15, 15), (1, 15)]),
        ('L', 0, 0, [(8, 5), (8, 2.25)]),
        ('K', 0, 0, [(8, 2.25), (1.25, 0)]),
        ('K', 1, 0, [(5.75, 10), (1.25, 0)]),
        ('K', 2, 0, [(10.25, 10), (1.25, 0)]),
        pivots=[(8, 8), (5.75, 10), (10.25, 10)],
    )
    # Two hemispheres, each four circles joined where they cross, mirrored
    # about the seam; one concentric fold in the middle of each half.
    def brain():
        half = [(10.25, 3.75, 2.75), (11.75, 8, 3.25), (10.25, 12.25, 2.75)]
        lobes = half + [(16 - x, y, r) for x, y, r in reversed(half)]
        out = []
        for a, b in zip(lobes, lobes[1:] + lobes[:1]):
            out += [a, (*G.valley(a[:2], a[2], b[:2], b[2], 0.5, -1), -0.5)]
        return G.belt(*out)
    add('brain', 'square',
        ('V', 0, 0, brain()),
        ('G', 0, 0, [(8, 2.75), (8, 13.25)]),
        ('Q', 0, 0, G.circle_arc(4.25, 9.25, 1.25, -90, 0)),
        ('Q', 0, 0, G.circle_arc(11.75, 9.25, 1.25, 180, 270)),
    )
    # Two pins a side. The die is one solid square: a ring there has no core. It is two pens wide and leaves as much air
    # round it as the frame is thick with a heavy pen: a wider one and its frame ran into a knot.
    add('cpu', 'square',
        ('B', 0, 10, [(3, 3), (13, 3), (13, 13), (3, 13)]),
        ('P', 1, 0, shell(G.fillet_chain([(6.5, 6.5), (9.5, 6.5), (9.5, 9.5), (6.5, 9.5)], .75, closed=True))),
        *[('L', 0, 0, p) for q in (6, 10) for p in (
            [(q, 1.75), (q, 3)], [(q, 14.25), (q, 13)], [(1.75, q), (3, q)], [(14.25, q), (13, q)])],
    )
    # A forged open-end spanner: a circular head with a round-bottomed jaw
    # slot at 45 degrees and a stadium handle, one closed outline.
    def wrench(head=5, grip=2.25, jaw=2, tip=1, neck=1.5, deep=2.5):
        """A shallow jaw, so the white of the grip runs into the head without a needle on either side."""
        side = [((head - tip) ** 2 - (jaw + tip) ** 2) ** 0.5, jaw + tip]
        fork = -((head + neck) ** 2 - (grip + neck) ** 2) ** 0.5
        wheels = [(0, 0, head), (fork, grip + neck, -neck), (-7.5 * sqrt(2), 0, grip), (fork, -grip - neck, -neck),
                  (0, 0, head), (side[0], -side[1], tip), (deep, 0, -jaw), (*side, tip)]
        u = 1 / sqrt(2)
        return G.belt(*[(10 + (x + y) * u, 6 + (y - x) * u, r) for x, y, r in wheels])
    # It turns about its head, which holds the nut.
    add('wrench', 'square', ('V', 0, 0, wrench()), pivots=[(10, 6)])
    # One square piece, left and bottom edges straight, a round tab from
    # the middle of the top and of the right edge, each standing a little
    # proud so its neck reads; corners all on one radius. The tabs sit left of and below the middle of their edges, so
    # the corner between them is a corner like the others and not a step.
    def puzzle(edge=4, tab=2, neck=0.75, mid=6, corner=2):
        # A neck wheel rests on the edge and touches the tab from outside.
        reach = ((tab + neck) ** 2 - (edge - neck - 1 - tab) ** 2) ** 0.5
        top = [(mid - reach, edge - neck, -neck), (mid, 1 + tab, tab), (mid + reach, edge - neck, -neck)]
        side = [(16 - y, 16 - x, r) for x, y, r in reversed(top)]
        left, right, over, under = 1 + corner, 16 - edge - corner, edge + corner, 15 - corner
        return G.belt((left, over, corner), *top, (right, over, corner), *side, (right, under, corner), (left, under, corner))
    add('puzzle', 'square',
        ('V', 0, 0, puzzle()),
    )
    add('sparkles', 'square',
        ('V', 0, 0, shell(star(6.75, 9, 5, 0.75))),
        ('P', 1, 0, shell(star(12.75, 3.25, 2, 0.5))),
        pivots=[(6.75, 9), (12.75, 3.25)],
    )
    # Each wave is held to its declared width, square ends included. Dot and
    # waves stand evenly apart.
    wifi = (
        ('E', 0, 14, [(8, 11.75), (8.75, 8.75), (-0.778 * pi, 0.556 * pi)]),
        ('E', 0, 8, [(8, 11.75), (5, 5), (-0.778 * pi, 0.556 * pi)]),
        ('K', 0, 0, [(8, 11.75), (1.25, 0)]),
    )
    add('wifi', 'strip', *wifi)
    add('bluetooth', 'narrow',
        # Two runs that never cross themselves, so a mitred outline stays solid.
        ('L', 0, 0, [(3.75, 4.5), (12, 11.25), (8, 14.25), (8, 8)]),
        ('L', 0, 0, [(8, 8), (8, 1.75), (12, 4.75), (3.75, 11.5)]),
    )
    # Two waves open at the bottom around a source point, and the device
    # below them in the opening.
    add('airdrop', 'disc',
        ('E', 1, 0, [(8, 8), (4.25, 4.25), (0.75 * pi, 1.5 * pi)]),
        ('E', 2, 0, [(8, 8), (7, 7), (0.75 * pi, 1.5 * pi)]),
        ('K', 0, 0, [(8, 8), (1.25, 0)]),
        ('P', 0, 0, shell(G.belt((8, 12, 0.5), (10, 14.5, 0.5), (6, 14.5, 0.5)))),
    )
    # One trunk between two commits; the branch leaves the upper commit at
    # 45 degrees and turns on a circle into the commit on the right.
    add('git-merge', 'square',
        ('C', 1, 0, [a, (NODE, 0)]),
        ('C', 0, 0, [c, (NODE, 0)]),
        ('C', 2, 0, [(far, 8), (NODE, 0)]),
        TRUNK,
        ('U', 0, 0, G.fillet_chain([toward(a, (8, 8), WELD), (8, 8), (far - WELD, 8)], [3.0])),
    )
    add('git-commit', 'strip',
        ('C', 0, 0, [(8, 8), (2.5, 0)]),
        ('L', 0, 0, [(1.75, 8), (8 - 2.0, 8)]),
        ('L', 0, 0, [(8 + 2.0, 8), (14.25, 8)]),
    )
    add('diff', 'upright',
        ('L', 0, 0, [(8, 1.75), (8, 8.75)]),
        ('L', 0, 0, [(4.5, 5.25), (11.5, 5.25)]),
        ('L', 0, 0, [(4.5, 14.25), (11.5, 14.25)]),
    )
    add('sparkle-wand', 'square',
        ('L', 0, 0, [(1.75, 14.25), (8.25, 7.75)]),
        ('P', 1, 0, shell(star(11.25, 4.75, 3, 0.5))),
        ('P', 2, 0, shell(star(4, 3.25, 1.5, 0.5))),
        pivots=[(8, 8), (11.25, 4.75), (4, 3.25)],
    )
    # The inner wave is wider than in `wifi`, so the white between it and the
    # strike stays open.
    add('wifi-off', 'strip',
        # Each wave runs from the strike to its right end: what was left of it was a crumb.
        ('E', 0, 0, [(8, 11.75), (8.75, 8.75), (-0.63 * pi, 0.408 * pi)]),
        ('E', 0, 0, [(8, 11.75), (6, 6), (-0.581 * pi, 0.359 * pi)]),
        ('K', 0, 0, [(8, 12.25), (1.25, 0)]),
        ('Z', *SLASH[1:]),
    )
    add('code-xml', 'tray',
        ('L', 0, 0, [(4.25, 5), (1.75, 8), (4.25, 11)]),
        ('L', 1, 0, [(11.75, 5), (14.25, 8), (11.75, 11)]),
        ('L', 2, 0, [(9.4, 3.25), (6.6, 12.75)]),
    )
    add('brackets', 'tray',
        ('A', 0, 8, [(5, 1.25), (1.5, 1.25), (1.5, 14.75), (5, 14.75)]),
        ('A', 1, 8, [(11, 14.75), (14.5, 14.75), (14.5, 1.25), (11, 1.25)]),
    )

    def brace(k):
        x = lambda v: 8 + k * (v - 8)
        def arc(cx, cy, r, a0, a1):
            return G.circle_arc(x(cx), cy, r, a0 if k > 0 else 180 - a0, a1 if k > 0 else 180 - a1)
        lip = 2 * sin(pi / 3)
        return joined(G.line((x(5.25), 2), (x(4.25), 2)), arc(4.25, 3.5, 1.5, 270, 180),
                      arc(0.75, 8 - lip, 2, 0, 60), arc(0.75, 8 + lip, 2, -60, 0),
                      arc(4.25, 12.5, 1.5, 180, 90), G.line((x(4.25), 14), (x(5.25), 14)), closed=False)
    add('braces', 'tray',
        ('U', 0, 0, brace(1)),
        ('U', 1, 0, brace(-1)),
    )
    add('variable', 'tray',
        ('E', 0, 0, [(8, 8), (7, 7), (0.75 * pi, 0.5 * pi)]),
        ('E', 1, 0, [(8, 8), (7, 7), (-0.25 * pi, 0.5 * pi)]),
        ('L', 2, 0, [(5.75, 5.75), (10.25, 10.25)]),
        ('L', 2, 0, [(5.75, 10.25), (10.25, 5.75)]),
    )
    def merge_arm(side):
        c = (8 - side * 3, 7.5)
        a0, a1 = (0, 45) if side > 0 else (180, 135)
        bend = G.circle_arc(*c, 3, a0, a1)
        end = bend[-1]
        k = 14.25 - end[1]
        return joined(bend, G.line(end, (end[0] - side * k, 14.25)), closed=False)
    add('merge', 'square',
        ('L', 0, 0, [(8, 2.65), (8, 7.5)]),
        ('L', 0, 0, G.arrowhead((8, 1.75), -90)),
        ('U', 0, 0, merge_arm(1)),
        ('U', 0, 0, merge_arm(-1)),
    )
    # The plus takes the place and the size of the second commit.
    add('branch-plus', 'square',
        ('C', 0, 0, [a, (NODE, 0)]),
        ('C', 0, 0, [c, (NODE, 0)]),
        TRUNK,
        ('U', 0, 0, G.fillet_chain([(near, 8.25), (far, 8.25), (far, 7.25)], [1.0])),
        ('L', 1, 0, [(far - 1.5, 3.25), (far + 1.5, 3.25)]),
        ('L', 1, 0, [(far, 1.75), (far, 4.75)]),
        pivots=[(8, 8), (far, 3.25)],
    )
    add('network-off', 'square',
        ('K', 0, 0, [(8, 2.75), (1.75, 0)]),
        ('L', 0, 0, [(8, 2.75), (8, 8)]),
        # The line is the one of `network`, taken back as far as the bend.
        ('U', 0, 0, [*G.fillet_chain([(2.75, 13.25), (2.75, 8), (11.5, 8)], [1.75]), *arc(11.5, 9.75, 1.75, 1.75, -pi / 2, -pi * .22, first=False)]),
        ('K', 0, 0, [(2.75, 13.25), (1.75, 0)]),
        ('L', 1, 0, [(10.75, 10.75), (14.25, 14.25)]),
        ('L', 1, 0, [(10.75, 14.25), (14.25, 10.75)]),
    )
    # Three columns hung from one top line, each its own part. They are lines
    # of the pen, as in `list`, with which the board shares a switch: a third
    # thicker they made it the bold one of the two. The short ones end two units
    # apart, so that the board does not hang from its upper half.
    add('kanban', 'square', *[C.pen((x, 2.25), (x, y), part=i) for i, (x, y) in enumerate(((2.25, 13.75), (8, 9.75), (13.75, 11.75)))])
    # Not started: the ring alone in eight dashes, the count and the share of a
    # list's own mark. The air between two is a pen and a quarter wide.
    add('backlog', 'disc', *[
        ('E', 0, 0, [(8, 8), (7, 7), (q * pi / 4 - 0.125, 0.25)]) for q in range(8)
    ])
    # A centre dot tells the cycle from refresh.
    add('cycle', 'disc',
        *[('U', 0, 0, arc) for arc in G.chase()[0]],
        *[('S', 0, 0, head) for head in G.chase()[1]],
        ('K', 0, 0, [(8, 8), (1.0, 0)]),
    )
    # A funnel narrowing to a spout, and what passes through below it.
    add('triage', 'tray',
        ('B', 0, 5, [(1, 1.5), (15, 1.5), (9.1, 8), (9.1, 10.5), (6.9, 10.5), (6.9, 8)]),
        ('K', 1, 0, [(8, 13.5), (1.0, 0)]),
    )
    # A ticket: notched at both ends, a punched hole at its centre.
    def ticket(corner=2.5, notch=1.75, lip=0.75, top=2.25):
        side = []
        for y in (-1, 1):
            side.append((15 - lip, 8 + y * sqrt((notch + lip) ** 2 - lip ** 2), lip))
        right = [(15 - corner, top + corner, corner), side[0], (15, 8, -notch), side[1], (15 - corner, 16 - top - corner, corner)]
        return shell(G.belt(*right, *[(16 - x, 16 - y, r) for x, y, r in right]))
    # A ticket: one notch at each end and the line it tears along.
    add('issue', 'tray',
        ('V', 0, 0, ticket()),
        ('K', 1, 0, [(8, 8), (1.5, 0)]),
    )
    # Priority: one baseline, one column width, even steps. An idle step
    # keeps its slot as a low stub on the baseline. The same twelve units the
    # list's own mark has: columns as tall as the box are the loudest of a menu.
    cols = (3, 8, 13)
    tops = (7.5, 4.5, 1.5)

    def slab(x, top):
        return shell(G.fillet_chain([(x - 1.5, top), (x + 1.5, top), (x + 1.5, 13.5), (x - 1.5, 13.5)], 1, closed=True))

    def column(i):
        return ('P', 0, 0, slab(cols[i], tops[i]))

    def idle(i):
        return ('P', 0, 0, slab(cols[i], 11))
    # Urgent: a bold exclamation in the rounded diamond shared with the
    # checkpoint, so it never reads as a square stop.
    add('priority-urgent', 'square',
        ('B', 0, 9, [(8, 1), (15, 8), (8, 15), (1, 8)]),
        ('P', 0, 0, shell(G.stadium((8, 5.625), (8, 7.625), 0.75))),
        ('K', 0, 0, [(8, 10.25), (1, 0)]),
    )
    add('priority-high', 'square', column(0), column(1), column(2))
    add('priority-medium', 'square', column(0), column(1), idle(2))
    add('priority-low', 'square', column(0), idle(1), idle(2))
    # None set: a dash in each column's place, on the middle of the square.
    add('priority-none', 'square', *(('L', 0, 0, [(x - 0.75, 8), (x + 0.75, 8)]) for x in cols))
    # A box seen from the front and above: three edges meet in a Y; filled,
    # they become the grooves between its three faces. Each groove stops
    # where a heavier stroke would carry it past the silhouette.
    # The bare box. A package is the same box with its tape.
    add('project', 'square',
        ('B', 0, 7, [(8, 1), (14.5, 4.5), (14.5, 11.5), (8, 15), (1.5, 11.5), (1.5, 4.5)]),
        ('G', 0, 0, [(3.125, 5.375), (8, 8), (12.875, 5.375)]),
        ('G', 0, 0, [(8, 8), (8, 13.75)]),
    )
    # An office block: two rows of three windows and an arched door cut
    # into its base.
    # An office block: two pairs of windows over an open door.
    # A tower and the wing beside it. Its floors are the only marks. The wing's
    # ground line runs on under the tower and fills the notch at its round corner.
    add('workspace', 'upright',
        ('B', 0, 8, [(1.5, 1), (10, 1), (10, 15), (1.5, 15)]),
        ('A', 0, 8, [(9.25, 6.5), (14.5, 6.5), (14.5, 15), (5, 15)]),
        *[('G', 0, 0, [(5, y), (6.5, y)]) for y in (5.75, 10.25)],
        solid=(('B', 0, 8, [(1.5, 1), (9, 1), (9, 15), (1.5, 15)]),
               ('B', 0, 6, [(10, 6.5), (14.5, 6.5), (14.5, 15), (10, 15)]),
               *[('G', 0, 0, [(4.625, y), (6.125, y)]) for y in (5.75, 10.25)]),
    )
    # A team of three on the same bones as the single figure: a round head
    # over an open shoulder arch (seven points: feet, shoulders, crown);
    # the two behind show a smaller round head and an open outer shoulder,
    # a clear gap from the one in front. The front shoulders close along the
    # outside of the stroke when filled.
    def arch(left, right, top=8.75, base=14.25):
        mid, w = (left + right) / 2, (right - left) / 2
        return joined(G.line((left, base), (left, top + w)), G.circle_arc(mid, top + w, w, 180, 360),
                      G.line((right, top + w), (right, base)), closed=False)
    # The one in front whole, one each side showing a head and an outer shoulder.
    # The one in front whole; beside them a head and the outer shoulder each.
    add('team', 'square',
        ('K', 1, 0, [(8, 3.5), (2.5, 0)]),
        ('F', 0, 0, joined(G.line((4.75, 14.25), (4.75, 11.75)), G.circle_arc(8, 11.75, 3.25, 180, 360), G.line((11.25, 11.75), (11.25, 14.25)), closed=False)),
        ('K', 2, 0, [(3, 6.5), (1.75, 0)]),
        ('K', 3, 0, [(13, 6.5), (1.75, 0)]),
        ('T', 0, 0, joined(G.line((1.75, 14.25), (1.75, 12.25)), G.circle_arc(3.75, 12.25, 2, 180, 230), closed=False)),
        ('T', 0, 0, joined(G.circle_arc(12.25, 12.25, 2, 310, 360), G.line((14.25, 12.25), (14.25, 14.25)), closed=False)),
    )
    add('target', 'disc',
        ('C', 0, 0, [(8, 8), (5.5, 0)]),
        ('K', 0, 0, [(8, 8), (1.5, 0)]),
        ('L', 0, 0, [(8, 1.75), (8, 3.25)]),
        ('L', 0, 0, [(8, 14.25), (8, 12.75)]),
        ('L', 0, 0, [(1.75, 8), (3.25, 8)]),
        ('L', 0, 0, [(14.25, 8), (12.75, 8)]),
    )
    add('sprint', 'tray',
        ('L', 1, 0, [(5.75, 8), (13.35, 8)]),
        ('L', 1, 0, G.arrowhead((14.25, 8), 0, 3)),
        ('L', 0, 0, [(1.75, 5.25), (5.25, 5.25)]),
        ('L', 0, 0, [(2.75, 10.75), (6.5, 10.75)]),
    )
    # A diamond with the tick centred inside it, a clear gap all round.
    add('checkpoint', 'square',
        ('B', 0, 9, [(8, 1), (15, 8), (8, 15), (1, 8)]),
        ('G', 1, 0, [(5.875, 8.25), (7.375, 9.75), (9.875, 6.75)]),
    )
    add('diamond', 'square',
        ('B', 0, 9, [(8, 1), (15, 8), (8, 15), (1, 8)]),
    )
    # From one end to the other by two even turns.
    add('route', 'square',
        ('C', 0, 0, [(3.5, 12.5), (NODE, 0)]),
        ('C', 0, 0, [(12.5, 3.5), (NODE, 0)]),
        ('U', 1, 0, joined(G.line((5.5, 12.5), (12, 12.5)), G.circle_arc(12, 10.25, 2.25, 90, -90),
                           G.line((12, 8), (4, 8)), G.circle_arc(4, 5.75, 2.25, 90, 270),
                           G.line((4, 3.5), (10.5, 3.5)), closed=False)),
        pivots=[(3.5, 12.5), (12.5, 3.5)],
    )
