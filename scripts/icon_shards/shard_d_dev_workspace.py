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
from math import asin, atan2, cos, degrees, dist, pi, sin, sqrt

import icon_geom as G

NODE = 2.25
WELD = 1.75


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


def chevron_at(tip, heading, leg, spread):
    """Open chevron whose tip points along heading (radians)."""
    back = heading + pi
    return [_p(tip[0] + leg * cos(back + spread), tip[1] + leg * sin(back + spread)), _p(*tip),
            _p(tip[0] + leg * cos(back - spread), tip[1] + leg * sin(back - spread))]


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
        ('L', 2, 0, [(9, 11), (9, 2.75)]),
        ('L', 3, 0, [(12.75, 11), (12.75, 5.5)]),
    )
    add('chart-line', 'tray',
        ('A', 0, 8, [(1, 1.75), (1, 15), (14.25, 15)]),
        ('L', 1, 0, [(5, 10.25), (7.5, 6.25), (10, 9), (13.75, 3.5)]),
    )
    # A three-quarter disc and a smaller quarter pulled out along the
    # diagonal, both cut from true circles.
    def sector(c, r, a0, a1):
        bend = G.circle_arc(*c, r, a0, a1)
        return shell(joined(G.line(c, bend[0]), bend, G.line(bend[-1], c)))
    add('chart-pie', 'disc',
        ('V', 0, 0, sector((7.5, 8.5), 6.5, 0, 270)),
        ('V', 0, 0, sector((9.5, 6.5), 5.5, 270, 360)),
    )
    add('hash', 'square',
        ('L', 0, 0, [(6, 1.75), (4, 14.25)]),
        ('L', 0, 0, [(12, 1.75), (10, 14.25)]),
        ('L', 0, 0, [(1.75, 5), (14.25, 5)]),
        ('L', 0, 0, [(1.75, 11), (14.25, 11)]),
    )
    add('code', 'tray',
        ('L', 0, 0, [(5, 4.25), (1.75, 8), (5, 11.75)]),
        ('L', 1, 0, [(11, 4.25), (14.25, 8), (11, 11.75)]),
    )
    add('terminal', 'tray',
        ('B', 0, 11, [(1, 2), (15, 2), (15, 14), (1, 14)]),
        ('G', 0, 0, [(5.5, 6.5), (7, 8), (5.5, 9.5)]),
        ('G', 1, 0, [(9.25, 9.5), (11.25, 9.5)]),
        pivots=[(8, 8), (10.25, 9.5)],
    )
    # Body, head and legs. A seam down the back and feelers were four more
    # strokes in a 7-unit shell.
    add('bug', 'square',
        ('V', 0, 0, shell(G.stadium((8, 9.5), (8, 11), 4))),
        ('P', 0, 0, shell(joined(G.circle_arc(8, 5.5, 3, 180, 360)))),
        ('L', 0, 0, [(4.25, 8.25), (1.75, 6.5)]),
        ('L', 0, 0, [(4.25, 10.75), (1.75, 10.75)]),
        ('L', 0, 0, [(4.75, 12.75), (2.5, 14.25)]),
        ('L', 0, 0, [(11.75, 8.25), (14.25, 6.5)]),
        ('L', 0, 0, [(11.75, 10.75), (14.25, 10.75)]),
        ('L', 0, 0, [(11.25, 12.75), (13.5, 14.25)]),
    )
    # Git family: rings at the corners of the 14 frame, every connector
    # welded into the rings it joins, so each drawing is one piece.
    a, b, c, d = (3.25, 3.25), (12.75, 3.25), (3.25, 12.75), (12.75, 12.75)
    TRUNK = ('L', 0, 0, [(3.25, 3.25 + WELD), (3.25, 12.75 - WELD)])
    add('git-branch', 'square',
        ('C', 1, 0, [a, (NODE, 0)]),
        ('C', 0, 0, [c, (NODE, 0)]),
        ('C', 2, 0, [b, (NODE, 0)]),
        TRUNK,
        ('U', 0, 0, G.fillet_chain([(12.75, 3.25 + WELD), (12.75, 9.25), (3.25, 9.25)], [2.0])),
    )
    # The request: the head on the right rises from its commit and turns
    # back towards the branch it targets, ending in an open arrow.
    pr = (
        ('C', 0, 0, [a, (NODE, 0)]),
        ('C', 0, 0, [c, (NODE, 0)]),
        TRUNK,
        ('C', 0, 0, [d, (NODE, 0)]),
        ('U', 0, 0, G.fillet_chain([(12.75, 12.75 - WELD), (12.75, 3.25), (7.5, 3.25)], [2.0])),
        ('L', 0, 0, chevron_at((7.5, 3.25), pi, 2.25, pi / 4)),
    )
    # Two names, one drawing, so they move alike as well.
    for name in ('git-pull-request', 'git-pr'):
        add(name, 'square', *((k, (1 if i == 0 else 2) if k == 'C' else part, side, pts)
                              for i, (k, part, side, pts) in enumerate(pr)))
    add('workflow', 'square',
        ('B', 0, 8, [(1, 1), (6.5, 1), (6.5, 6.5), (1, 6.5)]),
        ('B', 0, 8, [(9.5, 9.5), (15, 9.5), (15, 15), (9.5, 15)]),
        ('U', 0, 0, G.fillet_chain([(3.75, 6), (3.75, 12.25), (10, 12.25)], [2.0])),
    )
    add('network', 'square',
        ('K', 0, 0, [(8, 2.75), (1.75, 0)]),
        ('L', 0, 0, [(8, 2.75), (8, 8)]),
        ('U', 0, 0, G.fillet_chain([(2.75, 13.25), (2.75, 8), (13.25, 8), (13.25, 13.25)], [1.75, 1.75])),
        ('K', 0, 0, [(2.75, 13.25), (1.75, 0)]),
        ('K', 0, 0, [(13.25, 13.25), (1.75, 0)]),
    )
    add('bot', 'square',
        ('B', 0, 14, [(2, 4.75), (14, 4.75), (15, 15), (1, 15)]),
        ('L', 0, 0, [(8, 4.75), (8, 2.25)]),
        ('K', 0, 0, [(8, 2.25), (1.25, 0)]),
        ('K', 1, 0, [(5.25, 9.875), (1.25, 0)]),
        ('K', 2, 0, [(10.75, 9.875), (1.25, 0)]),
        pivots=[(8, 8), (5.25, 9.875), (10.75, 9.875)],
    )
    # Two hemispheres, each four circles joined where they cross, mirrored
    # about the seam; one concentric fold in each half.
    def brain():
        circles = [((10.35, 3.55), 2.55), ((11.65, 6.65), 3.35), ((11.75, 10.1), 3.05), ((10.4, 12.2), 2.8)]
        joins = [(8, 3.55 - sqrt(2.55 ** 2 - 2.35 ** 2))]
        for (a, r), (b, q) in zip(circles, circles[1:]):
            joins.append(G.circle_circle_intersect(a, r, b, q, -1)[0])
        joins.append((8, 12.2 + sqrt(2.8 ** 2 - 2.4 ** 2)))
        parts = []
        for (c, r), u, v in zip(circles, joins, joins[1:]):
            t = G.bearing(c, u)
            parts.append(G.circle_arc(*c, r, t, t + (G.bearing(c, v) - t) % 360))
        half = G.chain(*parts)
        return shell(joined(half, [(16 - x, y) for x, y in reversed(half)]))
    add('brain', 'square',
        ('V', 0, 0, brain()),
        ('G', 0, 0, [(8, 2.5), (8, 13.5)]),
        ('Q', 0, 0, G.circle_arc(3.5, 9.75, 1.75, -90, 0)),
        ('Q', 0, 0, G.circle_arc(12.5, 9.75, 1.75, 180, 270)),
    )
    # Two pins a side. The die is one solid square: a ring there has no core.
    add('cpu', 'square',
        ('B', 0, 10, [(3, 3), (13, 3), (13, 13), (3, 13)]),
        ('P', 1, 0, shell(G.fillet_chain([(6.25, 6.25), (9.75, 6.25), (9.75, 9.75), (6.25, 9.75)], 1, closed=True))),
        *[('L', 0, 0, p) for q in (6, 10) for p in (
            [(q, 1.75), (q, 3)], [(q, 14.25), (q, 13)], [(1.75, q), (3, q)], [(14.25, q), (13, q)])],
    )
    # A forged open-end spanner: a circular head with a round-bottomed jaw
    # slot at 45 degrees and a stadium handle, one closed outline.
    def wrench():
        r, w, slot = 4.8, 2.2, 1.9
        a, b = degrees(asin(w / r)), degrees(asin(slot / r))
        out = joined(G.circle_arc(4.1, 0, r, -b, -180 + a), G.circle_arc(-6.35, 0, w, -90, -270),
                     G.circle_arc(4.1, 0, r, 180 - a, b), G.circle_arc(4.25, 0, slot, 90, 270))
        return shell(boxed([(7.8 + (x + y) / sqrt(2), 8.2 + (y - x) / sqrt(2)) for x, y in out]))
    add('wrench', 'square',
        ('V', 0, 0, wrench()),
    )
    # One square piece, left and bottom edges straight, a round tab from
    # the middle of the top and of the right edge, each standing a little
    # proud so its neck reads; corners all on one radius.
    def puzzle(out=0.4, r=2.35):
        ey, ex = 1 + r + out, 15 - r - out
        top, right = ((1 + ex) / 2, ey - out), (ex + out, (ey + 15) / 2)
        t0 = degrees(atan2(out, -sqrt(r * r - out * out)))
        r0 = degrees(atan2(-sqrt(r * r - out * out), -out))
        return shell(joined(G.circle_arc(3.25, ey + 2.25, 2.25, 180, 270), G.circle_arc(*top, r, t0, 540 - t0),
                            G.circle_arc(ex - 1.35, ey + 1.35, 1.35, -90, 0), G.circle_arc(*right, r, r0, -r0),
                            G.circle_arc(ex - 1.5, 13.5, 1.5, 0, 90), G.circle_arc(3.25, 12.75, 2.25, 90, 180)))
    add('puzzle', 'square',
        ('V', 0, 0, puzzle()),
    )
    add('sparkles', 'square',
        ('V', 0, 0, shell(G.four_circle_star(6.5, 9.5, 5.5, 0.35))),
        ('P', 1, 0, shell(G.four_circle_star(12.9, 3.1, 2.1, 0.2))),
        pivots=[(6.5, 9.5), (12.9, 3.1)],
    )
    # Each wave is held to its declared width, square ends included.
    wifi = (
        ('E', 0, 14, [(8, 11.75), (8.9, 8.9), (-0.778 * pi, 0.556 * pi)]),
        ('E', 0, 8.4, [(8, 11.75), (5.25, 5.25), (-0.778 * pi, 0.556 * pi)]),
        ('K', 0, 0, [(8, 11.75), (1.375, 0)]),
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
        ('E', 0, 0, [(8, 8), (4.25, 4.25), (0.75 * pi, 1.5 * pi)]),
        ('E', 0, 0, [(8, 8), (7, 7), (0.75 * pi, 1.5 * pi)]),
        ('K', 0, 0, [(8, 8), (1.25, 0)]),
        ('P', 0, 0, [(8, 11.4)] + seg((8, 11.4), (10.4, 15)) + seg((10.4, 15), (5.6, 15)) + seg((5.6, 15), (8, 11.4))),
    )
    # One trunk between two commits; the branch leaves the upper commit at
    # 45 degrees and turns on a circle into the commit on the right.
    add('git-merge', 'square',
        ('C', 1, 0, [a, (NODE, 0)]),
        ('C', 0, 0, [c, (NODE, 0)]),
        ('C', 2, 0, [(12.75, 8), (NODE, 0)]),
        TRUNK,
        ('U', 0, 0, G.fillet_chain([toward(a, (8, 8), WELD), (8, 8), (12.75 - WELD, 8)], [3.0])),
    )
    add('git-commit', 'strip',
        ('C', 0, 0, [(8, 8), (2.5, 0)]),
        ('L', 0, 0, [(1.75, 8), (8 - 2.0, 8)]),
        ('L', 0, 0, [(8 + 2.0, 8), (14.25, 8)]),
    )
    add('diff', 'upright',
        ('L', 0, 0, [(8, 1.75), (8, 9.25)]),
        ('L', 0, 0, [(4.25, 5.5), (11.75, 5.5)]),
        ('L', 0, 0, [(4.25, 13.75), (11.75, 13.75)]),
    )
    add('sparkle-wand', 'square',
        ('L', 0, 0, [(1.75, 14.25), (8.25, 7.75)]),
        ('P', 1, 0, shell(G.four_circle_star(11.5, 4.5, 3.5, 0.25))),
        ('P', 1, 0, shell(G.four_circle_star(4.25, 3.25, 1.75, 0.15))),
    )
    # Struck, the near half of every wave falls to crumbs: one long arc each
    # side of the slash and a whole source say the same thing.
    add('wifi-off', 'strip',
        ('E', 0, 0, [(8, 11.75), (8.15, 8.15), (-0.47 * pi, 0.25 * pi)]),
        ('E', 0, 0, [(8, 12.5), (5, 5), (-0.92 * pi, 0.24 * pi)]),
        ('K', 0, 0, [(8, 12.875), (1.125, 0)]),
        ('Z', 0, 1.25, [(2.375, 2.375), (13.625, 13.625)]),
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
        ('L', 0, 0, [(8, 1.75), (8, 7.5)]),
        ('L', 0, 0, chevron_at((8, 1.75), -pi / 2, 3.25, pi / 4)),
        ('U', 0, 0, merge_arm(1)),
        ('U', 0, 0, merge_arm(-1)),
    )
    add('branch-plus', 'square',
        ('C', 0, 0, [a, (NODE, 0)]),
        ('C', 0, 0, [c, (NODE, 0)]),
        TRUNK,
        ('U', 0, 0, G.fillet_chain([(3.25, 9.25), (12.5, 9.25), (12.5, 7.75)], [1.5])),
        ('L', 1, 0, [(10.75, 3.5), (14.25, 3.5)]),
        ('L', 1, 0, [(12.5, 1.75), (12.5, 5.25)]),
        pivots=[(8, 8), (12.5, 3.5)],
    )
    network = (
        ('K', 0, 0, [(8, 2.75), (1.75, 0)]),
        ('L', 0, 0, [(8, 2.75), (8, 8)]),
        ('L', 0, 0, [(2.75, 13.25), (2.75, 8), (13.25, 8), (13.25, 13.25)]),
        ('K', 0, 0, [(2.75, 13.25), (1.75, 0)]),
        ('K', 0, 0, [(13.25, 13.25), (1.75, 0)]),
    )
    add('network-off', 'square',
        ('K', 0, 0, [(8.25, 2.75), (1.75, 0)]),
        ('U', 0, 0, G.fillet_chain([(2.75, 13.25), (2.75, 8), (8, 8)], [1.75])),
        ('K', 0, 0, [(2.75, 13.25), (1.75, 0)]),
        ('Z', 0, 1.25, [(2.375, 2.375), (13.625, 13.625)]),
    )
    # Three columns hung from one top line, each its own part; the corner
    # radius reaches half the width, so they read as stadia at R3.
    # Columns of cards are solid. Outlined, each is two walls round a slit.
    # Columns are thick strokes hung from one line.
    add('kanban', 'square',
        *[('P', i, 0, shell(G.fillet_chain([(x, 1.5), (x + 2.5, 1.5), (x + 2.5, y), (x, y)], 1.125, closed=True)))
          for i, (x, y) in enumerate(((1.75, 14.5), (6.75, 8.5), (11.75, 11.5)))],
    )
    dash = 0.42
    # Not started: the ring alone, in long dashes.
    add('backlog', 'disc', *[
        ('E', 0, 0, [(8, 8), (7, 7), (q * pi / 3 - 0.32, 0.64)]) for q in range(6)
    ])
    cyc = []
    for q in (0, 1):
        a0 = 0.11 * pi + q * pi
        sweep = 0.78 * pi
        end = a0 + sweep
        tip = (8 + 5.75 * cos(end), 8 + 5.75 * sin(end))
        cyc += [('E', 0, 0, [(8, 8), (6.5, 6.5), (a0, sweep)]),
                ('L', 0, 0, chevron_at(tip, end + pi / 2, 2.25, 0.7))]
    # A centre dot tells the cycle from refresh.
    add('cycle', 'disc',
        *cyc,
        ('K', 0, 0, [(8, 8), (1.0, 0)]),
    )
    add('roadmap', 'square',
        ('L', 0, 0, [(1.75, 3.25), (8.25, 3.25)]),
        ('L', 1, 0, [(4.75, 8), (11.25, 8)]),
        ('L', 2, 0, [(7.75, 12.75), (14.25, 12.75)]),
    )
    add('milestone', 'square',
        ('B', 0, 7, [(8, 1), (13.25, 6.25), (8, 11.5), (2.75, 6.25)]),
        ('L', 0, 0, [(4.75, 14.25), (11.25, 14.25)]),
    )
    # A funnel narrowing to a spout, and what passes through below it.
    add('triage', 'tray',
        ('B', 0, 5, [(1, 1.75), (15, 1.75), (9.1, 8.25), (9.1, 10.75), (6.9, 10.75), (6.9, 8.25)]),
        ('K', 0, 0, [(8, 13.75), (1.0, 0)]),
    )
    # A ticket: notched at both ends, a punched hole at its centre.
    def ticket(rc=2.25, rn=3.25, top=2.5, bot=13.5):
        return shell(joined(
            G.circle_arc(1 + rc, top + rc, rc, 180, 270), G.circle_arc(15 - rc, top + rc, rc, 270, 360),
            G.circle_arc(15, 8, rn, -90, -270), G.circle_arc(15 - rc, bot - rc, rc, 0, 90),
            G.circle_arc(1 + rc, bot - rc, rc, 90, 180), G.circle_arc(1, 8, rn, 90, -90)))
    # A ticket: one notch at each end and the line it tears along.
    add('issue', 'tray',
        ('V', 0, 0, ticket(2.25, 2)),
        ('K', 1, 0, [(8, 8), (1.5, 0)]),
    )
    # Priority: one baseline, one column width, even steps. An idle step
    # keeps its slot as a low stub on the baseline.
    cols = (2.25, 8, 13.75)
    tops = (9, 5, 1)

    def column(i):
        return ('P', 0, 0, shell(G.stadium((cols[i], tops[i] + 1.0), (cols[i], 14.0), 1.0)))

    def idle(i):
        return ('P', 0, 0, shell(G.stadium((cols[i], 12.75), (cols[i], 14.0), 1.0)))
    # Urgent: a bold exclamation in the rounded diamond shared with the
    # checkpoint, so it never reads as a square stop.
    add('priority-urgent', 'square',
        ('B', 0, 9, [(8, 1), (15, 8), (8, 15), (1, 8)]),
        ('P', 0, 0, shell(G.stadium((8, 5.625), (8, 7.625), 0.875))),
        ('K', 0, 0, [(8, 10.25), (0.95, 0)]),
    )
    add('priority-high', 'square', column(0), column(1), column(2))
    add('priority-medium', 'square', column(0), column(1), idle(2))
    add('priority-low', 'square', column(0), idle(1), idle(2))
    # A box seen from the front and above: three edges meet in a Y; filled,
    # they become the grooves between its three faces. Each groove stops
    # where a heavier stroke would carry it past the silhouette.
    add('project', 'square',
        ('B', 0, 8, [(1, 5.25), (5.25, 1), (15, 1), (15, 10.75), (10.75, 15), (1, 15)]),
        ('G', 0, 0, [(2, 6.25), (9.75, 6.25), (13.5, 2.5)]),
        ('G', 0, 0, [(9.75, 6.25), (9.75, 14)]),
    )
    # An office block: two rows of three windows and an arched door cut
    # into its base.
    # An office block: two pairs of windows over an open door.
    add('workspace', 'upright',
        ('B', 0, 10, [(2, 1), (14, 1), (14, 15), (2, 15)]),
        *[('K', 0, 0, [(x, y), (1, 0)]) for y in (4.75, 8) for x in (5.875, 10.125)],
        ('G', 0, 0, [(8, 11.75), (8, 14)]),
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
        ('C', 0, 0, [(8, 4), (2.5, 0)]),
        ('F', 0, 0, G.circle_arc(8, 13.5, 3.25, 180, 360)),
        ('C', 1, 0, [(3.25, 7.25), (2.25, 0)]),
        ('C', 2, 0, [(12.75, 7.25), (2.25, 0)]),
        ('T', 1, 0, G.circle_arc(4.25, 14, 2.5, 180, 232)),
        ('T', 2, 0, G.circle_arc(11.75, 14, 2.5, 308, 360)),
    )
    add('target', 'disc',
        ('C', 0, 0, [(8, 8), (6.0, 0)]),
        ('K', 0, 0, [(8, 8), (1.5, 0)]),
        ('L', 0, 0, [(8, 1.75), (8, 4.25)]),
        ('L', 0, 0, [(8, 14.25), (8, 11.75)]),
        ('L', 0, 0, [(1.75, 8), (4.25, 8)]),
        ('L', 0, 0, [(14.25, 8), (11.75, 8)]),
    )
    add('sprint', 'tray',
        ('L', 0, 0, [(5.75, 8), (14.25, 8)]),
        ('L', 0, 0, chevron_at((14.25, 8), 0, 4.25, pi / 4)),
        ('L', 0, 0, [(1.75, 5.25), (5.25, 5.25)]),
        ('L', 0, 0, [(2.75, 10.75), (6.5, 10.75)]),
    )
    # A diamond with the tick centred inside it, a clear gap all round.
    add('checkpoint', 'square',
        ('B', 0, 9, [(8, 1), (15, 8), (8, 15), (1, 8)]),
        ('G', 1, 0, [(5.5, 8.125), (7.25, 9.75), (10.125, 6.5)]),
    )
    add('timeline', 'strip',
        ('L', 0, 0, [(1.75, 8), (14.25, 8)]),
        ('K', 0, 0, [(2.5, 8), (1.5, 0)]),
        ('P', 0, 0, [(8, 5)] + seg((8, 5), (11, 8)) + seg((11, 8), (8, 11)) + seg((8, 11), (5, 8)) + seg((5, 8), (8, 5))),
        ('K', 0, 0, [(13.5, 8), (1.5, 0)]),
    )
    add('diamond', 'square',
        ('B', 0, 9, [(8, 1), (15, 8), (8, 15), (1, 8)]),
    )
    # From one end to the other by two even turns.
    add('route', 'square',
        ('C', 0, 0, [(3.25, 12.75), (NODE, 0)]),
        ('C', 1, 0, [(12.75, 3.25), (NODE, 0)]),
        ('U', 0, 0, joined(G.line((3.25 + WELD, 12.75), (11.875, 12.75)), G.circle_arc(11.875, 10.375, 2.375, 90, -90),
                           G.line((11.875, 8), (4.125, 8)), G.circle_arc(4.125, 5.625, 2.375, 90, 270),
                           G.line((4.125, 3.25), (12.75 - WELD, 3.25)), closed=False)),
        pivots=[(3.25, 12.75), (12.75, 3.25)],
    )
