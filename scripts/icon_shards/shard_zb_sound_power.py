"""What is heard and what is fed: headphones, loudspeakers and their gear, the small boxes and sticks behind a television, a door that sees, the
keys of a game pad, and a signal on the air; how full a battery is, what feeds one, what a cable goes into, a tag that is looked for, and a badge."""
from math import sqrt

from .shard_c_files_ui_media_type import HEADSET
from icon_bodies import CORNER, charged, cross, dot, open_frame, play_mark, seat, sparkle
from icon_cut import (AIR, PEN, SLASH, bar, box, common, cut, disc, ease, grow, join, pen, plates, poly, rails, ring, round_, shell,
                      trim, turn)
from icon_geom import circle_arc, line, polar
from icon_parts import CORNER_MARKS, bead, behind, bend, curve, dome, marked, steady, wall, yielding


def rings(x, y, *arcs):
    """Waves about one source, each as (radius, from, to). The nearest is part 1. Two stand as far apart as those of `antenna`."""
    return [('U', i, 0, circle_arc(x, y, r, a, b)) for i, (r, a, b) in enumerate(arcs, 1)]


def heard(add):
    # The strike of the set would end in the right cup and make a triangle of the band. So the drawing stays whole and carries the
    # cross under the band, where the head would be. It is `headphones` itself, for the two take turns.
    add('headphones-off', 'square', *HEADSET, *cross(8, 7), pivots=[(8, 8), (8, 7)], seated=False)
    # Shut: the seam of its lid and its lamp. It stands upright, for a broad one was a burger. With the buds in it, it was a snout.
    add('earbuds-case', 'upright', *shell(0, box(2, 1, 14, 15, 4.5)), ('G', 0, 0, [(3, 5.75), (13, 5.75)]), bead(8, 9.75, 1, 1), pivots=[(8, 8), (8, 9.75)], soft=True)


def loud(add):
    # `speaker`, a little narrower, with the mark of what a model does in place of its small cone. A round body with a light in it and
    # waves over it was a router, and a cone in that body an eye.
    # The wall of a shell is drawn rounder than its plate, and an open one is given that round (`cased`). The bay round the star runs out straight.
    cased, cone, star = lambda r: box(2, 1.5, 12.5, 15, r), (7.25, 9.75), (12.25, 3.75)
    gem, bay = plates(0, sparkle(*star)), box(8.5, -2, 18, 7.5, [0, 0, 0, 3.25])
    add('smart-speaker', 'square', *rails(0, yielding(cased(2.25), disc(*star, 2.75))), *gem, *plates(1, ring(*cone, 2.75)), pivots=[(8, 8), cone],
        solid=(*plates(0, cut(ease(cut(cased(1.75), bay), 1), disc(*cone, 3))), *gem, bead(*cone, 1.5, 1)))
    # The front one is `speaker`, a little narrower, and just wide enough for a cone that stays open at 12 px. The other stands behind its left
    # side. Its line turns in the corner of the plate: with a rounder one it was the grip of a telephone.
    front, back, cone = box(5, 1, 15, 15, 1.75), box(1, 2.5, 10, 13.5, 1.75), (10, 9.5)
    add('speakers', 'square', *rails(0, yielding(back, front)), *shell(0, front), bead(10, 4.5), *plates(1, ring(*cone, 2.5)),
        pivots=[(8, 8), cone],
        solid=(*plates(0, *behind(back, front), cut(front, disc(10, 4.5, 1), disc(*cone, 2.75))), bead(*cone, 1.5, 1)))
    # Its handle and its knobs tell it from a loudspeaker. The cone is the largest thing on it and the knobs stand beside it: over it they left
    # it the size of a lens, and two over one were a face. The white is as wide on either side of the knobs.
    amp, knobs, cone = box(1, 4, 15, 15, 2.25), [disc(11.25, y, 1) for y in (7.5, 11.5)], (6.25, 9.5)
    grip = bend([(4.75, 4.5), (4.75, 1.75), (11.25, 1.75), (11.25, 4.5)], [0, 1.25, 1.25, 0])
    add('amplifier', 'square', *shell(0, amp), grip, *plates(0, *knobs), *plates(1, ring(*cone, 2.75)), pivots=[(8, 8), cone],
        solid=(*plates(0, cut(amp, *knobs, disc(*cone, 3))), grip, bead(*cone, 1.5, 1)))
    # The knob is a disc on the left and the display a line: `projector` has its lens on the right.
    low, knob, feet = box(1, 3.25, 15, 12.25, 2.25), (5.75, 7.75, 1.75), [pen((x, 11.75), (x, 13.25)) for x in (4, 12)]
    add('stereo-receiver', 'tray', *shell(0, low), *feet, bead(*knob), *plates(1, bar((9, 7.75), (12, 7.75))), pivots=[(8, 8), (9.75, 7.75)],
        solid=(*plates(0, cut(low, disc(*knob), box(9, 7, 12, 8.5, .75))), *feet))


