"""Animals on land and birds, each by one feature."""
from math import dist, sqrt

from icon_cut import PEN, box, disc, grow, mirror, pen, plates, poly, rail, round_, shell
from icon_geom import bearing, belt, chain, circle_arc, fillet_chain, line, polar, valley
from icon_parts import bead, bend, curve, lobed, steady


def dip(a, b, k):
    """The wheel of a hollow of radius k between two rounds."""
    return (*valley(a[:2], a[2], b[:2], b[2], k, -1), -k)


def filled(body):
    """The outline of a body as one line of the pen that is filled in the solid drawing, so all of it moves by one law: nothing drawn on
    it steps out at another pen. Such a line has two ends, so it begins on its longest straight side and runs on over the half of it."""
    run = grow(body, -PEN/2)[0]
    at = max((dist(s[1], s[2]), i) for i, s in enumerate(run) if s[0] == 'L')[1]
    line = rail(run[at:]+run[:at], True)
    p, q = line[0], line[3]
    return 'F', 0, 0, [*line, *[(p[0]+(q[0]-p[0])*t, p[1]+(q[1]-p[1])*t) for t in (1/6, 1/3, 1/2)]]


def crook(neck, over, long=2.25):
    """The upper end of a long neck, over the top and down to the tip of the bill. A second line goes from there up the throat and into the
    first again, so close to it that they are one mass: head and bill, with no step at any pen, as a plate would have beside a line."""
    arc = circle_arc(over, neck[-1][1]+1.75, 1.75, -90, -10)
    tip, throat = polar(*arc[-1], long, 80), polar(*arc[-1], 1, 170)
    return curve(0, neck, line(neck[-1], arc[0]), arc, line(arc[-1], tip)), bend([tip, throat, polar(over, arc[0][1]+1.75, 1.75, -60)], [0, .5, 0])


def draw_heads(add):
    # Ears as large as the head has room for, low at its sides, and the tall nose: with small ears on top it is `bear`.
    skull, nose, eye = (8, 8.75, 5.5, 1), box(6.5, 7.75, 9.5, 12, 1.5), disc(5.5, 7.5, .75)
    head = lobed((3.75, 5.25, 3, 1), skull, (12.25, 5.25, 3, 1), skull)
    add('koala', 'square', *shell(0, head), *steady(0, nose), *plates(1, eye, mirror(eye)), pivots=[(8, 14), (8, 7.5)])

    # Heads from the side look to the left, as `horse` does. A horn is a line that runs round once more at its end, in a circle smaller than the
    # pen: that is its knob, at every pen.
    head = poly([(6.5, 4), (11, 4), (15, 15), (6.75, 15), (5.75, 9.75), (1.25, 9.75), (1.25, 6)], [1.25, 2, .5, .5, 1, 1.5, 1.5])
    horns = []
    for tip, foot, s in (((6.875, 2), (7.4, 4.9), -1), ((10.25, 2), (9.725, 4.9), 1)):
        way = bearing(foot, tip)
        horns.append(('U', 0, 0, [*circle_arc(*polar(*tip, .25, way+s*90), .25, way-s*90+s*355, way-s*90), *fillet_chain([tip, foot], 0)[1:]]))
    add('giraffe', 'square', *shell(0, head), *horns, *plates(0, disc(6.75, 7.25, .75)), bead(9.25, 8.9, 1), bead(10.25, 11.75, 1))

    # The front of the face goes on into the horn, and the horn's back runs out along the nose: one line. The horn is inked by a second one, for
    # with a white in it, it was the ear of a cat and the head a fox.
    y = 9-sqrt(9**2-8**2)
    brow, ear = (10.25, 5.75, 1.5), (12.5, 3.75, 1.5)
    horn = (11, 9, 10), (3, y, 1), (3+sqrt(3.75**2-(4.5-y)**2), 4.5, -2.75)
    head = round_(*horn, (7.6, 6.25, -1), brow, dip(brow, ear, .5), ear, (12.75, 7, 2.25), (14, 14, 1), (10, 14, 1), (8, 14, -1), (3.25, 10.75, 2.25))
    add('rhino', 'square', filled(head), *plates(0, disc(10.75, 8.75, .75)), pen((7.25, 8), (2.25, 8), (2.6, 5.75), (3.25, 7.25), (4.5, 8)))

    # One line from the tip of the lower jaw round the whole head and back to that jaw. Two teeth are the edge of the upper one. The nostril
    # and the eye stand up from a long flat snout: with a high skull it was a dinosaur, and with the mouth as a line in a closed head a wallet.
    head = [(1.75, 12.5), (14.25, 12.5), (14.25, 3.5), (9.5, 3.5), (8.5, 6), (4.25, 6), (3.75, 5), (1.75, 5), (1.75, 8.25), (3.5, 10), (5.5, 8.25), (7.5, 10),
            (9.25, 8.25), (10.25, 8.25), (10.25, 12.5)]
    bends = [0, .75, 2.25, 1.25, .75, .5, .5, .75, .5, .5, .5, .5, .5, .75, 0]
    add('crocodile', 'strip', ('F', 0, 0, fillet_chain(head, bends)), *plates(0, disc(11.5, 6, .75)))


