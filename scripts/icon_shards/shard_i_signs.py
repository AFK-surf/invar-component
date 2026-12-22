"""Signs, editing, devices and buildings: the flat half of the fourth round.

Everything is cut from circles and lines. A sign that is only a line has one
drawing for both fills; a thing with a face fills it and cuts its marks out.
"""
from icon_cut import (AIR, PEN, apart, arc, bar, box, common, cut, disc, ease, first, grow, join, mirror, pen, plates, poly, rail, rails,
                      ribbon, round_, shell, sill, turn)
from icon_geom import circle_arc, fillet_chain, polar, spin

from .shard_e_world import bend, ring
from .shard_f_things import yielding
from .shard_g_tools import marked
from .shard_h_life import half, lean, lens


def plain(add, name, family, shape, **more):
    """One plate and nothing on it."""
    add(name, family, *shell(0, shape), solid=plates(0, shape), **more)


def signs(add):
    plain(add, 'pentagon', 'square', poly([polar(8, 8.75, 7.75, a) for a in range(-90, 270, 72)], 1.25))
    plain(add, 'trapezoid', 'tray', poly([(4.25, 2.5), (11.75, 2.5), (15.5, 13.5), (.5, 13.5)], [1, 1, 1.25, 1.25]))
    corners = [(7, .75), (15.25, 11.25), (9.75, 15), (.5, 11.75)]
    tomb = poly(corners, .75)
    add('pyramid', 'square', *shell(0, tomb), *plates(0, bar((7.25, 2.75), (9.75, 13.5))), solid=plates(0, *apart(ease(cut(poly(corners, 0), bar((6.6, -1), (10.1, 17)))))))
    add('equal', 'strip', pen((1.75, 5.25), (14.25, 5.25)), pen((1.75, 10.75), (14.25, 10.75)))
    add('omega', 'square', ('U', 0, 0, circle_arc(8, 7.5, 5.75, 118, 422)), pen((5.3, 12.58), (5.3, 14.25), (1.75, 14.25)), pen((10.7, 12.58), (10.7, 14.25), (14.25, 14.25)))
    add('radical', 'square', bend([(1.75, 8.75), (3.75, 8.75), (6.25, 13.75), (9, 2.5), (14.25, 2.5)], [0, .75, .5, .75, 0]))
    add('parentheses', 'square', ('U', 0, 0, circle_arc(10.75, 8, 8, 231, 129)), ('U', 1, 0, circle_arc(5.25, 8, 8, -51, 51)))
    add('angle', 'square', bend([(11.25, 2.25), (1.5, 13.25), (14.25, 13.25)], [0, .75, 0]), ('U', 1, 0, circle_arc(1.5, 13.25, 7.25, -48.45, 0)))
    one, two = box(1, 1, 10.5, 10.5, 2), box(5.5, 5.5, 15, 15, 2)
    plain(add, 'union', 'square', ease(join(one, two), .75))
    bite = ease(cut(one, box(5.75, 5.75, 17, 17, 1)), .75)
    gone = 'U', 1, 0, fillet_chain([(14.25, 9.5), (14.25, 14.25), (9.5, 14.25)], [0, 1.75, 0])
    add('subtract', 'square', *shell(0, bite), gone, pivots=[(8, 8), (10.25, 10.25)], solid=(*plates(0, bite), gone))
    add('intersect', 'square', *rails(0, yielding(one)), *rails(0, yielding(two)), *plates(1, ease(common(grow(one, -PEN/2), grow(two, -PEN/2)), .5)), pivots=[(8, 8), (8, 8)])
    add('drafting-compass', 'upright', pen((8, 1.75), (8, 3)), *plates(0, disc(8, 4.5, 1.75)), pen((7.25, 5.5), (3.25, 14.25)), pen((8.75, 5.5), (12.75, 14.25)), ('U', 0, 0, circle_arc(8, 4.5, 6.75, 45, 135)))
    bowl_ = box(1.75, 1, 8.5, 9.5, [4.25, .25, .25, 4.25])
    stems = [pen((x, 1.75), (x, 14.25)) for x in (8.5, 12.25)]
    add('pilcrow', 'square', *shell(0, bowl_), *stems, pen((8.5, 1.75), (14.25, 1.75)), solid=(*plates(0, bowl_), *stems, pen((8.5, 1.75), (14.25, 1.75))))
    for name, y, up in (('superscript', 6, 0), ('subscript', 2.25, 6.5)):
        add(name, 'square', pen((1.75, y), (8.25, y+7.75)), pen((8.25, y), (1.75, y+7.75)), ('U', 1, 0, circle_arc(12.25, 3.5+up, 1.75, 190, 405)),
            pen((13.49, 4.74+up), (10.75, 7.48+up), (14.25, 7.48+up), part=1), pivots=[(5, y+4), (12.5, 5+up)])
    add('axis', 'square', pen((6, 10), (6, 1.75)), pen((3.5, 4), (6, 1.75), (8.5, 4)), pen((6, 10), (14.25, 10)), pen((12, 7.5), (14.25, 10), (12, 12.5)), pen((6, 10), (1.75, 14.25)))
    grips = [box(x, y, x+3.5, y+3.5, .75) for x in (1, 11.5) for y in (1, 11.5)]
    add('bounding-box', 'square', *[pen(p, q) for p, q in (((4, 2.75), (12, 2.75)), ((4, 13.25), (12, 13.25)), ((2.75, 4), (2.75, 12)), ((13.25, 4), (13.25, 12)))], *plates(1, *grips), pivots=[(8, 8), (8, 8)])
    plain(add, 'funnel', 'square', poly([(.25, 1.5), (15.75, 1.5), (9.75, 8.5), (9.75, 13), (6.25, 15.5), (6.25, 8.5)], [1, 1, .75, .75, .75, .75]))
    add('tally', 'square', *[pen((x, 2.25), (x, 13.75)) for x in (3, 6.25, 9.5, 12.75)], pen((1.75, 11.25), (14.25, 4.75), part=1), pivots=[(8, 8), (8, 8)])
    marked(add, 'keyhole', 'disc', disc(8, 8, 7), ease(join(disc(8, 6.5, 1.75), poly([(7.25, 6.5), (8.75, 6.5), (9.75, 11.5), (6.25, 11.5)], 0))))
    grip = ease(join(round_((8, 3.75, 2.75), (8, 8, 1.25)), box(2, 8, 14, 12, [1.5, 1.5, .5, .5])), .75)
    add('stamp', 'square', *shell(0, grip), pen((2.75, 14.25), (13.25, 14.25)), solid=(*plates(0, grip), pen((2.75, 14.25), (13.25, 14.25))))
    bulb = ease(join(box(6, -1, 10, 5, [2, 2, 0, 0]), bar((4.25, 5), (11.75, 5), PEN)))
    tube = poly([(6, 4.75), (10, 4.75), (10, 13), (8, 17.25), (6, 13)], [.25, .25, 1, .75, 1])
    add('pipette', 'diagonal', *plates(1, lean(bulb)), *shell(0, lean(tube)), pivots=[(4, 12), (10, 6)], solid=(*plates(1, lean(bulb)), *plates(0, lean(poly([(6, 6.75), (10, 6.75), (10, 13), (8, 17.25), (6, 13)], [.25, .25, 1, .75, 1])))))


