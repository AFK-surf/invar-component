"""Signs, editing, devices and buildings: the flat half of the fourth round.

Everything is cut from circles and lines. A sign that is only a line has one
drawing for both fills; a thing with a face fills it and cuts its marks out.
"""
from icon_cut import (AIR, PEN, apart, arc, bar, box, common, cut, disc, ease, grow, join, pen, plates, poly, rails, ribbon, ring, round_,
                      shell, turn)
from icon_geom import arrowhead, circle_arc, fillet_chain, polar
from icon_parts import bend, half, lean, marked, numeral, steady, yielding


def plain(add, name, family, shape, **more):
    """One plate and nothing on it."""
    add(name, family, *shell(0, shape), solid=plates(0, shape), **more)


def signs(add):
    plain(add, 'pentagon', 'square', poly([polar(8, 8.75, 7.75, a) for a in range(-90, 270, 72)], 1.25))
    plain(add, 'trapezoid', 'tray', poly([(4.25, 2.5), (11.75, 2.5), (15.5, 13.5), (.5, 13.5)], [1, 1, 1.25, 1.25]))
    corners = [(7.25, 1.75), (15.5, 10), (9, 14.5), (.5, 11)]
    tomb = poly(corners, .75)
    add('pyramid', 'square', *shell(0, tomb), *plates(0, bar((7.5, 3.5), (8.75, 13))), solid=plates(0, *apart(ease(cut(poly(corners, 0), bar((7, 0), (9.25, 16.5)))))))
    add('equal', 'strip', pen((1.75, 5.25), (14.25, 5.25)), pen((1.75, 10.75), (14.25, 10.75)))
    add('omega', 'square', ('U', 0, 0, circle_arc(8, 7.5, 5.75, 118, 422)), pen((5.3, 12.58), (5.3, 14.25), (1.75, 14.25)), pen((10.7, 12.58), (10.7, 14.25), (14.25, 14.25)))
    add('radical', 'square', bend([(1.75, 8.75), (3.75, 8.75), (6.25, 13.75), (9, 2.5), (14.25, 2.5)], [0, .75, .5, .75, 0]))
    add('parentheses', 'square', ('U', 0, 0, circle_arc(10.75, 8, 8, 231, 129)), ('U', 1, 0, circle_arc(5.25, 8, 8, -51, 51)))
    add('angle', 'square', bend([(11.25, 2.25), (1.5, 13.25), (14.25, 13.25)], [0, .75, 0]), ('U', 1, 0, circle_arc(1.5, 13.25, 7.25, -48.45, 0)))
    one, two = box(1, 1, 10.5, 10.5, 2), box(5.5, 5.5, 15, 15, 2)
    plain(add, 'union', 'square', ease(join(one, two), .75))
    add('intersect', 'square', *rails(0, yielding(one)), *rails(0, yielding(two)), *plates(1, ease(common(grow(one, -PEN/2), grow(two, -PEN/2)), .5)), pivots=[(8, 8), (8, 8)])
    add('drafting-compass', 'upright', pen((8, 1.75), (8, 3)), *plates(0, disc(8, 4.5, 1.75)), pen((7.25, 5.5), (3.25, 14.25)), pen((8.75, 5.5), (12.75, 14.25)), ('U', 0, 0, circle_arc(8, 4.5, 6.75, 45, 135)))
    bowl_, loop = box(1.75, 1, 8.5, 9.5, [4.25, .25, .25, 4.25]), bend([(14.25, 1.75), (2.5, 1.75), (2.5, 8.75), (8.5, 8.75)], [0, 3.5, 3.5, 0])
    stems = [pen((x, 1.75), (x, 14.25)) for x in (8.5, 12.25)]
    add('pilcrow', 'square', loop, *stems, solid=(*plates(0, bowl_), *stems, pen((8.5, 1.75), (14.25, 1.75))))
    for name, y, foot in (('superscript', 6.5, 7.75), ('subscript', 1.75, 14.25)):
        add(name, 'square', pen((1.75, y), (8.25, y+7.75)), pen((8.25, y), (1.75, y+7.75)), *numeral(2, 11.25, foot, 3, 6), pivots=[(5, y+4), (12.75, foot-3)])
    add('axis', 'square', pen((6, 10), (6, 2.65)), ('L', 0, 0, arrowhead((6, 1.75), -90, 2.5)), pen((6, 10), (13.35, 10)), ('L', 0, 0, arrowhead((14.25, 10), 0, 2.5)), pen((6, 10), (1.75, 14.25)))
    # A grip is two pens wide and round, a knot in the line: larger squares made the frame the darkest of a row of tools.
    grips = [box(x, y, x+3, y+3, 1) for x in (1, 12) for y in (1, 12)]
    add('bounding-box', 'square', *[pen(p, q) for p, q in (((3, 2.75), (13, 2.75)), ((3, 13.25), (13, 13.25)), ((2.75, 3), (2.75, 13)), ((13.25, 3), (13.25, 13)))], *plates(1, *grips), pivots=[(8, 8), (8, 8)])
    plain(add, 'funnel', 'square', poly([(.25, 1.5), (15.75, 1.5), (10.25, 8.25), (10.25, 12.5), (5.75, 15.25), (5.75, 8.25)], [1, 1, .75, .75, .75, .75]))
    add('tally', 'square', *[pen((x, 2.25), (x, 13.75)) for x in (3, 6.25, 9.5, 12.75)], pen((1.75, 11.25), (14, 4.75), part=1), pivots=[(8, 8), (8, 8)])
    marked(add, 'keyhole', 'disc', disc(8, 8, 7), ease(join(disc(8, 6.5, 1.75), poly([(7.25, 6.5), (8.75, 6.5), (9.75, 11.5), (6.25, 11.5)], 0))))
    grip = ease(join(round_((8, 3.75, 2.75), (8, 7.75, 2)), box(2, 7.75, 14, 12, [1.5, 1.5, .5, .5])), .75)
    add('stamp', 'square', *shell(1, grip), pen((2.75, 14.25), (13.25, 14.25)), solid=(*plates(1, grip), pen((2.75, 14.25), (13.25, 14.25))))
    bulb = ease(join(box(5.75, -1, 10.25, 5, [2.25, 2.25, 0, 0]), bar((4, 5), (12, 5), PEN)))
    tube = poly([(5.75, 4.75), (10.25, 4.75), (10.25, 13), (8, 17.25), (5.75, 13)], [.25, .25, 1, .75, 1])
    add('pipette', 'diagonal', *plates(1, lean(bulb)), *shell(0, lean(tube)), pivots=[(4, 12), (10, 6)], solid=(*plates(1, lean(bulb)), *plates(0, lean(poly([(5.75, 6.75), (10.25, 6.75), (10.25, 13), (8, 17.25), (5.75, 13)], [.25, .25, 1, .75, 1])))))


