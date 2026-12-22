"""Objects made of parts that are fixed to each other.

One part is a closed outline, and every other one runs into its wall (`moored`).
A gap is kept for what is loose in life: steam, light, drops, a coin in the air.
"""
from math import pi, sqrt

from icon_cut import (AIR, PEN, almond, apart, arc, bar, box, common, cut, disc, ease, grow, join, mirror, pen, plates, poly, rails, ribbon,
                      round_, shell, shift, turn)
from icon_geom import chain, circle_arc, fillet_chain, line, polar, spin, valley

from .shard_e_world import bend, bowl, cloud, dome
from .shard_f_things import behind, engraved, moored
from .shard_h_life import lean


def ring_(x, y, r, part=0):
    return 'C', part, 0, [(x, y), (r, 0)]


def bead(x, y, r=.75, part=0):
    return 'K', part, 0, [(x, y), (r, 0)]


def curve(part, *runs):
    return 'U', part, 0, chain(*runs)


def leaned(part, *points, kind='L', angle=45):
    return kind, part, 0, spin(list(points), angle)


def food(add):
    cob, husk = box(4.75, 1, 11.25, 13, 3.25), poly([(1.75, 5.25), (8, 10.75), (14.25, 5.25), (13, 12), (10.5, 15), (5.5, 15), (3, 12)], [.75, .5, .75, 2, 2, 2, 2])
    kernels = [bead(8, 4.25), bead(8, 6.75)]
    add('corn', 'upright', *shell(1, husk), *rails(0, moored(cob, husk)), *kernels, pivots=[(8, 15), (8, 12)],
        solid=(*plates(1, husk), *plates(0, *behind(cut(cob, disc(8, 4.25, .75), disc(8, 6.75, .75)), husk))))
    bun, link = lean(box(2.75, 1.5, 13.25, 14.5, 5)), lean(box(5.5, -1.25, 10.5, 17.25, 2.5))
    sauce = spin(chain(circle_arc(8, 5.5, 1.25, -90, 90), circle_arc(8, 8, 1.25, 270, 90), circle_arc(8, 10.5, 1.25, -90, 90)), 45)
    add('hot-dog', 'diagonal', *shell(0, bun), *rails(0, moored(link, bun)), ('U', 1, 0, sauce), pivots=[(8, 8)], solid=(*plates(0, cut(bun, ribbon(sauce))), *plates(0, *behind(link, bun))))
    tub, puff = poly([(2.25, 7.5), (13.75, 7.5), (12.25, 15), (3.75, 15)], [.75, .75, 1.25, 1.25]), cloud((4.25, 6.5, 2.25), (6.5, 3.5, 2.25), (10, 3.5, 2.5), (11.75, 6.5, 2.25), nick=.25)
    folds = bar((6.25, 9), (6.75, 13.5), 1), bar((9.75, 9), (9.25, 13.5), 1)
    add('popcorn', 'upright', *shell(0, tub), *plates(0, *folds), *rails(1, moored(puff, tub)), pivots=[(8, 14.5), (8, 6.5)], solid=(*plates(0, cut(tub, *folds)), *plates(1, *behind(puff, tub))))
    crumbs = [(lambda c: bar(polar(*c, .875, a+t), polar(*c, .875, a+t+180)))(polar(8, 8, 4.125, a)) for a, t in ((20, 70), (92, 90), (165, 75), (235, 80), (305, 90))]
    add('donut', 'disc', ring_(8, 8, 7), ring_(8, 8, 2.75), *plates(1, *crumbs), solid=(*plates(0, cut(disc(8, 8, 7), disc(8, 8, 2), *crumbs)), *plates(1)))
    mid, lobes = box(5, 4.25, 11, 14.75, 3), [disc(5.5, 9.5, 4.5), disc(10.5, 9.5, 4.5)]
    stalk = bend([(8, 5), (8, 1.75), (10.25, 1.75)], [0, 1, 0])
    add('pumpkin', 'square', *shell(0, mid), *rails(0, [r for s in lobes for r in moored(s, mid)]), stalk, solid=(*plates(0, mid, *[p for s in lobes for p in behind(s, mid)]), stalk))
    bulb = ease(join(disc(8, 9.25, 5.75), poly([(6.5, 5), (7.25, .75), (8.75, .75), (9.5, 5)], [0, .5, .5, 0])), 1.5)
    skins = [('Q', 0, 0, circle_arc(13.25, 9.5, 7.5, 143, 205)), ('Q', 0, 0, circle_arc(2.75, 9.5, 7.5, 37, -25))]
    add('onion', 'upright', *shell(0, bulb), *skins, solid=plates(0, cut(bulb, arc(13.25, 9.5, 7.5, 152, 205), arc(2.75, 9.5, 7.5, 28, -25))))
    chili, stem = ease(cut(common(disc(4.5, 4.75, 10), box(3, 4.5, 16, 16, 0)), disc(3.5, 3.25, 7.25)), .75), pen((12.5, 5), (12.5, 1.75))
    add('pepper', 'square', *shell(0, chili), stem, solid=(*plates(0, chili), stem))
    melon = ease(common(disc(8, 1.5, 13), poly([(8, 0), (17, 16), (-1, 16)], 0)), 1)
    rind, pips = circle_arc(8, 1.5, 9, 63, 117), [disc(8, 6, .75), disc(8, 8.25, .75)]
    add('watermelon', 'square', *shell(0, melon), ('U', 0, 0, rind), *plates(1, *pips), solid=(*plates(0, *apart(ease(cut(melon, arc(8, 1.5, 9, 50, 130, AIR), *pips), .25))), *plates(1)))
    root, tops = round_((9, 7, 3.25), (2.75, 13.25, 1)), [pen((11, 5), q, part=1) for q in ((11, 1.75), (13.5, 2.5), (14.25, 5))]
    add('carrot', 'diagonal', *shell(0, root), *tops, pivots=[(3, 13), (9, 7)], solid=(*plates(0, root), *tops))
    pine = box(3.25, 5.25, 12.75, 15, [3.5, 3.5, 4, 4])
    crown = poly([(8, 6.5), (5.5, 5.25), (4, 1.25), (6.5, 2.75), (8, .75), (9.5, 2.75), (12, 1.25), (10.5, 5.25)], [.5, .75, .5, .5, .5, .5, .5, .75])
    net = [('G', 0, 0, [(4.5, 12.75), (11.75, 8)]), ('G', 0, 0, [(11.5, 12.75), (4.25, 8)])]
    add('pineapple', 'upright', *shell(0, pine), *net, *plates(1, crown), pivots=[(8, 15), (8, 6)],
        solid=(*plates(0, *[p for q in behind(pine, crown) for p in engraved(q, *net)]), *plates(1, crown)))
    slab = box(3, 1, 13, 15, 1.5)
    cuts = [('G', 0, 0, [(8, 2), (8, 14)]), *[('G', 0, 0, [(4, y), (12, y)]) for y in (6, 10)]]
    add('chocolate', 'upright', *shell(0, slab), *cuts, solid=plates(0, *apart(ease(cut(slab, bar((8, 0), (8, 16)), bar((0, 5.75), (16, 5.75)), bar((0, 10.25), (16, 10.25)))))))
    chop, fat = ease(join(disc(5.75, 6.75, 4.75), disc(11.25, 9.75, 3.75)), 2), bar((8.25, 8.5), (10.75, 9.25), PEN)
    add('steak', 'square', *shell(0, chop), *plates(1, disc(5.25, 6, 1.25), fat), solid=(*plates(0, cut(chop, disc(5.25, 6, 1.25), fat)), *plates(1)))
    berry, pits = round_((8, 12, 3), (5.25, 6.75, 3.75), (10.75, 6.75, 3.75)), [disc(5.75, 7.5, .75), disc(10.25, 7.5, .75), disc(8, 10.5, .75)]
    calyx = pen((8, 4), (8, 1.75), part=1), bend([(4.5, 2.5), (8, 4.25), (11.5, 2.5)], [0, 1, 0], 1)
    add('strawberry', 'upright', *shell(0, berry), *plates(0, *pits), *calyx, pivots=[(8, 15), (8, 4)],
        solid= (*plates(0, cut(berry, *pits)), *calyx))
    tufts, trunk = cloud((4.25, 6.25, 3.25), (8, 4.5, 3.5), (11.75, 6.25, 3.25), nick=.25), poly([(3.5, 8), (12.5, 8), (10.25, 11.25), (10.25, 15), (5.75, 15), (5.75, 11.25)], [0, 0, 1, 1, 1, 1])
    add('broccoli', 'square', *shell(0, tufts), *rails(0, moored(trunk, tufts)), solid=plates(0, tufts, box(5.75, 10.5, 10.25, 15, [.25, .25, 1, 1])))
    sweet, twist = disc(8, 8, 3.75), poly([(-.25, 4.75), (6, 8), (-.25, 11.25)], [1, 0, 1])
    twists = [turn(twist, -45), turn(mirror(twist), -45)]
    add('candy', 'diagonal', *shell(0, sweet), *rails(1, [r for t in twists for r in moored(t, sweet)]), pivots=[(8, 8)], solid=(*plates(0, sweet), *plates(1, *[p for t in twists for p in behind(t, sweet)])))
    tray, sticks = poly([(2, 7), (14, 7), (12.25, 15), (3.75, 15)], [.75, .75, 1.25, 1.25]), [pen((x, y), (x, 7.5), part=1) for x, y in ((4.25, 3.25), (6.75, 1.75), (9.25, 2.5), (11.75, 1.75))]
    add('fries', 'upright', *shell(0, tray), *sticks, pivots=[(8, 15), (8, 7)], solid=(*plates(0, tray), *sticks))
    bowl_, noodle = bowl(8, 8.25, 6.75, .75), [pen((1.75, 2.5), (14.25, 2.5), part=1), *[pen((x, 2.5), (x, 9), part=1) for x in (5, 8, 11)]]
    add('noodles', 'square', *shell(0, bowl_), *noodle, pivots=[(8, 15), (8, 7)], solid=(*plates(0, bowl_), *noodle))
    fish, rice = box(1, 2.75, 15, 8.75, [4, 4, 2, 2]), box(2.25, 7, 13.75, 13.75, [0, 0, 2.5, 2.5])
    seams = [pen((x, 3.75), (x-1.25, 7.75), part=1) for x in (6.75, 10.5)]
    add('sushi', 'square', *rails(0, moored(rice, fish)), *shell(1, fish), *seams, pivots=[(8, 13.5), (8, 7.5)],
        solid=(*plates(0, box(2.25, 9.75, 13.75, 13.75, [.25, .25, 2.5, 2.5])), *plates(1, *apart(ease(cut(fish, *[bar((x+1.25, 0), (x-1.75, 9.6)) for x in (6.75, 10.5)]))))))
    crust, cone = ('U', 0, 0, circle_arc(8, 17.25, 13.5, -118, -62)), bend([(2.75, 5), (8, 14.25), (13.25, 5)], [0, .5, 0])
    bits = [disc(6.75, 6.75, 1), disc(9, 9, 1)]
    wedge = ease(common(poly([(1.5, 3), (8, 15), (14.5, 3)], [0, 1, 0]), disc(8, 17.25, 12)), .5)
    add('pizza', 'square', crust, cone, *plates(1, *bits), solid=(crust, *plates(0, cut(wedge, *bits)), *plates(1)))
    peel = ease(cut(disc(7.25, 7.25, 7.5), disc(4.25, 4.25, 6.75)), .75)
    add('banana', 'square', *shell(0, peel), solid=plates(0, peel))


