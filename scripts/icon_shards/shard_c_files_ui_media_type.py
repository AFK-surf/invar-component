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
from math import asin, atan2, cos, degrees, sin, sqrt, tan, pi, radians

import icon_cut as C
from icon_cut import SLASH
from icon_geom import (arrowhead, bearing, circle_circle_intersect, chain, circle_arc, circle_line_tangent, clockwise_shell, belt, valley,
                       fillet_chain, gear_from_circles, line, polar, stadium, two_circle_tangent)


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
FOLDER = [(1, 2), (6, 2), (8, 4), (15, 4), (15, 14), (1, 14)]
FRAME = [(1, 2), (15, 2), (15, 14), (1, 14)]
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


# The driver stands alike in every member of the family, so it stays where it is as
# the volume goes up and down, and the widest of each fills the frame: two waves
# reach as far as the cross of the muted one, or the icon hangs to the left of its
# button. Three are nearer to each other, for the same reach.
NEAR, FAR = _wave(4.75, 32), _wave(8.5, 37)
LOUD = _wave(4.25, 32), _wave(6.75, 41), _wave(9.25, 43)


def _pane(x0, x1, left):
    """A solid side pane, round on the frame's side. It runs under the frame's line nearly to its outer edge: a mass
    slims with a lighter pen, and one that stopped on the centreline would part from the frame. Its corner is a little
    tighter than the frame's, so that a square frame is filled to its corner too."""
    r = 2.5
    top, bottom = 2.25, 13.75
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


def _quote(cx, cy=7, r=2, back=4, end=75):
    """A closing mark: a disc, and a tail that keeps the width of the pen and
    ends round. Its outer edge leaves the disc along one shared tangent."""
    o, half = (cx + r - C.PEN/2 - back, cy), C.PEN/2
    seat = max((circle_circle_intersect((cx, cy), r, o, back - half, k)[0] for k in (-1, 1)), key=lambda p: p[1])
    mark = chain(circle_arc(cx, cy, r, bearing((cx, cy), seat), 360), circle_arc(*o, back + half, 0, end),
                 circle_arc(*polar(*o, back, end), half, end, end + 180), circle_arc(*o, back - half, end, bearing(o, seat)), closed=True)
    return C.plates(0, C.ease(C.solid(mark), .75))[0][3]


def _cup(x0, y0, x1, y1, r):
    """A solid ear cup: square where the band enters it, round below."""
    p = _Pen(x0, y0).line(x1, y0).line(x1, y1 - r).arc(x1 - r, y1 - r, r, 0, 90)
    p.line(x0 + r, y1).arc(x0 + r, y1 - r, r, 90, 180)
    return _r(p.close())


def _bar(x0, y0, x1, y1, r=1.25):
    """A solid bar, its corners on one radius whatever its proportions."""
    return clockwise_shell(fillet_chain([(x0, y0), (x1, y0), (x1, y1), (x0, y1)], r, True))


def _tilt(pts, about, angle):
    """Turn a drawing about a point, clockwise in degrees."""
    c, s = cos(radians(angle)), sin(radians(angle))
    x0, y0 = about
    return [(x0 + (x - x0) * c - (y - y0) * s, y0 + (x - x0) * s + (y - y0) * c) for x, y in pts]


def _text(odd, even):
    """Four lines of a paragraph, each its own part."""
    return [('L', i, 0, [(a, y), (b, y)]) for i, (y, (a, b)) in enumerate(
        zip((2.75, 6.25, 9.75, 13.25), (odd, even, odd, even)))]


# A strike half a unit nearer to the upper right, for what has a joint or a corner on the diagonal itself.
HIGHER = 'X', 0, SLASH[2], [(2.875, 1.875), (13.625, 12.625)]


