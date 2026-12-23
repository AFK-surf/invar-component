"""Objects made of parts that are fixed to each other.

One part is a closed outline, and every other one runs into its wall (`moored`).
A gap is kept for what is loose in life: steam, light, drops, a coin in the air.
"""
from math import acos, atan2, degrees, dist, pi

from icon_cut import (AIR, PEN, almond, apart, arc, bar, box, common, cut, disc, ease, grow, join, mirror, pen, plates, poly, rails,
                      ribbon, round_, shell, shift, turn)
from icon_geom import chain, circle_arc, fillet_chain, line, polar, spin, valley
from icon_parts import bead, behind, bend, bowl, cloud, curve, dome, engraved, lean, leaned, moored, ring_, steady, wall


def food(add):
    mid, lobes = box(5, 4.25, 11, 14.75, 3), [disc(5.5, 9.5, 4.5), disc(10.5, 9.5, 4.5)]
    stalk = bend([(8, 5), (8, 1.75), (10.25, 1.75)], [0, 1, 0])
    add('pumpkin', 'square', *shell(0, mid), *rails(0, [r for s in lobes for r in moored(s, mid)]), stalk, solid=(*plates(0, mid, *[p for s in lobes for p in behind(s, mid)]), stalk))
    bulb = ease(join(disc(8, 9, 6), poly([(6.25, 4.5), (7.25, .75), (8.75, .75), (9.75, 4.5)], [0, .5, .5, 0])), 1.5)
    # The skins stand free, as in the solid. Run into the wall they crossed at both poles and pinched the white.
    skins = [('Q', 0, 0, circle_arc(8+s*4.9, 9.25, 7, 90+s*67, 90+s*112)) for s in (1, -1)]
    add('onion', 'upright', *shell(0, bulb), *skins, solid=plates(0, cut(bulb, arc(12.9, 9.25, 7, 152, 208), arc(3.1, 9.25, 7, 28, -28))))
    root, tops = round_((9, 7, 3.25), (2.75, 13.25, 1)), [pen((11, 5), q, part=1) for q in ((11, 1.75), (13.5, 2.5), (14.25, 5))]
    add('carrot', 'diagonal', *shell(0, root), *tops, pivots=[(3, 13), (9, 7)], solid=(*plates(0, root), *tops))
    pine = box(2.75, 5.25, 13.25, 15, 4)
    crown = poly([(8, 6.5), (5.5, 5.25), (4, 1.25), (6.5, 2.75), (8, .75), (9.5, 2.75), (12, 1.25), (10.5, 5.25)], [.5, .75, .5, .5, .5, .5, .5, .75])
    net = [('G', 0, 0, [(4.5, 12.5), (11.5, 7.5)]), ('G', 0, 0, [(11.5, 12.5), (4.5, 7.5)])]
    add('pineapple', 'upright', *shell(0, pine), *net, *plates(1, crown), pivots=[(8, 15), (8, 6)],
        solid=(*plates(0, *[p for q in behind(pine, crown) for p in engraved(q, *net)]), *plates(1, crown)))
    slab = box(3, 1, 13, 15, 1.5)
    cuts = [('G', 0, 0, [(8, 2), (8, 14)]), *[('G', 0, 0, [(4, y), (12, y)]) for y in (6, 10)]]
    add('chocolate', 'upright', *shell(0, slab), *cuts, solid=plates(0, *apart(ease(cut(slab, bar((8, 0), (8, 16)), bar((0, 5.75), (16, 5.75)), bar((0, 10.25), (16, 10.25)))))))
    berry, pits = round_((8, 12, 3), (5.25, 7, 3.75), (10.75, 7, 3.75)), [disc(5.75, 7.75, .75), disc(10.25, 7.75, .75), disc(8, 10.75, .75)]
    calyx = pen((8, 4), (8, 1.75), part=1), bend([(4.75, 1.75), (8, 4), (11.25, 1.75)], [0, 1, 0], 1)
    add('strawberry', 'upright', *shell(0, berry), *plates(0, *pits), *calyx, pivots=[(8, 15), (8, 4)],
        solid= (*plates(0, cut(berry, *pits)), *calyx))
    tufts, trunk = cloud((4.25, 6.25, 3.25), (8, 4.5, 3.5), (11.75, 6.25, 3.25), nick=.25), poly([(4.5, 8), (11.5, 8), (10.25, 11.25), (10.25, 15), (5.75, 15), (5.75, 11.25)], [.25, .25, 1, 1, 1, 1])
    add('broccoli', 'square', *shell(0, tufts), *shell(0, trunk), solid=plates(0, tufts, box(5.75, 10.5, 10.25, 15, [.25, .25, 1, 1])))
    sweet, twist = disc(8, 8, 4), poly([(-.25, 4.75), (6, 8), (-.25, 11.25)], [1, 0, 1])
    twists = [turn(twist, -45), turn(mirror(twist), -45)]
    add('candy', 'diagonal', *shell(0, sweet), *plates(1, *[p for t in twists for p in behind(t, sweet)]), pivots=[(8, 8)], solid=(*plates(0, sweet), *plates(1, *[p for t in twists for p in behind(t, sweet)])))
    tray, sticks = poly([(2, 7), (14, 7), (12.25, 15), (3.75, 15)], [.75, .75, 1.25, 1.25]), [pen((x, y), (x, 7.5), part=1) for x, y in ((4.25, 3.25), (6.75, 1.75), (9.25, 2.5), (11.75, 1.75))]
    add('fries', 'upright', *shell(0, tray), *sticks, pivots=[(8, 15), (8, 7)], solid=(*plates(0, tray), *sticks))
    bowl_, noodle = bowl(8, 8.25, 6.75, .75), [pen((1.75, 2.5), (14.25, 2.5), part=1), *[pen((x, 2.5), (x, 9), part=1) for x in (5, 8, 11)]]
    add('noodles', 'square', *shell(0, bowl_), *noodle, pivots=[(8, 15), (8, 8.25)], solid=(*plates(0, bowl_), *noodle))
    crust, cone = ('U', 0, 0, circle_arc(8, 17.25, 13.5, -118, -62)), bend([(2.75, 5), (8, 14.25), (13.25, 5)], [0, .5, 0])
    bits = [disc(7, 6.5, 1), disc(8.5, 8.75, .75)]
    wedge = ease(common(poly([(1.5, 3), (8, 15), (14.5, 3)], [0, 1, 0]), disc(8, 17.25, 12)), .5)
    add('pizza', 'square', crust, cone, *plates(1, *bits), solid=(crust, *plates(0, cut(wedge, *bits)), *plates(1)))


