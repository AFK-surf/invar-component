"""Signs, editing, devices and buildings: the flat half of the fourth round.

Everything is cut from circles and lines. A sign that is only a line has one
drawing for both fills; a thing with a face fills it and cuts its marks out.
"""
from icon_cut import (PEN, apart, arc, bar, box, common, cut, disc, ease, grow, join, pen, plates, poly, rails, round_,
                      shell, turn)
from icon_geom import arrowhead, belt, circle_arc, polar
from icon_parts import bend, curve, half, lean, leaned, marked, numeral, steady, wall, yielding


def plain(add, name, family, shape, **more):
    """One plate and nothing on it."""
    add(name, family, *shell(0, shape), solid=plates(0, shape), **more)


def signs(add):
    plain(add, 'pentagon', 'square', poly([polar(8, 8.75, 7.75, a) for a in range(-90, 270, 72)], 1.25))
    plain(add, 'trapezoid', 'tray', poly([(4.25, 2.5), (11.75, 2.5), (15.5, 13.5), (.5, 13.5)], [1, 1, 1.25, 1.25]))
    # In the solid the slit runs beside the ridge, so that the tip stays whole on the front face.
    tomb = poly([(7.25, 2), (15.75, 11.5), (8.5, 14), (.25, 12.5)], 1)
    add('pyramid', 'square', *shell(0, tomb), *plates(0, bar((7.5, 4.25), (8.375, 12.75))),
        solid=plates(0, poly([(8, .875), (8.5, 14), (.25, 12.5)], [.75, .5, 1]), poly([(9.125, 4), (15.75, 11.5), (9.5, 13.75)], [.5, 1, .5])))
    add('equal', 'strip', pen((1.75, 5.25), (14.25, 5.25)), pen((1.75, 10.75), (14.25, 10.75)))
    # One line of three circles: the bowl turns over into each foot, with no neck between them. The foot turns wide enough to leave white
    # in its bend at the bold pen.
    dx = (7**2-5.5**2)**.5
    add('omega', 'square', curve(0, belt((1.75, 14.25, 0), (8-dx, 12.5, -1.75), (8, 7, 5.25), (8+dx, 12.5, -1.75), (14.25, 14.25, 0), closed=False)))
    add('radical', 'square', bend([(1.75, 8.75), (3.75, 8.75), (6.25, 13.75), (9, 2.5), (14.25, 2.5)], [0, .75, .5, .75, 0]))
    add('parentheses', 'square', ('U', 0, 0, circle_arc(12.25, 8, 9.5, 221, 139)), ('U', 1, 0, circle_arc(3.75, 8, 9.5, -41, 41)))
    add('angle', 'square', bend([(11.25, 2.25), (1.5, 13.25), (14.25, 13.25)], [0, .25, 0]), ('U', 1, 0, circle_arc(1.5, 13.25, 8, -47, 0)))
    one, two = box(1, 1, 10.5, 10.5, 2), box(5.5, 5.5, 15, 15, 2)
    plain(add, 'union', 'square', ease(join(one, two), .75))
    add('intersect', 'square', *rails(0, yielding(one)), *rails(0, yielding(two)), *steady(1, ease(common(grow(one, -PEN/2), grow(two, -PEN/2)), .5)), pivots=[(8, 8), (8, 8)])
    add('drafting-compass', 'upright', pen((8, 1.75), (8, 3)), *plates(0, disc(8, 4.5, 1.75)), pen((7.25, 5.5), (3.25, 14.25)), pen((8.75, 5.5), (12.75, 14.25)), ('U', 0, 0, circle_arc(8, 4.5, 6.75, 45, 135)))
    loop = bend([(14.25, 1.75), (2.5, 1.75), (2.5, 8.75), (8.5, 8.75)], [0, 3.5, 3.5, 0])
    stems = [pen((x, 1.75), (x, 14.25)) for x in (8.5, 12.25)]
    # Rails and no axes, as the loop is one: under a thin pen an axis went up past the bar and came out as a knob.
    add('pilcrow', 'square', loop, *[bend(run, 0) for *_, run in stems], solid=(*plates(0, poly([(1.75, 1), (15, 1), (15, 2.5), (8.5, 2.5), (8.5, 9.5), (1.75, 9.5)], [4.25, .75, .75, .25, .25, 4.25])), *[bend(run, 0) for *_, run in stems]),
        body=plates(0, poly([(8.5, 1.75), (8.5, 8.75), (2.5, 8.75), (2.5, 1.75)], [0, 0, 3.5, 3.5])))
    for name, y, foot in (('superscript', 6.5, 7.75), ('subscript', 1.75, 14.25)):
        add(name, 'square', pen((1.75, y), (8.25, y+7.75)), pen((8.25, y), (1.75, y+7.75)), *numeral(2, 11, foot, 3, 6), pivots=[(5, y+4), (12.75, foot-3)])
    # `S` keeps its middle line at every pen, or one arm of each head is longer than the other.
    stems = [[(6, 10), (6, 2.65)], arrowhead((6, 1.75), -90, 2.5), [(6, 10), (13.35, 10)], arrowhead((14.25, 10), 0, 2.5), [(6, 10), (1.75, 14.25)]]
    add('axis', 'square', *[('S', 0, 0, run) for run in stems])
    # A grip is a square on the very corner of the frame, a knot in the line.
    grips = [box(x, y, x+3.5, y+3.5, 1) for x in (1, 11.5) for y in (1, 11.5)]
    add('bounding-box', 'square', *[('S', 0, 0, [p, q]) for p, q in (((3, 2.75), (13, 2.75)), ((3, 13.25), (13, 13.25)), ((2.75, 3), (2.75, 13)), ((13.25, 3), (13.25, 13)))], *plates(1, *grips), pivots=[(8, 8), (8, 8)])
    plain(add, 'funnel', 'square', poly([(.25, 1.75), (15.75, 1.75), (10.25, 8.5), (10.25, 14.25), (5.75, 14.25), (5.75, 8.5)], [1.25, 1.25, 1.5, 1.25, 1.25, 1.5]))
    # Bends of no corner: a `pen` this far out moves with its thickness, the two in the middle do not, and the row was uneven.
    add('tally', 'square', *[bend([(x, 2.5), (x, 13.5)], 0) for x in (2.75, 6.25, 9.75, 13.25)], bend([(1.5, 12), (14.5, 4)], 0, 1), pivots=[(8, 8), (8, 8)])
    # The hole keeps its size at every pen, or a thin one takes its corners off. Its head is wider than its foot, which else is an i.
    plate, hole = disc(8, 8, 7), ease(join(disc(8, 6.25, 2), poly([(7.25, 6.25), (8.75, 6.25), (9.625, 11.75), (6.375, 11.75)], 0)), .5)
    add('keyhole', 'disc', *shell(0, plate), *steady(1, hole), solid=plates(0, cut(plate, hole)))
    grip = ease(join(round_((8, 3.5, 2.5), (8, 7.25, 1.75)), box(2, 7.25, 14, 12, [1.5, 1.5, .75, .75])), .75)
    add('stamp', 'square', *shell(1, grip), pen((2.75, 14.25), (13.25, 14.25)), solid=(*plates(1, grip), pen((2.75, 14.25), (13.25, 14.25))))
    # A bulb, a bar of the pen across, and a plain tube that narrows to a round end. They meet under the bar: the bulb of the outline
    # goes on to the middle of that under a thin pen too. In the solid a slit parts the glass from the bar.
    bulb, rim = box(6, -1, 10, 5.5, [2, 2, .25, .25]), leaned(1, (4.5, 5), (11.5, 5), kind='S')
    tube, glass = [round_((6+r-.25, y+r, r), (10.25-r, y+r, r), (8, 12, 2.25), (8, 16, 1), (8, 12, 2.25)) for y, r in ((5, .25), (6.75, .5))]
    add('pipette', 'diagonal', *plates(1, lean(bulb)), rim, *shell(0, lean(tube)), pivots=[(4, 12), (10, 6)], solid=(*plates(1, lean(bulb)), rim, *plates(0, lean(glass))))


