"""Things of the desk, the workshop and the house.

The same measures as the two shards before it: the pen is 1.5, a line
cut out of a plate is 1, plates stand 1 apart, and every outline is cut from
circles and lines by `icon_cut`. Tools lean on the diagonal and are drawn
upright first, then turned as one.
"""
from math import cos, pi, radians, sin

from icon_bodies import open_frame
from icon_cut import (PEN, apart, bar, box, common, cut, disc, ease, fold, grow, join, mirror, pen, plates, poly, rail, rails, ribbon,
                      ring, round_, shell, shift, turn)
from icon_geom import arrowhead, chain, circle_arc, fillet_chain, line, polar
from icon_parts import bead, bend, along, curve, dome, steady, yielding, marked


def controls(add):
    dx, dy = 3*cos(radians(53.75)), 3*sin(radians(53.75))
    add('shuffle', 'square', bend([(1.75, 4.25), (4.25, 4.25), (9.75, 11.75), (13.5, 11.75)], [0, 2, 2, 0]),
        bend([(1.75, 11.75), (4.25, 11.75), (7-dx, 8+dy)], [0, 2, 0]), bend([(7+dx, 8-dy), (9.75, 4.25), (13.5, 4.25)], [0, 2, 0]),
        *[('S', 1, 0, arrowhead((14.25, y), 0, 2.25)) for y in (4.25, 11.75)])
    add('repeat', 'square', bend([(1.75, 7.25), (1.75, 4.25), (13.5, 4.25)], [0, 2, 0]), ('L', 0, 0, arrowhead((14.25, 4.25), 0, 2.5)),
        bend([(14.25, 8.75), (14.25, 11.75), (2.5, 11.75)], [0, 2, 0], 1), ('L', 1, 0, arrowhead((1.75, 11.75), 180, 2.5)))
    tip = poly([(1.5, 1.5), (12.5, 8), (1.5, 14.5)], 1.25)
    for name, side in (('skip-forward', lambda s: s), ('skip-back', mirror)):
        x = 13.75 if name == 'skip-forward' else 2.25
        # The bar is what one skips to: it stays.
        add(name, 'square', *shell(1, side(tip)), ('L', 0, 0, [(x, 3.25), (x, 12.75)]),
            solid=(*plates(1, side(tip)), ('L', 0, 0, [(x, 3.25), (x, 12.75)])))
    add('power', 'disc', ('U', 0, 0, circle_arc(8, 8.75, 5.5, -48, 228)), ('L', 1, 0, [(8, 1.75), (8, 7.5)]))
    # The knob gives way to a bold wall. In the solid it has no wall beside it and is larger.
    track = box(1, 3.5, 15, 12.5, 4.5)
    add('toggle', 'strip', *shell(0, track), bead(10.5, 8, 2, 1), pivots=[(8, 8), (10.5, 8)], solid=(*plates(0, cut(track, disc(10.5, 8, 2.25))), *plates(1)))
    add('asterisk', 'square', *[('L', 0, 0, [polar(8, 8, 6.25, a), polar(8, 8, 6.25, a+180)]) for a in (30, 90, 150)])
    add('infinity', 'strip', ('U', 0, 0, rail(round_((11.5, 8, 2.75), (4.5, 8, -2.75))[0], True)))
    add('sigma', 'square', bend([(12.75, 4), (12.75, 1.75), (3.25, 1.75), (8.5, 8), (3.25, 14.25), (12.75, 14.25), (12.75, 12)], [0, .5, .75, .5, .75, .5, 0]))
    add('divide', 'square', ('L', 0, 0, [(1.75, 8), (14.25, 8)]), *plates(1, disc(8, 3.25, 1.25)), *plates(2, disc(8, 12.75, 1.25)))
    beam = [(8, 8), (8, 1.75), (4.75, 1.75)], [(8, 8), (8, 1.75), (11.25, 1.75)], [(8, 8), (8, 14.25), (4.75, 14.25)], [(8, 8), (8, 14.25), (11.25, 14.25)]
    # Wide bends: the fork at its ends keeps it from being a letter.
    add('cursor-text', 'upright', *[bend(p, [0, 2.5, 0]) for p in beam])
    # The arrow of `mouse-pointer`, and one round the point it presses. Three rays had no room and were crumbs.
    add('cursor-click', 'square', ('B', 1, 4, [(5.25, 5.25), (15, 9), (10.5, 10.5), (9, 15)]), curve(0, circle_arc(5.5, 5.5, 3.75, 180, 270)))
    needle = poly([(8, -.25), (15.25, 16), (8, 12.25), (.75, 16)], [1, 1, 1.5, 1])
    add('navigation', 'triangle', *shell(0, needle), solid=plates(0, needle))
    knots = [box(1, 10.5, 5.5, 15, 1), box(10.5, 1, 15, 5.5, 1)]
    path = ('U', 1, 0, fillet_chain([(3.25, 11), (3.25, 3.25), (11, 3.25)], [0, 4.5, 0]))
    add('vector', 'square', path, *shell(0, knots[0]), *shell(0, knots[1]), solid=(path, *plates(0, *knots)))
    # Frame and window end on one line at every pen: both are given by their outside.
    screen, inset = box(1, 2, 15, 14, 2.5), box(8, 8.5, 15, 14, 1.25)
    add('picture-in-picture', 'tray', *open_frame([(1, 2), (15, 2), (15, 14), (1, 14)], 10, inset), *steady(1, inset), pivots=[(8, 8), (15, 14)],
        solid=(*plates(0, ease(cut(screen, box(7, 7.5, 18, 17, [2.25, 0, 0, 0])), .5)), *plates(1, inset)))
    hexa = poly([polar(8, 8, 7.375, -90+60*i) for i in range(6)], 1.5)
    add('hexagon', 'disc', *shell(0, hexa), solid=plates(0, hexa))
    tri = poly([(8, 0), (16, 14), (0, 14)], 1.5)
    add('triangle', 'triangle', *shell(0, tri), solid=plates(0, tri))
    add('nut', 'disc', *shell(0, hexa), *shell(0, disc(8, 8, 2.75)), solid=plates(0, cut(hexa, disc(8, 8, 2.75))))


