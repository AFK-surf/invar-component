"""People: the figure with a mark beside it or before it, heads with something on or in them, then the body, how it moves, what
helps it and what it wears."""
from math import degrees, radians, sqrt, tan

from icon_bodies import BESIDE, carved, cross, loupe, minus, person, plus, tick
from icon_cut import (AIR, HALO, PEN, apart, bar, box, common, cut, disc, ease, grow, join, oval, pen, plates, poly, rails, ribbon, ring,
                      round_, shell, solid, trim, turn)
from icon_geom import belt, chain, circle_arc, circle_circle_intersect, fillet_chain, line, polar, spin, valley
from icon_parts import bead, bend, dome, moored, rim, ring_, wave


def crest(x=12, y=11.5, half=3, high=7, R=4.5, tip=.75, part=1):
    """A small shield, built as the large one is: slopes to round shoulders, two equal circles, a round point."""
    top, foot = y-high/2+1, y+high/2-tip
    side = foot-sqrt((R-tip)**2-(R-half)**2)
    body = solid(belt((x-half+1, top+.75, 1), (x, top, 1), (x+half-1, top+.75, 1), (x+half-R, side, R), (x, foot, tip), (x-half+R, side, R)))
    return shell(part, body), (body, box(x, y, 16, 16))


def people(add):
    # The figure of `user-plus`, and each mark where the plus stands.
    figure = person(5.75, 2.25, 1.75, 9.75, base=14, legs=1)
    for name, mark in (('user-check', tick), ('user-minus', minus), ('user-x', cross)):
        add(name, 'upright', *figure, *mark(*BESIDE), pivots=[(8, 8), BESIDE])
    # Two arrows would need the room of the figure. The two chevrons of a menu say the same. Nearer to each other they are a diamond.
    add('user-switch', 'upright', *figure, pen((10.25, 3.5), (12.25, 1.75), (14.25, 3.5), part=1),
        pen((10.25, 6.75), (12.25, 8.5), (14.25, 6.75), part=2), pivots=[(8, 8), (12.25, 2.75), (12.25, 7.5)])
    # The sound leaves the head, so its waves have their middle there.
    add('user-voice', 'square', *person(5.75, 2.25, 1.75, 9.75), *[('U', i, 0, circle_arc(5.75, 5.75, r, -30, 30)) for i, r in ((1, 4.5), (2, 7.5))], pivots=[(5.75, 5.75)] * 3)
    # Nobody yet: the ring of a head, and the shoulders of `user` in three dashes. Four had their gap at the crown and were a body in pieces.
    gap = degrees(2.75/5.25)
    dash = (180-2*gap)/3
    dashes = [circle_arc(8, 14.25, 5.25, a, a+dash) for a in (180, 180+dash+gap, 360-dash)]
    add('user-unassigned', 'upright', ring_(8, 4, 2.75), *[('U', 0, 0, d) for d in dashes])

    # A sign with a body of its own stands before the figure, which gives way. It stands far enough out for the shoulders to come over
    # their crown: stopped before it, they were one stray stroke.
    arch = lambda r, foot: chain(line((6-r, foot), (6-r, 13)), circle_arc(6, 13, r, 180, 360), line((6+r, 13), (6+r, foot)))
    crown, torso = disc(6, 4, 2.5), solid(chain(arch(5, 15), line((11, 15), (1, 15)), closed=True))
    glass = loupe(11.25, 11.25, 2.25), (disc(11.25, 11.25, 3), box(8.25, 11.25, 16, 16))
    for name, (mark, seat) in (('user-search', glass), ('user-shield', crest())):
        shoulder = trim(arch(4.25, 14.25), join(*[grow(tool, HALO) for tool in seat]))
        add(name, 'square', *plates(0, crown), *rails(0, shoulder), *mark, pivots=[(8, 8), (14.25, 14.25)],
            solid=(*plates(0, crown, ease(cut(torso, *map(grow, seat)), .5)), *mark))

    # Two whole people on one ground. The child reaches to two thirds of the other, or they are `users`.
    add('family', 'square', *person(4.5, 2.25, 1.75, 7.25, legs=3.75), *person(12, 1.75, 9.75, 14.25, legs=.75))
    # An upright key, its ring level with the head. Two teeth, one of them its foot: with one it is a sign on a pole. The ring stays open in
    # the solid, or it is a second head.
    add('passkey', 'square', *person(4.5, 2.25, 1.75, 7.25, legs=2.5), *plates(1, ring(11.5, 5, 2.75)),
        bend([(11.5, 7.5), (11.5, 14), (14, 14)], [.25], 1), pen((11.5, 11), (14, 11), part=1), pivots=[(8, 8), (11.5, 5)])
    cover, bust = box(1.5, 1, 13, 15, 2.5), [disc(7.25, 5.75, 1.5), dome(7.25, 11.25, 2.75)]
    tabs = [box(12, y-1.25, 14.5, y+1.25, [.25, .75, .75, .25]) for y in (5.25, 10.75)]
    add('contacts', 'square', *shell(0, cover), *plates(0, *tabs), *plates(1, *bust), pivots=[(8, 8), (7.25, 8)],
        solid=(*plates(0, cut(ease(join(cover, *tabs)), *bust)), *plates(1)))

    # The ball of `smile`, its face a little lower under a high forehead. A curl that stands on the crown is the stem of a fruit.
    # In the solid it begins lower, inside the ball: a cut that comes near the edge leaves a thread of ink. Its lines are cut as wide
    # there as those of the other faces.
    head, grin = disc(8, 8, 7), ribbon(circle_arc(8, 9, 2.5, 35, 145), PEN)
    curl, inner = [chain(line((8, top), (8, 3.5)), circle_arc(6.5, 3.5, 1.5, 0, 110)) for top in (1.75, 2.75)]
    eyes = [(5.25, 8), (10.75, 8)]
    add('baby', 'disc', *shell(0, head), ('Q', 0, 0, curl), *[('K', i, 0, [p, (1, 0)]) for i, p in enumerate(eyes, 1)], *plates(0, grin),
        pivots=[(8, 8), *eyes], solid=(*plates(0, ease(cut(head, *[disc(*p, 1) for p in eyes], grin, ribbon(inner, PEN)))), *plates(1), *plates(2)))

    # A hat over round glasses, and no face. The hat is a line like the glasses: solid over two rings, it was all there was to see.
    crown, brim = bend([(4.5, 5.75), (5.5, 1.75), (10.5, 1.75), (11.5, 5.75)], [0, 1.25, 1.25, 0], 1), pen((1.75, 5.75), (14.25, 5.75), part=1)
    glasses = *[ring_(x, 11.25, 3) for x in (4, 12)], ('U', 0, 0, circle_arc(8, 11.5, 1.75, 215, 325))
    add('incognito', 'square', crown, brim, *glasses, pivots=[(8, 8), (8, 5.75)],
        solid=(*plates(1, poly([(4.75, 1), (11.25, 1), (12.25, 5.75), (3.75, 5.75)], [1.5, 1.5, .25, .25])), brim, *glasses))
    # Both look the same way. A pupil lies so far under the wall that it is held there by the lightest pen too, as it runs along it.
    balls = [turn(oval(x, 8, 6, 11, 2.5), 90, (x, 8)) for x in (4.25, 11.75)]
    add('eyes', 'square', *[r for ball in balls for r in shell(0, ball)], *plates(1, disc(5.5, 9, 1.75), disc(13, 9, 1.75)),
        pivots=[(8, 8), (8, 9)], solid=(*[r for ball in balls for r in shell(0, ball)], *[('K', 1, 0, [(x, 9), (1.5, 0)]) for x in (5, 12.5)]))
    # Forehead, nose and jaw, each one round, and no more steps than that: with a chin and a neck of its own the face was a stair. The curl
    # begins in its middle, as it is drawn, and stands in the middle of the skull. It is one turn: a longer one closes up at 12 px.
    face = belt((4, 14.25, 0), (7.25, 7.25, 5.5), (13.25, 9.25, .75), (12.5, 10.75, -.5), (10.5, 11.75, 1.5), (9.5, 14.25, 0), closed=False)
    add('mind', 'square', ('F', 0, 0, face), ('Q', 1, 0, chain(circle_arc(8.5, 6.75, 1.5, 180, 360), circle_arc(7.25, 6.75, 2.75, 0, 180))),
        pivots=[(8, 8), (7.25, 6.75)])