def devices(add):
    add('podcast', 'disc', *[('U', i, 0, circle_arc(8, 7.75, r, 180-a, 360+a)) for i, r, a in ((2, 6, 43), (1, 3.25, 20))], *steady(0, disc(8, 7.75, 1.25), round_((8, 11.75, 1.25), (8, 14.25, .75))), pivots=[(8, 8), (8, 7.75), (8, 7.75)])
    add('antenna', 'square', *plates(0, disc(8, 6.5, 1.5)), pen((8, 6.5), (8, 14.25)), *[('U', i, 0, circle_arc(8, 6.5, r, a-45, a+45)) for i, r in ((1, 3.5), (2, 6.25)) for a in (0, 180)], pivots=[(8, 14), (8, 6.5), (8, 6.5)])
    axle, eye = (7.5, 6.75), disc(11.75, 2.5, 1.5)
    dish, feed = ease(turn(half(*axle, 5.5), 225, axle), 1), pen(polar(*axle, .75, 135), (11.75, 2.5), part=1)
    foot = pen((7.5, 11.75), (7.5, 14.25)), pen((4, 14.25), (11, 14.25))
    add('satellite-dish', 'square', *foot, wall(1, dish), feed, *plates(1, eye), pivots=[(7.5, 14), (7.5, 11.75)], solid=(*plates(1, dish), feed, *plates(1, eye), *foot))
    card = poly([(3, 1), (9.25, 1), (13, 4.75), (13, 15), (3, 15)], [2, .75, .75, 2, 2])
    marked(add, 'sim-card', 'upright', card, box(6, 7, 10, 11, 1))
    # The arm hangs straight down from the middle of the camera and stops inside its plate, or it looks out behind it.
    eye, lens = (turn(s, 15, (6.75, 5)) for s in (box(1.25, 1.75, 12.5, 8.25, 1.5), disc(4.5, 5, .75)))
    arm = [bend([(7.5, 7.75), (7.5, 12), (14, 12)], [0, 1.5, 0]), pen((14.25, 9.5), (14.25, 14.25))]
    add('cctv', 'square', *shell(1, eye), *plates(1, lens), *arm, pivots=[(14, 12), (7.5, 7.75)], solid=(*plates(1, cut(eye, lens)), *arm))
    # Two waves and no dot in the corner: with one the three stood a unit apart and closed at 12 px. They are as far apart as from the frame.
    add('cast', 'square', bend([(1.75, 4.75), (1.75, 2.75), (14.25, 2.75), (14.25, 13.75), (10.75, 13.75)], [0, 2, 2, 2, 0]),
        *[('U', i, 0, circle_arc(1.75, 13.75, r, 270, 360)) for i, r in ((1, 3), (2, 6))], pivots=[(8, 8), (1.75, 13.75), (1.75, 13.75)])
    add('airplay', 'square', bend([(3.5, 11.75), (1.75, 11.75), (1.75, 2.5), (14.25, 2.5), (14.25, 11.75), (12.5, 11.75)], [0, 1.5, 2, 2, 1.5, 0]), *plates(1, poly([(8, 8.75), (12.5, 14.75), (3.5, 14.75)], [1, .75, .75])), pivots=[(8, 8), (8, 12)])
    face, eyelet = disc(8, 8, 7), disc(8, 8, 1.25)
    # Half way between hole and rim, which is further out in the solid.
    near = [arc(8, 8, 3.25, a, a+80) for a in (5, 185)]
    add('disc', 'disc', *shell(0, face), *plates(1, eyelet, *near), solid=(*plates(0, cut(face, eyelet)), *[('Q', 1, 0, circle_arc(8, 8, 4, a, a+70)) for a in (10, 190)]))
    add('waveform', 'square', *[pen((x, 8-h), (x, 8+h), part=i) for i, (x, h) in enumerate(((1.75, 1.25), (4.875, 4), (8, 6.25), (11.125, 3), (14.25, 1.25)))])
    # As far from the walls at the sides as from the lower one. Lines and no plates, so that the solid has them as wide as the outline.
    # The one is twice as long as the other, or under a bold pen they are two equal blots.
    add('subtitles', 'square', *shell(0, box(1, 2, 15, 14, 2.5)), ('G', 1, 0, [(4.75, 9.75), (5.5, 9.75)]), ('G', 2, 0, [(8.25, 9.75), (11.25, 9.75)]))
    add('voicemail', 'strip', *[('U', 0, 0, circle_arc(x, 8, 2.5, 90, 450)) for x in (4.25, 11.75)], pen((4.25, 10.5), (11.75, 10.5)))
    # The record is whole and the arm comes down beside it from its pivot and turns in at the end. Pointed at the hole through a gap in the ring it
    # was a dart in a target. In a case there was no room for the two: they were a round letter and a bent one.
    hub = 6.5, 8.5
    record, tone = disc(*hub, 5.5), (bend([(13.75, 3), (13.75, 11.75), (12.25, 13.25)], [0, 1.5, 0]), *plates(0, disc(13.75, 2.25, 1.25)))
    add('turntable', 'square', *shell(1, record), *plates(1, disc(*hub, 1.25)), *tone, pivots=[(8, 8), hub],
        solid=(*plates(1, cut(record, disc(*hub, 1.25))), *tone))
    # The bracket is the left wall, carried on as low as the plug. Any longer, or standing out over the board as well, it was the pole of a flag. The
    # fan is a disc, for a ring as small has a pinhole. The plug has two teeth, the short one next to the bracket, and they and the slit between them
    # stand on whole pixels at 16 px, or they are crumbs.
    contacts, fan = [box(x, 11, x+w, 14, [.25, .25, .5, .5]) for x, w in ((5, 2), (8, 5))], disc(8, 7, 2)
    add('graphics-card', 'square', bend([(1.75, 13.25), (1.75, 2.75), (14.25, 2.75), (14.25, 11.25), (1.75, 11.25)], [0, .5, .75, .75, 0]),
        *steady(0, *contacts), *steady(1, fan), pivots=[(8, 8), (8, 7)],
        solid=(*plates(0, cut(ease(join(poly([(1, 2), (15, 2), (15, 12), (2.5, 12), (2.5, 14), (1, 14)], [1.25, 1.5, 1.5, .25, .75, .75]),
                                        *contacts)), fan)), *plates(1)))
    # The poles stand on the case. Lying over it, they were two dashes in the air.
    case, poles = box(1, 4.25, 15, 14.75, 1.75), lambda foot, r: [box(x, 2.25, x+3, foot, [.75, .75, r, r]) for x in (3.25, 9.75)]
    # The plus is half as wide again as the minus: at 12 px its arms have to be longer than they are thick. Lines and no plates, so that the solid
    # has them as wide as the outline.
    signs_ = [('G', 1, 0, run) for run in ([(4.25, 9.5), (5.75, 9.5)], [(8.5, 9.5), (11.75, 9.5)], [(10.125, 7.875), (10.125, 11.125)])]
    add('car-battery', 'square', *shell(0, case), *signs_, *steady(0, *poles(5, .25)), pivots=[(8, 14), (8, 9)],
        solid=(*plates(0, ease(join(case, *poles(6, 0)), .25)), *signs_))


