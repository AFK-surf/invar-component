"""Navigation, Editing drawings on the 16-unit grid.

Each rail is (kind, part, side or clearance, points). See KINDS in the compiler.
Arc angles are radians. Filled names reuse their base outline.

Shared skeletons, decided once and reused by every drawing below:
- a bare arrow head opens at 90 degrees and its shaft stops short of the point;
- an action leans on the 45 degree diagonal (link, send, pencils, nib, marker, pin, clip);
- a container that lets its subject out breaks open where the subject leaves
  (compose, external link), the break about a stroke and a half wide;
- every "-off" shares one diagonal strike and its clearance.
Construction helpers below compute points from proportions; no outline is copied.
"""
from math import cos, hypot, pi, sin, sqrt, tan

from icon_geom import (bearing, chain, circle_arc, circle_line_tangent, clockwise_shell,
                       concentric_clip, fillet_chain, line as segment)

_R2 = sqrt(2)


def _diag(pts, cx=8.0, cy=8.0):
    """Map (u, v) on the rising diagonal frame to the grid: u runs to the top right."""
    return [(cx + (u + v) / _R2, cy + (v - u) / _R2) for u, v in pts]


def _rot(pts, deg, cx=8.0, cy=8.0):
    a = deg * pi / 180
    c, s = cos(a), sin(a)
    return [(cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c) for x, y in pts]


def _move(pts, dx, dy):
    return [(x + dx, y + dy) for x, y in pts]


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


def _flat(pts, n=6):
    """Sample a cubic chain into a polyline, so a mitred variant measures the curve itself."""
    out = [pts[0]]
    for i in range(0, len(pts) - 1, 3):
        p0, p1, p2, p3 = pts[i:i + 4]
        for k in range(1, n + 1):
            t = k / n
            u = 1 - t
            out.append(tuple(u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d
                             for a, b, c, d in zip(p0, p1, p2, p3)))
    return out


def _hooks(r=2.5, far=5.3, near=1.2, stub=-4.4, curl=60):
    """Two open links on the rising diagonal, built from circular arcs and straight runs.
    Each turns in at its inner end and leaves its other run short, so the openings
    alternate across the axis and the two ends keep a full stroke of air between them."""
    a0 = 90 - curl
    # Split each outer turn where the grid axes touch it, so every cubic node at an
    # extremum carries an axis-aligned tangent and square caps fit the keyline.
    a = chain(circle_arc(-near, 0.0, r, a0, 90), segment((-near, r), (-far, r)),
              circle_arc(-far, 0.0, r, 90, 135), circle_arc(-far, 0.0, r, 135, 225),
              circle_arc(-far, 0.0, r, 225, 270), segment((-far, -r), (stub, -r)))
    b = chain(circle_arc(near, 0.0, r, 180 + a0, 270), segment((near, -r), (far, -r)),
              circle_arc(far, 0.0, r, 270, 315), circle_arc(far, 0.0, r, 315, 405),
              circle_arc(far, 0.0, r, 405, 450), segment((far, r), (-stub, r)))
    return _diag(a), _diag(b)


def _paperclip():
    """Three equally spaced runs on the diagonal joined by two half circles: a tight
    inner turn and a loose outer one whose diameter spans both other runs."""
    return concentric_clip(8, 8, 3.15, 4.0, angle=-45, inner_end=2.6, tail=-4.4)


