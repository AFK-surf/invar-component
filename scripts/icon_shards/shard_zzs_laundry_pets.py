"""Washing, sewing and pets."""
from math import acos, asin, atan2, degrees, dist, sqrt

from icon_bodies import RING
from icon_cut import PEN, box, cut, disc, ease, grow, join, oval, pen, plates, poly, rail, shell
from icon_geom import belt, chain, circle_arc, circle_line_tangent, fillet_chain, line, spin, valley
from icon_parts import bead, bend, curve, lean, leaned, ring_

WHOLE = 0, 0   # a cut that stays a mark, though it comes near an edge


def washing(add):
    # The tub and the slats of `basket`, lower, and one heap over its rim, higher on one side: with a hump in the middle it was a cupcake, with
    # a shirt a crown.
    tub, slats = poly([(1, 7), (15, 7), (14, 15), (2, 15)], [.75, .75, 2, 2]), [('G', 0, WHOLE, [(x, 10.25), (x, 11.75)]) for x in (5, 8, 11)]
    high, low = (6, 5, 3.25), (10.75, 6.25, 2.5)
    heap = belt((2.75, 7.75, 0), high, (*valley(high[:2], 3.25, low[:2], 2.5, 1, -1), -1), low, (13.25, 7.75, 0), closed=False)
    add('laundry-basket', 'square', *shell(0, tub), curve(0, heap), *slats)
    # A jug is known by the grip in its shoulder: a hole, so the outline has a wall round it. `down` counts from the neck along the slope and
    # into the body. The cap is a mass of the pen, so it stays on its neck at every weight.
    neck, side = (7.75, 4.5), (14.25, 10.5)
    jug, slope = poly([(1.75, 4.5), neck, side, (14.25, 15), (1.75, 15)], [1, 1.25, 1.75, 1.75, 1.75]), dist(neck, side)
    u, v = (side[0]-neck[0])/slope, (side[1]-neck[1])/slope
    down = lambda s, t: (neck[0]+u*s-v*t, neck[1]+v*s+u*t)
    grip = bend([down(1, .75), down(1, 3.75), down(6.5, 3.75), down(6.5, .75)], [0, 1, 1, 0])
    cap = lambda foot, *rows: ('S', 0, 0, [(3.75, 1.75), (6.25, 1.75), (6.25, foot), (3.75, foot), (3.75, 1.75), *rows])
    foam = bead(11.25, 3.5, 1.5), bead(14, 6.5, 1)
    add('detergent', 'square', *shell(0, jug), cap(4.5, (3.75, 2.75), (6.25, 2.75), (6.25, 3.6), (3.75, 3.6)), grip, *foam,
        solid=(*shell(0, jug), cap(2.75), ('G', 0, WHOLE, [down(2.5, 2.5), down(5, 2.5)]), *foam))
    # The legs cross below their middle, so that the white under the board stays open. The iron is a mass with a hole for the hand: in lines
    # there is no room in it for its own white.
    legs = [pen((8-s*4.5, 8.25), (8+s*3.5, 14.25)) for s in (1, -1)]
    iron = cut(poly([(6, 1), (12, 1), (12, 6.5), (3, 6.5), (4.75, 3.75), (6, 3.75)], [1.75, 1.75, .5, .5, .75, .25]), box(7.5, 2.5, 10.5, 4, [.75, .75, .25, .25]))
    add('ironing-board', 'square', pen((1.75, 8.25), (14.25, 8.25)), *legs, *plates(1, iron), pivots=[(8, 8), (8, 8)])