def office(add):
    marked(add, 'tablet', 'upright', box(1.75, 1, 14.25, 15, 2), bar((6.5, 12), (9.5, 12)))
    add('webcam', 'upright', *shell(0, disc(8, 6.5, 5.5)), *plates(1, disc(8, 6.5, 2)), ('L', 0, 0, [(4, 14.25), (12, 14.25)]), ('L', 0, 0, [(8, 11.5), (8, 14.25)]),
        pivots=[(8, 14), (8, 6.5)], solid=(*plates(0, cut(disc(8, 6.5, 5.5), disc(8, 6.5, 2))), ('L', 0, 0, [(4, 14.25), (12, 14.25)]), ('L', 0, 0, [(8, 11.5), (8, 14.25)])))
    masts = [('L', 0, 0, [(3.25, 2), (4, 8.75)]), ('L', 0, 0, [(12.75, 2), (12, 8.75)])]
    hub = box(1, 8, 15, 14.5, 2)
    lights = [disc(4.5, 11.25, .75), disc(7, 11.25, .75)]
    add('router', 'square', *masts, *shell(0, hub), *plates(0, lights[0]), *plates(1, lights[1]), solid=(*masts, *plates(0, cut(hub, *lights)), *plates(1)))
    drive = poly([(3.75, 2), (12.25, 2), (15, 7.75), (15, 14), (1, 14), (1, 7.75)], [1.5, 1.5, 1, 2, 2, 1])
    add('hard-drive', 'tray', *shell(0, drive), pen((1.75, 8.25), (14.25, 8.25)), *plates(1, disc(11.25, 10.75, 1)),
        solid=(*plates(0, ease(cut(drive, bar((0, 7.75), (16, 7.75)), disc(11.25, 11, 1)))), *plates(1)))
    plug, stick = box(5.25, 1, 10.75, 5.5, [.75, .75, 0, 0]), box(3.5, 5.5, 12.5, 15, [.75, .75, 2, 2])
    add('usb-drive', 'upright', ('A', 1, 3, [(5.25, 6), (5.25, 1), (10.75, 1), (10.75, 6)]), *shell(0, stick), pivots=[(8, 10), (8, 6)],
        solid=(*plates(1, ease(cut(plug, box(0, 4.5, 16, 7, 0)))), *plates(0, stick)))
    card = poly([(6.5, 1), (13.5, 1), (13.5, 15), (2.5, 15), (2.5, 5)], [1, 1.75, 1.75, 1.75, 1])
    marked(add, 'sd-card', 'upright', card, *[bar((x, 3.75), (x, 6.75)) for x in (7.75, 10.25)])
    pad = box(1.5, 10, 14.5, 15, [2, 2, 1, 1])
    add('joystick', 'upright', *shell(0, pad), ('L', 1, 0, [(8, 6), (8, 10.25)]), *shell(1, disc(8, 3.75, 2.75)), pivots=[(8, 10.75)],
        solid=(*plates(0, pad), ('L', 1, 0, [(8, 6), (8, 10.25)]), *plates(1, disc(8, 3.75, 2.75))))
    beamer, eye = box(1, 3, 15, 12.5, 2), disc(10, 7.75, 2.5)
    legs = [('L', 0, 0, [(x, 11.5), (x, 13.25)]) for x in (4, 12)]
    add('projector', 'tray', *shell(0, beamer), *plates(1, ring(10, 7.75, 2.25)), *plates(0, bar((3.75, 7.75), (5.75, 7.75))), *legs, pivots=[(8, 8), (10, 7.75)],
        solid=(*plates(0, cut(beamer, eye, bar((3.75, 7.75), (5.75, 7.75)))), *plates(1, disc(10, 7.75, 1.25)), *legs))
    # Band, cups and boom are given by their outside and lie on one line there, whatever the pen. The band ends in the cups.
    cup = box(1, 7.25, 4.75, 11.5, [.25, 1.25, 1.25, 1.25])
    add('headset', 'square', ('E', 0, 0, [(8, 8), (7, 7), (pi, pi)]), *steady(0, cup, mirror(cup)), ('A', 1, 10, [(15, 10), (15, 15), (8, 15)]))
    goggles = ease(cut(box(1, 3.5, 15, 13, 3), poly([(8, 9.75), (11, 14), (5, 14)], [1.25, 0, 0])), .75)
    add('vr-headset', 'tray', *shell(0, goggles), solid=plates(0, ease(cut(goggles, bar((4.25, 6.5), (6.75, 6.5))))))
    add('rss', 'square', *plates(0, disc(2.75, 13.25, 1.75)), ('U', 1, 0, circle_arc(2.5, 13.5, 6.25, 270, 360)), ('U', 2, 0, circle_arc(2.5, 13.5, 11.75, 270, 360)), pivots=[(2.5, 13.5)])
    sheet = box(1, 2, 15, 14, 2)
    rows = [bar((8.75, 5.25), (12.5, 5.25)), bar((8.75, 8), (12.5, 8)), bar((3.5, 10.75), (12.5, 10.75))]
    # The picture is as high as the two rows beside it, in either weight of line.
    add('newspaper', 'tray', *shell(0, sheet), *plates(0, box(3.5, 4.5, 7.5, 8.75, .5)), *plates(0, *rows[:2]), *plates(1, rows[2]), solid=plates(0, cut(sheet, box(3.5, 4.75, 7.5, 8.5, .5), *rows)))
    marked(add, 'id-card', 'tray', box(1, 2.5, 15, 13.5, 2.25), disc(5.75, 6.25, 1.25), dome(5.75, 11, 2.25, .5), bar((9.5, 8), (12.5, 8)))
    easel = [('L', 0, 0, [(1.75, 1.75), (14.25, 1.75)]), ('L', 0, 0, [(6.75, 10.5), (5, 14.25)]), ('L', 0, 0, [(9.25, 10.5), (11, 14.25)])]
    trend = fillet_chain([(5.25, 7.5), (7, 5.5), (8.75, 7), (10.75, 4.5)], 1)
    add('presentation', 'square', *easel, ('A', 0, 6, [(2, 2), (2, 11), (14, 11), (14, 2)]), *plates(1, ribbon(trend)),
        solid=(*easel, *plates(0, box(2, 1.75, 14, 11, [.25, .25, 1.5, 1.5])), ('Q', 1, 0, trend)))
    # Its corner is turned down as that of a page is: a line, and as wide a white in it.
    note = poly([(1.5, 1.5), (14.5, 1.5), (14.5, 10), (10, 14.5), (1.5, 14.5)], [2.25, 2.25, 1, 1, 2.25])
    add('sticky-note', 'square', *shell(0, note), fold(0, 8.75, 8.75, 13.75, 13.75))
    paper = box(1, 1, 15, 11.75, 2)
    seal = ease(join(disc(12, 9.75, 2.5), poly([(10.25, 9), (13.75, 9), (13.75, 15.5), (12, 14.25), (10.25, 15.5)], 0)), .25)
    lines = [bar((3.75, 4.75), (12.25, 4.75)), bar((3.75, 8), (7.25, 8))]
    add('certificate', 'square', *rails(0, yielding(paper, seal)), *plates(0, *lines), *plates(1, seal), pivots=[(8, 7), (12, 9.75)],
        solid=(*plates(0, ease(cut(paper, grow(seal), *lines))), *plates(1, seal)))
    vault, dial = box(1, 1, 15, 13.5, 2), disc(8, 7.25, 3)
    pads = [('L', 0, 0, [(x, 13), (x, 14.25)]) for x in (4, 12)]
    add('safe', 'square', *shell(0, vault), *plates(1, ring(8, 7.25, 2.75, PEN)), *pads, pivots=[(8, 8), (8, 7.25)],
        solid=(*plates(0, cut(vault, dial)), *plates(1, disc(8, 7.25, 1.75)), *pads))
    mallet = ease(join(box(4, 2.5, 12, 7.5, 1), box(7.25, 5, 8.75, 16.75, [0, 0, .75, .75])), .25)
    gavel = turn(shift(mallet, 0, -1), 45)
    head = turn(box(4, 1.5, 12, 6.5, 1), 45)
    add('gavel', 'square', *shell(1, head), ('L', 1, 0, [along(-2.25), along(7)]), ('L', 0, 0, [(8.5, 14.25), (14.25, 14.25)]), pivots=[(6.5, 9.8)],
        solid=(*plates(1, gavel), ('L', 0, 0, [(8.5, 14.25), (14.25, 14.25)])))
    axis = ('U', 0, 0, fillet_chain([(1.75, 1.75), (1.75, 14.25), (14.25, 14.25)], [0, 1.5, 0]))
    add('chart-scatter', 'square', axis, *[r for i, (x, y) in enumerate(((5.5, 10.25), (7.5, 5.75), (10.5, 9), (12.75, 3.5))) for r in plates(1+i, disc(x, y, 1.25))])
    for name, f in (('trending-up', lambda y: y), ('trending-down', lambda y: 16-y)):
        add(name, 'tray', bend([(1.75, f(11.75)), (5.75, f(7.75)), (8.5, f(10.5)), (13.6, f(5.4))], .5), ('L', 0, 0, [(9.75, f(4.75)), (14.25, f(4.75)), (14.25, f(9.25))]))