def _heart(r=3.6, apart=3.4, top=1.45, tip=15.15, cusp=0.75, point=0.75):
    """Two equal circles that overlap at the top, two straight tangents down to the point,
    and two small round fillets: one in the cleft, one at the point."""
    cy = top + r
    left, right = (8 - apart, cy), (8 + apart, cy)
    # The cleft fillet touches both circles from outside.
    fy = cy - sqrt((r + cusp) ** 2 - apart ** 2)
    f = (8.0, fy)
    on = lambda c: (c[0] + (f[0] - c[0]) * r / (r + cusp), c[1] + (f[1] - c[1]) * r / (r + cusp))
    cl, cr = on(left), on(right)
    # Tangents from the point, rounded where they meet.
    t = (8.0, tip)
    pr = circle_line_tangent(right, r, t, 1)
    pl = circle_line_tangent(left, r, t, -1)
    if pr[0] < 8:
        pr = circle_line_tangent(right, r, t, -1)
        pl = circle_line_tangent(left, r, t, 1)
    bottom = fillet_chain([pr, t, pl], [0, point, 0])
    up = lambda c, p, q: circle_arc(*c, r, bearing(c, p), bearing(c, p) + (bearing(c, q) - bearing(c, p)) % 360)
    shell = chain(up(right, cr, pr), bottom, up(left, pl, cl),
                  circle_arc(*f, cusp, bearing(f, cl), bearing(f, cl) - (bearing(f, cl) - bearing(f, cr)) % 360),
                  closed=True)
    return clockwise_shell(shell)


def _star(inner=0.47):
    r = 7.0 / sin(72 * pi / 180)
    top = 8 - r * (1 + cos(36 * pi / 180)) / 2
    cy = top + r
    out = []
    for i in range(10):
        a = (-90 + 36 * i) * pi / 180
        k = r if i % 2 == 0 else r * inner
        out.append((8 + k * cos(a), cy + k * sin(a)))
    return out


def _pin(lean=45, cap=3.4, waist=2.1, guard=4.4, plate=7.7, gap=0.05, flare=2.3, reach=5.8):
    """A push pin leaned onto the diagonal: a flat cap, a waist, a wide guard, and a needle
    welded into the guard. The shared strike of "pin-off" crosses it square through the
    guard, leaving two whole pieces, the head and the needle."""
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


def _graphite(cx=8.0, cy=8.0, tail=7.2, tip=-9.9, half=2.7, cone=4.6, lead=2.0, air=1.5, band=2.9):
    """A pencil in three pieces on the diagonal: the barrel with its sharpened wood, then a
    clean gap and a solid graphite point that writes."""
    wood = tip + lead + air
    flat = half * (1 - (wood - tip) / cone)
    shell = _diag([(wood, -flat), (tip + cone, -half), (tail, -half), (tail, half), (tip + cone, half), (wood, flat)], cx, cy)
    point = tip + lead
    tipw = half * (1 - (point - tip) / cone)
    lead_pts = _Bez(tip, 0.0).line(point, -tipw).line(point, tipw).line(tip, 0.0).done(lambda q: _diag([q], cx, cy)[0])
    mark = _diag([(band, 1.0 - half), (band, half - 1.0)], cx, cy)
    return shell, lead_pts, mark


def _quill(tip=(5.6, 10.4), end=(14.05, 1.95), half=1.0, taper=2.6):
    """A slim solid pen on the diagonal: a round end, then a quick taper to its point."""
    length = hypot(end[0] - tip[0], end[1] - tip[1])
    ux, uy = (end[0] - tip[0]) / length, (end[1] - tip[1]) / length

    def at(p):
        return (tip[0] + p[0] * ux - p[1] * uy, tip[1] + p[0] * uy + p[1] * ux)

    k = _Bez(0, 0).line(taper, -half).line(length, -half).arc(length, 0, half, -90, 90).line(taper, half).line(0, 0)
    return k.done(at)


