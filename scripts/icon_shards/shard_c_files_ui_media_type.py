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
import icon_cut as C
from math import cos, pi, radians, sin, sqrt, tan

from icon_bodies import Body, CORNER, FOLDER, FRAME, HOUSE, LID, PAGE, PARCEL, plus
from icon_cut import SLASH
from icon_geom import (
    arrowhead, bearing, chain, circle_arc, circle_circle_intersect, circle_line_tangent, clockwise_shell, fillet_chain, gear_from_circles, line,
    polar, stadium, two_circle_tangent, valley)
from icon_parts import numeral, steady
from icon_quality import HEAVIEST, HOLDS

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


def _polar(cx, cy, r, deg):
    return (cx + r * cos(radians(deg)), cy + r * sin(radians(deg)))


SPEAKER = [(1, 5), (3.25, 5), (6.75, 2), (6.75, 14), (3.25, 11), (1, 11)]


def _speaker(dx=0):
    return ('V', 0, 0, clockwise_shell(fillet_chain([(x + dx, y) for x, y in SPEAKER],
                                                    [1, 0.5, 0.75, 0.75, 0.5, 1], True)))


def _plus(part, cx, cy, h):
    return [('G', part, 0, [(cx - h, cy), (cx + h, cy)]),
            ('G', part, 0, [(cx, cy - h), (cx, cy + h)])]


# Sound spreads in one cone from the throat of the speaker: each ring is the one before it, further out. The widest of
# each icon reaches as far as the cross of the muted one, or the icon hangs to the left of its button.
THROAT = 5.25, 8


def _wave(part, x, span=31):
    """The ring that crosses the axis at x. The rail is given by its outer radius."""
    r = x + C.PEN/2 - THROAT[0]
    return 'E', part, 0, [THROAT, (r, r), (radians(-span), radians(2 * span))]


def _headset():
    """One line of the pen: the band comes straight down, is the outer wall of a cup and turns round it. So at no pen is there a
    joint on the outside. The cups are filled."""
    left = fillet_chain([(1.75, 10), (4, 10), (4, 13.75), (1.75, 13.75), (1.75, 8)], [0, 1, 1, 1, 0])
    right = [(16 - x, y) for x, y in reversed(left)]
    cup = C.box(1.75, 10, 4, 13.75, [.25, 1, 1, 1])
    return ('U', 0, 0, chain(left, circle_arc(8, 8, 6.25, 180, 360), right)), *steady(0, cup, C.mirror(cup))


HEADSET = _headset()


MARKS = 5, 11.5    # the two discs of a pair of quotes: near enough to be one sign, and still two at 12 px


def _quote(cx, cy=6.5, r=2.25, back=5, half=.75, end=75):
    """A closing mark: a disc, and a tail that keeps its width and ends round. Its outer edge leaves the disc along one shared
    tangent, and the hook under the disc is what tells it from a drop."""
    o = cx + r - half - back, cy
    seat = max((circle_circle_intersect((cx, cy), r, o, back - half, k)[0] for k in (-1, 1)), key=lambda p: p[1])
    return C.ease(C.solid(chain(
        circle_arc(cx, cy, r, bearing((cx, cy), seat), 360), circle_arc(*o, back + half, 0, end),
        circle_arc(*polar(*o, back, end), half, end, end + 180), circle_arc(*o, back - half, end, bearing(o, seat)), closed=True)), half)


def _bar(x0, y0, x1, y1, r=1.25):
    """A solid bar, its corners on one radius whatever its proportions."""
    return clockwise_shell(fillet_chain([(x0, y0), (x1, y0), (x1, y1), (x0, y1)], r, True))


def _text(odd, even):
    """Four lines of a paragraph, each its own part. They are rails: as axes the outer two alone moved with the pen, and the steps
    between the rows were no longer equal."""
    return [('L', i, 0, [(a, y), (b, y)]) for i, (y, (a, b)) in enumerate(
        zip((2.75, 6.25, 9.75, 13.25), (odd, even, odd, even)))]


# The body of `camera`: a low hump whose sides rise at 45 degrees, with a level shoulder on either side.
CAMERA = 'V', 0, 0, clockwise_shell(fillet_chain([(1, 3.5), (4.75, 3.5), (6.25, 2), (9.75, 2), (11.25, 3.5), (15, 3.5), (15, 14), (1, 14)],
                                                [2.25, 1.25, 1.25, 1.25, 1.25, 2.25, 2.25, 2.25], True))


