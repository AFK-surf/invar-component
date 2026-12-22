"""Objects that a reader took for something else, drawn again round the one part
that names them: the peel of a banana, the stitches of a ball, the teeth of a saw.
"""
from math import atan2, degrees, sqrt

from icon_cut import (AIR, PEN, apart, arc, bar, box, common, cut, disc, ease, grow, join, oval, pen, plates, poly, rails,
                      ribbon, round_, shell, turn)
from icon_geom import chain, circle_arc, line, polar, spin

from .shard_e_world import bend, cloud
from .shard_f_things import behind, engraved, moored
from .shard_h_life import lean
from .shard_l_joined import bead, curve, leaned, ring_

# The slope of a wave made of two arcs of 2.5 whose centres are 4 apart.
LEVEL = degrees(atan2(3, 4))


def fare(add):
    peel = ease(cut(common(disc(4.25, 4.5, 10.25), box(1, 4, 16, 16, 0)), disc(3, 2.5, 7.75)), .75)
    stalk = pen((12.75, 4.75), (12.75, 1.75))
    add('banana', 'square', *shell(0, peel), stalk, solid=(*plates(0, peel), stalk))
    pod = ease(cut(common(disc(3, 5, 9.5), box(0, 5, 16, 16, 0)), disc(-3, 6.25, 9.5)), .5)
    cap, stem = box(5.75, 3, 13.25, 6, [1.5, 1.5, .5, .5]), bend([(9.5, 3.5), (9.5, 1.75), (12, 1.75)], [0, 1, 0], 1)
    add('pepper', 'square', *shell(0, pod), *plates(1, cap), stem, pivots=[(10, 3)], solid=(*plates(0, *behind(pod, cap)), *plates(1, cap), stem))
    crumbs = [(lambda c, t: bar(polar(*c, 1.125, t), polar(*c, 1.125, t+180), 1))(polar(8, 8, 4, a), a+t) for a, t in ((-55, 72), (25, 108), (115, 72), (205, 108))]
    add('donut', 'disc', ring_(8, 8, 7), ring_(8, 8, 2.5), *plates(1, *crumbs), solid=(*plates(0, cut(disc(8, 8, 7), disc(8, 8, 2), *crumbs)), *plates(1)))
    tub, puff = poly([(2.25, 6.75), (13.75, 6.75), (12, 15), (4, 15)], [.5, .5, 1, 1]), cloud((3.75, 5, 2), (6.5, 3.25, 2), (10, 3, 2), (12.25, 5, 2), nick=.25)
    folds = poly([(5.5, 7.5), (7.25, 7.5), (7.25, 14.25), (6, 14.25)], .25), poly([(8.75, 7.5), (10.5, 7.5), (10, 14.25), (8.75, 14.25)], .25)
    add('popcorn', 'upright', *shell(0, tub), *plates(0, *folds), *rails(1, moored(puff, tub)), pivots=[(8, 14.5), (8, 6)],
        solid=(*plates(0, *apart(ease(cut(tub, bar((5.75, 5), (6.25, 17)), bar((10.25, 5), (9.75, 17))), .25))), *plates(1, *behind(puff, tub))))
    chop = round_((5.75, 5.75, 4.75), (11, 6.5, 4), (9, 11, 4))
    bone = pen((5, 5.25), (10.5, 6.25)), pen((7.75, 5.75), (8.5, 11))
    add('steak', 'square', *shell(0, chop), *bone, solid=plates(0, *apart(ease(cut(chop, join(bar((5, 5.25), (10.5, 6.25), PEN), bar((7.75, 5.5), (8.5, 11), PEN))), .25))))
    melon = turn(ease(common(disc(8.75, 4.5, 7.75), box(-2, 4.5, 18, 16, 0)), 1), -30)
    rind = 'U', 0, 0, spin(circle_arc(8.75, 4.5, 4.25, 8, 172), -30)
    pips = [turn(disc(x, y, .75), -30) for x, y in ((7.25, 6.5), (10.25, 6.5))]
    add('watermelon', 'square', *shell(0, melon), rind, *plates(1, *pips), solid=(*plates(0, *apart(ease(cut(melon, turn(arc(8.75, 4.5, 4.75, -10, 190), -30), *pips), .25))), *plates(1)))
    teat = ease(common(join(disc(8, 2.5, 1.5), disc(8, 6.5, 3)), box(0, 0, 16, 6, 0)), .5)
    bottle, marks = box(3.75, 7, 12.25, 15, [1, 1, 2.75, 2.75]), [bar((8.25, 9.75), (11, 9.75)), bar((8.25, 12), (11, 12))]
    add('baby-bottle', 'upright', *shell(0, bottle), *plates(0, *marks), *plates(1, teat), pivots=[(8, 15)], solid=(*plates(0, cut(bottle, *marks)), *plates(1, teat)))


    face = oval(8, 6, 7, 11, 2)
    roll = oval(8, 6, 7, 11, 2, 4.25)
    rice, filling = grow(face, -1), oval(8, 6, 2, 3, .5)
    add('sushi', 'square', *plates(0, cut(roll, rice)), *plates(1, filling), pivots=[(8, 8)])
    bars = [poly([(x+1, y), (x+5.5, y), (x+6.5, y+5), (x, y+5)], .75) for x, y in ((4.75, 2.25), (1, 8.25), (8.5, 8.25))]
    add('gold-bar', 'square', *plates(1, bars[0]), *plates(0, *bars[1:]), pivots=[(8, 13), (8, 7)])