def places(add):
    block, door = box(2, 1, 14, 15, [1.75, 1.75, .75, .75]), box(6.5, 11.25, 9.5, 17, [.75, .75, 0, 0])
    panes = [box(x, y, x+2, y+2, .5) for x in (5.25, 8.75) for y in (4, 7.5)]
    add('apartment', 'upright', *shell(0, block), *steady(1, *panes), *steady(0, ease(common(door, box(0, 0, 16, 14.75, 0)), .25)), pivots=[(8, 15), (8, 6)], solid=(*plates(0, ease(cut(block, *panes, door), .25)), *plates(1)))
    steps = [(1.75, 13.75), (5, 13.75), (5, 9.75), (9, 9.75), (9, 5.75), (13, 5.75), (13, 1.75)]
    add('stairs', 'square', bend(steps, [0, .5, .5, .5, .5, .5, 0]), solid=plates(0, poly([(1, 10.75), (5.5, 10.75), (5.5, 6.25), (10, 6.25), (10, 1.75), (15, 1.75), (15, 14.5), (1, 14.5)], [.75, .5, .75, .5, .75, .75, .75, .75])),
        body=plates(0, poly([*steps[:-1], (13, 13.75)], 0)))
    panel = poly([(3.25, 2), (12.75, 2), (15.25, 10.75), (.75, 10.75)], 1)
    stand = [pen((8, 10.5), (8, 14.25)), pen((5, 14.25), (11, 14.25))]
    add('solar-panel', 'square', *shell(0, panel), *plates(0, ease(join(bar((8, 2.75), (8, 10)), bar((2.25, 6.25), (13.75, 6.25))))), *stand, solid=(*plates(0, *apart(ease(cut(panel, bar((8, 0), (8, 9.25)), bar((0, 6.25), (16, 6.25)))))), *stand))


def draw(add):
    signs(add)
    devices(add)
    places(add)