def draw(add):
    # ------------------------------------------------------------ Files
    # Every file is this one page, and what is on it says which. On a plain one that is its turned-down corner: with the
    # corner only cut off, the page is the silhouette of `sim-card`. Beside words, code or a plus the fold would be one line
    # too many (three whites under a pixel at 12), and they name the page as well as it does, so all four are equally grey.
    add('file', 'upright', ('B', 0, 10, PAGE), C.fold(0, 8.25, 6.75, 13.25, 1.75))
    add('file-text', 'upright',
        ('B', 0, 10, PAGE),
        ('G', 1, 0, [(5.5, 6.75), (8.5, 6.75)]),
        ('G', 2, 0, [(5.5, 9.75), (10.5, 9.75)]),
    )
    add('file-code', 'upright',
        ('B', 0, 10, PAGE),
        ('G', 1, 0, [(6.75, 6.25), (5, 8.25), (6.75, 10.25)]),
        ('G', 2, 0, [(9.25, 6.25), (11, 8.25), (9.25, 10.25)]),
    )
    add('file-plus', 'upright',
        ('B', 0, 10, PAGE),
        *_plus(1, 8, 8.25, 2),
        pivots=[(8, 8), (8, 8.25)],
    )
    add('folder', 'tray',
        ('B', 0, 11, FOLDER),
        # Its legs are short, so that they are still on straight walls when the flap has slid down.
        ('A', 1, 6, [(1, 9), (1, 7.5), (15, 7.5), (15, 9)]),
        pivots=[(8, 8), (8, 13.25)],
    )
    add('folder-plus', 'tray',
        ('B', 0, 11, FOLDER),
        *_plus(1, 8, 8.75, 2),
        pivots=[(8, 8), (8, 8.75)],
    )
    door = chain(line((6, 14), (6, 11.5)), circle_arc(8, 11.5, 2, 180, 360), line((10, 11.5), (10, 14)))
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
    parcel = [('V', 0, 0, C.shell(0, C.poly([(4, 1.5), (12, 1.5), (15, 6), (15, 14.5), (1, 14.5), (1, 6)], [1, 1, .75, 2, 2, .75]))[0][3])]
    add('package', 'square', *parcel, ('G', 0, 0, [(2, 6.75), (14, 6.75)]), ('G', 0, 0, [(8, 2.5), (8, 9.5)]))
    db = _Pen(2, 3.5)
    db.arc(8, 3.5, 6, 180, 270, ry=2.5).arc(8, 3.5, 6, 270, 360, ry=2.5)
    db.line(14, 12.5).arc(8, 12.5, 6, 0, 90, ry=2.5).arc(8, 12.5, 6, 90, 180, ry=2.5)
    # Both lines lie in the wall at their ends and curve like the lid and the
    # foot, so the lid is a whole ellipse and the two bands are of one height.
    can = ('V', 0, 0, _r(db.close()))
    seam = lambda y: ('Q', 0, 0, _r(_Pen(8 + 6.5*cos(radians(165)), y + 3*sin(radians(165))).arc(8, y, 6.5, 165, 15, ry=3).done()))
    add('database', 'upright', can,
        *[('E', 0, 0, [(8, y), (6, 2.5), (0, pi)]) for y in (4, 8)],
        solid=(can, seam(3.5), seam(8)),
    )
    # A tower on two feet: two drive slots and a power light.
    # Two units in a rack, each with one light. Slots beside them only add noise.
    add('server', 'square',
        *[('B', 0, 8, [(1.0, y), (15.0, y), (15.0, y + 6), (1.0, y + 6)]) for y in (1, 9)],
        *[('K', i, 0, [(4.5, y), (.75, 0)]) for i, y in ((1, 4), (2, 12))],
    )
    add('cloud', 'tray',
        ('V', 0, 0, _cloud()),
    )
    # A 6-unit mouth in the base; the arrow rises through it into the cloud, so far that its head is as large as any other
    # and still clear of the two ends of the mouth.
    up = _cloud(0.75, ((5, 12.75, 0), (11, 12.75, 0)))
    add('cloud-upload', 'tray',
        ('T', 0, 0, [(x, y - 1.25) for x, y in up]),
        ('L', 1, 0, [(8, 14.25), (8, 7.25)]),
        ('L', 1, 0, arrowhead((8, 6.5), -90, 2.5)),
        pivots=[(8, 8), (8, 11)],
        solid=(('V', 0, 0, _cloud()),
               # A free arrow: a shaft that leaves the cloud would be a hairline under a bold head.
               ('G', 1, 0, [(8, 11), (8, 6.5)]),
               ('G', 1, 0, arrowhead((8, 5.75), -90, 2.5))),
    )
    # One meridian: two equal circle arcs make a lens whose tips meet the
    # poles at an open angle, so no sliver forms against the rim at any stroke.
    pole, lens_r = 6.25, 10.25
    sag = lens_r - (lens_r ** 2 - pole ** 2) ** 0.5
    tip = degrees(atan2(pole, lens_r - sag))
    add('globe', 'disc',
        ('C', 0, 0, [(8, 8), (7, 0)]),
        ('G', 0, 0, [(2.5, 8), (13.5, 8)]),
        # The left one, then the right one: when the ball turns, one takes the place of the other.
        ('Q', 1, 0, circle_arc(8 + lens_r - sag, 8, lens_r, 180 + tip, 180 - tip)),
        ('Q', 2, 0, circle_arc(8 - lens_r + sag, 8, lens_r, -tip, tip)),
        # The one that comes round from behind and takes the left place. At rest it is not there.
        ('Q', 3, 0, circle_arc(8 + lens_r - sag, 8, lens_r, 180 + tip, 180 - tip)), hidden=(3,), pivots=[(8, 8)]*4,
        # Solid, the meridians meet just outside the poles, so no crumb is left there.
        solid=(('C', 0, 0, [(8, 8), (7, 0)]),
               ('G', 0, 0, [(2.5, 8), (13.5, 8)]),
               ('Q', 3, 0, circle_arc(8 + 7.5, 8, 10.5, 224.41, 135.59)),
               ('Q', 2, 0, circle_arc(8 - 7.5, 8, 10.5, -44.41, 44.41)),
               ('Q', 1, 0, circle_arc(8 + 7.5, 8, 10.5, 224.41, 135.59))),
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
        ('P', 0, 0, _bar(1, 6, 15, 8, 0)),
        ('G', 0, 0, [(4.75, 9.875), (7, 9.875)]),
        solid=(('B', 0, 11, [(1, 2.5), (15, 2.5), (15, 13.5), (1, 13.5)]),
               ('G', 0, 0, [(2, 6.75), (14, 6.75)]),
               ('G', 0, 0, [(5, 10.25), (7.5, 10.25)])),
    )
    add('printer', 'square',
        ('A', 0, 9, [(4.5, 12), (1, 12), (1, 5), (15, 5), (15, 12), (11.5, 12)]),
        ('A', 0, 9, [(4.5, 5), (4.5, 1), (11.5, 1), (11.5, 5)]),
        ('B', 1, 5, [(4.5, 8.5), (11.5, 8.5), (11.5, 15), (4.5, 15)]),
        pivots=[(8, 8), (8, 9.25)],
        # The sheet leaves through a notch with one unit of air around it.
        solid=(('B', 0, 6, [(4.5, 1), (11.5, 1), (11.5, 4), (4.5, 4)]),
               ('P', 0, 0, clockwise_shell(fillet_chain([(1, 5), (15, 5), (15, 12), (12.5, 12), (12.5, 8), (3.5, 8), (3.5, 12), (1, 12)],
                                                        [2.5, 2.5, 1.5, 0.5, 0.5, 0.5, 0.5, 1.5], True))),
               ('B', 1, 5, [(4.5, 9), (11.5, 9), (11.5, 15), (4.5, 15)])),
    )
    add('briefcase', 'tray',
        ('B', 0, (13, .5), [(1.75, 4.5), (14.25, 4.5), (15, 14.5), (1, 14.5)]),
        ('A', 1, 7, [(5.25, 4.75), (5.25, 1.5), (10.75, 1.5), (10.75, 4.75)]),
        ('G', 0, 0, [(8, 8.75), (8, 10)]),
        pivots=[(8, 1.75)] * 2,
    )
    # One volume upright and one that leans on it.
    row = _bar(1, 1, 6.5, 15, 1.25)
    tilted = _tilt(_bar(9.5, 2.75, 14.5, 14.75, 1.25), (12, 15), -9)
    add('library', 'square',
        ('V', 0, 0, row), ('V', 1, 0, tilted),
        pivots=[(3.75, 15), (12.75, 15)],
    )
    # The flap leaves the wall at half a right angle, so no needle of white runs down between them.
    flap = ('B', 1, 7, [(1, 14), (1, 11), (4.75, 7.75), (15, 7.75), (11.75, 14)])
    back = C.poly([(1, 2), (6, 2), (8, 4), (13, 4), (13, 8), (1, 12.25)], [2.5, 2.5, 2.5, 2, 0, 0])
    clear = C.grow(C.poly([(1, 15), (1, 11), (4.75, 7.75), (17, 7.75), (17, 15)], [0, .25, 1.25, 0, 0]))
    add('folder-open', 'tray',
        ('A', 0, 10, [(1, 11.5), (1, 2), (6, 2), (8, 4), (13, 4), (13, 8.25)]), flap,
        solid=(*C.plates(0, C.ease(C.cut(back, clear), .5)), flap),
    )

    # -------------------------------------------------------- Interface
    add('layout-grid', 'square',
        # The white in a box is twice the pen, or four boxes are four dots.
        ('B', 0, 8, [(1, 1), (7, 1), (7, 7), (1, 7)]),
        ('B', 1, 8, [(9, 1), (15, 1), (15, 7), (9, 7)]),
        ('B', 2, 8, [(1, 9), (7, 9), (7, 15), (1, 15)]),
        ('B', 3, 8, [(9, 9), (15, 9), (15, 15), (9, 15)]),
        pivots=[(4, 4), (12, 4), (4, 12), (12, 12)],
    )
    # A sheet and the edge of the one under it. With a third there is no room for the white of the first. Rounding makes
    # the sheet's edges flatter than its points say: one in two, the slope of the edge below.
    add('layers', 'tray',
        ('B', 1, 4, [(1, 5.75), (8, 1.75), (15, 5.75), (8, 9.75)]),
        ('L', 0, 0, [(1.75, 10.375), (8, 13.5), (14.25, 10.375)]),
        pivots=[(8, 12), (8, 5.75)],
    )
    add('panel-left', 'tray',
        ('B', 0, 12, FRAME),
        ('G', 1, 0, [(5.75, 3), (5.75, 13)]),
    )
    add('panel-right', 'tray',
        ('B', 0, 12, FRAME),
        ('G', 1, 0, [(10.25, 3), (10.25, 13)]),
    )
    add('sidebar', 'tray',
        ('B', 0, 12, FRAME),
        # The wall pushes the rows along.
        ('G', 1, 0, [(9, 6.5), (11, 6.5)]),
        ('G', 1, 0, [(9, 9.5), (11, 9.5)]),
        ('G', 1, 0, [(5.75, 3), (5.75, 13)]),
        # Without its wall the pane is wider, and the rows stand in the middle of it.
        solid=(('B', 0, 12, FRAME),
               ('G', 1, 0, [(9.5, 6.5), (11.5, 6.5)]),
               ('G', 1, 0, [(9.5, 9.5), (11.5, 9.5)]),
               ('G', 1, 0, [(5.75, 3), (5.75, 13)])),
    )
    # A title bar says window; the three lights alone keep it apart from a panel.
    add('window', 'tray',
        ('B', 0, 12, FRAME),
        *[('K', 0, 0, [(x, 5.25), (0.75, 0)]) for x in (4.25, 6.5, 8.75)],
    )
    add('table', 'tray',
        ('B', 0, 12, FRAME),
        ('G', 1, 0, [(2, 5.75), (14, 5.75)]),
        ('G', 2, 0, [(6.25, 5.75), (6.25, 13)]),
    )
    # The sister of `rows`. Three bars without a frame were three loose lines and read as a pause. The two lines stand on
    # whole pixels at 16 points, and the white between them is two units and a half at least.
    add('columns', 'tray',
        ('B', 0, 12, FRAME),
        ('G', 1, 0, [(5.75, 3), (5.75, 13)]),
        ('G', 2, 0, [(10.25, 3), (10.25, 13)]),
    )
    add('rows', 'tray',
        ('B', 0, 12, FRAME),
        ('G', 1, 0, [(2, 6.25), (14, 6.25)]),
        ('G', 2, 0, [(2, 9.75), (14, 9.75)]),
        solid=(('B', 0, 12, FRAME),
               ('G', 1, 0, [(2, 5.75), (14, 5.75)]),
               ('G', 2, 0, [(2, 10.25), (14, 10.25)])),
    )
    # Three rows that are read one by one stand 4.5 apart, here and in the menu, the filter and the two orders. With the
    # middle one on 8 its edges would fall between two pixels, and it alone would be soft.
    add('list', 'strip',
        *[(k, part, 0, p) for i, y in enumerate((3.75, 8.25, 12.75))
          for k, part, p in (('K', 0, [(2.25, y), (1.25, 0)]), ('L', i + 1, [(6, y), (14.25, y)]))],
    )
    add('monitor', 'tray',
        ('B', 0, 10, [(1, 1.5), (15, 1.5), (15, 11), (1, 11)]),
        ('L', 0, 0, [(8, 10.5), (8, 14.25)]),
        ('L', 0, 0, [(5.25, 14.25), (10.75, 14.25)]),
    )
    add('laptop', 'tray',
        ('B', 0, 9, [(2.5, 2), (13.5, 2), (13.5, 11), (2.5, 11)]),
        ('L', 0, 0, [(1.75, 13.25), (14.25, 13.25)]),
    )
    add('smartphone', 'narrow',
        ('B', 0, 10, [(3, 1), (13, 1), (13, 15), (3, 15)]),
        ('G', 0, 0, [(7, 11), (9, 11)]),
    )
    # Four keys and a space bar are enough to say keyboard.
    add('keyboard', 'strip',
        ('B', 0, 10, [(1, 3), (15, 3), (15, 13), (1, 13)]),
        *[('K', 0, 0, [(x, 6.5), (0.75, 0)]) for x in (4.25, 6.75, 9.25, 11.75)],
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
        *[('K', 0, 0, [polar(8, 8, 3.125, a), (1, 0)]) for a in (155, 235, 315)],
    )
    rays = []
    for i in range(8):
        a = i * 45
        rays.append(('L', 1, 0, _r([_polar(8, 8, 5.25, a), _polar(8, 8, 6.25, a)])))
    add('sun', 'disc',
        ('C', 0, 0, [(8, 8), (3.25, 0)]),
        *rays,
    )
    add('moon', 'disc',
        ('M', 0, 0, [(8.5, 7.5), (6.75, 6.75), (0.2617993877991494, 4.1887902047863905), (13.273, 2.727), (6.75, 6.75), (3.4033920413889427, -2.0943951023931953)]),
    )
    wheel = ('V', 0, 0, clockwise_shell(gear_from_circles(8, 8, 6, 7, 5.6, .5, 1.75)))
    add('settings', 'disc',
        # It turns by one tooth, so every tooth is made of the same three circles. The valleys are wide and as deep as
        # they can be: narrow ones make a flower of it, and deeper ones take the white between the rim and the hub, a
        # unit even with the heavy pen. The hub is a line like the rim, round a hole that stays open there too.
        wheel,
        ('C', 0, 0, [(8, 8), (2.75, 0)]),
        solid=(wheel, ('C', 0, 0, [(8, 8), (2.5, 0)])),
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
        ('P', 1, 0, _pane(10, 14.75, False)),
        pivots=[(8, 8), (14.75, 8)],
        solid=(('B', 0, 12, FRAME), ('Q', 1, 0, fillet_chain([(2.5, 3.5), (8.75, 3.5), (8.75, 12.5), (2.5, 12.5)], [1.5, 0, 0, 1.5], True))),
    )
    add('split-view', 'tray',
        ('B', 0, 12, FRAME),
        ('G', 1, 0, [(8, 3), (8, 13)]),
    )
    add('sidebar-left', 'tray',
        ('B', 0, 12, FRAME),
        ('P', 1, 0, _pane(1.25, 6, True)),
        pivots=[(8, 8), (1.25, 8)],
        solid=(('B', 0, 12, FRAME), ('Q', 1, 0, fillet_chain([(7.25, 3.5), (13.5, 3.5), (13.5, 12.5), (7.25, 12.5)], [0, 1.5, 1.5, 0], True))),
    )
    add('panel-top', 'tray',
        ('B', 0, 12, FRAME),
        ('G', 1, 0, [(2, 5.75), (14, 5.75)]),
    )
    add('panel-bottom', 'tray',
        ('B', 0, 12, FRAME),
        ('G', 1, 0, [(2, 10.25), (14, 10.25)]),
    )
    add('panel-close', 'tray',
        ('B', 0, 12, FRAME),
        ('G', 1, 0, [(5.75, 3), (5.75, 13)]),
        ('G', 1, 0, [(11.25, 5.25), (8.5, 8), (11.25, 10.75)]),
        solid=(('B', 0, 12, FRAME),
               ('G', 1, 0, [(5.75, 3), (5.75, 13)]),
               ('G', 1, 0, [(11.75, 5.25), (9, 8), (11.75, 10.75)])),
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
        ('V', 0, 0, clockwise_shell(stadium((8, 3.75), (8, 6), 2.75))),
        ('E', 0, 0, [(8, 6.25), (5.25, 5.25), (0, pi)]),
        ('L', 0, 0, [(8, 11.25), (8, 14.25)]),
        ('L', 0, 0, [(6, 14.25), (10, 14.25)]),
    ]
    add('mic', 'upright', *((k, 1 if k == 'E' else part, side, pts) for k, part, side, pts in mic))
    # The strike lies a little nearer to the upper right than on most: so it passes the foot of the cradle, which runs
    # into the post at a right angle as on the open microphone. On the middle it took that joint, and what was put in its
    # place was a bend like the neck of a swan. The solid head is the half above the strike: of the other only a splinter
    # was left.
    gap = (C.AIR+C.PEN/2)*sqrt(2)
    held = ('T', 0, 0, circle_arc(8, 6.25, 4.5, 180, 90)), ('L', 0, 0, [(8, 10.75), (8, 14.25)]), ('E', 0, 0, [*mic[1][3][:2], (0, radians(60))]), mic[3], ('X', 0, SLASH[2], [(3, 1.75), (13.75, 12.5)])
    add('mic-off', 'upright', mic[0], *held,
        solid=(*C.plates(0, C.ease(C.common(C.box(5.25, 1, 10.75, 9, [2.75, 2.75, 0, 0]), C.poly([(1.25+gap, 0), (15, 0), (15, 13.75-gap)], 0)), .25)), *held))
    add('volume', 'tray',
        _speaker(),
        *((k, i + 1, side, pts) for i, (k, _, side, pts) in enumerate((NEAR, FAR))),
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
        ('L', 0, 0, [(9.25, 12.25), (13.25, 12.25)]),
    )
    add('play', 'triangle',
        ('B', 0, 8, [(2, 1.5), (14, 8), (2, 14.5)]),
        dx=1,
    )
    add('pause', 'upright',
        ('B', 0, 7, [(2, 1.5), (6.5, 1.5), (6.5, 14.5), (2, 14.5)]),
        ('B', 1, 7, [(9.5, 1.5), (14, 1.5), (14, 14.5), (9.5, 14.5)]),
        # As much ink as the triangle it takes turns with. Bars as far out as the outline's are a third more, and
        # the two read as two things.
        solid=(('B', 0, 5, [(3, 2), (6.5, 2), (6.5, 14), (3, 14)]),
               ('B', 1, 5, [(9.5, 2), (13, 2), (13, 14), (9.5, 14)])),
    )
    add('camera', 'tray',
        ('B', 0, 10, [(1, 3.5), (4.75, 3.5), (5.75, 2), (10.25, 2), (11.25, 3.5), (15, 3.5), (15, 14), (1, 14)]),
        ('C', 1, 0, [(8, 8.25), (3.25, 0)]),
        pivots=[(8, 8.25), (8, 8.25)],
    )
    # The ridge grows out of the frame at both ends, and the sun has open sky.
    # Two slopes that leave the frame on its straight walls, under a small sun.
    ridge = fillet_chain([(2, 10.25), (5.25, 7), (9, 10.75), (11, 8.75), (14, 10.5)], [0, 1.25, 1, 1, 0])
    add('image', 'square',
        ('B', 0, 13, [(1, 1.5), (15, 1.5), (15, 14.5), (1, 14.5)]), ('U', 0, 0, ridge), ('K', 1, 0, [(10.75, 5.75), (1.25, 0)]),
        solid=(('B', 0, 13, [(1, 1.5), (15, 1.5), (15, 14.5), (1, 14.5)]), ('Q', 0, 0, ridge), ('K', 1, 0, [(11, 5.5), (1.25, 0)])),
    )
    # The board, and its striped arm open on a hinge at the left corner.
    arm = C.cut(C.box(1.25, 3.5, 14.75, 6, .75), *[C.poly([(x + 1.5, 3), (x + 2.75, 3), (x + 1, 6.5), (x - .25, 6.5)], 0) for x in (4.25, 9.25)])
    add('clapperboard', 'tray',
        ('B', 0, 8, [(1, 7.25), (15, 7.25), (15, 14.5), (1, 14.5)]),
        *C.plates(1, *C.apart(C.ease(C.turn(arm, -10, (2, 6)), .25))),
        pivots=[(8, 11), (2, 6)],
    )
    # The strike is the lower edge of what is left of the lens: an edge of its own
    # would run beside it and close the white between them.
    add('video-off', 'strip',
        ('A', 0, 8, [(9.5, 9), (9.5, 3), (1, 3), (1, 13), (8.5, 13)]),
        ('U', 1, 0, fillet_chain([(9, 6.25), (14.25, 3.75), (14.25, 10.75), (12.5, 12.5)], [0, 0.75, 0.75, 0])),
        SLASH,
        pivots=[(5.25, 8), (9, 8)],
        solid=(('B', 0, 10, [(1, 3), (9.5, 3), (9.5, 13), (1, 13)]),
               ('P', 1, 0, clockwise_shell(fillet_chain([(10.5, 6.25), (15, 3.25), (15, 12.75), (10.5, 9.75)], [0.5, 1, 1, 0.5], True))),
               SLASH),
    )
    add('music', 'square',
        ('K', 0, 0, [(3.25, 12.75), (2.25, 0)]),
        ('K', 0, 0, [(12.75, 11), (2.25, 0)]),
        ('L', 0, 0, [(4.75, 12.75), (4.75, 4), (14.25, 1.75), (14.25, 11)]),
    )
    add('headphones', 'square',
        ('E', 0, 0, [(8, 8), (6.25, 6.25), (pi, pi)]),
        ('P', 0, 0, clockwise_shell(stadium((2.5, 9.25), (2.5, 12.75), 1.5))),
        ('P', 0, 0, clockwise_shell(stadium((13.5, 9.25), (13.5, 12.75), 1.5))),
    )
    add('volume-high', 'tray',
        _speaker(),
        *((k, i+1, side, pts) for i, (k, _, side, pts) in enumerate(LOUD)),
    )
    add('volume-low', 'tray',
        _speaker(),
        (NEAR[0], 1, *NEAR[2:]),
    )
    add('rewind', 'strip',
        ('B', 1, 5, [(15, 3), (8.5, 8), (15, 13)]),
        ('B', 0, 5, [(7.5, 3), (1, 8), (7.5, 13)]),
    )
    add('fast-forward', 'strip',
        ('B', 1, 5, [(1, 3), (7.5, 8), (1, 13)]),
        ('B', 0, 5, [(8.5, 3), (15, 8), (8.5, 13)]),
    )

    # ------------------------------------------------------- Typography
    # Letters are rails, so a solid variant draws them as they are. Each
    # letter is 12 high, 2 to 14: flat tops and feet look taller than a disc of the same height.
    # A stem and two bowls, in the pen of its neighbours: a stem of its own
    # weight said "bold" and looked like a mistake beside them.
    top = _Pen(4.25, 2.75).line(8.5, 2.75).arc(8.5, 5.25, 2.5, -90, 90).line(4.25, 7.75)
    low = _Pen(4.25, 7.75).line(9, 7.75).arc(9, 10.5, 2.75, -90, 90).line(4.25, 13.25)
    add('doc-bold', 'letter',
        ('S', 0, 0, [(4.25, 2.75), (4.25, 13.25)]),
        ('U', 0, 0, _r(top.done())),
        ('U', 0, 0, _r(low.done())),
    )
    add('doc-italic', 'letter',
        ('S', 0, 0, [(6.75, 2.75), (12.25, 2.75)]),
        ('S', 0, 0, [(9.5, 2.75), (6.5, 13.25)]),
        ('S', 0, 0, [(3.75, 13.25), (9.25, 13.25)]),
    )
    u = _Pen(4.75, 2.75).line(4.75, 6.75).arc(8, 6.75, 3.25, 180, 0).line(11.25, 2.75)
    add('doc-underline', 'letter',
        ('U', 0, 0, _r(u.done())),
        ('S', 0, 0, [(3.5, 13.25), (12.5, 13.25)]),
    )
    # Two equal bowls on a straight spine, which crosses the bar at 38 degrees.
    # Bowls that touch lay their joint along the bar.
    bowl, top_c, low_c = 2.5, (8, 5.25), (8, 10.75)
    a, b = two_circle_tangent(top_c, bowl, low_c, bowl, 1, inner=True)
    ess = chain(circle_arc(*top_c, bowl, 330, bearing(top_c, a)), line(a, b), circle_arc(*low_c, bowl, bearing(low_c, b), 150))
    add('doc-strike', 'letter',
        ('U', 0, 0, ess),
        # As high as the bar of the heading beside it, where both its edges are on a pixel.
        ('S', 0, 0, [(2.75, 7.75), (13.25, 7.75)]),
    )
    add('doc-heading', 'letter',
        ('S', 0, 0, [(4.25, 2.75), (4.25, 13.25)]),
        ('S', 0, 0, [(11.75, 2.75), (11.75, 13.25)]),
        ('S', 0, 0, [(4.25, 7.75), (11.75, 7.75)]),
    )
    add('doc-quote', 'upright',
        ('P', 0, 0, _quote(3.875)),
        ('P', 1, 0, _quote(12.125)),
        pivots=[(4, 7), (12, 7)],
    )
    # In a mirror a tick is no tick and a figure no figure. So for what reads right to left these two lists are drawn
    # again: the lines change sides, the marks do not turn.
    for name, x, rule in (('doc-checklist', 1.75, (9, 14.25)), ('doc-checklist-rtl', 10, (1.75, 7))):
        add(name, 'upright',
            ('L', 0, 0, [(a, 4.25) for a in rule]),
            ('L', 1, 0, [(x, 4.25), (x + 1.5, 5.75), (x + 4.25, 2.5)]),
            ('L', 0, 0, [(a, 11.75) for a in rule]),
            ('L', 2, 0, [(x, 11.75), (x + 1.5, 13.25), (x + 4.25, 10)]),
        )
    # A circular bowl, the tangent to the baseline's left end, then the base.
    for name, x, rule in (('doc-list-ordered', 3.75, (9.25, 14.25)), ('doc-list-ordered-rtl', 12.25, (1.75, 6.75))):
        two_c, two_r, foot = (x, 11), 1.5, (x - 1.75, 14.25)
        touch = max((circle_line_tangent(two_c, two_r, foot, k) for k in (-1, 1)))
        two = chain(circle_arc(*two_c, two_r, 215, 360 + bearing(two_c, touch) % 360),
                    line(touch, foot), line(foot, (x + 1.75, 14.25)))
        add(name, 'upright',
            ('S', 1, 0, [(a, 4.25) for a in rule]),
            ('S', 2, 0, [(a, 11.75) for a in rule]),
            ('S', 0, 0, [(x - 2, 3.25), (x, 1.75), (x, 6.5)]),
            ('U', 0, 0, two),
        )
    add('doc-indent', 'upright',
        ('L', 0, 0, [(1.75, 2.75), (14.25, 2.75)]),
        ('L', 0, 0, [(1.75, 13.25), (14.25, 13.25)]),
        ('L', 0, 0, [(8, 8), (14.25, 8)]),
        ('L', 1, 0, [(1.75, 5.75), (4.25, 8), (1.75, 10.25)]),
    )
    add('doc-outdent', 'upright',
        ('L', 0, 0, [(1.75, 2.75), (14.25, 2.75)]),
        ('L', 0, 0, [(1.75, 13.25), (14.25, 13.25)]),
        ('L', 0, 0, [(8, 8), (14.25, 8)]),
        ('L', 1, 0, [(4.25, 5.75), (1.75, 8), (4.25, 10.25)]),
    )
    add('doc-align-start', 'upright', *_text((1.75, 14.25), (1.75, 9.75)))
    add('doc-align-centre', 'upright', *_text((1.75, 14.25), (4, 12)))
    add('doc-align-end', 'upright', *_text((1.75, 14.25), (6.25, 14.25)))
    add('doc-align-justify', 'upright', *_text((1.75, 14.25), (1.75, 14.25)))
    add('doc-type', 'letter',
        ('S', 0, 0, [(2.75, 4.75), (2.75, 2.75), (13.25, 2.75), (13.25, 4.75)]),
        ('S', 0, 0, [(8, 2.75), (8, 13.25)]),
        ('S', 0, 0, [(6.25, 13.25), (9.75, 13.25)]),
    )
    # A sheet folded in three, each fold a wall of the zigzag.
    # The outline shares out its white, the solid its three plates.
    folds = lambda a, b: (('B', 0, 5, [(1, 3.75), (a, 1.5), (b, 3.75), (15, 1.5), (15, 12.25), (b, 14.5), (a, 12.25), (1, 14.5)]),
                          ('G', 0, 0, [(a, 3), (a, 11.25)]),
                          ('G', 0, 0, [(b, 5), (b, 13)]))
    add('map', 'square', *folds(5.75, 10.25), solid=folds(5.5, 10.5))
    # The camera, off. The body is wider than high, so the strike lies half a unit higher than on the others: that way it
    # ends in the bend of the lower right corner and the two run into one line. Of the lens the outline keeps the part
    # below the strike, in the place it has on the camera and with air all round. The other half stood on the strike and
    # left no white between them. The body is two open lines: the left wall ends straight below the strike, where the
    # corner of a closed one left a hook. The solid has the whole body and the whole lens, each cut in two.
    off = ('B', 0, 10, [(1, 3.5), (4.75, 3.5), (5.75, 2), (10.25, 2), (11.25, 3.5), (15, 3.5), (15, 14), (1, 14)])
    add('camera-off', 'square',
        ('A', 0, 10, [(1, 4.25), (1, 14), (12.5, 14)]),
        ('A', 0, 10, [(3.5, 3.5), *off[3][1:7], (12.5, 14)]),
        ('E', 1, 0, [(8, 8.25), (3, 3), (radians(80), radians(110))]),
        HIGHER,
        pivots=[(8, 8.25), (8, 8.25)],
        solid=(off, ('C', 1, 0, [(8, 8.25), (3.25, 0)]), HIGHER),
    )