def _marker(half=3.3, front=-4.2, cut=-6.2, gap=1.8, top=11.6, end=5.3):
    """A chisel marker on the diagonal: a long barrel, a clean gap, then a solid chisel head
    whose slanted cut faces the page, above the line it draws."""
    body = [(-1.2, -half), (end, -half), (end, half), (-1.2, half)]
    back = -1.2 - gap
    head = (_Bez(back, -half).corner(front, -half, cut, half, 0.45)
            .corner(cut, half, back, half, 0.45).line(back, half).line(back, -half).done())
    body, head = _diag(body), _diag(head)
    pts = body + head
    xs, ys = [x for x, _ in pts], [y for _, y in pts]
    k = min(14 / (max(xs) - min(xs)), (top - 1) / (max(ys) - min(ys)))
    fit = lambda q: [(15 - (max(xs) - x) * k, 1 + (y - min(ys)) * k) for x, y in q]
    return fit(body), fit(head)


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
    """A hand with its cuff, every turn a fillet on a straight-edged outline."""
    hand = fillet_chain([(1, 6.35), (5.1, 6.35), (7.25, 3.65), (7.95, 0.9), (10.7, 0.9), (10.7, 6.3),
                         (15.25, 6.3), (13.5, 14.6), (1, 14.6)],
                        [1.25, 1.8, 1.4, 1.37, 1.55, 0.65, 2.1, 2.1, 1.25], True)
    cuff = [(5.15, 7.0), (5.15, 13.85)]
    hand = [(x + 0.125, y + 0.25) for x, y in hand]
    cuff = [(x + 0.125, y + 0.25) for x, y in cuff]
    if down:
        hand = [(x, 16 - y) for x, y in hand]
        cuff = [(x, 16 - y) for x, y in cuff]
    return clockwise_shell(hand), cuff


def _shaft(tail, tip, back=0.9):
    """A shaft that stops just short of its head, so a square cap never pokes through a mitred point."""
    d = hypot(tip[0] - tail[0], tip[1] - tail[1])
    return [tail, (tip[0] - (tip[0] - tail[0]) * back / d, tip[1] - (tip[1] - tail[1]) * back / d)]


