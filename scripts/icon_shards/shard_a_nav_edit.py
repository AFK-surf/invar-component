"""Navigation, Editing drawings on the 16-unit grid.

Each rail is (kind, part, side or clearance, points). See KINDS in the compiler.
Arc angles are radians. Filled names reuse their base outline.

Shared skeletons, decided once and reused by every drawing below:
- a bare arrow head opens at 90 degrees and its shaft stops short of the point;
- the ends of an arrow's arms lie 2.5 units or more beside its line, so its mouth stays white (`icon_geom.arrowhead`);
- an action leans on the 45 degree diagonal (link, send, pencils, nib, marker, pin, clip);
- a container that lets its subject out breaks open where the subject leaves
  (compose, external link), the break about a stroke and a half wide;
- every "-off" shares one diagonal strike and its clearance.
Construction helpers below compute points from proportions; no outline is copied.
"""
from math import cos, dist, hypot, pi, sin, tan

from icon_bodies import cross, five_star, pencil
from icon_cut import HALO, PEN, SLASH, apart, bar, box, cut, disc, ease, grow, join, plates, poly, rail, rails, shell, solid, trim
from icon_geom import (
    arrowhead, belt, chain, chase, circle_arc, clockwise_shell, concentric_clip, fillet_chain, line as segment, polar, rising, round_arrow, valley)
from icon_parts import curve, steady


class _Bez:
    """A chain of cubic segments: 1 + 3k points."""

    def __init__(self, x, y):
        self.p = [(x, y)]

    def line(self, x, y):
        a = self.p[-1]
        self.p += [(a[0] + (x - a[0]) / 3, a[1] + (y - a[1]) / 3),
                   (a[0] + 2 * (x - a[0]) / 3, a[1] + 2 * (y - a[1]) / 3), (x, y)]
        return self

    def curve(self, c1, c2, p):
        self.p += [c1, c2, p]
        return self

    def arc(self, cx, cy, r, a0, a1, ry=None):
        """Elliptic arc in degrees (y down), split into pieces of at most 90 degrees."""
        ry = r if ry is None else ry
        n = max(1, int(abs(a1 - a0) / 90 - 1e-9) + 1)
        for i in range(n):
            s = (a0 + (a1 - a0) * i / n) * pi / 180
            e = (a0 + (a1 - a0) * (i + 1) / n) * pi / 180
            h = 4 / 3 * tan((e - s) / 4)
            p0 = (cx + r * cos(s), cy + ry * sin(s))
            p3 = (cx + r * cos(e), cy + ry * sin(e))
            self.p += [(p0[0] - h * r * sin(s), p0[1] + h * ry * cos(s)),
                       (p3[0] + h * r * sin(e), p3[1] - h * ry * cos(e)), p3]
        return self

    def corner(self, x, y, nx, ny, r):
        """Line to the corner (x, y), round it with radius r, and head towards (nx, ny)."""
        a = self.p[-1]
        la = hypot(x - a[0], y - a[1])
        lb = hypot(nx - x, ny - y)
        ua = ((x - a[0]) / la, (y - a[1]) / la)
        ub = ((nx - x) / lb, (ny - y) / lb)
        p = (x - ua[0] * r, y - ua[1] * r)
        q = (x + ub[0] * r, y + ub[1] * r)
        self.line(*p)
        k = 0.5523 * r
        return self.curve((p[0] + ua[0] * k, p[1] + ua[1] * k), (q[0] - ub[0] * k, q[1] - ub[1] * k), q)

    def done(self, f=None):
        return [f(p) for p in self.p] if f else list(self.p)


def _hooks(r=2.5, far=5.3, near=.6, stub=-4.4, curl=68, middle=8):
    """Two open links on the rising diagonal, built from circular arcs and straight runs.
    Each turns in at its inner end and leaves its other run short, so the openings
    alternate across the axis and the two ends keep a full stroke of air between them."""
    a0 = 90 - curl
    # Split each outer turn where the grid axes touch it, so every cubic node at an
    # extremum carries an axis-aligned tangent and square caps fit the keyline.
    a = chain(circle_arc(-near, 0.0, r, a0, 90), segment((-near, r), (-far, r)),
              circle_arc(-far, 0.0, r, 90, 135), circle_arc(-far, 0.0, r, 135, 225),
              circle_arc(-far, 0.0, r, 225, 270), segment((-far, -r), (stub, -r)))
    a = [(x + middle - 8, y + middle - 8) for x, y in rising(a)]
    return a, [(2 * middle - x, 2 * middle - y) for x, y in a]


def _paperclip():
    """Three equally spaced runs on the diagonal joined by two half circles: a tight
    inner turn and a loose outer one whose diameter spans both other runs."""
    return concentric_clip(8, 8, 3, 4.0, angle=-45, inner_end=2.6, tail=-4.4)


def _pin(head=(6.1, 2.3), guard=(-.5, 4.6), tip=-8.84):
    """A push pin on the diagonal, cut from circles: a head, a wider guard, and on either side one large hollow from the one
    to the other. The needle ends inside the wall of the guard at every pen. Each is how far along the pin, and how far off its axis."""
    side = [(*head, 1), (*valley(head, 1, guard, 1, 5, -1), -5), (*guard, 1)]
    body, needle = belt(*side, *[(u, -v, r) for u, v, r in reversed(side)]), segment((guard[0] - .25, 0), (tip, 0))
    return ('V', 0, 0, clockwise_shell(rising(body))), ('U', 0, 0, rising(needle))