def diagonal(*shapes):
    """Tools are drawn upright and lean as one."""
    return [turn(s, 45) for s in shapes]


def tools(add):
    scoop = poly([(4.75, 9), (11.25, 9), (11.25, 13.5), (8, 17.75), (4.75, 13.5)], [.75, .75, 2, 1.25, 2])
    stem = ease(join(box(7.25, .5, 8.75, 9.5, 0), bar((5.75, .75), (10.25, .75), PEN)), .25)
    add('shovel', 'diagonal', *shell(0, turn(scoop, 45)), *plates(0, turn(ease(join(box(7.25, .5, 8.75, 10, 0), bar((5.75, .75), (10.25, .75), PEN)), .25), 45)),
        solid=plates(0, turn(ease(join(scoop, stem)), 45)))
    steel, hilt = diagonal(poly([(5.75, .5), (8, -1.75), (10.25, .5), (10.25, 10), (5.75, 10)], [.75, .5, .75, .25, .25]),
                           ease(join(bar((4.5, 11.75), (11.5, 11.75), PEN), box(7.25, 11.5, 8.75, 16, 0), disc(8, 15.75, 1.25))))
    add('sword', 'diagonal', *shell(0, steel), *plates(0, hilt), pivots=[(4, 12)], solid=plates(0, cut(steel, turn(bar((8, 1.5), (8, 7.5)), 45)), hilt))
    iron = poly([(1, 3), (15, 3), (15, 6.5), (11, 7.75), (11, 14), (6, 14), (6, 7.75), (3.5, 7)], [.5, .75, 1, .75, .25, .25, .75, 1.5])
    foot = bar((3.5, 13.25), (13.5, 13.25))
    add('anvil', 'tray', *shell(0, iron), *plates(0, foot), solid=plates(0, ease(join(cut(iron, box(0, 13.25, 16, 15, 0)), foot), .5)))
    cask = ease(common(common(box(1, 1, 15, 15, 0), disc(12.5, 8, 11)), disc(3.5, 8, 11)), 1)
    add('barrel', 'upright', *shell(0, cask), *plates(0, bar((2, 5.25), (14, 5.25)), bar((2, 10.75), (14, 10.75))),
        solid=plates(0, ease(cut(cask, bar((0, 5.25), (16, 5.25)), bar((0, 10.75), (16, 10.75))))))
    tube = [turn(p, -20, (8, 6)) for p in (box(1.25, 4.75, 5, 8.25, .75), box(6, 4, 14.75, 9, [.75, 1, 1, .75]))]
    tripod = [('L', 0, 0, [(9, 8), (x, 14.25)]) for x in (6, 12)]
    add('telescope', 'square', *tripod, *plates(1, tube[0]), *shell(1, tube[1]), pivots=[(8, 8), (9, 8)], solid=(*tripod, *plates(1, *tube)))
    hub = (8, 6.5)
    vanes = ease(join(disc(*hub, 1), *[turn(round_((8, 4.5, 1.25), (*hub, .5)), a, hub) for a in (15, 135, 255)]))
    stem = pen((8, 11.5), (8, 14.25)), pen((4.75, 14.25), (11.25, 14.25))
    add('fan', 'upright', ('C', 0, 0, [hub, (5.5, 0)]), *plates(1, vanes), *stem, pivots=[(8, 8), hub], solid=(*plates(0, cut(disc(*hub, 5.5), vanes)), *plates(1), *stem))