def _fit_box(shell, *rest):
    """Scale and centre an outer boundary (and what rides on it) to the 14-unit keyline."""
    xs = [x for x, _ in shell]
    ys = [y for _, y in shell]
    k = 14 / max(max(xs) - min(xs), max(ys) - min(ys))
    cx, cy = (min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2
    return [[(8 + (x - cx) * k, 8 + (y - cy) * k) for x, y in pts] for pts in (shell, *rest)]


def _nib(w=3.3, tip=-8.4, shoulder=0.5, seat=2.3, back=5.6, hole=-1.4, r=0.75, start=4.0, air=0.5, lead=3.0, spread=1.25):
    """A fountain-pen nib, symmetric on the diagonal: a straight seat, square shoulders, sides
    that curve in evenly to the point, and a slit from the point to a round breather."""
    inner = w * 0.72
    nib = (_Bez(tip, 0.0)
           .curve((tip + lead, -spread), (shoulder - 3.6, -w), (shoulder, -w))
           .line(shoulder + 0.8, -w).line(seat, -inner).line(back, -inner)
           .line(back, inner).line(seat, inner).line(shoulder + 0.8, w).line(shoulder, w)
           .curve((shoulder - 3.6, w), (tip + lead, spread), (tip, 0.0)).done())
    slit = [(tip + start, 0.0), (hole - r - air, 0.0)]
    parts = [_diag(q) for q in (nib, slit, [(hole, 0.0)])]
    xs, ys = [x for x, _ in parts[0]], [y for _, y in parts[0]]
    k = 14 / max(max(xs) - min(xs), max(ys) - min(ys))
    cx, cy = (min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2
    nib, slit, dot = [[(8 + (x - cx) * k, 8 + (y - cy) * k) for x, y in q] for q in parts]
    return nib, slit, [dot[0], (r * k, 0)]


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


def _pencil(tail=6.6, tip=-9.8, half=2.7, cone=5.0, band=5.2, box=(1.0, 1.0, 15.0, 15.0), anchor=(0.5, 0.5)):
    """One-piece pencil on the diagonal: a sharpened point welded to the barrel, and a single
    band where the barrel meets its end."""
    shell = _diag([(tip, 0.0), (tip + cone, -half), (tail, -half), (tail, half), (tip + cone, half)])
    mark = _diag([(band, 1.0 - half), (band, half - 1.0)])
    (shell,), (mark,) = _fit([shell], [mark], box, anchor)
    return shell, mark


def _highlighter(half=2.6, head=1.95, end=6.4, shoulder=-0.6, front=-3.4, cut=-5.4, box=(1.0, 1.0, 15.0, 12.2)):
    """One-piece chisel marker: a broad barrel whose end tapers into the head, the head cut
    on a slant so its writing edge faces the line below; one band marks the cap seam."""
    shell = _diag([(cut, head), (front, -head), (shoulder, -half), (end, -half), (end, half), (shoulder, half)])
    band = _diag([(shoulder + 1.4, 1.0 - half), (shoulder + 1.4, half - 1.0)])
    (shell,), (band,) = _fit([shell], [band], box, (1.0, 0.5))
    return shell, band


def _fountain(w=3.5, tip=-8.4, widest=-1.6, neck=1.0, half=2.3, end=6.6):
    """A fountain-pen nib welded to its barrel, symmetric on the diagonal: the point opens
    to a broad diamond, steps in at the collar, then runs on as a straight barrel. One slit
    runs from the middle of the diamond to the point."""
    shell = _diag([(tip, 0.0), (widest, -w), (neck, -half), (end, -half), (end, half), (neck, half), (widest, w)])
    slit = _diag([(tip + 2.1, 0.0), (widest + 0.2, 0.0)])
    (shell,), (slit,) = _fit([shell], [slit])
    return shell, slit


def _chase(r=5.6, sweep=140, arm=2.6, inner=1.8):
    """Two arcs chasing each other round a circle, each ending in a chevron, half-turn symmetric."""
    arcs, heads = [], []
    for start in (195, 15):
        a0, a1 = start, start + sweep
        arcs.append(_Bez(8 + r * cos(a0 * pi / 180), 8 + r * sin(a0 * pi / 180)).arc(8, 8, r, a0, a1).done())
        t = a1 * pi / 180
        tip = (8 + r * cos(t), 8 + r * sin(t))
        back = (sin(t), -cos(t))
        side = (cos(t), sin(t))
        # The inner arm runs beside the arc it ends, so keep it shorter than the outer one.
        lean = hypot(0.6, 1.0)
        heads.append([(tip[0] + inner * (0.6 * back[0] - side[0]) / lean, tip[1] + inner * (0.6 * back[1] - side[1]) / lean), tip,
                      (tip[0] + arm * (back[0] + side[0]) / _R2, tip[1] + arm * (back[1] + side[1]) / _R2)])
    return arcs, heads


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
        ('L', 0, 0, _shaft((5, 14.25), (5, 1.75))),
        ('L', 0, 0, [(2.65, 4.1), (5, 1.75), (7.35, 4.1)]),
        ('L', 0, 0, _shaft((11, 1.75), (11, 14.25))),
        ('L', 0, 0, [(8.65, 11.9), (11, 14.25), (13.35, 11.9)]),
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
        ('L', 0, 0, [(12.25, 11.25), (9, 8), (12.25, 4.75)]),
        ('L', 1, 0, [(7, 11.25), (3.75, 8), (7, 4.75)]),
    )
    add('chevrons-right', 'cross',
        ('L', 0, 0, [(3.75, 4.75), (7, 8), (3.75, 11.25)]),
        ('L', 1, 0, [(9, 4.75), (12.25, 8), (9, 11.25)]),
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
    add('move', 'square',
        ('L', 0, 0, [(2.65, 8), (13.35, 8)]),
        ('L', 0, 0, [(8, 2.65), (8, 13.35)]),
        ('L', 0, 0, [(12.85, 6.18), (14.25, 8), (12.85, 9.82)]),
        ('L', 0, 0, [(9.82, 12.85), (8, 14.25), (6.18, 12.85)]),
        ('L', 0, 0, [(3.15, 9.82), (1.75, 8), (3.15, 6.18)]),
        ('L', 0, 0, [(6.18, 3.15), (8, 1.75), (9.82, 3.15)]),
    )
    # Frame corners are rims: they take the suite's corner like every box does.
    add('maximize', 'square',
        ('A', 0, 12, [(1, 5.75), (1, 1), (5.75, 1)]),
        ('A', 0, 12, [(10.25, 1), (15, 1), (15, 5.75)]),
        ('A', 0, 12, [(15, 10.25), (15, 15), (10.25, 15)]),
        ('A', 0, 12, [(5.75, 15), (1, 15), (1, 10.25)]),
    )
    add('minimize', 'square',
        ('T', 0, 0, _corner_path((5.75, 1.75), (5.75, 5.75), (1.75, 5.75), 1.5)),
        ('T', 0, 0, _corner_path((14.25, 5.75), (10.25, 5.75), (10.25, 1.75), 1.5)),
        ('T', 0, 0, _corner_path((10.25, 14.25), (10.25, 10.25), (14.25, 10.25), 1.5)),
        ('T', 0, 0, _corner_path((1.75, 10.25), (5.75, 10.25), (5.75, 14.25), 1.5)),
    )
    add('redo', 'tray',
        ('L', 0, 0, [(10.75, 3.25), (14, 6.5), (10.75, 9.75)]),
        ('Y', 0, 0, [(14, 6.5), (6, 10), (3.5, 3.5), (-1.5707963267948966, -3.141592653589793), (11, 13.5)]),
    )
    add('undo', 'tray',
        ('L', 0, 0, [(5.25, 3.25), (2, 6.5), (5.25, 9.75)]),
        ('Y', 0, 0, [(2, 6.5), (10, 10), (3.5, 3.5), (-1.5707963267948966, 3.141592653589793), (5, 13.5)]),
    )
    add('refresh', 'disc',
        *[('T', 0, 0, arc) for arc in _chase()[0]],
        *[('L', 0, 0, head) for head in _chase()[1]],
    )
    add('rotate-ccw', 'disc',
        ('E', 0, 0, [(8, 8), (7, 7), (2.5132741228718345, -5.15221195188726)]),
        ('L', 0, 0, [(6.875, 6.25), (1.75, 5.25), (2.375, 1.875)]),
    )
    add('rotate-cw', 'disc',
        ('E', 0, 0, [(8, 8), (7, 7), (0.6283185307179586, 5.15221195188726)]),
        ('L', 0, 0, [(9.125, 6.25), (14.25, 5.25), (13.625, 1.875)]),
    )
    add('reply', 'tray',
        ('L', 0, 0, [(5.0, 2.5), (1.75, 5.75), (5.0, 9.0)]),
        ('T', 0, 0, chain(segment((1.75, 5.75), (8.75, 5.75)), circle_arc(8.75, 11.25, 5.5, -90, 0),
                          segment((14.25, 11.25), (14.25, 13.5)))),
    )
    add('sort-asc', 'tray',
        ('L', 0, 0, [(1.75, 3.5), (5.25, 3.5)]),
        ('L', 1, 0, [(1.75, 8), (9.75, 8)]),
        ('L', 2, 0, [(1.75, 12.5), (14.25, 12.5)]),
    )
    add('sort-desc', 'tray',
        ('L', 0, 0, [(1.75, 3.5), (14.25, 3.5)]),
        ('L', 1, 0, [(1.75, 8), (9.75, 8)]),
        ('L', 2, 0, [(1.75, 12.5), (5.25, 12.5)]),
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
    add('send', 'triangle',
        ('B', 0, 6, [(14.75, 1.25), (10.25, 14.75), (7.0, 9.0), (1.25, 5.75)]),
        ('G', 0, 0, [(7.6, 8.4), (8.55, 7.45)]),
        dx=1,
    )
    add('share', 'square',
        ('K', 0, 0, [(3.15, 8), (2.05, 0)]),
        ('K', 0, 0, [(12.85, 3.15), (2.05, 0)]),
        ('K', 0, 0, [(12.85, 12.85), (2.05, 0)]),
        ('L', 0, 0, _spoke((3.15, 8), (12.85, 3.15), 1.2)),
        ('L', 0, 0, _spoke((3.15, 8), (12.85, 12.85), 1.2)),
    )
    add('arrow-down-left', 'diagonal',
        ('L', 0, 0, _shaft((12.25, 3.75), (3.75, 12.25))),
        ('L', 0, 0, [(9.25, 12.25), (3.75, 12.25), (3.75, 6.75)]),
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
        ('L', 0, 0, [(4.75, 12.25), (8, 9), (11.25, 12.25)]),
        ('L', 1, 0, [(4.75, 7), (8, 3.75), (11.25, 7)]),
    )
    add('chevrons-down', 'cross',
        ('L', 0, 0, [(11.25, 3.75), (8, 7), (4.75, 3.75)]),
        ('L', 1, 0, [(11.25, 9), (8, 12.25), (4.75, 9)]),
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
        ('K', 0, 0, [(2.25, 8), (1.25, 0)]),
        ('K', 0, 0, [(8, 8), (1.25, 0)]),
        ('K', 0, 0, [(13.75, 8), (1.25, 0)]),
    )
    add('more-horizontal', 'strip',
        ('K', 0, 0, [(2.25, 8), (1.25, 0)]),
        ('K', 0, 0, [(8, 8), (1.25, 0)]),
        ('K', 0, 0, [(13.75, 8), (1.25, 0)]),
    )
    add('more-vertical', 'strip',
        ('K', 0, 0, [(8, 2.25), (1.25, 0)]),
        ('K', 0, 0, [(8, 8), (1.25, 0)]),
        ('K', 0, 0, [(8, 13.75), (1.25, 0)]),
    )
    add('menu', 'strip',
        ('L', 0, 0, [(1.75, 3.75), (14.25, 3.75)]),
        ('L', 1, 0, [(1.75, 8), (14.25, 8)]),
        ('L', 2, 0, [(1.75, 12.25), (14.25, 12.25)]),
    )
    add('search', 'disc',
        ('C', 0, 0, [(6.75, 6.75), (5.75, 0)]),
        ('L', 1, 0, [(10.25, 10.25), (14.25, 14.25)]),
        pivots=[(7, 7), (11, 11)],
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
        ('L', 0, 0, [(1.75, 4), (14.25, 4)]),
        ('L', 1, 0, [(4.25, 8), (11.75, 8)]),
        ('L', 2, 0, [(6.75, 12), (9.25, 12)]),
    )
    # Rails break around two light rings; each ring is its own part.
    add('sliders', 'tray',
        ('L', 0, 0, [(1.75, 4.5), (3.25, 4.5)]),
        ('L', 0, 0, [(8.25, 4.5), (14.25, 4.5)]),
        ('C', 1, 0, [(5.75, 4.5), (2.5, 0)]),
        ('L', 0, 0, [(1.75, 11.5), (7.75, 11.5)]),
        ('L', 0, 0, [(12.75, 11.5), (14.25, 11.5)]),
        ('C', 2, 0, [(10.25, 11.5), (2.5, 0)]),
    )
    # The front page leads; the page behind shows only its corner.
    add('copy', 'square',
        ('A', 0, 10, [(1.5, 11.5), (1.5, 1), (11.5, 1)]),
        ('B', 1, 10, [(4.75, 4.5), (14.5, 4.5), (14.5, 15), (4.75, 15)]),
    )
    # The clip is a solid bar: an outlined one leaves a counter thinner than its wall.
    add('clipboard', 'upright',
        ('A', 0, 10, [(5.5, 2.5), (2.25, 2.5), (2.25, 15), (13.75, 15), (13.75, 2.5), (10.5, 2.5)]),
        ('P', 0, 0, clockwise_shell(fillet_chain([(5, 1), (11, 1), (11, 4.5), (5, 4.5)], 1.25, True))),
        solid=(('P', 0, 0, clockwise_shell(fillet_chain([(2.25, 2.5), (4, 2.5), (4, 5.5), (12, 5.5), (12, 2.5), (13.75, 2.5), (13.75, 15), (2.25, 15)],
                                                        [1.5, 0, 1.5, 1.5, 0, 1.5, 2.5, 2.5], True))),
               ('P', 0, 0, clockwise_shell(fillet_chain([(5, 1), (11, 1), (11, 4.5), (5, 4.5)], 1.25, True)))),
    )
    add('scissors', 'square',
        ('C', 0, 0, [(3.5, 3.5), (2.5, 0)]),
        ('L', 0, 0, [(5, 3.5), (14, 12.5)]),
        ('C', 1, 0, [(3.5, 12.5), (2.5, 0)]),
        ('L', 1, 0, [(5, 12.5), (14, 3.5)]),
    )
    add('save', 'square',
        ('B', 0, 9, [(1.5, 1.5), (10.75, 1.5), (14.5, 5.25), (14.5, 14.5), (1.5, 14.5)]),
        ('Q', 0, 0, fillet_chain([(5, 13.5), (5, 9.5), (11, 9.5), (11, 13.5)], [0, 1.25, 1.25, 0])),
        ('G', 0, 0, [(5.5, 5.25), (8.5, 5.25)]),
        solid=(('B', 0, 9, [(1.5, 1.5), (10.75, 1.5), (14.5, 5.25), (14.5, 14.5), (1.5, 14.5)]),
               ('Q', 0, 0, fillet_chain([(4.75, 9.25), (11.25, 9.25), (11.25, 16), (4.75, 16)], [1.25, 1.25, 0, 0], True)),
               ('G', 0, 0, [(5.5, 5.25), (8.5, 5.25)])),
    )
    # A tapered pail closed by a light lid that overhangs it, with a small arch.
    add('trash', 'upright',
        ('B', 0, (11, 0), [(2.75, 4.25), (13.25, 4.25), (12.25, 15), (3.75, 15)]),
        ('L', 1, 0, [(1.75, 5.0), (14.25, 5.0)]),
        ('T', 1, 0, fillet_chain([(5.75, 5.0), (5.75, 1.75), (10.25, 1.75), (10.25, 5.0)], [0, 1.25, 1.25, 0])),
        pivots=[(8, 8), (2.75, 3.5)],
    )
    edit = _pencil(box=(1.0, 1.0, 12.4, 12.4))
    add('edit', 'square',
        ('B', 0, 4.5, edit[0]),
        ('G', 0, 0, edit[1]),
        ('L', 0, 0, [(8, 14.25), (14.25, 14.25)]),
        ('S', 1, 0, [(7.5, 13.5), (12.5, 13.5)]),
        hidden=(1,),
    )
    add('pencil', 'square',
        ('B', 0, 4.5, _pencil()[0]),
        ('G', 0, 0, _pencil()[1]),
        ('S', 1, 0, [(7.5, 13.5), (12.5, 13.5)]),
        hidden=(1,),
    )
    add('pen', 'square',
        ('B', 0, 4.5, _fountain()[0]),
        ('G', 0, 0, _fountain()[1]),
        ('S', 1, 0, [(7.5, 13.5), (12.5, 13.5)]),
        hidden=(1,),
        solid=(('B', 0, 4.5, _fountain()[0]), ('G', 0, 0, [(5, 11), _fountain()[1][1]])),
    )
    # The frame steps back and breaks open at its corner; one slim pen rises out of it.
    add('compose', 'square',
        ('A', 0, 12.5, [(7, 2.5), (1, 2.5), (1, 15), (13.5, 15), (13.5, 9)]),
        ('P', 1, 0, _quill()),
        ('S', 2, 0, [(5.25, 11), (9.25, 11)]),
        pivots=[(8, 8), (5.6, 10.4), (5.25, 11)],
        hidden=(2,),
    )
    add('eraser', 'square',
        ('B', 0, 6, _eraser()[0]),
        ('G', 0, 0, _eraser()[1]),
        ('L', 0, 0, [(8.25, 14.25), (14.25, 14.25)]),
        ('S', 1, 0, [(7.5, 13.5), (12.5, 13.5)]),
        hidden=(1,),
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
    )
    add('bookmark', 'upright',
        ('B', 0, 8, [(2.95, 1), (13.05, 1), (13.05, 15), (8, 12.67), (2.95, 15)]),
    )
    add('flag', 'square',
        ('B', 0, 8, [(1, 1.5), (15, 1.5), (12.25, 6), (15, 10.5), (1, 10.5)]),
        ('L', 0, 0, [(1.75, 8), (1.75, 14.25)]),
        pivots=[(1.75, 14.25)],
    )
    add('heart', 'square',
        ('V', 0, 0, _heart()),
    )
    add('star', 'disc',
        ('B', 0, 4.5, _star()),
        pivots=[(8, _star()[0][1] + 7.0 / sin(72 * pi / 180))],
    )
    add('thumbs-up', 'square',
        ('V', 0, 0, _thumb()[0]),
        ('G', 0, 0, _thumb()[1]),
    )
    add('thumbs-down', 'square',
        ('V', 0, 0, _thumb(True)[0]),
        ('G', 0, 0, _thumb(True)[1]),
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
        ('G', 1, 0, [(8, 6.25), (11.5, 9.75)]),
        ('G', 1, 0, [(8, 9.75), (11.5, 6.25)]),
        pivots=[(8, 8), (9.75, 8)],
    )
    add('copy-check', 'square',
        ('A', 0, 10, [(1, 11), (1, 1), (11, 1)]),
        ('B', 0, 10.5, [(4.25, 4.25), (15, 4.25), (15, 15), (4.25, 15)]),
        ('G', 1, 0, [(7.375, 9.875), (8.875, 11.375), (11.875, 7.875)]),
        pivots=[(8, 8), (9.625, 9.625)],
    )
    add('link-off', 'tray',
        ('T', 0, 0, link_a),
        ('T', 1, 0, link_b),
        ('X', 0, 1.25, [(2.375, 2.375), (13.625, 13.625)]),
    )
    add('pin-off', 'square',
        ('B', 0, 5, pin_body),
        ('L', 0, 0, pin_needle),
        ('X', 0, 1.25, [(2.375, 2.375), (13.625, 13.625)]),
    )
    add('highlighter', 'square',
        ('B', 0, 4.5, _highlighter()[0]),
        ('G', 0, 0, _highlighter()[1]),
        ('L', 0, 0, [(1.75, 14.25), (7.25, 14.25)]),
        ('S', 1, 0, [(7.5, 13.5), (12.5, 13.5)]),
        hidden=(1,),
    )
    add('crop', 'square',
        ('T', 0, 0, _corner_path((4, 1.75), (4, 12), (14.25, 12), 1.5)),
        ('T', 0, 0, _corner_path((1.75, 4), (12, 4), (12, 14.25), 1.5)),
    )
    add('undo-dot', 'tray',
        ('L', 0, 0, [(5.0, 2.75), (1.75, 6.0), (5.0, 9.25)]),
        ('T', 0, 0, chain(segment((2.65, 6.0), (10.75, 6.0)), circle_arc(10.75, 9.5, 3.5, -90, 90),
                          segment((10.75, 13.0), (6.75, 13.0)))),
        ('K', 0, 0, [(3.25, 13.0), (1.25, 0)]),
    )
    add('check-double', 'strip',
        ('L', 0, 0, [(1.75, 8.5), (4.25, 11.25), (9, 4.75)]),
        ('L', 1, 0, [(8.5, 11.25), (14.25, 4.75)]),
    )
    # Two names, one drawing: a list narrowing to what is left.
    add('list-filter', 'strip',
        ('L', 0, 0, [(1.75, 4), (14.25, 4)]),
        ('L', 1, 0, [(4.25, 8), (11.75, 8)]),
        ('L', 2, 0, [(6.75, 12), (9.25, 12)]),
    )
