"""Objects that a reader took for something else, drawn again round the one part
that names them: the peel of a banana, the stitches of a ball, the teeth of a saw.
"""
from math import atan2, degrees, pi, sqrt

from icon_cut import (AIR, PEN, apart, arc, bar, box, common, cut, disc, ease, grow, join, oval, pen, plates, poly, rails,
                      ribbon, round_, shell, turn)
from icon_geom import chain, circle_arc, fillet_chain, line, polar, spin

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
    dough, hole = ease(cut(disc(8, 8, 7), disc(14, 2.75, 3)), .5), disc(8, 8, 2)
    crumbs = [(lambda c, t: bar(polar(*c, 1, t), polar(*c, 1, t+180)))(polar(8, 8, 4, a), a+90) for a in (45, 125, 205)]
    add('donut', 'disc', *shell(0, dough), ring_(8, 8, 2.5), *plates(1, *crumbs), solid=(*plates(0, cut(dough, hole, *crumbs)), *plates(1)))
    tub, puff = poly([(2.25, 6.75), (13.75, 6.75), (12, 15), (4, 15)], [.5, .5, 1, 1]), cloud((3.75, 5, 2), (6.5, 3.25, 2), (10, 3, 2), (12.25, 5, 2), nick=.25)
    folds = poly([(5.5, 7.5), (7.25, 7.5), (7.25, 14.25), (6, 14.25)], .25), poly([(8.75, 7.5), (10.5, 7.5), (10, 14.25), (8.75, 14.25)], .25)
    add('popcorn', 'upright', *shell(0, tub), *plates(0, *folds), *rails(1, moored(puff, tub)), pivots=[(8, 14.5), (8, 6)],
        solid=(*plates(0, *apart(ease(cut(tub, bar((5.75, 5), (6.25, 17)), bar((10.25, 5), (9.75, 17))), .25))), *plates(1, *behind(puff, tub))))
    chop, eye, fat = round_((5.5, 5.75, 4.5), (11.25, 7, 3.75), (8.5, 10.25, 4.75)), disc(6.25, 6.25, 1.5), arc(7, 6, 5, 25, 80)
    add('steak', 'square', *shell(0, chop), *plates(0, eye, fat), solid=plates(0, cut(chop, eye, fat)))
    half = lambda r, y: common(disc(9, 4.5, r), box(-1, y+.5, 19, 17, 0))
    rind, pips = turn(ease(cut(half(7.75, 4), half(6.25, 3)), .5), -30), [turn(disc(x, y, .75), -30) for x, y in ((7, 6.25), (11, 6.25), (9, 8))]
    flesh = turn(ease(half(5.25, 4), .5), -30)
    add('watermelon', 'square', *plates(0, rind, cut(flesh, *pips)))
    teat, collar = ease(common(join(disc(8, 2.25, 1.25), disc(8, 5.75, 2.5)), box(0, 0, 16, 5.75, 0)), .5), pen((3.75, 6.25), (12.25, 6.25))
    bottle, marks = box(3.5, 6, 12.5, 15, [.25, .25, 2.75, 2.75]), [bar((8.75, 9.75), (11.5, 9.75)), bar((8.75, 12), (11.5, 12))]
    add('baby-bottle', 'upright', *rails(0, moored(bottle, box(3, 5.5, 13, 7, 0))), *plates(0, *marks), collar, *plates(1, teat), pivots=[(8, 15)], solid=(*plates(0, cut(box(3.5, 6.75, 12.5, 15, [.25, .25, 2.75, 2.75]), *marks)), collar, *plates(1, teat)))


    face = oval(8, 6, 7, 11, 2)
    roll = oval(8, 6, 7, 11, 2, 4.25)
    rice, filling = grow(face, -1), oval(8, 6, 2, 3, .5)
    lean_ = degrees(atan2(sqrt(9*9-5*5), 5))
    rim = ('U', 0, 0, chain(circle_arc(13, 6, 1.25, 0, lean_), circle_arc(8, 6-sqrt(9*9-5*5), 10.25, lean_, 180-lean_), circle_arc(3, 6, 1.25, 180-lean_, 180)))
    add('sushi', 'square', *shell(0, roll), rim, *plates(1, filling), pivots=[(8, 8)], solid=(*plates(0, cut(roll, rice)), *plates(1, filling)))
    bars = [poly([(x+1, y), (x+5.5, y), (x+6.5, y+5), (x, y+5)], .75) for x, y in ((4.75, 2.25), (1, 8.25), (8.5, 8.25))]
    add('gold-bar', 'square', *plates(1, bars[0]), *plates(0, *bars[1:]), pivots=[(8, 13), (8, 7)])