def devices(add):
    add('podcast', 'disc', ('U', 1, 0, circle_arc(8, 7.75, 6, 128, 412)), ('U', 1, 0, circle_arc(8, 7.75, 3.25, 145, 395)), *plates(0, disc(8, 7.75, 1.25), round_((8, 11.25, 1.25), (8, 14.25, .75))), pivots=[(8, 8), (8, 7.75)])
    add('antenna', 'square', *plates(0, disc(8, 6.5, 1.5)), pen((8, 6.5), (8, 14.25)), *[('U', 1, 0, circle_arc(8, 6.5, r, a-s, a+s)) for r, s in ((3.5, 42), (6.25, 48)) for a in (0, 180)], pivots=[(8, 14), (8, 6.5)])
    dial = disc(8, 8, 7)
    sweep = common(disc(8, 8, 4.75), poly([(8, 8), (8, -4), (20, -4), (20, 8)], 0))
    add('radar', 'disc', *shell(0, dial), *plates(1, ease(sweep, .5)), *plates(0, arc(8, 8, 3.5, 90, 200)), pivots=[(8, 8), (8, 8)], solid=(*plates(0, cut(dial, ease(sweep, .5), arc(8, 8, 3.5, 90, 200))), *plates(1)))
    wings = [ease(cut(box(x, 5.5, x+4.25, 10.5, .5), bar((x-1, 8), (x+6, 8)))) for x in (.5, 11.25)]
    hub_ = lean(box(5.75, 5.75, 10.25, 10.25, 1))
    add('satellite', 'diagonal', *plates(0, *[p for w in wings for p in apart(lean(w))]), *shell(0, hub_), solid=plates(0, *[p for w in wings for p in apart(lean(w))], hub_))
    dish, feed = turn(half(7.5, 7.5, 6.25), 225, (7.5, 7.5)), pen((7.5, 7.5), (11.5, 3.5), part=1)
    legs = [pen((3.25, 14.25), (9.25, 14.25))]
    dish = ease(dish, .5)
    add('satellite-dish', 'square', *shell(0, dish), feed, *plates(1, disc(12, 3, 1.75)), *legs, pivots=[(5.5, 14), (5.5, 14)], solid=(*plates(0, dish), feed, *plates(1, disc(12, 3, 1.75)), *legs))
    rotors = [(x, y) for x in (4.25, 11.75) for y in (4.25, 11.75)]
    frame = ease(join(box(5.5, 5.5, 10.5, 10.5, 1.5), *[bar((8, 8), p, PEN, False) for p in rotors]), .5)
    add('drone', 'square', *plates(0, cut(frame, disc(8, 8, 1))), *[('U', i+1, 0, circle_arc(x, y, 2.5, a+20, a+250)) for i, ((x, y), a) in enumerate(zip(rotors, (90, 0, 180, 270)))], pivots=[(8, 8), *rotors])
    card = poly([(3, 1), (9.25, 1), (13, 4.75), (13, 15), (3, 15)], [2, .75, .75, 2, 2])
    marked(add, 'sim-card', 'upright', card, *apart(ease(cut(box(5.25, 7.5, 10.75, 12.5, .75), bar((8, 0), (8, 16))), .25)))
    port = poly([(4, 7.25), (5.75, 7.25), (5.75, 5), (10.25, 5), (10.25, 7.25), (12, 7.25), (12, 11.5), (4, 11.5)], .25)
    add('ethernet', 'square', *shell(0, box(1.5, 1.5, 14.5, 14.5, 2.5)), *plates(1, sill(port)), solid=(*plates(0, cut(box(1.5, 1.5, 14.5, 14.5, 2.5), port)), *plates(1)))
    eye = turn(box(1, 2.5, 12.25, 8, 1.25), 15, (7, 5.5))
    arm = [bend([(8, 8.5), (9, 12), (14.25, 12)], [0, 1, 0]), pen((14.25, 9.75), (14.25, 14.25))]
    add('cctv', 'square', *shell(1, eye), *plates(1, turn(bar((4.5, 5.25), (6, 5.25)), 15, (7, 5.5))), *arm, pivots=[(14, 12), (8, 8.5)], solid=(*plates(1, cut(eye, turn(bar((3.5, 5.4), (6, 5.4)), 15, (7, 5.5)))), *arm))
    add('cast', 'square', bend([(1.75, 4.75), (1.75, 2.75), (14.25, 2.75), (14.25, 13.25), (10.75, 13.25)], [0, 2, 2, 2, 0]), *plates(1, disc(2, 13, 1)),
        *[('U', 1, 0, circle_arc(1.75, 13.25, r, 270, 360)) for r in (3.25, 6)], pivots=[(8, 8), (2, 13)])
    add('airplay', 'square', bend([(3.25, 11.75), (1.75, 11.75), (1.75, 2.5), (14.25, 2.5), (14.25, 11.75), (12.75, 11.75)], [0, 1.25, 2, 2, 1.25, 0]), *plates(1, poly([(8, 8.5), (13.25, 14.75), (2.75, 14.75)], [1, .75, .75])), pivots=[(8, 8), (8, 12)])
    orbit = ease(lens(8, -.75, 16.75, 10.75), 1.25)
    add('atom', 'square', *[('U', 0, 0, rail(turn(orbit, a)[0], True)) for a in (45, -45)], *plates(1, disc(8, 8, 1.25)), pivots=[(8, 8), (8, 8)])
    stick = box(1, 3.5, 15, 11.5, 1)
    add('memory', 'tray', *shell(0, stick), *plates(1, *[box(x, 6, x+2.75, 9, .25) for x in (4.25, 9)]), *[pen((x, 11), (x, 13)) for x in (4, 8, 12)], pivots=[(8, 13), (8, 7.5)],
        solid=(*plates(0, cut(stick, *[box(x, 5.75, x+2.75, 9, .25) for x in (4.25, 9)])), *plates(1), *[pen((x, 11), (x, 13)) for x in (4, 8, 12)]))
    face, eyelet = disc(8, 8, 7), disc(8, 8, 1.5)
    shine = [arc(8, 8, 4, a, a+65) for a in (10, 190)]
    marked(add, 'disc', 'disc', face, eyelet, *shine)
    add('waveform', 'square', *[pen((x, 8-h), (x, 8+h), part=i) for i, (x, h) in enumerate(((1.75, 1.25), (4.875, 4), (8, 6.25), (11.125, 3), (14.25, 1.25)))])
    marked(add, 'subtitles', 'square', box(1, 2, 15, 14, 2.5), bar((3.75, 8), (6.25, 8)), bar((7.75, 8), (12.25, 8)), bar((3.75, 10.75), (8.25, 10.75)), bar((9.75, 10.75), (12.25, 10.75)))
    add('voicemail', 'strip', *[('U', 0, 0, circle_arc(x, 8, 2.5, 90, 450)) for x in (4.25, 11.75)], pen((4.25, 10.5), (11.75, 10.5)))
    desk, tone = box(1, 1.5, 15, 14.5, 2.5), fillet_chain([(12.25, 4.75), (12.25, 9), (10.75, 11.75)], [1.5])
    add('turntable', 'square', *shell(0, desk), *plates(1, cut(disc(6.5, 8.25, 3.25), disc(6.5, 8.25, 1))), ('Q', 0, 0, tone), pivots=[(8, 8), (6.5, 8.25)],
        solid=(*plates(0, cut(desk, disc(6.5, 8.25, 3.75), ribbon(tone, AIR))), *plates(1, ring(6.5, 8.25, 2.75, AIR+.5))))
    pod = (4.25, 4.5)
    bud = ease(join(disc(*pod, 3.25), turn(box(4.5, 5, 7, 14.75, [0, 0, 1.25, 1.25]), 10, pod)), .5)
    stalk, mesh = spin([(6, 6.25), (6, 13.75)], 10, pod), turn(bar((4.25, 3.625), (4.25, 5.375)), 10, pod)
    add('earbuds', 'square', *shell(0, disc(*pod, 3.25)), pen(*stalk), *plates(0, mesh), *shell(1, disc(16-pod[0], pod[1], 3.25)), pen(*[(16-x, y) for x, y in stalk], part=1), *plates(1, mirror(mesh)),
        pivots=[(5, 8), (11, 8)], solid=(*plates(0, bud), *plates(1, mirror(bud))))
    board = box(2.5, 3.5, 15, 12, 1.5)
    fans = [cut(disc(8.75, 7.75, 2), disc(8.75, 7.75, 1))]

    add('graphics-card', 'square', *shell(0, board), *plates(1, *fans), pen((1.75, 2.25), (1.75, 14.25)), pen((6, 12), (6, 13.5)), pen((11.5, 12), (11.5, 13.5)), pivots=[(8, 8), (8.75, 7.75)],
        solid=(*plates(0, cut(board, *fans)), *plates(1), pen((1.75, 2.25), (1.75, 14.25)), pen((6, 12), (6, 13.5)), pen((11.5, 12), (11.5, 13.5))))
    case = box(1, 4.25, 15, 14, 1.5)
    poles = [pen((x, 2.5), (x+2, 2.5)) for x in (3, 11)]
    signs_ = [bar((3.75, 9), (6.75, 9)), ease(join(bar((9.25, 9), (12.25, 9)), bar((10.75, 7.5), (10.75, 10.5))))]
    add('car-battery', 'square', *shell(0, case), *plates(1, *signs_), *poles, pivots=[(8, 14), (8, 9)], solid=(*plates(0, cut(case, *signs_)), *plates(1), *poles))