def kitchen(add):
    pot, lid = box(2.5, 4, 13.5, 15, [3, 3, 2.25, 2.25]), box(4.25, 1, 11.75, 6, .75)
    add('jar', 'upright', *shell(0, pot), pen((3.25, 9), (12.75, 9)), *rails(1, moored(lid, pot)), pivots=[(8, 15), (8, 4)], solid=(*plates(0, cut(pot, bar((5.5, 9), (10.5, 9)))), *plates(1, *behind(lid, pot))))
    bib = ease(cut(box(2.25, 4.5, 13.75, 15, [.75, .75, 2.5, 2.5]), disc(1.75, 5, 3.75), disc(14.25, 5, 3.75)), .5)
    loop, pouch = bend([(6.25, 5), (6.25, 1.75), (9.75, 1.75), (9.75, 5)], [0, 1.5, 1.5, 0]), pen((6, 10.5), (10, 10.5))
    add('apron', 'upright', *shell(0, bib), loop, pouch, pivots=[(8, 2)], solid=(*plates(0, *engraved(bib, pouch)), loop))
    wire, grip = lean(round_((8, 3, 3.5), (8, 10.5, 1))), lean(box(6.75, 10.5, 9.25, 17, 1.25))
    spoke = leaned(1, (8, 0), (8, 11))
    add('whisk', 'diagonal', *plates(0, grip), *rails(1, moored(wire, grip)), spoke, pivots=[(3, 13)], solid=(*plates(0, grip), *plates(1, *apart(ease(cut(wire, grow(grip), lean(bar((8, 1.5), (8, 8)))), .25)))))
    basin, tap = bowl(8, 7.5, 7, 1), bend([(4.75, 8), (4.75, 1.75), (9.5, 1.75), (9.5, 4)], [0, 1.75, 1.5, 0])
    add('sink', 'square', *shell(0, basin), tap, solid=(*plates(0, basin), tap))
    pan, cover = box(3, 7.5, 13, 14.75, [.5, .5, 2.75, 2.75]), dome(8, 9.5, 5.75, .25)
    ears, knob = [pen((1.75, 9.75), (3.5, 9.75)), pen((12.5, 9.75), (14.25, 9.75))], pen((8, 1.75), (8, 4.25), part=1)
    add('pot', 'square', *shell(0, pan), *ears, *rails(1, moored(cover, pan)), knob, pivots=[(8, 14), (3, 4)], solid=(*plates(0, pan), *ears, *plates(1, ease(cut(cover, box(0, 6.75, 16, 16, 0)), .25)), knob))
    urn, spout = box(3.5, 5.25, 12.25, 14.75, [4.25, 4.25, 4, 4]), bend([(11.5, 11.5), (13, 10), (14.25, 6.25)], [1.25])
    ear, foot, tip = ('U', 0, 0, circle_arc(4.25, 9.75, 2.5, 110, 250)), pen((5.75, 14.25), (10, 14.25)), pen((8, 3), (8, 6), part=1)
    add('teapot', 'square', *shell(0, urn), spout, ear, foot, tip, pivots=[(8, 14), (8, 5)], solid=(*plates(0, urn), spout, ear, foot, tip))
    body, arch = poly([(4.25, 6), (11.25, 6), (13, 14.5), (2.5, 14.5)], 1), ('U', 0, 0, circle_arc(7.75, 5.25, 3.5, 165, 375))
    beak = bend([(12, 10.25), (13, 9.25), (14.25, 6)], [.5])
    add('kettle', 'square', *shell(0, body), arch, beak, solid=(*plates(0, body), arch, beak))
    jug, motor = poly([(3, 1), (13, 1), (11.5, 10), (4.5, 10)], [.75, .75, .25, .25]), box(3.5, 9, 12.5, 15, 1)
    add('blender', 'upright', *shell(0, jug), *rails(0, moored(motor, jug)), bead(8, 12), pen((8.75, 5.5), (11.5, 5.5)), solid=plates(0, cut(jug, bar((8.75, 5.5), (11, 5.5))), *behind(cut(motor, disc(8, 12.5, .75)), jug)))
    bottle, teat, marks = box(4, 6.75, 12, 15, [1, 1, 2.5, 2.5]), poly([(6.75, 1), (9.25, 1), (10, 6.5), (6, 6.5)], [1, 1, .25, .25]), [bar((8.25, 9.75), (10.75, 9.75)), bar((8.25, 12), (10.75, 12))]
    add('baby-bottle', 'upright', *shell(0, bottle), pen((4, 6.75), (12, 6.75)), *plates(0, *marks), *plates(1, teat), pivots=[(8, 15)], solid=(*plates(0, cut(box(4, 7.25, 12, 15, [.25, .25, 2.5, 2.5]), *marks)), pen((4, 6.75), (12, 6.75)), *plates(1, teat)))
    head, straw = box(1.25, 5, 14.75, 10, 1.25), [pen((x, 9.5), (x, y), part=2) for x, y in ((4.5, 13.25), (8, 14.25), (11.5, 13.25))]
    sheet = bend([(4.5, 5.75), (4.5, 1.75), (11.5, 1.75), (11.5, 5.75)], [0, 1, 1, 0], 1)
    add('shredder', 'square', *shell(0, head), sheet, *straw, pivots=[(8, 8)], solid=(*plates(0, head), sheet, *straw))
    oven, door = box(1, 2.75, 15, 13.25, 2.25), pen((9.75, 3.5), (9.75, 12.5))
    knobs = [disc(12, 6.25, .75), disc(12, 9.75, .75)]
    add('microwave', 'tray', *shell(0, oven), door, *plates(1, *knobs), solid=(*plates(0, cut(oven, box(3.25, 5, 8.75, 11, .75), *knobs)), *plates(1)))
    crate = box(2.25, 6.5, 13.75, 15, [.5, .5, 2, 2])
    flaps = [('U', 1, 0, fillet_chain([(8-s*5, 7.25), (8-s*6.25, 3), (8-s*2, 3), (8, 7.25)], [0, .75, .75, 0])) for s in (1, -1)]
    add('box-open', 'square', *shell(0, crate), *flaps, pivots=[(8, 11), (8, 6)], solid=(*plates(0, crate), *flaps))