def kitchen(add):
    pot, lid = box(2.5, 4, 13.5, 15, [3, 3, 2.25, 2.25]), box(4.25, 1, 11.75, 6, .75)
    add('jar', 'upright', *shell(0, pot), pen((3.25, 9.5), (12.75, 9.5)), *rails(1, moored(lid, pot)), pivots=[(8, 15), (8, 4)], solid=(*plates(0, cut(pot, bar((5.5, 9.5), (10.5, 9.5)))), *plates(1, *behind(lid, pot))))
    wire, grip = lean(round_((8, 4, 4.5), (8, 10.5, 1.25))), lean(box(6.75, 10.5, 9.25, 17, 1.25))
    spoke = leaned(0, (8, .5), (8, 11))
    add('whisk', 'diagonal', *plates(0, grip), *rails(0, moored(wire, grip)), spoke, pivots=[(4, 12)], solid=plates(0, grip, *apart(ease(cut(wire, grow(grip), lean(bar((8, 1.5), (8, 8)))), .25))))
    basin, tap = bowl(8, 7.5, 7, 1), bend([(4.75, 8), (4.75, 1.75), (9.5, 1.75), (9.5, 4)], [0, 1.75, 1.5, 0])
    add('sink', 'square', *shell(0, basin), tap, solid=(*plates(0, basin), tap))
    oven, door = box(1, 2.75, 15, 13.25, 2.25), pen((9.75, 3.5), (9.75, 12.5))
    knobs = [disc(12, 6.5, .75), disc(12, 9.5, .75)]
    add('microwave', 'tray', *shell(0, oven), door, *plates(1, *knobs), solid=(*plates(0, cut(oven, box(3.25, 5, 8.75, 11, .75), *knobs)), *plates(1)))
    crate = box(2.25, 6.5, 13.75, 15, [.5, .5, 2, 2])
    flaps = [('U', 1, 0, fillet_chain([(8-s*5, 7.25), (8-s*6.25, 3), (8-s*2, 3), (8, 7.25)], [0, .75, .75, 0])) for s in (1, -1)]
    add('box-open', 'square', *shell(0, crate), *flaps, pivots=[(8, 8), (8, 7.25)], solid=(*plates(0, crate), *flaps))


def house(add):
    seat, rest = poly([(1, 6.5), (4.75, 6.5), (4.75, 8.75), (11.25, 8.75), (11.25, 6.5), (15, 6.5), (15, 13), (1, 13)], [1.5, 1.5, .25, .25, 1.5, 1.5, 1.5, 1.5]), box(3.25, 2.5, 12.75, 10.25, [2.25, 2.25, 1.75, 1.75])
    legs = pen((3.25, 12.5), (3.25, 14.25)), pen((12.75, 12.5), (12.75, 14.25))
    add('sofa', 'square', *shell(0, seat), *legs, *shell(1, rest), pivots=[(8, 13), (8, 8)], solid=(*plates(0, seat), *legs, *plates(1, poly([(3, 2.5), (13, 2.5), (13, 5.5), (10.25, 5.5), (10.25, 7.75), (5.75, 7.75), (5.75, 5.5), (3, 5.5)], [2.25, 2.25, .5, .25, .25, .25, .25, .5]))))
    reel = box(4, 1, 12, 15, .25)
    rims, yarn = [pen((3.5, 1.75), (12.5, 1.75)), pen((3.5, 14.25), (12.5, 14.25))], [('G', 1, 0, [(4.75, y), (11.25, y-1.75)]) for y in (6.75, 11)]
    add('spool', 'upright', *shell(0, reel), *rims, *yarn, solid=(*rims, *plates(0, *apart(ease(cut(box(4, 4, 12, 12, .5), *[bar((2, y+.9), (14, y-1.9)) for y in (7, 10)]))))))
    handle, brush = leaned(0, (8, -.5), (8, 8)), lean(poly([(5.75, 7.5), (10.25, 7.5), (12.5, 15.25), (3.5, 15.25)], [1.25, 1.25, .75, .75]))
    straws = [leaned(0, (8, 11.25), (8, 14.5), kind='G')]
    add('broom', 'diagonal', *shell(0, brush), handle, *straws, pivots=[(11.5, 4.5)], solid=(*plates(0, *engraved(brush, *straws)), handle))
    back, planks = box(2, 2.25, 14, 7.25, 1.25), [pen((1.75, 9.75), (14.25, 9.75)), pen((4, 6.75), (4, 13.5)), pen((12, 6.75), (12, 13.5))]
    add('bench', 'square', *shell(0, back), *planks, solid=(*plates(0, back), *planks))
    # Two bodies with a wall each lay beside each other here and parted with the pen. The tank is a line that ends on the axis of the rim.
    pan = poly([(2, 7), (15, 7), (13.25, 11.5), (10, 12.25), (10, 15), (4.5, 15), (4.5, 12), (2, 9.5)], [1, 1.25, 3, 1, 1, 1, 1.5, 1])
    tank = bend([(2.75, 7.75), (2.75, 1.75), (6.75, 1.75), (6.75, 7.75)], [0, 1.25, 1.25, 0])
    add('toilet', 'square', wall(0, pan), tank, solid=plates(0, pan, box(2, 1, 7.5, 6, [1.5, 1.5, .25, .25])))
    hood, door, post = box(1, 2.5, 15, 10.75, [4, 4, .75, .75]), box(1, 2.5, 8.75, 10.75, [4, 3.5, .25, .75]), pen((8, 10), (8, 14.25))
    flag = pen((10.5, 6.75), (11.75, 6.75), part=1)
    add('mailbox', 'square', *shell(0, hood), *shell(0, door), post, flag, pivots=[(8, 13.5), (10.5, 6.75)], solid=(*plates(0, *engraved(hood, flag)), post, *plates(1)))


