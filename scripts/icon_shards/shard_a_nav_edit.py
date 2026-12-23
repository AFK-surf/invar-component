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
from math import cos, dist, hypot, pi, sin, sqrt, tan

from icon_cut import HALO, SLASH, bar, box, cut, ease, grow, plates, poly, rail, rails, shell, trim
from icon_geom import (arrowhead, belt, chain, chase, circle_arc, clockwise_shell, concentric_clip,
                       fillet_chain, line as segment, polar, reaching, round_arrow, valley)

_R2 = sqrt(2)


def _diag(pts, cx=8.0, cy=8.0):
    """Map (u, v) on the rising diagonal frame to the grid: u runs to the top right."""
    return [(cx + (u + v) / _R2, cy + (v - u) / _R2) for u, v in pts]


def _rot(pts, deg, cx=8.0, cy=8.0):
    a = deg * pi / 180
    c, s = cos(a), sin(a)
    return [(cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c) for x, y in pts]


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


def _hooks(r=2.5, far=5.3, near=1.2, stub=-4.4, curl=60, struck=False):
    """Two open links on the rising diagonal, built from circular arcs and straight runs.
    Each turns in at its inner end and leaves its other run short, so the openings
    alternate across the axis and the two ends keep a full stroke of air between them.
    Struck, neither turns in: both run into the strike."""
    a0 = 90 - curl
    # Split each outer turn where the grid axes touch it, so every cubic node at an
    # extremum carries an axis-aligned tangent and square caps fit the keyline.
    turned = [circle_arc(-near, 0.0, r, a0, 90), segment((-near, r), (-far, r))], [circle_arc(near, 0.0, r, 180 + a0, 270), segment((near, -r), (far, -r))]
    if struck:
        turned = [segment((0, r), (-far, r))], [segment((0, -r), (far, -r))]
    a = chain(*turned[0],
              circle_arc(-far, 0.0, r, 90, 135), circle_arc(-far, 0.0, r, 135, 225),
              circle_arc(-far, 0.0, r, 225, 270), segment((-far, -r), (stub, -r)))
    b = chain(*turned[1],
              circle_arc(far, 0.0, r, 270, 315), circle_arc(far, 0.0, r, 315, 405),
              circle_arc(far, 0.0, r, 405, 450), segment((far, r), (-stub, r)))
    return _diag(a), _diag(b)


def _paperclip():
    """Three equally spaced runs on the diagonal joined by two half circles: a tight
    inner turn and a loose outer one whose diameter spans both other runs."""
    return concentric_clip(8, 8, 3, 4.0, angle=-45, inner_end=2.6, tail=-4.4)


def _heart(r=3.5, top=1.5, bottom=14.75, cleft=0.75, point=1):
    """Two equal circles side by side, one in the cleft and one at the point."""
    left, right = (8 - r, top + r, r), (8 + r, top + r, r)
    notch = valley(left[:2], r, right[:2], r, cleft, -1)
    return clockwise_shell(belt(left, (*notch, -cleft), right, (8, bottom - point, point)))


def _star(hollow=.5, side=4):
    """A star of five equal points, 14 across, and the middle it is turned about.

    Its hollows lie half way between the middle and the points. The points are then rounded by one unit and get shorter,
    so in the end a hollow lies three fifths of the way out. Any fuller and the star is a flower at 12 points.
    """
    r = 7.
    for _ in range(12):
        edge = reaching([polar(8, 8, r * (hollow if i % 2 else 1), 36 * i - 90) for i in range(10)], side)
        xs, ys = zip(*edge)
        r *= 14 / (max(xs) - min(xs))
    up = 8 - (min(ys) + max(ys)) / 2
    return ('B', 0, side, [(x, y + up) for x, y in edge]), (8, 8 + up)