def house(add):
    seat, rest = poly([(1, 6.5), (4.75, 6.5), (4.75, 9.5), (11.25, 9.5), (11.25, 6.5), (15, 6.5), (15, 13), (1, 13)], [1.5, 1.5, .25, .25, 1.5, 1.5, 1.5, 1.5]), box(3, 2.5, 13, 11, [2.25, 2.25, .25, .25])
    legs = pen((3.25, 12.5), (3.25, 14.25)), pen((12.75, 12.5), (12.75, 14.25))
    add('sofa', 'square', *shell(0, seat), *legs, *rails(1, moored(rest, seat)), pivots=[(8, 13), (8, 8)], solid=(*plates(0, seat), *legs, *plates(1, poly([(3, 2.5), (13, 2.5), (13, 5.75), (10.5, 5.75), (10.5, 8.75), (5.5, 8.75), (5.5, 5.75), (3, 5.75)], [2.25, 2.25, .5, .25, .25, .25, .25, .5]))))
    glow, cords = box(1.75, 3.75, 14.25, 12.25, 4.25), [pen((8, 1.75), (8, 4.5)), pen((8, 11.5), (8, 14.25))]
    ribs = [('Q', 1, 0, circle_arc(10.5, 8, 5, 140, 220)), ('Q', 1, 0, circle_arc(5.5, 8, 5, 40, -40))]
    add('lantern', 'upright', *shell(0, glow), *cords, *ribs, pivots=[(8, 1.75)], solid=(*plates(0, *engraved(glow, *ribs)), *plates(1), *cords))
    post, base, shade = bend([(3.75, 14.25), (3.75, 1.75), (11, 1.75), (11, 4.5)], [0, 2, 1.5, 0]), pen((1.75, 14.25), (5.75, 14.25)), dome(11, 7.5, 3.5, .75)
    glare = [pen((x, 9.75), (y, 11.5), part=1) for x, y in ((8.75, 8), (13.25, 14))]
    add('street-lamp', 'upright', post, base, *plates(0, shade), *glare, pivots=[(5.5, 14), (11, 8)], solid=(post, base, *plates(0, shade), *glare))
    spine, teeth = box(1, 2.75, 15, 7.5, 1.5), [pen((x, 7), (x, 13.25)) for x in (1.75, 4.875, 8, 11.125, 14.25)]
    add('comb', 'strip', *shell(0, spine), *teeth, solid=(*plates(0, spine), *teeth))
    reel = box(4, 1, 12, 15, .25)
    rims, yarn = [pen((3.5, 1.75), (12.5, 1.75)), pen((3.5, 14.25), (12.5, 14.25))], [('G', 1, 0, [(4.75, y), (11.25, y-1.5)]) for y in (6, 8.75, 11.5)]
    add('spool', 'upright', *shell(0, reel), *rims, *yarn, solid=(*rims, *plates(0, *apart(ease(cut(box(4, 4, 12, 12, .5), *[bar((2, y+.9), (14, y-1.9)) for y in (7.25, 10)]))))))
    lift, up = box(1.5, 1.5, 14.5, 14.5, 2.5), poly([(5.5, 5.75), (7.25, 9.5), (3.75, 9.5)], .5)
    down = turn(up, 180, (8, 7.75))
    add('elevator', 'square', *shell(0, lift), *plates(1, up, down), pivots=[(8, 8)], solid=(*plates(0, cut(lift, up, down)), *plates(1)))
    keys = box(4, 1, 12, 15, 2.75)
    marks = [disc(8, 4.75, 1.25), bar((6.75, 8.5), (9.25, 8.5)), bar((6.75, 11), (9.25, 11))]
    add('remote', 'upright', *shell(0, keys), *plates(1, *marks), solid=(*plates(0, cut(keys, *marks)), *plates(1)))
    pales, slats = [poly([(x, 3.5), (x+1.75, 1), (x+3.5, 3.5), (x+3.5, 14.5), (x, 14.5)], [.5, .75, .5, .5, .5]) for x in (1.25, 6.25, 11.25)], [pen((3, y), (13, y)) for y in (6.25, 11)]
    add('fence', 'square', *plates(0, *pales), *slats, solid=(*plates(0, *pales), *slats))
    handle, brush = leaned(0, (8, -.5), (8, 8)), lean(poly([(5.75, 7.5), (10.25, 7.5), (12.5, 15.25), (3.5, 15.25)], [1.25, 1.25, .75, .75]))
    straws = [leaned(0, (x, 11.5), (x, 14.5), kind='G') for x in (6.75, 9.25)]
    add('broom', 'diagonal', *shell(0, brush), handle, *straws, solid=(*plates(0, *engraved(brush, *straws)), handle))
    silo, frame = turn(box(6, 5, 10.5, 11.5, 1.75), 32.6, (8.25, 8.25)), [pen((13.25, 1.75), (5.25, 14.25)), pen((1.75, 14.25), (8.25, 14.25))]
    add('vacuum', 'square', *shell(0, silo), *frame, pivots=[(8, 13.5)], solid=(*plates(0, silo), *frame))
    back, planks = box(2, 2.25, 14, 7.25, 1.25), [pen((1.75, 9.75), (14.25, 9.75)), pen((4, 6.75), (4, 13.5)), pen((12, 6.75), (12, 13.5))]
    add('bench', 'square', *shell(0, back), *planks, solid=(*plates(0, back), *planks))
    pan, tank = poly([(2, 7), (14.75, 7), (13, 11), (9.75, 12), (10.25, 15), (4, 15), (4, 11)], [.75, .75, 2.5, 1, .75, .75, 1]), box(2, 1, 6.75, 9, [1, 1, 0, 0])
    add('toilet', 'square', *shell(0, pan), *rails(0, moored(tank, pan)), solid=plates(0, pan, *behind(tank, pan)))
    hood, door, post = box(1, 2.5, 15, 10.75, [4, 4, .75, .75]), bend([(4.5, 3.25), (8.25, 3.25), (8.25, 10)], [0, 3, 0]), pen((8, 10), (8, 14.25))
    flag = pen((10.75, 6.75), (12, 6.75), part=1)
    add('mailbox', 'square', *shell(0, hood), door, post, flag, pivots=[(8, 13.5), (11.5, 7.5)], solid=(*plates(0, *engraved(hood, flag)), post, *plates(1)))


def wear(add):
    sole = ease(cut(poly([(1.25, 2.5), (6.75, 2.5), (10.5, 6.75), (14.75, 7), (14.75, 14), (1.25, 14)], [1, .75, 2, 3, 1, 1]), disc(3.75, 2, 1.75)), .5)
    add('sneaker', 'square', *shell(0, sole), pen((2, 10.5), (14, 10.5)), solid=plates(0, *apart(ease(cut(sole, bar((0, 10.75), (16, 10.75)))))))
    hiker = poly([(2, 1), (9.5, 1), (9.5, 6.25), (15, 8), (15, 15), (2, 15)], [1, 1, 1.5, 2.5, 1, 1])
    add('boot', 'square', *shell(0, hiker), pen((3, 10.75), (14, 10.75)), solid=plates(0, *apart(ease(cut(hiker, bar((0, 11.25), (16, 11.25)))))))
    pump, heel = ease(poly([(1, 14), (1, 11.5), (5.5, 9.5), (10.75, 2), (14.5, 1.5), (14.5, 6.25), (9.25, 10.5), (6, 14)], [1, 1, 4, 1, .75, 2, 4, 2]), .25), pen((13.75, 5), (13.75, 13.75))
    add('high-heel', 'square', *plates(0, pump), heel, solid=(*plates(0, pump), heel))
    skate = poly([(2, 1), (7.75, 1), (7.75, 5), (14, 6.75), (14, 10.5), (2, 10.5)], [1, 1, 1.5, 2.25, .75, .75])
    blade = pen((4, 10), (4, 14)), pen((11, 10), (11, 14)), curve(0, line((1.75, 14.25), (13, 14.25)), circle_arc(13, 13, 1.25, 90, 20))
    add('ice-skate', 'square', *shell(0, skate), *blade, solid=(*plates(0, skate), *blade))
    buckle, strap = box(1, 3, 8, 13, 1.75), box(4, 5, 15, 11, [0, 2, 2, 0])
    tongue, hole = pen((4.5, 8), (7.25, 8), part=1), disc(10.75, 8, .75)
    add('belt', 'strip', *rails(0, moored(strap, buckle)), *plates(0, hole), *shell(1, buckle), tongue, pivots=[(8, 8)],
        solid=(*plates(0, *behind(cut(strap, hole), buckle)), *plates(1, cut(buckle, box(3, 5.25, 6, 10.75, .5)))))
    veil, bands, folds = box(3.5, 4, 12.5, 12.5, [1.5, 1.5, 4, 4]), [box(.75, 5, 6, 10, 2), box(10, 5, 15.25, 10, 2)], [bar((6, 7), (10, 7)), bar((6, 9.25), (10, 9.25))]
    loops = rails(0, [r for e in bands for r in moored(e, veil)])
    add('masked', 'strip', *shell(0, veil), *loops, *plates(1, *folds), pivots=[(8, 8)], solid=(*plates(0, cut(veil, *folds)), *loops, *plates(1)))
    crown, brim = dome(6.75, 12, 6, .75), ('U', 1, 0, circle_arc(11.25, 14.25, 3, -90, -35))
    seam = 'Q', 0, 0, circle_arc(1.25, 12, 7.25, -38, -6)
    add('cap', 'strip', *shell(0, crown), seam, brim, pivots=[(8, 11)], solid=(*plates(0, crown), brim))
    felt, dip = ('U', 1, 0, fillet_chain([(4, 11.5), (5, 3.25), (8, 4.75), (11, 3.25), (12, 11.5)], [0, 1.25, 1.5, 1.25, 0])), ('U', 0, 0, circle_arc(8, 6, 6.75, 25, 155))
    dent = poly([(3.25, 11), (4.5, 2.25), (8, 4), (11.5, 2.25), (12.75, 11)], [.25, 1.75, 1.5, 1.75, .25])
    add('cowboy-hat', 'square', dip, felt, pen((4.5, 8.75), (11.5, 8.75), part=1), pivots=[(8, 12.5), (8, 11.5)], solid=(dip, *plates(1, *apart(ease(cut(dent, bar((0, 8.5), (16, 8.5))), .25)))))
    silk, brim = bend([(4.75, 12.5), (4.25, 2.25), (11.75, 2.25), (11.25, 12.5)], [0, .75, .75, 0]), bend([(1.75, 11), (3.25, 13.25), (12.75, 13.25), (14.25, 11)], [0, 1.5, 1.5, 0])
    add('top-hat', 'square', silk, brim, pen((4.5, 9), (11.5, 9)), solid= (brim, *plates(0, ease(cut(poly([(3.5, 1.5), (12.5, 1.5), (12, 11.25), (4, 11.25)], [1.25, 1.25, .25, .25]), bar((0, 8.5), (16, 8.5))), .25))))
    dial, straps = disc(8, 8, 4.25), box(4.75, 1, 11.25, 15, 1)
    hands = bend([(8, 6.25), (8, 8.25), (9.25, 8.25)], [0, .5, 0], 1)
    add('watch', 'upright', *shell(0, dial), *rails(0, moored(straps, dial)), hands, solid=(*plates(0, *engraved(dial, hands), *behind(straps, dial)), *plates(1)))
    lens = box(1, 5, 6.75, 11.5, [1, 1, 2.75, 2.75])
    add('glasses', 'strip', *shell(0, lens), *shell(0, mirror(lens)), pen((6, 6.5), (10, 6.5)), solid=(*plates(0, lens, mirror(lens)), pen((6, 6.5), (10, 6.5))))
    wing, knot = poly([(1, 3.25), (6.75, 6), (6.75, 10), (1, 12.75)], [1.25, .75, .75, 1.25]), box(6, 5.5, 10, 10.5, 1)
    add('bow-tie', 'strip', *shell(0, wing), *shell(0, mirror(wing)), *plates(1, knot), solid=(*plates(0, *behind(wing, knot), *behind(mirror(wing), knot)), *plates(1, knot)))
    silk, noose = poly([(6.25, 4.75), (9.75, 4.75), (12, 11.5), (8, 15.25), (4, 11.5)], [.25, .25, .75, .75, .75]), poly([(4.5, .75), (11.5, .75), (10, 6), (6, 6)], [.75, .75, 0, 0])
    add('tie', 'upright', *shell(0, silk), *rails(1, moored(noose, silk)), pivots=[(8, 3)], solid=(*plates(0, *behind(silk, ease(noose, .25))), *plates(1, ease(noose, .25))))
    chain_, gem = ('U', 0, 0, circle_arc(8, 2, 6.25, 0, 180)), disc(8, 11.75, 3)
    add('necklace', 'upright', chain_, *shell(1, gem), pivots=[(8, 2.5)], solid=(chain_, *plates(1, gem)))
    vest = poly([(3.5, 1), (5.75, 1), (5.75, 4.75), (10.25, 4.75), (10.25, 1), (12.5, 1), (12.5, 5), (14, 7), (14, 15), (2, 15), (2, 7), (3.5, 5)], [.5, .5, 2, 2, .5, .5, 1, 1, .75, .75, 1, 1])
    seven = bend([(6.25, 8), (9.5, 8), (7.75, 12)], [0, .75, 0], 1)
    add('jersey', 'upright', *shell(0, vest), seven, solid=(*plates(0, cut(vest, ribbon(seven[3]))), *plates(1)))
    palm, cuff = ease(join(box(5, 1, 13.5, 15, [4.25, 4.25, 1, 1]), turn(box(2, 3, 6, 10.5, 2), -25, (6, 9))), .75), pen((5.75, 11.25), (12.75, 11.25))
    add('mitten', 'upright', *shell(0, palm), cuff, solid=plates(0, *apart(ease(cut(palm, bar((0, 11.75), (16, 11.75)))))))
    glove, cuff = ease(join(box(4, 1, 14.25, 10.5, [4.5, 4.5, 3, 3]), box(1.5, 4.5, 6.5, 10.75, 2.25), box(5.25, 9, 12.75, 15, 1)), .75), pen((6, 11.5), (12, 11.5))
    add('boxing-glove', 'upright', *shell(0, glove), cuff, solid=plates(0, *apart(ease(cut(glove, bar((0, 11.75), (16, 11.75)))))))


