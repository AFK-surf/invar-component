"""The gear and the grounds of sport."""
from math import asin, degrees, sqrt

from icon_bodies import carved, cross
from icon_cut import (PEN, bar, box, cut, ease, grow, mirror, oval, pen, plates, poly, rail, rails, round_, shell, trim, turn)
from icon_geom import arrowhead, bearing, circle_arc, circle_line_tangent, line, polar, spin
from icon_parts import bead, bend, curve, lean, leaned, numeral, wall


def draw(add):
    boards(add)
    gym(add)
    kit(add)
    grounds(add)
    match(add)


def surfer(half=3.5, R=12, nose=1, tail=1.75, corner=.75):
    """A board seen from above, upright: two equal circles that run into a round nose and into the two corners of a tail cut off straight.
    With it, how far the middle of its wall lies from the axis at a height."""
    top = 8-sqrt((R-nose)**2-(R-half)**2)
    foot = 8+sqrt((R-corner)**2-(R-half+tail-corner)**2)
    return (round_((8, top, nose), (8+half-R, 8, R), (8+tail-corner, foot, corner), (8-tail+corner, foot, corner), (8-half+R, 8, R)),
            lambda y: half-R+sqrt((R-PEN/2)**2-(y-8)**2))


def boards(add):
    # The cut tail and the two bands part it from a leaf and from a coffee bean. A stringer made one of it, a fin the other.
    (board, half), bands = surfer(), (5.75, 10.25)
    add('surfboard', 'square', *shell(0, turn(board, 30)), *[curve(0, line(*spin([(8-half(y), y), (8+half(y), y)], 30))) for y in bands],
        solid=plates(0, ease(cut(turn(board, 30), *[turn(bar((2, y), (14, y)), 30) for y in bands]))))

    # It leans as the surfboard does: on the diagonal it was a pill. The waist is that of a real one: with a deeper one it was a peanut. The
    # bindings stand inside it, turned out as feet are. From edge to edge they made a sticking plaster of it.
    end, hollow, reach = 3.5, 24, 4.25
    waist = 8+sqrt((hollow+end)**2-reach**2)
    deck = turn(round_((8, 8-reach, end), (waist, 8, -hollow), (8, 8+reach, end), (16-waist, 8, -hollow)), 30)
    straps = lambda half: [spin(spin([(8-half, y), (8+half, y)], tilt, (8, y)), 30) for y, tilt in ((4.5, 15), (11.5, -15))]
    add('snowboard', 'square', *shell(0, deck), *[pen(*strap) for strap in straps(.25)], solid=plates(0, cut(deck, *[bar(*strap) for strap in straps(1.25)])))

    # The boot of `ice-skate`, half a unit lower, for wheels need more height than a blade.
    skate = poly([(2, 1), (7.75, 1), (7.75, 4.5), (14, 6.25), (14, 10), (2, 10)], [1, 1, 1.5, 2.25, .75, .75])
    add('roller-skate', 'square', *shell(0, skate), bead(4.75, 13, 2), bead(11.25, 13, 2))


def gym(add):
    # The handles lean apart, as two hands hold them, and the rope runs on in their line. Leaning together they were a horseshoe. They are twice as
    # thick as the rope, or this is a U.
    hand, hub, r = (3, 6), (8, 9.5), 4.75
    left = min((circle_line_tangent(hub, r, hand, s) for s in (1, -1)), key=lambda p: p[0])
    grip, way = turn(box(1.375, 1.5, 4.625, 7, [1.5, 1.5, .75, .75]), bearing(hand, left)-90, hand), bearing(hub, left)
    add('jump-rope', 'square', *plates(0, grip, mirror(grip)),
        curve(0, line(hand, left), circle_arc(*hub, r, way, 180-way), line((16-left[0], left[1]), (16-hand[0], hand[1]))))

    # A belt over two rollers, a post and the console on top. The rail at the post parts it from a scooter.
    add('treadmill', 'square', *shell(0, box(1, 10, 15, 15, 2.5)), curve(0, line((12.5, 11), (11.5, 3))),
        *plates(0, turn(box(8.75, 1.25, 14.25, 3.75, 1), -15, (11.5, 2.5))), curve(0, line((11.9375, 6.5), (7, 6.5))))

    # One wheel that stands on its foot, and the tube of the saddle runs into it. With both tubes pointing at the hub it was the head of a deer.
    add('exercise-bike', 'square', curve(0, circle_arc(10.25, 10.75, 3.5, 0, 359)), pen((1.75, 14.25), (14.25, 14.25)), pen((1.75, 4.75), (5.25, 4.75)),
        bend([(3.5, 4.75), (4, 10.75), (6.75, 10.75)], [0, 1.25, 0]), bend([(10.25, 7.25), (10.25, 1.75), (13.25, 1.75)], [0, .75, 0]))

    # One line, wound up at its end.
    add('yoga-mat', 'square', curve(0, line((14.25, 12.75), (6.5, 12.75)), circle_arc(6.5, 8, 4.75, 90, 270), circle_arc(6.5, 6.5, 3.25, 270, 450),
                                    circle_arc(6.5, 8, 1.75, 90, 270)))