def places(add):
    ingot = lambda x, y: poly([(x+1.75, y), (x+5.25, y), (x+7, y+5), (x, y+5)], [.5, .5, .75, .75])
    bars = [ingot(4.5, 2.5), ingot(.75, 8.5), ingot(8.25, 8.5)]
    add('gold-bar', 'square', *shell(1, bars[0]), *shell(0, bars[1]), *shell(0, bars[2]), pivots=[(8, 13), (8, 7)], solid=(*plates(1, bars[0]), *plates(0, *bars[1:])))
    marked(add, 'podium', 'square', poly([(1, 7.75), (5, 7.75), (5, 2.5), (11, 2.5), (11, 9.75), (15, 9.75), (15, 14), (1, 14)], [.75, .5, .75, .75, .5, .75, .75, .75]), bar((8, 5.25), (8, 8.75)))
    frame = box(1, 1.5, 15, 14.5, 2)
    beads = [(4.75, 5.5), (10.75, 5.5), (5.75, 10.5), (9.5, 10.5)]
    rods = [('G', 0, 0, [(1.75, y), (14.25, y)]) for y in (5.5, 10.5)]
    add('abacus', 'square', *shell(0, frame), *rods, *plates(1, *[box(x-.75, y-1.75, x+1.25, y+1.75, .75) for x, y in beads]), pivots=[(8, 8), (8, 8)],
        solid=plates(0, cut(frame, *[ease(join(bar((3, y), (13, y)), *[box(x-.75, y-1.75, x+1.25, y+1.75, .75) for x, q in beads if q == y])) for y in (5.5, 10.5)]))+plates(1))
    slot = box(1, 6.5, 15, 10, 1.25)
    sheet = bend([(3.75, 7), (3.75, 1.75), (9.75, 1.75), (12.25, 4.25), (12.25, 7)], [0, .75, .25, .25, 0], 1)
    strips = [pen((x, 9), (x, y), part=1) for x, y in ((3.75, 14.25), (6.58, 12.75), (9.42, 14.25), (12.25, 12.75))]
    add('shredder', 'square', *plates(0, slot), sheet, *strips, pivots=[(8, 8), (8, 8)])
    urn, slip = box(1, 8.5, 15, 15, 1.5), box(4, 1, 12, 9.25, [1.25, 1.25, 0, 0])
    tick = ribbon(fillet_chain([(6.75, 4.75), (7.75, 5.75), (9.25, 3.75)], [0, .75, 0]))
    add('ballot', 'square', *shell(0, urn), bend([(4.75, 8.5), (4.75, 1.75), (11.25, 1.75), (11.25, 8.5)], [0, 1, 1, 0], 1), *plates(1, tick), pivots=[(8, 15), (8, 5)],
        solid=(*plates(0, urn), *plates(1, cut(box(4, 1, 12, 7.5, [1.25, 1.25, .25, .25]), tick))))
    block = box(3, 1, 13, 15, [1.5, 1.5, .5, .5])
    panes = [box(x, y, x+1.5, y+1.5, .25) for x in (5.5, 9) for y in (4, 7.25)]
    add('apartment', 'upright', *shell(0, block), *plates(1, *panes), pen((8, 11.75), (8, 14.25)), pivots=[(8, 15), (8, 6)], solid=(*plates(0, ease(cut(block, *panes, box(6.75, 11, 9.25, 17, 0)), .25)), *plates(1)))
    steps = [(1.75, 13.75), (5, 13.75), (5, 9.75), (9, 9.75), (9, 5.75), (13, 5.75), (13, 1.75)]
    add('stairs', 'square', bend(steps, [0, .5, .5, .5, .5, .5, 0]), solid=plates(0, poly([(1, 10.75), (5.5, 10.75), (5.5, 6.25), (10, 6.25), (10, 1.75), (15, 1.75), (15, 14.5), (1, 14.5)], [.75, .5, .75, .5, .75, .75, .75, .75])))
    lift = box(1.5, 1.5, 14.5, 14.5, 2.5)
    leaves = sorted(apart(ease(cut(lift, bar((8, 0), (8, 16))))), key=lambda leaf: min(first(s)[0] for s in leaf[0]))
    arrows = [poly([(5.25, 5.75), (7, 9.25), (3.5, 9.25)], .5), poly([(10.75, 10.25), (12.5, 6.75), (9, 6.75)], .5)]
    add('elevator', 'square', *shell(0, lift), *plates(0, bar((8, 2.25), (8, 13.75))), *plates(1, *arrows), pivots=[(8, 8), (8, 8)], solid=(*plates(0, *[cut(*pair) for pair in zip(leaves, arrows)]), *plates(1)))
    panel = poly([(3.25, 2), (12.75, 2), (15.25, 10.75), (.75, 10.75)], 1)
    stand = [pen((8, 10.5), (8, 14.25)), pen((5, 14.25), (11, 14.25))]
    add('solar-panel', 'square', *shell(0, panel), *plates(0, ease(join(bar((8, 2.75), (8, 10)), bar((2.25, 6.25), (13.75, 6.25))))), *stand, solid=(*plates(0, *apart(ease(cut(panel, bar((8, 0), (8, 12)), bar((0, 6.25), (16, 6.25)))))), *stand))
    add('utility-pole', 'square', pen((8, 1.75), (8, 14.25)), pen((2.5, 5), (13.5, 5)), pen((4.25, 9), (11.75, 9)), *[pen((x, 3), (x, 5)) for x in (2.5, 13.5)])
    stack = ease(cut(box(2, 6, 14, 15, 0), disc(-4.25, 8.5, 8.75), disc(20.25, 8.5, 8.75)), .5)
    puff = ease(join(disc(6, 3.25, 1.25), disc(8, 2.5, 1.5), disc(10, 3.25, 1.25), box(6, 3.25, 10, 4.5, 0)), .25)
    add('cooling-tower', 'square', *shell(0, stack), *plates(1, puff), pivots=[(8, 15), (8, 5)], solid=(*plates(0, stack), *plates(1, puff)))
    load, frame_ = box(9.5, 8.25, 14.5, 12.75, .75), [pen((4.75, 1.75), (4.75, 14.25)), pen((1.75, 4.5), (14.25, 4.5)), pen((4.75, 1.75), (10.5, 4.5)), pen((1.75, 14.25), (7.75, 14.25)), pen((12, 4.5), (12, 9), part=1)]
    add('crane', 'square', *frame_, *shell(1, load), pivots=[(5, 14), (12, 4.5)], solid=(*frame_, *plates(1, load)))





def draw(add):
    signs(add)
    devices(add)
    places(add)