def rides(add):
    for name, wheels, van, marks in (
            ('truck', (4.75, 11.25), poly([(1, 2.5), (10.25, 2.5), (10.25, 5.5), (12.5, 5.5), (15, 8.75), (15, 12.5), (1, 12.5)], [1.5, .75, .25, .75, 1, 1, 1]), [pen((9.5, 5.75), (9.5, 11))]),
            ('ambulance', (4.75, 11.25), poly([(1, 2.5), (10.5, 2.5), (15, 7.5), (15, 12.5), (1, 12.5)], [1.5, 1.5, 1.5, 1, 1]), [pen((6.5, 4.5), (6.5, 8)), pen((4.75, 6.25), (8.25, 6.25))])):
        tyres = [disc(x, 11.75, 2.25) for x in wheels]
        slits = [join(turn(bar((4.75, 6.25), (8.25, 6.25)), 90, (6.5, 6.25)), bar((4.75, 6.25), (8.25, 6.25)))] if len(marks) > 1 else [bar((10, 0), (10, 16))]
        add(name, 'square', *rails(0, moored(van, *tyres)), *[ring_(x, 11.75, 2.25, 1) for x in wheels], *marks, pivots=[(8, 8), (wheels[0], 11.75)],
            solid=(*plates(0, *apart(ease(cut(van, box(0, 10.25, 16, 16, 0), *[grow(t) for t in tyres], *slits), .25))), *plates(1, *tyres)))
    tyres, cart = [disc(3.5, 12.25, 2.25), disc(8.75, 12.25, 2.25)], box(1, 7, 11, 13, [1.5, .75, 1, 1])
    cab, fork = bend([(3, 7.75), (3, 2.25), (7.25, 2.25), (9, 7.75)], [0, 1, 1, 0]), bend([(12.5, 2.5), (12.5, 12.5), (14.75, 12.5)], [0, .5, 0], 1)
    add('forklift', 'square', *rails(0, moored(cart, *tyres)), *[ring_(x, 12.25, 2.25) for x in (3.5, 8.75)], cab, fork, pivots=[(8, 8), (12.5, 12)],
        solid=(*plates(0, *behind(cart, *tyres), *tyres), cab, fork))
    rear, front = disc(10.75, 10.75, 4.25), disc(3.5, 12.75, 2.25)
    farm = poly([(1.5, 6.25), (7, 6.25), (7, 1.5), (13.75, 1.5), (13.75, 13), (1.5, 13)], [1.5, .25, 1, 1.25, 1, 1])
    pipe = pen((4, 3.75), (4, 7))
    add('tractor', 'square', *rails(0, moored(farm, rear, front)), pipe, ring_(10.75, 10.75, 4.25, 1), ring_(3.5, 12.75, 2.25, 1), bead(10.75, 10.75, 1, 1), pivots=[(8, 8), (10.75, 10.75)],
        solid=(*plates(0, *behind(farm, rear, front)), pipe, *plates(1, cut(rear, disc(10.75, 10.75, 1.25)), front)))
    frame = ('Q', 0, 0, fillet_chain([(4, 11), (6.5, 6.25), (10.5, 6.25)], [0, .25, 0])), ('Q', 0, 0, fillet_chain([(12, 11), (9.5, 3.25), (11.5, 3.25)], [0, .5, 0]))
    seat = pen((5, 3.75), (7.25, 3.75)), ('G', 0, 0, [(6.5, 6.25), (6, 3.75)])
    add('bike', 'tray', ring_(4, 11, 3.25), ring_(12, 11, 3.25), *frame, *seat, solid=(('E', 0, 0, [(4, 11), (3.25, 3.25), (0, 2*pi)]), ('E', 0, 0, [(12, 11), (3.25, 3.25), (0, 2*pi)]), *frame, *seat))
    fork, seat = bend([(11.75, 8.75), (9.75, 3.75), (7.5, 3.75)], [0, 1, 0]), bend([(2.25, 6.25), (6, 6.25), (7, 7.75), (10.5, 7.75)], [0, .75, .75, 0])
    motor = poly([(6.75, 7.75), (9.25, 7.75), (8.75, 11), (7.25, 11)], .5)
    add('motorbike', 'tray', fork, seat, *plates(0, motor), ring_(3.75, 11.25, 2.75, 1), ring_(12.25, 11.25, 2.75, 1), pivots=[(8, 8), (3.75, 11.25)],
        solid=(fork, seat, *plates(0, motor), *plates(1, disc(3.75, 11.25, 2.75), disc(12.25, 11.25, 2.75))))
    pod = box(1.75, 4.75, 11, 12, 3.5)
    boom = pen((10.5, 7.75), (14.25, 7.75)), pen((14.25, 5.75), (14.25, 9.5)), pen((3.25, 14.25), (9.5, 14.25)), pen((6.25, 11.5), (6.25, 14))
    rotor = pen((6.25, 1.75), (6.25, 5), part=1), pen((1.75, 1.75), (10.75, 1.75), part=1)
    add('helicopter', 'square', *shell(0, pod), *boom, *rotor, pivots=[(8, 8), (6.25, 1.75)], solid=(*plates(0, pod), *boom, *rotor))
    arms = [ring_(x, y, 2.5, i) for i, (x, y) in enumerate(((3.5, 3.5), (3.5, 12.5), (12.5, 3.5), (12.5, 12.5)), 1)]
    booms = pen((4.75, 4.75), (11.25, 11.25)), pen((11.25, 4.75), (4.75, 11.25))
    add('drone', 'square', *booms, *arms, pivots=[(8, 8), (3.5, 3.5), (3.5, 12.5), (12.5, 3.5), (12.5, 12.5)])
    jet = shift(ease(join(box(6.75, .5, 9.25, 15.5, 1.25), *[f(w) for w in (poly([(8, 4.5), (14.75, 9.25), (14.75, 11.25), (8, 9.75)], [0, .75, .75, 0]),
                                                                   poly([(8, 12.5), (11.25, 14.5), (11.25, 16), (8, 15.25)], [0, .5, .5, 0])) for f in (lambda q: q, mirror)]), .5), 0, -.75)
    add('plane', 'diagonal', *plates(0, lean(jet)), solid=plates(0, lean(jet)))
    hull = box(4.75, -.5, 11.25, 11.75, [3.25, 3.25, 1, 1])
    fin = ease(cut(poly([(6, 6), (2.25, 9), (2.25, 13), (6, 11.25)], [0, 1, .5, 0]), box(5.25, 0, 16, 16, 0)), .25)
    port, flame = disc(8, 4.75, 1), leaned(1, (8, 13.75), (8, 15.5))
    tail = ease(cut(poly([(6, 6), (2.25, 9), (2.25, 13), (6, 11.25)], [0, 1, .5, 0]), box(4, 0, 16, 16, 0)), .25)
    add('rocket', 'diagonal', *shell(0, lean(hull)), *plates(0, lean(fin), lean(mirror(fin)), lean(port)), flame, pivots=[(8, 8), (4.5, 11.5)],
        solid=(*plates(0, lean(cut(hull, port)), lean(tail), lean(mirror(tail))), flame))
    keel, house, mast = poly([(1, 8), (15, 8), (12.75, 14.5), (3.25, 14.5)], [.75, .75, 2, 2]), box(4, 3.75, 12, 10, 1.25), pen((8, 1.75), (8, 4.5))
    add('ship', 'square', *shell(0, keel), *rails(0, moored(house, keel)), mast, solid=(*plates(0, keel, *behind(house, keel)), mast))
    canopy, load = dome(8, 7.75, 6.75, .75), box(6, 12, 10, 15, .75)
    cords = [('G', 0, 0, [p, (8, 13)]) for p in ((2.25, 7), (13.75, 7), (8, 7))]
    add('parachute', 'upright', *shell(0, canopy), *cords, *plates(0, load), pivots=[(8, 1)], solid=(*plates(0, canopy, load), *cords))