def house(add):
    back, seat = box(3.75, 1, 12.25, 8, [2, 2, .5, .5]), box(2.5, 9, 13.5, 11.5, .75)
    props = [('L', 0, 0, [(x, 11), (x, 14.25)]) for x in (4.5, 11.5)]
    add('chair', 'upright', *shell(0, back), *plates(0, seat), *props, solid=(*plates(0, cut(back, bar((8, 3.25), (8, 5.75))), seat), *props))
    cold, pulls = box(2.75, 1, 13.25, 13.5, 2), [bar((5.75, 3.25), (5.75, 5.25)), bar((5.75, 8.25), (5.75, 10.5))]
    pads = [('L', 0, 0, [(x, 13), (x, 14.25)]) for x in (5, 11)]
    add('fridge', 'upright', *shell(0, cold), *plates(0, bar((3.5, 6.75), (12.5, 6.75))), *plates(1, *pulls), *pads,
        solid=(*plates(0, ease(cut(cold, bar((0, 6.75), (16, 6.75)), *pulls))), *plates(1), *pads))
    drum = box(1.5, 1, 14.5, 15, 2)
    add('washing-machine', 'square', *shell(0, drum), *plates(1, ring(8, 9.25, 3.25)), *plates(0, bar((4.25, 4.25), (6.25, 4.25)), disc(11, 4.25, .75)), pivots=[(8, 8), (8, 9.25)],
        solid=(*plates(0, cut(drum, disc(8, 9.25, 3.75), bar((4.25, 3.75), (6.25, 3.75)), disc(11, 3.75, .75))), *plates(1, ease(common(disc(8, 9.25, 2.75), box(0, 9.25, 16, 16, 0))))))
    tub, rim = box(2.5, 8, 13.5, 13.5, [.25, .25, 4, 4]), ('L', 0, 0, [(1.75, 8.25), (14.25, 8.25)])
    tap = bend([(3.25, 8), (3.25, 1.75), (6.75, 1.75), (6.75, 4)], [0, 1.75, 1.75, 0])  # on up from the wall of the tub
    pegs = [('L', 0, 0, [(5, 12.5), (4.25, 14.25)]), ('L', 0, 0, [(11, 12.5), (11.75, 14.25)])]
    add('bathtub', 'square', *shell(0, tub), rim, tap, *pegs, solid=(*plates(0, tub), rim, tap, *pegs))
    pipe = bend([(1.75, 14.25), (1.75, 1.75), (9.25, 1.75), (9.25, 4)], [0, 2, 2, 0])
    rose = dome(9.25, 8.5, 4.75, .25)
    jets = [('L', i, 0, [(9.25+k, 10.75), (9.25+1.35*k, 14.25)]) for i, k in ((1, -3), (2, 0), (3, 3))]
    add('shower', 'square', pipe, *shell(0, rose), *jets, pivots=[(8, 6), (7.65, 7.75), (9.75, 7.75), (11.85, 7.75)], solid=(pipe, *plates(0, rose), *jets))
    # The stone is narrower than its band is wide, so there is room at its sides for the rays that it throws.
    stone = poly([(5.5, 1), (10.5, 1), (12.25, 3.5), (8, 7.5), (3.75, 3.5)], .75)
    band = rails(0, yielding(disc(8, 10, 5), stone))
    rays = [('L', i, 0, [(8+s*x, y), (8+s*u, v)]) for i, x, y, u, v in ((1, 5.25, 1.75, 6.95, 1.05), (2, 5.5, 5, 7.1, 5.4)) for s in (-1, 1)]
    add('diamond-ring', 'upright', *band, *shell(0, stone), *rays, hidden=(1, 2), pivots=[(8, 14), (8, 4), (8, 4)], solid=(*band, *plates(0, stone), *rays))
    gem = poly([(4, 1.75), (12, 1.75), (15.25, 6.25), (8, 15.25), (.75, 6.25)], [1, 1, 1, 1, 1])
    # Two edges of the cut, drawn where they are on the rim: on the axis of the wall, which hides them there.
    edges = lambda kind: [(kind, i, 0, [(11.62, 2.5), (14.23, 6.1), (8, 14.05)]) for i in (1, 2)]
    add('gem', 'square', *shell(0, gem), *plates(0, bar((2, 6.25), (14, 6.25))), *edges('L'), hidden=(1, 2), pivots=[(8, 8)]*3,
        solid=(*plates(0, poly([(4, 1.75), (12, 1.75), (14.25, 5.25), (1.75, 5.25)], [1, 1, .5, .5]), poly([(1, 6.25), (15, 6.25), (8, 15.25)], [.5, .5, 1])), *edges('G')))