def gear(add):
    grip = box(1, 3.5, 7, 12.5, 2.25)
    blade = poly([(6, 4), (15, 6), (15, 8.25), (13.5, 10.5), (12, 8.75), (10.5, 11.25), (9, 9.25), (7.5, 11.75), (6, 11.75)], [0, 1, .25, .25, .25, .25, .25, .25, 0])
    add('saw', 'square', *shell(0, grip), *plates(0, *[ease(cut(blade, box(0, 0, 6.25, 16, 0)), .25)]), solid=plates(0, ease(join(cut(grip, box(3.25, 6, 4.75, 10, .5)), blade), .25)))
    haft, tip = lean(box(5, -1, 11, 6.75, 2.25)), lean(poly([(6.25, 13.75), (9.75, 13.75), (9, 17), (7, 17)], .5))
    shank = leaned(0, (8, 6), (8, 15))
    add('screwdriver', 'diagonal', *shell(0, haft), shank, *plates(0, tip), solid=(*plates(0, haft), shank, *plates(0, tip)))
    slab, sheet = box(1, 6.5, 15, 10.75, 1.25), bend([(4.25, 7), (4.25, 1.75), (9.5, 1.75), (11.75, 4), (11.75, 7)], [0, .75, .75, .75, 0], 1)
    strips = [('G', 2, 0, [(x, 10.5), (x, 14.25)]) for x in (4, 6.75, 9.25, 12)]
    add('shredder', 'square', *shell(0, slab), sheet, *strips, pivots=[(8, 8)], solid=(*plates(0, slab), sheet, *strips))
    tank = box(5.75, 5.5, 13.25, 15, [3, 3, 1.25, 1.25])
    lever = pen((9.5, 6), (9.5, 3.5)), pen((9.5, 3.5), (13.25, 1.75)), bend([(12.75, 4.25), (9.5, 3.5), (2.75, 3.5), (2.75, 9)], [0, .5, 2.5, 0])
    horn, tag = poly([(2, 8.25), (3.5, 8.25), (4.5, 12), (1, 12)], [.25, .25, .5, .5]), pen((6.5, 10), (12.5, 10))
    add('extinguisher', 'upright', *shell(0, tank), *lever, *plates(0, horn), tag, solid=(*plates(0, *engraved(tank, tag)), *lever, *plates(0, horn)))
    bus, link = lean(box(5.75, 4.5, 10.25, 9, 1)), leaned(0, (4, 6.75), (12, 6.75))
    wings = [lean(box(x, 4, x+4, 9.5, .5)) for x in (.75, 11.25)]
    dish = leaned(0, (8, 8.5), (8, 12)), ('U', 0, 0, spin(circle_arc(8, 15.25, 3.25, 215, 325), 45))
    add('satellite', 'diagonal', *plates(0, bus, *wings), link, *dish)
    body = box(1.5, 6.25, 12.5, 14.75, [4.5, 4.5, 1.25, 1.25])
    arch, beak = bend([(3.25, 8.25), (3.25, 1.75), (10.75, 1.75), (10.75, 8.25)], [0, 3.5, 3.5, 0]), pen((12, 9.75), (14.25, 7.5))
    add('kettle', 'square', *shell(0, body), arch, beak, solid=(*plates(0, body), arch, beak))
    jug, motor = poly([(3.75, 3.5), (12.25, 3.5), (11, 11), (5, 11)], [.25, .25, .25, .25]), box(4, 10.25, 12, 15, 1)
    lid = pen((3.25, 3.5), (12.75, 3.5)), pen((8, 1.75), (8, 3.5))
    add('blender', 'upright', *shell(0, jug), *rails(0, moored(motor, jug)), *lid, bead(8, 13), solid=(*plates(0, jug, cut(box(4, 12, 12, 15, [.25, .25, 1, 1]), disc(8, 13.5, .75))), *lid))
    head = ease(cut(poly([(11.25, 3.25), (9, 3.25), (3, 0), (0, 5.5), (3, 11), (9, 7.75), (11.25, 7.75)], 0), cut(box(-4, -4, 8, 16, 0), disc(8.5, 5.5, 7))), .5)
    haft_ = pen((11.25, 1.75), (11.25, 14.25))
    add('axe', 'square', *shell(0, head), haft_, solid=(*plates(0, head), haft_))
    hairs, stick = [turn(box(8.5+2*i, 6.5, 9.75+2*i, 9.75, [.5, .5, .25, .25]), -45) for i in range(4)], leaned(0, (.5, 10), (15.5, 10), angle=-45)
    add('toothbrush', 'diagonal', stick, *plates(0, *hairs))