def draw_bodies(add):
    # Tail and body are one outline with a notch between them, open at the top. The tip of the tail turns away from the back.
    tail, tip, snout, belly, rump = (4, 4, 3), (2, 6, 1.25), (14, 7.75, 1), (11.75, 11.5, 3.25), (5.25, 12, 2.75)
    ear, head = (10, 2.75, 1), (12.25, 6.5, 2.75)
    body = round_(tail, (8.25, 9.25, -.75), ear, dip(ear, head, 2), head, snout, dip(snout, belly, 1), belly, rump, dip(rump, tip, 2), tip)
    add('squirrel', 'square', filled(body), *plates(0, disc(12, 6.75, .75)))

    # Two humps with sides so steep that the white between them stays open, over a straight belly that runs on into the neck.
    y = 10.25
    back = belt((5, y, 0), (2.75, y-1, 1), (3.9, 4.25, 1.5), (6.2, 5, -.5), (8.5, 4.25, 1.5), (10.5, y, 0), closed=False)
    add('camel', 'square', ('F', 0, 0, back), bend([(5, y), (13, y), (13, 3.25)], [0, 2.5, 0]), *plates(0, round_((13.25, 3.25, 1.5), (14.25, 4, 1))),
        *[pen((x, y), (x, 14.25)) for x in (3.25, 8.75)])


def draw_birds(add):
    # The body is that of `bird` and hangs past its perch. The beak comes out under the brow and turns down over the breast: two lines that
    # lie so close that they are one mass.
    beak = bend([(9.75, 2.5), (12.5, 2.75), (12.5, 8), (10.75, 6)], [0, 2, .25, 0]), pen((11.3, 3.2), (11.55, 4.55), (11.6, 6.45))
    add('parrot', 'square', filled(round_((7.75, 4.75, 3.75), (7.25, 7.75, 3), (3.75, 14, 1))), *plates(0, disc(8, 4.75, .75)), *beak, pen((6.4, 11.75), (14.25, 11.75)))

    # The belly runs on into the neck, an S of two circles. One long leg, or it is a duck.
    y = 8.75
    neck = chain(line((1.75, y), (9, y)), circle_arc(9, y-2, 2, 90, -90), circle_arc(9, y-5.5, 1.5, 90, 270))
    back = belt((1.75, y, 0), (4.5, y-1, 2.25), (8.5, y, 0), closed=False)
    add('flamingo', 'square', ('F', 0, 0, back), *crook(neck, 11.75, 2), bend([(5.25, y), (5.25, 14.25), (7.75, 14.25)], [0, .5, 0]))

    # The body closes where the neck leaves the breast, and the neck goes on from there in the same line.
    breast, nape = (13.5, 9.25), (8.25, 6.5)
    at = lambda t: (breast[0]+(nape[0]-breast[0])*t, breast[1]+(nape[1]-breast[1])*t)
    body = fillet_chain([at(.5), (6.5, 9.5), (1.75, 7), (2.25, 14), (13.5, 14), breast, at(.55)], [0, 2, .75, 4, 3, 2, 0])
    neck = fillet_chain([at(.5), nape, (8.25, 1.75), (10.5, 1.75)], [0, 1.75, 1.75, 0])
    add('swan', 'square', ('F', 0, 0, body), *crook(neck, 11.25), pivots=[(8, 13)])


def draw(add):
    draw_heads(add)
    draw_bodies(add)
    draw_birds(add)