def devices(add):
    add('podcast', 'disc', *[('U', i, 0, circle_arc(8, 7.75, r, 180-a, 360+a)) for i, r, a in ((2, 6, 43), (1, 3.25, 20))], *steady(0, disc(8, 7.75, 1.25), round_((8, 11.75, 1.25), (8, 14.25, .75))), pivots=[(8, 8), (8, 7.75), (8, 7.75)])
    add('antenna', 'square', *plates(0, disc(8, 6.5, 1.5)), pen((8, 6.5), (8, 14.25)), *[('U', i, 0, circle_arc(8, 6.5, r, a-45, a+45)) for i, r in ((1, 3.5), (2, 6.25)) for a in (0, 180)], pivots=[(8, 14), (8, 6.5), (8, 6.5)])
    axle, eye = (7.5, 6.75), disc(11.5, 2.75, 1.75)
    dish, feed = ease(turn(half(*axle, 5.5), 225, axle), .5), pen(axle, (11.5, 2.75), part=1)
    foot = pen((7.5, 11.75), (7.5, 14.25)), pen((4, 14.25), (11, 14.25))
    add('satellite-dish', 'square', *foot, *shell(1, dish), feed, *plates(1, eye), pivots=[(7.5, 14), (7.5, 11.75)], solid=(*plates(1, dish), feed, *plates(1, eye), *foot))
    card = poly([(3, 1), (9.25, 1), (13, 4.75), (13, 15), (3, 15)], [2, .75, .75, 2, 2])
    marked(add, 'sim-card', 'upright', card, *apart(ease(cut(box(5.5, 7.5, 10.5, 12.5, .75), bar((8, 0), (8, 16))), .25)))
    eye, lens = (turn(s, 15, (7, 5.5)) for s in (box(1, 2.25, 12.25, 8.25, 1.25), disc(4, 5.25, .75)))
    arm = [bend([(7.75, 7.5), (9, 12), (14.25, 12)], [0, 1, 0]), pen((14.25, 9.75), (14.25, 14.25))]
    add('cctv', 'square', *shell(1, eye), *plates(1, lens), *arm, pivots=[(14, 12), (7.75, 7.5)], solid=(*plates(1, cut(eye, lens)), *arm))
    add('cast', 'square', bend([(1.75, 5), (1.75, 2.75), (14.25, 2.75), (14.25, 13.75), (10.5, 13.75)], [0, 2, 2, 2, 0]), *plates(0, disc(2, 13.5, 1)),
        *[('U', i, 0, circle_arc(1.75, 13.75, r, 270, 360)) for i, r in ((1, 3.25), (2, 6))], pivots=[(8, 8), (1.75, 13.75), (1.75, 13.75)])
    add('airplay', 'square', bend([(3.5, 11.75), (1.75, 11.75), (1.75, 2.5), (14.25, 2.5), (14.25, 11.75), (12.5, 11.75)], [0, 1.5, 2, 2, 1.5, 0]), *plates(1, poly([(8, 8.75), (12.5, 14.75), (3.5, 14.75)], [1, .75, .75])), pivots=[(8, 8), (8, 12)])
    face, eyelet = disc(8, 8, 7), disc(8, 8, 1.25)
    # Half way between hole and rim, which is further out in the solid.
    near = [arc(8, 8, 3.25, a, a+80) for a in (5, 185)]
    add('disc', 'disc', *shell(0, face), *plates(1, eyelet, *near), solid=(*plates(0, cut(face, eyelet)), *[('Q', 1, 0, circle_arc(8, 8, 4, a, a+70)) for a in (10, 190)]))
    add('waveform', 'square', *[pen((x, 8-h), (x, 8+h), part=i) for i, (x, h) in enumerate(((1.75, 1.25), (4.875, 4), (8, 6.25), (11.125, 3), (14.25, 1.25)))])
    screen, said = box(1, 2, 15, 14, 2.5), [bar((3.75, 10.5), (6.75, 10.5)), bar((8.25, 10.5), (12.25, 10.5))]
    add('subtitles', 'square', *shell(0, screen), *plates(1, said[0]), *plates(2, said[1]), solid=plates(0, cut(screen, *said)))
    add('voicemail', 'strip', *[('U', 0, 0, circle_arc(x, 8, 2.5, 90, 450)) for x in (4.25, 11.75)], pen((4.25, 10.5), (11.75, 10.5)))
    desk = box(1, 1.5, 15, 14.5, 2.5)
    tone, pick = (fillet_chain([(x, 4.75), (x, 9), (x-1.25, 11.25)], [1.5]) for x in (11.75, 12))
    add('turntable', 'square', *shell(0, desk), *plates(1, cut(disc(6.75, 8, 3.25), disc(6.75, 8, 1))), ('Q', 0, 0, tone), pivots=[(8, 8), (6.75, 8)],
        solid=(*plates(0, cut(desk, disc(6.75, 8, 3.5), ribbon(pick, AIR))), *plates(1, ring(6.75, 8, 2.5, AIR+.5))))
    # The bracket is the left wall, carried on: the board begins and ends on it. The fan is a disc and the pins are one plug, or both are crumbs.
    # The plug lies towards the bracket: in the middle it was the neck of a sign or the foot of a camera.
    board, contacts, fan, bracket = box(1.75, 2.5, 15, 12, [.25, 2.25, 2.25, .25]), box(4, 11, 10, 14, .75), disc(8, 7.25, 2), pen((1.75, 1.75), (1.75, 14.25))
    add('graphics-card', 'square', ('A', 0, 9, [(2, 2.5), (15, 2.5), (15, 12), (2, 12)]), bracket, *steady(0, contacts), *steady(1, fan), pivots=[(8, 8), (8, 7.25)],
        solid=(*plates(0, cut(ease(join(board, contacts)), disc(8, 7.25, 2.5))), bracket))
    case = box(1, 4.25, 15, 14, 1.5)
    poles = [pen((x, 2.5), (x+2, 2.5)) for x in (3, 11)]
    signs_ = [bar((3.75, 9.125), (6.5, 9.125)), ease(join(bar((7.75, 9.125), (12.25, 9.125)), bar((10, 6.875), (10, 11.375))))]
    add('car-battery', 'square', *shell(0, case), *plates(1, *signs_), *poles, pivots=[(8, 14), (8, 9)], solid=(*plates(0, cut(case, *signs_)), *plates(1), *poles))