def town(add):
    hub = (8, 7.25)
    cabins, frame = [bead(*polar(*hub, 5, a), 1.5, 1) for a in (30, 150, 210, 270, 330)], bend([(5, 14.25), hub, (11, 14.25)], [0, .25, 0])
    rim = 'E', 1, 0, [hub, (5.75, 5.75), (0, 2*pi)]
    add('ferris-wheel', 'upright', frame, rim, *cabins, pivots=[(8, 14), hub])
    posts = pen((4.5, 2.5), (4.5, 13.25)), pen((11.5, 2.5), (11.5, 13.25)), pen((1.75, 11), (14.25, 11))
    ropes = [('Q', 0, 0, circle_arc(x, 2.75, 3.5, a, b)) for x, a, b in ((8, 180, 0), (1, 75, 0), (15, 180, 105))]
    add('bridge', 'square', *posts, *ropes)
    tower, lamp = poly([(5.25, 6), (10.75, 6), (12.25, 15), (3.75, 15)], [.25, .25, .75, .75]), box(5.5, 1, 10.5, 8, [2.5, 2.5, 0, 0])
    deck, beams = pen((4, 6.75), (12, 6.75)), [pen((2.5, 3.5), (1.75, 3.25), part=1), pen((13.5, 3.5), (14.25, 3.25), part=1)]
    add('lighthouse', 'upright', *shell(0, tower), *rails(0, moored(lamp, tower)), deck, pen((5.75, 10.75), (10.25, 10.75)), *beams, pivots=[(8, 15), (8, 4)],
        solid=(*plates(0, *apart(ease(cut(tower, box(0, 0, 16, 8.25, 0), bar((0, 11.25), (16, 11.25)))))), deck, *plates(0, ease(cut(lamp, box(0, 5.25, 16, 16, 0)))), *beams))
    add('road', 'square', pen((4.75, 1.75), (1.75, 14.25)), pen((11.25, 1.75), (14.25, 14.25)), *[pen((8, a), (8, b), part=1) for a, b in ((1.75, 3), (6.75, 8.75), (12.5, 14.25))])
    silo = ease(cut(box(1.75, 5.5, 14.25, 15, 0), disc(-1, 8.25, 5.5), disc(17, 8.25, 5.5)), .5)
    steam = [('U', 1, 0, circle_arc(x, 2.5, 1.25, -60, 60)) for x in (5.25, 9.25)]
    add('cooling-tower', 'upright', *shell(0, silo), *steam, pivots=[(8, 15), (8, 5)], solid=(*plates(0, silo), *steam))
    basin, jets = box(1.25, 9.5, 14.75, 14.5, [.5, .5, 3.5, 3.5]), [('U', 1, 0, circle_arc(5.25, 4.5, 2.75, 170, 360)), ('U', 1, 0, circle_arc(10.75, 4.5, 2.75, 180, 370))]
    add('fountain', 'square', *shell(0, basin), pen((8, 5), (8, 10)), *jets, pivots=[(8, 13.5), (8, 7.5)], solid=(*plates(0, basin), pen((8, 5), (8, 10)), *jets))
    mast, jib = [pen((5.25, 2.25), (5.25, 14.25)), pen((2.5, 14.25), (8, 14.25))], [bend([(1.75, 5.75), (5.25, 1.75), (14.25, 5.75)], [0, .25, 0]), pen((1.75, 5.75), (14.25, 5.75))]
    add('crane', 'square', *mast, *jib, curve(1, line((12.25, 5.75), (12.25, 9.25)), circle_arc(10.5, 9.25, 1.75, 0, 170)), pivots=[(5, 14), (12.25, 5.75)])
    add('utility-pole', 'square', pen((8, 1.75), (8, 14.25)), pen((1.75, 5), (14.25, 5)), pen((2.5, 5), (2.5, 2.75)), pen((13.5, 5), (13.5, 2.75)), pen((4, 8.75), (12, 8.75)))
    boards = [poly([(2.5, 1.75), (11.75, 1.75), (14.5, 4), (11.75, 6.25), (2.5, 6.25)], [.75, .5, .5, .5, .75]),
              poly([(13.5, 7.5), (4.25, 7.5), (1.5, 9.75), (4.25, 12), (13.5, 12)], [.75, .5, .5, .5, .75])]
    pole = pen((8, 5.75), (8, 8)), pen((8, 11.5), (8, 14.25))
    add('signpost', 'square', *pole, *shell(1, boards[0]), *shell(2, boards[1]), pivots=[(8, 14)], solid=(*pole, *plates(1, boards[0]), *plates(2, boards[1])))
    caps = [pen((2.75, 14.25), (13.25, 14.25)), pen((8, 1.75), (8, 3.5)), *[pen((8-s*5.5, 7.25), (8-s*5.5, 10)) for s in (1, -1)], *[pen((8-s*5.5, 8.625), (8-s*3, 8.625)) for s in (1, -1)]]
    add('fire-hydrant', 'upright', bend([(5, 14.25), (5, 3.75), (11, 3.75), (11, 14.25)], [0, 2.75, 2.75, 0]), *caps, bead(8, 8.625, 1.25), solid=(*plates(0, cut(box(4.25, 3, 11.75, 14.25, [3.5, 3.5, .25, .25]), disc(8, 8.625, 1.25))), *caps))