def wear(add):
    sack = box(2.25, 4, 13.75, 15, [4.5, 4.5, 2.25, 2.25])
    handle = bend([(5.25, 5), (5.25, 1.75), (10.75, 1.75), (10.75, 5)], [0, 1.5, 1.5, 0])
    flap = pen((3, 10), (13, 10)), pen((8, 10), (8, 12))
    add('backpack', 'upright', *shell(0, sack), handle, *flap, solid=(*shell(0, sack), handle, *[('G', 0, 0, p[3]) for p in flap]))
    bib = poly([(4.75, 4.75), (11.25, 4.75), (11.25, 7.5), (14, 9.25), (14, 15), (2, 15), (2, 9.25), (4.75, 7.5)], [.75, .75, 1.25, 1, 2, 2, 1, 1.25])
    loop = [bend([(6, 5.5), (6, 1.75), (10, 1.75), (10, 5.5)], [0, 2, 2, 0])]
    pouch = bend([(5.75, 10), (5.75, 12.25), (10.25, 12.25), (10.25, 10)], [0, 1.25, 1.25, 0])
    add('apron', 'upright', *shell(0, bib), *loop, pouch, pivots=[(8, 2)], solid=(*plates(0, *engraved(bib, pouch)), *loop))
    buckle, tongue = box(4, 2.75, 12, 13.25, 2), pen((4.75, 8), (9.25, 8), part=1)
    strap = [box(1, 5, 8, 11, [1.25, 0, 0, 1.25]), box(8, 5, 15, 11, [0, 1.25, 1.25, 0])]
    add('belt', 'strip', *rails(0, [r for s in strap for r in moored(s, buckle)]), *shell(1, buckle), tongue, pivots=[(8, 8)],
        solid=(*plates(0, *[p for s in strap for p in behind(s, buckle)]), *plates(1, cut(buckle, box(6, 5, 10, 7.25, .5), box(6, 8.75, 10, 11, .5)))))