def sewing(add):
    # The base is a mass and carries the rest: as a line it was a tap over a sink. It is filled by the pen in three rows, so that the body
    # runs into it in the solid too. The wheel is seen from its edge.
    base = 'S', 0, 0, [(14.25, 13.25), (1.75, 13.25), (1.75, 12.75), (14.25, 12.75), (14.25, 14.25), (1.75, 14.25), (1.75, 13.25)]
    arm = fillet_chain([(11.75, 12.75), (11.75, 2.75), (1.75, 2.75), (1.75, 8.25), (4.75, 8.25), (4.75, 6.5), (7.75, 6.5), (7.75, 12.75)],
        [0, 1.75, 1.5, .5, .5, .5, .5, 0])
    add('sewing-machine', 'square', ('F', 0, 0, arm), base, pen((3.25, 8.25), (3.25, 10.25)), pen((11.75, 5), (14.25, 5)), pen((14.25, 3.5), (14.25, 6.5)))
    # The eye is slim, or the needle is a spoon. The thread falls as far as the point does.
    eye = 'U', 0, 0, rail(lean(box(6.5, -.15, 9.5, 5.85, 1.5))[0], True)
    add('sewing-needle', 'square', eye, leaned(0, (8, 5.85), (8, 16.85)),
        curve(0, circle_arc(10.75, 8.25, 3, -45, 90), circle_arc(10.75, 13.25, 2, -90, -180), line((8.75, 13.25), (8.75, 14.25))))
    # Two turns of the thread side by side, bent one way: `tennis` has its two seams back to back.
    m, away = 7.25, 6.8
    c, turns = m-away*sqrt(.5), [(r, degrees(acos((away**2+r*r-5.5**2)/2/away/r))) for r in (5, 8.5)]
    add('yarn', 'square', ('F', 0, 0, circle_arc(m, m, 5.5, 90, 449)), *[('Q', 0, 0, circle_arc(c, c, r, 45-a, 45+a)) for r, a in turns],
        curve(0, line((m, 12.75), (14.25, 12.75))))
    # The holes stand close about the middle, where those of `dice-4` stand in its corners. With a thread out of one it was a bomb.
    add('button', 'disc', RING, *[bead(8+s*2, 8+t*2, 1) for s in (-1, 1) for t in (-1, 1)])
    # One line down the back and once round the coil, and the needle beside it on the same circle. The two spread towards the cap: side by
    # side they were a test tube.
    clasp, coil = lean(box(4.25, .5, 11.75, 3.75, [2.25, 2.25, .75, .75])), (8, 14)
    left, right = (circle_line_tangent(coil, 2, (8+s*2.75, 2.75), s) for s in (-1, 1))
    start = degrees(atan2(left[1]-14, left[0]-8))
    add('safety-pin', 'square', *plates(0, clasp), curve(0, spin(line((5.25, 2.75), left), 45), spin(circle_arc(*coil, 2, start, start-360), 45)),
        leaned(0, (10.75, 2.75), right))


def pets(add):
    # The bars run together under the ring, as those of a dome do. Upright ones were a gate. In the solid the white between them is cut out.
    dome = 'F', 0, 0, chain(line((2.75, 14), (2.75, 10.25)), circle_arc(8, 10.25, 5.25, 180, 360), line((13.25, 10.25), (13.25, 14)))
    wires = [('Q', 0, 0, chain(line((8-s*2, 14), (8-s*2, 10.25)), circle_arc(8+s*6, 10.25, 8, 90+s*90, 90+s*130))) for s in (1, -1)]
    foot = pen((1.75, 14.25), (14.25, 14.25))
    add('bird-cage', 'upright', dome, *wires, foot, ring_(8, 3.25, 2.25), pivots=[(8, 1.75)],
        solid=(dome, *[('G', 0, WHOLE, [(x, y), (x, 12)]) for x, y in ((5, 8.25), (8, 7), (11, 8.25))], foot, curve(0, circle_arc(8, 3.25, 1.5, 90, 450))),
        body=())
    # The bone of `bone` at half its size.
    bowl, treat = poly([(2.5, 3.5), (13.5, 3.5), (15, 13), (1, 13)], [.75, .75, 1.75, 1.75]), ease(join(
        box(5.75, 7.25, 10.25, 9.25, 0), *[disc(8+s*2.25, 8.25+t*.875, 1.25) for s in (1, -1) for t in (1, -1)]), .25)
    add('pet-bowl', 'tray', *shell(0, bowl), *plates(0, treat))
    # The band stands open towards the eye, so it is a strap and not a ring. The buckle is higher than the strap and stands on one side, the tag
    # hangs on the other: both in the middle were a lamp for the head.
    flat, r, high = 12, 2, 3
    h = flat-sqrt((flat-r)**2-(6.25-r)**2)
    rim, band = oval(8, 1.75+h, 6.25, flat, r), oval(8, 1.75+h, 6.25, flat, r, high)
    low, side = 1.75+2*h, degrees(asin(6/flat))
    front = lambda x: low-flat+sqrt(flat**2-(x-8)**2)
    at, tag = (5.5, front(5.5)+high/2), (10.5, front(10.5)+high+2)
    tilt = lambda *pts: spin([(at[0]+x, at[1]+y) for x, y in pts], degrees(asin((8-at[0])/flat)), at)
    buckle = 'S', 0, 0, tilt((-.5, -2), (.5, -2), (.5, 2), (-.5, 2), (-.5, -2))
    add('pet-collar', 'square', ('U', 0, 0, rail(band[0], True)), ('Q', 0, 0, circle_arc(8, low-flat, flat, 90-side, 90+side)), buckle, ring_(*tag, 2.25, 1),
        pivots=[(8, 8), (tag[0], tag[1]-2)], solid=(*shell(0, grow(band, PEN/2)), *plates(0, grow(rim, -PEN/2)),
        *[('G', 0, WHOLE, tilt((s*1.45, -3), (s*1.45, 3))) for s in (-1, 1)], buckle, curve(1, circle_arc(*tag, 1.5, -90, 270))))


def draw(add):
    washing(add)
    sewing(add)
    pets(add)
