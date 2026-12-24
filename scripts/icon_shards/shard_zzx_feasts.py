"""Feasts of the year and of a life: what hangs on the tree and stands in the snow, Halloween, Easter, New Year, a wedding."""
from math import asin, cos, degrees, radians, sin, sqrt

from icon_bodies import little_heart
from icon_cut import apart, area, bar, box, common, cut, disc, ease, grow, join, pen, plates, poly, round_, shell, trim, turn
from icon_geom import arrowhead, belt, chain, circle_arc, fillet_chain, line, polar
from icon_parts import bead, bend, curve, lobed, ring_

ALL = box(-9, -9, 25, 25, 0)


def ripple(y, body, r=1.75, a=50):
    """A band round something: four arcs of one circle in a row about the middle, over and under `y` in turn, from wall to wall of `body`. Of
    three arcs it was a frown, and of five the thickest pen left only teeth of white under it. It comes to the walls level: on a slope its end
    looked out of them."""
    wide, high = 2*r*sin(radians(a)), r*cos(radians(a))
    runs = [circle_arc(8+k*wide, y+s*high, r, -s*90-s*a, -s*90+s*a) for k, s in zip((-1.5, -.5, .5, 1.5), (-1, 1, -1, 1))]
    for one, two in zip(runs, runs[1:]):
        two[0] = one[-1]
    return 'Q', 0, 0, max(trim(chain(*runs), cut(ALL, grow(body, -1))), key=len)


def winter(add):
    # The loop stands on the collar with both feet, so its white stays open under the thickest pen. A whole ring there was a pinhole, and on a
    # hooked cord this is `yo-yo`.
    loop = chain(line((6.25, 4.5), (6.25, 3.25)), circle_arc(8, 3.25, 1.75, 180, 360), line((9.75, 3.25), (9.75, 4.5)))
    add('ornament', 'upright', ('U', 0, 0, loop), pen((6, 4.75), (10, 4.75)), ring_(8, 10, 5), ripple(10, disc(8, 10, 5)), pivots=[(8, 1.5)])
    # The glass is flat below and stands clear of its foot, as the ball of `crystal-ball` does, so outline and solid are one drawing. The tree
    # stands to one side and the flakes fall on the other: with one on either side of the tree it was a face. It has two tiers and no trunk,
    # with one it was an arrow that points up. All of it keeps clear of the glass under the thickest pen.
    glass, foot = ease(cut(disc(8, 7.25, 6.5), box(0, 11.75, 16, 20, 0)), 1), bar((3, 14), (13, 14), 2.5)
    fir = poly([(6.75, 3.25), (9.15, 6.25), (7.55, 6.25), (9.75, 9.25), (3.75, 9.25), (5.95, 6.25), (4.35, 6.25)], [.5, .5, .25, .5, .5, .25, .5])
    add('snow-globe', 'upright', *shell(0, glass), *plates(0, foot, fir), bead(10.75, 5.25), bead(10.75, 8.25))
    # It sits askew, as it is worn: one long bow runs from the crown down to the bobble, which hangs beside the fur and clear of it. Upright and
    # with a short tip it was a table lamp. The fold rises from the fur and parts the hanging tip from the crown, a line in the outline and white
    # in the solid; without it the solid was a woollen cap. The fur and the bobble are masses in the outline too. The head it is on nods
    # inside the fur, and all goes with it; from the crown on the bow is a soft tail, and the bobble the weight on its end.
    crown, brow, (x, y, r), nose = ((9.25, 8.75, 7), (8.75, 5.25, 3.5)), (13.75, 9.5, 0), (12, 10.5, 5.25), (8.75, 6.25)
    fur, ball = turn(box(5, 9.25, 15.5, 12.75, 1.75), -20, (10.25, 11)), disc(2.5, 12.75, 1.75)
    felt = ('U', 1, 0, belt((2.5, 11.5, 0), *crown, brow, closed=False)), ('U', 0, 0, belt((6.75, 11.5, 0), (x, y, r), (*nose, 0), closed=False))
    crease = round_((6.25, 11.5, 0), (x, y, r+.5), (*nose, .5), (x, y, .5-r), (7.25, 11.5, 0))
    body = grow(round_((2.5, 12.75, 0), *crown, brow, (10.25, 11, 0)), .75)
    cap = ease(max(apart(cut(body, grow(fur), grow(ball), crease)), key=lambda one: abs(area(one[0]))), .5)
    add('santa-hat', 'square', *felt, *plates(0, fur), bead(2.5, 12.75, 1.75, part=1), pivots=[(10.25, 12), (7.25, 2)],
        solid=(*plates(0, fur), *plates(1, cap, ball)))
    # The belly is an open line that ends in the wall of the head. In one outline the two were a bag, and without arms it was a pawn. Buttons
    # are for the solid, where no wall parts the two balls.
    head, belly = disc(8, 6.25, 3), disc(8, 10.75, 4.25)
    hat = *plates(0, box(6, .75, 10, 3.25, [.75, .75, .25, .25])), pen((5, 3.25), (11, 3.25))
    arms = [('L', 0, 0, [(8+s*3.4, 9.75), (8+s*6.25, 7.25)]) for s in (-1, 1)]
    below = max(trim(circle_arc(8, 10.75, 3.5, -90, 270), grow(head, -.5)), key=len)
    add('snowman', 'square', ring_(8, 6.25, 3), ('F', 0, 0, below), *hat, *arms, solid=(*plates(0, ease(join(head, belly), .5)), *hat, *arms, bead(8, 9.75), bead(8, 12.25)))


