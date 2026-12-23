"""What is heard and what is fed: headphones, loudspeakers and their gear, the small boxes and sticks behind a television, a door that sees, the
keys of a game pad, and a signal on the air; how full a battery is, what feeds one, what a cable goes into, a tag that is looked for, and a badge."""
from math import pi, sqrt

from icon_bodies import CELL, CORNER, POLE, charged, cross, dot, padlock, play_mark, sparkle
from icon_cut import AIR, PEN, SLASH, bar, box, common, cut, disc, ease, grow, join, mirror, pen, plates, poly, rails, ring, round_, shell, trim
from icon_geom import circle_arc, clockwise_shell, polar, spin, stadium
from icon_parts import CORNER_MARKS, bead, behind, bend, dome, marked, yielding


def rings(x, y, *arcs):
    """Waves about one source, each as (radius, from, to). The nearest is part 1. Two stand as far apart as those of `antenna`."""
    return [('U', i, 0, circle_arc(x, y, r, a, b)) for i, (r, a, b) in enumerate(arcs, 1)]


def heard(add):
    # The strike of the set would end in the right cup and make a triangle of the band. So the drawing stays whole and carries the
    # cross, where the head would be. It stands where `headphones` stands, for the two take turns.
    cup = lambda x: ('P', 0, 0, clockwise_shell(stadium((x, 9.25), (x, 12.75), 1.5)))
    add('headphones-off', 'square', ('E', 0, 0, [(8, 8), (6.25, 6.25), (pi, pi)]), cup(2.5), cup(13.5), *cross(8, 10.25),
        pivots=[(8, 8), (8, 10.25)], seated=False)
    # Open, and seen from above. Shut, with a line for its lid and a lamp, it was a burger, and with two round buds a face.
    # The buds are those of `earbuds`: heads outside, stems inside.
    case, bud = box(1, 2.5, 15, 13.5, 4.5), ease(join(disc(5.5, 7, 1.75), box(5.75, 7, 7.25, 11, .5)))
    buds = bud, mirror(bud)
    add('earbuds-case', 'tray', *shell(0, case), *plates(1, *buds), pivots=[(8, 8), (8, 8)], solid=plates(0, cut(case, *buds)))


def loud(add):
    # `speaker`, a little narrower, with the mark of what a model does in place of its small cone. A round body with a light in it and
    # waves over it was a router, and a cone in that body an eye.
    # The wall of a shell is drawn rounder than its plate, and an open one is given that round (`cased`). The bay round the star runs out straight.
    cased, cone, star = lambda r: box(2, 1.5, 12.5, 15, r), (7.25, 9.75), (12.25, 3.75)
    gem, bay = plates(0, sparkle(*star)), box(8.5, -2, 18, 7.5, [0, 0, 0, 3.25])
    add('smart-speaker', 'square', *rails(0, yielding(cased(2.25), disc(*star, 2.75))), *gem, *plates(1, ring(*cone, 2.75)), pivots=[(8, 8), cone],
        solid=(*plates(0, cut(ease(cut(cased(1.75), bay), .5), disc(*cone, 3))), *gem, bead(*cone, 1.5, 1)))
    # The front one is `speaker`, a little narrower. The other stands behind its left side.
    front, back, cone = box(5.5, 1, 15, 15, 1.75), lambda r: box(1, 2.5, 10, 13.5, r), (10.25, 9.5)
    add('speakers', 'square', *rails(0, yielding(back(2.25), front)), *shell(0, front), bead(10.25, 4.5), *plates(1, ring(*cone, 2.25)),
        pivots=[(8, 8), cone],
        solid=(*plates(0, *behind(back(1.75), front), cut(front, disc(10.25, 4.5, 1), disc(*cone, 2.75))), bead(*cone, 1.5, 1)))
    # Its handle and its row of knobs tell it from a loudspeaker, its cone from an oven.
    amp, knobs, cone = box(1, 3.75, 15, 15, 2), [disc(x, 6.75, .75) for x in (4.5, 8, 11.5)], (8, 10.5)
    grip = bend([(5, 4.25), (5, 1.75), (11, 1.75), (11, 4.25)], [0, 1.25, 1.25, 0])
    add('amplifier', 'square', *shell(0, amp), grip, *plates(0, *knobs), *plates(1, ring(*cone, 2.25)), pivots=[(8, 8), cone],
        solid=(*plates(0, cut(amp, *knobs, disc(*cone, 2.25))), grip, bead(*cone, 1.25, 1)))
    # A slot beside the knob would be `projector`. The level of the sound is not.
    low, knob, feet = box(1, 3.25, 15, 12.25, 2), (10.75, 7.75, 1.75), [pen((x, 11.75), (x, 13.25)) for x in (4, 12)]
    level = bar((4.5, 7.5), (4.5, 9.75)), bar((7, 5.75), (7, 9.75))
    add('stereo-receiver', 'tray', *shell(0, low), *feet, bead(*knob), *plates(1, level[0]), *plates(2, level[1]),
        pivots=[(8, 8), (4.5, 9.75), (7, 9.75)], solid=(*plates(0, cut(low, disc(*knob), *level)), *feet))