def watched(add):
    # The box is a mass and nearly as wide as the screen, so it is no stand. An empty screen over it was a computer on a desk: this one plays.
    screen, unit, plays = box(1, 1, 15, 10.5, 2.25), cut(box(2.5, 11.5, 13.5, 15, 1), disc(11.25, 13.25, .75)), play_mark(6.25, 5.75, 4.25, 4.5)
    add('set-top-box', 'square', *shell(0, screen), *plates(0, unit), *plates(1, plays), pivots=[(8, 8), (8, 5.75)],
        solid=plates(0, cut(screen, plays), unit))
    # `usb-drive`, half a unit wider on each side for what it plays, and all its corners alike. Long and leaning it was a lipstick. The plug is
    # wide and short, or its hole is a slit under the bold pen.
    stick, plays = box(3, 5, 13, 15, 1.75), play_mark(6.5, 10, 3.75, 4.25)
    add('streaming-stick', 'upright', ('A', 0, 3, [(5, 5.5), (5, 1), (11, 1), (11, 5.5)]), *shell(0, stick), *steady(1, plays),
        pivots=[(8, 8), (8, 10)], solid=plates(0, box(5, 1, 11, 4, [.75, .75, .25, .25]), cut(stick, plays)))
    # The triangle of `airplay` with waves for the screen. They stay above it: closed round it they are `airdrop` at 12 px.
    sender, source = poly([(8, 8.75), (12.5, 14.75), (3.5, 14.75)], [1, .75, .75]), (8, 8.5)
    add('airplay-audio', 'square', *plates(0, sender), *rings(*source, (4, 206, 334), (6.75, 206, 334)), pivots=[(8, 8), source, source])
    # The lens is a disc about the middle of the round top, the button a dot. As a ring the lens lost its hole under the bold pen.
    # Half dark and half light it was a capsule when filled.
    post, eye, button = box(3, 1, 13, 15, 5), (8, 6), (8, 11, 1)
    add('video-doorbell', 'upright', *shell(0, post), *plates(0, disc(*eye, 2)), bead(*button), pivots=[(8, 8)],
        solid=(*plates(0, cut(post, disc(*eye, 2.5), disc(*button))), bead(*eye, 1.25)))


def played(add):
    # One key that tips about its middle: the dot there tells it from `medical-cross`. Four outlined keys closed under the bold pen.
    a, b = 5, 11
    key = poly([(a, 1), (b, 1), (b, a), (15, a), (15, b), (b, b), (b, 15), (a, 15), (a, b), (1, b), (1, a), (a, a)], [1.5, 1.5, .75]*4)
    add('d-pad', 'square', wall(0, key), bead(8, 8, 1), pivots=[(8, 8)], solid=plates(0, cut(key, disc(8, 8, 1.25))))
    # The waves of `antenna` about a source of their own.
    add('broadcast', 'strip', bead(8, 8, 1.5), *[w for a in (0, 180) for w in rings(8, 8, (3.5, a-45, a+45), (6.25, a-45, a+45))],
        pivots=[(8, 8)]*3)