def _quill(half=1.25, tip=-3.6, end=8.2, cone=2.25):
    """A slim solid pencil on the diagonal, broader than the pen by half, so that it is a mass and no line of another weight."""
    return poly(rising([(tip, 0), (tip + cone, -half), (end, -half), (end, half), (tip + cone, half)]), [.75, 1, 1, 1, 1])


def _eraser(half=3.15, length=5.5, band=-0.9, top=12.6):
    """A block eraser on the diagonal, its worn end split off by one band, above its wipe."""
    body = [(-length, -half), (length, -half), (length, half), (-length, half)]
    mark = [(band, 1.25 - half), (band, half - 1.25)]
    body, mark = rising(body), rising(mark)
    xs, ys = [x for x, _ in body], [y for _, y in body]
    k = min(14 / (max(xs) - min(xs)), (top - 1) / (max(ys) - min(ys)))
    fit = lambda q: [(1 + (x - min(xs)) * k, 1 + (y - min(ys)) * k) for x, y in q]
    return fit(body), fit(mark)


def _heart(r=3.75, top=2, foot=14.5, tip=1.25, turn=7, flank=14):
    """Two lobes and a round foot. From a lobe to the foot the edge opens in two steps, each circle twice as wide as the one
    before and touching it, so that no step is seen: straight flanks broke at the shoulder."""
    lobe, end = (1 + r, top + r), (8, foot - tip)
    first = polar(*lobe, r - turn, 175)
    miss = lambda a: dist(polar(*first, turn - flank, a), end) - (flank - tip)
    lo, hi = 95., 175.
    for _ in range(60):
        k = (lo + hi) / 2
        lo, hi = (k, hi) if miss(lo) * miss(k) > 0 else (lo, k)
    left = [(*end, tip), (*polar(*first, turn - flank, lo), flank), (*first, turn), (*lobe, r)]
    dip = (*valley(lobe, r, (16 - lobe[0], lobe[1]), r, .75, -1), -.75)
    return clockwise_shell(belt(*left, dip, *[(16 - x, y, k) for x, y, k in left[:0:-1]]))


def _thumb(down=False):
    """A fist with its thumb up, one body cut from circles, and the cuff beside it: a bar with a unit of white between. The two
    sides of the thumb are parallel."""
    hand = belt((9, 3, 2), (10.77, 5.5, -.75), (13.25, 8, 1.75), (12.75, 12.75, 2), (5.5, 13.25, 1.5), (6, 8.5, 2))
    up = lambda run: [(x, 16 - y) for x, y in run] if down else run
    return ('L', 0, 0, up([(1.75, 8.25), (1.75, 14)])), ('V', 0, 0, clockwise_shell(up(hand)))


def _shaft(tail, tip, back=0.9):
    """A shaft that stops just short of its head, so a square cap never pokes through a mitred point."""
    d = hypot(tip[0] - tail[0], tip[1] - tail[1])
    return [tail, (tip[0] - (tip[0] - tail[0]) * back / d, tip[1] - (tip[1] - tail[1]) * back / d)]


def _highlighter(half=2.6, end=8.05, shoulder=.1, neck=-1, nib=1.5, cut=(-4.7, -3.2)):
    """A marker on the diagonal: a broad barrel that steps down to a solid nib, cut on a slant so that its lowest corner stands
    over the line. In the outline the nib begins inside the wall of the barrel. In the solid a slit of one unit parts them, half of
    it taken from either."""
    barrel = lambda up=0: poly(rising([(shoulder + up, -half), (end, -half), (end, half), (shoulder + up, half), (neck + up, nib),
                                       (neck + up, -nib)]), [1, 1.25, 1.25, 1, .5, .5])
    tip = lambda top: poly(rising([(top, -nib), (top, nib), (cut[0], nib), (cut[1], -nib)]), [.25, .25, .5, .5])
    return (*shell(0, barrel()), *steady(0, tip(neck + .75))), plates(0, barrel(.5), tip(neck - .5))


def _fountain():
    """A fountain-pen nib and its barrel, symmetric on the diagonal and cut from circles: from the round point it opens to
    round shoulders, then steps in to a straight barrel."""
    side = [(-1.3, 1.45, 2.5), (1.75, 3.35, -1), (7.03, 1.1, 1.25)]
    return solid(clockwise_shell(rising(belt((-8.84, 0, .75), *[(u, -v, r) for u, v, r in side], *reversed(side)))))


def _spoke(a, b, r):
    """A line between two ring centres, ending on each ring's centreline so its caps weld in."""
    d = hypot(b[0] - a[0], b[1] - a[1])
    u = ((b[0] - a[0]) / d, (b[1] - a[1]) / d)
    return [(a[0] + u[0] * r, a[1] + u[1] * r), (b[0] - u[0] * r, b[1] - u[1] * r)]


def _corner_path(a, corner, b, r, back=0.9):
    d = hypot(b[0] - corner[0], b[1] - corner[1])
    end = (b[0] - (b[0] - corner[0]) * back / d, b[1] - (b[1] - corner[1]) * back / d)
    return _Bez(*a).corner(*corner, *end, r).line(*end).done()


