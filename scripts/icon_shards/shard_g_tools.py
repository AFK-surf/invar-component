"""Things of the desk, the workshop and the house.

The same measures as the two shards before it: the pen is 1.5 and draws the
object, a fine line is 1, plates stand 1 apart, and every outline is cut from
circles and lines by `icon_cut`. Tools lean on the diagonal and are drawn
upright first, then turned as one.
"""
from math import cos, radians, sin, sqrt

from icon_cut import (AIR, PEN, arc, bar, box, common, cut, disc, ease, grow, join, mirror, plates, poly, rail, rails,
                      ribbon, sill, round_, shell, shift, trim, turn)
from icon_geom import chain, circle_arc, fillet_chain, line, polar

from .shard_e_world import bend, bowl, dome, ring
from .shard_f_things import yielding


def marked(add, name, family, plate, *marks, pivots=()):
    """A plate and the marks on it, inked in the outline and cut from the solid."""
    add(name, family, *shell(0, plate), *plates(1, *marks), pivots=pivots, solid=plates(0, cut(plate, *marks)) + plates(1))


def along(d):
    """A point d down the axis of a drawing that leans at 45 degrees."""
    return 8-d*sqrt(.5), 8+d*sqrt(.5)


def controls(add):
    dx, dy = 2.58*cos(radians(51.84)), 2.58*sin(radians(51.84))
    add('shuffle', 'square', bend([(1.75, 4.5), (4.5, 4.5), (10, 11.5), (13.75, 11.5)], [0, 1.5, 1.5, 0]),
        bend([(1.75, 11.5), (4.5, 11.5), (7.25-dx, 8+dy)], [0, 1.5, 0]), bend([(7.25+dx, 8-dy), (10, 4.5), (13.75, 4.5)], [0, 1.5, 0]),
        *[('L', 1, 0, [(12, y-2.25), (14.25, y), (12, y+2.25)]) for y in (4.5, 11.5)])
    add('repeat', 'square', bend([(1.75, 7.25), (1.75, 4), (13.75, 4)], [0, 2, 0]), ('L', 0, 0, [(12, 1.75), (14.25, 4), (12, 6.25)]),
        bend([(14.25, 8.75), (14.25, 12), (2.25, 12)], [0, 2, 0], 1), ('L', 1, 0, [(4, 9.75), (1.75, 12), (4, 14.25)]))
    tip = poly([(1.5, 1.5), (12.5, 8), (1.5, 14.5)], 1.25)
    for name, side in (('skip-forward', lambda s: s), ('skip-back', mirror)):
        x = 13.75 if name == 'skip-forward' else 2.25
        add(name, 'square', *shell(0, side(tip)), ('L', 0, 0, [(x, 2.75), (x, 13.25)]),
            solid=(*plates(0, side(tip)), ('L', 0, 0, [(x, 2.75), (x, 13.25)])))
    add('power', 'disc', ('U', 0, 0, circle_arc(8, 8.75, 5.5, -48, 228)), ('L', 1, 0, [(8, 1.75), (8, 7.5)]))
    marked(add, 'toggle', 'strip', box(1, 3.5, 15, 12.5, 4.5), disc(10.5, 8, 2.25), pivots=[(8, 8), (10.5, 8)])
    add('asterisk', 'square', *[('L', 0, 0, [polar(8, 8, 6.25, a), polar(8, 8, 6.25, a+180)]) for a in (30, 90, 150)])
    add('infinity', 'strip', ('U', 0, 0, rail(round_((11.5, 8, 2.75), (4.5, 8, -2.75))[0], True)))
    add('sigma', 'square', bend([(12.75, 4), (12.75, 1.75), (3.25, 1.75), (8.5, 8), (3.25, 14.25), (12.75, 14.25), (12.75, 12)], [0, .5, .75, .5, .75, .5, 0]))
    add('pi', 'square', ('L', 0, 0, [(1.75, 3), (14.25, 3)]), ('L', 0, 0, [(5.25, 3), (5.25, 13.75)]), bend([(10.75, 3), (10.75, 13.75), (13.5, 13.75)], [0, 2, 0]))
    add('divide', 'square', ('L', 0, 0, [(1.75, 8), (14.25, 8)]), *plates(1, disc(8, 3.25, 1.25)), *plates(2, disc(8, 12.75, 1.25)))
    beam = [(8, 8), (8, 1.75), (4.75, 1.75)], [(8, 8), (8, 1.75), (11.25, 1.75)], [(8, 8), (8, 14.25), (4.75, 14.25)], [(8, 8), (8, 14.25), (11.25, 14.25)]
    add('cursor-text', 'upright', *[bend(p, [0, 1.5, 0]) for p in beam])
    arrow = poly([(6, 6), (15, 9.25), (11.25, 11.25), (9.25, 15)], [.75, .5, .5, .5])
    add('cursor-click', 'square', *shell(0, arrow), *[('L', 1, 0, [polar(6, 6, 3, a), polar(6, 6, 4.25, a)]) for a in (180, 225, 270)],
        solid=(*plates(0, arrow), *[('L', 1, 0, [polar(6, 6, 3, a), polar(6, 6, 4.25, a)]) for a in (180, 225, 270)]))
    needle = poly([(8, -.25), (15.25, 16), (8, 12.25), (.75, 16)], [1, 1, 1.5, 1])
    add('navigation', 'triangle', *shell(0, needle), solid=plates(0, needle))
    gems = [poly([(x, y-3.125), (x+3.125, y), (x, y+3.125), (x-3.125, y)], .75) for x, y in ((8, 4.125), (11.875, 8), (8, 11.875), (4.125, 8))]
    add('component', 'diagonal', *[r for i, p in enumerate(gems) for r in shell(i, p)], solid=tuple(r for i, p in enumerate(gems) for r in plates(i, p)))
    knots = [box(1, 10.5, 5.5, 15, 1), box(10.5, 1, 15, 5.5, 1)]
    path = ('U', 0, 0, fillet_chain([(3.25, 11), (3.25, 3.25), (11, 3.25)], [0, 4.5, 0]))
    add('vector', 'square', path, *shell(1, knots[0]), *shell(1, knots[1]), solid=(path, *plates(1, *knots)))
    screen, inset = box(1, 2, 15, 14, 2.5), box(8, 8.5, 15, 14, 1.25)
    add('picture-in-picture', 'tray', *rails(0, yielding(screen, inset)), *plates(1, inset), pivots=[(8, 8), (11.5, 11.25)],
        solid=(*plates(0, ease(cut(screen, grow(inset)), .5)), *plates(1, inset)))
    hexa = poly([polar(8, 8, 7.375, -90+60*i) for i in range(6)], 1.5)
    add('hexagon', 'disc', *shell(0, hexa), solid=plates(0, hexa))
    tri = poly([(8, 0), (16, 14), (0, 14)], 1.5)
    add('triangle', 'triangle', *shell(0, tri), solid=plates(0, tri))
    add('nut', 'disc', *shell(0, hexa), *shell(1, disc(8, 8, 2.75)), solid=plates(0, cut(hexa, disc(8, 8, 2.75))))