def gear(add):
    grip = box(1, 3.5, 7, 12.5, 2.25)
    blade = poly([(6, 4), (15, 6), (15, 8.25), (13.5, 10.5), (12, 8.75), (10.5, 11.25), (9, 9.25), (7.5, 11.75), (6, 11.75)], [0, 1, .25, .25, .25, .25, .25, .25, 0])
    add('saw', 'square', *shell(0, grip), *plates(0, *[ease(cut(blade, box(0, 0, 6.25, 16, 0)), .25)]), solid=plates(0, ease(join(cut(grip, box(3.25, 6, 4.75, 10, .5)), blade), .25)))
    haft, tip = lean(box(5, -.75, 11, 6.75, 1.25)), lean(poly([(6, 13.25), (10, 13.25), (9.25, 16.5), (6.75, 16.5)], .5))
    shank = leaned(0, (8, 6), (8, 14.5))
    add('screwdriver', 'diagonal', *shell(0, haft), shank, *plates(0, tip), solid=(*plates(0, haft), shank, *plates(0, tip)))
    slab, sheet = box(1, 6, 15, 10, .75), bend([(4.25, 7), (4.25, 1.75), (11.75, 1.75), (11.75, 7)], [0, .25, .25, 0], 1)
    strips = [pen((x, 9.5), (x, 14.25), part=2) for x in (3.5, 6.5, 9.5, 12.5)]
    add('shredder', 'square', *plates(0, slab), sheet, *strips, pivots=[(8, 8)])
    tank = box(5.5, 5.5, 13.5, 15, [3.25, 3.25, 1.25, 1.25])
    lever = pen((9.5, 6), (9.5, 3.5)), bend([(13.5, 2), (9.5, 3.5), (2.75, 3.5), (2.75, 9)], [0, .5, 2.5, 0])
    horn = poly([(2, 8.25), (3.5, 8.25), (4.5, 12), (1, 12)], [.25, .25, .5, .5])
    add('extinguisher', 'upright', *shell(0, tank), *lever, *plates(0, horn), solid=(*plates(0, tank), *lever, *plates(0, horn)))
    bus, link = lean(box(5.75, 4.25, 10.25, 8.25, 1)), leaned(0, (4, 6.25), (12, 6.25))
    wings = [lean(box(x, 3.5, x+3.75, 9, .5)) for x in (1, 11.25)]
    waves = [('U', 1, 0, spin(circle_arc(8, 8.25, r, 50, 130), 45)) for r in (3.25, 5.5)]
    add('satellite', 'diagonal', *plates(0, bus, *wings), link, *waves, pivots=[(8, 8)])
    jug = poly([(1, 3), (10.75, 3), (11.75, 12.5), (2.75, 12.5), (3.5, 6)], [.5, .75, 1, 1, .75])
    grip, plate, knob = bend([(11, 4.5), (14.25, 4.5), (14.25, 10), (11.5, 10)], [0, 1.75, 1.75, 0], 1), pen((2.25, 14.25), (12.25, 14.25)), pen((7.25, 1.75), (7.25, 3.5), part=1)
    add('kettle', 'square', plate, *shell(1, jug), grip, knob, pivots=[(8, 14.25), (8, 8)], solid=(plate, *plates(1, jug), grip, knob))
    jug, motor, dial = poly([(3.75, 1), (12.25, 1), (11, 10), (5, 10)], .75), box(3.5, 11, 12.5, 15, 1), disc(8, 13, .75)
    level = pen((8, 4.75), (10.75, 4.75))
    add('blender', 'upright', *shell(0, jug), *plates(0, cut(motor, dial)), level, solid=plates(0, *engraved(jug, pen((8, 4.75), (13, 4.75))), cut(motor, dial)))
    wedge = common(poly([(9, 4), (6.5, 4), (0, .5), (0, 12.5), (6.5, 9), (9, 9)], 0), disc(9.5, 6.5, 7))
    add('axe', 'diagonal', *plates(0, lean(ease(cut(wedge, disc(6.25, .25, 3.5), disc(6.25, 12.75, 3.5)), .5))), leaned(0, (9, 2), (9, 15.75)))
    hairs, stick = [turn(bar((8.75+2.5*i, 5.5), (8.75+2.5*i, 8.75)), -45) for i in range(3)], leaned(0, (.5, 10.25), (15.5, 10.25), angle=-45)
    add('toothbrush', 'square', stick, *plates(0, *hairs))