def draw(add):
    # ------------------------------------------------------------ Files
    # Every file is this one page, and what is on it says which. On a plain one that is its turned-down corner: with the
    # corner only cut off, the page is the silhouette of `sim-card`. Beside words, code or a plus the fold would be one line
    # too many (three whites under a pixel at 12), and they name the page as well as it does, so all four are equally grey.
    # In the solid the corner parts from the page along the fold. The slit comes out where the page still has straight sides, half a unit
    # further in than the line, and opens round at both ends: any nearer to the cut, and the corner is a splinter.
    crease = [(7.5, -2), (7.5, 7.5), (18, 7.5)]
    halves = C.apart(C.ease(C.cut(C.poly(PAGE, 2.5), C.ribbon(fillet_chain(crease, [1]))), .75))
    add('file', 'upright', ('B', 0, 10, PAGE), C.fold(0, 8, 7, 13.25, 1.75),
        solid=steady(0, *halves))
    add('file-text', 'upright',
        ('B', 0, 10, PAGE),
        ('G', 1, 0, [(5.5, 6.75), (8.5, 6.75)]),
        ('G', 2, 0, [(5.5, 9.75), (10.5, 9.75)]),
    )
    # Two brackets with arms as long as the page has room for: shorter, they are a pair of round ones. Their ends stand a whole pen apart, or
    # the two close to a ring.
    add('file-code', 'upright',
        ('B', 0, 10, PAGE),
        ('G', 1, 0, [(6.5, 6.5), (5.25, 8.25), (6.5, 10)]),
        ('G', 2, 0, [(9.5, 6.5), (10.75, 8.25), (9.5, 10)]),
    )
    add('file-plus', 'upright',
        ('B', 0, 10, PAGE),
        *_plus(1, 8, 8.25, 2),
        pivots=[(8, 8), (8, 8.25)],
    )
    # The left side of a back that is bared goes by its outside, as the back does, or a light pen would set it beside the line it goes on
    # from. Which side of a line that is, its foot says, which turns in and is never seen; with that it is as long as the right one.
    bared = lambda top: ('A', 1, 0, [(1, top), (1, 13.375), (1.125, 13.375)])
    add('folder', 'tray',
        # The front leaf opens about its foot, and bares the sides of the back as far as it goes. Solid, it lies in the plate. Its edge has
        # nearly as much white over it as under it, and more than a bold pen is wide.
        ('A', 0, 11, [(1, 8.5), *FOLDER[:4], (15, 8.5)]), bared(8.5), ('A', 1, 0, [(15, 8.5), (15, 13.25)]),
        ('B', 2, (11, 0), [(1, 8), (15, 8), (15, 14), (1, 14)]),
        pivots=[(8, 8), (8, 8), (8, 13.25)], hidden=(1,), solid=(('B', 0, 11, FOLDER),),
        # (the pale of the back goes on under the leaf, which bares it)
        body=(('B', 0, 11, FOLDER), ('B', 2, 11, [(1, 8), (15, 8), (15, 14), (1, 14)])),
    )
    add('folder-plus', 'tray',
        ('B', 0, 11, FOLDER),
        *_plus(1, 8, 9, 1.75),
        pivots=[(8, 8), (8, 9)],
    )
    door = chain(line((6, 14), (6, 11.5)), circle_arc(8, 11.5, 2, 180, 360), line((10, 11.5), (10, 14)))
    add('home', 'square',
        HOUSE,
        ('Q', 0, 0, door),
        solid=(HOUSE,
               ('Q', 0, 0, fillet_chain([(6.25, 9.75), (9.75, 9.75), (9.75, 16), (6.25, 16)], [1.5, 1.5, 0, 0], True))),
    )
    # Two pages that lie open: each is a bow of one circle that falls into the spine, and the foot runs along with the head.
    (x, y), (u, v), r = (1, 3), (8, 4.5), 10
    ox, oy = circle_circle_intersect((x, y), r, (u, v), r, 1)[0]
    page = circle_arc(ox, oy, r, bearing((ox, oy), (x, y)), bearing((ox, oy), (u, v)))
    page[0], page[-1] = (x, y), (u, v)
    head = chain(page, [(16 - a, b) for a, b in reversed(page)])
    foot = [(a, b + 9.75) for a, b in reversed(head)]
    book = C.ease(C.solid(chain(head, line(head[-1], foot[0]), foot, line(foot[-1], head[0]), closed=True)), 2)
    # The page that is turned lies on the right one before and on the left one after, along the axis of their walls, which hide it
    # there: it comes out of the one wall and goes into the other. It is seen from the foot, so that it rises over the top as it
    # stands up. In the plate only its edge is seen, which comes in over the rim and goes out over it.
    turned = C.trim(C.rail(C.grow(book, -C.PEN/2)[0], True), C.box(-1, -1, 8, 17, 0))
    book = C.shell(0, book)
    add('book-open', 'tray',
        *book,
        ('G', 1, 0, [(8, 5.25), (8, 13.25)]),
        *[('Q', 2, 0, run) for run in turned],
        pivots=[(8, 8), (8, 8), (8, 13.25)], hidden=(2,),
        solid=(*book, ('G', 1, 0, [(8, 5.25), (8, 13.25)]), ('G', 2, 0, [(14.95, 2), (14.95, 14)])),
    )
    tape = C.bar((8, 0), (8, 9.75))
    add('package', 'square', *C.shell(0, PARCEL), ('G', 0, 0, [(2, 6.25), (14, 6.25)]), ('G', 0, 0, [(8, 2), (8, 9)]),
        solid=C.plates(0, *LID, C.ease(C.cut(C.box(1, 6, 15, 14.5, [.5, .5, 2, 2]), tape))))
    db = _Pen(2, 3.5)
    db.arc(8, 3.5, 6, 180, 270, ry=2.5).arc(8, 3.5, 6, 270, 360, ry=2.5)
    db.line(14, 12.5).arc(8, 12.5, 6, 0, 90, ry=2.5).arc(8, 12.5, 6, 90, 180, ry=2.5)
    # Both lines lie in the wall at their ends and curve like the lid and the
    # foot, so the lid is a whole ellipse and the two bands are of one height.
    can = ('V', 0, 0, _r(db.close()))

    def drum(low):
        """The can down to `low`. Its lid is that ellipse in circles, three to a quarter, so that a plate can be cut from it."""
        end, crown = (3.25, 0), (8, 10.75)
        knee = circle_circle_intersect(end, 4, crown, 8, -1)[0]
        a, b = bearing(knee, end) % 360, bearing(crown, knee) % 360
        brow = chain(circle_arc(*end, 1.25, 180, a), circle_arc(*knee, 5.25, a, b), circle_arc(*crown, 13.25, b, 270))
        brow = chain(brow, [(16 - x, y) for x, y in reversed(brow)])
        lid, foot = [(x, y + 3.5) for x, y in brow], [(x, low - y) for x, y in reversed(brow)]
        walls = [line(lid[-1], foot[0]), line(foot[-1], lid[0])] if low > 3.5 else []
        return C.solid(chain(lid, *walls[:1], foot, *walls[1:], closed=True))
    # The lid is seen whole, and of the drums under it what stands clear of the one above.
    add('database', 'upright', can,
        *[('E', 0, 0, [(8, y), (6, 2.5), (0, pi)]) for y in (4, 8)],
        solid=C.plates(0, drum(3.5), *[C.ease(C.cut(drum(low), C.grow(drum(low - 4.5))), .5) for low in (8, 12.5)]),
    )
    # A tower on two feet: two drive slots and a power light.
    # Two units in one rack, each with one light that keeps its size. Slots beside them only add noise, and in a frame of its own a
    # unit has no white left round its light under the bold pen.
    add('server', 'square',
        ('B', 0, 11, [(1, 1.5), (15, 1.5), (15, 14.5), (1, 14.5)]), ('G', 0, 0, [(2, 8), (14, 8)]),
        *[('O', i, 0, [(4.75, y), (1, 0), (4.75, bold), (1, 0)]) for i, y, bold in ((1, 5.125, 5.25), (2, 10.875, 10.75))],
        pivots=[(8, 8), (4.75, 5.125), (4.75, 10.875)],
    )
    # A meridian is a circle on the ball, so it is seen as half an ellipse from pole to pole, as wide as it has turned.
    # Turned to the rim it is the rim. The left one is the first part and the right one the second: when the ball turns,
    # one takes the place of the other. The third comes round from behind and takes the left place: at rest it is not there.
    def meridians(wide, high):
        half = lambda side: [(8 + side*wide/high*(x - 8), y) for x, y in circle_arc(8, 8, high, -90, 90)]
        return [('Q', 3, 0, half(-1)), ('Q', 2, 0, half(1)), ('Q', 1, 0, half(-1))]
    ball, equator = ('C', 0, 0, [(8, 8), (7, 0)]), ('G', 0, 0, [(2.5, 8), (13.5, 8)])
    # In the outline they end in the rim's line, so deep that the boldest pen does not look out beside the poles. In the solid
    # they are bows that run out beside the pole: cuts that meet there leave a lens short of the rim and four needles.
    bow = lambda side: circle_arc(8 - side*14.5, 8, 17, *((-24, 24) if side > 0 else (204, 156)))
    # They are so near to each other that the four windows beside them are nearly as wide as the two between them.
    add('globe', 'disc', ball, equator, *meridians(2.25, 6), hidden=(3,), pivots=[(8, 8)]*4,
        solid=(ball, equator, ('Q', 3, 0, bow(-1)), ('Q', 2, 0, bow(1)), ('Q', 1, 0, bow(-1))))
    pin_c, pin_r, tip = (8, 6.75), 5.75, (8, 15.5)
    left, right = sorted((circle_line_tangent(pin_c, pin_r, tip, k) for k in (-1, 1)))
    flank = fillet_chain([left, tip, right], [0, 1, 0])
    crown = circle_arc(*pin_c, pin_r, bearing(pin_c, right) % 360, bearing(pin_c, left) % 360 - 360)
    add('map-pin', 'upright',
        ('V', 0, 0, clockwise_shell(chain(flank, crown, closed=True))),
        ('K', 0, 0, [pin_c, (1.75, 0)]),
    )
    add('credit-card', 'strip',
        ('B', 0, 10, [(1, 3), (15, 3), (15, 13), (1, 13)]),
        # Under a bold pen the stripe is a little lower, or the white over it is a slit.
        ('I', 0, HEAVIEST, [(2, 6.75), (14, 6.75)]*2 + [(2, 7), (14, 7)]),
        ('G', 0, 0, [(4.75, 9.5), (6.75, 9.5)]),
        solid=C.plates(0, *C.apart(C.ease(C.cut(C.box(1, 3, 15, 13, 2.5), C.box(0, 6, 16, 7, 0), C.bar((4, 9.75), (7.5, 9.75)))))),
    )
    add('printer', 'square',
        ('A', 0, 9, [(4.5, 12), (1, 12), (1, 5), (15, 5), (15, 12), (11.5, 12)]),
        ('A', 0, 5, [(4.5, 5), (4.5, 1), (11.5, 1), (11.5, 5)]),
        ('B', 1, 5, [(4.5, 8.5), (11.5, 8.5), (11.5, 15), (4.5, 15)]),
        pivots=[(8, 8), (8, 9.25)],
        # The sheet leaves through a notch with one unit of air around it.
        solid=(('B', 0, 5, [(4.5, 1), (11.5, 1), (11.5, 4), (4.5, 4)]),
               ('P', 0, 0, clockwise_shell(fillet_chain([(1, 5), (15, 5), (15, 12), (12.5, 12), (12.5, 8), (3.5, 8), (3.5, 12), (1, 12)],
                                                        [2.5, 2.5, 1, 1, 0.5, 0.5, 1, 1], True))),
               ('B', 1, 5, [(4.5, 9), (11.5, 9), (11.5, 15), (4.5, 15)])),
    )
    add('briefcase', 'tray',
        # The edge of its flap is one slow arc. Level and with a clasp on it, it is that of `toolbox`.
        ('B', 0, 11, [(1, 5), (15, 5), (15, 14.5), (1, 14.5)]),
        ('A', 1, 7, [(5, 5.25), (5, 1.5), (11, 1.5), (11, 5.25)]),
        ('Q', 0, 0, circle_arc(8, -3.75, 13.75, 117, 63)),
        pivots=[(8, 1.75)] * 2,
    )
    # Two volumes upright, with one wall between them, and one that leans on them. All are drawn by their middle line, or a bold pen
    # leaves slits of them.
    row = [fillet_chain([(4.75, 14.25), (1.75, 14.25), (1.75, 1.75), (4.75, 1.75), (4.75, 14)], [0, .75, .75, .75, 0]),
           fillet_chain([(4.75, 4.75), (7.75, 4.75), (7.75, 14.25), (4.75, 14.25)], [0, .75, .75, 0])]
    foot = 10.75, 15
    tilted = C.turn(C.box(10.75, 4, 15, 15, 1), -8, foot)
    add('library', 'square',
        *[('T', 0, 0, run) for run in row], ('U', 1, 0, C.rail(C.grow(tilted, -C.PEN/2)[0], True)),
        pivots=[(4.75, 15), foot],
        solid=C.plates(0, C.box(1, 1, 4.25, 15, 1), C.box(5.25, 4, 8.5, 15, 1)) + C.plates(1, tilted),
    )
    # The flap leaves the wall at half a right angle, so no needle of white runs down between them.
    leaf = C.poly([(1, 14), (1, 11), (4.75, 7.75), (15.75, 7.75), (12.25, 14)], [2, .75, 1.75, 1.25, 2])
    flap = C.shell(2, leaf)
    back = C.poly([(1, 2), (6, 2), (8, 4), (13, 4), (13, 8), (3, 8.5), (1, 8.5)], [2.5, 2.5, 2.5, 2, 0, 0, 0])
    clear = C.grow(C.poly([(1, 15), (1, 11), (4.75, 7.75), (17, 7.75), (17, 15)], [0, .25, 1.25, 0, 0]))
    add('folder-open', 'tray',
        ('A', 0, 10, [(1, 11.5), (1, 2), (6, 2), (8, 4), (13, 4), (13, 7.75)]), *flap,
        # The sides of the back that the leaf bares as it is pushed on. It is seen from its left, so its free end goes to the right.
        # The bared one goes by its outside, as the back does.
        bared(11.25), ('A', 1, 0, [(13, 8), (13, 13.25)]),
        pivots=[(8, 8), (8, 8), (0, 13.25)], hidden=(1,), solid=(*C.plates(0, C.ease(C.cut(back, clear), .5)), *flap),
        body=C.plates(0, C.grow(C.poly([(1, 14), (1, 2), (6, 2), (8, 4), (13, 4), (13, 14)], [2, 2.5, 2.5, 2.5, 2, 2]), -C.PEN/2))+C.plates(2, C.grow(leaf, -C.PEN/2)),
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
    # The pane a window keeps at its side, shut to a line of the pen and open. It stands free in the frame with as much
    # white around it as the frame is thick, and from one drawing to the other only the edge that faces the room moves.
    # Shut, it is as thick as the wall at every pen (one more than `HOLDS`); open, it keeps its size and its corners.
    # (`sidebar-left` is `sidebar` by the name that goes with `sidebar-right`.)
    for name, pane, wall in (('panel-left', (4, 5, 5.5, 11), (4, 8)), *((n, (4, 5, 8.5, 11), (4, 8)) for n in ('sidebar', 'sidebar-left')),
                             ('panel-right', (10.5, 5, 12, 11), (12, 8)), ('sidebar-right', (7.5, 5, 12, 11), (12, 8)),
                             ('panel-top', (4, 5, 12, 6.5), (8, 5)), ('panel-bottom', (4, 9.5, 12, 11), (8, 11))):
        side = HOLDS if name.startswith('sidebar') else HOLDS+1
        add(name, 'tray', ('B', 0, 12, FRAME), *[(k, i, side, run) for k, i, _, run in C.plates(1, C.box(*pane, .75))], pivots=[(8, 8), wall])
    # The side of the window from wall to wall, and the chevron in the middle of the room. A bar as short as the chevron was a letter beside it.
    add('panel-close', 'tray',
        ('B', 0, 12, FRAME),
        ('G', 0, 0, [(5.75, 3), (5.75, 13)]),
        ('G', 1, 0, arrowhead((9, 8), 180, 2)),
    )
    # A title bar says window; the three lights alone keep it apart from a panel.
    add('window', 'tray',
        ('B', 0, 12, FRAME),
        # Plates, which do not grow with the pen: as dots they were a chain under the boldest. Further apart, they stood in the middle and
        # read as three dots for more.
        *[p for i, x in ((1, 4.5), (2, 7), (3, 9.5)) for p in C.plates(i, C.disc(x, 5.5, .75))],
        pivots=[(8, 8), *[(x, 5.5) for x in (4.5, 7, 9.5)]],
    )
    add('table', 'tray',
        ('B', 0, 12, FRAME),
        # The rows of `rows` and a column under the first. With one line each way it was the plan of a page.
        ('G', 1, 0, [(2, 6.25), (14, 6.25)]),
        ('G', 1, 0, [(2, 9.75), (14, 9.75)]),
        ('G', 2, 0, [(6.25, 6.25), (6.25, 13)]),
        solid=(('B', 0, 12, FRAME),
               ('G', 1, 0, [(2, 5.75), (14, 5.75)]),
               ('G', 1, 0, [(2, 10.25), (14, 10.25)]),
               ('G', 2, 0, [(6.25, 5.75), (6.25, 13)])),
    )
    # The sister of `rows`. Three bars without a frame were three loose lines and read as a pause. The two lines stand on
    # whole pixels at 16 points, and the white between them is two units and a half at least.
    add('columns', 'tray',
        ('B', 0, 12, FRAME),
        ('G', 1, 0, [(5.75, 3), (5.75, 13)]),
        ('G', 2, 0, [(10.25, 3), (10.25, 13)]),
        solid=(('B', 0, 12, FRAME),
               ('G', 1, 0, [(5.5, 3), (5.5, 13)]),
               ('G', 2, 0, [(10.5, 3), (10.5, 13)])),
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
    # middle one on 8 its edges would fall between two pixels, and it alone would be soft. The lines are `S`: an `L` as far down as
    # the third is moved with the pen, and leaves its dot.
    add('list', 'strip',
        *[(k, part, 0, p) for i, y in enumerate((3.75, 8.25, 12.75))
          for k, part, p in (('K', 0, [(2.25, y), (1.25, 0)]), ('S', i + 1, [(6, y), (14.25, y)]))],
    )
    add('monitor', 'tray',
        ('B', 0, 10, [(1, 1.5), (15, 1.5), (15, 11), (1, 11)]),
        ('L', 0, 0, [(8, 10.5), (8, 14.25)]),
        ('L', 0, 0, [(5.25, 14.25), (10.75, 14.25)]),
    )
    add('laptop', 'tray',
        ('B', 1, 9, [(2, 2), (14, 2), (14, 11), (2, 11)]),
        ('L', 0, 0, [(1.75, 13.25), (14.25, 13.25)]),
        pivots=[(8, 8), (8, 10.25)],
    )
    add('smartphone', 'narrow',
        ('B', 0, 10, [(3, 1), (13, 1), (13, 15), (3, 15)]),
        ('G', 0, 0, [(7, 11), (9, 11)]),
    )
    # Four keys and a space bar are enough to say keyboard, and three are a face or a password. As in `keyboard-hide` they keep their size
    # under the bold pen, or they fill the row from wall to wall, and have the same white to the wall on every side.
    add('keyboard', 'strip',
        ('B', 0, 10, [(1, 3), (15, 3), (15, 13), (1, 13)]),
        *[('O', 0, 0, [(x, 6.25), (.75, 0)]*2) for x in (4.25, 6.75, 9.25, 11.75)],
        ('I', 0, C.PEN, [(5.25, 9.75), (10.75, 9.75)]*3),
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
    # Its bite is one circle that touches both lobes, and all of it is the same on both sides of the falling diagonal. The wells are three
    # corners of a square, and the bite is the fourth.
    lobes = polar(8, 8, 5.25, 5), polar(8, 8, 5.25, 85)
    bite = valley(lobes[0], 1.75, lobes[1], 1.75, 3, -1)
    palette = chain(circle_arc(8, 8, 7, 85, 365), circle_arc(*lobes[0], 1.75, 5, bearing(lobes[0], bite)),
                    circle_arc(*bite, 3, bearing(bite, lobes[0]) % 360, bearing(bite, lobes[1]) % 360),
                    circle_arc(*lobes[1], 1.75, bearing(lobes[1], bite), 85), closed=True)
    add('palette', 'disc',
        ('V', 0, 0, clockwise_shell(palette)),
        *[('K', 0, 0, [well, (1, 0)]) for well in ((6, 10), (6, 6), (10, 6))],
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
    # The square of `check-square` with the plus over its corner, as in `window-plus`.
    Body('square', [(1, 1), (14, 1), (14, 14), (1, 14)], side=13).yields(add, 'square-plus', *plus(*CORNER))
    add('split-view', 'tray',
        ('B', 0, 12, FRAME),
        ('G', 1, 0, [(8, 3), (8, 13)]),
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
        _wave(1, 10.25), _wave(2, 14.25),
        pivots=[THROAT],
    )
    # Muted is the driver with a cross where its waves were. A strike through
    # the waves leaves three crumbs.
    add('volume-mute', 'tray',
        _speaker(),
        ('S', 1, 0, [(9.75, 5.75), (14.25, 10.25)]),
        ('S', 1, 0, [(9.75, 10.25), (14.25, 5.75)]),
        pivots=[(8, 8), (12, 8)],
    )
    # A short head and a bar, and two equal strokes that hang from it and cross: mirrored, they keep one white between them at every
    # pen, where a sweep and a stub ran into a lump. The bar of the A ends on the axes of its legs.
    leg = lambda y: (y - 7.75) * 3.125 / 6.5
    add('languages', 'square',
        ('S', 0, 0, [(4.75, 1.75), (4.75, 3.25)]),
        ('S', 0, 0, [(1.75, 3.25), (7.75, 3.25)]),
        *[('U', 0, 0, fillet_chain([(4.75 - 1.875*s, 3.25), (4.75 - 1.875*s, 5.125), (4.75 + 2.625*s, 9.625)], 3)) for s in (1, -1)],
        ('S', 0, 0, [(11.125 - leg(14.25), 14.25), (11.125, 7.75), (11.125 + leg(14.25), 14.25)]),
        ('S', 0, 0, [(11.125 - leg(12.75), 12.75), (11.125 + leg(12.75), 12.75)]),
    )
    add('play', 'triangle',
        ('B', 0, 8, [(2, 1.5), (14, 8), (2, 14.5)]),
        dx=1,
    )
    add('pause', 'upright',
        ('B', 0, 9, [(1.5, 2), (6.5, 2), (6.5, 14), (1.5, 14)]),
        ('B', 1, 9, [(9.5, 2), (14.5, 2), (14.5, 14), (9.5, 14)]),
        # As much ink as the triangle it takes turns with. Bars as far out as the outline's are a third more, and
        # the two read as two things.
        solid=(('B', 0, 6, [(2.75, 2), (6.5, 2), (6.5, 14), (2.75, 14)]),
               ('B', 1, 6, [(9.5, 2), (13.25, 2), (13.25, 14), (9.5, 14)])),
    )
    add('camera', 'tray',
        CAMERA,
        ('C', 1, 0, [(8, 8.25), (3, 0)]),
        pivots=[(8, 8.25), (8, 8.25)],
    )
    # The ridge grows out of the frame at both ends, and the sun has open sky.
    # Two slopes that leave the frame on its straight walls, under a small sun.
    ridge = fillet_chain([(1.75, 10.5), (5.25, 7), (9, 10.75), (11.75, 8), (14.25, 10.5)], [0, 1.25, 1.25, 1.25, 0])
    add('image', 'square',
        ('B', 0, 13, [(1, 1.5), (15, 1.5), (15, 14.5), (1, 14.5)]), ('T', 0, 0, ridge), ('K', 1, 0, [(11, 5.25), (1.25, 0)]),
        solid=(('B', 0, 13, [(1, 1.5), (15, 1.5), (15, 14.5), (1, 14.5)]), ('Q', 0, 0, ridge), ('K', 1, 0, [(11, 5), (1.25, 0)])),
    )
    # The board, and its striped arm open on a hinge at the left corner.
    arm = C.cut(C.box(1.5, 3, 15, 6, 0), *[C.poly([(x + .5, 2), (x + 1.5, 2), (x - .5, 7), (x - 1.5, 7)], 0) for x in (5.83, 10.67)])
    add('clapperboard', 'tray',
        ('B', 0, 9, [(1, 7), (15, 7), (15, 15), (1, 15)]),
        *[(op, i, HOLDS, run) for op, i, _, run in C.plates(1, *C.apart(C.ease(C.turn(arm, -10, (2, 6)), .5)))],
        pivots=[(8, 11), (2, 6)],
    )
    # The strike lies three quarters of a unit to the lower left: on the diagonal it ran through the corner where the lens leaves
    # the body. What is left of body and lens stands open towards it, their joint half a unit higher than in `video` so that there is
    # air before the strike at every pen, and the left wall ends straight. The top comes down to the strike at a right angle, as in
    # `camera-off`: level, it ran into it as a wedge. It turns close to the strike, or what is left of the body is a knob.
    strike = 'X', 0, SLASH[2], [(1.875, 2.625), (13.125, 13.875)]
    add('video-off', 'strip',
        ('U', 0, 0, fillet_chain([(1.75, 6), (1.75, 11.75), (7.5, 11.75)], 1.5)),
        ('U', 0, 0, fillet_chain([(4.5, 5.25), (5.5, 4.25), (9.25, 4.25), (9.25, 6.25)], [0, 1, 1.5, 0])),
        ('U', 1, 0, fillet_chain([(9.25, 6.25), (14.25, 4.75), (14.25, 11.25)], 0.75)),
        strike,
        pivots=[(5.5, 8), (9.5, 8)],
        solid=(('B', 0, 9, [(1, 3.5), (10, 3.5), (10, 12.5), (1, 12.5)]),
               ('P', 1, 0, clockwise_shell(fillet_chain([(11, 6.25), (15, 4), (15, 12), (11, 9.75)], [0.5, 1, 1, 0.5], True))),
               strike),
    )
    add('music', 'square',
        ('K', 0, 0, [(3.25, 12.75), (1.5, 0)]),
        ('K', 0, 0, [(12.75, 11), (1.5, 0)]),
        ('U', 0, 0, chain(circle_arc(3.25, 12.75, 1.5, 359, 0), fillet_chain([(4.75, 12.75), (4.75, 4), (14.25, 1.75), (14.25, 11)], .5),
                          circle_arc(12.75, 11, 1.5, 0, 359))),
    )
    add('headphones', 'square', *HEADSET)
    # There is as much white before the first ring as between the rings, a unit of it under the bold pen.
    add('volume-high', 'tray',
        _speaker(),
        _wave(1, 8.75), _wave(2, 11.5), _wave(3, 14.25),
        pivots=[THROAT],
    )
    add('volume-low', 'tray',
        _speaker(),
        _wave(1, 10.25),
        pivots=[THROAT],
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
    # Two equal bowls on a straight spine, which crosses the bar at 41 degrees.
    # The larger the bowls and the nearer to each other, the more it lies along the bar.
    bowl, top_c, low_c = 2.25, (8, 5), (8, 11)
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
        # Of one size at every pen: under the thin one the tail was a hair.
        *[mark for i, x in enumerate(MARKS) for mark in steady(i, _quote(x))],
        pivots=[(x, 7) for x in MARKS],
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
    for name, x, rule in (('doc-list-ordered', 2, (8.75, 14.25)), ('doc-list-ordered-rtl', 11, (1.75, 7.25))):
        add(name, 'upright',
            ('S', 1, 0, [(a, 4.25) for a in rule]),
            ('S', 2, 0, [(a, 11.75) for a in rule]),
            *numeral(1, x+.125, 6.75, 3, 5, 0, column=True), *numeral(2, x, 14.25, 3, 5, 0),
        )
    # The arms lean by 45 degrees and end so far from the outer rows that a unit and a quarter is left between them under the bold pen.
    add('doc-indent', 'upright',
        ('L', 0, 0, [(1.75, 2.75), (14.25, 2.75)]),
        ('L', 0, 0, [(1.75, 13.25), (14.25, 13.25)]),
        ('S', 0, 0, [(7.5, 8), (14.25, 8)]),
        ('S', 1, 0, [(1.75, 6), (3.75, 8), (1.75, 10)]),
    )
    add('doc-outdent', 'upright',
        ('L', 0, 0, [(1.75, 2.75), (14.25, 2.75)]),
        ('L', 0, 0, [(1.75, 13.25), (14.25, 13.25)]),
        ('S', 0, 0, [(7.5, 8), (14.25, 8)]),
        ('S', 1, 0, [(3.75, 6), (1.75, 8), (3.75, 10)]),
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
    # The outline shares out its white, the solid its three plates. Each plate has round corners of its own: a line cut through leaves points.
    a, b = 5.75, 10.25
    leaves = [((1, 3.75), (5, 1.5), 1.25, .5), ((6, 1.5), (10, 3.75), .5, .5), ((11, 3.75), (15, 1.5), .5, 1.25)]
    add('map', 'square', ('B', 0, 5, [(1, 3.75), (a, 1.5), (b, 3.75), (15, 1.5), (15, 12.25), (b, 14.5), (a, 12.25), (1, 14.5)]),
        ('G', 0, 0, [(a, 3), (a, 11.25)]), ('G', 0, 0, [(b, 5), (b, 13)]), pivots=[(8, 8)],
        solid=C.plates(0, *[C.poly([p, q, (q[0], q[1]+10.75), (p[0], p[1]+10.75)], [l, r, r, l]) for p, q, l, r in leaves]))
    # The camera, off. Without its lens, as `eye-off` is without its pupil: the strike runs through the middle of it and left a piece of
    # ring on one side. The body is two open lines that end straight, each with air before the strike: a closed one left a hook on the
    # left and ran into the end of the strike on the right.
    add('camera-off', 'tray',
        ('U', 0, 0, fillet_chain([(1.75, 5.25), (1.75, 13.25), (9.75, 13.25)], 2)),
        ('U', 0, 0, fillet_chain([(4.5625, 4.5625), (6.375, 2.75), (9.625, 2.75), (11, 4.125), (14.25, 4.125), (14.25, 10.75)], [0, 1.25, 1.25, 1.25, 2, 0])),
        SLASH,
        pivots=[(8, 8.25)],
        solid=(CAMERA, SLASH),
    )