def nature(add):
    fuzz, lobes = box(1.25, 6.75, 14.75, 14.75, 4), [round_((7.25, 8.25, .75), (5, 3.75, 2.5)), round_((9.25, 8.25, .75), (11.5, 3.75, 2.5))]
    bands = [pen((x, 7.5), (x, 14)) for x in (6.5, 10)]
    add('bee', 'square', *shell(0, fuzz), *bands, *rails(1, [r for w in lobes for r in moored(w, fuzz)]), pivots=[(8, 8), (8, 7)],
        solid=(*plates(0, *apart(ease(cut(fuzz, *[bar((x, 0), (x, 16)) for x in (5.75, 9.5)])))), *plates(1, *[p for w in lobes for p in apart(ease(cut(w, box(0, 6, 16, 16, 0)), .25))])))
    twig = circle_arc(8, 8, 5.25, 98, 222)
    leaves = [ease(turn(almond(*polar(8, 8, 5.75, a), 1.75, 2), a-122, polar(8, 8, 5.75, a)), .5) for a in (124, 160, 196, 232)]
    add('laurel', 'square', ('U', 0, 0, twig), ('U', 0, 0, circle_arc(8, 8, 5.25, 82, -42)), *plates(0, *leaves, *map(mirror, leaves)))
    globe, belt_ = disc(8, 8, 5), spin(circle_arc(8, -6, 14.75, 117, 63), -25)
    add('planet', 'square', *shell(0, globe), ('U', 1, 0, belt_), pivots=[(8, 8)], solid=(*plates(0, *apart(ease(cut(globe, turn(arc(8, -6, 14.75, 130, 50, PEN+2*AIR), -25))))), ('U', 1, 0, belt_)))
    moon, sun = disc(6, 10, 5), disc(8.5, 7.5, 4.25)
    rays = [pen(polar(8.5, 7.5, 5.75, a), polar(8.5, 7.5, 6, a)) for a in (-90, -45, 0)]
    add('eclipse', 'square', *rails(0, moored(sun, moon)), *rays, *shell(1, moon), pivots=[(6.75, 9.25), (11, 5)], solid=(*plates(0, *behind(sun, moon)), *rays, *plates(1, moon)))
    face, trunk = disc(5.5, 10.5, 4.5), round_((5.5, 10.5, 4.5), (10.75, 5.25, 4.25))
    add('log', 'diagonal', *shell(0, face), *rails(0, moored(trunk, face)), *plates(0, disc(5.5, 10.5, 1)), pen((7.5, 2.75), (5.25, 2.75)), solid=(*plates(0, cut(face, disc(5.5, 10.5, 1)), *behind(trunk, face)), pen((7.5, 2.75), (5.25, 2.75))))
    add('rainbow', 'strip', *[curve(i, line((8-r, 12.75), (8-r, 10)), circle_arc(8, 10, r, 180, 360), line((8+r, 10), (8+r, 12.75))) for i, r in enumerate((6.25, 4, 1.75))])
    prick = ease(join(box(5.75, 1, 10.25, 14.75, [2.25, 2.25, .25, .25]), poly([(1.25, 4.5), (3.75, 4.5), (3.75, 7.5), (8, 7.5), (8, 10), (1.25, 10)], [1, 1, .5, 0, 0, 2]),
                      poly([(14.75, 2.75), (12.25, 2.75), (12.25, 5.75), (8, 5.75), (8, 8.25), (14.75, 8.25)], [1, 1, .5, 0, 0, 2])), .5)
    add('cactus', 'square', *plates(0, prick), solid=plates(0, prick))
    skull, ears = box(3.25, 2.5, 12.75, 14.5, [4, 4, 4.75, 4.75]), [('U', 0, 0, fillet_chain([(8-s*3.5, 4), (8-s*6.25, 4), (8-s*6.25, 9.25)], [0, 2, 0])) for s in (1, -1)]
    nose, eyes = ease(bowl(8, 10, 1.5, .5)), [disc(6.25, 7.75, .75), disc(9.75, 7.75, .75)]
    add('dog', 'square', *shell(0, skull), *ears, *plates(0, nose), *plates(1, *eyes), pivots=[(8, 8), (8, 7.75)], solid=(*plates(0, cut(skull, nose, *eyes)), *ears, *plates(1)))
    case, head = dome(6.75, 11.25, 5.75, .75), disc(12.75, 8, 2.25)
    feet = pen((3.75, 11), (3.75, 13)), pen((9.75, 11), (9.75, 13))
    add('turtle', 'strip', *shell(0, case), *rails(0, moored(head, case)), *feet, solid=(*plates(0, case, *behind(disc(13.25, 7.75, 2), case)), *feet))
    brow, eyes = poly([(2.25, 1), (8, 3.75), (13.75, 1), (13.75, 15), (2.25, 15)], [1, 1.5, 1, 4.5, 4.5]), [(5.25, 7), (10.75, 7)]
    beak = poly([(6.75, 9.25), (9.25, 9.25), (8, 11.5)], .5)
    add('owl', 'upright', *shell(0, brow), *plates(0, beak), *[ring_(*c, 2.25, 1) for c in eyes], pivots=[(8, 15)], solid=(*plates(0, cut(brow, beak, *[disc(*c, 1.5) for c in eyes])), *plates(1)))
    wing = disc(8, 9.75, 5.25)
    dots = disc(5.75, 9.75, .75), disc(10.25, 9.75, .75)
    add('ladybug', 'upright', *shell(0, wing), pen((8, 5.25), (8, 14)), *plates(0, *dots), bead(8, 3.5, 2.25), solid=plates(0, *apart(ease(cut(wing, bar((8, 0), (8, 16)), *dots), .25)), ease(cut(disc(8, 3.5, 2.5), grow(wing)), .25)))
    claws = [('U', 0, 0, circle_arc(x, 3.75, 2, a, a+270)) for x, a in ((3.75, -15), (12.25, -75))]
    limbs = [pen((8-s*a, b), (8-s*c, d)) for s in (1, -1) for a, b, c, d in ((4.25, 5.75, 3.75, 8), (3, 12.5, 4.25, 14.25), (4.5, 10.5, 6.25, 11.25))]
    back, eyes = box(3, 7, 13, 13, 3), [disc(6.25, 10, .75), disc(9.75, 10, .75)]
    add('crab', 'square', *shell(0, back), *claws, *limbs, *plates(1, *eyes), pivots=[(8, 8), (8, 10)], solid=(*plates(0, cut(back, *eyes)), *claws, *limbs, *plates(1)))
    legs = [('U', 0, 0, fillet_chain([(8-s*x, y) for x, y in q], [0, .75, 0])) for s in (1, -1) for q in ([(2.75, 8), (5.25, 6), (5.25, 2.75)], [(2.75, 11), (5.25, 12.25), (5.25, 14.25)])]
    side = pen((1.75, 9.5), (5, 9.5)), pen((11, 9.5), (14.25, 9.5))
    add('spider', 'square', *shell(0, disc(8, 9.5, 3.5)), bead(8, 4.75, 1.75), *legs, *side, solid=(*plates(0, disc(8, 9.5, 3.5)), bead(8, 4.75, 1.75), *legs, *side))
    upper, lower = round_((3.75, 5.5, 2.75), (7.5, 9, .5)), round_((5, 12, 2.5), (7.5, 9.5, .5))
    fine = pen((8, 6.5), (8, 13.25)), bend([(6.75, 2.75), (8, 6.5), (9.25, 2.75)], [0, .25, 0])
    add('butterfly', 'square', *fine, *[p for w in (upper, lower) for q in (w, mirror(w)) for p in shell(1, q)], pivots=[(8, 8)],
        solid=(*fine, *plates(1, *[p for q in (upper, mirror(upper)) for p in apart(q)], *[p for q in (lower, mirror(lower)) for p in behind(q, grow(upper, .5), grow(mirror(upper), .5))])))
    low, sun = cloud((3.75, 11.75, 2.75), (7.5, 10, 3.75), (11, 11.75, 2.75)), disc(10.25, 6, 3)
    glow = [pen(polar(10.25, 6, 4.5, a), polar(10.25, 6, 4.9, a), part=1) for a in (-140, -85, -30, 25)]
    add('cloud-sun', 'square', *shell(0, low), *rails(1, moored(sun, low)), *glow, pivots=[(8, 11), (10.25, 6)], solid=(*plates(0, low), *plates(1, *behind(sun, low)), *glow))
    low = cloud((3.5, 12.25, 2.5), (7, 11, 3.25), (10.5, 12.25, 2.5))
    moon = ease(cut(disc(10.75, 5, 4), disc(12.75, 3, 3.25), grow(low)), .5)
    add('cloud-moon', 'square', *shell(0, low), *plates(1, moon), pivots=[(8, 11), (11, 5)], solid=(*plates(0, low), *plates(1, moon)))