def wear(add):
    sack = box(2.25, 4, 13.75, 15, [4.5, 4.5, 2.25, 2.25])
    handle = bend([(5.25, 5), (5.25, 1.75), (10.75, 1.75), (10.75, 5)], [0, 1.5, 1.5, 0])
    flap = pen((3, 10), (13, 10)), pen((8, 10), (8, 12))
    add('backpack', 'upright', *shell(0, sack), handle, *flap, solid=(*shell(0, sack), handle, *[('G', 0, 0, p[3]) for p in flap]))
    bib = poly([(5, 4.5), (11, 4.5), (11, 7.5), (13, 9), (12.25, 15), (3.75, 15), (3, 9), (5, 7.5)], [.5, .5, .5, .5, 1.25, 1.25, .5, .5])
    loop, pouch = bend([(5.75, 5.25), (5.75, 1.75), (10.25, 1.75), (10.25, 5.25)], [0, 2.25, 2.25, 0]), pen((6.25, 11.25), (9.75, 11.25))
    ties = [pen((8+s*6.25, 8.25), (8+s*4.25, 9.25)) for s in (1, -1)]
    add('apron', 'square', *shell(0, bib), loop, *ties, pouch, pivots=[(8, 2)], solid=(*plates(0, *engraved(bib, pouch)), loop, *ties))
    buckle, tongue = box(1, 2.75, 8.5, 13.25, 1.75), pen((3.75, 8), (7.75, 8), part=1)
    strap = cut(box(9.25, 4.75, 15, 11.25, [.5, 3, 3, .5]), disc(12, 8, .75))
    add('belt', 'square', *plates(0, strap), *shell(1, buckle), tongue, pivots=[(8, 8)],
        solid=(*plates(0, strap), *plates(1, cut(buckle, box(3, 5, 6.5, 7.25, .5), box(3, 8.75, 6.5, 11, .5)))))


def rides(add):
    wheels = [ring_(8+s*3.75, 10.75, 3.5) for s in (-1, 1)]
    frame = bend([(4.25, 10.75), (6, 5.75), (10.25, 5.75), (11.75, 10.75)], [0, .5, .5, 0]), bend([(10.25, 5.75), (9.25, 2.75), (11.25, 2.75)], [0, .25, 0])
    add('bike', 'tray', *wheels, *frame, solid=(*[('E', 0, 0, [(8+s*3.75, 10.75), (3.5, 3.5), (0, 2*pi)]) for s in (-1, 1)], *frame))