def _pin(lean=45, cap=3.75, waist=2.5, guard=4.4, plate=7.7, gap=0.25, flare=2.3, reach=5.6):
    """A push pin leaned onto the diagonal: a flat cap, a waist, a wide guard, and a needle
    that ends inside the wall of the guard at every pen."""
    body = [(8 - cap, 1.0), (8 + cap, 1.0), (8 + waist, 3.2), (8 + waist, plate - flare),
            (8 + guard, plate), (8 - guard, plate), (8 - waist, plate - flare), (8 - waist, 3.2)]
    needle = [(8.0, plate + gap), (8.0, plate + gap + reach)]
    body, needle = _rot(body, lean, 8, 8), _rot(needle, lean, 8, 8)
    for _ in range(4):
        xs = [x for x, _ in body] + [x + d for x, _ in needle for d in (-0.75, 0.75)]
        ys = [y for _, y in body] + [y + d for _, y in needle for d in (-0.75, 0.75)]
        cx, cy = (min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2
        k = (14 - 1.5) / (max(max(xs) - min(xs), max(ys) - min(ys)) - 1.5)
        body = [(8 + (x - cx) * k, 8 + (y - cy) * k) for x, y in body]
        needle = [(8 + (x - cx) * k, 8 + (y - cy) * k) for x, y in needle]
    return body, needle


def _quill(tip=(5.6, 10.4), end=(14, 2), taper=2.75, point=0.75):
    """A slim solid pen on the diagonal, cut from three circles: a round end, a barrel of the same circle and a round
    point, no finer than the end of a line: a needle is gone at 16."""
    ux, uy = (end[0] - tip[0]) / dist(tip, end), (end[1] - tip[1]) / dist(tip, end)
    barrel = (tip[0] + taper * ux, tip[1] + taper * uy, 1)
    return clockwise_shell(belt((tip[0] + point * ux, tip[1] + point * uy, point), barrel, (*end, 1), barrel))


def _eraser(half=3.15, length=5.5, band=-0.9, top=12.6):
    """A block eraser on the diagonal, its worn end split off by one band, above its wipe."""
    body = [(-length, -half), (length, -half), (length, half), (-length, half)]
    mark = [(band, 1.25 - half), (band, half - 1.25)]
    body, mark = _diag(body), _diag(mark)
    xs, ys = [x for x, _ in body], [y for _, y in body]
    k = min(14 / (max(xs) - min(xs)), (top - 1) / (max(ys) - min(ys)))
    fit = lambda q: [(1 + (x - min(xs)) * k, 1 + (y - min(ys)) * k) for x, y in q]
    return fit(body), fit(mark)


def _thumb(down=False):
    """A hand with its cuff. The thumb is one slant from the cuff to its round end,
    wide enough to keep a unit of white inside, and starts where the cuff's seam ends."""
    hand = fillet_chain([(1, 6.5), (5.75, 6.5), (7.5, 1), (11.25, 1), (11.25, 6.5),
                         (15.25, 6.5), (13.75, 14.75), (1, 14.75)],
                        [1.5, 0.75, 1.75, 1.75, 0.75, 1.75, 2, 1.5], True)
    cuff = [(5.25, 7.25), (5.25, 14)]
    if down:
        hand = [(x, 16 - y) for x, y in hand]
        cuff = [(x, 16 - y) for x, y in cuff]
    return clockwise_shell(hand), cuff


def _shaft(tail, tip, back=0.9):
    """A shaft that stops just short of its head, so a square cap never pokes through a mitred point."""
    d = hypot(tip[0] - tail[0], tip[1] - tail[1])
    return [tail, (tip[0] - (tip[0] - tail[0]) * back / d, tip[1] - (tip[1] - tail[1]) * back / d)]


def _fit(shells, rails=(), box=(1.0, 1.0, 15.0, 15.0), anchor=(0.5, 0.5)):
    """Scale outer boundaries and centrelines into a box by their ink, keeping proportions:
    a round cap stays half a stroke past its centreline whatever the scale. `anchor` places
    the drawing where the box has room to spare."""
    for _ in range(4):
        xs = [x for q in shells for x, _ in q] + [x + d for q in rails for x, _ in q for d in (-0.75, 0.75)]
        ys = [y for q in shells for _, y in q] + [y + d for q in rails for _, y in q for d in (-0.75, 0.75)]
        w, h = max(xs) - min(xs), max(ys) - min(ys)
        k = min((box[2] - box[0]) / w, (box[3] - box[1]) / h)
        ox = box[0] + (box[2] - box[0] - w * k) * anchor[0]
        oy = box[1] + (box[3] - box[1] - h * k) * anchor[1]
        x0, y0 = min(xs), min(ys)
        shells = [[(ox + (x - x0) * k, oy + (y - y0) * k) for x, y in q] for q in shells]
        rails = [[(ox + (x - x0) * k, oy + (y - y0) * k) for x, y in q] for q in rails]
    return shells, rails


def _pencil(tail=6.6, tip=-9.8, half=2.95, cone=5.0, band=3.5, box=(1.0, 1.0, 15.0, 15.0), anchor=(0.5, 0.5)):
    """One-piece pencil on the diagonal: a sharpened point welded to the barrel, and a single
    band where the barrel meets its end."""
    shell = _diag([(tip, 0.0), (tip + cone, -half), (tail, -half), (tail, half), (tip + cone, half)])
    mark = _diag([(band, 1.0 - half), (band, half - 1.0)])
    (shell,), (mark,) = _fit([shell], [mark], box, anchor)
    return shell, mark


def _highlighter(half=2.6, head=1.95, end=6.4, shoulder=-0.6, front=-3.4, cut=-5.4, box=(1.0, 1.0, 15.0, 12.2)):
    """One-piece chisel marker: a broad barrel whose end tapers into the head, the head cut
    on a slant so its writing edge faces the line below; one band marks the cap seam and
    ends where the taper begins."""
    shell = _diag([(cut, head), (front, -head), (shoulder, -half), (end, -half), (end, half), (shoulder, half)])
    band = _diag([(shoulder + 0.75, 1.0 - half), (shoulder + 0.75, half - 1.0)])
    (shell,), (band,) = _fit([shell], [band], box, (1.0, 0.5))
    return shell, band


def _fountain(w=3.5, tip=-8.4, widest=-1.6, neck=1.0, half=2.3, end=6.6):
    """A fountain-pen nib welded to its barrel, symmetric on the diagonal: the point opens
    to a broad diamond, steps in at the collar, then runs on as a straight barrel."""
    shell = _diag([(tip, 0.0), (widest, -w), (neck, -half), (end, -half), (end, half), (neck, half), (widest, w)])
    return _fit([shell])[0][0]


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
    add('chevrons-up-down', 'cross',
        ('L', 0, 0, [(5, 6.25), (8, 3.75), (11, 6.25)]),
        ('L', 1, 0, [(5, 9.75), (8, 12.25), (11, 9.75)]),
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
    # Four arrows from one crossing, the sign everybody knows. The arms are as long as four heads leave room for: the white
    # in a mouth is small, and the ends of two neighbours stay a unit apart.
    add('move', 'square',
        ('L', 0, 0, [(2.4, 8), (13.6, 8)]),
        ('L', 0, 0, [(8, 2.4), (8, 13.6)]),
        *[('L', 0, 0, arrowhead(polar(8, 8, 6.5, way), way, 2.25)) for way in (0, 90, 180, 270)],
    )
    # Frame corners are rims: they take the suite's corner like every box does.
    add('maximize', 'square',
        ('A', 0, 12, [(1, 5.75), (1, 1), (5.75, 1)]),
        ('A', 0, 12, [(10.25, 1), (15, 1), (15, 5.75)]),
        ('A', 0, 12, [(15, 10.25), (15, 15), (10.25, 15)]),
        ('A', 0, 12, [(5.75, 15), (1, 15), (1, 10.25)]),
    )
    add('minimize', 'square',
        ('T', 0, 0, _corner_path((5.75, 1.75), (5.75, 5.75), (1.75, 5.75), 1.5, 0)),
        ('T', 0, 0, _corner_path((14.25, 5.75), (10.25, 5.75), (10.25, 1.75), 1.5, 0)),
        ('T', 0, 0, _corner_path((10.25, 14.25), (10.25, 10.25), (14.25, 10.25), 1.5, 0)),
        ('T', 0, 0, _corner_path((1.75, 10.25), (5.75, 10.25), (5.75, 14.25), 1.5, 0)),
    )
    add('expand', 'square',
        ('L', 0, 0, _shaft((9.25, 6.75), (14.25, 1.75))),
        ('L', 0, 0, [(9.75, 1.75), (14.25, 1.75), (14.25, 6.25)]),
        ('L', 0, 0, _shaft((6.75, 9.25), (1.75, 14.25))),
        ('L', 0, 0, [(6.25, 14.25), (1.75, 14.25), (1.75, 9.75)]),
    )
    # A player's button: two corners of `maximize`, nearer each other. Every set has them two thirds of its square across,
    # so that the button stays as large whichever set is on.
    near, far, arm = 8/3, 40/3, 4.75
    add('expand-corners', 'square',
        ('A', 0, 12, [(far-arm, near), (far, near), (far, near+arm)]),
        ('A', 0, 12, [(near+arm, far), (near, far), (near, far-arm)]),
    )
    add('redo', 'tray',
        ('L', 0, 0, [(10.75, 3.25), (14, 6.5), (10.75, 9.75)]),
        ('Y', 0, 0, [(13.1, 6.5), (6, 10), (3.5, 3.5), (-1.5707963267948966, -3.141592653589793), (11, 13.5)]),
    )
    add('undo', 'tray',
        ('L', 0, 0, [(5.25, 3.25), (2, 6.5), (5.25, 9.75)]),
        ('Y', 0, 0, [(2.9, 6.5), (10, 10), (3.5, 3.5), (-1.5707963267948966, 3.141592653589793), (5, 13.5)]),
    )
    add('refresh', 'disc',
        *[('U', 0, 0, arc) for arc in chase()[0]],
        *[('S', 0, 0, head) for head in chase()[1]],
    )
    for name, left in (('rotate-ccw', True), ('rotate-cw', False)):
        run, head = round_arrow(left=left)
        add(name, 'disc', ('U', 0, 0, run), ('S', 0, 0, head))
    add('reply', 'tray',
        ('L', 0, 0, [(5.0, 2.5), (1.75, 5.75), (5.0, 9.0)]),
        ('T', 0, 0, chain(segment((2.65, 5.75), (8.75, 5.75)), circle_arc(8.75, 11.25, 5.5, -90, 0),
                          segment((14.25, 11.25), (14.25, 13.5)))),
    )
    add('sort-asc', 'tray',
        ('L', 0, 0, [(1.75, 3.75), (5.25, 3.75)]),
        ('L', 1, 0, [(1.75, 8.25), (9.75, 8.25)]),
        ('L', 2, 0, [(1.75, 12.75), (14.25, 12.75)]),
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
    dart = poly([(15.5, 0.5), (10.25, 16.25), (6.25, 9.75), (-0.25, 5.75)], [1.75, 1, 1.5, 1])
    add('send', 'triangle',
        *shell(0, dart),
        ('G', 0, 0, [(6.5, 9.5), (10.25, 5.75)]),
        dx=1,
        solid=(*shell(0, dart), ('Q', 0, 0, rail(bar((4.75, 11.25), (10.5, 5.5))[0], True))),
    )
    add('share', 'square',
        ('K', 0, 0, [(3.15, 8), (2, 0)]),
        ('K', 0, 0, [(12.85, 3.15), (2, 0)]),
        ('K', 0, 0, [(12.85, 12.85), (2, 0)]),
        ('L', 0, 0, _spoke((3.15, 8), (12.85, 3.15), 1.2)),
        ('L', 0, 0, _spoke((3.15, 8), (12.85, 12.85), 1.2)),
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
        ('K', 0, 0, [(3.25, 8), (1.25, 0)]),
        ('K', 1, 0, [(8, 8), (1.25, 0)]),
        ('K', 2, 0, [(12.75, 8), (1.25, 0)]),
    )
    add('more-horizontal', 'strip',
        ('K', 0, 0, [(3.25, 8), (1.25, 0)]),
        ('K', 1, 0, [(8, 8), (1.25, 0)]),
        ('K', 2, 0, [(12.75, 8), (1.25, 0)]),
    )
    add('more-vertical', 'strip',
        ('K', 0, 0, [(8, 3.25), (1.25, 0)]),
        ('K', 0, 0, [(8, 8), (1.25, 0)]),
        ('K', 0, 0, [(8, 12.75), (1.25, 0)]),
    )
    add('menu', 'strip',
        ('L', 0, 0, [(1.75, 3.75), (14.25, 3.75)]),
        ('L', 1, 0, [(1.75, 8.25), (14.25, 8.25)]),
        ('L', 2, 0, [(1.75, 12.75), (14.25, 12.75)]),
    )
    add('search', 'disc',
        ('C', 0, 0, [(6.75, 6.75), (5.75, 0)]),
        ('L', 1, 0, [(10.25, 10.25), (14.25, 14.25)]),
        pivots=[(14.25, 14.25)] * 2,
    )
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
        ('L', 1, 0, [(4.25, 8.25), (11.75, 8.25)]),
        ('L', 2, 0, [(6.75, 12.75), (9.25, 12.75)]),
    )
    # Rails break around two light rings. Each end of a rail turns about its outer end, so it can grow as its ring goes.
    add('sliders', 'tray',
        ('L', 0, 0, [(1.75, 4.25), (3.25, 4.25)]),
        ('L', 1, 0, [(8.25, 4.25), (14.25, 4.25)]),
        ('C', 2, 0, [(5.75, 4.25), (2.5, 0)]),
        ('L', 3, 0, [(1.75, 11.75), (7.75, 11.75)]),
        ('L', 4, 0, [(12.75, 11.75), (14.25, 11.75)]),
        ('C', 5, 0, [(10.25, 11.75), (2.5, 0)]),
        pivots=[(1.75, 4.25), (14.25, 4.25), (5.75, 4.25), (1.75, 11.75), (14.25, 11.75), (10.25, 11.75)],
    )
    # The front page leads; the page behind shows only its corner.
    # The sheet behind stops one unit short of the one in front.
    front, back = box(5, 5, 15, 15, 2.25), box(1, 1, 11, 11, 2.25)
    add('copy', 'square',
        ('A', 0, 9, [(3.25, 11), (1, 11), (1, 1), (11, 1), (11, 3.25)]),
        ('B', 1, 9, [(5, 5), (15, 5), (15, 15), (5, 15)]),
        solid=(*plates(0, ease(cut(back, grow(front)), .5)), *plates(1, front)),
    )
    # The clip is a solid bar: an outlined one leaves a counter thinner than its wall.
    add('clipboard', 'upright',
        ('A', 0, 10, [(5.5, 2.5), (2, 2.5), (2, 15), (14, 15), (14, 2.5), (10.5, 2.5)]),
        ('P', 0, 0, clockwise_shell(fillet_chain([(5, 1), (11, 1), (11, 5), (5, 5)], 1.25, True))),
        solid=(('P', 0, 0, clockwise_shell(fillet_chain([(2, 2.5), (4, 2.5), (4, 6), (12, 6), (12, 2.5), (14, 2.5), (14, 15), (2, 15)],
                                                        [1.5, 0, 1.5, 1.5, 0, 1.5, 2.5, 2.5], True))),
               ('P', 0, 0, clockwise_shell(fillet_chain([(5, 1), (11, 1), (11, 5), (5, 5)], 1.25, True)))),
    )
    add('scissors', 'square',
        ('C', 0, 0, [(3.75, 3.75), (2.75, 0)]),
        ('L', 0, 0, [(5.25, 5), (14, 12.75)]),
        ('C', 1, 0, [(3.75, 12.25), (2.75, 0)]),
        ('L', 1, 0, [(5.25, 11), (14, 3.25)]),
    )
    add('save', 'square',
        ('B', 0, 9, [(1.5, 1.5), (10.75, 1.5), (14.5, 5.25), (14.5, 14.5), (1.5, 14.5)]),
        ('Q', 0, 0, fillet_chain([(5, 13.5), (5, 9.5), (11, 9.5), (11, 13.5)], [0, 1.25, 1.25, 0])),
        ('G', 0, 0, [(6.5, 5.75), (9.5, 5.75)]),
        solid=(('B', 0, 9, [(1.5, 1.5), (10.75, 1.5), (14.5, 5.25), (14.5, 14.5), (1.5, 14.5)]),
               ('Q', 0, 0, fillet_chain([(4.75, 9.25), (11.25, 9.25), (11.25, 16), (4.75, 16)], [1.25, 1.25, 0, 0], True)),
               ('G', 0, 0, [(6.5, 5.5), (9.5, 5.5)])),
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
    edit = _pencil(box=(1.0, 1.0, 12.4, 12.4))
    add('edit', 'square',
        ('B', 1, 5, edit[0]),
        ('L', 0, 0, [(8, 14.25), (14.25, 14.25)]),
        pivots=[(8, 14.25), (1.5, 11.9)],
        # At this size a band leaves no white beside it, so only the solid has one.
        solid=(('B', 1, 5, edit[0]), ('G', 1, 0, edit[1]), ('L', 0, 0, [(8, 14.25), (14.25, 14.25)])),
    )
    add('pencil', 'square',
        ('B', 0, 5, _pencil()[0]),
        ('G', 0, 0, _pencil()[1]),
        pivots=[(1.5, 14.5)],
    )
    # A slit to the point would leave two needles of white, so the nib shows its round hole.
    add('pen', 'square',
        ('B', 0, 5, _fountain()),
        ('K', 0, 0, [(6.25, 9.75), (1, 0)]),
        pivots=[(1.5, 14.5)],
    )
    # The frame steps back and breaks open at its corner; one slim pen rises out of it.
    add('compose', 'square',
        ('A', 0, 12, [(7, 2.5), (1, 2.5), (1, 15), (13.5, 15), (13.5, 9)]),
        ('P', 1, 0, _quill()),
        pivots=[(8, 8), (5.25, 10.75)],
    )
    add('eraser', 'square',
        ('B', 1, 6, _eraser()[0]),
        ('G', 1, 0, _eraser()[1]),
        ('L', 0, 0, [(8.25, 14.25), (14.25, 14.25)]),
    )
    link_a, link_b = _hooks()
    add('link', 'tray',
        ('T', 0, 0, link_a),
        ('T', 1, 0, link_b),
    )
    add('paperclip', 'upright',
        ('U', 0, 14, _paperclip()),
    )
    pin_body, pin_needle = _pin()
    add('pin', 'square',
        ('B', 0, 5, pin_body),
        ('L', 0, 0, pin_needle),
    )
    add('tag', 'square',
        ('B', 0, 7, [(1, 1), (8, 1), (15, 8), (8, 15), (1, 8)]),
        ('K', 0, 0, [(5.5, 5.5), (1, 0)]),
        # It hangs from its hole.
        pivots=[(5.5, 5.5)],
    )
    add('bookmark', 'upright',
        ('B', 0, 8, [(3, 1), (13, 1), (13, 15), (8, 12.67), (3, 15)]),
    )
    add('flag', 'square',
        # The pole stands; the cloth is one line from the pole round and back to it, and
        # turns about it. The pole below the cloth is as tall as two thirds of the cloth.
        ('L', 0, 0, [(2.75, 2.75), (2.75, 14.25)]),
        ('A', 1, 6, [(2, 8.25), (2, 1), (14, 1), (11.5, 5), (14, 9), (2.75, 9)]),
        pivots=[(2.75, 14.25), (2.75, 5)],
        solid=(('L', 0, 0, [(2.75, 2.75), (2.75, 14.25)]), ('B', 1, 6, [(2, 1), (14, 1), (11.5, 5), (14, 9), (2, 9)])),
    )
    add('heart', 'square',
        ('V', 0, 0, _heart()),
    )
    # The points take a wide round and the hollows a tight one: with one round for
    # both, the points are the sharp ones and fill to wedges.
    star, middle = _star()
    add('star', 'disc', star, pivots=[middle])
    add('thumbs-up', 'square',
        ('V', 0, 0, _thumb()[0]),
        ('G', 0, 0, _thumb()[1]),
        # The hand turns about its wrist.
        pivots=[(1.75, 10.625)],
        solid=(('V', 0, 0, _thumb()[0]), ('G', 0, 0, _thumb()[1])),
    )
    add('thumbs-down', 'square',
        ('V', 0, 0, _thumb(True)[0]),
        ('G', 0, 0, _thumb(True)[1]),
        pivots=[(1.75, 5.375)],
        solid=(('V', 0, 0, _thumb(True)[0]), ('G', 0, 0, _thumb(True)[1])),
    )
    add('grip-vertical', 'strip',
        ('K', 0, 0, [(5.5, 2.25), (1.25, 0)]),
        ('K', 0, 0, [(10.5, 2.25), (1.25, 0)]),
        ('K', 0, 0, [(5.5, 8), (1.25, 0)]),
        ('K', 0, 0, [(10.5, 8), (1.25, 0)]),
        ('K', 0, 0, [(5.5, 13.75), (1.25, 0)]),
        ('K', 0, 0, [(10.5, 13.75), (1.25, 0)]),
    )
    add('delete-left', 'tray',
        ('B', 0, 8, [(1, 8), (6, 2), (15, 2), (15, 14), (6, 14)]),
        ('G', 1, 0, [(7.5, 6.25), (11, 9.75)]),
        ('G', 1, 0, [(7.5, 9.75), (11, 6.25)]),
        pivots=[(8, 8), (9.25, 8)],
    )
    # Two signs of the keyboard: an arrow with a body to it, and a line that takes the other rail.
    up = poly([(8, 1.25), (15, 8.25), (11.25, 8.25), (11.25, 14.75), (4.75, 14.75), (4.75, 8.25), (1, 8.25)], [1, .75, .25, 1.25, 1.25, .25, .75])
    add('shift', 'square', *shell(0, up))
    add('option', 'square',
        ('U', 0, 0, fillet_chain([(1.75, 3.5), (5.25, 3.5), (10.75, 12.5), (14.25, 12.5)], [0, 1.5, 1.5, 0])),
        ('L', 0, 0, [(10.75, 3.5), (14.25, 3.5)]),
    )
    add('copy-check', 'square',
        *rails(0, trim(rail(grow(back, -.75)[0], True), grow(front, HALO))), *shell(0, front),
        ('G', 1, 0, [(8.25, 10.25), (9.5, 11.5), (11.75, 8.75)]),
        pivots=[(8, 8), (10, 10)],
        solid=(*plates(0, ease(cut(back, grow(front)), .5)), ('V', 0, 0, rail(front[0], True)), ('G', 1, 0, [(8.25, 10.25), (9.5, 11.5), (11.75, 8.75)])),
    )
    link_a, link_b = _hooks(struck=True)
    add('link-off', 'tray',
        ('T', 0, 0, link_a),
        ('T', 1, 0, link_b),
        SLASH,
    )
    # A strike would run along the collar and leave two sticks that cross.
    # The cross takes a corner instead, and the whole pin steps back from it.
    pin_body, pin_needle = ([(1 + .84 * (x - 1), 1 + .84 * (y - 1)) for x, y in run] for run in (pin_body, pin_needle))
    add('pin-off', 'square',
        ('B', 0, 5, pin_body),
        ('L', 0, 0, pin_needle),
        *[('L', 1, 0, [(10.25, 12.25 - s * 2), (14.25, 12.25 + s * 2)]) for s in (1, -1)],
        pivots=[(8, 8), (12.25, 12.25)],
    )
    add('highlighter', 'square',
        ('B', 0, 5, _highlighter()[0]),
        ('G', 0, 0, _highlighter()[1]),
        ('L', 1, 0, [(1.75, 14.25), (7.25, 14.25)]),
    )
    add('crop', 'square',
        ('T', 0, 0, _corner_path((4, 1.75), (4, 12), (14.25, 12), 1.5, 0)),
        ('T', 1, 0, _corner_path((1.75, 4), (12, 4), (12, 14.25), 1.5, 0)),
    )
    add('undo-dot', 'tray',
        ('L', 0, 0, [(5.0, 2.75), (1.75, 6.0), (5.0, 9.25)]),
        ('T', 0, 0, chain(segment((2.65, 6.0), (10.75, 6.0)), circle_arc(10.75, 9.5, 3.5, -90, 90),
                          segment((10.75, 13.0), (6.75, 13.0)))),
        ('K', 0, 0, [(3.25, 13.0), (1.25, 0)]),
    )
    add('check-double', 'strip',
        ('L', 0, 0, [(1.75, 8.5), (4.5, 11.25), (10, 4.75)]),
        ('L', 1, 0, [(8.75, 11.25), (14.25, 4.75)]),
    )
    # Two names, one drawing: a list narrowing to what is left.
    add('list-filter', 'strip',
        ('L', 0, 0, [(1.75, 3.75), (14.25, 3.75)]),
        ('L', 1, 0, [(4.25, 8.25), (11.75, 8.25)]),
        ('L', 2, 0, [(6.75, 12.75), (9.25, 12.75)]),
    )
