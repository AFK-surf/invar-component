"""Files, Interface, Media, Typography drawings on the 16-unit grid.

Each rail is (kind, part, side or clearance, points). See KINDS in the compiler.
Arc angles are radians. Filled names reuse their base outline.

Shared skeletons, decided once and reused by every drawing below:
- page: 12 x 14 with a 4.5 cut corner, no fold line; folder: 14 x 12 with a 45 degree tab;
- window: 14 x 12 frame, dividers inset to leave equal bands;
- plus: a small plus set in the middle of the space its container leaves;
- slash: the shared 45 degree slash of every -off drawing;
- type: cap height from 2.5 to 13.5 on the centreline, one stroke throughout.
"""
from math import asin, atan2, cos, degrees, sin, tan, pi, radians

import icon_cut as C
from icon_geom import (bearing, circle_circle_intersect, chain, circle_arc, circle_line_tangent, clockwise_shell, belt, valley,
                       fillet_chain, line, polar, stadium)


# ---------------------------------------------------------------- helpers
class _Pen:
    """Collect a cubic chain: p0, c1, c2, p1, c1, c2, p2 ... ."""

    def __init__(self, x, y):
        self.pts = [(x, y)]

    @property
    def at(self):
        return self.pts[-1]

    def line(self, x, y):
        (a, b) = self.at
        self.pts += [(a + (x - a) / 3, b + (y - b) / 3),
                     (a + 2 * (x - a) / 3, b + 2 * (y - b) / 3), (x, y)]
        return self

    def curve(self, c1, c2, p):
        self.pts += [c1, c2, p]
        return self

    def arc(self, cx, cy, r, a0, a1, ry=None):
        """Circular (or elliptical) arc from angle a0 to a1, degrees, y down."""
        ry = r if ry is None else ry
        n = max(1, int(abs(a1 - a0) / 90 - 1e-9) + 1)
        step = (a1 - a0) / n
        for i in range(n):
            u = radians(a0 + step * i)
            v = radians(a0 + step * (i + 1))
            k = 4 / 3 * tan((v - u) / 4)
            p0 = (cx + r * cos(u), cy + ry * sin(u))
            p1 = (cx + r * cos(v), cy + ry * sin(v))
            c1 = (p0[0] - k * r * sin(u), p0[1] + k * ry * cos(u))
            c2 = (p1[0] + k * r * sin(v), p1[1] - k * ry * cos(v))
            self.pts += [c1, c2, p1]
        return self

    def close(self):
        return self.line(*self.pts[0]).pts

    def done(self):
        return self.pts


def _r(pts, nd=4):
    return [(round(x, nd), round(y, nd)) for x, y in pts]


def _capsule(x0, y0, x1, y1):
    """Closed rounded bar with fully round ends along its long side."""
    r = min(x1 - x0, y1 - y0) / 2
    p = _Pen(x0 + r, y0)
    p.line(x1 - r, y0).arc(x1 - r, y0 + r, r, -90, 0)
    p.line(x1, y1 - r).arc(x1 - r, y1 - r, r, 0, 90)
    p.line(x0 + r, y1).arc(x0 + r, y1 - r, r, 90, 180)
    p.line(x0, y0 + r).arc(x0 + r, y0 + r, r, 180, 270)
    return _r(p.pts)


def _meet(c1, r1, c2, r2):
    """Upper crossing of two circles, as an angle on each, in degrees."""
    dx, dy = c2[0] - c1[0], c2[1] - c1[1]
    d = (dx * dx + dy * dy) ** 0.5
    a = (r1 * r1 - r2 * r2 + d * d) / (2 * d)
    h = (r1 * r1 - a * a) ** 0.5
    x, y = c1[0] + a * dx / d + h * dy / d, c1[1] + a * dy / d - h * dx / d
    return [degrees(atan2(y - c[1], x - c[0])) % 360 for c in (c1, c2)]


# A cloud: a small left lobe, a full crown and a right lobe over a flat base.
CLOUD = (((4.5, 10), 3.5), ((9, 7), 4.5), ((12, 10.5), 3))


def _cloud(inset=0, ends=()):
    """Three circles on one base line. Each cleft is a circle that touches
    both lobes. An inset gives the centreline of the same cloud."""
    lobes = [(*c, r - inset) for c, r in CLOUD]
    cleft = 0.75 + inset
    out = []
    for a, b in zip(lobes, lobes[1:]):
        out += [a, (*valley(a[:2], a[2], b[:2], b[2], cleft, -1), -cleft)]
    out.append(lobes[-1])
    return belt(ends[0], *out, ends[1], closed=False) if ends else belt(*out)


def _polar(cx, cy, r, deg):
    return (cx + r * cos(radians(deg)), cy + r * sin(radians(deg)))


# Shared skeleton values.
PAGE = [(2, 1), (9.5, 1), (14, 5.5), (14, 15), (2, 15)]
FOLDER = [(1, 1.75), (6, 1.75), (8, 3.75), (15, 3.75), (15, 14.25), (1, 14.25)]
FRAME = [(1, 2), (15, 2), (15, 14), (1, 14)]
SLASH = ('X', 0, 1.25, [(2.375, 2.375), (13.625, 13.625)])
SPEAKER = [(1, 5), (3.5, 5), (7.25, 2), (7.25, 14), (3.5, 11), (1, 11)]


def _speaker(dx=0):
    return ('V', 0, 0, clockwise_shell(fillet_chain([(x + dx, y) for x, y in SPEAKER],
                                                    [1, 0.5, 0.75, 0.75, 0.5, 1], True)))