def around(add):
    post = bend([(4.75, 14.25), (4.75, 1.75), (10, 1.75)], [0, 3.5, 0]), pen((2.75, 14.25), (6.75, 14.25))
    add('street-lamp', 'upright', *post, *plates(0, ease(common(disc(11.25, 4.25, 3.5), box(0, 1, 16, 4.25, 0)), .5)), pivots=[(4.75, 15)])
    ball = disc(8, 8, 7)
    # One seam seen from the side: two of them leave no room for their stitches.
    seams = [('Q', 0, 0, spin(circle_arc(-.5, 8, 8, -43.5, 43.5), -35))]
    stitch = [('G', 0, 0, spin([polar(-.5, 8, r, a) for r in (6.5, 9.5)], -35)) for a in (-26, 0, 26)]
    add('baseball', 'disc', *shell(0, ball), *seams, *stitch)
    lobes = [disc(8, 4.5, 3.5), disc(4.5, 9, 3.5), disc(11.5, 9, 3.5)]
    clover = ease(join(*lobes, poly([(8, 4), (11, 9), (5, 9)], 0), poly([(6.5, 8.5), (9.5, 8.5), (11, 15), (5, 15)], 0)), .5)
    add('club', 'upright', *shell(0, clover))
    bag, level = box(3, 1, 13, 11, [2, 2, 3.5, 3.5]), ease(box(4.5, 6, 11.5, 9.5, [0, 0, 2, 2]), .25)
    tube = bend([(8, 10.5), (8, 14.25), (12.25, 14.25)], [0, 1.75, 0])
    add('blood-bag', 'upright', *shell(0, bag), *plates(0, level), tube, solid=(*plates(0, *apart(ease(cut(bag, bar((0, 5.75), (16, 5.75))), .25))), tube))
    gem = poly([(8, .25), (15.75, 8), (8, 15.75), (.25, 8)], 1.75)
    core = poly([(8, 4.75), (11.25, 8), (8, 11.25), (4.75, 8)], .5)
    add('milestone', 'square', *shell(0, gem), *plates(1, core), pivots=[(8, 8)], solid=(*plates(0, cut(gem, core)), *plates(1)))
    lift, up = box(1.5, 1, 14.5, 15, 2.25), poly([(8, 3.5), (11.25, 7), (4.75, 7)], .5)
    down = turn(up, 180, (8, 8))
    add('elevator', 'square', *shell(0, lift), *plates(1, up, down), pivots=[(8, 8)], solid=(*plates(0, cut(lift, up, down)), *plates(1)))
    iron, hold = ease(common(disc(8, 10, 5.25), box(0, 0, 16, 14.75, 0)), 1), box(3.5, 1, 12.5, 9, [2.5, 2.5, 0, 0])
    add('kettlebell', 'upright', *shell(0, iron), *rails(0, moored(hold, iron)), solid=(*plates(0, iron), *rails(0, moored(hold, iron))))
    towers, deck = [pen((x, 2.5), (x, 14.25)) for x in (3.5, 12.5)], pen((1.75, 10.75), (14.25, 10.75))
    add('bridge', 'square', *towers, deck, curve(0, circle_arc(8, 1.75, 5, 154, 26)))
    moon = ease(cut(disc(8, 8, 4.75), disc(10.75, 5.25, 4.75)), .5)
    add('eclipse', 'disc', ring_(8, 8, 7), *plates(1, moon), pivots=[(8, 8)], solid=(*plates(0, cut(disc(8, 8, 7), moon)), *plates(1)))
    pads, laths = [box(x, 1.5, x+3, 14.5, [1.5, 1.5, .5, .5]) for x in (1, 6.5, 12)], [pen((3, y), (13, y)) for y in (6, 11)]
    add('fence', 'square', *plates(0, *pads), *laths)
    house = ease(cut(poly([(8, 8.5), (11.75, 12.25), (12.25, 15), (3.75, 15), (4.25, 12.25)], [.25, .5, .75, .75, .5]), box(7, 12, 9, 17, [1, 1, 0, 0])), .25)
    sails = [pen((8-s*4.25, 1.75), (8+s*4.25, 10.25), part=1) for s in (1, -1)]
    add('windmill', 'upright', *plates(0, house), *sails, pivots=[(8, 14.5), (8, 6)])
    roll = ease(cut(disc(8, 9.75, 7), disc(8, 15.75, 5.75), box(0, 13.25, 16, 20, 0)), .75)
    seams_ = [('G', 0, 0, [polar(8, 14, 4.75, a), polar(8, 14, 10, a)]) for a in (-66, -114)]
    add('croissant', 'square', *shell(0, roll), *seams_)
    wings = ease(join(*[disc(8+s*3.25, 5, 3.5) for s in (1, -1)], *[disc(8+s*2.75, 11.25, 3) for s in (1, -1)], box(5, 5, 11, 11, 0)), .5)
    trunk = pen((8, 4), (8, 12))
    add('butterfly', 'square', *shell(0, wings), trunk, solid=plates(0, *apart(ease(cut(wings, bar((8, -2), (8, 18))), .25))))
    hood, wheel = box(7.25, 7.25, 15, 15, [3.5, 3.5, 1, 1]), disc(11.25, 11.25, 1)
    wand = bend([(3, 14), (4.25, 1.75), (11.25, 1.75), (11.25, 8)], [0, 2.25, 3, 0]), pen((1.75, 14.25), (5, 14.25))
    add('vacuum', 'square', *shell(0, hood), *plates(0, wheel), *wand, solid=(*plates(0, cut(hood, wheel)), *wand))