def around(add):
    post = pen((8, 8.5), (8, 14.25)), pen((5.75, 14.25), (10.25, 14.25))
    head, roof = poly([(4.25, 3.75), (11.75, 3.75), (10.25, 9.25), (5.75, 9.25)], [.25, .25, .75, .75]), poly([(8, .75), (12.75, 4.25), (3.25, 4.25)], [.75, .5, .5])
    add('street-lamp', 'upright', *shell(0, head), *plates(0, roof), *post, solid=(*plates(0, *behind(head, box(3, 0, 13, 4.5, 0))), *plates(0, roof), *post))
    ball = disc(8, 8, 7)
    seams = [('Q', 0, 0, circle_arc(8-s*9.5, 8, 7, (1-s)*90-43, (1-s)*90+43)) for s in (1, -1)]
    stitch = [('G', 0, 0, [polar(c, 8, 5.75, a), polar(c, 8, 8.25, a)]) for c, f in ((-1.5, 0), (17.5, 180)) for a in (f-19, f+19)]
    add('baseball', 'disc', *shell(0, ball), *seams, *stitch)
    lobes = [disc(8, 4.5, 3.5), disc(4.5, 9, 3.5), disc(11.5, 9, 3.5)]
    clover = ease(join(*lobes, poly([(8, 4), (11, 9), (5, 9)], 0)), .25)
    stem = poly([(7, 8.5), (9, 8.5), (10.75, 15), (5.25, 15)], [.25, .25, .5, .5])
    add('club', 'upright', *shell(0, clover), *plates(0, stem), solid=plates(0, ease(join(clover, stem), .25)))
    bag, fall = box(3, 1.5, 13, 11.25, [1.5, 1.5, 3.5, 3.5]), round_((8, 4.25, .5), (8, 6.75, 1.5))
    tube = bend([(8, 10.5), (8, 14.25), (13.25, 14.25)], [0, 1.75, 0])
    add('blood-bag', 'upright', *shell(0, bag), *plates(0, fall), tube, solid=(*plates(0, cut(bag, fall)), tube))
    gem = poly([(8, .25), (15.75, 8), (8, 15.75), (.25, 8)], 1.75)
    core = poly([(8, 4.75), (11.25, 8), (8, 11.25), (4.75, 8)], .5)
    add('milestone', 'square', *shell(0, gem), *plates(1, core), pivots=[(8, 8)], solid=(*plates(0, cut(gem, core)), *plates(1)))
    lift, up = box(1.5, 1, 14.5, 15, 2.25), poly([(8, 3.5), (11.25, 7), (4.75, 7)], .5)
    down = turn(up, 180, (8, 8))
    add('elevator', 'square', *shell(0, lift), *plates(1, up, down), pivots=[(8, 8)], solid=(*plates(0, cut(lift, up, down)), *plates(1)))
    iron, hold = ease(common(disc(8, 10, 5.25), box(0, 0, 16, 14.75, 0)), 1), box(3.5, 1, 12.5, 9, [2.5, 2.5, 0, 0])
    add('kettlebell', 'upright', *shell(0, iron), *rails(0, moored(hold, iron)), solid=(*plates(0, iron), *rails(0, moored(hold, iron))))
    towers = [pen((x, 2), (x, 13.75)) for x in (4.25, 11.75)]
    deck, cable = pen((1.75, 11), (14.25, 11)), curve(0, circle_arc(8, 3, 3.75, 180, 90), circle_arc(8, 3, 3.75, 90, 0))
    stays = [curve(0, circle_arc(8+s*7.5, 3, 3.75, *a)) for s, a in ((-1, (0, 70)), (1, (180, 110)))]
    add('bridge', 'square', *towers, deck, cable, *stays)
    moon = ease(cut(disc(8, 8, 4.75), disc(10.75, 5.25, 4.75)), .5)
    add('eclipse', 'disc', ring_(8, 8, 7), *plates(1, moon), pivots=[(8, 8)], solid=(*plates(0, cut(disc(8, 8, 7), moon)), *plates(1)))
    pads = [box(x, 1.5, x+2.5, 14.5, [1.25, 1.25, .5, .5]) for x in (1.25, 6.75, 12.25)]
    fence = ease(join(*pads, bar((1.75, 6), (14.25, 6), PEN), bar((1.75, 10.75), (14.25, 10.75), PEN)), .25)
    add('fence', 'square', *plates(0, fence))
    house, sails = poly([(7, 8.75), (9, 8.75), (12, 15), (4, 15)], [.25, .25, .75, .75]), [pen((8-3.75, 5.75-3.75), (8+3.75, 5.75+3.75), part=1), pen((8+3.75, 5.75-3.75), (8-3.75, 5.75+3.75), part=1)]
    add('windmill', 'upright', *rails(0, moored(house)), *sails, pivots=[(8, 14.5), (8, 5.75)], solid=(*plates(0, house), *sails))
    roll = ease(cut(disc(8, 9.75, 7), disc(8, 15.75, 5.75), box(0, 13.25, 16, 20, 0)), .75)
    seams_ = [('G', 0, 0, [polar(8, 14, 4.75, a), polar(8, 14, 10, a)]) for a in (-66, -114)]
    add('croissant', 'square', *shell(0, roll), *seams_)
    wings = ease(join(*[disc(8+s*3.25, 5, 3.5) for s in (1, -1)], *[disc(8+s*2.75, 11.25, 3) for s in (1, -1)], box(5, 5, 11, 11, 0)), .5)
    trunk = pen((8, 4), (8, 12))
    add('butterfly', 'square', *shell(0, wings), trunk, solid=plates(0, *apart(ease(cut(wings, bar((8, -2), (8, 18))), .25))))
    hood, wheel = box(7.5, 8.25, 15, 14.25, [2.5, 2.5, 1.25, 1.25]), disc(11.25, 11.75, 1)
    wand = bend([(3.25, 14), (5, 1.75), (11.25, 1.75), (11.25, 9)], [0, 2.25, 3, 0]), pen((1.75, 14.25), (5, 14.25))
    add('vacuum', 'square', *shell(0, hood), *plates(0, wheel), *wand, solid=(*plates(0, cut(hood, wheel)), *wand))


