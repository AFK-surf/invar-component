"""Things of the desk, the workshop and the house.

The same measures as the two shards before it: the pen is 1.5, a line
cut out of a plate is 1, plates stand 1 apart, and every outline is cut from
circles and lines by `icon_cut`. Tools lean on the diagonal and are drawn
upright first, then turned as one.
"""
from math import cos, pi, radians, sin

from icon_bodies import open_frame
from icon_cut import (PEN, apart, bar, box, common, cut, disc, ease, fold, grow, join, mirror, pen, plates, poly, rail, rails,
                      ribbon, ring, round_, shell, shift, turn)
from icon_geom import arrowhead, circle_arc, fillet_chain, line, polar
from icon_parts import along, bead, bend, curve, dome, steady, wall, yielding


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
    knots = [box(1, 10, 6, 15, 1.25), box(10, 1, 15, 6, 1.25)]
    path = ('U', 1, 0, fillet_chain([(3.5, 10.5), (3.5, 3.5), (10.5, 3.5)], [0, 5, 0]))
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
    # The bar of `smartphone`, as far from the wall and a little longer.
    add('tablet', 'upright', ('B', 0, 10, [(2, 1), (14, 1), (14, 15), (2, 15)]), ('G', 0, 0, [(6.5, 11), (9.5, 11)]))
    add('webcam', 'upright', *shell(0, disc(8, 6.5, 5.5)), *plates(1, disc(8, 6.5, 2)), ('L', 0, 0, [(4, 14.25), (12, 14.25)]), ('L', 0, 0, [(8, 11.5), (8, 14.25)]),
        pivots=[(8, 14), (8, 6.5)], solid=(*plates(0, cut(disc(8, 6.5, 5.5), disc(8, 6.5, 2))), ('L', 0, 0, [(4, 14.25), (12, 14.25)]), ('L', 0, 0, [(8, 11.5), (8, 14.25)])))
    # As curves, for the renderer moves the end of a straight line with the pen, and these would lean another way at each.
    masts = [curve(0, line((x, 2), (u, 8))) for x, u in ((2.5, 4.75), (13.5, 11.25))]
    hub = ('B', 0, 10, [(1, 7.5), (15, 7.5), (15, 14.5), (1, 14.5)])
    add('router', 'square', *masts, hub, ('O', 1, 0, [(4.75, 11), (1, 0)]*2), pivots=[(8, 8), (4.75, 11)], solid=(*masts, hub, ('Q', 1, 0, rail(disc(4.75, 11, 1)[0], True))))
    drive = poly([(3.5, 2.5), (12.5, 2.5), (15, 6.25), (15, 13.5), (1, 13.5), (1, 6.25)], [1.5, 1.5, 1, 2.5, 2.5, 1])
    add('hard-drive', 'tray', *shell(0, drive), pen((1.75, 7.75), (14.25, 7.75)), ('O', 1, 0, [(11.5, 10.25), (1, 0)]*2),
        pivots=[(8, 8), (11.5, 10.25)], solid=plates(0, ease(cut(drive, bar((0, 7.5), (16, 7.5)), disc(11.5, 10.75, 1)), .5)))
    # The plug is a mass with its two contacts. As an outline it was the neck of a bottle.
    stick, contacts = box(3, 5.75, 13, 15, 1.5), [box(x, 2.25, x+1.5, 4, .25) for x in (5.75, 8.75)]
    plug = lambda foot, r: cut(box(4.5, 1, 11.5, foot, [.75, .75, r, r]), *contacts)
    add('usb-drive', 'upright', *steady(1, plug(6.75, .25)), *shell(0, stick), pivots=[(8, 10), (8, 6.25)],
        solid=(*plates(1, plug(4.75, .25)), *plates(0, stick)))
    card = poly([(5.5, 1), (14, 1), (14, 15), (2, 15), (2, 4.5)], [1, 1.75, 1.75, 1.75, 1])
    # The contacts hang from the edge, as those of `ethernet`, and part it when filled: loose in the plate they were two eyes.
    add('sd-card', 'upright', *shell(0, card), *[pen((x, 1.75), (x, 5)) for x in (7.25, 10.25)],
        solid=plates(0, ease(cut(card, *[bar((x, -2), (x, 5.5)) for x in (7.25, 10.25)]))))
    # A dome on the ground under one solid ball.
    pad, ball = box(1.5, 9.5, 14.5, 15, [4.25, 4.25, 1.25, 1.25]), ('K', 1, 0, [(8, 3.5), (2.5, 0)])
    add('joystick', 'upright', *shell(0, pad), ('L', 1, 0, [(8, 5.5), (8, 10.25)]), ball, pivots=[(8, 10.25)],
        solid=(*plates(0, pad), ('L', 1, 0, [(8, 5.5), (8, 10.25)]), ball), soft=True)
    beamer, eye, lamp = box(1, 2.5, 15, 13, 2.25), (9.75, 7.75), bar((3.75, 7.75), (5.75, 7.75))
    legs = [('L', 0, 0, [(x, 12), (x, 14)]) for x in (4, 12)]
    add('projector', 'tray', *shell(0, beamer), ('C', 1, 0, [eye, (2.5, 0)]), *plates(0, lamp), *legs, pivots=[(8, 8), eye],
        solid=(*plates(0, cut(beamer, disc(*eye, 2.5), lamp)), *plates(1, disc(*eye, 1)), *legs))
    # Band, cups and boom are given by their outside and lie on one line there, whatever the pen. The band ends in the cups.
    cup = box(1, 7.25, 4.75, 11.5, [.25, 1.25, 1.25, 1.25])
    add('headset', 'square', ('E', 0, 0, [(8, 8), (7, 7), (pi, pi)]), *steady(0, cup, mirror(cup)), ('A', 1, 10, [(15, 10), (15, 15), (8, 15)]))
    goggles = round_((4, 6.5, 3), (12, 6.5, 3), (12, 9.75, 3), (8, 12.75, -2), (4, 9.75, 3))
    add('vr-headset', 'tray', *shell(0, goggles), solid=plates(0, goggles))
    add('rss', 'square', *plates(0, disc(2.75, 13.25, 1.75)), ('U', 1, 0, circle_arc(2.5, 13.5, 6.25, 270, 360)), ('U', 2, 0, circle_arc(2.5, 13.5, 11.75, 270, 360)), pivots=[(2.5, 13.5)])
    # The front page, its title over its picture, and at its left the edge of the sheet it is folded from. With the picture on top and
    # the edge at the right it was a fuel pump.
    title, picture = bar((6.75, 5.5), (12, 5.5)), box(6.75, 7.75, 12, 11, .75)
    add('newspaper', 'tray', *shell(0, box(3.75, 2, 15, 14, [2.25, 2.25, 2.25, .25])), ('A', 0, 8, [(4.25, 5.5), (1, 5.5), (1, 14), (6, 14)]),
        *plates(0, picture), *plates(1, title),
        solid=plates(0, cut(box(4.25, 2, 15, 14, [2.25, 2.25, 2.25, .5]), picture, title), box(1, 5.5, 3.25, 14, [1.25, .5, .5, 1.25])))
    # Two rows, one level with the head and one with the shoulders: a single one between them is a minus, and that takes the person away.
    card, head, bust = box(1, 2.5, 15, 13.5, 2.25), disc(5.75, 6, 1.25), dome(5.75, 10.75, 2.25, .5)
    rows = [bar((9, 6), (12.25, 6)), bar((9, 9.5), (11.75, 9.5))]
    add('id-card', 'tray', *shell(0, card), *plates(1, head), *steady(1, bust), *plates(1, *rows), solid=plates(0, cut(card, head, bust, *rows)))
    easel = [('L', 0, 0, [(1.75, 1.75), (14.25, 1.75)]), ('L', 0, 0, [(6.75, 10.5), (5, 14.25)]), ('L', 0, 0, [(9.25, 10.5), (11, 14.25)])]
    # The line of `chart-line`, every piece of it at 45 degrees.
    trend = ('G', 1, 0, [(5.5, 7.25), (7.25, 5.5), (8.5, 6.75), (10.5, 4.75)])
    add('presentation', 'square', *easel, ('A', 0, 9, [(2, 2), (2, 11), (14, 11), (14, 2)]), trend,
        solid=(*easel, *plates(0, box(2, 1.75, 14, 11, [.25, .25, 2.25, 2.25])), trend))
    # Its corner is turned down as that of a page is: a line, and as wide a white in it. In the solid the slit leaves two plates with round corners.
    note = poly([(1.5, 1.5), (14.5, 1.5), (14.5, 9.25), (9.25, 14.5), (1.5, 14.5)], [2.25, 2.25, 1, 1, 2.25])
    slit = ribbon(fillet_chain([(8, 17), (8, 8), (17, 8)], 1))
    add('sticky-note', 'square', *shell(0, note), fold(0, 8, 8, 13.75, 13.75), solid=plates(0, *apart(ease(cut(note, slit), .5))))
    # A ring and two ribbons, all of the pen. In the solid the card ends over the seal in a level edge: cut round it, it keeps a horn there.
    x, y, r = 11.75, 9, 2.75
    paper, seal = box(1, 1, 15, 11.75, 2.5), disc(x, y, r)
    tails = [pen(polar(x, y, r-.75, 90-s*35), (x+s*1.75, 14.25), part=1) for s in (-1, 1)]
    add('certificate', 'square', *rails(0, yielding(paper, grow(seal, .25))), *plates(0, bar((3.75, 4.75), (11, 4.75)), bar((3.75, 8), (6.75, 8))), ('C', 0, 0, [(x, y), (r, 0)]), *tails,
        pivots=[(8, 7), (x, y+r-.75)], solid=(*plates(0, ease(cut(paper, box(x-r-1, y-r-1, 20, 20, [r+1, 0, 0, 0]), bar((3.75, 3.75), (11, 3.75)), bar((3.75, 7), (6.25, 7))), .5)), *plates(0, seal), *tails))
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
    # The blade is flat and the hilt is not, so each is a part: they look different from their edge as it is rolled.
    add('sword', 'diagonal', *shell(0, steel), *plates(1, hilt), pivots=[(4, 12), polar(8, 8, 3.75, 135)],
        solid=(*plates(0, cut(steel, turn(bar((8, 1.5), (8, 7.5)), 45))), *plates(1, hilt)))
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
    # The back runs down to the seat, which is one line: a box over a slab was a monitor on a table. Filled, it stands on its two posts.
    back, seat = bend([(4.25, 8.75), (4.25, 1.75), (11.75, 1.75), (11.75, 8.75)], [0, 1.75, 1.75, 0]), pen((2.75, 8.75), (13.25, 8.75))
    props = [pen((8+s*3.75, 8.75), (8+s*4.5, 14.25)) for s in (-1, 1)]
    rest = ease(cut(box(3.5, 1, 12.5, 8.75, [2.5, 2.5, 0, 0]), box(5, 6, 11, 17, 0)))
    add('chair', 'upright', back, seat, *props, solid=(*plates(0, rest), seat, *props))
    # A small door over a tall one, down to the floor: on feet it was a bedside cabinet.
    cold, pulls = box(2.5, 1, 13.5, 15, 2), [bar((6.25, 3.5), (6.25, 5.5)), bar((6.25, 9.25), (6.25, 12.25))]
    add('fridge', 'upright', *shell(0, cold), *plates(0, bar((3.25, 7.25), (12.75, 7.25))), *plates(1, *pulls),
        solid=(*plates(0, ease(cut(cold, bar((0, 7.5), (16, 7.5)), *pulls))), *plates(1)))
    drum = box(1.5, 1, 14.5, 15, 2)
    add('washing-machine', 'square', *shell(0, drum), *plates(1, ring(8, 9.25, 3.25)), *plates(0, bar((4.25, 4.25), (6.25, 4.25)), disc(11, 4.25, .75)), pivots=[(8, 8), (8, 9.25)],
        solid=(*plates(0, cut(drum, disc(8, 9.25, 3.75), bar((4.25, 3.75), (6.25, 3.75)), disc(11, 3.75, .75))), *plates(1, ease(common(disc(8, 9.25, 2.75), box(0, 9.25, 16, 16, 0))))))
    tub, rim = box(2.5, 8, 13.5, 13.5, [.25, .25, 4, 4]), ('L', 0, 0, [(1.75, 8.25), (14.25, 8.25)])
    tap = bend([(3.25, 8), (3.25, 1.75), (6.75, 1.75), (6.75, 4)], [0, 1.75, 1.75, 0])  # on up from the wall of the tub
    pegs = [('L', 0, 0, [(5, 12.5), (4.25, 14.25)]), ('L', 0, 0, [(11, 12.5), (11.75, 14.25)])]
    add('bathtub', 'square', *shell(0, tub), rim, tap, *pegs, solid=(*plates(0, tub), rim, tap, *pegs), soft=True)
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
    # The straps are the sides run on, one line each: between two walls of their own there was no white.
    cloth = [(4.75, 1.75), (5.5, 7.5), (2, 14.25), (14, 14.25), (10.5, 7.5), (11.25, 1.75)]
    gown, neck = bend(cloth, [0, 1.5, 1, 1, 1.5, 0]), ('U', 0, 0, circle_arc(8, 1.5, 3.5, 31, 149))
    add('dress', 'upright', gown, neck, solid=(gown, neck, *plates(0, ease(cut(poly(cloth, [0, 1.5, 1, 1, 1.5, 0]), disc(8, 1.5, 3.5), box(0, 0, 16, 4.25, 0))))))
    # The legs stand apart, a whole pen up to the crotch: closer, their two walls were one post. Without a waistband they are a horseshoe.
    # They fall nearly straight: `shorts` are the wide ones.
    jeans = poly([(3, 1), (13, 1), (14, 15), (9.25, 15), (8.5, 8.25), (7.5, 8.25), (6.75, 15), (2, 15)], [1, 1, 1, 1, .5, .5, 1, 1])
    add('pants', 'upright', wall(0, jeans), curve(0, line((3.5, 4.75), (12.5, 4.75))), solid=plates(0, *apart(ease(cut(jeans, bar((0, 4.5), (16, 4.5)))))))
    # A tube of one width: a round heel, a wide bend over the instep, half a circle at the toes.
    knit = round_((8.5, 2, 1), (12.5, 2, 1), (10, 9.75, 3.5), (4.25, 11.5, 3), (6, 6.5, -1.5))
    add('sock', 'square', wall(0, knit), bend([(8.25, 4.75), (12.75, 4.75)], 0), solid=plates(0, ease(cut(knit, bar((0, 4.75), (16, 4.75))))), soft=True)


def draw(add):
    controls(add)
    office(add)
    tools(add)
    house(add)
    clothes(add)