def _tray(top, bottom, left=1.75, right=14.25, r=2.25):
    return (_Bez(left, top).corner(left, bottom, right, bottom, r)
            .corner(right, bottom, right, top, r).line(right, top).done())


def draw(add):
    # Navigation: bare arrows open at 90 degrees.
    add('arrow-down', 'arrow',
        ('L', 0, 0, _shaft((8, 3.75), (8, 12.25))),
        ('L', 0, 0, [(11.25, 9), (8, 12.25), (4.75, 9)]),
    )
    add('arrow-left', 'arrow',
        ('L', 0, 0, _shaft((12.25, 8), (3.75, 8))),
        ('L', 0, 0, [(7, 4.75), (3.75, 8), (7, 11.25)]),
    )
    add('arrow-right', 'arrow',
        ('L', 0, 0, _shaft((3.75, 8), (12.25, 8))),
        ('L', 0, 0, [(9, 4.75), (12.25, 8), (9, 11.25)]),
    )
    add('arrow-up', 'arrow',
        ('L', 0, 0, _shaft((8, 12.25), (8, 3.75))),
        ('L', 0, 0, [(4.75, 7), (8, 3.75), (11.25, 7)]),
    )
    add('arrow-up-down', 'square',
        ('L', 0, 0, _shaft((4.75, 14.25), (4.75, 1.75))),
        ('L', 0, 0, arrowhead((4.75, 1.75), -90)),
        ('L', 1, 0, _shaft((11.25, 1.75), (11.25, 14.25))),
        ('L', 1, 0, arrowhead((11.25, 14.25), 90)),
    )
    add('arrow-up-right', 'diagonal',
        ('L', 0, 0, _shaft((3.75, 12.25), (12.25, 3.75))),
        ('L', 0, 0, [(6.75, 3.75), (12.25, 3.75), (12.25, 9.25)]),
    )
    add('chevron-down', 'chevron',
        ('L', 0, 0, [(12.25, 6), (8, 10), (3.75, 6)]),
    )
    add('chevron-left', 'chevron',
        ('L', 0, 0, [(10, 12.25), (6, 8), (10, 3.75)]),
    )
    add('chevron-right', 'chevron',
        ('L', 0, 0, [(6, 3.75), (10, 8), (6, 12.25)]),
    )
    add('chevron-up', 'chevron',
        ('L', 0, 0, [(3.75, 10), (8, 6), (12.25, 10)]),
    )
    add('chevrons-left', 'cross',
        ('L', 1, 0, [(12.25, 11.25), (9, 8), (12.25, 4.75)]),
        ('L', 0, 0, [(7, 11.25), (3.75, 8), (7, 4.75)]),
    )
    add('chevrons-right', 'cross',
        ('L', 1, 0, [(3.75, 4.75), (7, 8), (3.75, 11.25)]),
        ('L', 0, 0, [(9, 4.75), (12.25, 8), (9, 11.25)]),
    )
    # The carets of `chevrons-left`, a little narrower, and three units between them: with two they are a ring at 12 px.
    add('chevrons-up-down', 'cross',
        ('L', 0, 0, [(5, 5.75), (8, 2.75), (11, 5.75)]),
        ('L', 1, 0, [(5, 10.25), (8, 13.25), (11, 10.25)]),
    )
    add('corner-down-left', 'tray',
        ('T', 0, 0, _corner_path((14.25, 2.25), (14.25, 10.5), (1.75, 10.5), 3)),
        ('L', 0, 0, [(5, 7.25), (1.75, 10.5), (5, 13.75)]),
    )
    # The frame breaks open where the arrow leaves it.
    add('external-link', 'square',
        ('A', 0, 12, [(6.25, 3), (1, 3), (1, 15), (13, 15), (13, 9.75)]),
        ('L', 1, 0, _shaft((6.75, 9.25), (14.25, 1.75))),
        ('L', 1, 0, [(9.75, 1.75), (14.25, 1.75), (14.25, 6.25)]),
    )
    # Four arrows from one crossing, the sign everybody knows. The renderer brings it to 14 units, so the arms are two in the end:
    # half a unit of white is left in a mouth, and two neighbours stand a little more than a pen apart.
    add('move', 'square',
        ('S', 0, 0, [(1.9, 8), (14.1, 8)]),
        ('S', 0, 0, [(8, 1.9), (8, 14.1)]),
        *[('S', 0, 0, arrowhead(polar(8, 8, 7, way), way, 2.25)) for way in (0, 90, 180, 270)],
    )
    # Frame corners are rims: they take the suite's corner like every box does.
    add('maximize', 'square',
        ('A', 0, 12, [(1, 5.75), (1, 1), (5.75, 1)]),
        ('A', 0, 12, [(10.25, 1), (15, 1), (15, 5.75)]),
        ('A', 0, 12, [(15, 10.25), (15, 15), (10.25, 15)]),
        ('A', 0, 12, [(5.75, 15), (1, 15), (1, 10.25)]),
    )
    # Two arrows that go apart, each with the head and the arm of the one that leaves its frame in external-link.
    add('expand', 'square',
        ('L', 0, 0, _shaft((9.5, 6.5), (14.25, 1.75))),
        ('L', 0, 0, [(9.75, 1.75), (14.25, 1.75), (14.25, 6.25)]),
        ('L', 1, 0, _shaft((6.5, 9.5), (1.75, 14.25))),
        ('L', 1, 0, [(6.25, 14.25), (1.75, 14.25), (1.75, 9.75)]),
    )
    add('minimize', 'square',
        ('T', 0, 0, _corner_path((5.75, 1.75), (5.75, 5.75), (1.75, 5.75), 1.5, 0)),
        ('T', 0, 0, _corner_path((14.25, 5.75), (10.25, 5.75), (10.25, 1.75), 1.5, 0)),
        ('T', 0, 0, _corner_path((10.25, 14.25), (10.25, 10.25), (14.25, 10.25), 1.5, 0)),
        ('T', 0, 0, _corner_path((1.75, 10.25), (5.75, 10.25), (5.75, 14.25), 1.5, 0)),
    )
    # A player's button: two corners of `maximize`, nearer each other. Every set has them two thirds of its square across,
    # so that the button stays as large whichever set is on.
    near, far, arm = 8/3, 40/3, 4.75
    add('expand-corners', 'square',
        ('A', 0, 12, [(far-arm, near), (far, near), (far, near+arm)]),
        ('A', 0, 12, [(near+arm, far), (near, far), (near, far-arm)]),
    )
    add('redo', 'tray',
        ('S', 0, 0, [(10.75, 3.25), (14, 6.5), (10.75, 9.75)]),
        ('Y', 0, 0, [(13.1, 6.5), (6, 10), (3.5, 3.5), (-1.5707963267948966, -3.141592653589793), (11, 13.5)]),
    )
    add('undo', 'tray',
        ('S', 0, 0, [(5.25, 3.25), (2, 6.5), (5.25, 9.75)]),
        ('Y', 0, 0, [(2.9, 6.5), (10, 10), (3.5, 3.5), (-1.5707963267948966, 3.141592653589793), (5, 13.5)]),
    )
    add('refresh', 'disc',
        *[('U', 0, 0, arc) for arc in chase()[0]],
        *[('S', 0, 0, head) for head in chase()[1]],
    )
    for name, left in (('rotate-ccw', True), ('rotate-cw', False)):
        run, head = round_arrow(left=left)
        add(name, 'disc', ('U', 0, 0, run), ('S', 0, 0, head), pivots=[(8, 8)])  # or the ring is moved off its axle
    add('reply', 'tray',
        ('L', 0, 0, [(5.0, 2.5), (1.75, 5.75), (5.0, 9.0)]),
        ('T', 0, 0, chain(segment((2.65, 5.75), (8.75, 5.75)), circle_arc(8.75, 11.25, 5.5, -90, 0),
                          segment((14.25, 11.25), (14.25, 13.5)))),
    )
    add('sort-asc', 'tray',
        ('S', 0, 0, [(1.75, 3.25), (5.25, 3.25)]),
        ('S', 1, 0, [(1.75, 7.75), (9.75, 7.75)]),
        ('S', 2, 0, [(1.75, 12.25), (14.25, 12.25)]),
    )
    add('sort-desc', 'tray',
        ('L', 0, 0, [(1.75, 3.75), (14.25, 3.75)]),
        ('L', 1, 0, [(1.75, 8.25), (9.75, 8.25)]),
        ('L', 2, 0, [(1.75, 12.75), (5.25, 12.75)]),
    )
    add('download', 'square',
        ('T', 0, 0, _tray(10.25, 14.25)),
        ('L', 1, 0, _shaft((8, 1.75), (8, 10.25))),
        ('L', 1, 0, [(4.75, 7), (8, 10.25), (11.25, 7)]),
    )
    # An `S` stays where it is at every pen. Of an `L` only what lies far out is moved: the tip and not its arms, and the head loses its 45 degrees.
    add('upload', 'square',
        ('T', 0, 0, _tray(10.25, 14.25)),
        ('L', 1, 0, _shaft((8, 10.25), (8, 1.75))),
        ('L', 1, 0, [(4.75, 5), (8, 1.75), (11.25, 5)]),
    )
    add('log-in', 'square',
        ('T', 0, 0, _Bez(9.75, 1.75).corner(14.25, 1.75, 14.25, 14.25, 2.25).corner(14.25, 14.25, 9.75, 14.25, 2.25).line(9.75, 14.25).done()),
        ('L', 1, 0, _shaft((1.75, 8), (10.25, 8))),
        ('L', 1, 0, [(7.25, 5), (10.25, 8), (7.25, 11)]),
    )
    add('log-out', 'square',
        ('T', 0, 0, _Bez(6.25, 1.75).corner(1.75, 1.75, 1.75, 14.25, 2.25).corner(1.75, 14.25, 6.25, 14.25, 2.25).line(6.25, 14.25).done()),
        ('L', 1, 0, _shaft((5.25, 8), (14.25, 8))),
        ('L', 1, 0, [(11.25, 5), (14.25, 8), (11.25, 11)]),
    )
    # A dart on the diagonal; its fold runs from the tail notch towards the nose.
    # Its contour is exact, so the fold ends inside the very wall that is drawn.
    dart = poly([(15.25, .75), (11, 16.5), (6.5, 9.5), (-.5, 5)], [1.25, 1.25, 1.5, 1.25])
    add('send', 'triangle',
        *shell(0, dart),
        ('G', 0, 0, [(6.75, 9.25), (9.75, 6.25)]),
        dx=1,
        solid=steady(0, ease(cut(dart, bar((4, 12), (10.25, 5.75))), .5)),
    )
    # 30 degrees to either side: any flatter and the boldest pen fills the white between the lines past the edge of the dot.
    add('share', 'square',
        ('K', 0, 0, [(3.5, 8), (2, 0)]),
        ('K', 0, 0, [(12.25, 3), (2, 0)]),
        ('K', 0, 0, [(12.25, 13), (2, 0)]),
        ('L', 0, 0, _spoke((3.5, 8), (12.25, 3), 1.2)),
        ('L', 0, 0, _spoke((3.5, 8), (12.25, 13), 1.2)),
    )
    # A box open at the top and an arrow up out of it: what a phone's own system draws for sharing. The arms of the head
    # stand clear of the two ends of the box by as much as the pen is wide.
    add('share-up', 'upright',
        ('T', 0, 0, _Bez(5.25, 7.25).corner(2.75, 7.25, 2.75, 14.25, 2.25).corner(2.75, 14.25, 13.25, 14.25, 2.25)
            .corner(13.25, 14.25, 13.25, 7.25, 2.25).corner(13.25, 7.25, 10.75, 7.25, 2.25).line(10.75, 7.25).done()),
        ('L', 1, 0, _shaft((8, 9.75), (8, 1.75))),
        ('L', 1, 0, [(5.5, 4.25), (8, 1.75), (10.5, 4.25)]),
    )
    add('arrow-down-left', 'diagonal',
        ('L', 0, 0, _shaft((12.25, 3.75), (3.75, 12.25))),
        ('L', 0, 0, [(9.25, 12.25), (3.75, 12.25), (3.75, 6.75)]),
    )
    add('square-arrow-back', 'square',
        ('B', 0, 13, [(1.5, 1.5), (14.5, 1.5), (14.5, 14.5), (1.5, 14.5)]),
        ('G', 1, 0, _shaft((10.75, 5.25), (5.25, 10.75))),
        ('G', 1, 0, [(9.25, 10.75), (5.25, 10.75), (5.25, 6.75)]),
        pivots=[(8, 8), (8, 8)],
    )
    add('arrow-down-right', 'diagonal',
        ('L', 0, 0, _shaft((3.75, 3.75), (12.25, 12.25))),
        ('L', 0, 0, [(12.25, 6.75), (12.25, 12.25), (6.75, 12.25)]),
    )
    add('arrow-up-left', 'diagonal',
        ('L', 0, 0, _shaft((12.25, 12.25), (3.75, 3.75))),
        ('L', 0, 0, [(3.75, 9.25), (3.75, 3.75), (9.25, 3.75)]),
    )
    add('chevrons-up', 'cross',
        ('L', 1, 0, [(4.75, 12.25), (8, 9), (11.25, 12.25)]),
        ('L', 0, 0, [(4.75, 7), (8, 3.75), (11.25, 7)]),
    )
    add('chevrons-down', 'cross',
        ('L', 1, 0, [(11.25, 3.75), (8, 7), (4.75, 3.75)]),
        ('L', 0, 0, [(11.25, 9), (8, 12.25), (4.75, 9)]),
    )
    add('corner-up-left', 'tray',
        ('T', 0, 0, _corner_path((14.25, 13.75), (14.25, 5.5), (1.75, 5.5), 3)),
        ('L', 0, 0, [(5, 8.75), (1.75, 5.5), (5, 2.25)]),
    )
    add('corner-up-right', 'tray',
        ('T', 0, 0, _corner_path((1.75, 13.75), (1.75, 5.5), (14.25, 5.5), 3)),
        ('L', 0, 0, [(11, 8.75), (14.25, 5.5), (11, 2.25)]),
    )
    # Editing
    add('check', 'tick',
        ('L', 0, 0, [(3.75, 8.1), (6.8, 11.25), (12.25, 4.75)]),
    )
    add('close', 'diagonal',
        ('L', 0, 0, [(3.75, 3.75), (12.25, 12.25)]),
        ('L', 0, 0, [(12.25, 3.75), (3.75, 12.25)]),
    )
    add('plus', 'cross',
        ('L', 0, 0, [(3.75, 8), (12.25, 8)]),
        ('L', 0, 0, [(8, 3.75), (8, 12.25)]),
    )
    add('minus', 'cross',
        ('L', 0, 0, [(3.75, 8), (12.25, 8)]),
    )
    add('more', 'strip',
        ('K', 0, 0, [(3, 8), (1.25, 0)]),
        ('K', 1, 0, [(8, 8), (1.25, 0)]),
        ('K', 2, 0, [(13, 8), (1.25, 0)]),
    )
    add('more-horizontal', 'strip',
        ('K', 0, 0, [(3, 8), (1.25, 0)]),
        ('K', 1, 0, [(8, 8), (1.25, 0)]),
        ('K', 2, 0, [(13, 8), (1.25, 0)]),
    )
    add('more-vertical', 'strip',
        ('K', 0, 0, [(8, 3), (1.25, 0)]),
        ('K', 0, 0, [(8, 8), (1.25, 0)]),
        ('K', 0, 0, [(8, 13), (1.25, 0)]),
    )
    add('menu', 'strip',
        ('L', 0, 0, [(1.75, 3.75), (14.25, 3.75)]),
        ('L', 1, 0, [(1.75, 8.25), (14.25, 8.25)]),
        ('L', 2, 0, [(1.75, 12.75), (14.25, 12.75)]),
    )
    # A solid glass with nothing on it is a bat. It stays a glass, as it is in every icon that has one beside it, drawn all in
    # one heavier line: a heavy rim on a handle as thin as the outline's is two pens in one drawing.
    heavy = 2.5
    foot = 15 - heavy/2 + heavy/2*sin(pi/4)
    add('search', 'disc', ('C', 0, 0, [(6.75, 6.75), (5.75, 0)]), ('L', 1, 0, [(10.25, 10.25), (14.25, 14.25)]), pivots=[(14.25, 14.25)] * 2,
        solid=plates(0, ease(join(cut(disc(6.75, 6.75, 5.75), disc(6.75, 6.75, 5.75 - heavy)), bar((9.3, 9.3), (foot, foot), heavy)), .25)),
        body=plates(0, disc(6.75, 6.75, 5.75)))
    add('zoom-in', 'disc',
        ('C', 0, 0, [(6.75, 6.75), (5.75, 0)]),
        ('L', 1, 0, [(10.25, 10.25), (14.25, 14.25)]),
        ('G', 2, 0, [(5.15, 6.75), (8.35, 6.75)]),
        ('G', 2, 0, [(6.75, 5.15), (6.75, 8.35)]),
        pivots=[(7, 7), (11, 11), (6.75, 6.75)],
    )
    add('zoom-out', 'disc',
        ('C', 0, 0, [(6.75, 6.75), (5.75, 0)]),
        ('L', 1, 0, [(10.25, 10.25), (14.25, 14.25)]),
        ('G', 2, 0, [(5.15, 6.75), (8.35, 6.75)]),
        pivots=[(7, 7), (11, 11), (6.75, 6.75)],
    )
    add('filter', 'strip',
        ('L', 0, 0, [(1.75, 3.75), (14.25, 3.75)]),
        ('L', 1, 0, [(3.75, 8.25), (12.25, 8.25)]),
        ('L', 2, 0, [(5.75, 12.75), (10.25, 12.75)]),
    )
    # Rails break around two light rings. Each end of a rail turns about its outer end, so it can grow as its ring goes.
    add('sliders', 'tray',
        ('L', 0, 0, [(1.75, 4.25), (3, 4.25)]),
        ('L', 1, 0, [(9, 4.25), (14.25, 4.25)]),
        ('C', 2, 0, [(6, 4.25), (3, 0)]),
        ('L', 3, 0, [(1.75, 11.75), (7, 11.75)]),
        ('L', 4, 0, [(13, 11.75), (14.25, 11.75)]),
        ('C', 5, 0, [(10, 11.75), (3, 0)]),
        pivots=[(1.75, 4.25), (14.25, 4.25), (6, 4.25), (1.75, 11.75), (14.25, 11.75), (10, 11.75)],
    )
    # The front page leads; the page behind shows only its corner.
    # The sheet behind stops a unit and a quarter short of the one in front: its round ends grow with the pen, and at one unit they stuck to it.
    front, back = box(5, 5, 15, 15, 2.25), box(1, 1, 11, 11, 2.25)
    add('copy', 'square',
        ('A', 0, 9, [(3, 11), (1, 11), (1, 1), (11, 1), (11, 3)]),
        ('B', 1, 9, [(5, 5), (15, 5), (15, 15), (5, 15)]),
        solid=(*plates(0, ease(cut(back, grow(front)), .5)), *plates(1, front)),
    )
    # The clip is a solid bar: an outlined one leaves a counter thinner than its wall. It hangs a whole unit below the wall of
    # the boldest pen: any less, and its round corners look out under that as two nicks.
    clip, board = box(5, 1, 11, 5, 1.25), poly([(2, 2), (14, 2), (14, 15), (2, 15)], [1.5, 1.5, 2.5, 2.5])
    add('clipboard', 'upright', ('A', 0, 10, [(5.5, 2), (2, 2), (2, 15), (14, 15), (14, 2), (10.5, 2)]), *plates(0, clip),
        solid=plates(0, ease(cut(board, grow(clip)), .5), clip))
    add('scissors', 'square',
        ('C', 0, 0, [(4, 4), (3, 0)]),
        ('L', 0, 0, [(5.75, 5.5), (14.25, 12.625)]),
        ('C', 1, 0, [(4, 12), (3, 0)]),
        ('L', 1, 0, [(5.75, 10.5), (14.25, 3.375)]),
        pivots=[(8.75, 8)] * 2,  # their screw
        # The rings are open in the solid too: closed, they are the heads of two pins.
        solid=(curve(0, circle_arc(4, 4, 2.25, 40, 399)), ('L', 0, 0, [(5.75, 5.5), (14.25, 12.625)]),
               curve(1, circle_arc(4, 12, 2.25, -40, 319)), ('L', 1, 0, [(5.75, 10.5), (14.25, 3.375)])),
    )
    add('save', 'square',
        ('B', 0, 9, [(1.5, 1.5), (10.75, 1.5), (14.5, 5.25), (14.5, 14.5), (1.5, 14.5)]),
        ('Q', 0, 0, fillet_chain([(5.5, 13.5), (5.5, 9.75), (10.5, 9.75), (10.5, 13.5)], [0, 1.25, 1.25, 0])),
        ('G', 0, 0, [(6.25, 5.75), (9.75, 5.75)]),
        # The solid keeps its foot: open there, with the label over it, it was the letter A.
        solid=(('B', 0, 9, [(1.5, 1.5), (10.75, 1.5), (14.5, 5.25), (14.5, 14.5), (1.5, 14.5)]),
               ('Q', 0, 0, rail(box(4.75, 8.5, 11.25, 12.25, 1.25)[0], True)),
               ('G', 0, 0, [(6.25, 5), (9.75, 5)])),
    )
    # A tapered pail closed by a light lid that overhangs it. The grip rises little more than the line of the lid, and it
    # is solid: an arch with white under it needs two units more, and takes them from the pail. That was a basket, and
    # with a heavy pen the white closed all the same.
    add('trash', 'upright',
        # The pail is open: its walls end on the lid, so that white is seen as soon as that is lifted.
        ('A', 0, 11, [(2.8, 4.25), (3.75, 15), (12.25, 15), (13.2, 4.25)]),
        ('L', 1, 0, [(1.75, 3.75), (14.25, 3.75)]),
        ('P', 1, 0, fillet_chain([(5.75, 1), (10.25, 1), (10.25, 3.75), (5.75, 3.75)], [1.25, 1.25, 0, 0], True)),
        pivots=[(8, 8), (2.75, 3)],
        solid=(('B', 0, (11, 0), [(2.75, 5.5), (13.25, 5.5), (12.25, 15), (3.75, 15)]),
               ('L', 1, 0, [(1.75, 3.75), (14.25, 3.75)]),
               ('B', 1, 5, [(5.75, 1), (10.25, 1), (10.25, 4), (5.75, 4)])),
    )
    edit = pencil(half=3.2, band=3.3, box=(1.0, 1.0, 12.4, 12.4))
    add('edit', 'square',
        ('B', 1, 5, edit[0]),
        ('L', 0, 0, [(8, 14.25), (14.25, 14.25)]),
        pivots=[(8, 14.25), (5.75, 7.65)],  # where the fingers hold it, here and in the pens below
        # At this size a band leaves no white beside it, so only the solid has one.
        solid=(('B', 1, 5, edit[0]), ('G', 1, 0, edit[1]), ('L', 0, 0, [(8, 14.25), (14.25, 14.25)])),
    )
    add('pencil', 'square',
        ('B', 0, 5, pencil(half=3.1)[0]),
        ('G', 0, 0, pencil(half=3.1, band=2.9)[1]),
        pivots=[(6.5, 9.5)],
    )
    # A slit to the point would leave two needles of white, so the nib shows its round hole. That keeps its size at every pen.
    nib, hole = _fountain(), disc(6, 10, 1)
    add('pen', 'square', *shell(0, nib), *steady(0, hole), pivots=[(6.5, 9.5)], solid=plates(0, cut(nib, hole)))
    # The frame steps back and breaks open at its corner; one slim pencil rises out of it. The solid is the sheet, with a bay
    # for it that runs out at the corner.
    add('compose', 'square',
        ('A', 0, 12, [(7, 2.5), (1, 2.5), (1, 15), (13.5, 15), (13.5, 9)]),
        *plates(1, _quill()),
        pivots=[(8, 8), (9, 7)],
        solid=(*plates(0, ease(cut(box(1, 2.5, 13.5, 15, [3, 0, 3, 3]), grow(_quill(), 1.25)), .5)), *plates(1, _quill())),
    )
    add('eraser', 'square',
        ('B', 1, 6, _eraser()[0]),
        ('G', 1, 0, _eraser()[1]),
        ('L', 0, 0, [(8.25, 14.25), (14.25, 14.25)]),
    )
    link_a, link_b = _hooks()
    # Lines that keep their place at every pen: brought to the box of the frame, their long runs lose the diagonal.
    add('link', 'tray',
        ('T', 0, 0, link_a),
        ('T', 1, 0, link_b),
    )
    add('paperclip', 'upright',
        ('U', 0, 14, _paperclip()),
    )
    add('pin', 'square', *_pin())
    add('tag', 'square',
        ('B', 0, 7, [(1, 1), (8, 1), (15, 8), (8, 15), (1, 8)]),
        ('K', 0, 0, [(5.5, 5.5), (1, 0)]),
        # It hangs from its hole.
        pivots=[(5.5, 5.5)],
    )
    add('bookmark', 'upright',
        # The sides of the notch stand at 45 degrees. Its feet and its apex are one round, and the feet reach the keyline.
        *shell(0, poly([(3, 1), (13, 1), (13, 15 + 2**.5), (8, 10 + 2**.5), (3, 15 + 2**.5)], [2, 2, 1, 1, 1])),
    )
    add('flag', 'square',
        # The pole stands, and the cloth turns about it. Both are measured from their left edge, so that the pole goes on for the
        # wall of the cloth at every pen. Below the cloth it is as tall as two thirds of that.
        ('A', 0, 0, [(2, 14.25), (2, 3.75)]),
        ('B', 1, 6, [(2, 2), (14, 2), (11.5, 6), (14, 10), (2, 10)]),
        pivots=[(2.75, 14.25), (2.75, 6)],
    )
    add('heart', 'square',
        ('V', 0, 0, _heart()),
    )
    star, middle = five_star(side=3)
    add('star', 'disc', star, pivots=[middle])
    # The hand turns about its wrist.
    add('thumbs-up', 'square', *_thumb(), pivots=[(1.75, 10.625)])
    add('thumbs-down', 'square', *_thumb(True), pivots=[(1.75, 5.375)])
    add('grip-vertical', 'strip',
        ('K', 0, 0, [(5.5, 3), (1.25, 0)]),
        ('K', 0, 0, [(10.5, 3), (1.25, 0)]),
        ('K', 0, 0, [(5.5, 8), (1.25, 0)]),
        ('K', 0, 0, [(10.5, 8), (1.25, 0)]),
        ('K', 0, 0, [(5.5, 13), (1.25, 0)]),
        ('K', 0, 0, [(10.5, 13), (1.25, 0)]),
    )
    add('delete-left', 'tray',
        ('B', 0, 8, [(1, 8), (6, 2), (15, 2), (15, 14), (6, 14)]),
        ('G', 0, 0, [(7.5, 6.25), (11, 9.75)]),
        ('G', 0, 0, [(7.5, 9.75), (11, 6.25)]),
    )
    # Two signs of the keyboard: an arrow with a body to it, and a line that takes the other rail.
    up = poly([(8, .59), (15.91, 8.5), (11, 8.5), (11, 15), (5, 15), (5, 8.5), (.09, 8.5)], [1, 1, .25, 1, 1, .25, 1])
    add('shift', 'square', *shell(0, up))
    add('option', 'square',
        ('U', 0, 0, fillet_chain([(1.75, 3.25), (5.25, 3.25), (10.75, 12.75), (14.25, 12.75)], [0, 2, 2, 0])),
        ('S', 0, 0, [(10.75, 3.25), (14.25, 3.25)]),
    )
    # The page in front is half a unit larger than in `copy`: it holds a mark. Where the one behind ends at it the corners are
    # tighter, so that the line ends straight and not in the bend.
    front, back = box(4.5, 4.5, 15, 15, 2.25), box(1, 1, 11, 11, [2, 1.5, 2, 1.5])
    tick = ('G', 1, 0, [(8, 10), (9.25, 11.25), (11.5, 8.5)])
    add('copy-check', 'square',
        *rails(0, trim(rail(grow(back, -.75)[0], True), grow(front, HALO+.25))), *shell(0, front), tick,
        pivots=[(8, 8), (9.75, 9.75)],
        solid=(*plates(0, ease(cut(back, grow(front)), .5)), *shell(0, front), tick),
    )
    # A strike takes the inner ends of a link, and without them it is no chain. So it stays whole, steps back into the upper left and
    # leaves the corner to a cross.
    away = cross(12.5, 12.5)
    link_a, link_b = _hooks(2, 4.25, .5, -3.85, middle=6.75)
    add('link-off', 'square', ('U', 0, 0, link_a), ('U', 0, 0, link_b), *away, pivots=[(8, 8), (12.5, 12.5)])
    # Struck between its head and its guard, and clear of the strike on both sides: joined to it on one, the head was a house on a slope.
    side = [(4.5, 2.25, 1.5), (*valley((4.5, 2.25), 1.5, (-2.5, 3.25), 1.75, 4, -1), -4), (-2.5, 3.25, 1.75)]
    body = solid(rising(belt(*side, *[(u, -v, r) for u, v, r in reversed(side)])))
    band = lambda w: poly(rising([(-w, -12), (w, -12), (w, 12), (-w, 12)]), 0)
    needle, strike = ('U', 0, 0, rising(segment((-3.75, 0), (-8.25, 0)))), ('L', 1, 0, SLASH[3])
    add('pin-off', 'square', *[('U', 0, 0, run) for loop in grow(body, -PEN/2) for run in trim(rail(loop, True), band(2.25))], needle, strike,
        solid=(*plates(0, *apart(ease(cut(body, band(HALO))))), needle, strike))
    add('highlighter', 'square',
        *_highlighter()[0],
        ('L', 1, 0, [(1.75, 14.25), (7.25, 14.25)]),
        solid=(*_highlighter()[1], ('L', 1, 0, [(1.75, 14.25), (7.25, 14.25)])),
    )
    add('crop', 'square',
        ('T', 0, 0, _corner_path((4, 1.75), (4, 12), (14.25, 12), 1.5, 0)),
        ('T', 1, 0, _corner_path((1.75, 4), (12, 4), (12, 14.25), 1.5, 0)),
    )
    add('undo-dot', 'tray',
        ('S', 0, 0, [(5.0, 2.5), (1.75, 5.75), (5.0, 9.0)]),
        ('U', 0, 0, chain(segment((2.65, 5.75), (10.75, 5.75)), circle_arc(10.75, 9.25, 3.5, -90, 90),
                          segment((10.75, 12.75), (6.75, 12.75)))),
        ('K', 0, 0, [(3.25, 12.75), (1.25, 0)]),
    )
    add('check-double', 'strip',
        ('L', 0, 0, [(1.75, 8.5), (4.5, 11.25), (10, 4.75)]),
        ('L', 1, 0, [(8.75, 11.25), (14.25, 4.75)]),
    )
    # Two names, one drawing: a list narrowing to what is left.
    add('list-filter', 'strip',
        ('L', 0, 0, [(1.75, 3.75), (14.25, 3.75)]),
        ('L', 1, 0, [(3.75, 8.25), (12.25, 8.25)]),
        ('L', 2, 0, [(5.75, 12.75), (10.25, 12.75)]),
    )