def small(add):
    """What a reader named at 20 px and not at 12: fewer parts, each larger."""
    link = lean(ease(cut(box(-.5, 5.75, 16.5, 10.25, 2.25), ribbon(chain(circle_arc(2, 9.5, 2.5, 360-90, 360-LEVEL), circle_arc(6, 6.5, 2.5, 180-LEVEL, LEVEL), circle_arc(10, 9.5, 2.5, 180+LEVEL, 360-LEVEL), circle_arc(14, 6.5, 2.5, 180-LEVEL, 90)), AIR)), .25))
    buns = [turn(ease(cut(box(2.25, 1.75, 13.75, 14.25, 5), box(-1, 5, 17, 16, 0)), .5), a+45, (8, 8)) for a in (0, 180)]
    add('hot-dog', 'diagonal', *plates(0, *buns), *plates(1, link), pivots=[(8, 8)])
    tiles = [box(x, y, x+4, y+4, .75) for x, y in ((6, 3), (1, 8), (6, 8), (11, 8))]
    add('tetromino', 'square', *plates(0, *tiles))
    bone, pips = lean(box(3.5, 1, 12.5, 15, 2)), [lean(disc(x, y, 1)) for x, y in ((6.75, 4.25), (9.25, 5.5), (8, 11.25))]
    split = leaned(0, (4.5, 8), (11.5, 8))
    add('domino', 'diagonal', *shell(0, bone), split, *plates(1, *pips), solid=(*plates(0, *engraved(cut(bone, *pips), split)), *plates(1)))
    can = poly([(5, 1), (11, 1), (12.75, 3.5), (12.75, 12.5), (11, 15), (5, 15), (3.25, 12.5), (3.25, 3.5)], [.5, .5, 1, 1, .5, .5, 1, 1])
    lid, wave = pen((4, 4.25), (12, 4.25)), ('U', 0, 0, chain(circle_arc(6, 11, 2.5, 180+LEVEL, 360-LEVEL), circle_arc(10, 8, 2.5, 180-LEVEL, LEVEL)))
    add('soda-can', 'upright', *shell(0, can), lid, wave, solid=plates(0, *engraved(can, lid, wave)))
    rise, fall = box(1.5, 4, 6.5, 11.5, 1), box(9.5, 5.25, 14.5, 12.5, 1)
    wicks = [pen((4, 1.75), (4, 4.5)), pen((4, 11), (4, 14.25))], [pen((12, 1.75), (12, 5.5)), pen((12, 12), (12, 14.25))]
    add('chart-candles', 'square', *shell(0, rise), *wicks[0], *plates(1, fall), *[(k, 1, s, p) for k, _, s, p in wicks[1]], pivots=[(8, 8)])
    spine, teeth = box(1, 2, 15, 6.75, 2), [pen((x, 6), (x, 13.75)) for x in (1.75, 4.875, 8, 11.125, 14.25)]
    add('comb', 'square', *shell(0, spine), *teeth, solid=(*plates(0, spine), *teeth))
    case, grip = box(2.25, 5.5, 13.75, 13.75, 2), bend([(5.75, 6), (5.75, 1.75), (10.25, 1.75), (10.25, 6)], [0, 1, 1, 0], 1)
    ribs, feet = [pen((x, 8.25), (x, 11)) for x in (6.25, 9.75)], [pen((x, 13.5), (x, 14.25)) for x in (5, 11)]
    add('luggage', 'upright', *shell(0, case), grip, *ribs, *feet, solid=(*plates(0, *engraved(case, *ribs)), grip, *feet))
    # Circles of 4 that hand the line to each other: half a unit off the axis.
    rise = sqrt(4*4**2-1)
    lead = degrees(atan2(.5, rise/2))
    strands = [('U', 0, 0, chain(circle_arc(8+s*.5, 8-rise, 4, 90+s*65, 90+s*lead), circle_arc(8-s*.5, 8, 4, -90+s*lead, -90+s*(180-lead)),
                             circle_arc(8+s*.5, 8+rise, 4, -90-s*lead, -90-s*65))) for s in (1, -1)]
    rung = pen((5.25, 8), (10.75, 8))
    add('dna', 'upright', *strands, rung)
    port = poly([(1.25, 2), (14.75, 2), (14.75, 11.5), (11.75, 11.5), (11.75, 14.25), (4.25, 14.25), (4.25, 11.5), (1.25, 11.5)], [1.75, 1.75, 1, .5, 1, 1, .5, 1])
    pins = [pen((x, 2.75), (x, 6)) for x in (5, 8, 11)]
    add('ethernet', 'square', *shell(0, port), *pins, solid=plates(0, *engraved(port, *pins)))
    cuffs = [ring_(8+s*3.5, 8-s*3.5, 3.5, i) for i, s in enumerate((-1, 1))]
    locks = [lean(box(6, 8-s*2.5-1, 10, 8-s*2.5+1.25, .5)) for s in (1, -1)]
    add('handcuffs', 'diagonal', *cuffs, *plates(0, *locks), leaned(0, (8, 5), (8, 11)), solid=(*rails(0, [r for s in (-1, 1) for r in moored(disc(8+s*3.5, 8-s*3.5, 3.5))]), *plates(0, *locks), leaned(0, (8, 5), (8, 11))))
    ball = disc(8, 8, 7)
    seams = [('Q', 0, 0, spin(circle_arc(*c, r, a, b), t)) for t in (0, 120, 240) for c, r, a, b in ((polar(8, 8, 6, -26), 6, 154, 217), ((15.5, 4.25), 5.5, 128, 205))]
    add('volleyball', 'disc', *shell(0, ball), *seams)
    steps = poly([(1, 6.75), (5, 6.75), (5, 2), (11, 2), (11, 8.75), (15, 8.75), (15, 14), (1, 14)], [.75, 0, .75, .75, 0, .75, .75, .75])
    risers = [pen((x, y), (x, 13.25)) for x, y in ((5.75, 7.5), (10.25, 9.5))]
    add('podium', 'square', *shell(0, ease(steps, .25)), *risers, solid=plates(0, *engraved(ease(steps, .25), *[pen((x, 0), (x, 16)) for x in (5.25, 10.75)])))
    x, bars_ = 1, []
    for i, w in enumerate((1.5, 1, 1.5, 1, 2, 1)):
        bars_.append(box(x, 2.25, x+w, 13.75, .25))
        x += w+1.2
    add('barcode', 'square', *plates(0, *bars_))
    pot = box(3.5, 4.5, 11.75, 14, [3.75, 3.75, 3, 3])
    ear, spout = ('U', 0, 0, circle_arc(3.75, 9, 2, 90, 270)), bend([(11, 11.25), (13, 10), (14.25, 5.75)], [0, 1, 0])
    add('teapot', 'square', *shell(0, pot), ear, spout, pen((7.625, 2.75), (7.625, 5)), solid=(*plates(0, pot), ear, spout, pen((7.625, 2.75), (7.625, 5))))
    hub = 8, 5.75
    blades = [turn(round_((8, .5, .5), (8, 4.25, 1)), a, hub) for a in (30, 150, 270)]
    add('wind-turbine', 'square', *plates(1, ease(join(disc(*hub, 1.25), *blades))), pen((8, 7.5), (8, 14.25)), pivots=[(8, 15), hub])