def wear(add):
    # One flowing line from the heel over the tongue to the toe: a collar cut out by a small circle left two horns.
    shoe = poly([(1, 2.75), (4.5, 3.75), (7.25, 2.25), (9.75, 6.25), (15, 7), (15, 13.75), (1, 13.75)], [1, 2.5, 1, 4, 2, 1.5, 1.5])
    add('sneaker', 'square', *shell(0, shoe), pen((2, 10), (14, 10)), solid=plates(0, *apart(ease(cut(shoe, bar((0, 10), (16, 10)))))))
    hiker = poly([(2, 1), (9.5, 1), (9.5, 6.25), (15, 8), (15, 15), (2, 15)], [1, 1, 1.5, 2.5, 1, 1])
    add('boot', 'square', *shell(0, hiker), pen((3, 10.75), (14, 10.75)), solid=plates(0, *apart(ease(cut(hiker, bar((0, 11.25), (16, 11.25)))))))
    pump, heel = ease(poly([(1, 14), (1, 11.5), (5.5, 9.5), (10.75, 2), (14.5, 1.5), (14.5, 6.25), (9.25, 10.5), (6, 14)], [1, 1, 4, 1, .75, 2, 4, 2]), .25), pen((13.75, 5), (13.75, 13.75))
    add('high-heel', 'square', *plates(0, pump), heel, solid=(*plates(0, pump), heel))
    skate = poly([(2, 1), (7.75, 1), (7.75, 5), (14, 6.75), (14, 10.5), (2, 10.5)], [1, 1, 1.5, 2.25, .75, .75])
    blade = pen((4, 10), (4, 14)), pen((11, 10), (11, 14)), curve(0, line((1.75, 14.25), (13, 14.25)), circle_arc(13, 13, 1.25, 90, 20))
    add('ice-skate', 'square', *shell(0, skate), *blade, solid=(*plates(0, skate), *blade))
    veil, bands, folds = box(4, 3.75, 12, 12.75, [1.5, 1.5, 3.75, 3.75]), [box(.75, 4.5, 7, 10.25, 2), box(9, 4.5, 15.25, 10.25, 2)], [bar((6.5, 8), (9.5, 8))]
    loops = rails(0, [r for e in bands for r in moored(e, veil)])
    add('masked', 'strip', *shell(0, veil), *loops, *plates(1, *folds), pivots=[(8, 8)], solid=(*plates(0, cut(veil, *folds)), *loops, *plates(1)))
    crown, brim = dome(6.75, 12, 6, .75), circle_arc(11.25, 14.25, 3, -90, -35)
    seam = 'Q', 0, 0, circle_arc(1.25, 12, 7.25, -38, -6)
    add('cap', 'strip', *shell(0, crown), seam, curve(1, line((8, 11.25), (11.25, 11.25)), brim), pivots=[(8, 11)], solid=(*plates(0, crown), curve(1, brim)))
    felt, dip = ('U', 1, 0, fillet_chain([(4, 11), (5, 3.25), (8, 4.75), (11, 3.25), (12, 11)], [0, 1.25, 1.5, 1.25, 0])), ('U', 0, 0, circle_arc(8, 6, 6.75, 25, 155))
    dent = common(poly([(2.75, 14), (4.5, 2.25), (8, 4), (11.5, 2.25), (13.25, 14)], [.25, 1.75, 1.5, 1.75, .25]), disc(8, 6, 6.75))
    add('cowboy-hat', 'square', dip, felt, pen((4.5, 8.75), (11.5, 8.75), part=1), pivots=[(8, 12.5), (8, 11.5)], solid=(dip, *plates(1, *apart(ease(cut(dent, bar((0, 8.75), (16, 8.75))), .25)))))
    silk, brim = bend([(5.25, 12.5), (4.75, 2.25), (11.25, 2.25), (10.75, 12.5)], [0, .75, .75, 0]), bend([(1.75, 11), (3.25, 13.25), (12.75, 13.25), (14.25, 11)], [0, 1.5, 1.5, 0])
    add('top-hat', 'square', silk, brim, pen((5.25, 9), (10.75, 9)), solid= (brim, *plates(0, ease(cut(poly([(4, 1.5), (12, 1.5), (11.5, 11.5), (4.5, 11.5)], [1.25, 1.25, .25, .25]), bar((0, 8.5), (16, 8.5))), .25))))
    # Open at the ends: a closed strap holds a white too small for 12 px.
    dial, straps = disc(8, 8, 4.75), box(5, 1, 11, 15, 1)
    ends = [pen((x, a), (x, b)) for x in (5.75, 10.25) for a, b in ((1.75, 4.5), (11.5, 14.25))]
    hands = ('G', 1, 0, [(8, 8), (9.5, 8)]), ('G', 2, 0, [(8, 8), (8, 6.25)])
    add('watch', 'upright', *shell(0, dial), *ends, *hands, pivots=[(8, 8)], solid=(*plates(0, dial, *behind(straps, dial)), *hands))
    lens = box(1, 5, 6.75, 11.5, [1, 1, 2.75, 2.75])
    add('glasses', 'strip', *shell(0, lens), *shell(0, mirror(lens)), pen((6, 7), (10, 7)), solid=(*plates(0, lens, mirror(lens)), pen((6, 7), (10, 7))))
    wing, knot = poly([(1, 3.25), (6.75, 6), (6.75, 10), (1, 12.75)], [1.25, .75, .75, 1.25]), box(6, 5.5, 10, 10.5, 1)
    add('bow-tie', 'strip', *shell(0, wing), *shell(0, mirror(wing)), *plates(1, knot), solid=(*plates(0, *behind(wing, knot), *behind(mirror(wing), knot)), *plates(1, knot)))
    # Both by their middle line, or the ring parts from the chain it hangs on as soon as the pen changes.
    chain_, gem = ('U', 0, 0, circle_arc(8, 2, 6.25, 0, 180)), disc(8, 10.75, 3.25)
    add('necklace', 'upright', chain_, wall(1, gem), pivots=[(8, 2), (8, 8.25)], solid=(chain_, *plates(1, gem)))
    vest = poly([(3.5, 1), (5.75, 1), (5.75, 4.75), (10.25, 4.75), (10.25, 1), (12.5, 1), (12.5, 5), (14, 7), (14, 15), (2, 15), (2, 7), (3.5, 5)], [.5, .5, 2, 2, .5, .5, 1, 1, .75, .75, 1, 1])
    seven = bend([(6.25, 8), (9.5, 8), (7.75, 12)], [0, .75, 0], 1)
    add('jersey', 'upright', *shell(0, vest), seven, solid=(*plates(0, cut(vest, ribbon(seven[3]))), *plates(1)))
    palm, cuff = ease(join(box(5.25, 1, 13.75, 15, [4.25, 4.25, 1, 1]), turn(box(2.25, 3, 6.25, 10.25, 2), -30, (6.25, 9))), .75), pen((6, 11.25), (13, 11.25))
    add('mitten', 'upright', *shell(0, palm), cuff, solid=plates(0, *apart(ease(cut(palm, bar((0, 11.75), (16, 11.75)))))))
    glove, cuff = ease(join(box(4, 1, 14.25, 10.5, [4.5, 4.5, 3, 3]), box(1.5, 4.5, 6.5, 10.75, 2.25), box(5.25, 9, 12.75, 15, 1)), .75), pen((6, 11.5), (12, 11.5))
    add('boxing-glove', 'upright', *shell(0, glove), cuff, solid=plates(0, *apart(ease(cut(glove, bar((0, 11.75), (16, 11.75)))))))