def small(add):
    """What a reader named at 20 px and not at 12: fewer parts, each larger."""
    link, bun = box(0, 5.75, 16, 10.25, 2.25), box(2, 2.25, 14, 13.75, 4.5)
    sauce = ribbon(chain(circle_arc(5.6, 8.9, 1.5, 180+LEVEL, 360-LEVEL), circle_arc(8, 7.1, 1.5, 180-LEVEL, LEVEL), circle_arc(10.4, 8.9, 1.5, 180+LEVEL, 360-LEVEL)))
    halves = apart(ease(cut(bun, box(-1, 4.75, 17, 11.25, 0)), .5))
    add('hot-dog', 'square', *plates(0, *[turn(h, -45) for h in halves]), *plates(1, turn(cut(link, sauce), -45)), pivots=[(8, 8)])
    tiles = [box(x, y, x+4, y+4, .75) for x, y in ((6, 3.25), (11, 3.25), (1, 8.25), (6, 8.25))]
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
    spine, teeth = box(1, 2.75, 15, 6.5, [1.25, 1.75, 1.75, .25]), [pen((x, 6), (x, 13)) for x in (1.75, 4.5, 7.25, 10)]
    add('comb', 'square', *plates(0, spine), *teeth)
    case, grip = box(2.5, 5, 13.5, 14, 2), bend([(5.75, 5.75), (5.75, 1.75), (10.25, 1.75), (10.25, 5.75)], [0, 1, 1, 0], 1)
    strap_, feet = pen((5.75, 9.5), (10.25, 9.5)), [pen((x, 13.5), (x, 14.25)) for x in (5, 11)]
    add('luggage', 'upright', *shell(0, case), grip, strap_, *feet, solid=(*plates(0, *engraved(case, strap_)), grip, *feet))
    # Two strands that cross once, with a rung in each half.
    strands = [curve(0, fillet_chain([(8-s*4.25, 1.75), (8-s*4.25, 5.25), (8+s*4.25, 10.75), (8+s*4.25, 14.25)], [0, 3.25, 3.25, 0])) for s in (1, -1)]
    add('dna', 'upright', *strands, *[pen((3.75, y), (12.25, y)) for y in (4, 12)])
    port = poly([(1.25, 2), (14.75, 2), (14.75, 11.5), (11.75, 11.5), (11.75, 14.25), (4.25, 14.25), (4.25, 11.5), (1.25, 11.5)], [1.75, 1.75, 1, .5, 1, 1, .5, 1])
    pins = [pen((x, 2.75), (x, 6)) for x in (5, 8, 11)]
    add('ethernet', 'square', *shell(0, port), *pins, solid=plates(0, *engraved(port, *pins)))
    cuffs = [ring_(8+s*3.5, 8-s*3.5, 3.5, i) for i, s in enumerate((-1, 1))]
    locks = [lean(box(6, 8-s*2.5-1, 10, 8-s*2.5+1.25, .5)) for s in (1, -1)]
    add('handcuffs', 'diagonal', *cuffs, *plates(0, *locks), leaned(0, (8, 5), (8, 11)), solid=(*rails(0, [r for s in (-1, 1) for r in moored(disc(8+s*3.5, 8-s*3.5, 3.5))]), *plates(0, *locks), leaned(0, (8, 5), (8, 11))))
    ball = disc(8, 8, 7)
    seams = [('Q', 0, 0, spin(circle_arc(*c, r, a, b), t)) for t in (0, 120, 240) for c, r, a, b in ((polar(8, 8, 6, -26), 6, 154, 209),)]
    add('volleyball', 'disc', *shell(0, ball), *seams)
    steps = poly([(1, 6.75), (5, 6.75), (5, 2), (11, 2), (11, 8.75), (15, 8.75), (15, 14), (1, 14)], [.75, 0, .75, .75, 0, .75, .75, .75])
    risers = [pen((x, y), (x, 13.25)) for x, y in ((5.75, 7.5), (10.25, 9.5))]
    add('podium', 'square', *shell(0, ease(steps, .25)), *risers, solid=plates(0, *engraved(ease(steps, .25), *[pen((x, 0), (x, 16)) for x in (5.25, 10.75)])))
    x, bars_ = 1, []
    for i, w in enumerate((1.5, 1.5, 3, 1.5, 1.5)):
        bars_.append(bar((x+w/2, 2.25), (x+w/2, 13.75)) if w == PEN else box(x, 2.25, x+w, 13.75, .75))
        x += w+1.25
    add('barcode', 'square', *plates(0, *bars_))
    pot = box(3.5, 4.5, 11.75, 14, [3.75, 3.75, 3, 3])
    ear, spout = ('U', 0, 0, circle_arc(3.75, 9, 2, 90, 270)), bend([(11, 11.25), (13, 10), (14.25, 5.75)], [0, 1, 0])
    add('teapot', 'square', *shell(0, pot), ear, spout, pen((7.625, 2.75), (7.625, 5)), solid=(*plates(0, pot), ear, spout, pen((7.625, 2.75), (7.625, 5))))
    hub, base = (8, 6.5), (pen((8, 6.5), (8, 14.25)), pen((5.75, 14.25), (10.25, 14.25)))
    blades = [turn(round_((8, 1, .75), (8, 5, 1.25)), a, hub) for a in (0, 120, 240)]
    add('wind-turbine', 'square', *plates(1, ease(join(disc(*hub, 1.5), *blades), .25)), *base, pivots=[(8, 15), hub])