def _plus(part, cx, cy, h):
    return [('G', part, 0, [(cx - h, cy), (cx + h, cy)]),
            ('G', part, 0, [(cx, cy - h), (cx, cy + h)])]


def _wave(r, span, dx=0):
    # An open arc about the speaker. The rail is given by its outer radius.
    return ('E', 0, 0, [(5.25 + dx, 8), (r + 0.75, r + 0.75), (radians(-span), radians(2 * span))])


# The first wave keeps 1.5 of air from the cone in every member of the family.
WAVES = (_wave(4.25, 32), _wave(6.5, 40), _wave(8.75, 42))


def _pane(x0, x1, left):
    """A solid side pane on the frame's centreline, round on the frame's side."""
    r = 3 - 0.75
    top, bottom = 2.75, 13.25
    if left:
        p = _Pen(x1, top).line(x1, bottom).line(x0 + r, bottom)
        p.arc(x0 + r, bottom - r, r, 90, 180).line(x0, top + r).arc(x0 + r, top + r, r, 180, 270)
    else:
        p = _Pen(x0, bottom).line(x0, top).line(x1 - r, top)
        p.arc(x1 - r, top + r, r, -90, 0).line(x1, bottom - r).arc(x1 - r, bottom - r, r, 0, 90)
    return _r(p.close())


def _gear(teeth=6, outer=7.25, root=5.75, tip=15.0, base=19.0):
    pts = []
    for i in range(teeth):
        phi = -90 + i * 360 / teeth
        pts += [_polar(8, 8, root, phi - base), _polar(8, 8, outer, phi - tip),
                _polar(8, 8, outer, phi + tip), _polar(8, 8, root, phi + base)]
    return _r(pts)


def _quote(cx, cy=5.75, r=2.5, back=7, front=4.5, seat=140):
    """A solid closing mark cut from three circles: a disc, the circle that
    leaves its right side for the point, and the hollow that returns."""
    outer = (cx + r - back, cy)
    inner = polar(cx, cy, r + front, seat)
    tip = max((circle_circle_intersect(outer, back, inner, front, k)[0] for k in (-1, 1)), key=lambda p: p[1])
    start, end = bearing(inner, tip), seat + 180
    return clockwise_shell(chain(circle_arc(cx, cy, r, seat, 360), circle_arc(*outer, back, 0, bearing(outer, tip)),
                                 circle_arc(*inner, front, start, start + (end - start + 180) % 360 - 180), closed=True))


def _cup(x0, y0, x1, y1, r):
    """A solid ear cup: square where the band enters it, round below."""
    p = _Pen(x0, y0).line(x1, y0).line(x1, y1 - r).arc(x1 - r, y1 - r, r, 0, 90)
    p.line(x0 + r, y1).arc(x0 + r, y1 - r, r, 90, 180)
    return _r(p.close())


def _bar(x0, y0, x1, y1, r=1.25):
    """A solid bar, its corners on one radius whatever its proportions."""
    return clockwise_shell(fillet_chain([(x0, y0), (x1, y0), (x1, y1), (x0, y1)], r, True))


def _cog(cx, cy, n, tip, root, half_tip, half_root):
    """A gear of square teeth: four corners a tooth, eased by the renderer."""
    out = []
    for i in range(n):
        a = radians(360 / n * i - 90)
        for r, w in ((root, -half_root), (tip, -half_tip), (tip, half_tip), (root, half_root)):
            out.append((cx + r * cos(a) - w * sin(a), cy + r * sin(a) + w * cos(a)))
    return out


def _tilt(pts, about, angle):
    """Turn a drawing about a point, clockwise in degrees."""
    c, s = cos(radians(angle)), sin(radians(angle))
    x0, y0 = about
    return [(x0 + (x - x0) * c - (y - y0) * s, y0 + (x - x0) * s + (y - y0) * c) for x, y in pts]


def _text(odd, even):
    """Four lines of a paragraph, each its own part."""
    return [('L', i, 0, [(a, y), (b, y)]) for i, (y, (a, b)) in enumerate(
        zip((2.75, 6.25, 9.75, 13.25), (odd, even, odd, even)))]