def rides(add):
    for name, wheels, van, marks in (
            ('truck', (5.25, 10.75), poly([(1, 2.5), (10.25, 2.5), (10.25, 5.5), (12.5, 5.5), (15, 8.75), (15, 12.5), (1, 12.5)], [1.5, .75, .25, .75, 1, 1, 1]), [pen((9.5, 4), (9.5, 10.5), (9.5, 10.75))]),
            ('ambulance', (5.25, 10.75), poly([(1, 2.5), (10.5, 2.5), (15, 7.5), (15, 12.5), (1, 12.5)], [1.5, 1.5, 1.5, 1, 1]), [pen((7.75, 5.75), (7.75, 8.75)), pen((6.25, 7.25), (9.25, 7.25))])):
        tyres = [disc(x, 11.75, 2.25) for x in wheels]
        slits = [join(bar((7.75, 4), (7.75, 8)), bar((5.75, 6), (9.75, 6)))] if len(marks) > 1 else [bar((10, 0), (10, 16))]
        add(name, 'square', *rails(0, moored(van, *tyres)), *[ring_(x, 11.75, 2.25, 1) for x in wheels], *marks, pivots=[(8, 8), (wheels[0], 11.75)],
            solid=(*plates(0, *apart(ease(cut(van, box(0, 9.5, 16, 16, 0), *[grow(t) for t in tyres], *slits), .25))), *plates(1, *tyres)))
    tyres, cart = [disc(3.25, 12.25, 2.25), disc(8.75, 12.25, 2.25)], box(1, 7, 11, 13, [1.5, .75, 1, 1])
    cab = bend([(3, 7.75), (3, 2.25), (7.25, 2.25), (9, 7.75)], [0, 1, 1, 0])
    fork = bend([(12.5, 2.5), (12.5, 7.25), (12.5, 12)], [0, 0, 0]), bend([(12.5, 9.5), (12.5, 12.5), (14.75, 12.5)], [0, .5, 0], 1)  # it runs up its mast
    add('forklift', 'square', *rails(0, moored(cart, *tyres)), *[ring_(x, 12.25, 2.25) for x in (3.25, 8.75)], cab, *fork, pivots=[(8, 8), (12.5, 12)],
        solid=(*plates(0, box(1, 7, 11, 9, [1.5, .75, .5, .5]), *tyres), cab, *fork))
    rear, front = disc(10.5, 10.5, 4.5), disc(3.25, 12.75, 2.25)
    farm = poly([(2, 6.25), (7, 6.25), (7, 1.5), (13.75, 1.5), (13.75, 13), (2, 13)], [1.5, .25, 1, 1.25, 1, 1])
    pipe = pen((4.5, 3.75), (4.5, 7))
    add('tractor', 'square', *rails(0, moored(farm, rear, front)), pipe, ring_(10.5, 10.5, 4.5, 1), ring_(3.25, 12.75, 2.25, 1), bead(10.5, 10.5, 1, 1), pivots=[(8, 8), (10.5, 10.5)],
        solid=(*plates(0, *behind(farm, rear, front)), pipe, *plates(1, cut(rear, disc(10.5, 10.5, 1.25)), front)))
    fork, seat = bend([(11.75, 8.75), (9.75, 3.75), (7.5, 3.75)], [0, 1, 0]), bend([(2.25, 6), (6, 6), (7, 7.25), (10.75, 7.25)], [0, .75, .75, 0])
    motor = poly([(6.75, 7.25), (9.25, 7.25), (8.75, 11), (7.25, 11)], .5)
    add('motorbike', 'tray', fork, seat, *plates(0, motor), ring_(3.75, 11.25, 2.75, 1), ring_(12.25, 11.25, 2.75, 1), pivots=[(8, 8), (3.75, 11.25)],
        solid=(fork, seat, *plates(0, motor), *plates(1, disc(3.75, 11.25, 2.75), disc(12.25, 11.25, 2.75))))
    pod = box(1.5, 4.75, 11, 12, 3.5)
    boom = pen((10.5, 7.75), (14.25, 7.75)), pen((14.25, 5.75), (14.25, 9.75)), pen((3, 14.25), (9.5, 14.25)), pen((6.25, 11.5), (6.25, 14))
    rotor = pen((6.25, 1.75), (6.25, 5)), pen((1.75, 1.75), (10.75, 1.75), part=1)
    add('helicopter', 'square', *shell(0, pod), *boom, *rotor, pivots=[(8, 8), (6.25, 1.75)], solid=(*plates(0, pod), *boom, *rotor))
    arms = [ring_(x, y, 2.5, i) for i, (x, y) in enumerate(((3.5, 3.5), (3.5, 12.5), (12.5, 3.5), (12.5, 12.5)), 1)]
    # One line there and back through the body, which covers its turns.
    hub, ends = (8, 8), [(5, 5), (11, 5), (11, 11), (5, 11)]
    booms = pen(ends[0], *[p for end in ends[1:] for p in (hub, end)])
    add('drone', 'square', booms, *steady(0, box(6, 4.75, 10, 11.25, 2)), *arms, pivots=[(8, 8), (3.5, 3.5), (3.5, 12.5), (12.5, 3.5), (12.5, 12.5)])
    jet = shift(ease(join(box(6.75, .5, 9.25, 14, [1.25, 1.25, .5, .5]), *[f(w) for w in (poly([(8, 4.5), (14.75, 9.25), (14.75, 11.25), (8, 9.75)], [0, .75, .75, 0]),
                                                                   poly([(7.5, 12), (11.25, 14.5), (11.25, 16), (7.5, 15.25)], [0, .5, .5, 0])) for f in (lambda q: q, mirror)]), .5), 0, -.75)
    add('plane', 'diagonal', *plates(0, lean(jet)), solid=plates(0, lean(jet)))
    hull = box(4.75, -.5, 11.25, 11.75, [3.25, 3.25, 1, 1])
    fin = poly([(2.25, 9.75), (4.75, 6.25), (5.75, 6.25), (5.75, 11), (4.75, 11), (2.25, 12.5)], [.5, .25, .25, .25, .25, .5])
    tail = ease(cut(fin, box(4, 0, 16, 16, 0)), .5)
    port, flame = disc(8, 4.75, 1), leaned(1, (8, 13.75), (8, 15.5))
    add('rocket', 'diagonal', *shell(0, lean(hull)), *plates(0, lean(fin), lean(mirror(fin))), flame, pivots=[(8, 8), (3.93, 12.07)],
        solid=(*plates(0, lean(cut(hull, port)), lean(tail), lean(mirror(tail))), flame))
    keel, house, mast = poly([(1, 8), (15, 8), (12.75, 14.5), (3.25, 14.5)], [.75, .75, 2, 2]), box(4, 3.75, 12, 10, 1.25), pen((8, 1.75), (8, 4.5))
    add('ship', 'square', *shell(0, keel), *rails(0, moored(house, keel)), mast, pivots=[(8, 11.5)], solid=(*plates(0, keel, *behind(house, keel)), mast))
    canopy, load = dome(8, 7.75, 6.75, .75), box(6, 12, 10, 15, .75)
    cords = [('G', 0, 0, [p, (8, 12.75)]) for p in ((3, 7), (13, 7))]
    add('parachute', 'upright', *shell(0, canopy), *cords, *plates(0, load), pivots=[(8, 1)], solid=(*plates(0, canopy, load), *cords))