def roomy(add):
    """Drawings whose small cells closed to grey: fewer cells, each larger."""
    corners = (1, 1), (9, 1), (1, 9)
    finders = [box(x, y, x+6, y+6, 1.25) for x, y in corners]
    dots = [box(x, y, x+2.5, y+2.5, .5) for x, y in ((9, 9), (12.5, 12.5), (12.5, 9))]
    add('qr-code', 'square', *[p for q in finders for p in shell(0, q)], *plates(1, *dots), pivots=[(8, 8)],
        solid=(*plates(0, *[cut(q, box(x+2, y+2, x+4, y+4, .25)) for q, (x, y) in zip(finders, corners)]), *plates(1)))
    stops = [disc(3.25, y, 2) for y in (4, 12)]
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
    cover, ribbon_ = box(2.25, 1, 13.75, 15, [2.5, .75, .75, 2.5]), poly([(8, 1.25), (11, 1.25), (11, 8), (9.5, 6.75), (8, 8)], .25)
    foot = ('U', 0, 0, chain(line((13, 11.25), (4.75, 11.25)), circle_arc(4.75, 12.75, 1.5, 270, 180)))
    add('book', 'upright', *shell(0, cover), foot, *plates(0, ribbon_), solid=plates(0, *engraved(cover, pen((3.5, 11.5), (15, 11.5)))))
    pie = ease(cut(disc(7.75, 8.25, 6.75), box(7.75, 0, 16, 8.25, 0)), .5)
    slice_ = ease(common(disc(9.25, 6.75, 5.75), box(9.25, 0, 16, 6.75, 0)), .5)
    add('chart-pie', 'disc', *shell(0, pie), *plates(1, slice_), pivots=[(8, 8), (9.25, 6.75)], solid=(*plates(0, pie), *plates(1, slice_)))
    sweet, stick = disc(8, 6.25, 5.25), pen((8, 11), (8, 14.25))
    swirl = 'U', 0, 0, circle_arc(8, 6.25, 2.25, 0, 250)
    add('lollipop', 'upright', *shell(0, sweet), swirl, stick, solid=(*plates(0, *engraved(sweet, swirl)), stick))
    rows_ = (2, ((1, 6.5), (7.5, 15))), (6.25, ((1, 4), (5, 11), (12, 15))), (10.5, ((1, 8.5), (9.5, 15)))
    add('bricks', 'square', *plates(0, *[box(a, y, b, y+3.25, .5) for y, r in rows_ for a, b in r]))
    knot, blade = poly([(5.25, 1), (10.75, 1), (9.5, 4.75), (6.5, 4.75)], .5), poly([(6.5, 5.5), (9.5, 5.5), (11, 11.75), (8, 15), (5, 11.75)], [.25, .25, .75, .75, .75])
    add('tie', 'upright', *plates(1, knot), *plates(0, blade), pivots=[(8, 2)])
    lanes = [box(x, y, x+w, y+3, 1.5) for x, y, w in ((1, 1.75, 7.5), (4.25, 6.5, 7.5), (8.5, 11.25, 6.5))]
    add('roadmap', 'square', *plates(0, *lanes))