def spring(add):
    # The body of `egg`. One zigzag across it is a crack, so there are two bands, and they are round.
    white = round_((8, 9.5, 5.5), (8, 4.5, 3.5))
    add('easter-egg', 'upright', *shell(0, white), ripple(6.25, white, 1.5), ripple(10, white), pivots=[(8, 15)])


def halloween(add):
    # The body and the stalk of `pumpkin`, with a face where that has its ribs.
    gourd = lobed((8, 7.25, 3, 1), (10.5, 9.5, 4.5, 1), (8, 11.75, 3, 1), (5.5, 9.5, 4.5, 1))
    eyes = [poly([(x, 6.9), (x+1.5, 9.25), (x-1.5, 9.25)], .5) for x in (5.5, 10.5)]
    grin = ease(common(disc(8, 8.75, 3.25), box(0, 10.25, 16, 16, 0)), .5)
    add('jack-o-lantern', 'square', *shell(0, gourd), bend([(8, 5), (8, 1.75), (10.25, 1.75)], [0, 1, 0]), *plates(0, *eyes, grin))
    # The brim of `top-hat`. Every line ends on the axis of the one it meets, so nothing looks out at any pen.
    on_brim = lambda x: (x, sqrt(20**2-(x-8)**2)-6.75)
    a, top, tip, chin, b = on_brim(4.25), (8.5, 1.25), (13.75, 3), (10.25, 5.5), on_brim(11.75)
    at = lambda p, q, y: (p[0]+(y-p[1])/(q[1]-p[1])*(q[0]-p[0]), y)
    # The band is a mass down to the brim: as one line across the cone it was the letter A.
    cone, brim = ('F', 0, 0, fillet_chain([a, top, tip, chin, b], [0, 1.75, .75, 2.5, 0])), curve(0, circle_arc(8, -6.75, 20, 71.75, 108.25))
    add('witch-hat', 'square', cone, brim, *plates(0, poly([at(a, top, 9.5), at(b, chin, 9.5), b, on_brim(8), a], .25)),
        solid=(cone, brim, ('G', 0, 0, [at(a, top, 9), at(b, chin, 9)])))
    # Narrow at the rim, and wide under it. The bubbles rise out of it one after the other, a small one and a large one higher up: of one size they were
    # the eyes of a frog.
    r, y, rim = 5.5, 9, 5.75
    a = degrees(asin((y-rim)/r))
    more = pen((2.5, rim), (13.5, rim)), pen((4, 12.75), (3.25, 14.5)), pen((12, 12.75), (12.75, 14.5)), bead(6, 3, 1, 1), bead(9.75, 2, 1.5, 2)
    add('cauldron', 'square', curve(0, circle_arc(8, y, r, -a, 180+a)), *more, pivots=[(8, 8), (6, rim), (9.75, rim)],
        solid=(*plates(0, ease(common(disc(8, y, r+.75), box(0, 7.5, 16, 16, 0)))), *more))
    # The walls end inside the ground at every pen: a quarter lower they came out under it, a quarter higher their round ends showed.
    add('tombstone', 'upright', ('F', 0, 0, fillet_chain([(3.5, 14), (3.5, 1.75), (12.5, 1.75), (12.5, 14)], [0, 4.5, 4.5, 0])), pen((1.75, 14.25), (14.25, 14.25)),
        ('G', 0, 0, [(8, 5.25), (8, 10.75)]), ('G', 0, 0, [(6.25, 7.25), (9.75, 7.25)]))


def new_year(add):
    # Three sticks in a bunch, whose fuse bends over and burns at its end. One stick alone was a plug on its cord or a brush, upright it is
    # `candle`. The sparks are lines as in `fireworks`: a star there is the mark of what a model does.
    # The stick in the middle is a box of its own in front of the frame: they share their top and their foot, and no wall runs beside another.
    end = 9.75, 4
    frame, middle = [('B', 0, 4, [(8-w, 8), (8+w, 8), (8+w, 15), (8-w, 15)]) for w in (6, 2.5)]
    fuse = bend([(8, 8.5), (8, 4), end], [0, 1.75, 0]), *[pen(polar(*end, 2.5, a), polar(*end, 3.25, a), part=1) for a in (-65, -7.5, 50)]
    add('firecracker', 'square', frame, middle, *fuse, pivots=[(8, 8), end], solid=(frame, *[('G', 0, 0, [(x, 8.75), (x, 14.25)]) for x in (6.25, 9.75)], *fuse))


def two_of_them(add):
    # The arrow runs behind the heart, through the middle of it, and its feathers are one more head at its tail.
    heart = little_heart(7.75, 6.75, 2.5, 12.75, 1)
    tail, tip = (4, 12), (14.25, 1.75)
    low, high = trim(line(tail, (13.6, 2.4)), grow(heart, -.5))
    add('heart-arrow', 'square', *shell(0, heart), ('L', 0, 0, [low[0], low[-1]]), ('S', 0, 0, [high[0], high[-1]]), ('S', 0, 0, arrowhead(tip, -45, 2.5)), ('S', 0, 0, arrowhead(tail, -45, 2)))
    # Both rings are whole. Cut back where one goes under the other they were two hooks at 16 px. The stone is that of `diamond-ring`, two
    # thirds as large, and sunk into its ring: only touching it, it stood on a point under a thin pen.
    stone = poly([(8.5, 2.5), (12, 2.5), (13, 4), (10.25, 7.25), (7.5, 4)], .5)
    add('wedding-rings', 'square', *[curve(0, circle_arc(x, 10.5, 3.75, 90, 450)) for x in (5.75, 10.25)], *plates(0, stone))


def draw(add):
    for part in (winter, spring, halloween, new_year, two_of_them):
        part(add)