def power(add):
    charged(add, 'battery-empty', 0)
    charged(add, 'battery-high', .75)

    # The bolt of `home-energy`, smaller, over the lamps that say how full it is: there is as much white over it, under it and under them.
    # A cable with a plug beside the bolt is `ev-charger`, and a bar in the place of the lamps a telephone.
    # All keep their size: the bolt was a star under the light pen, and the lamps ran into the corners under the bold one.
    bank, bolt = box(2, 1, 14, 15, 3), poly([(9, 2.125), (5, 6.875), (7.75, 6.875), (7, 10.875), (11, 5.75), (8.25, 5.75)], .5)
    lamps = [(x, 11.5) for x in (5.5, 8, 10.5)]
    add('power-bank', 'upright', *shell(0, bank), *steady(0, bolt), *[steady(i, disc(*at, .75))[0] for i, at in enumerate(lamps, 1)],
        pivots=[(8, 8), *lamps], solid=plates(0, cut(bank, bolt, *[disc(*at, .75) for at in lamps])))

    # Without its plug it is a router. The plug is half a disc in one plate with its pins, and keeps its size, or a light pen makes hairs of them.
    # The cord leaves the strip well before the bend of its corner. The sockets are as far from each other as from the ends.
    strip, holes = box(1, 1, 15, 8, 2.25), [disc(x, 4.5, 1) for x in (4.75, 8, 11.25)]
    cord = bend([(11.25, 7.5), (11.25, 12), (6, 12)], [0, 2.25, 0])
    half_disc = common(disc(4.5, 12, 3), box(4.5, 8, 9, 16, 0))
    plug = ease(join(half_disc, *[box(1, y, 5.5, y+1.5, .75) for y in (9.75, 12.75)]), .5)
    add('power-strip', 'square', *shell(0, strip), *plates(1, *holes), cord, *steady(0, plug), pivots=[(8, 8), (8, 4.5)],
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

    # The card of a lanyard: a dark head with the slot it hangs by. The band itself is an aerial, whichever way it leans, and a clip in its
    # place made a clipboard of it.
    card, slot, bust = box(2.5, 1, 13.5, 15, 2.5), box(6, 3.25, 10, 4.75, .75), (disc(8, 8.25, 1.25), dome(8, 12.5, 2.25, .75))
    add('name-badge', 'square', *shell(0, card), *plates(0, cut(box(2.5, 1, 13.5, 5.75, [2.5, 2.5, .25, .25]), slot), *bust), pivots=[(8, 4)],
        solid=plates(0, cut(card, slot, *bust)))


def signals(add):
    # `hotspot`, to the letter, that gives its corner to the cross. A strike would go through the dot and leave crumbs of the wave.
    phone, source = [(1, 1), (12, 1), (12, 15), (1, 15)], (6.5, 8.5)
    sign, mark = (*dot(*source, 1, 0), ('Q', 0, 0, circle_arc(*source, 3.5, 230, 310))), cross(*CORNER)
    add('hotspot-off', 'square', *open_frame(phone, 11, seat(mark)), *sign, *mark, pivots=[(8, 8), CORNER],
        solid=(*plates(0, ease(cut(poly(phone, 2.75), grow(seat(mark))), .5)), *sign, *mark))

    # The mark stands where the dot was, and the waves come from it. The body of the lock is wider than that of `padlock`, or its shoulders are
    # bumps on a bow of nearly its own width.
    x, y, bow = 8, 10.5, 1.75
    lock = [*plates(1, box(x-3.5, y, x+3.5, y+4.5, 1.25)),
            curve(1, line((x-bow, y+1), (x-bow, y-1)), circle_arc(x, y-1, bow, 180, 360), line((x+bow, y-1), (x+bow, y+1)))]
    add('wifi-lock', 'square', *[('U', 0, 0, circle_arc(8, 12, r, 232.5, 307.5)) for r in (10.25, 7.25)], *lock, pivots=[(8, 8), (x, y)])

    # The eye of the set in the corners of `face-id`, a little wider open, so that its pupil is black at 12 px too. A round iris alone is
    # the mark of a camera that finds its focus.
    tip = sqrt(5.25**2-2**2)
    eye = round_((8, 10, 6), (8+tip, 8, .75), (8, 6, 6), (8-tip, 8, .75))
    add('iris-scan', 'square', *CORNER_MARKS, *shell(0, eye), *dot(8, 8, 1.5), pivots=[(8, 8)]*2)

    # `smartwatch`, a little larger and about the middle of the strike: it passes between case and strap at both ends, so that both straps stay
    # whole and either half is the other one turned. The case is two open lines. The lower one ends on its strap, which is cut along the
    # strike with it. In the solid case and straps are one body in two halves, not five shreds.
    off, beside = (PEN/2+AIR)*sqrt(2), 2.5*sqrt(2)   # how far along a wall a plate, and the end of a line, keep from the strike
    upper, crown = poly([(6, 1), (10, 1), (10.6, 4), (5.4, 4)], [.75, .75, .5, .5]), pen((12.25, 6.75), (13.5, 6.75))
    under = poly([(5.35, 11.75), (11.75-off, 11.75), (10.42, 10.42+off), (10, 15), (6, 15)], [.5, .25, .5, .75, .75])
    half = poly([(6, 1), (10, 1), (10.5, 3), (13, 3), (13, 13-off), (5.6, 5.6-off)], [.75, .75, .25, 2.25, .75, .5])
    walls = bend([(3.75, 3.75), (12.25, 3.75), (12.25, 12.25)], 1.75), bend([(3.75, 3.75+beside), (3.75, 12.25), (12.25-beside, 12.25)], 1.75)
    add('smartwatch-off', 'upright', *walls, *steady(0, upper, under), crown, SLASH, pivots=[(8, 8)], seated=True,
        solid=(*plates(0, half, turn(half, 180)), crown, SLASH))


def draw(add):
    heard(add)
    loud(add)
    watched(add)
    played(add)
    power(add)
    carried(add)
    signals(add)