def watched(add):
    # The box is a mass and nearly as wide as the screen, so it is no stand. An empty screen over it was a computer on a desk: this one plays.
    screen, unit, plays = box(1, 1, 15, 10.5, 2.25), cut(box(2.5, 11.5, 13.5, 15, 1), disc(11.25, 13.25, .75)), play_mark(6.25, 5.75, 4.25, 4.5)
    add('set-top-box', 'square', *shell(0, screen), *plates(0, unit), *plates(1, plays), pivots=[(8, 8), (8, 5.75)],
        solid=plates(0, cut(screen, plays), unit))
    # `usb-drive`, half a unit wider on each side for what it plays. Long and leaning it was a lipstick.
    stick, plays = box(3, 5.5, 13, 15, [.75, .75, 2, 2]), play_mark(6.25, 10.25, 4.25, 4.5)
    add('streaming-stick', 'upright', ('A', 0, 3, [(5.25, 6), (5.25, 1), (10.75, 1), (10.75, 6)]), *shell(0, stick), *plates(1, plays),
        pivots=[(8, 8), (8, 10.25)], solid=plates(0, box(5.25, 1, 10.75, 4.5, [.75, .75, .25, .25]), cut(stick, plays)))
    # The triangle of `airplay` with waves for the screen. They stay above it: closed round it they are `airdrop` at 12 px.
    sender, source = poly([(8, 8.75), (12.5, 14.75), (3.5, 14.75)], [1, .75, .75]), (8, 8.5)
    add('airplay-audio', 'square', *plates(0, sender), *rings(*source, (4, 206, 334), (6.75, 206, 334)), pivots=[(8, 8), source, source])
    # The eye is a ring about the middle of the round top, the button a dot. Half dark and half light it was a capsule when filled.
    post, eye, button = box(3, 1, 13, 15, 5), (8, 6), (8, 11, 1)
    add('video-doorbell', 'upright', *shell(0, post), *plates(0, ring(*eye, 2.25)), bead(*button), pivots=[(8, 8)],
        solid=(*plates(0, cut(post, disc(*eye, 2.5), disc(*button))), bead(*eye, 1.25)))


def played(add):
    # Four keys that point to their middle. As one cross it is `medical-cross`, whatever is on its arms. A slanted wall is drawn
    # further out than its corners say, so the keys stand 1.75 apart and are seen to stand one.
    point = 1.75*sqrt(.5)
    key = [(5, 1), (11, 1), (11, 5-point), (8, 8-point), (5, 5-point)]
    add('d-pad', 'square', *[('B', 0, 5, spin(key, a)) for a in range(0, 360, 90)], pivots=[(8, 8)])
    # The waves of `antenna` about a source of their own.
    add('broadcast', 'strip', bead(8, 8, 1.5), *[w for a in (0, 180) for w in rings(8, 8, (3.5, a-45, a+45), (6.25, a-45, a+45))],
        pivots=[(8, 8)]*3)


def power(add):
    # Empty it is all window in the solid, and so it is a line there too.
    add('battery-empty', 'strip', *shell(0, CELL), POLE, pivots=[(8, 8)], solid=(*plates(0, cut(CELL, box(2.5, 5.25, 11.25, 10.75, .5))), POLE))
    charged(add, 'battery-high', 9)   # half way between `battery-medium` and `battery`

    # The bolt of `home-energy`, smaller, over the lamps that say how full it is: there is as much white over it, under it and under them.
    # A cable with a plug beside the bolt is `ev-charger`, and a bar in the place of the lamps a telephone.
    bank, bolt = box(2, 1, 14, 15, 3), poly([(9, 2.125), (5, 6.875), (7.75, 6.875), (7, 10.875), (11, 5.75), (8.25, 5.75)], .5)
    lamps = [(x, 11.5) for x in (5.25, 8, 10.75)]
    add('power-bank', 'upright', *shell(0, bank), *plates(0, bolt), *[bead(*at, .75, i) for i, at in enumerate(lamps, 1)],
        pivots=[(8, 8), *lamps], solid=plates(0, cut(bank, bolt, *[disc(*at, .75) for at in lamps])))

    # Without its plug it is a router. The plug is that of `ev-charger`, lying down, in one plate with its pins. The cord leaves the strip
    # where the wall is still straight: out of the bend of the corner there was a nick beside it.
    strip, holes = box(1, 1.5, 15, 8.5, 2.25), [disc(x, 5, 1) for x in (4.5, 8, 11.5)]
    cord = bend([(12.25, 8), (12.25, 12.25), (7, 12.25)], [0, 2.25, 0])
    plug = ease(join(box(3.75, 9.75, 7.5, 14.75, [.5, 1.75, 1.75, .5]), *[bar((1, y), (5, y)) for y in (10.875, 13.625)]), .25)
    add('power-strip', 'square', *shell(0, strip), *plates(1, *holes), cord, *plates(0, plug), pivots=[(8, 8), (8, 5)],
        solid=(*plates(0, cut(strip, *holes), plug), cord, *plates(1)))

    # As wide and as high as `hdmi-port`. The tongue keeps as far from the round ends as from the sides.
    marked(add, 'usb-port', 'strip', box(1, 4, 15, 12, 4), bar((4.25, 8), (11.75, 8)), pivots=[(8, 8)])