def kit(add):
    # The strap is seen behind the lenses, and comes out over each of them well inside its edge. As wide as the lenses it was the front of a car,
    # and with its ends turned out to the sides a pair of glasses.
    lens = turn(box(1, 7, 7.5, 12.75, 2.75), -10, (4.25, 9.875))
    back = min((run for whole in trim(circle_arc(8, 9.75, 5.25, 180, 360), grow(lens, -PEN/2)) for run in trim(whole, grow(mirror(lens), -PEN/2))),
               key=lambda run: min(y for _, y in run))
    rest = pen((7, 9.25), (9, 9.25)), *rails(0, [back])
    add('swim-goggles', 'square', wall(0, lens), wall(0, mirror(lens)), *rest, solid=(*plates(0, lens, mirror(lens)), *rest))

    # One line: from the nose over the top, down the spine, round the foot and up the gate, which a thumb holds open. Shut, between two gaps, the
    # gate was a break in a ring at 16 px.
    top, foot, r, small, push = (8, 5.25), (8, 12), 4.25, 2.25, 12
    slope = 180-degrees(asin((r-small)/(foot[1]-top[1])))
    over, under = circle_arc(*top, r, 15, slope-360), circle_arc(*foot, small, slope, -push)
    gate = line(under[-1], polar(*under[-1], 5, -90-push))

    bat, ball = lean(round_((8, 1, 2.25), (8, 11.5, 1.25))), bead(13, 13, 1.75)
    haft = leaned(0, (8, 12), (8, 15.5)), leaned(0, (6.25, 15.5), (9.75, 15.5))
    add('baseball-bat', 'square', *shell(0, bat), *haft, ball, solid=(*plates(0, bat), *haft, ball))


def grounds(add):
    # The net hangs from the foot of the board, and in the solid from its ring. With the ring before the board there were two hooks beside the net,
    # and with a ring under it three lines one over the other. The ring is narrower than the board, or the solid is a cake in its paper.
    net = bend([(4.25, 8), (5.5, 14.25), (10.5, 14.25), (11.75, 8)], [0, .5, .5, 0]), curve(0, line((8, 8), (8, 13.75)))
    add('basketball-hoop', 'square', wall(0, box(1, 1, 15, 8.75, 2)), *net, solid=(*plates(0, box(1, 1, 15, 6.25, 1.5)), pen((3, 8), (13, 8)), *net))

    # The net falls away behind the frame to a bar on the grass. Flat between the posts it was a window with bars.
    add('soccer-goal', 'square', bend([(1.75, 14.25), (1.75, 2.25), (14.25, 2.25), (14.25, 14.25)], [0, 1, 1, 0]),
        bend([(1.75, 12.75), (4.5, 10), (11.5, 10), (14.25, 12.75)], [0, .75, .75, 0]),
        *[curve(0, line(*run)) for run in (((1.75, 6.25), (14.25, 6.25)), ((6, 2.25), (6, 10)), ((10, 2.25), (10, 10)))])

    # Low and wide, on arches that stand open on the ground, the middle one a little wider: with a wall down to a floor it was a drum or a cake.
    # The solid is one mass with the mouth and the arches cut out of it. A slit under the rim was grey at 12 px.
    rim, drum, gates = *[oval(8, 4, 7, 14, 2, tall) for tall in (0, 20)], ((3.75, 2), (8, 2.25), (12.25, 2))
    arches = bend([(5.75, 13.75), (5.75, 9.25), (10.25, 9.25), (10.25, 13.75)], [0, 2.25, 2.25, 0]), *[curve(0, circle_arc(x, 11.5, r, 180, 360)) for x, r in gates[::2]]
    mass = cut(drum, grow(rim, -PEN), box(-2, 14.5, 18, 40, 0), *[round_((x, 11.5, r-PEN/2), (x, 20, r-PEN/2)) for x, r in gates])
    add('stadium', 'square', wall(0, rim), *[pen((x, 4), (x, 13.75)) for x in (1.75, 14.25)], *arches, solid=plates(0, ease(mass, PEN/2)))


def match(add):
    # One goal each. The figure is a 1 on both sides: a second line in a half is a blot.
    ones = [mark for x in (4, 10) for mark in numeral(1, x, 9, 2, 4.5)]
    add('scoreboard', 'square', ('B', 0, 8, [(1, 1), (15, 1), (15, 12.5), (1, 12.5)]), *[pen((x, 12), (x, 14.25)) for x in (4, 12)],
        ('G', 0, 0, [(8, 1.5), (8, 12)]), *carved(ones))

    # No frame round it: with one there was room for a cross, a ring and an arrow only at half this size.
    add('tactics-board', 'square', *cross(3.75, 3.75, part=0), curve(0, circle_arc(12.25, 12.25, 2, 0, 359)),
        bend([(3.75, 13.5), (3.75, 8.5), (11.25, 8.5), (11.25, 2.9)], [0, 2.25, 2.25, 0]), ('S', 0, 0, arrowhead((11.25, 2), -90, 2.75)))

    # The one that is shown is a mass, so the two have two colours. Both in outline they were `files`.
    shown, other = turn(box(2.5, 4.5, 7.875, 14.5, 1.25), 12, (5.1875, 9.5)), turn(box(6.5, 1, 13, 12, 1.25), 12, (9.75, 6.5))
    add('penalty-card', 'square', *plates(0, shown), *rails(0, trim(rail(grow(other, -PEN/2)[0], True), grow(shown, PEN/2+1))),
        solid=plates(0, shown, ease(cut(other, grow(shown)), .5)))