def town(add):
    hub = (8, 7.25)
    cabins, frame = [bead(*polar(*hub, 5, a), 1.5, 1) for a in range(30, 390, 60)], bend([(4.25, 14.25), hub, (11.75, 14.25)], [0, .25, 0])
    rim = 'E', 1, 0, [hub, (5.75, 5.75), (0, 2*pi)]
    add('ferris-wheel', 'upright', frame, rim, *cabins, pivots=[(8, 14), hub])
    add('road', 'square', pen((4.75, 1.75), (1.75, 14.25)), pen((11.25, 1.75), (14.25, 14.25)), *[pen((8, a), (8, b), part=1) for a, b in ((1.75, 3.25), (7.25, 8.75), (12.75, 14.25))])
    silo = ease(cut(box(1.75, 5.5, 14.25, 15, 0), disc(-1, 8.25, 5.5), disc(17, 8.25, 5.5)), .5)
    steam = [('U', i, 0, circle_arc(x, 2.5, 2, 35, -35)) for i, x in ((1, 4), (2, 8.5))]
    add('cooling-tower', 'upright', *shell(0, silo), *steam, pivots=[(8, 15), (5.88, 6.25), (10.38, 6.25)], solid=(*plates(0, silo), *steam))
    basin = box(1.25, 9.5, 14.75, 14.5, [.5, .5, 3.5, 3.5])
    jets = [('U', 1, 0, chain(line((8, 10), (8, 4.5)), circle_arc(x, 4.5, 2.75, a, b), closed=False)) for x, a, b in ((5.25, 360, 170), (10.75, 180, 370))]  # up, and over to its side
    add('fountain', 'square', *shell(0, basin), *jets, pivots=[(8, 13.5), (8, 10)], solid=(*plates(0, basin), *jets))
    # No stays: the wedges between them and the jib close up at 12 px.
    mast, jib = [pen((5.25, 1.75), (5.25, 14.25)), pen((2.5, 14.25), (8, 14.25))], [pen((1.75, 4), (14.25, 4))]
    add('crane', 'square', *mast, *jib, curve(1, line((12.25, 4), (12.25, 8.75)), circle_arc(10.5, 8.75, 1.75, 0, 170)), pivots=[(5, 14), (12.25, 4)])
    add('utility-pole', 'square', pen((8, 1.75), (8, 14.25)), pen((1.75, 5), (14.25, 5)), pen((4, 5), (4, 2.75)), pen((12, 5), (12, 2.75)), pen((4, 8.75), (12, 8.75)))
    boards = [poly([(2.5, 1.75), (11.75, 1.75), (14.5, 4), (11.75, 6.25), (2.5, 6.25)], [.75, .5, .5, .5, .75]),
              poly([(13.5, 7.5), (4.25, 7.5), (1.5, 9.75), (4.25, 12), (13.5, 12)], [.75, .5, .5, .5, .75])]
    pole = pen((8, 5.75), (8, 8)), pen((8, 11.5), (8, 14.25))
    add('signpost', 'square', *pole, *shell(1, boards[0]), *shell(2, boards[1]), pivots=[(8, 14)], solid=(*pole, *plates(1, boards[0]), *plates(2, boards[1])))
    caps = [pen((2.5, 14.25), (13.5, 14.25)), pen((8, 1.75), (8, 3.5)), *[pen((8-s*5.5, 7.5), (8-s*5.5, 10.5)) for s in (1, -1)], *[pen((8-s*5.5, 9), (8-s*3, 9)) for s in (1, -1)]]
    add('fire-hydrant', 'upright', bend([(5, 14.25), (5, 3.75), (11, 3.75), (11, 14.25)], [0, 2.75, 2.75, 0]), *caps, bead(8, 9, 1.25), solid=(*plates(0, cut(box(4.25, 3, 11.75, 14.25, [3.5, 3.5, .25, .25]), disc(8, 9, 1.25))), *caps))


