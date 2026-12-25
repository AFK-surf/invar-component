"""People: the figure with a mark beside it or before it, heads with something on or in them, then the body, how it moves, what
helps it and what it wears."""
from math import degrees, radians, sqrt, tan

from icon_bodies import BESIDE, carved, crest, cross, loupe, minus, person, plus, tick
from icon_cut import (
    AIR, PEN, apart, area, bar, box, common, cut, disc, ease, grow, mirror, pen, plates, poly, rails, ribbon, round_, shell, solid, trim)
from icon_geom import belt, chain, circle_arc, circle_circle_intersect, fillet_chain, line, polar, spin, valley
from icon_parts import bead, bend, curve, dome, moored, rim, ring_
from icon_shards.shard_ze_people_hands import before


# Shared side profile for `mind` and `head`. Forehead, nose and jaw, each one round, and no more steps than that: with a chin and a neck
# of its own the face was a stair. The side of the `F` lies past the box: none of its points is moved as the pen changes, or the forehead
# gets a dent.
PROFILE = belt((4, 14.25, 0), (7.25, 7.25, 5.5), (13, 9.25, 1), (12.5, 11.25, -.5), (10.5, 11.75, 1.5), (9.5, 14.25, 0), closed=False)


def people(add):
    # The figure of `user-plus`, and each mark where the plus stands.
    figure = person(5.75, 2.25, 1.75, 9.75, base=13.75, legs=1)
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

    # A sign with a body of its own stands before the figure of `user-lock`, which gives way. The glass stands so far in that its handle is
    # seen: with a short one it was the letter Q. In the solid the body ends upright beside both: round the sign, its foot ran out in a toe.
    glass, hold, shield = (10.75, 11), (14.25, 14.5), crest(11.75, 7.5, 15)
    before(add, 'user-search', loupe(*glass, 2.5, hold), disc(*glass, 3.25), hold, box(7.5, 7, 20, 20, .75))
    before(add, 'user-shield', shell(1, shield), box(8.5, 7, 20, 20, .75), (11.75, 11))

    arch = lambda x, y, r, foot: chain(line((x-r, foot), (x-r, y)), circle_arc(x, y, r, 180, 360), line((x+r, y), (x+r, foot)))
    torso = lambda x, y, r, foot: solid(chain(arch(x, y, r, foot), line((x+r, foot), (x-r, foot)), closed=True))
    # The child stands before the other, whose shoulder gives way: two whole people side by side were as narrow as pegs.
    adult, child = ('K', 0, 0, [(5.75, 4), (2.5, 0)]), person(12, 1.75, 9.75, 14.25, base=14.25, legs=.5)
    kid = torso(12, 13.75, 3, 18)
    behind = lambda r, foot: max(apart(ease(cut(torso(5.75, 12.75, r, foot), grow(kid)), .75)), key=lambda s: area(s[0]))
    add('family', 'square', adult, *rails(0, trim(arch(5.75, 12.75, 4, 14.25), grow(kid, 1.5+PEN/2))[:1]), *child,
        solid=(adult, *plates(0, behind(4.75, 15)), *child), body=plates(0, behind(4, 14.25), torso(12, 13.75, 2.25, 14.25)))
    # An upright key on the ground of the person, shorter than they are. The ring stays open in the solid, or it is a second head.
    # The head is as high as that of `user-check`.
    add('passkey', 'square', *person(5.25, 2.25, 1.75, 8.75, base=13.25, legs=1), curve(1, circle_arc(11.75, 6, 2.25, 90, 450)),
        pen((11.75, 8.25), (11.75, 13.25), part=1), pen((11.75, 11), (14.25, 11), part=1), pivots=[(8, 8), (11.75, 6)])
    cover, bust = box(1.5, 1, 13, 15, 2.5), [disc(7.25, 5.75, 1.5), dome(7.25, 11.25, 2.75, .75)]
    tabs = [pen((12.25, y), (13.75, y)) for y in (5.25, 10.75)]
    add('contacts', 'square', *shell(0, cover), *tabs, *plates(1, *bust), pivots=[(8, 8), (7.25, 8)],
        solid=(*plates(0, cut(cover, *bust)), *tabs, *plates(1)))

    # The ball of `smile`, its face a little lower under a high forehead. A curl that stands on the crown is the stem of a fruit.
    # So it is one round, and in the solid it runs out through the edge: a cut that comes near it leaves a thread of ink. Its lines are cut
    # as wide there as those of the other faces.
    head, grin = disc(8, 8, 7), ribbon(circle_arc(8, 8.25, 3, 48, 132), PEN)
    curl = circle_arc(5, 2, 3.5, 0, 62)
    inner = chain(line((8.5, -2), (8.5, 2)), curl)
    eyes = [(5.25, 8), (10.75, 8)]
    add('baby', 'disc', *shell(0, head), ('Q', 0, 0, curl), *[('K', i, 0, [p, (1, 0)]) for i, p in enumerate(eyes, 1)], *plates(0, grin),
        pivots=[(8, 8), *eyes], solid=(*plates(0, cut(ease(cut(head, ribbon(inner, PEN)), .5), *[disc(*p, 1) for p in eyes], grin)), *plates(1), *plates(2)))

    # A hat over round glasses, and no face. The hat is a line like the glasses: solid over two rings, it was all there was to see.
    crown, brim = bend([(4.5, 5.75), (5.5, 1.75), (10.5, 1.75), (11.5, 5.75)], [0, 1.25, 1.25, 0], 1), pen((1.75, 5.75), (14.25, 5.75), part=1)
    glasses = *[ring_(x, 11.25, 3) for x in (4, 12)], ('U', 0, 0, circle_arc(8, 13.75, 4.25, 244, 296))
    add('incognito', 'square', crown, brim, *glasses, pivots=[(8, 8), (8, 5.75)],
        solid=(*plates(1, poly([(4.75, 1), (11.25, 1), (12.25, 5.75), (3.75, 5.75)], [1.5, 1.5, .25, .25])), brim, *glasses))
    # Both look the same way. They share one wall: with a wall each and air between them there is no room for a pupil that stands free.
    ball = lambda x: ('U', 0, 0, chain(circle_arc(x, 5.75, 3.25, 180, 360), line((x+3.25, 5.75), (x+3.25, 10.25)), circle_arc(x, 10.25, 3.25, 0, 180),
                                       line((x-3.25, 10.25), (x-3.25, 5.75)), closed=True))
    add('eyes', 'square', ball(4.75), ball(11.25), *[('K', 1, 0, [(x, 9.5), (1.25, 0)]) for x in (5.25, 11.75)], pivots=[(8, 8), (8, 9)],
        turned=[(4.75, 4.5), (11.25, 4.5)])
    # The curl begins in its middle, as it is drawn, and stands in the middle of the skull. It is one turn: a longer one closes up at 12 px.
    add('mind', 'square', ('F', 0, 14, PROFILE), ('Q', 1, 0, chain(circle_arc(8.5, 6.75, 1.5, 180, 360), circle_arc(7.25, 6.75, 2.75, 0, 180))),
        pivots=[(8, 8), (7.25, 6.75)])