def clothes(add):
    top = cut(poly([(4, 1), (12, 1), (11, 7.5), (5, 7.5)], 0), join(disc(8, 2.25, 2), box(6, -1, 10, 2.25, 0)))  # straps no wider than the pen needs
    gown = ease(join(top, poly([(5, 7), (11, 7), (14.25, 15), (1.75, 15)], 0)), .5)
    add('dress', 'upright', *shell(0, gown), solid=plates(0, ease(cut(gown, bar((0, 7.25), (16, 7.25))))))
    jeans = poly([(3.5, 1), (12.5, 1), (13.5, 15), (9, 15), (8.5, 6), (7.5, 6), (7, 15), (2.5, 15)], [.75, .75, .75, .5, .5, .5, .5, .75])
    add('pants', 'upright', *shell(0, jeans), solid=plates(0, *apart(ease(cut(jeans, bar((0, 3.75), (16, 3.75)))))))
    knit = poly([(6, 1), (12.75, 1), (12.75, 10.5), (6.5, 15), (1.5, 15), (1.5, 10), (6, 8)], [.75, .75, 2.5, 2, 2.25, 2.25, 1])
    add('sock', 'square', *shell(0, knit), *plates(0, bar((7.25, 4.5), (12.25, 4.5))), solid=plates(0, ease(cut(knit, bar((0, 4.5), (16, 4.5))))))


def draw(add):
    controls(add)
    office(add)
    tools(add)
    house(add)
    clothes(add)