def things(add):
    stem = pen((6.75, 5), (6.75, 14.25))
    pill = disc(4.25, 5, 3.25)
    add('earbuds', 'square', ring_(4.25, 5, 3.25), stem, ring_(11.75, 5, 3.25, 1), pen((9.25, 5), (9.25, 14.25), part=1), pivots=[(5, 8), (11, 8)],
        solid=(*plates(0, pill), stem, *plates(1, mirror(pill)), pen((9.25, 5), (9.25, 14.25), part=1)))
    grip = box(1, 3, 6.5, 11.5, 2.5)
    zigzag = [(14.25, 9), (12.75, 11.25), (11.25, 9), (9.75, 11.25), (8.25, 9), (7, 11), (5.75, 9.25)]
    blade = bend([(5.75, 4.25), (14.25, 4.25), *zigzag], [0, .75, .75, .25, .25, .25, .25, .25, 0])
    add('saw', 'square', *shell(0, grip), blade)
    one, two = disc(6, 10, 5), disc(10, 6, 5)
    slot = pen((6, 8.5), (6, 11.5))
    add('coins', 'square', *shell(0, one), slot, *rails(1, moored(two, one)), pivots=[(6, 10), (10.5, 5.5)], solid=(*plates(0, *engraved(one, slot)), *plates(1, *behind(two, one))))
    pig = ease(join(box(1.25, 5, 12.75, 12.75, 3.75), box(11, 7.25, 15, 10.5, [0, .75, .75, 0]), box(3.75, 11.5, 6, 15, [0, 0, .75, .75]), box(8.5, 11.5, 10.75, 15, [0, 0, .75, .75])), .5)
    add('piggy-bank', 'square', *shell(0, pig), *plates(0, disc(9.5, 8.25, .75)), bead(6.5, 2.25, 1.5, 1), pivots=[(8, 14), (6.5, 2.25)], solid=(*plates(0, cut(pig, disc(9.5, 8.25, .75))), bead(6.5, 2.25, 1.5, 1)))
    sack, hang = box(4.5, 4.5, 11.5, 15, 3), [pen((4.5, 1.75), (11.5, 1.75)), pen((8, 1.75), (8, 5), part=1)]
    add('punching-bag', 'upright', *hang, *shell(1, sack), pen((5.25, 9), (10.75, 9), part=1), pivots=[(8, 1.75)], solid=(*hang, *plates(1, *apart(ease(cut(sack, bar((0, 9), (16, 9))))))))
    toy, cord = disc(8, 10.25, 4.75), bend([(8, 6), (8, 1.75), (10.75, 1.75)], [0, 1.25, 0])
    add('yo-yo', 'upright', cord, *shell(1, toy), *plates(1, disc(8, 10.25, 1.25)), pivots=[(8, 2), (8, 10.25)], solid=(cord, *plates(1, cut(toy, disc(8, 10.25, 1.25)))))
    head, shank = poly([(2, 1), (14, 1), (12.75, 6), (3.25, 6)], [1.25, 1.25, .75, .75]), [pen((8, 5.5), (8, 9)), *plates(0, box(6.75, 8.5, 9.25, 15, 1.25))]
    add('razor', 'upright', *shell(0, head), *shank, pivots=[(8, 15)], solid=(*shank, *plates(0, cut(head, bar((5, 3.5), (11, 3.5))))))
    skin, tub = box(1.25, 5, 14.75, 9.5, 2.25), bend([(2, 7.25), (2, 14), (14, 14), (14, 7.25)], [0, 3, 3, 0])
    sticks = pen((2.25, 1.75), (7, 5.5), part=1), pen((13.75, 1.75), (9, 5.5), part=1)
    add('drum', 'square', *shell(0, skin), tub, *sticks, pivots=[(8, 14.5), (8, 5)], solid=(*plates(0, skin, *behind(box(1.25, 7, 14.75, 14.75, [0, 0, 3.75, 3.75]), skin)), *sticks))
    add('handcuffs', 'diagonal', ring_(4.5, 11.5, 3.5), pen((6.5, 9.5), (9.5, 6.5)), ('U', 1, 0, circle_arc(11.5, 4.5, 2.75, 60, 345)), pivots=[(8, 8)],
        solid=(('E', 0, 0, [(4.5, 11.5), (3.5, 3.5), (0, 2*pi)]), pen((6.5, 9.5), (9.5, 6.5)), ('U', 1, 0, circle_arc(11.5, 4.5, 2.75, 60, 345))))
    shot, wick = disc(6.75, 9.25, 5.75), ('U', 1, 0, circle_arc(13.25, 5.25, 2.5, 180, 270))
    add('bomb', 'square', *shell(0, shot), ('U', 0, 0, circle_arc(6.75, 9.25, 2.75, 180, 260)), wick, pivots=[(6.75, 9.25), (11, 5)], solid=(*plates(0, cut(shot, arc(6.75, 9.25, 3.25, 180, 260))), wick))
    frame = box(1, 1.75, 15, 14.25, 2.5)
    rungs = [pen((5, 2.5), (5, 13.5)), pen((11, 2.5), (11, 13.5)), pen((1.75, 8), (5, 8)), pen((11, 8), (14.25, 8))]
    add('film', 'square', *shell(0, frame), *rungs, solid=plates(0, cut(frame, *[box(x, y, x+1.75, y+3, .5) for x in (2.25, 12) for y in (4, 9)])))
    add('lifebuoy', 'disc', ring_(8, 8, 7), ring_(8, 8, 3), *[pen(polar(8, 8, 2.25, a), polar(8, 8, 6.25, a)) for a in (45, 135, 225, 315)],
        solid=plates(0, *apart(ease(cut(disc(8, 8, 7), disc(8, 8, 2.5), *[turn(bar((-1, 8), (17, 8), AIR), a) for a in (45, 135)]), .25))))
    add('pi', 'square', pen((1.75, 3.75), (14.25, 3.75)), pen((5, 3.75), (5, 13)), bend([(10.75, 3.75), (10.75, 13), (13.25, 13)], [0, 1.75, 0]))
    add('dart', 'square', ('U', 0, 0, circle_arc(7, 9, 5.25, -10, 260)), bead(7, 9, 1.25), pen((7, 9), (13.75, 2.25), part=1), bend([(10.75, 2), (10.75, 5.25), (14, 5.25)], [0, .5, 0], 1), pivots=[(7, 9)])
    bat = turn(ease(join(disc(8, 5, 5.25), box(6.25, 9, 9.75, 16, [0, 0, 1.25, 1.25])), .75), -45)
    edge = leaned(0, (3.75, 6.75), (12.25, 6.75), angle=-45)
    add('table-tennis', 'square', *shell(0, bat), edge, bead(2.75, 13, 1.5, 1), pivots=[(8, 8)], solid=(*plates(0, *apart(ease(cut(bat, turn(bar((0, 7.25), (16, 7.25)), -45)), .25))), bead(2.75, 13, 1.5, 1)))
    tube = lean(box(5, 2.75, 11, 11, 1))
    ticks, rod = [leaned(0, (5.75, y), (8.25, y), kind='G') for y in (5.25, 8)], [leaned(0, (8, 11), (8, 15.75)), leaned(1, (8, .25), (8, 3)), leaned(1, (5.75, .25), (10.25, .25))]
    add('syringe', 'diagonal', *shell(0, tube), *ticks, *rod, pivots=[(7.5, 8.5), (10.5, 5.5)], solid=(*plates(0, *engraved(tube, *[leaned(0, (4, y), (8.25, y)) for y in (5.25, 8)])), *rod))
    add('hockey', 'square', bend([(13, 1.75), (7.25, 13), (1.75, 13)], [0, 1.75, 0]), *plates(1, box(10.5, 11.5, 14.5, 13.75, .75)), pivots=[(8, 8), (12.5, 12.5)])
    urn, slip = box(1.5, 8, 14.5, 15, 1.75), box(4, 1, 12, 10, 1.25)
    tick = 'Q', 1, 0, fillet_chain([(6.75, 4.5), (7.625, 5.5), (9.25, 3.75)], .5)
    add('ballot', 'square', *shell(0, urn), *rails(0, moored(slip, urn)), tick, pivots=[(8, 15), (8, 5)], solid=(*plates(0, urn, *[p for q in behind(slip, urn) for p in engraved(q, tick)]), *plates(1)))
    block, studs = box(1, 5.5, 15, 14.5, 1.75), [box(x, 2.25, x+4.5, 8, .75) for x in (2.5, 9)]
    add('toy-brick', 'square', *shell(0, block), *rails(0, [r for q in studs for r in moored(q, block)]), solid=(*plates(0, ease(join(block, *studs), .25)),))
    wings, bus = [lean(box(x, 5.5, x+4.5, 10.5, .75)) for x in (-.25, 11.75)], lean(box(5.75, 5.25, 10.25, 10.75, 1))
    links = [leaned(0, (a, 8), (b, 8)) for a, b in ((3.75, 6.25), (9.75, 12.25))]
    add('satellite', 'diagonal', *shell(0, bus), *[p for w in wings for p in shell(0, w)], *links, solid=(*plates(0, bus, *wings), *links))
    tape, spools = box(1, 2.5, 15, 13.5, 2), [(5.25, 7), (10.75, 7)]
    add('cassette', 'square', *shell(0, tape), *[ring_(*c, 2.25, 1) for c in spools], pen((5.25, 8.5), (10.75, 8.5), part=1), pivots=[(8, 8), (8, 7)], solid=(*plates(0, cut(tape, box(3, 4.75, 13, 9.25, 2.25)), *[disc(*c, 1.25) for c in spools]), *plates(1)))
    k3 = 4.5*sqrt(3)/2
    strands = [('U', 0, 0, spin(chain(circle_arc(8-k*2.25, 8-k3, 4.5, *a), circle_arc(8+k*2.25, 8+k3, 4.5, *b)), 45)) for k, a, b in ((1, (-60, 60), (240, 120)), (-1, (240, 120), (-60, 60)))]
    add('dna', 'diagonal', *strands, *[leaned(1, (6, y), (10, y), kind='G') for y in (3, 5.25, 10.75, 13)])
    jug = poly([(6, 6.5), (10, 6.5), (12.5, 10), (12.5, 15), (3.5, 15), (3.5, 10)], [.25, .25, 1.5, 1.75, 1.75, 1.5])
    pump, mist = [pen((8, 2.5), (8, 7)), pen((5, 2.25), (10, 2.25)), bend([(5, 2.25), (5, 3.75), (3.75, 5.5)], .5)], [pen((12.5, y), (13.75, z), part=1) for y, z in ((1.75, 1.25), (4, 4.5))]
    add('spray-bottle', 'square', *shell(0, jug), *pump, *mist, pivots=[(7, 15), (11, 3)], solid=(*plates(0, jug), *pump, *mist))
    bag, fall = box(3, 3, 13, 12.5, [2, 2, 4, 4]), round_((8, 6, .5), (8, 8.25, 1.25))
    line_ = pen((6, 1.75), (10, 1.75)), pen((8, 1.75), (8, 3.5)), pen((8, 12), (8, 14.25))
    add('blood-bag', 'upright', *shell(0, bag), *plates(0, fall), *line_, solid=(*plates(0, cut(bag, fall)), *line_))
    case, wax = box(3.75, 8.5, 12.25, 15, 1.25), poly([(5.5, 4.25), (10.5, 1.25), (10.5, 10), (5.5, 10)], [.75, 1.25, 0, 0])
    add('lipstick', 'upright', *shell(0, case), *rails(1, moored(wax, case)), pivots=[(8, 14.5), (8, 8.5)], solid=(*plates(0, case), *plates(1, *behind(wax, case))))
    ram, chips = ease(cut(box(1, 3.75, 15, 12.5, 1.25), box(4.75, 10.75, 6.75, 14, 0)), .5), [pen((x, 6.75), (x, 8.25), part=1) for x in (4.75, 8, 11.25)]
    add('memory', 'tray', *shell(0, ram), *chips, pivots=[(8, 12.5), (8, 7)], solid=(*plates(0, *engraved(ram, *chips)), *plates(1)))
    rack, beads = box(1.5, 1.5, 14.5, 14.5, 2.25), [(5.25, 6), (8, 6), (10.75, 10)]
    rods = [('G', 0, 0, [(2.25, y), (13.75, y)]) for y in (6, 10)]
    add('abacus', 'square', *shell(0, rack), *rods, *[bead(*b, 1.25, 1) for b in beads], pivots=[(8, 8)], solid=(*plates(0, cut(rack, box(3.25, 3.25, 12.75, 12.75, 1))), *[('G', 0, 0, [(3, y), (13, y)]) for y in (6, 10)], *[bead(*b, 1.25, 1) for b in beads]))
    tin, lip, shine = poly([(4.5, 1), (11.5, 1), (13, 3.75), (13, 12.25), (11.5, 15), (4.5, 15), (3, 12.25), (3, 3.75)], [1, 1, 1.5, 1.5, 1, 1, 1.5, 1.5]), pen((3.75, 4.5), (12.25, 4.5)), pen((6, 8), (6, 11))
    add('soda-can', 'upright', *shell(0, tin), lip, shine, solid=plates(0, *apart(ease(cut(tin, bar((0, 5.5), (16, 5.5)), bar((6, 8.25), (6, 11.75)))))))
    add('radar', 'disc', ring_(8, 8, 7), ('U', 0, 0, circle_arc(8, 8, 3.25, 0, 270)), leaned(1, (8, 8), (14.25, 8), angle=-45), bead(8, 8, 1.25, 1), pivots=[(8, 8)],
        solid=(*plates(0, *apart(ease(cut(disc(8, 8, 7), arc(8, 8, 3.5, 0, 270), turn(bar((8, 8), (17, 8)), -45), disc(8, 8, 1.25)), .25))), *plates(1)))
    beam = [pen((3.5, 4), (12.5, 4), part=1), *[('G', 1, 0, q) for x in (3.75, 12.25) for q in ([(x-2.25, 9.5), (x, 4)], [(x, 4), (x+2.25, 9.5)])], *plates(1, *[bowl(x, 9, 2.75, .5) for x in (3.75, 12.25)])]
    add('scale', 'square', pen((8, 1.75), (8, 14.25)), pen((4.75, 14.25), (11.25, 14.25)), *beam, pivots=[(8, 14), (8, 4)])
    cone, peg = round_((4, 7.25, 2.75), (12, 7.25, 2.75), (8, 14.25, .75)), pen((8, 1.75), (8, 5))
    add('spinning-top', 'upright', *shell(0, cone), peg, pen((3.25, 9.25), (12.75, 9.25)), pivots=[(8, 15)], solid=(*plates(0, *apart(ease(cut(cone, bar((0, 9), (16, 9))), .25))), peg))
    flare = ease(poly([(7.75, 5), (14.75, 1.25), (14.75, 11.25), (7.75, 7.5)], [.5, .75, .75, .5]), .25)
    tubes = pen((1.75, 6.25), (9, 6.25)), pen((1.75, 4.75), (1.75, 7.75)), bend([(4.25, 6.25), (4.25, 11.5), (10, 11.5), (10, 8.5)], [0, 2, 2, 0])
    valves = [pen((x, 3), (x, 6.25), part=1) for x in (4.25, 7)]
    add('trumpet', 'square', *shell(0, flare), *tubes, *valves, pivots=[(8, 8)], solid=(*plates(0, flare), *tubes, *valves))
    barrels = [bend([(8-s*6.25, 10), (8-s*4.75, 3), (8-s*2.25, 3), (8-s*2.25, 9)], [0, 1, 1, 0]) for s in (1, -1)]
    tube = ease(join(disc(4.25, 10.75, 3.25), poly([(1.5, 10), (2.5, 2.25), (6.5, 2.25), (6.5, 10)], [0, 1.5, 1.5, 0])), .5)
    add('binoculars', 'square', ring_(4.5, 10.5, 3.5), ring_(11.5, 10.5, 3.5), *barrels, pen((5.75, 6.5), (10.25, 6.5)), solid=(*plates(0, *[f(q) for q in apart(cut(tube, disc(4.25, 10.75, 1.5))) for f in (lambda w: w, mirror)]), pen((5.75, 6.5), (10.25, 6.5))))
    bite, two = ease(cut(box(1, 1, 11, 11, 2.25), box(6, 6, 17, 17, 1)), .75), [((12.5, 6.5), (14.25, 6.5), (14.25, 8.25)), ((14.25, 12.5), (14.25, 14.25), (12.5, 14.25)), ((8.25, 14.25), (6.5, 14.25), (6.5, 12.5))]
    gone = [('U', 1, 0, fillet_chain(list(q), [0, 1.5, 0])) for q in two]
    add('subtract', 'square', *shell(0, bite), *gone, pivots=[(8, 8), (10.25, 10.25)], solid=(*plates(0, bite), *gone))
    knot = ease(join(disc(4.75, 6.5, 3.75), disc(11.25, 6.5, 3.75), cut(round_((4.75, 6.5, 3.75), (11.25, 6.5, 3.75), (8, 9.5, 4.75)), box(0, 0, 16, 6.5, 0))), .5)
    # Each arm leaves its loop where the loop points at the other side of the ring.
    a, b = polar(4.75, 6.5, 3, -22.3), (10.5, 12.625)
    arm = chain(circle_arc(4.75, 6.5, 3, -60, -22.3), line(a, b))
    ends = [('U', 0, 0, q) for q in (arm, [(16-x, y) for x, y in arm])]
    add('pretzel', 'square', *shell(0, knot), *ends, solid=(*rails(0, moored(knot)), *ends))
    brush, stick = turn(box(9.25, 5.75, 15.25, 10.75, [1, 1, .25, .25]), -45), leaned(0, (.5, 10), (15.5, 10), angle=-45)
    hair = 'U', 0, 0, spin(fillet_chain([(10, 10), (10, 6.5), (14.5, 6.5), (14.5, 10)], [0, .25, .25, 0]), -45)
    add('toothbrush', 'diagonal', stick, hair, solid=(*plates(0, turn(box(9.25, 5.75, 15.25, 10, [1, 1, .25, .25]), -45)), stick))
    ball, hold = ease(common(disc(8, 9.75, 5.5), box(0, 0, 16, 14.5, 0)), 1), box(4, 1, 12, 8, [2.5, 2.5, 0, 0])
    add('kettlebell', 'upright', *shell(0, ball), *rails(0, moored(hold, ball)), solid=(*plates(0, ball), *rails(0, moored(hold, ball))))
    haft, tip = lean(box(5.25, -.75, 10.75, 7, 2)), leaned(0, (8, 6.25), (8, 15.75))
    add('screwdriver', 'diagonal', *shell(0, haft), leaned(0, (8, 1.75), (8, 4.25), kind='G'), tip, solid=(*plates(0, cut(haft, lean(bar((8, 1.5), (8, 4.5))))), tip))
    case = box(1.5, 1.5, 14.5, 14.5, 3)
    pee = [pen((6.25, 11.25), (6.25, 5)), curve(0, line((6.25, 5), (8.25, 5)), circle_arc(8.25, 7, 2, -90, 90), line((8.25, 9), (6.25, 9)))]
    letter = cut(poly([(5.5, 4), (11, 4), (11, 9.25), (7.25, 9.25), (7.25, 12), (5.5, 12)], [.5, 2.5, 2.5, .25, .75, .75]), box(7.25, 5.75, 9.5, 7.5, [.25, .75, .75, .25]))
    add('parking', 'square', *shell(0, case), *pee, solid=plates(0, cut(case, letter)))
    orbits = [turn(ease(almond(8, 8, 9, 12.5), 1.25), a) for a in (45, -45)]
    add('atom', 'diagonal', *shell(0, orbits[0]), *shell(0, orbits[1]), *plates(1, disc(8, 8, 1)), pivots=[(8, 8)],
        solid=(*[('U', 0, 0, q) for o in orbits for q in moored(o)], *plates(1, disc(8, 8, 1))))


def faces(add):
    ball = disc(8, 8, 7)

    def love(x, y):
        return round_((x-.75, y, .75), (*valley((x-.75, y), .75, (x+.75, y), .75, .25, -1), -.25), (x+.75, y, .75), (x, y+1.5, .25))
    for name, eyes, mouth in (('sleepy', [bar((4.25, 6.5), (6.75, 6.5), PEN), bar((9.25, 6.5), (11.75, 6.5), PEN)], disc(8, 10.75, 1.25)),
                              ('heart-eyes', [love(5.5, 5.75), love(10.5, 5.75)], bowl(8, 9.75, 2.75, .5))):
        add(name, 'disc', ring_(8, 8, 7), *plates(0, *eyes), *plates(1, mouth), pivots=[(8, 8), (8, 10.75)], solid=(*plates(0, cut(ball, *eyes, mouth)), *plates(1)))


def draw(add):
    for group in (food, kitchen, house, wear, rides, town, nature, things, faces):
        group(add)