def carried(add):
    # It hangs on its ring as `tag` does on its hole.
    middle, hold = (9.25, 9.5), (4, 4.25)
    coin = disc(*middle, 5.5)
    loop = rails(0, trim(circle_arc(*hold, 2.25, 45, 404.9), grow(coin, -.5)))
    source = polar(*middle, 1.5, 135)
    add('tracker', 'square', *shell(0, coin), *loop, *dot(*source, 1, 0), ('Q', 0, 0, circle_arc(*source, 3, -80, -10)), pivots=[hold])

    # The band goes up to both shoulders. A clip in its place made a clipboard of it, and a band that meets in one point a television.
    card, band = box(3.5, 4.5, 12.5, 15, 2), [pen((8+s*4.75, 1.75), (8+s*1.25, 5.25)) for s in (-1, 1)]
    bust = disc(8, 8.25, 1.25), dome(8, 12.5, 2)
    add('name-badge', 'upright', *band, *shell(1, card), *plates(1, *bust), pivots=[(8, 5)]*2, solid=(*band, *plates(1, cut(card, *bust))))


def signals(add):
    # Struck, the narrow phone fell into two crumbs under its waves. So it stays whole beside the cross, as `network-off` and `pin-off` do.
    # The waves are those of `hotspot`, a little shorter, or they would leave the square.
    phone, source = box(2.75, 6.5, 8.75, 15, 1.5), (5.75, 8.5)
    add('hotspot-off', 'square', *shell(0, phone), *[('U', 0, 0, circle_arc(*source, r, 270-w, 270+w)) for r, w in ((4.5, 30), (7.25, 34))],
        *cross(*CORNER), pivots=[(8, 8), CORNER])

    # As in `wifi-alert` the mark stands where the dot was, and the waves come from it.
    lock = 8, 11
    add('wifi-lock', 'square', *[('U', 0, 0, circle_arc(*lock, r, 228, 312)) for r in (6.25, 9.25)], *padlock(*lock), pivots=[(8, 8), lock])

    # The eye of the set in the corners of `face-id`, a little wider open, so that its pupil is black at 12 px too. A round iris alone is
    # the mark of a camera that finds its focus.
    tip = sqrt(5.25**2-2**2)
    eye = round_((8, 10, 6), (8+tip, 8, .75), (8, 6, 6), (8-tip, 8, .75))
    add('iris-scan', 'square', *CORNER_MARKS, *shell(0, eye), *dot(8, 8, 1.5), pivots=[(8, 8)]*2)

    # `smartwatch`, to the letter. The case is two open lines, and the lower strap goes up to the inside of the wall it hangs on and is cut
    # along the strike with it: a closed wall over the strap as it is left a step there. In the solid the case is two plates. What the
    # strike left of its right wall under the crown was a splinter.
    face, crown, gap = box(2.75, 3.5, 12.25, 12.5, 2.5), box(11.25, 6.75, 13.75, 9.25, .5), bar((-4, -4), (20, 20), PEN+2*AIR)
    strap = poly([(5, 1), (10, 1), (10.75, 5), (10.75, 11), (10, 15), (5, 15), (4.25, 11), (4.25, 5)], [1, 1, 0, 0, 1, 1, 0, 0])
    upper = ease(common(strap, box(0, 0, 16, 4.5, 0)), .25)
    under = ease(cut(strap, box(0, 0, 16, 11, 0), gap), .5)
    off = (PEN/2+AIR)*sqrt(2)
    halves = (poly([(3.5+off, 3.5), (12.25, 3.5), (12.25, 6.75), (13.75, 6.75), (13.75, 9.25), (9.25+off, 9.25)], [.5, 2.5, .25, .5, .5, .5]),
              poly([(2.75, 2.75+off), (12.5-off, 12.5), (2.75, 12.5)], [.5, .5, 2.5]))
    beside = 2.5*sqrt(2)   # how far along a wall the end of a line keeps from the strike
    walls = bend([(4.25, 4.25), (11.5, 4.25), (11.5, 11.5)], 1.75), bend([(3.5, 3.5+beside), (3.5, 11.75), (5.25, 11.75)], 1.75)
    add('smartwatch-off', 'upright', *walls, *plates(0, upper, crown, under), SLASH, pivots=[(8, 8)],
        solid=(*plates(0, *halves, *behind(strap, face)), SLASH))


def draw(add):
    heard(add)
    loud(add)
    watched(add)
    played(add)
    power(add)
    carried(add)
    signals(add)