def sparse(add):
    """Read at 20 px and grey at 12: one mark instead of three, or the same mark larger."""
    glow, caps, cords = box(1.5, 3, 14.5, 13, 4.5), [box(4.75, y, 11.25, y+2, .5) for y in (2.25, 11.75)], [pen((8, 1.5), (8, 3)), pen((8, 13), (8, 14.5))]
    wick = pen((8, 7), (8, 9))
    add('lantern', 'upright', *rails(0, moored(glow, *caps)), *plates(0, *caps), *cords, wick, pivots=[(8, 1.5)],
        solid=(*plates(0, ease(cut(join(glow, *caps), bar((8, 7), (8, 9))), .25)), *cords))
    cob, husk = box(4.25, 1, 11.75, 14, 3.75), poly([(1.5, 7), (8, 12.5), (14.5, 7), (13.25, 12.5), (10.5, 15), (5.5, 15), (2.75, 12.5)], [.75, .5, .75, 2, 2, 2, 2])
    grains = [disc(x, y, .75) for x in (6.75, 9.25) for y in (3.5, 6.25)]
    add('corn', 'upright', *plates(1, husk), *plates(0, *behind(cut(cob, *grains), husk)), pivots=[(8, 15), (8, 12)])
    ball = disc(8, 8, 7)
    eight, eyes = ease(join(disc(8, 5.75, 2.25), disc(8, 9.75, 2.75)), .25), [disc(8, 5.75, .75), disc(8, 9.75, 1.25)]
    add('billiard-ball', 'disc', *shell(0, ball), *plates(1, cut(eight, *eyes)), pivots=[(8, 8)], solid=(*plates(0, cut(ball, eight)), *plates(1, *eyes)))
    keys, marks = box(3.75, 1, 12.25, 15, 3), [disc(8, 5.25, 1.5), *[disc(x, y, .75) for x in (6.75, 9.25) for y in (9, 11.5)]]
    add('remote', 'upright', *shell(0, keys), *plates(1, *marks), pivots=[(8, 8)], solid=plates(0, cut(keys, *marks)))
    tower, lamp = poly([(5, 6.75), (11, 6.75), (12.5, 15), (3.5, 15)], [.25, .25, .75, .75]), box(5.5, 1, 10.5, 9, [2.5, 2.5, 0, 0])
    deck, band = pen((3.75, 6.75), (12.25, 6.75)), pen((5.25, 11), (10.75, 11))
    beams = [pen((x, 3.75), (x+1.5, 3.75), part=1) for x in (1.75, 12.75)]
    add('lighthouse', 'upright', *shell(0, tower), *rails(0, moored(lamp, tower)), deck, band, *beams, pivots=[(8, 15), (8, 3.75)],
        solid=(*plates(0, *apart(ease(cut(tower, box(0, 0, 16, 8.5, 0), bar((0, 11.25), (16, 11.25)))))), deck, *plates(0, ease(cut(lamp, box(0, 5, 16, 16, 0)))), *beams))
    urn, slip, tick = box(1, 9, 15, 15, 1.75), box(3.25, 1, 12.75, 11, 1.25), curve(1, fillet_chain([(6.25, 5.5), (7.5, 6.75), (9.75, 4.5)], .75))
    add('ballot', 'square', *shell(0, urn), *rails(0, moored(slip, urn)), tick, pivots=[(8, 15), (8, 5)], solid=(*plates(0, urn, *[p for q in behind(slip, urn) for p in engraved(q, tick)]), *plates(1)))
    slats = [pen((1.75, y), (10.25, y)) for y in (6.25, 9.5, 12.75)]
    add('blinds', 'square', *plates(0, box(1, 1, 15, 4, .75)), *slats, pen((13.25, 3.5), (13.25, 9), part=1), *plates(1, disc(13.25, 10.75, 1.75)), pivots=[(8, 2), (13.25, 3)])
    gems = [poly([(x, y-3.25), (x+3.25, y), (x, y+3.25), (x-3.25, y)], .75) for x, y in ((8, 3.75), (12.25, 8), (8, 12.25), (3.75, 8))]
    add('component', 'diagonal', *[r for i, p in enumerate(gems) for r in plates(i, p)])
    dy = sqrt(4.5**2-3**2)
    tube = round_((6, 3.25, 2.25), (9, 11.25-dy, -.75), (6, 11.25, 3.75), (3, 11.25-dy, -.75))
    marks = [pen((11.5, y), (13.75, y)) for y in (2.75, 6)]
    add('thermometer', 'square', *shell(0, tube), *plates(1, disc(6, 11.25, 1.25)), *marks, pivots=[(8, 8), (6, 11.25)],
        solid=(*plates(0, cut(tube, ease(join(disc(6, 11.25, 1.75), bar((6, 4), (6, 11)))))), *plates(1), *marks))
    case = poly([(5, 1), (11, 1), (13.75, 15), (2.25, 15)], [1.25, 1.25, 1, 1])
    add('metronome', 'upright', *shell(0, case), pen((3.75, 11.25), (12.25, 11.25)), pen((8, 11.25), (9.25, 5.5), part=1), pivots=[(8, 15)],
        solid=(*plates(0, *engraved(case, pen((0, 11.25), (16, 11.25)), pen((8, 11), (9.25, 5.5)))), *plates(1)))
    carton, gable = box(2.75, 5, 13.25, 15, [.25, .25, 1.5, 1.5]), poly([(5, 1), (11, 1), (11, 2.5), (13.25, 5.75), (2.75, 5.75), (5, 2.5)], .25)
    add('milk', 'upright', *rails(0, moored(carton, gable)), *plates(0, gable), solid=plates(0, gable, box(2.75, 6.75, 13.25, 15, [.25, .25, 1.5, 1.5])))
    tub, stem = poly([(3.5, 9.5), (12.5, 9.5), (11.5, 15), (4.5, 15)], [.5, .5, 1, 1]), pen((8, 9.5), (8, 6), part=1)
    sprout = [ease(common(disc(8+s*.25, 1.25+0, 5.25), disc(8+s*5.25, 6.25, 5.25)), .5) for s in (1, -1)]
    add('potted-plant', 'upright', *shell(0, tub), stem, *plates(1, *sprout), pivots=[(8, 15)], solid=(*plates(0, tub), stem, *plates(1, *sprout)))
    ball, lids, yawn = disc(8, 8, 7), [arc(8+s*3, 4.25, 2.5, 48, 132, PEN) for s in (-1, 1)], disc(8, 11, 1.25)
    add('sleepy', 'disc', *shell(0, ball), *plates(1, *lids, yawn), pivots=[(8, 8)], solid=(*plates(0, cut(ball, *lids, yawn)), *plates(1)))


def draw(add):
    for part in (fare, gear, wear, rides, around, small, roomy, sparse):
        part(add)
