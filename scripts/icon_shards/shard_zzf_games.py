"""What is played with, fought with and won."""
from math import pi, radians, sin, sqrt

from icon_bodies import RING, carved, cross
from icon_cut import PEN, apart, bar, box, common, cut, disc, ease, join, pen, plates, poly, rail, shell
from icon_geom import circle_arc, polar
from icon_parts import bead, bend, wall


def seam(*points, side=0):
    """A line of the pen on an outline, and air in the solid. With `side` (0, 0) it ends round there and leaves the edge whole."""
    return 'G', 0, side, list(points)


def closed(points):
    """The points of a line that comes round to itself. It begins and ends in the middle of a side: at a corner its two square ends look out."""
    (x, y), (u, v) = points[0], points[-1]
    return ((x+u)/2, (y+v)/2), *points, ((x+u)/2, (y+v)/2)


def held(x, y, hand):
    """A point of a sword that crosses the middle: x over the blade and y down it, for the right hand 1 or the left -1."""
    return 8+hand*(x-y)*sqrt(.5), 8+(x+y)*sqrt(.5)


def fight(add):
    # The blade of `sword`, but the hilt is two lines: with a pommel each there was no air left between the guards and the points.
    steel = [held(x, y, 1) for x, y in ((-2.25, -7.5), (0, -9.75), (2.25, -7.5), (2.25, 2.5), (-2.25, 2.5))]
    hilts = [pen(*[held(*p, hand) for p in ends]) for hand in (1, -1) for ends in (((-2.25, 4.5), (2.25, 4.5)), ((0, 4.5), (0, 9)))]
    behind = lambda half, tip, end: [held(x, y, -1) for x, y in ((-half, end), (-half, -7.5+tip/3), (0, -9.75+tip), (half, -7.5+tip/3), (half, end))]
    add('swords', 'square', pen(*behind(1.5, 1, -4)), ('B', 0, 3, steel), *hilts, pivots=[(8, 8)],
        solid=(('B', 0, 2, behind(2.25, 0, -3.5)), ('B', 0, 3, steel), seam(held(0, -6, 1), held(0, -1, 1)), *hilts))
    # The opening is dark in both looks: a slit for the eyes, a pen and two thirds high, and the seam from it to the chin. As two lines from wall
    # to wall it was a window with a round top.
    helm = shell(0, poly([(2.5, 1), (13.5, 1), (13.5, 12), (11, 15), (5, 15), (2.5, 12)], [5.5, 5.5, 1.5, 1.5, 1.5, 1.5]))
    visor = lambda chin: (seam(*closed([(5.75, 6.75), (10.25, 6.75), (10.25, 7.75), (5.75, 7.75)]), side=(0, 0)), seam((8, 7.25), (8, chin), side=(0, 0)))
    add('knight-helmet', 'upright', *helm, *visor(14.25), pivots=[(8, 8)], solid=(*helm, *visor(17)))
    # Solid also in the outline: with a wall of its own so small a skull has no room for its eyes. The bones are lines, for a knob at each end
    # closes the white between two of them.
    skull = ease(join(disc(8, 5, 4.5), box(5.25, 7, 10.75, 9.75, [0, 0, 1, 1])), .75)
    add('skull-crossbones', 'square', *plates(0, cut(skull, *[disc(x, 5.25, 1.25) for x in (6.25, 9.75)])),
        pen((2, 10.25), (14, 14.25)), pen((14, 10.25), (2, 14.25)), pivots=[(8, 8)])


def quest(add):
    # A round flask with a cork in its lip. What is in it stands over the middle of the bulb: below that the bubble has no room.
    y, r = 10, 5
    jar = ease(join(disc(8, y, r), box(5.75, 3, 10.25, y, .25)), .5)
    air = ease(common(disc(8, y, r-PEN), box(0, 0, 16, y-1.5, 0)), .5)
    cork = pen((5.5, 3.5), (10.5, 3.5)), pen((7.5, 3.25), (7.5, 1.75), (8.5, 1.75), (8.5, 3.25))
    add('potion', 'upright', *shell(0, jar), *cork, pen((3.75, y-.75), (12.25, y-.75), part=1), bead(8.75, 11.75, .75, 1), pivots=[(8, 1.75), (8, y-.75)],
        solid=(*plates(0, jar), *cork, ('Q', 1, 0, rail(air[0], True)), bead(8.75, 11.75, 1, 1)))
    # The lid is as high as the box under it, and round from wall to wall: any lower, and it was a case. In the solid the lock hangs from its seam.
    chest, y = shell(0, box(1, 2, 15, 14, [6, 6, 1.5, 1.5])), 8.25
    add('treasure-chest', 'square', *chest, pen((1.75, y), (14.25, y)), *plates(0, box(6.5, y-1.5, 9.5, y+3, 1)), pivots=[(8, 8)],
        solid=(*chest, seam((1.75, y), (14.25, y)), *plates(0, box(6.5, y, 9.5, y+3, [.25, .25, 1, 1]))))
    # The sheet of `map` without its folds. The way is three dots: two dashes beside the cross were a pair of letters.
    add('treasure-map', 'square', ('B', 0, 5, [(1, 3.75), (5.75, 1.5), (10.25, 3.75), (15, 1.5), (15, 12.25), (10.25, 14.5), (5.75, 12.25), (1, 14.5)]),
        *[bead(*p) for p in ((4.5, 9.5), (4.5, 7), (6.25, 5.25))], *carved(cross(10, 8.5, part=0), True), pivots=[(8, 8)])