def body(add):
    # The hose makes one bend and the bulb lies at its end. Standing up beside the dial, it was a stethoscope.
    face, bulb, hand = disc(6, 6, 5), round_((13, 13, 2), (9, 13, .75)), [(6, 6), (7.25, 4.75)]
    tube = bend([(6, 10.5), (6, 13), (9.5, 13)], [0, 1.5, 0])
    add('blood-pressure', 'square', *shell(0, face), tube, *plates(0, bulb), pen(*hand, part=1), bead(*hand[0], 1, 1), pivots=[(8, 8), hand[0]],
        solid=(*plates(0, face), tube, *plates(0, bulb), ('Q', 1, 0, circle_arc(*hand[0], 1.25, 0, 360)), ('G', 1, 0, hand)))
    # The device hangs behind the ear and follows its rim, a unit of air away: a pen thin over the top, thicker at the battery. The inner
    # ear is a line, as in `ear`: a dot there was an eye.
    hub, near = (6.5, 6.75), 5.75
    top, foot = polar(*hub, near+1, -50), polar(*hub, near+1.25, 22)
    back = circle_circle_intersect(top, 8.25, foot, 7.75, 1)[0]
    add('hearing-aid', 'square', ('T', 0, 0, belt((2.5, 7, 0), (*hub, 4), (6.5, 11.75, 2.5), (3.5, 12.5, 0), closed=False)),
        ('U', 0, 0, circle_arc(6.5, 7.5, 1.5, 180, 360)), *plates(1, round_((*top, .75), (*back, 9), (*foot, 1.25), (*hub, -near))))
    # A short mouthpiece, as high as the case is wide, and a can that fills the case: with a long one and a thin can it is a boot. The mist is
    # three dots, since strokes at an open end are what comes out of an exhaust.
    fall, low, high = 10, (6.75, 14.25), 5.25
    lip, slope = polar(*low, high, 270-fall), tan(radians(fall))
    case = [(8.5, 6), (15, 6), (15, low[1]-(15-low[0])*slope), low, lip, (8.5, lip[1]-(8.5-lip[0])*slope)], [1, 1, 3, 1, 1, .75]
    out = lambda way, side: polar(*polar(*low, high/2+side, 270-fall), way, 180-fall)
    mist = [bead(*out(*spot)) for spot in ((2, 0), (4, 1.75), (4, -1.75))]
    can = lambda foot: plates(1, box(9.5, 1, 14, foot, [.75, .75, .25, .25]))
    # The can stands in the rim. In the solid it keeps so far off the case that there is still air when it is pressed.
    add('inhaler', 'square', rim(0, *case), *mist, *can(7), pivots=[(8, 8), (11.75, 6)], solid=(*plates(0, poly(*case)), *mist, *can(4.5)))
    peak, dip = (5.5, 5.25, 2.25), valley((5.5, 5.25), 2.25, (10.5, 5.25), 2.25, 1, -1)
    end = (49-3.5**2)**.5   # both corners touch the wide circle of the lower lip from inside
    mouth = round_((8-end, 8, 1), peak, (*dip, -1), (16-peak[0], *peak[1:]), (8+end, 8, 1), (8, 4.5, 8))
    # The line between them stays off the corners, where three lines would meet in a knot.
    add('lips', 'strip', *shell(0, mouth), pen((4.75, 8.25), (11.25, 8.25)), solid=plates(0, cut(mouth, bar((3.75, 8.25), (12.25, 8.25)))))
    sign = [p for turned in range(0, 360, 90) for p in spin([(5, 1), (11, 1), (11, 5)], turned)], [1.5, 1.5, .25]*4
    add('medical-cross', 'square', rim(0, *sign), solid=plates(0, poly(*sign)))
    # The cap stands out on both sides, or cap and body are a calendar without its pegs. It is two pens high and no more.
    lid = box(1.5, 1, 14.5, 4, 1)
    add('medicine-bottle', 'square', *rails(0, moored(box(2.5, 3, 13.5, 15, [0, 0, 2, 2]), lid)), *plates(0, lid), *carved(plus(8, 8.75)),
        pivots=[(8, 15), (8, 8.75)], solid=(*plates(0, lid, box(2.5, 5, 13.5, 15, [.25, .25, 2, 2])), *carved(plus(8, 10.25))))

    # The glass is drawn round and stays open to the light: solid, it was a clasp on a purse. In the solid it is a window with the chin's
    # wall in front of it. Open at the front the helmet is a ball with a mouth.
    skull = round_((7.75, 7.75, 6.75), (13.25, 12.25, 1.75), (4.25, 12.5, 1.5))
    pane = ease(common(grow(skull, -PEN), box(7.75, 5, 20, 9.5, [2.25, 0, 0, 2.25])), .5)
    add('helmet', 'square', *shell(0, skull), bend([(13.75, 5.25), (8, 5.25), (8, 9.25), (14.5, 9.25)], [0, 2, 2, 0]),
        solid=plates(0, cut(skull, pane)))
    # A collar that stands open over one seam. The step at the hem is where the sleeves end: seams for them as well were a grating. The
    # solid has the room for them.
    coat = [(5, 1), (11, 1), (15, 3.5), (15, 13), (12, 13), (12, 15), (4, 15), (4, 13), (1, 13), (1, 3.5)], [.75, .75, 2.5, 1, .25, 1, 1, .25, 1, 2.5]
    collar, front = fillet_chain([(5.5, 1.75), (8, 6), (10.5, 1.75)], [.5]), pen((8, 6), (8, 14))
    open_, seams = poly([(4.9, 0), (11.1, 0), (8, 5.25)], [0, 0, .5]), [bar((x, y), (x, 20), AIR) for x, y in ((8, 4), (3.75, 8.5), (12.25, 8.5))]
    add('jacket', 'square', rim(0, *coat), ('U', 0, 0, collar), front, solid=plates(0, *apart(ease(cut(poly(*coat), open_, *seams), .5))))


def draw(add):
    people(add)
    body(add)