def nature(add):
    fuzz, lobes = box(1.25, 6.75, 14.75, 14.75, 4), [round_((7.25, 8.25, .75), (5, 3.75, 2.5)), round_((9.25, 8.25, .75), (11.5, 3.75, 2.5))]
    bands = [pen((x, 7.5), (x, 14)) for x in (6, 10)]
    add('bee', 'square', *shell(0, fuzz), *bands, *rails(1, [r for w in lobes for r in moored(w, fuzz)]), pivots=[(8, 8), (8.25, 7)],
        solid=(*plates(0, *apart(ease(cut(fuzz, *[bar((x, 0), (x, 16)) for x in (5.75, 10.25)])))), *plates(1, *[p for w in lobes for p in apart(ease(cut(w, box(0, 6, 16, 16, 0)), .25))])))
    twig = circle_arc(8, 8, 5.25, 104, 224)
    # The last leaf stands on the end of its twig and covers it.
    leaves = [ease(turn(almond(*polar(8, 8, d, a), 1.75, 2), to, polar(8, 8, d, a)), .5) for a, d, to in ((124, 5.75, 2), (160, 5.75, 38), (196, 5.75, 74), (234, 5.25, 308))]
    add('laurel', 'square', ('U', 0, 0, twig), ('U', 0, 0, circle_arc(8, 8, 5.25, 76, -44)), *plates(0, *leaves, *map(mirror, leaves)))
    globe, belt_ = disc(8, 8, 5), spin(circle_arc(8, -6, 14.75, 117, 63), -25)
    add('planet', 'square', *shell(0, globe), ('U', 1, 0, belt_), pivots=[(8, 8)], solid=(*plates(0, *apart(ease(cut(globe, turn(arc(8, -6, 14.75, 130, 50, PEN+2*AIR), -25))))), ('U', 1, 0, belt_)))
    moon, sun = disc(6, 10, 5), disc(8.5, 7.5, 4.25)
    face, trunk = disc(5.5, 10.5, 4.5), round_((5.5, 10.5, 4.5), (10.75, 5.25, 4.25))
    stub = pen((6, 4.25), (4.25, 2.5))
    add('log', 'diagonal', *shell(0, trunk), ring_(5.5, 10.5, 4.5), *plates(0, disc(5.5, 10.5, 1)), stub, solid=(*plates(0, cut(face, disc(5.5, 10.5, 1)), *behind(trunk, face)), stub))
    add('rainbow', 'strip', *[curve(i, line((8-r, 12.75), (8-r, 10)), circle_arc(8, 10, r, 180, 360), line((8+r, 10), (8+r, 12.75))) for i, r in enumerate((6.25, 4, 1.75))])
    prick = ease(join(box(5.75, 1, 10.25, 14.75, [2.25, 2.25, .25, .25]), poly([(1.25, 4.5), (3.75, 4.5), (3.75, 7.5), (8, 7.5), (8, 10), (1.25, 10)], [1, 1, .5, 0, 0, 2]),
                      poly([(14.75, 2.75), (12.25, 2.75), (12.25, 5.75), (8, 5.75), (8, 8.25), (14.75, 8.25)], [1, 1, .5, 0, 0, 2])), .5)
    add('cactus', 'square', *plates(0, prick), solid=plates(0, prick))
    skull, ears = box(3.25, 2.5, 12.75, 14.5, [4, 4, 4.75, 4.75]), [('U', 0, 0, fillet_chain([(8-s*3.5, 4.5), (8-s*6.25, 4.5), (8-s*6.25, 9.75)], [0, 2, 0])) for s in (1, -1)]
    nose, eyes = ease(bowl(8, 9.5, 1.5, .5)), [disc(6.5, 7.25, .75), disc(9.5, 7.25, .75)]
    add('dog', 'square', *shell(0, skull), *ears, *plates(0, nose), *plates(1, *eyes), pivots=[(8, 8), (8, 7.25)], solid=(*plates(0, cut(skull, nose, *eyes)), *ears, *plates(1)))
    case, head = dome(6.75, 11.25, 5.75, .75), disc(12.75, 7.5, 2.25)
    feet = pen((3.75, 11), (3.75, 13)), pen((9.75, 11), (9.75, 13))
    add('turtle', 'strip', *shell(0, case), *rails(0, moored(head, case)), *feet, solid=(*plates(0, case, *behind(disc(13.25, 7.25, 2), case)), *feet))
    # The two rings share one wall, so there is a full unit of white all round them.
    brow, beak = poly([(1.25, 1), (8, 3.5), (14.75, 1), (14.75, 14.5), (1.25, 14.5)], [1, 1.5, 1, 5, 5]), poly([(6.5, 9.25), (9.5, 9.25), (8, 12)], [.25, .25, .5])
    add('owl', 'upright', *shell(0, brow), *plates(0, beak), *[ring_(x, 8, 2.5, 1) for x in (6.25, 9.75)], pivots=[(8, 15)],
        solid=(*plates(0, cut(brow, poly([(6.75, 9.75), (9.25, 9.75), (8, 12)], .5), *[disc(x, 7.5, 1.75) for x in (5.75, 10.25)])), *plates(1)))
    wing = disc(8, 9.75, 5.25)
    dots = disc(5.75, 9.75, .75), disc(10.25, 9.75, .75)
    add('ladybug', 'upright', *shell(0, wing), pen((8, 5.25), (8, 14)), *plates(0, *dots), bead(8, 3.5, 2.25), solid=plates(0, *apart(ease(cut(wing, bar((8, 0), (8, 16)), *dots), .25)), ease(cut(disc(8, 3.5, 2.5), grow(wing)), .25)))
    claws = [('U', 0, 0, circle_arc(x, 3.75, 2, a, a+270)) for x, a in ((3.75, -15), (12.25, -75))]
    limbs = [pen((8-s*a, b), (8-s*c, d)) for s in (1, -1) for a, b, c, d in ((4.25, 5.75, 3.75, 8), (3, 12.5, 4.25, 14.25), (4.5, 10.5, 6.25, 11.25))]
    back, eyes = box(3, 7, 13, 13, 3), [disc(6.5, 10, .75), disc(9.5, 10, .75)]
    add('crab', 'square', *shell(0, back), *claws, *limbs, *plates(0, *eyes), solid=(*plates(0, cut(back, *eyes)), *claws, *limbs))
    legs = [('U', 0, 0, fillet_chain([(8-s*x, y) for x, y in q], [0, .75, 0])) for s in (1, -1) for q in ([(2.75, 8), (5.25, 6), (5.25, 2.75)], [(2.75, 11), (5.25, 12.25), (5.25, 14.25)])]
    side = pen((1.75, 9.5), (5, 9.5)), pen((11, 9.5), (14.25, 9.5))
    add('spider', 'square', *shell(0, disc(8, 9.5, 3.5)), bead(8, 4.75, 1.75), *legs, *side, solid=(*plates(0, disc(8, 9.5, 3.5)), bead(8, 4.75, 1.75), *legs, *side))
    low, sun = cloud((3.75, 11.75, 2.75), (7.5, 10, 3.75), (11, 11.75, 2.75)), disc(10.25, 6, 3)
    # Seven rays stand round the sun, three of them behind the cloud: they are seen as the sun goes round.
    glow = [pen(polar(10.25, 6, 4.5, a), polar(10.25, 6, 4.9, a), part=i) for i, a in enumerate((-137+360/7*k for k in range(7)), 1)]
    add('cloud-sun', 'square', *shell(0, low), *rails(0, moored(sun, low)), *glow, pivots=[(8, 11), *[(10.25, 6)]*7], hidden=(5, 6, 7), solid=(*plates(0, low), *plates(0, *behind(sun, low)), *glow))
    low = cloud((3.5, 12.25, 2.5), (7, 11, 3.25), (10.5, 12.25, 2.5))
    moon = ease(cut(disc(10.75, 5, 4), disc(12.75, 3, 3.25), disc(7, 11, 4.25)), .5)
    add('cloud-moon', 'square', *plates(0, moon), *shell(1, low), pivots=[(11, 5), (7, 11)], solid=(*plates(0, moon), *plates(1, low)))