def draw(add):
    # ------------------------------------------------------------ Files
    # The turned corner is the one solid piece of the page.
    add('file', 'upright',
        ('B', 0, 10, PAGE),
        ('P', 0, 0, clockwise_shell(fillet_chain([(8.5, 1), (9.5, 1), (14, 5.5), (14, 6.5), (8.5, 6.5)], [0, 0, 0, 0, 1.5], True))),
        solid=(('B', 0, 10, PAGE),),
    )
    add('file-text', 'upright',
        ('B', 0, 10, PAGE),
        ('G', 1, 0, [(5.5, 8), (8.5, 8)]),
        ('G', 2, 0, [(5.5, 11.25), (10.5, 11.25)]),
    )
    add('file-code', 'upright',
        ('B', 0, 10, PAGE),
        ('G', 1, 0, [(6.5, 7.75), (5, 9.5), (6.5, 11.25)]),
        ('G', 2, 0, [(9.5, 7.75), (11, 9.5), (9.5, 11.25)]),
    )
    add('file-plus', 'upright',
        ('B', 0, 10, PAGE),
        *_plus(1, 8, 9.25, 2),
        pivots=[(8, 8), (8, 9.25)],
    )
    add('folder', 'tray',
        ('B', 0, 11, FOLDER),
        ('A', 1, 8, [(1, 10.5), (1, 6.75), (15, 6.75), (15, 10.5)]),
        ('S', 2, 0, [(5, 10.75), (5, 8.75), (11, 8.75), (11, 10.75)]),
        pivots=[(8, 8), (8, 13.25), (8, 7)],
        hidden=(2,),
    )
    add('folder-plus', 'tray',
        ('B', 0, 11, FOLDER),
        *_plus(1, 8, 9, 2),
        pivots=[(8, 8), (8, 9)],
    )
    door = chain(line((6.25, 14), (6.25, 12)), circle_arc(8, 12, 1.75, 180, 360), line((9.75, 12), (9.75, 14)))
    add('home', 'square',
        ('B', 0, 9, [(1, 8), (8, 1), (15, 8), (15, 15), (1, 15)]),
        ('Q', 0, 0, door),
        solid=(('B', 0, 9, [(1, 8), (8, 1), (15, 8), (15, 15), (1, 15)]),
               ('Q', 0, 0, fillet_chain([(6.25, 9.75), (9.75, 9.75), (9.75, 16), (6.25, 16)], [1.5, 1.5, 0, 0], True))),
    )
    # Two pages: each top edge is a shallow hollow between the corner and the spine.
    corner, spine = (2, 3.25, 1), (8, 3.5, 0.75)
    sag = valley(corner[:2], 1, spine[:2], 0.75, 9, -1)
    mirror = lambda w: (16 - w[0], *w[1:])
    page = [corner, (*sag, -9)]
    book = belt(*page, spine, *[mirror(w) for w in reversed(page)], (13, 11.5, 2), (3, 11.5, 2))
    add('book-open', 'tray',
        ('V', 0, 0, clockwise_shell(book)),
        ('G', 1, 0, [(8, 3.5), (8, 12)]),
    )
    add('package', 'square',
        ('B', 0, 7, [(8, 1), (14.5, 4.5), (14.5, 11.5), (8, 15), (1.5, 11.5), (1.5, 4.5)]),
        ('G', 0, 0, [(3.125, 5.375), (8, 8), (12.875, 5.375)]),
        ('G', 0, 0, [(8, 8), (8, 13.75)]),
        ('G', 0, 0, [(4.875, 3.75), (10.5, 6.67)]),
        solid=(('B', 0, 7, [(8, 1), (14.5, 4.5), (14.5, 11.5), (8, 15), (1.5, 11.5), (1.5, 4.5)]),
               ('G', 0, 0, [(3.125, 5.375), (8, 8), (12.875, 5.375)]),
               ('G', 0, 0, [(8, 8), (8, 13.75)])),
    )
    db = _Pen(2, 3.5)
    db.arc(8, 3.5, 6, 180, 270, ry=2.5).arc(8, 3.5, 6, 270, 360, ry=2.5)
    db.line(14, 12.5).arc(8, 12.5, 6, 0, 90, ry=2.5).arc(8, 12.5, 6, 90, 180, ry=2.5)
    add('database', 'upright',
        ('V', 0, 0, _r(db.close())),
        ('Q', 0, 0, _r(_Pen(8 + 5 * cos(radians(155)), 3.5 + 2 * sin(radians(155))).arc(8, 3.5, 5, 155, 25, ry=2).done())),
        ('Q', 0, 0, _r(_Pen(8 + 5 * cos(radians(155)), 8 + 2 * sin(radians(155))).arc(8, 8, 5, 155, 25, ry=2).done())),
    )
    # A tower on two feet: two drive slots and a power light.
    # Two units in a rack, each with one light. Slots beside them only add noise.
    add('server', 'square',
        *[('B', 0, 8, [(1.0, y), (15.0, y), (15.0, y + 6), (1.0, y + 6)]) for y in (1.25, 8.75)],
        *[('K', 0, 0, [(4.5, y), (.75, 0)]) for y in (4.25, 11.75)],
    )
    add('cloud', 'tray',
        ('V', 0, 0, _cloud()),
    )
    # A 6-unit mouth in the base; the arrow rises through it into the cloud.
    up = _cloud(0.75, ((5, 12.75, 0), (11, 12.75, 0)))
    add('cloud-upload', 'tray',
        ('T', 0, 0, [(x, y - 1.25) for x, y in up]),
        ('L', 1, 0, [(8, 14.25), (8, 7.75)]),
        ('L', 1, 0, [(6.25, 9.5), (8, 7.75), (9.75, 9.5)]),
        pivots=[(8, 8), (8, 11)],
        solid=(('V', 0, 0, _cloud()),
               ('G', 1, 0, [(8, 12.5), (8, 6.75)]),
               ('G', 1, 0, [(6, 8.75), (8, 6.75), (10, 8.75)])),
    )
    # One meridian: two equal circle arcs make a lens whose tips meet the
    # poles at an open angle, so no sliver forms against the rim at any stroke.
    pole, lens_r = 5.5, 8.5
    sag = lens_r - (lens_r ** 2 - pole ** 2) ** 0.5
    tip = degrees(atan2(pole, lens_r - sag))
    add('globe', 'disc',
        ('C', 0, 0, [(8, 8), (7, 0)]),
        ('G', 0, 0, [(2.5, 8), (13.5, 8)]),
        ('Q', 0, 0, circle_arc(8 - lens_r + sag, 8, lens_r, -tip, tip)),
        ('Q', 0, 0, circle_arc(8 + lens_r - sag, 8, lens_r, 180 + tip, 180 - tip)),
        # Solid, the meridians meet just outside the poles, so no crumb is left there.
        solid=(('C', 0, 0, [(8, 8), (7, 0)]),
               ('G', 0, 0, [(2.5, 8), (13.5, 8)]),
               ('Q', 0, 0, circle_arc(8 - 7.5, 8, 10.5, -44.41, 44.41)),
               ('Q', 0, 0, circle_arc(8 + 7.5, 8, 10.5, 224.41, 135.59))),
    )
    pin_c, pin_r, tip = (8, 6.75), 5.75, (8, 15.5)
    left, right = sorted((circle_line_tangent(pin_c, pin_r, tip, k) for k in (-1, 1)))
    flank = fillet_chain([left, tip, right], [0, 1, 0])
    crown = circle_arc(*pin_c, pin_r, bearing(pin_c, right) % 360, bearing(pin_c, left) % 360 - 360)
    add('map-pin', 'upright',
        ('V', 0, 0, clockwise_shell(chain(flank, crown, closed=True))),
        ('K', 0, 0, [pin_c, (1.75, 0)]),
    )
    add('credit-card', 'strip',
        ('B', 0, 11, [(1, 2.5), (15, 2.5), (15, 13.5), (1, 13.5)]),
        ('P', 0, 0, _bar(1, 5.25, 15, 8, 0)),
        ('G', 0, 0, [(4.75, 10.75), (7, 10.75)]),
        solid=(('B', 0, 11, [(1, 2.5), (15, 2.5), (15, 13.5), (1, 13.5)]),
               ('G', 0, 0, [(2, 6.5), (14, 6.5)]),
               ('G', 0, 0, [(5, 10), (7.5, 10)])),
    )
    add('printer', 'square',
        ('A', 0, 9, [(4.5, 11.75), (1, 11.75), (1, 4.75), (15, 4.75), (15, 11.75), (11.5, 11.75)]),
        ('A', 0, 9, [(4.5, 4.75), (4.5, 1.25), (11.5, 1.25), (11.5, 4.75)]),
        ('B', 1, 5, [(4.5, 8.5), (11.5, 8.5), (11.5, 14.75), (4.5, 14.75)]),
        pivots=[(8, 8), (8, 11.75)],
        # The sheet leaves through a notch with one unit of air around it.
        solid=(('B', 0, 6, [(4, 1.25), (12, 1.25), (12, 4), (4, 4)]),
               ('P', 0, 0, clockwise_shell(fillet_chain([(1, 5), (15, 5), (15, 12), (12.25, 12), (12.25, 8.25), (3.75, 8.25), (3.75, 12), (1, 12)],
                                                        [2.5, 2.5, 1.5, 0.5, 0.5, 0.5, 0.5, 1.5], True))),
               ('B', 1, 5, [(4.75, 9.25), (11.25, 9.25), (11.25, 14.75), (4.75, 14.75)])),
    )
    add('briefcase', 'tray',
        ('B', 0, (13, .5), [(1.75, 4.5), (14.25, 4.5), (15, 14.25), (1, 14.25)]),
        ('A', 1, 7, [(5.25, 4.75), (5.25, 1.75), (10.75, 1.75), (10.75, 4.75)]),
        ('G', 2, 0, [(8, 8.75), (8, 10)]),
        pivots=[(8, 10), (8, 5.5), (8, 9.375)],
    )
    # Two volumes upright and one leaning on them.
    row = _bar(1, 1, 8, 15, 1.25)
    tilted = _tilt(_bar(10.75, 3.25, 14.75, 15, 1), (10.75, 15), -9)
    add('library', 'upright',
        ('V', 0, 0, row), ('G', 0, 0, [(4.5, 2), (4.5, 14)]), ('V', 1, 0, tilted),
        pivots=[(4.5, 15), (13, 14.75)],
    )
    add('folder-open', 'tray',
        ('A', 0, 10, [(1, 12.5), (1, 2), (6, 2), (8, 4), (13, 4), (13, 8.25)]),
        ('B', 1, 7, [(1, 14), (4.25, 7.75), (15, 7.75), (11.75, 14)]),
        solid=(('P', 0, 0, clockwise_shell(fillet_chain([(1, 2), (6, 2), (8, 4), (13, 4), (13, 6.5), (3.25, 6.5), (1, 10.8)],
                                                        [1.75, 1, 1, 1.5, 0.5, 0.5, 0.25], True))),
               ('B', 1, 7, [(1, 14), (4.25, 7.75), (15, 7.75), (11.75, 14)])),
    )

    # -------------------------------------------------------- Interface
    add('layout-grid', 'square',
        ('B', 0, 7, [(1.5, 1.5), (7, 1.5), (7, 7), (1.5, 7)]),
        ('B', 1, 7, [(9, 1.5), (14.5, 1.5), (14.5, 7), (9, 7)]),
        ('B', 2, 7, [(1.5, 9), (7, 9), (7, 14.5), (1.5, 14.5)]),
        ('B', 3, 7, [(9, 9), (14.5, 9), (14.5, 14.5), (9, 14.5)]),
        pivots=[(4.25, 4.25), (11.75, 4.25), (4.25, 11.75), (11.75, 11.75)],
    )
    # A diamond 1.89:1 and two V layers parallel to its lower edges.
    slope = 3.6 / 7
    add('layers', 'tray',
        ('B', 0, 7, [(1, 4.6), (8, 1), (15, 4.6), (8, 8.2)]),
        ('L', 1, 0, [(1.85, 11.225 - 6.15 * slope), (8, 11.225), (14.15, 11.225 - 6.15 * slope)]),
        ('L', 2, 0, [(1.85, 14.25 - 6.15 * slope), (8, 14.25), (14.15, 14.25 - 6.15 * slope)]),
        pivots=[(8, 4.6), (8, 11.225), (8, 14.25)],
    )
    add('panel-left', 'tray',
        ('B', 0, 12, FRAME),
        ('G', 1, 0, [(5.5, 3), (5.5, 13)]),
        ('B', 2, 2, [(2.5, 3), (5, 3), (5, 13), (2.5, 13)]),
        hidden=(2,),
    )
    add('panel-right', 'tray',
        ('B', 0, 12, FRAME),
        ('G', 1, 0, [(10.5, 3), (10.5, 13)]),
        ('B', 2, 2, [(11, 3), (13.5, 3), (13.5, 13), (11, 13)]),
        hidden=(2,),
    )
    add('sidebar', 'tray',
        ('B', 0, 12, FRAME),
        ('G', 0, 0, [(9.25, 6.5), (11, 6.5)]),
        ('G', 0, 0, [(9.25, 9.5), (11, 9.5)]),
        ('G', 1, 0, [(5.5, 3), (5.5, 13)]),
        ('B', 2, 2, [(2.5, 3), (5, 3), (5, 13), (2.5, 13)]),
        hidden=(2,),
    )
    # A title bar says window; the three lights alone keep it apart from a panel.
    add('window', 'tray',
        ('B', 0, 12, FRAME),
        *[('K', 0, 0, [(x, 5), (0.75, 0)]) for x in (4.25, 6.5, 8.75)],
    )
    add('table', 'tray',
        ('B', 0, 12, FRAME),
        ('G', 1, 0, [(2, 6), (14, 6)]),
        ('G', 2, 0, [(6.5, 6), (6.5, 13)]),
    )
    add('columns', 'tray',
        ('B', 0, 12, FRAME),
        ('G', 1, 0, [(5.75, 3), (5.75, 13)]),
        ('G', 2, 0, [(10.25, 3), (10.25, 13)]),
    )
    add('rows', 'tray',
        ('B', 0, 12, FRAME),
        ('G', 1, 0, [(2, 6), (14, 6)]),
        ('G', 2, 0, [(2, 10), (14, 10)]),
    )
    add('list', 'strip',
        *[(k, i, 0, p) for i, y in enumerate((3.5, 8, 12.5))
          for k, p in (('K', [(2.25, y), (1.25, 0)]), ('L', [(6, y), (14.25, y)]))],
    )
    add('monitor', 'tray',
        ('B', 0, 10, [(1, 1.5), (15, 1.5), (15, 11), (1, 11)]),
        ('L', 0, 0, [(8, 11.5), (8, 14.25)]),
        ('L', 0, 0, [(5.25, 14.25), (10.75, 14.25)]),
    )
    add('laptop', 'tray',
        ('B', 0, 9, [(2.5, 1.75), (13.5, 1.75), (13.5, 10.75), (2.5, 10.75)]),
        ('L', 0, 0, [(1.75, 13.5), (14.25, 13.5)]),
    )
    add('smartphone', 'narrow',
        ('B', 0, 10, [(3, 1), (13, 1), (13, 15), (3, 15)]),
        ('G', 0, 0, [(7, 11), (9, 11)]),
    )
    # Three keys and a space bar are enough to say keyboard.
    # Four keys and a space bar are enough to say keyboard.
    add('keyboard', 'strip',
        ('B', 0, 10, [(1, 2.75), (15, 2.75), (15, 13.25), (1, 13.25)]),
        *[('K', 0, 0, [(x, 6.375), (0.75, 0)]) for x in (4.25, 6.75, 9.25, 11.75)],
        ('G', 0, 0, [(5.25, 9.75), (10.75, 9.75)]),
    )
    add('mouse-pointer', 'square',
        ('B', 0, 5, [(1.75, 1.75), (15, 6.75), (9, 9), (6.75, 15)]),
    )
    loops = [_r(_Pen(6, 4).arc(4, 4, 2, 0, -270).done()),
             _r(_Pen(10, 4).arc(12, 4, 2, 180, 450).done()),
             _r(_Pen(10, 12).arc(12, 12, 2, 180, -90).done()),
             _r(_Pen(6, 12).arc(4, 12, 2, 0, 270).done())]
    add('command', 'square',
        ('S', 0, 0, [(6, 4), (6, 12)]),
        ('S', 0, 0, [(10, 4), (10, 12)]),
        ('S', 0, 0, [(4, 6), (12, 6)]),
        ('S', 0, 0, [(4, 10), (12, 10)]),
        *[('U', 0, 0, loop) for loop in loops],
    )
    palette = chain(circle_arc(8, 8, 7, 90, 360), circle_arc(12.5, 8, 2.5, 0, 90),
                    line((12.5, 10.5), (11, 10.5)), circle_arc(11, 12, 1.5, -90, -180),
                    line((9.5, 12), (9.5, 13.5)), circle_arc(8, 13.5, 1.5, 0, 90), closed=True)
    add('palette', 'disc',
        ('V', 0, 0, clockwise_shell(palette)),
        *[('K', 0, 0, [polar(8, 8, 3.5, a), (1, 0)]) for a in (180, 250, 320)],
    )
    rays = []
    for i in range(8):
        a = i * 45
        rays.append(('L', 1, 0, _r([_polar(8, 8, 5.75, a), _polar(8, 8, 6.25, a)])))
    add('sun', 'disc',
        ('C', 0, 0, [(8, 8), (3.5, 0)]),
        *rays,
    )
    add('moon', 'disc',
        ('M', 0, 0, [(8, 8), (7, 7), (0.2617993877991494, 4.1887902047863905), (12.949747468305834, 3.050252531694168), (7, 7), (3.4033920413889427, -2.0943951023931953)]),
    )
    add('settings', 'disc',
        ('B', 0, 3, _cog(8, 8, 6, 7, 5.25, 1.75, 2.1)),
        ('H', 0, 0, [(8, 8), (2.5, 0)]),
    )
    add('square-plus', 'square',
        ('A', 0, 14, [(1, 1), (15, 1), (15, 15), (1, 15)]),
        ('J', 0, 1, [(5.5, 15), (15, 5.5)]),
        ('L', 1, 0, [(9.375, 11.75), (14.125, 11.75)]),
        ('L', 1, 0, [(11.75, 9.375), (11.75, 14.125)]),
        pivots=[(8, 8), (11.75, 11.75)],
    )
    add('sidebar-right', 'tray',
        ('B', 0, 12, FRAME),
        ('P', 0, 0, _pane(10, 14.25, False)),
        solid=(('B', 0, 12, FRAME), ('Q', 0, 0, fillet_chain([(2.5, 3.5), (8.75, 3.5), (8.75, 12.5), (2.5, 12.5)], [1.5, 0, 0, 1.5], True))),
    )
    add('split-view', 'tray',
        ('B', 0, 12, FRAME),
        ('G', 1, 0, [(8, 3), (8, 13)]),
    )
    add('sidebar-left', 'tray',
        ('B', 0, 12, FRAME),
        ('P', 0, 0, _pane(1.75, 6, True)),
        solid=(('B', 0, 12, FRAME), ('Q', 0, 0, fillet_chain([(7.25, 3.5), (13.5, 3.5), (13.5, 12.5), (7.25, 12.5)], [0, 1.5, 1.5, 0], True))),
    )
    add('panel-top', 'tray',
        ('B', 0, 12, FRAME),
        ('G', 1, 0, [(2, 6), (14, 6)]),
        ('B', 2, 2, [(2.5, 3.5), (13.5, 3.5), (13.5, 5.5), (2.5, 5.5)]),
        hidden=(2,),
    )
    add('panel-bottom', 'tray',
        ('B', 0, 12, FRAME),
        ('G', 1, 0, [(2, 10), (14, 10)]),
        ('B', 2, 2, [(2.5, 10.5), (13.5, 10.5), (13.5, 12.5), (2.5, 12.5)]),
        hidden=(2,),
    )
    add('panel-close', 'tray',
        ('B', 0, 12, FRAME),
        ('G', 0, 0, [(5.5, 3), (5.5, 13)]),
        ('G', 1, 0, [(11, 5.25), (8.25, 8), (11, 10.75)]),
    )
    add('grid-rows', 'tray',
        ('B', 0, 12, FRAME),
        ('G', 1, 0, [(2, 8), (14, 8)]),
        ('G', 2, 0, [(8, 3), (8, 13)]),
    )
    add('tiles', 'square',
        ('B', 0, 7, [(1.5, 1.5), (7, 1.5), (7, 14.5), (1.5, 14.5)]),
        ('B', 1, 7, [(9, 1.5), (14.5, 1.5), (14.5, 7), (9, 7)]),
        ('B', 2, 7, [(9, 9), (14.5, 9), (14.5, 14.5), (9, 14.5)]),
        pivots=[(4.25, 8), (11.75, 4.25), (11.75, 11.75)],
    )
    # Solid bars on a hairline of air each side of nothing: an outlined bar
    # this thin is two strokes and no counter.
    add('align-horizontal', 'square',
        ('P', 0, 0, _bar(1.75, 3.75, 14.25, 6.5)),
        ('P', 1, 0, _bar(4, 9.5, 12, 12.25)),
        ('L', 2, 0, [(8, 1.75), (8, 14.25)]),
    )
    add('align-vertical', 'square',
        ('P', 0, 0, _bar(3.75, 1.75, 6.5, 14.25)),
        ('P', 1, 0, _bar(9.5, 4, 12.25, 12)),
        ('L', 2, 0, [(1.75, 8), (14.25, 8)]),
    )

    # ------------------------------------------------------------ Media
    mic = [
        ('V', 0, 0, clockwise_shell(stadium((8, 3.5), (8, 6), 2.5))),
        ('E', 0, 0, [(8, 6), (5.25, 5.25), (0, pi)]),
        ('L', 0, 0, [(8, 11), (8, 14.25)]),
        ('L', 0, 0, [(6, 14.25), (10, 14.25)]),
    ]
    add('mic', 'upright', *((k, 1 if k == 'E' else part, side, pts) for k, part, side, pts in mic))
    # The far side of the cradle would be a crumb past the strike: leave it out.
    add('mic-off', 'upright', mic[0],
        ('E', 0, 0, [(8, 6), (5.25, 5.25), (0.4 * pi, 0.6 * pi)]), *mic[2:], SLASH)
    add('volume', 'tray',
        _speaker(),
        *((k, i + 1, side, pts) for i, (k, _, side, pts) in enumerate(WAVES[:2])),
    )
    # Muted is the driver with a cross where its waves were. A strike through
    # the waves leaves three crumbs.
    add('volume-mute', 'tray',
        _speaker(),
        ('L', 1, 0, [(10.25, 6), (14.25, 10)]),
        ('L', 1, 0, [(10.25, 10), (14.25, 6)]),
        pivots=[(8, 8), (12.25, 8)],
    )
    # A short head over the bar, then a falling stroke that leaves the bar
    # vertically and sweeps left along a tangent circle, crossed by the
    # rising one.
    drop, swing = 5.25, 5.5
    bend = degrees(asin(drop / swing))
    sweep = circle_arc(6.25 - swing, 3, swing, 0, bend)
    add('languages', 'square',
        ('L', 0, 0, [(5, 1.25), (5, 3)]),
        ('L', 0, 0, [(1.75, 3), (8.25, 3)]),
        ('U', 0, 0, sweep),
        ('L', 0, 0, [(3.5, 6), (7, 8.25)]),
        ('L', 0, 0, [(8.25, 14.25), (11.25, 7.75), (14.25, 14.25)]),
        ('L', 0, 0, [(9.5, 11.75), (13, 11.75)]),
    )
    add('play', 'triangle',
        ('B', 0, 8, [(1.875, 1.5), (14.125, 8), (1.875, 14.5)]),
        dx=1,
    )
    add('pause', 'upright',
        ('B', 0, 6, [(2, 1), (7, 1), (7, 15), (2, 15)]),
        ('B', 1, 7, [(9, 1), (14, 1), (14, 15), (9, 15)]),
    )
    add('camera', 'tray',
        ('B', 0, 10, [(1, 3.25), (4.75, 3.25), (5.75, 1.75), (10.25, 1.75), (11.25, 3.25), (15, 3.25), (15, 14.25), (1, 14.25)]),
        ('C', 1, 0, [(8, 8.75), (3.25, 0)]),
        pivots=[(8, 8.75), (8, 8.75)],
    )
    # The ridge grows out of the frame at both ends, and the sun has open sky.
    # Two slopes that leave the frame on its straight walls, under a small sun.
    ridge = fillet_chain([(2, 10.25), (5.25, 7), (9, 10.75), (11, 8.75), (14, 10.5)], [0, 1.25, 1, 1, 0])
    add('image', 'square',
        ('B', 0, 13, [(1, 1.5), (15, 1.5), (15, 14.5), (1, 14.5)]), ('U', 0, 0, ridge), ('K', 0, 0, [(10.75, 5.25), (1.25, 0)]),
        solid=(('B', 0, 13, [(1, 1.5), (15, 1.5), (15, 14.5), (1, 14.5)]), ('Q', 0, 0, ridge), ('K', 0, 0, [(10.75, 5.25), (1.25, 0)])),
    )
    # The board, and its striped arm open on a hinge at the left corner.
    arm = C.cut(C.box(1, 3.5, 14.5, 6, .75), *[C.poly([(x + 1.5, 3), (x + 2.75, 3), (x + 1, 6.5), (x - .25, 6.5)], 0) for x in (4, 9)])
    add('clapperboard', 'tray',
        ('B', 0, 8, [(1, 7.25), (15, 7.25), (15, 14.5), (1, 14.5)]),
        *C.plates(1, *C.apart(C.ease(C.turn(arm, -10, (1.75, 6)), .25))),
        pivots=[(8, 11), (1.75, 6)],
    )
    add('video-off', 'strip',
        ('B', 0, 9, [(1, 3), (9, 3), (9, 13), (1, 13)]),
        ('U', 1, 0, fillet_chain([(8.5, 7), (14.25, 4), (14.25, 12), (8.5, 9)], [0, 0.75, 0.75, 0])),
        ('K', 2, 0, [(6.25, 6), (1, 0)]),
        SLASH,
        pivots=[(5, 8), (8.5, 8), (6.25, 6)],
        hidden=(2,),
        solid=(('B', 0, 10, [(1, 3), (9.25, 3), (9.25, 13), (1, 13)]),
               ('P', 1, 0, clockwise_shell(fillet_chain([(10.25, 6.25), (15, 3.25), (15, 12.75), (10.25, 9.75)], [0.5, 1, 1, 0.5], True))),
               ('K', 2, 0, [(6.25, 6), (1, 0)]),
               SLASH),
    )
    add('music', 'square',
        ('K', 0, 0, [(3.25, 12.75), (2.25, 0)]),
        ('K', 0, 0, [(12.75, 11), (2.25, 0)]),
        ('L', 0, 0, [(4.75, 12), (4.75, 4), (14.25, 1.75), (14.25, 11)]),
    )
    add('headphones', 'square',
        ('E', 0, 0, [(8, 8), (6.25, 6.25), (pi, pi)]),
        ('P', 0, 0, clockwise_shell(stadium((2.5, 9.25), (2.5, 12.75), 1.5))),
        ('P', 0, 0, clockwise_shell(stadium((13.5, 9.25), (13.5, 12.75), 1.5))),
    )
    add('volume-high', 'tray',
        _speaker(),
        *((k, min(i+1, 2), side, pts) for i, (k, _, side, pts) in enumerate(WAVES)),
    )
    add('volume-low', 'tray',
        _speaker(),
        *((k, 1, side, pts) for k, _, side, pts in WAVES[:1]),
    )
    add('rewind', 'strip',
        ('B', 0, 5, [(15, 3), (8.5, 8), (15, 13)]),
        ('B', 0, 5, [(7.75, 3), (1, 8), (7.75, 13)]),
    )
    add('fast-forward', 'strip',
        ('B', 0, 5, [(1, 3), (7.5, 8), (1, 13)]),
        ('B', 0, 5, [(8.25, 3), (15, 8), (8.25, 13)]),
    )

    # ------------------------------------------------------- Typography
    # Letters are rails, so a solid variant draws them as they are. Each
    # letter is drawn on the cap height 2.5 to 13.5 and fitted to the frame.
    # Three runs that never cross themselves: the stem and two bowls.
    top = _Pen(4, 2.5).line(8.75, 2.5).arc(8.75, 5, 2.5, -90, 90).line(4, 7.5)
    low = _Pen(4, 7.5).line(9.25, 7.5).arc(9.25, 10.5, 3, -90, 90).line(4, 13.5)
    add('doc-bold', 'upright',
        # Bold says so in its stem, which is two strokes wide.
        ('S', 0, 0, [(4, 2.5), (4, 13.5)]),
        ('S', 0, 0, [(5.25, 2.5), (5.25, 13.5)]),
        ('U', 0, 0, _r(top.done())),
        ('U', 0, 0, _r(low.done())),
    )
    add('doc-italic', 'upright',
        ('S', 0, 0, [(6.75, 2.5), (12.75, 2.5)]),
        ('S', 0, 0, [(9.75, 2.5), (6.25, 13.5)]),
        ('S', 0, 0, [(3.25, 13.5), (9.25, 13.5)]),
    )
    u = _Pen(4.5, 2.25).line(4.5, 7.25).arc(8, 7.25, 3.5, 180, 0).line(11.5, 2.25)
    add('doc-underline', 'upright',
        ('U', 0, 0, _r(u.done())),
        ('S', 0, 0, [(3.25, 13.75), (12.75, 13.75)]),
    )
    # Two equal circles meet at the centre with a common horizontal tangent.
    # Two tangent circles, the upper one set right of the lower, make an S.
    s_top, s_low, s_lean = 3, 3, 0.75
    s_rise = ((s_top + s_low) ** 2 - (2 * s_lean) ** 2) ** 0.5
    top_c, low_c = (8 + s_lean, 8 - s_rise / 2), (8 - s_lean, 8 + s_rise / 2)
    joint = bearing(top_c, low_c)
    ess = chain(circle_arc(*top_c, s_top, 330, joint), circle_arc(*low_c, s_low, joint + 180, 510))
    add('doc-strike', 'upright',
        ('U', 0, 0, ess),
        ('S', 0, 0, [(2, 8), (14, 8)]),
    )
    add('doc-heading', 'upright',
        ('S', 0, 0, [(4.25, 2.5), (4.25, 13.5)]),
        ('S', 0, 0, [(11.75, 2.5), (11.75, 13.5)]),
        ('S', 0, 0, [(4.25, 8), (11.75, 8)]),
    )
    add('doc-quote', 'upright',
        ('P', 0, 0, _quote(4.25)),
        ('P', 1, 0, _quote(11.75)),
        pivots=[(4.25, 5.25), (11.75, 5.25)],
    )
    add('doc-checklist', 'upright',
        ('L', 0, 0, [(9, 4.5), (14.25, 4.5)]),
        ('L', 1, 0, [(1.75, 4.5), (3.25, 6), (6, 2.75)]),
        ('L', 0, 0, [(9, 11.5), (14.25, 11.5)]),
        ('L', 1, 0, [(1.75, 11.5), (3.25, 13), (6, 9.75)]),
    )
    # A circular bowl, the tangent to the baseline's left end, then the base.
    two_c, two_r, foot = (3.5, 11), 1.75, (1.75, 14.25)
    touch = max((circle_line_tangent(two_c, two_r, foot, k) for k in (-1, 1)))
    two = chain(circle_arc(*two_c, two_r, 215, 360 + bearing(two_c, touch) % 360),
                line(touch, foot), line(foot, (5.25, 14.25)))
    add('doc-list-ordered', 'upright',
        ('S', 0, 0, [(8.75, 4.25), (14.25, 4.25)]),
        ('S', 0, 0, [(8.75, 11.5), (14.25, 11.5)]),
        ('S', 0, 0, [(2, 2.75), (3.5, 1.75), (3.5, 6)]),
        ('U', 0, 0, two),
    )
    add('doc-indent', 'upright',
        ('L', 0, 0, [(1.75, 2.75), (14.25, 2.75)]),
        ('L', 0, 0, [(1.75, 13.25), (14.25, 13.25)]),
        ('L', 1, 0, [(8.5, 8), (14.25, 8)]),
        ('L', 1, 0, [(2.25, 5.75), (4.75, 8), (2.25, 10.25)]),
    )
    add('doc-outdent', 'upright',
        ('L', 0, 0, [(1.75, 2.75), (14.25, 2.75)]),
        ('L', 0, 0, [(1.75, 13.25), (14.25, 13.25)]),
        ('L', 1, 0, [(8.5, 8), (14.25, 8)]),
        ('L', 1, 0, [(4.75, 5.75), (2.25, 8), (4.75, 10.25)]),
    )
    add('doc-align-start', 'upright', *_text((1.75, 14.25), (1.75, 9.75)))
    add('doc-align-centre', 'upright', *_text((1.75, 14.25), (4, 12)))
    add('doc-align-end', 'upright', *_text((1.75, 14.25), (6.25, 14.25)))
    add('doc-align-justify', 'upright', *_text((1.75, 14.25), (1.75, 14.25)))
    add('doc-type', 'upright',
        ('S', 0, 0, [(2.5, 4.5), (2.5, 2.5), (13.5, 2.5), (13.5, 4.5)]),
        ('S', 0, 0, [(8, 2.5), (8, 13.5)]),
        ('S', 0, 0, [(6.25, 13.5), (9.75, 13.5)]),
    )
    # A sheet folded in three, each fold a wall of the zigzag.
    add('map', 'square',
        ('B', 0, 5, [(1, 3.75), (5.5, 1.5), (10.5, 3.75), (15, 1.5), (15, 12.25), (10.5, 14.5), (5.5, 12.25), (1, 14.5)]),
        ('G', 0, 0, [(5.5, 3), (5.5, 11.25)]),
        ('G', 0, 0, [(10.5, 5), (10.5, 13)]),
    )