def chance(add):
    # One face of the twenty stands upright in the middle, and an edge runs from each of its corners to the rim. The other edges have no room.
    # In the solid it is four plates with round corners: parted by lines, each ended in points.
    ways = -90, 30, 150
    face = lambda r: [polar(8, 8, r, a) for a in ways]
    rim = [polar(8, 8, 7, a) for a in range(-90, 270, 60)]
    sides = apart(ease(cut(poly(rim, 1), poly(face(5), 0), *[bar(polar(8, 8, 4, a), polar(8, 8, 9, a), None, False) for a in ways]), .5))
    add('dice-20', 'upright', wall(0, poly(rim, 1)), seam(*closed(face(4))), *[seam(polar(8, 8, 4, a), polar(8, 8, 6, a)) for a in ways], pivots=[(8, 8)],
        solid=(*plates(0, *sides), pen((8, 8), *face(1.5), face(1.5)[0], (8, 8))))
    # Four blocks under the rim, on the diagonals, where the suit leaves them room. In the solid they are what is cut.
    pip = plates(0, poly([(8, 5), (10.25, 8), (8, 11), (5.75, 8)], .5))
    spot = lambda a, r, half: polar(*polar(8, 8, r, a), half, a+90)
    add('casino-chip', 'disc', RING, *[pen(*closed([spot(a, *p) for p in ((5, -1.1), (5, 1.1), (5.75, 1.1), (5.75, -1.1))])) for a in range(45, 405, 90)],
        *pip, pivots=[(8, 8)], solid=(RING, *[('Q', 0, (0, 0), circle_arc(8, 8, 5, a-14, a+14)) for a in range(45, 405, 90)], *pip))
    # Four black fields, and the ball that has come to rest in the rim, which gives way to it: from there the wheel takes it round. Lines for the
    # pockets were a clock, and in the solid a saw. A field is a line round a triangle so small that it is full at every pen.
    ball = polar(8, 8, 6.25, -45)
    fields = [seam(*closed([polar(8, 8, *p) for p in ((1.75, a), (3.5, a-13), (3.5, a+13))]), side=(0, 0)) for a in range(0, 360, 90)]
    add('roulette', 'disc', ('E', 0, 0, [(8, 8), (7, 7), (radians(-19), radians(308))]), bead(*ball, 1.25), *fields, pivots=[(8, 8)],
        solid=(*plates(0, ease(cut(disc(8, 8, 7), disc(*ball, 2.25)))), bead(*ball, 1.25), *fields))
    # One lucky figure for the three reels: three bars were a toaster. The lever comes out of the case and turns up.
    seven = 'Q', 0, (0, 0), bend([(4, 5.5), (8, 5.5), (5, 10.5)], [0, .5, 0])[3]
    add('slot-machine', 'square', *shell(0, box(1, 2, 11, 14, 2.5)), seven, bend([(10.25, 9), (13.75, 9), (13.75, 4.25)], [0, .75, 0]), bead(13.75, 4.25, 1.25),
        pivots=[(8, 8)])


def games(add):
    # From its side, where it has a silhouette of its own: the sign over the screen, and the panel with its stick. From the front it was a
    # computer or a lantern. The stick stands clear of the sign on every side: in a hollow hardly wider than its ball it was a piece of a puzzle.
    # It ends inside the wall of the panel, whose under edge it would show through with any more.
    side = poly([(1.5, 1), (8.5, 1), (8.5, 3.5), (6.5, 4.5), (7.5, 10.5), (14.5, 10.5), (14.5, 12.5), (12, 13.5), (12, 15), (1.5, 15)],
                [1.5, 1, .75, .75, .75, 1, .75, .5, 1, 1.5])
    add('arcade-machine', 'square', *shell(0, side), pen((12, 10), (12, 6.75), part=1), bead(12, 6.75, 1.5, 1), pivots=[(8, 8), (12, 10)])
    a, b, c, d, e = 1.75, 4.75, 8, 11.25, 14.25
    add('maze', 'square', bend([(b, a), (e, a), (e, e)], [0, 1.5, 0]), bend([(a, a), (a, e), (d, e)], [0, 1.5, 0]), pen((b, a), (b, c)),
        bend([(a, d), (c, d), (c, b), (d, b)], [0, .75, .75, 0]), pen((d, e), (d, c)), pivots=[(8, 8)])
    # A corner of the board: with two lines each way a ring is a dot and a cross a blot.
    add('tic-tac-toe', 'square', pen((8.25, 1.75), (8.25, 14.25)), pen((1.75, 7.75), (14.25, 7.75)), *cross(12.5, 3.5, part=0), ('E', 0, 0, [(3.75, 12.25), (2.75, 2.75), (0, 2*pi)]),
        pivots=[(8, 8)])
    # On its corner, for from the front it is `apps`. Two fields to an edge: three are under a pixel at 12 px. The upper side is one plain field,
    # white in the outline, so that the cube is seen before its fields: with twelve of them it was a heap of crumbs. A field is no wider than
    # two pens, so the line round its middle fills it.
    lean, whole = sin(radians(60)), 7.4
    gap, low = 1/lean, .75/lean
    field = (whole-1.5*gap)/2
    spot = lambda one, two, x, y: polar(*polar(8, 8, x, one), y, two)
    fields = [pen(*closed([spot(one, two, x+u, y+v) for u, v in ((low, low), (field-low, low), (field-low, field-low), (low, field-low))]))
              for one, two in ((-150, 90), (-30, 90)) for x in (gap/2, field+1.5*gap) for y in (gap/2, field+1.5*gap)]
    top = lambda low, high: [spot(-150, -30, *p) for p in ((low, low), (high, low), (high, high), (low, high))]
    add('puzzle-cube', 'upright', pen(*closed(top(gap/2+low, whole-low))), *fields, pivots=[(8, 8)], solid=(*plates(0, poly(top(gap/2, whole), .75)), *fields))


def draw(add):
    fight(add)
    quest(add)
    chance(add)
    games(add)