def things(add):
    stem = pen((6.75, 5), (6.75, 14.25))
    pill = disc(4.25, 5, 3.25)
    buds = [curve(i, line((8+s*1.25, 14.25), (8+s*1.25, 5)), circle_arc(8+s*3.75, 5, 2.5, 90+s*90, 90+s*450)) for i, s in enumerate((-1, 1))]
    add('earbuds', 'square', *buds, pivots=[(5, 8), (11, 8)],
        solid=(*plates(0, pill), stem, *plates(1, mirror(pill)), pen((9.25, 5), (9.25, 14.25), part=1)))
    one, two = disc(6, 10, 5), disc(10, 6, 5)
    slot = pen((6, 8.5), (6, 11.5))
    add('coins', 'square', *shell(0, one), slot, *rails(1, moored(two, one)), pivots=[(6, 10), (10.5, 5.5)], solid=(*plates(0, *engraved(one, slot)), *plates(1, *behind(two, one))))
    pig = ease(join(box(1.25, 5, 12.75, 12.75, 3.75), box(11, 6.5, 15, 10.5, [0, 1, 1, 0]), box(3.75, 11.5, 6, 15, [0, 0, .75, .75]), box(8.5, 11.5, 10.75, 15, [0, 0, .75, .75])), .5)
    add('piggy-bank', 'square', *shell(0, pig), *plates(0, disc(9.5, 8.25, .75)), bead(6.5, 2.25, 1.5, 1), pivots=[(8, 14), (6.5, .5)], solid=(*plates(0, cut(pig, disc(9.5, 8.25, .75))), bead(6.5, 2.25, 1.5, 1)))
    sack, hang = box(4.5, 4.5, 11.5, 15, 3), [pen((4.5, 1.75), (11.5, 1.75)), pen((8, 1.75), (8, 5), part=1)]
    add('punching-bag', 'upright', *hang, *shell(1, sack), pen((5.25, 9.75), (10.75, 9.75), part=1), pivots=[(8, 1.75)], solid=(*hang, *plates(1, *apart(ease(cut(sack, bar((0, 9.75), (16, 9.75))))))))
    toy, cord = disc(8, 10.25, 4.75), bend([(8, 5), (8, 1.75), (10.75, 1.75)], [0, 1.25, 0])
    add('yo-yo', 'upright', cord, *shell(1, toy), *plates(1, disc(8, 10.25, 1.25)), pivots=[(8, 2), (8, 10.25)], solid=(cord, *plates(1, cut(toy, disc(8, 10.25, 1.25)))))
    head, shank = poly([(2, 1), (14, 1), (12.75, 6), (3.25, 6)], [1.25, 1.25, .75, .75]), [pen((8, 5.5), (8, 9)), *plates(0, box(6.75, 8.5, 9.25, 15, 1.25))]
    add('razor', 'upright', *shell(0, head), *shank, pivots=[(8, 15)], solid=(*shank, *plates(0, cut(head, bar((5, 3.5), (11, 3.5))))))
    skin, tub = box(1.25, 5, 14.75, 9.5, 2.25), box(1.25, 5, 14.75, 14.75, [2.25, 2.25, 3.75, 3.75])
    sticks = pen((2.25, 1.75), (7, 5.5)), pen((13.75, 1.75), (9, 5.5), part=1)
    add('drum', 'square', *shell(0, skin), *shell(0, tub), *sticks, pivots=[(8, 14.5), (13.75, 1.75)], solid=(*plates(0, skin, *behind(box(1.25, 7, 14.75, 14.75, [0, 0, 3.75, 3.75]), skin)), *sticks))
    shot, wick = disc(6.75, 9.25, 5.75), bend([(10.25, 6), (12, 2.75), (14, 2.75)], [0, 1.5, 0], 1)
    add('bomb', 'square', *shell(0, shot), ('U', 0, 0, circle_arc(6.75, 9.25, 2.5, 180, 270)), wick, pivots=[(6.75, 9.25), (11, 5)], solid=(*plates(0, cut(shot, arc(6.75, 9.25, 3.25, 180, 270))), wick))
    frame = box(1, 1.75, 15, 14.25, 2.5)
    rungs = [pen((5, 2.5), (5, 13.5)), pen((11, 2.5), (11, 13.5)), pen((1.75, 8), (5, 8)), pen((11, 8), (14.25, 8))]
    add('film', 'square', *shell(0, frame), *rungs, solid=plates(0, cut(frame, *[box(x, y, x+1.75, y+3, .5) for x in (2.25, 12) for y in (4, 9)])))
    add('lifebuoy', 'disc', ring_(8, 8, 7), ring_(8, 8, 3), *[pen(polar(8, 8, 2.25, a), polar(8, 8, 6.25, a)) for a in (45, 135, 225, 315)],
        solid=plates(0, *apart(ease(cut(disc(8, 8, 7), disc(8, 8, 2.5), *[turn(bar((-1, 8), (17, 8), AIR), a) for a in (45, 135)]), .25))))
    add('pi', 'square', pen((1.75, 3.75), (14.25, 3.75)), pen((5, 3.75), (5, 13)), bend([(10.75, 3.75), (10.75, 13), (13.25, 13)], [0, 1.75, 0]))
    add('dart', 'square', ('U', 0, 0, circle_arc(7, 9, 5.25, 0, 270)), bead(7, 9, 1.25), pen((7, 9), (13.75, 2.25), part=1), bend([(10.75, 2), (10.75, 5.25), (14, 5.25)], [0, .5, 0], 1), pivots=[(7, 9)])
    bat = turn(ease(join(disc(8, 5, 5.25), box(6, 9, 10, 16, [0, 0, 1.5, 1.5])), .75), -45)
    edge = leaned(0, (3.75, 6.25), (12.25, 6.25), angle=-45)
    add('table-tennis', 'square', *shell(0, bat), edge, bead(2.75, 13, 1.5, 1), pivots=[(8, 8)], solid=(*plates(0, *apart(ease(cut(bat, turn(bar((0, 6.5), (16, 6.5)), -45)), .25))), bead(2.75, 13, 1.5, 1)))
    # Two marks and the three spaces beside them share the tube evenly.
    tube = lean(box(5, 2.5, 11, 11.5, 1))
    ticks, rod = [leaned(0, (5.75, y), (7.5, y), kind='G') for y in (5.75, 8.25)], [leaned(0, (8, 11.5), (8, 15.75)), leaned(1, (8, .25), (8, 2.5)), leaned(1, (5.75, .25), (10.25, .25))]
    add('syringe', 'diagonal', *shell(0, tube), *ticks, *rod, pivots=[(7.5, 8.5), (10.5, 5.5)], solid=(*plates(0, *engraved(tube, *[leaned(0, (4, y), (7.75, y)) for y in (5.75, 8.25)])), rod[0], leaned(1, (8, .25), (8, 4)), rod[2]))
    add('hockey', 'square', bend([(13, 1.75), (7.25, 13), (1.75, 13)], [0, 1.75, 0]), *plates(1, box(10.5, 11.5, 14.5, 13.75, .75)), pivots=[(8, 8), (12.5, 12.5)])
    block, studs = box(1, 5.5, 15, 14.5, 1.75), [box(x, 2.25, x+4.5, 8, .75) for x in (2.75, 8.75)]
    add('toy-brick', 'square', *shell(0, block), *rails(0, [r for q in studs for r in moored(q, block)]), solid=(*plates(0, ease(join(block, *studs), .25)),))
    tape, spools = box(1, 2.5, 15, 13.5, 2), [disc(x, 6.75, 1.25) for x in (5.25, 10.75)]
    hatch = poly([(4.65, 14), (5.45, 10.75), (10.55, 10.75), (11.35, 14)], [0, .5, .5, 0])
    add('cassette', 'square', *shell(0, tape), *plates(1, *spools), bend([(4.5, 13), (5.25, 10.5), (10.75, 10.5), (11.5, 13)], [0, .75, .75, 0]), pivots=[(8, 8), (8, 8)],
        solid=(*plates(0, *apart(ease(cut(tape, *spools, poly([(3.6, 14), (4.7, 9.75), (11.3, 9.75), (12.4, 14)], [0, .75, .75, 0])), .25)), ease(cut(hatch, box(0, 13.5, 16, 20, 0)), .25)), *plates(1)))
    jug = poly([(6, 6.5), (10, 6.5), (12.5, 10), (12.5, 15), (3.5, 15), (3.5, 10)], [.25, .25, 1.5, 1.75, 1.75, 1.5])
    pump, mist = [pen((8, 3), (8, 7)), pen((5, 3), (10, 3)), bend([(5, 3), (5, 4.5), (3.75, 6.25)], .5)], [pen((12.5, y), (13.75, z), part=1) for y, z in ((1.75, 1.25), (4.25, 4.75))]
    add('spray-bottle', 'square', *shell(0, jug), *pump, *mist, pivots=[(7, 15), (10, 3)], solid=(*plates(0, jug), *pump, *mist))
    case, wax = box(3.75, 8.5, 12.25, 15, 1.25), poly([(5.5, 4.25), (10.5, 1.25), (10.5, 10), (5.5, 10)], [.75, 1.25, 0, 0])
    add('lipstick', 'upright', *shell(0, case), *rails(1, moored(wax, case)), pivots=[(8, 14.5), (8, 8.5)], solid=(*plates(0, case), *plates(1, *behind(wax, case))))
    ram, chips = ease(cut(box(1, 3.75, 15, 12.5, 1.25), box(4.75, 11.25, 6.75, 14, 0)), .5), [pen((x, 7), (x, 8), part=1) for x in (4.75, 8, 11.25)]
    add('memory', 'tray', *shell(0, ram), *chips, pivots=[(8, 12.5), (8, 7)], solid=(*plates(0, *engraved(ram, *chips)), *plates(1)))
    rack, rods = box(1.5, 1.5, 14.5, 14.5, 2.25), [('G', 0, 0, [(2.25, y), (13.75, y)]) for y in (5.75, 10.25)]
    beads = [q for i, (x, y) in enumerate(((5.5, 5.75), (10.5, 10.25), (9.5, 5.75))) for q in plates(i, disc(x, y, 1.5))]
    add('abacus', 'square', *shell(0, rack), *rods, *beads, pivots=[(8, 8)],
        solid=(*plates(0, cut(rack, box(3.25, 3.25, 12.75, 12.75, 1))), *[pen((3, y), (13, y)) for y in (5.75, 10.25)], *beads))
    # The beam stands in the gap of the inner ring, and takes it with it. The gap is as wide as the white between the rings. In the
    # solid it ends inside the rim: through it, it left two points there.
    add('radar', 'disc', ring_(8, 8, 7), ('U', 1, 0, circle_arc(8, 8, 3.25, 20, 250)), leaned(1, (8, 8), (14.25, 8), angle=-45), bead(8, 8, 1.25, 1), pivots=[(8, 8)],
        solid=(*plates(0, disc(8, 8, 7)), ('Q', 1, 0, circle_arc(8, 8, 3.5, 20, 250)), ('G', 1, 0, leaned(1, (8, 8), (12.7, 8), angle=-45)[3]), ('Q', 1, 0, circle_arc(8, 8, 1.25, 0, 360))))
    # A pan is a line and not a plate: solid pans under cords run together at 12 px.
    pans = [('U', i, *p[2:]) for i, x in ((2, 3.75), (3, 12.25)) for p in shell(i, round_((x, 8.5, 2), (x, 4, .25)))]
    beam = [pen((3.75, 3.75), (12.25, 3.75), part=1), *pans]
    add('scale', 'square', pen((8, 1.75), (8, 14.25)), pen((4.75, 14.25), (11.25, 14.25)), *beam, pivots=[(8, 14), (8, 3.75), (3.75, 3.75), (12.25, 3.75)])
    cone, peg = round_((3.75, 7, 2.5), (12.25, 7, 2.5), (8, 14.25, .75)), pen((8, 1.75), (8, 5))
    add('spinning-top', 'upright', *shell(0, cone), peg, pen((3.25, 9.25), (12.75, 9.25)), pivots=[(8, 15)], solid=(*plates(0, *apart(ease(cut(cone, bar((0, 9), (16, 9))), .25))), peg))
    flare = ease(poly([(8.25, 5.5), (14.75, 1.5), (14.75, 11), (8.25, 7)], [.25, .75, .75, .25]), .25)
    tubes = pen((1.75, 6.25), (9, 6.25)), pen((1.75, 4.75), (1.75, 7.75)), bend([(4.25, 6.25), (4.25, 11.5), (10, 11.5), (10, 7.25), (10.75, 7.75)], [0, 2, 2, .25, 0])
    valves = [pen((x, 3), (x, 6.25), part=i) for i, x in enumerate((7, 4.25))]
    add('trumpet', 'square', *shell(0, flare), *tubes, *valves, pivots=[(8, 8), (4.25, 6.25)], solid=(*plates(0, flare), *tubes, *valves))
    barrel, bridge = round_((4.25, 10.75, 3.25), (4, 4, 1.75), (4.75, 4, 1.75)), pen((5.5, 6), (10.5, 6))
    add('binoculars', 'square', *shell(0, barrel), *shell(0, mirror(barrel)), ring_(4.25, 10.75, 3.25), ring_(11.75, 10.75, 3.25), bridge,
        solid=(*plates(0, *[f(cut(barrel, disc(4.25, 10.75, 1.5))) for f in (lambda q: q, mirror)]), bridge))
    bite, two = ease(cut(box(1, 1, 11, 11, 2.25), box(6, 6, 17, 17, 1)), .75), [((12.5, 6.5), (14.25, 6.5), (14.25, 8.25)), ((14.25, 12.5), (14.25, 14.25), (12.5, 14.25)), ((8.25, 14.25), (6.5, 14.25), (6.5, 12.5))]
    gone = [('U', 1, 0, fillet_chain(list(q), [0, 1.5, 0])) for q in two]
    add('subtract', 'square', *shell(0, bite), *gone, pivots=[(8, 8), (10.25, 10.25)], solid=(*plates(0, bite), *gone))
    knot = ease(join(disc(4.75, 6.5, 3.75), disc(11.25, 6.5, 3.75), cut(round_((4.75, 6.5, 3.75), (11.25, 6.5, 3.75), (8, 9.5, 4.75)), box(0, 0, 16, 6.5, 0))), .5)
    # Each arm leaves its loop where the loop points at the other side of the ring.
    b = 10.5, 12.625
    leave = degrees(atan2(b[1]-6.5, b[0]-4.75)-acos(3/dist((4.75, 6.5), b)))
    arm = chain(circle_arc(4.75, 6.5, 3, -60, leave), line(polar(4.75, 6.5, 3, leave), b))
    ends = [('U', 0, 0, q) for q in (arm, [(16-x, y) for x, y in arm])]
    add('pretzel', 'square', *rails(0, moored(knot)), *ends)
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
    eyes, smile = [love(5.75, 5.75), love(10.25, 5.75)], arc(8, 7.5, 3.25, 150, 30, PEN)
    add('heart-eyes', 'disc', ring_(8, 8, 7), *plates(0, smile), *plates(1, eyes[0]), *plates(2, eyes[1]), pivots=[(8, 8), (5.75, 6), (10.25, 6)], solid=(*plates(0, cut(ball, *eyes, smile)), *plates(1), *plates(2)))


def draw(add):
    for group in (food, kitchen, house, wear, rides, town, nature, things, faces):
        group(add)