def office(add):
    marked(add, 'tablet', 'upright', box(1.75, 1, 14.25, 15, 2), bar((6.5, 12), (9.5, 12)))
    add('webcam', 'upright', *shell(0, disc(8, 6.5, 5.5)), *plates(1, disc(8, 6.5, 2)), ('L', 0, 0, [(4, 14.25), (12, 14.25)]), ('L', 0, 0, [(8, 11.5), (8, 14.25)]),
        pivots=[(8, 14), (8, 6.5)], solid=(*plates(0, cut(disc(8, 6.5, 5.5), disc(8, 6.5, 2))), ('L', 0, 0, [(4, 14.25), (12, 14.25)]), ('L', 0, 0, [(8, 11.5), (8, 14.25)])))
    masts = [('L', 0, 0, [(3.25, 2), (4, 8.75)]), ('L', 0, 0, [(12.75, 2), (12, 8.75)])]
    hub = box(1, 8, 15, 14.5, 2)
    lights = [disc(4.5, 11.25, .75), disc(7, 11.25, .75)]
    add('router', 'square', *masts, *shell(0, hub), *plates(1, *lights), solid=(*masts, *plates(0, cut(hub, *lights)), *plates(1)))
    drive = poly([(3.75, 2.5), (12.25, 2.5), (15, 9.5), (15, 13.5), (1, 13.5), (1, 9.5)], [1.5, 1.5, 1, 2, 2, 1])
    add('hard-drive', 'tray', *shell(0, drive), *plates(0, bar((1.75, 8.5), (14.25, 8.5))), *plates(1, disc(11.5, 10.5, .75)),
        solid=(*plates(0, ease(cut(drive, bar((0, 8.5), (16, 8.5)), disc(11.5, 10.75, .75)))), *plates(1)))
    plug, stick = box(5.25, 1, 10.75, 5.5, [.75, .75, 0, 0]), box(3.5, 5.5, 12.5, 15, [.75, .75, 2, 2])
    holes = [box(6.75, 2.75, 7.5, 3.75, .25), box(8.5, 2.75, 9.25, 3.75, .25)]
    add('usb-drive', 'upright', ('A', 1, 3, [(5.25, 6), (5.25, 1), (10.75, 1), (10.75, 6)]), *shell(0, stick), pivots=[(8, 10), (8, 6)],
        solid=(*plates(1, ease(cut(plug, *holes, box(0, 4.5, 16, 7, 0)))), *plates(0, stick)))
    card = poly([(6.5, 1), (13.5, 1), (13.5, 15), (2.5, 15), (2.5, 5)], [1, 1.75, 1.75, 1.75, 1])
    marked(add, 'sd-card', 'upright', card, *[bar((x, 4.25), (x, 6.5)) for x in (6.75, 8.75, 10.75)])
    pad = box(1.5, 10, 14.5, 15, [2, 2, 1, 1])
    add('joystick', 'upright', *shell(0, pad), ('L', 1, 0, [(8, 6), (8, 10.25)]), *shell(1, disc(8, 3.75, 2.75)), pivots=[(8, 12), (8, 11)],
        solid=(*plates(0, pad), ('L', 1, 0, [(8, 6), (8, 10.25)]), *plates(1, disc(8, 3.75, 2.75))))
    beamer, eye = box(1, 3.5, 15, 12, 2), disc(10.25, 7.75, 2.5)
    legs = [('L', 0, 0, [(x, 11.5), (x, 13.25)]) for x in (4, 12)]
    add('projector', 'tray', *shell(0, beamer), *plates(1, ring(10.25, 7.75, 2)), *plates(0, bar((3.75, 7.75), (5.75, 7.75))), *legs, pivots=[(8, 8), (10.25, 7.75)],
        solid=(*plates(0, cut(beamer, eye, bar((3.75, 7.75), (5.75, 7.75)))), *plates(1, disc(10.25, 7.75, 1.25)), *legs))
    cups = [box(1, 7.5, 4.75, 13, 1.5), box(11.25, 7.5, 15, 13, 1.5)]
    band = ('U', 0, 0, chain(line((1.75, 9), (1.75, 8)), circle_arc(8, 8, 6.25, 180, 360), line((14.25, 8), (14.25, 9))))
    boom = bend([(13.25, 12.75), (13.25, 14.25), (8.5, 14.25)], [0, 1.25, 0], 1)
    add('headset', 'square', band, *plates(0, *cups), boom)
    marked(add, 'remote', 'upright', box(3.75, 1, 12.25, 15, 2.5), disc(8, 5.25, 1.25), *[disc(x, y, .75) for y in (9.25, 12) for x in (6.75, 9.25)])
    goggles = ease(cut(box(1, 3.5, 15, 13, 3), poly([(8, 9.75), (11, 14), (5, 14)], [1.25, 0, 0])), .75)
    add('vr-headset', 'tray', *shell(0, goggles), solid=plates(0, ease(cut(goggles, bar((4.25, 6.5), (6.75, 6.5))))))
    add('rss', 'square', *plates(0, disc(2.75, 13.25, 1.75)), ('U', 1, 0, circle_arc(2.5, 13.5, 6.25, 270, 357)), ('U', 2, 0, circle_arc(2.5, 13.5, 11.75, 270, 357)))
    trunk, stake = box(1, 3, 15, 11.5, [4, 4, .75, .75]), ('L', 0, 0, [(8, 11), (8, 14.25)])
    add('mailbox', 'square', *shell(0, trunk), stake, *plates(0, bar((8, 3.5), (8, 11))), *plates(1, bar((11.5, 6.5), (11.5, 8.25))), pivots=[(8, 14), (11.5, 8)],
        solid=(*plates(0, ease(cut(trunk, bar((8, 0), (8, 14)), bar((11.5, 6.5), (11.5, 8.25))))), stake, *plates(1)))
    sheet = box(1, 2, 15, 14, 2)
    marked(add, 'newspaper', 'tray', sheet, box(3.5, 4.75, 7.5, 8.5, .5), bar((9, 5.25), (12.5, 5.25)), bar((9, 8), (12.5, 8)), bar((3.5, 11), (12.5, 11)))
    marked(add, 'id-card', 'tray', box(1, 2.5, 15, 13.5, 2.25), disc(5.5, 6.25, 1.25), dome(5.5, 11, 2.25, .5), bar((9.5, 6.5), (12.5, 6.5)), bar((9.5, 9.5), (12.5, 9.5)))
    easel = [('L', 0, 0, [(1.75, 1.75), (14.25, 1.75)]), ('L', 0, 0, [(6.5, 11), (5, 14.25)]), ('L', 0, 0, [(9.5, 11), (11, 14.25)])]
    trend = ribbon(fillet_chain([(5, 8), (7, 5.75), (8.75, 7.25), (11, 4.75)], .75))
    add('presentation', 'square', *easel, ('A', 0, 6, [(2, 2), (2, 11), (14, 11), (14, 2)]), *plates(1, trend),
        solid=(*easel, *plates(0, cut(box(2, 1.75, 14, 11, [.25, .25, 1.5, 1.5]), trend)), *plates(1)))
    note = poly([(1.5, 1.5), (14.5, 1.5), (14.5, 9.25), (9.25, 14.5), (1.5, 14.5)], [2.25, 2.25, 1, 1, 2.25])
    fold = fillet_chain([(9.25, 14), (9.25, 9.25), (14, 9.25)], [0, 1, 0])
    add('sticky-note', 'square', *shell(0, note), ('Q', 0, 0, fold), solid=plates(0, ease(cut(note, ribbon(fillet_chain([(9.25, 16), (9.25, 9.25), (16, 9.25)], [0, 1, 0]))))))
    paper = box(1, 1.5, 15, 12, 2)
    seal = ease(join(disc(8, 9.25, 2.75), poly([(6, 9), (10, 9), (10, 15), (8, 13.75), (6, 15)], 0)), .25)
    add('certificate', 'square', *rails(0, yielding(paper, seal)), *plates(0, bar((4.5, 5), (11.5, 5))), *plates(1, seal), pivots=[(8, 7), (8, 9.75)],
        solid=(*plates(0, ease(cut(paper, grow(seal), bar((4.5, 4.25), (11.5, 4.25))))), *plates(1, seal)))
    vault, dial = box(1, 1, 15, 13.5, 2), disc(8, 7.25, 3)
    pads = [('L', 0, 0, [(x, 13), (x, 14.25)]) for x in (4, 12)]
    add('safe', 'square', *shell(0, vault), *plates(1, ring(8, 7.25, 2.75, PEN)), *pads, pivots=[(8, 8), (8, 7.25)],
        solid=(*plates(0, cut(vault, dial)), *plates(1, disc(8, 7.25, 1.75)), *pads))
    mallet = ease(join(box(4, 2.5, 12, 7.5, 1), box(7.25, 5, 8.75, 16.75, [0, 0, .75, .75])), .25)
    gavel = turn(shift(mallet, 0, -1), 45)
    head = turn(box(4, 1.5, 12, 6.5, 1), 45)
    add('gavel', 'square', *shell(1, head), ('L', 1, 0, [along(-2.25), along(7)]), ('L', 0, 0, [(8.5, 14.25), (14.25, 14.25)]), pivots=[(11, 14), (3, 12)],
        solid=(*plates(1, gavel), ('L', 0, 0, [(8.5, 14.25), (14.25, 14.25)])))
    wicks = [[(4.75, 1.75), (4.75, 4.5)], [(4.75, 11.5), (4.75, 13.25)], [(11.25, 2.75), (11.25, 4)], [(11.25, 9), (11.25, 14.25)]]
    sticks = [box(2.5, 4, 7, 11.75, 1), box(9, 3.75, 13.5, 9.5, 1)]
    add('chart-candles', 'square', *shell(0, sticks[0]), *shell(1, sticks[1]), *[('L', i//2, 0, w) for i, w in enumerate(wicks)],
        solid=(*plates(0, sticks[0]), *plates(1, sticks[1]), *[('L', i//2, 0, w) for i, w in enumerate(wicks)]))
    axis = ('U', 0, 0, fillet_chain([(1.75, 1.75), (1.75, 14.25), (14.25, 14.25)], [0, 1.5, 0]))
    add('chart-scatter', 'square', axis, *[r for i, (x, y) in enumerate(((5.5, 10.25), (7.5, 5.75), (10.5, 9), (12.75, 3.5))) for r in plates(1+i//2, disc(x, y, 1.25))])
    for name, f in (('trending-up', lambda y: y), ('trending-down', lambda y: 16-y)):
        add(name, 'tray', bend([(1.75, f(11.75)), (5.75, f(7.5)), (8.75, f(10.5)), (14, f(4.75))], .5), ('L', 0, 0, [(9.75, f(4.5)), (14.25, f(4.5)), (14.25, f(9))]))


def diagonal(*shapes):
    """Tools are drawn upright and lean as one."""
    return [turn(s, 45) for s in shapes]


def tools(add):
    grip, blade = diagonal(box(5.75, -1, 10.25, 7, [2.25, 2.25, 1, 1]), ease(join(box(7.25, 6.5, 8.75, 15, 0), box(6.25, 13.25, 9.75, 16.25, .25)), .25))
    groove = diagonal(bar((8, 1.75), (8, 4.25)))
    low = turn(ease(join(box(7.25, 8, 8.75, 15, .25), box(6.25, 13.25, 9.75, 16.25, .25)), .25), 45)
    add('screwdriver', 'diagonal', *shell(0, grip), *plates(0, blade), solid=plates(0, cut(grip, *groove), low))
    edge = common(poly([(8, 3), (2, 1), (2, 10), (8, 8)], 0), disc(8.25, 5.5, 5.25))
    cheek = ease(common(poly([(8.25, 3), (2, 1), (2, 10), (8.25, 8)], 0), disc(8.25, 5.5, 5.25)), .5)
    add('axe', 'diagonal', *shell(0, turn(cheek, 45)), ('L', 0, 0, [along(-6.5), along(7.75)]),
        solid=plates(0, turn(ease(join(edge, box(7.25, 0, 8.75, 16.75, .75), box(8, 4, 10.75, 7, .5)), .5), 45)))
    scoop = poly([(4.75, 9), (11.25, 9), (11.25, 13.5), (8, 17.75), (4.75, 13.5)], [.75, .75, 2, 1.25, 2])
    stem = ease(join(box(7.25, .5, 8.75, 9.5, 0), bar((5.75, .75), (10.25, .75), PEN)), .25)
    add('shovel', 'diagonal', *shell(0, turn(scoop, 45)), *plates(0, turn(ease(join(box(7.25, .5, 8.75, 9, 0), bar((5.75, .75), (10.25, .75), PEN)), .25), 45)),
        solid=plates(0, turn(ease(join(scoop, stem)), 45)))
    blade = [(14.25, 6), (14.25, 9), (12.5, 11), (10.75, 9), (9, 11), (7.25, 9)]
    add('saw', 'strip', *shell(0, box(1, 3.5, 6.5, 12, 2)), bend([(5.75, 4.5), *blade, (5.75, 10.75)], [0]+[.5]*6+[0]),
        solid=plates(0, cut(ease(join(box(1, 3.5, 6.5, 12, 2), poly([(5, 3.6), (15, 5.35), (15, 9.25), (12.5, 12.1), (10.75, 10.1), (9, 12.1), (7.25, 10.1), (5, 11.75)], [0]+[.5]*6+[0]))), box(2.5, 5.5, 4.25, 10, .75))))
    steel, hilt = diagonal(poly([(6.25, .5), (8, -1.75), (9.75, .5), (9.75, 10), (6.25, 10)], [.75, .5, .75, .25, .25]),
                           ease(join(bar((4.5, 11.75), (11.5, 11.75), PEN), box(7.25, 11.5, 8.75, 16, 0), disc(8, 15.75, 1.25))))
    add('sword', 'diagonal', *shell(0, steel), *plates(1, hilt), pivots=[(4, 12), (4, 12)], solid=(*plates(0, cut(steel, turn(bar((8, 2), (8, 7.5)), 45))), *plates(1, hilt)))
    ball, neck = disc(6.75, 9.25, 5.75), turn(box(4.5, 1.75, 9, 5, .5), 45, (6.75, 9.25))
    case = ease(join(ball, neck), .25)
    add('bomb', 'square', *shell(0, ball), *plates(0, neck), ('U', 1, 0, circle_arc(12, 4.5, 2.25, 190, 330)), pivots=[(6.75, 9.25), (10, 5)],
        solid=(*plates(0, cut(case, arc(6.75, 9.25, 3.25, 180, 262))), ('U', 1, 0, circle_arc(12, 4.5, 2.25, 190, 330))))
    iron = poly([(1, 3), (15, 3), (15, 6), (11, 7.5), (11, 10), (13.5, 11.25), (13.5, 13.25), (3.5, 13.25), (3.5, 11.25), (6, 10), (6, 7.5), (3.5, 6.75)], [.5, .75, 1, .75, .75, .75, .5, .5, .75, .75, .75, 1.5])
    add('anvil', 'tray', *shell(0, iron), solid=plates(0, iron))
    cask = ease(common(common(box(1, 1, 15, 15, 0), disc(12.5, 8, 11)), disc(3.5, 8, 11)), 1)
    add('barrel', 'upright', *shell(0, cask), *plates(0, bar((2, 5.25), (14, 5.25)), bar((2, 10.75), (14, 10.75))),
        solid=plates(0, ease(cut(cask, bar((0, 5.25), (16, 5.25)), bar((0, 10.75), (16, 10.75))))))
    tube = [turn(p, -20, (8, 6)) for p in (box(1.25, 4.75, 5, 8.25, .75), box(6, 4, 14.75, 9, [.75, 1, 1, .75]))]
    tripod = [('L', 1, 0, [(8, 9.5), (5, 14.25)]), ('L', 1, 0, [(8.5, 9.5), (11.5, 14.25)])]
    add('telescope', 'square', *plates(0, tube[0]), *shell(0, tube[1]), *tripod, pivots=[(8, 8), (8.25, 9)], solid=(*plates(0, *tube), *[('L', 1, 0, [(7.25, 11.25), (5.5, 14.25)]), ('L', 1, 0, [(9.75, 11.25), (11.5, 14.25)])]))
    hoop, lid = ('U', 0, 0, circle_arc(8, 3.75, 2, 180, 360)), poly([(5.25, 3.5), (10.75, 3.5), (13, 6.25), (3, 6.25)], [.5, .5, .5, .5])
    glass, foot = box(4, 5.5, 12, 13.5, .25), box(2.5, 12.75, 13.5, 15, .5)
    wick = round_((8, 8, .25), (8, 10, 1.25))
    add('lantern', 'upright', hoop, *plates(0, lid, foot), ('L', 0, 0, [(4.75, 6), (4.75, 13)]), ('L', 0, 0, [(11.25, 6), (11.25, 13)]), *plates(1, wick), pivots=[(8, 15), (8, 11)],
        solid=(hoop, *plates(0, lid, cut(box(3.5, 7.25, 12.5, 11.75, .25), shift(wick, 0, -.25)), foot), *plates(1)))
    vane = ease(cut(round_((6.75, 3.75, 2.75), (8, 8, .5)), disc(8, 8, 2)), .25)
    vanes = [shift(turn(vane, a), -.5, .5) for a in (0, 120, 240)]
    add('fan', 'disc', *[r for v in vanes for r in shell(1, v)], *plates(1, disc(7.5, 8.5, 1.25)), pivots=[(8, 8), (7.5, 8.5)], solid=plates(1, *vanes, disc(7.5, 8.5, 1.25)))
    reel = box(1, 2, 15, 14, 2)
    add('film', 'square', *shell(0, reel), *plates(0, ease(join(*[bar((x, 2.75), (x, 13.25)) for x in (4.75, 11.25)], bar((4.75, 8), (11.25, 8))), .25)),
        solid=plates(0, cut(reel, *[box(x, y, x+1.5, y+1.75, .25) for x in (2.25, 12.25) for y in (3.75, 7.125, 10.5)])))
    pales = [poly([(x, 4), (x+1.75, 1.75), (x+3.5, 4), (x+3.5, 15), (x, 15)], [.5, .5, .5, .25, .25]) for x in (1, 6.25, 11.5)]
    slats = [bar((x, y), (x+3, y), PEN, False) for x in (4, 9) for y in (6.75, 11.5)]
    planks = poly([(1.25, 4), (3.5, 1.5), (5.75, 4), (8, 1.5), (10.25, 4), (12.5, 1.5), (14.75, 4), (14.75, 14.75), (1.25, 14.75)], [.5, .75, .25, .75, .25, .75, .5, .75, .75])
    add('fence', 'square', *shell(0, planks), *plates(0, ease(join(bar((5.75, 4.5), (5.75, 14.25)), bar((10.25, 4.5), (10.25, 14.25))), .25)),
        solid=plates(0, ease(join(*pales, *slats))))


def house(add):
    back, seat = box(3.75, 1, 12.25, 8, [2, 2, .5, .5]), box(2.5, 9, 13.5, 11.5, .75)
    props = [('L', 0, 0, [(x, 11), (x, 14.25)]) for x in (3.75, 12.25)]
    add('chair', 'upright', *shell(0, back), *plates(0, seat), *props, solid=(*plates(0, cut(back, bar((8, 3.25), (8, 5.75))), seat), *props))
    cold, pulls = box(2.75, 1, 13.25, 13.5, 2), [bar((5.5, 3.25), (5.5, 4.25)), bar((5.5, 8.25), (5.5, 10.25))]
    pads = [('L', 0, 0, [(x, 13), (x, 14.25)]) for x in (5, 11)]
    add('fridge', 'upright', *shell(0, cold), *plates(0, bar((3.5, 6.25), (12.5, 6.25))), *plates(1, *pulls), *pads,
        solid=(*plates(0, ease(cut(cold, bar((0, 6.25), (16, 6.25)), *pulls))), *plates(1), *pads))
    drum = box(1.5, 1, 14.5, 15, 2)
    add('washing-machine', 'square', *shell(0, drum), *plates(1, ring(8, 9, 3.25)), *plates(0, bar((4.5, 4), (6.5, 4)), disc(11, 4, .75)), pivots=[(8, 8), (8, 9)],
        solid=(*plates(0, cut(drum, disc(8, 9.25, 3.75), bar((4.5, 3.75), (6.5, 3.75)), disc(11, 3.75, .75))), *plates(1, ease(common(disc(8, 9.25, 2.75), box(0, 9.25, 16, 16, 0))))))
    oven, pane = box(1, 3, 15, 12.5, 2), box(3.5, 5.5, 9.75, 10, .5)
    legs = [('L', 0, 0, [(x, 12), (x, 13.25)]) for x in (4, 12)]
    marked_ = [disc(12, y, .75) for y in (6, 9)]
    add('microwave', 'tray', *shell(0, oven), *plates(1, sill(pane), *marked_), *legs, solid=(*plates(0, cut(oven, pane, *marked_)), *plates(1), *legs))
    tub, rim = box(1.75, 8, 14.25, 13.5, [.25, .25, 4, 4]), ('L', 0, 0, [(1.75, 8.25), (14.25, 8.25)])
    tap = bend([(3.5, 8), (3.5, 1.75), (6.75, 1.75), (6.75, 4)], [0, 1.5, 1.5, 0])
    pegs = [('L', 0, 0, [(4.25, 13), (3.75, 14.25)]), ('L', 0, 0, [(11.75, 13), (12.25, 14.25)])]
    add('bathtub', 'square', *shell(0, tub), rim, tap, *pegs, solid=(*plates(0, tub), rim, tap, *pegs))
    pipe = bend([(1.75, 14.25), (1.75, 1.75), (9.25, 1.75), (9.25, 4)], [0, 2, 2, 0])
    rose = dome(9.25, 8, 4.25, .25)
    jets = [('L', i, 0, [(9.25+k, 10.25), (9.25+1.35*k, 14.25)]) for i, k in ((1, -3), (2, 0), (3, 3))]
    add('shower', 'square', pipe, *shell(0, rose), *jets, solid=(pipe, *plates(0, rose), *jets))
    pole, straw = diagonal(ease(join(box(7.25, -1, 8.75, 8, [.75, .75, 0, 0]), box(5.75, 7, 10.25, 9.5, .25))),
                                 ease(cut(poly([(5.75, 10.5), (10.25, 10.5), (12, 15.5), (4, 15.5)], [.25, .25, 1, 1]), bar((8, 13), (8, 18)))))
    add('broom', 'diagonal', *plates(0, pole, straw))
    jug = poly([(5.75, 6.5), (10.25, 6.5), (13, 10), (13, 15), (3.5, 15), (3.5, 10)], [.25, .25, 1.5, 1.5, 1.5, 1.5])
    head = ease(join(box(4.5, 1, 11.5, 3.75, [1.5, .5, .25, .25]), box(6.5, 3, 9.5, 5.5, 0), poly([(4.5, 2.5), (6.5, 2.5), (4.75, 6), (3.25, 6)], 0)), .25)
    mist = [('L', 1, 0, [(13.5, 1.75), (14.25, 1.75)]), ('L', 1, 0, [(13.5, 4.25), (14.25, 4.5)])]
    add('spray-bottle', 'square', *shell(0, jug), *plates(0, head), *mist, pivots=[(8, 15), (12, 3)], solid=(*plates(0, cut(jug, box(5.75, 10.5, 10.75, 12.75, .5)), head), *mist))
    tube, wax = box(3.25, 8, 12.75, 15, [.5, .5, 1.25, 1.25]), poly([(4.75, 3.75), (11.25, 1), (11.25, 7), (4.75, 7)], [1, 1, .25, .25])
    add('lipstick', 'upright', *shell(0, tube), bend([(5.5, 8.5), (5.5, 4.25), (10.5, 2.125), (10.5, 8.5)], [0, .75, .75, 0], 1), pivots=[(8, 15), (8, 9)],
        solid=(*plates(1, wax), *plates(0, tube)))
    stone = poly([(5, 1), (11, 1), (13, 3.25), (8, 7.75), (3, 3.25)], [.5, .5, .5, .5, .5])
    band = [('U', 0, 0, r) for r in [run for run in yielding(disc(8, 10, 5), stone)]]
    add('diamond-ring', 'upright', *band, *shell(1, stone), pivots=[(8, 14), (8, 4)], solid=(*band, *plates(1, stone)))
    gem = poly([(4, 1.75), (12, 1.75), (15.25, 6.25), (8, 15.25), (.75, 6.25)], [1, 1, 1, 1, 1])
    add('gem', 'square', *shell(0, gem), *plates(0, bar((2, 6.25), (14, 6.25))), solid=plates(0, poly([(4, 1.75), (12, 1.75), (14.25, 5.25), (1.75, 5.25)], [1, 1, .25, .25]), poly([(1.25, 6.25), (14.75, 6.25), (8, 15.25)], [.25, .25, 1])))
    ends = [box(2.5, 1, 13.5, 4, .75), box(2.5, 12, 13.5, 15, .75)]
    add('spool', 'upright', *plates(0, *ends), ('L', 0, 0, [(4.75, 4), (4.75, 12)]), ('L', 0, 0, [(11.25, 4), (11.25, 12)]), *plates(1, bar((5, 7.25), (11, 6.25)), bar((5, 9.75), (11, 8.75))),
        solid=(*plates(0, *ends), *plates(1, ease(cut(box(4, 5, 12, 11, .25), bar((3, 7.5), (13, 6)), bar((3, 10), (13, 8.5)))))))


def clothes(add):
    wing = poly([(1, 3), (5.75, 5.75), (5.75, 10.25), (1, 13)], [1, .75, .75, 1])
    knot = box(6.75, 5.5, 9.25, 10.5, .75)
    add('bow-tie', 'strip', *shell(0, wing), *shell(0, mirror(wing)), *plates(1, knot), solid=(*plates(0, wing, mirror(wing)), *plates(1, knot)))
    noose, silk = poly([(5.25, 1), (10.75, 1), (9.75, 4.5), (6.25, 4.5)], .5), poly([(6.5, 5.5), (9.5, 5.5), (11.5, 11.75), (8, 15.25), (4.5, 11.75)], [.25, .25, .75, .75, .75])
    add('tie', 'upright', *plates(1, noose), *shell(0, silk), pivots=[(8, 5), (8, 3)], solid=(*plates(1, noose), *plates(0, silk)))
    crown = box(1, 3.25, 12, 12.75, [5.5, 5.5, .25, .25])
    peak = ('L', 0, 0, [(6.5, 12), (14.25, 12)])
    add('cap', 'strip', *shell(0, crown), peak, *plates(0, bar((6.5, 4), (6.5, 8))), solid=(*plates(0, cut(crown, bar((6.5, 5.25), (6.5, 8.5)))), ('L', 0, 0, [(12, 12), (14.25, 12)])))
    felt = poly([(3.75, 1.5), (12.25, 1.5), (11.5, 12), (4.5, 12)], [1, 1, .25, .25])
    brim = ('L', 0, 0, [(1.75, 12.75), (14.25, 12.75)])
    add('top-hat', 'square', *shell(0, felt), *plates(0, bar((4.75, 8.75), (11.25, 8.75))), brim, solid=(*plates(0, ease(cut(felt, bar((0, 8.75), (16, 8.75))))), brim))
    gown = ease(join(poly([(4, 1), (6, 1), (8, 4), (10, 1), (12, 1), (11, 7.5), (5, 7.5)], 0), poly([(5, 7), (11, 7), (14.25, 15), (1.75, 15)], 0)), .5)
    add('dress', 'upright', *shell(0, gown), solid=plates(0, ease(cut(gown, bar((0, 7.25), (16, 7.25))))))
    jeans = poly([(3.25, 1), (12.75, 1), (13.75, 15), (9.25, 15), (8, 7.5), (6.75, 15), (2.25, 15)], [.75, .75, .75, .5, .75, .5, .75])
    add('pants', 'upright', *shell(0, jeans), solid=plates(0, ease(cut(jeans, bar((0, 3.75), (16, 3.75))))))
    knit = poly([(6, 1), (12.75, 1), (12.75, 10.5), (6.5, 15), (1.5, 15), (1.5, 10), (6, 8)], [.75, .75, 2.5, 2, 2.25, 2.25, 1])
    add('sock', 'square', *shell(0, knit), *plates(0, bar((7.25, 4.5), (12.25, 4.5))), solid=plates(0, ease(cut(knit, bar((0, 4.5), (16, 4.5))))))
    shoe = poly([(1, 3), (5.25, 3), (9, 6.75), (15, 8), (15, 13.25), (1, 13.25)], [.75, 1, 1.5, 1.5, 1, 1])
    add('sneaker', 'tray', *shell(0, shoe), *plates(0, bar((1.75, 10.75), (14.25, 10.75))), solid=plates(0, ease(cut(shoe, bar((0, 10.75), (16, 10.75))))))
    palm = ease(join(box(5, 1, 13, 10.5, [4, 4, .25, .25]), turn(box(2.5, 3.5, 6.25, 10.25, 1.75), -30, (6, 9.25))), .5)
    cuff = box(5, 12, 13, 15, .75)
    add('mitten', 'upright', *shell(0, palm), *plates(1, cuff), solid=(*plates(0, palm), *plates(1, cuff)))


def draw(add):
    controls(add)
    office(add)
    tools(add)
    house(add)
    clothes(add)