def places(add):
    block = box(3, 1, 13, 15, [1.5, 1.5, .5, .5])
    panes = [box(x, y, x+1.5, y+1.5, .25) for x in (5.5, 9) for y in (4, 7.25)]
    add('apartment', 'upright', *shell(0, block), *plates(1, *panes), pen((8, 11.75), (8, 14.25)), pivots=[(8, 15), (8, 6)], solid=(*plates(0, ease(cut(block, *panes, box(6.75, 11, 9.25, 17, 0)), .25)), *plates(1)))
    steps = [(1.75, 13.75), (5, 13.75), (5, 9.75), (9, 9.75), (9, 5.75), (13, 5.75), (13, 1.75)]
    add('stairs', 'square', bend(steps, [0, .5, .5, .5, .5, .5, 0]), solid=plates(0, poly([(1, 10.75), (5.5, 10.75), (5.5, 6.25), (10, 6.25), (10, 1.75), (15, 1.75), (15, 14.5), (1, 14.5)], [.75, .5, .75, .5, .75, .75, .75, .75])))
    panel = poly([(3.25, 2), (12.75, 2), (15.25, 10.75), (.75, 10.75)], 1)
    stand = [pen((8, 10.5), (8, 14.25)), pen((5, 14.25), (11, 14.25))]
    add('solar-panel', 'square', *shell(0, panel), *plates(0, ease(join(bar((8, 2.75), (8, 10)), bar((2.25, 6.25), (13.75, 6.25))))), *stand, solid=(*plates(0, *apart(ease(cut(panel, bar((8, 0), (8, 9.25)), bar((0, 6.25), (16, 6.25)))))), *stand))


def draw(add):
    signs(add)
    devices(add)
    places(add)