def body(add):
    # The hose makes one bend and the bulb lies at its end. Standing up beside the dial, it was a stethoscope.
    face, bulb, hand = disc(6.25, 6.25, 5.5), round_((13, 13.25, 2), (9.25, 13.25, .75)), [(6.25, 6.25), polar(6.25, 6.25, 2.25, -45)]
    tube = bend([(6.25, 11.25), (6.25, 13.25), (9.75, 13.25)], [0, 1.5, 0])
    add('blood-pressure', 'square', *shell(0, face), tube, *plates(0, bulb), pen(*hand, part=1), pivots=[(8, 8), hand[0]],
        solid=(*plates(0, face), tube, *plates(0, bulb), ('G', 1, 0, hand)))
    # The thing by itself: the case that hangs behind the ear, its tube, and the bud that goes into it. Beside an ear it was a wave of sound.
    tube = 'U', 0, 0, chain(circle_arc(6.75, 5.25, 3.25, 0, -180), line((3.5, 5.25), (3.5, 9)))
    add('hearing-aid', 'square', *shell(0, round_((10, 6.5, 2), (11.25, 12, 3))), tube, bead(3.5, 9.25, 1.75))
    # A short mouthpiece, as high as the case is wide, and a can that fills the case: with a long one and a thin can it is a boot. The mist is
    # three dots, since strokes at an open end are what comes out of an exhaust.
    fall, low, high = 10, (7, 14.5), 5.5
    lip, slope = polar(*low, high, 270-fall), tan(radians(fall))
    case = [(8.75, 5.25), (15, 5.25), (15, low[1]-(15-low[0])*slope), low, lip, (8.75, lip[1]-(8.75-lip[0])*slope)], [1, 1, 1.5, 1, 1, .75]
    out = lambda way, side: polar(*polar(*low, high/2+side, 270-fall), way, 180-fall)
    mist = [bead(*out(*spot), part=1) for spot in ((2.25, 0), (4.5, 2), (4.5, -2))]
    can = lambda foot: plates(2, box(9.75, 1, 14, foot, [.75, .75, .25, .25]))
    # The can stands in the rim. In the solid it keeps so far off the case that there is still air when it is pressed.
    add('inhaler', 'square', rim(0, *case), *mist, *can(6.25), pivots=[(8, 8), out(0, 0), (11.75, 6)], solid=(*plates(0, poly(*case)), *mist, *can(3.75)))
    # The upper lip runs from each corner over one large circle into its peak. The corners touch the circle of the lower lip from inside.
    corner, peak, over = (1.75, 8.25, .75), (5.25, 6.25, 2.75), lambda wheel: (16-wheel[0], *wheel[1:])
    side = *max((circle_circle_intersect(corner[:2], 8.25, peak[:2], 6.25, s)[0] for s in (1, -1)), key=lambda p: p[1]), 9
    dip = *valley(peak[:2], 2.75, over(peak)[:2], 2.75, 2, -1), -2
    mouth = round_(corner, side, peak, dip, over(peak), over(side), over(corner), (8, 8.25-sqrt(7.25**2-6.25**2), 8))
    # The line between them stays off the corners, where three lines would meet in a knot.
    seam = lambda half: circle_arc(8, -4.5, 13, 90-half, 90+half)
    add('lips', 'strip', *shell(0, mouth), ('Q', 0, 0, seam(13.5)), solid=plates(0, cut(mouth, ribbon(seam(16.5)))))
    sign = [p for turned in range(0, 360, 90) for p in spin([(5, 1), (11, 1), (11, 5)], turned)], [1.5, 1.5, .25]*4
    add('medical-cross', 'square', rim(0, *sign), solid=plates(0, poly(*sign)))
    # The cap is narrower than the shoulders under it: a wide one on a square jar is a bin.
    lid, sign = lambda foot: box(4, 1, 12, foot, [1, 1, .25, .25]), carved(plus(8, 9.5, 1.75))
    add('medicine-bottle', 'upright', *rails(0, moored(box(2.5, 3.5, 13.5, 15, [3, 3, 2.5, 2.5]), lid(4.25))), *plates(0, lid(4.25)), *sign,
        pivots=[(8, 15), (8, 9.5)], solid=(*plates(0, lid(3.75), box(2.5, 4.75, 13.5, 15, [3, 3, 2.5, 2.5])), *sign))

    # The glass is drawn round and stays open to the light: solid, it was a clasp on a purse. In the solid it is a window with the chin's
    # wall in front of it. Open at the front the helmet is a ball with a mouth.
    skull = round_((7.75, 7.75, 6.75), (13.25, 12.25, 1.75), (4.25, 12.5, 1.5))
    pane = ease(common(grow(skull, -PEN), box(7.75, 5, 20, 9.5, [2.25, 0, 0, 2.25])), .5)
    add('helmet', 'square', *shell(0, skull), bend([(13.75, 5.25), (8, 5.25), (8, 9.25), (14.5, 9.25)], [0, 2, 2, 0]),
        solid=plates(0, cut(skull, pane)), soft=True)
    # The outline runs round the sleeves, the collar is a V in it, and a short line under each arm parts sleeve and body. In the solid the
    # collar, the seam and the arms are the same even gap.
    half = [(4.5, 1.75), (2.25, 3.5), (1.75, 12.25), (4.75, 12.25), (4.75, 14.25)]
    coat = 'U', 0, 0, fillet_chain([*half, *[(16-x, y) for x, y in reversed(half)]], [.5, 2, .75, .25, .75, .75, .25, .75, 2, .5], True)
    cloth = ease(cut(poly([(3.75, 1.4), (7.5, 7.35), (7.5, 15), (4.5, 15), (4.5, 13), (1, 13), (1.5, 3)], [.5, .5, .25, 0, 0, 1, 2.5]), bar((4.75, 10), (4.75, 20), AIR)), .5)
    add('jacket', 'square', coat, bend([(4.5, 1.75), (8, 7.25), (11.5, 1.75)], .5), *[curve(0, line((x, y), (x, z))) for x, y, z in ((8, 7.25, 14.25), (4.75, 10.5, 12.25), (11.25, 10.5, 12.25))],
        solid=plates(0, *apart(cloth), *apart(mirror(cloth)), poly([(4.75, 1), (11.25, 1), (8, 6.25)], .5)))


def draw(add):
    people(add)
    body(add)