def roomy(add):
    """Drawings whose small cells closed to grey: fewer cells, each larger."""
    corners = (1, 1), (9, 1), (1, 9)
    finders = [box(x, y, x+6, y+6, 1.25) for x, y in corners]
    dots = [box(x, y, x+2.5, y+2.5, .5) for x, y in ((9, 9), (12.5, 12.5), (12.5, 9))]
    add('qr-code', 'square', *[p for q in finders for p in shell(0, q)], *plates(1, *dots), pivots=[(8, 8)],
        solid=(*plates(0, *[cut(q, box(x+2, y+2, x+4, y+4, .25)) for q, (x, y) in zip(finders, corners)]), *plates(1)))
    stops = [disc(3.25, y, 1.75) for y in (4, 12)]
    add('timeline', 'square', pen((3.25, 1.75), (3.25, 14.25)), *plates(1, *stops), pen((7.75, 4), (14.25, 4)), pen((7.75, 12), (12, 12)), pivots=[(3.25, 8)])
    yoke = ease(cut(box(1.5, 1.25, 14.5, 14.75, [6.5, 6.5, .5, .5]), box(6, 7.75, 10, 17, [2, 2, 0, 0])), .25)
    poles = [pen((x, 10.75), (x+3, 10.75)) for x in (2.25, 10.75)]
    add('magnet', 'square', *shell(0, yoke), *poles, solid=plates(0, *engraved(yoke, *poles)))
    stove, glass, knobs = box(1.5, 1, 14.5, 15, 2), box(4, 7.25, 12, 12.5, 1), [disc(x, 4.5, .75) for x in (5, 8, 11)]
    add('oven', 'square', *shell(0, stove), *plates(0, *knobs), *plates(1, glass), pivots=[(8, 8)], solid=(*plates(0, cut(stove, glass, *knobs)), *plates(1)))
    desk, screen = box(2.25, 1, 13.75, 15, 2), box(4.75, 3.5, 11.25, 6, .5)
    keys = [disc(x, y, 1) for x in (5.75, 10.25) for y in (8.5, 11.5)]
    add('calculator', 'upright', *shell(0, desk), *plates(0, screen), *plates(1, *keys), pivots=[(8, 8)], solid=(*plates(0, cut(desk, screen, *keys)), *plates(1)))
    vessel, grip = box(2.5, 5.75, 13.5, 14.75, [.25, .25, 3, 3]), bend([(5.75, 5), (5.75, 2), (10.25, 2), (10.25, 5)], [0, 1.25, 1.25, 0], 1)
    brim = pen((1.75, 5.75), (14.25, 5.75), part=1)
    add('pot', 'square', *shell(0, vessel), brim, grip, pivots=[(8, 15)], solid=(*plates(0, vessel), brim, grip))
    cover = box(2.25, 1, 13.75, 15, [2.5, .75, .75, 2.5])
    foot = ('U', 0, 0, chain(line((13, 11), (4.75, 11)), circle_arc(4.75, 12.75, 1.75, 270, 180)))
    add('book', 'upright', *shell(0, cover), foot, solid=plates(0, *engraved(cover, pen((3.5, 11.5), (15, 11.5)))))
    pie = ease(cut(disc(7.75, 8.25, 6.75), box(7.75, 0, 16, 8.25, 0)), .5)
    slice_ = ease(common(disc(9.25, 6.75, 5.75), box(9.25, 0, 16, 6.75, 0)), .5)
    add('chart-pie', 'disc', *shell(0, pie), *plates(1, slice_), pivots=[(8, 8), (9.25, 6.75)], solid=(*plates(0, pie), *plates(1, slice_)))
    sweet, stick = disc(8, 6.25, 5.25), pen((8, 11), (8, 14.25))
    swirl = ('Q', 0, 0, spin(chain(circle_arc(8, 4, 2.25, 270, 90), circle_arc(8, 8.5, 2.25, 270, 450)), 45, (8, 6.25)))
    add('lollipop', 'upright', *shell(0, sweet), swirl, stick, solid=(*plates(0, *engraved(sweet, swirl)), stick))
    rows_ = (2, ((1, 6.5), (7.5, 15))), (6.25, ((1, 4), (5, 11), (12, 15))), (10.5, ((1, 8.5), (9.5, 15)))
    add('bricks', 'square', *plates(0, *[box(a, y, b, y+3.25, .5) for y, r in rows_ for a, b in r]))
    knot, blade = poly([(5.25, 1), (10.75, 1), (9.5, 4.75), (6.5, 4.75)], .5), poly([(6.5, 5.5), (9.5, 5.5), (11.75, 11.75), (8, 15.5), (4.25, 11.75)], [.25, .25, .75, .75, .75])
    add('tie', 'upright', *plates(1, knot), *shell(0, blade), pivots=[(8, 2)], solid=(*plates(1, knot), *plates(0, blade)))
    lanes = [box(x, y, x+w, y+3, 1.5) for x, y, w in ((1, 1.75, 7.5), (4.25, 6.5, 7.5), (8.5, 11.25, 6.5))]
    add('roadmap', 'square', *plates(0, *lanes))


def draw(add):
    for part in (fare, gear, wear, around, small, roomy):
        part(add)
