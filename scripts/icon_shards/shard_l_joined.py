"""Objects made of parts that are fixed to each other.

One part is a closed outline, and every other one runs into its wall (`moored`).
A gap is kept for what is loose in life: steam, light, drops, a coin in the air.
"""
from math import acos, atan2, degrees, dist, radians, sqrt, tan

from icon_cut import (
    AIR, PEN, almond, apart, arc, bar, box, common, cut, disc, ease, grow, join, mirror, pen, plates, poly, rail, rails, ribbon, ring, round_, shell,
    solid, trim, turn)
from icon_geom import bearing, belt, chain, circle_arc, circle_circle_intersect, fillet_chain, line, polar, spin, valley
from icon_parts import bead, behind, bend, bowl, cloud, curve, dome, engraved, lean, leaned, moored, parted, ring_, sickle, spokes, steady, wall
from icon_quality import BAR


def food(add):
    mid, lobes = box(5, 4.25, 11, 14.75, 3), [disc(5.5, 9.5, 4.5), disc(10.5, 9.5, 4.5)]
    stalk = bend([(8, 5), (8, 1.75), (10.25, 1.75)], [0, 1, 0])
    add('pumpkin', 'square', *shell(0, mid), *rails(0, [r for s in lobes for r in moored(s, mid)]), stalk, solid=(*plates(0, mid, *[p for s in lobes for p in behind(s, mid)]), stalk))
    bulb = ease(join(disc(8, 8.75, 6.25), poly([(6.25, 4.5), (7.25, .75), (8.75, .75), (9.75, 4.5)], [0, .5, .5, 0])), 1.5)
    # The skins stand free, as in the solid, and nearer to the middle than to the wall. Run into it they crossed at both poles and pinched the white.
    skins = [('Q', 0, 0, circle_arc(8+s*3.5, 8.75, 5.75, 90+s*65, 90+s*115)) for s in (1, -1)]
    add('onion', 'upright', *shell(0, bulb), *skins, solid=plates(0, cut(bulb, *[ribbon(run) for *_, run in skins])))
    root, tops = round_((9, 7, 3.25), (2.75, 13.25, 1)), [pen((11, 5), q, part=1) for q in ((11, 1.75), (13.5, 2.5), (14.25, 5))]
    add('carrot', 'diagonal', *shell(0, root), *tops, pivots=[(3, 13), (9, 7)], solid=(*plates(0, root), *tops))
    pine = box(2.75, 5.25, 13.25, 15, 4)
    crown = poly([(8, 6.5), (5.5, 5.25), (4, 1.25), (6.5, 2.75), (8, .75), (9.5, 2.75), (12, 1.25), (10.5, 5.25)], [.5, .75, .5, .5, .5, .5, .5, .75])
    net = [('G', 0, 0, [(4.5, 12.5), (11.5, 7.5)]), ('G', 0, 0, [(11.5, 12.5), (4.5, 7.5)])]
    add('pineapple', 'upright', *shell(0, pine), *net, *plates(1, crown), pivots=[(8, 15), (8, 6)],
        solid=(*plates(0, *[p for q in behind(pine, crown) for p in engraved(q, *net)]), *plates(1, crown)), soft=True)
    slab = box(3, 1, 13, 15, 1.5)
    cuts = [('G', 0, 0, [(8, 2), (8, 14)]), *[('G', 0, 0, [(4, y), (12, y)]) for y in (6, 10)]]
    add('chocolate', 'upright', *shell(0, slab), *cuts, solid=plates(0, *apart(ease(cut(slab, bar((8, 0), (8, 16)), bar((0, 5.75), (16, 5.75)), bar((0, 10.25), (16, 10.25)))))))
    berry, pits = round_((8, 12, 3), (5.25, 7, 3.75), (10.75, 7, 3.75)), [disc(5.75, 7.75, .75), disc(10.25, 7.75, .75), disc(8, 10.75, .75)]
    calyx = pen((8, 4), (8, 1.75), part=1), bend([(4.75, 1.75), (8, 4), (11.25, 1.75)], [0, 1, 0], 1)
    add('strawberry', 'upright', *shell(0, berry), *plates(0, *pits), *calyx, pivots=[(8, 15), (8, 4)],
        solid= (*plates(0, cut(berry, *pits)), *calyx), soft=True)
    tufts, trunk = cloud((4.25, 6.25, 3.25), (8, 4.5, 3.5), (11.75, 6.25, 3.25), nick=.25), bend([(5.4, 9), (6.5, 11.5), (6.5, 14.25), (9.5, 14.25), (9.5, 11.5), (10.6, 9)], [0, .5, .25, .25, .5, 0])
    # The trunk is a line that ends in the wall of the head: closed, its upper wall lay on that one and parted from it with the pen.
    add('broccoli', 'square', *shell(0, tufts), trunk, solid=plates(0, tufts, box(5.75, 10.5, 10.25, 15, [.25, .25, 1, 1])))
    sweet, twist = disc(8, 8, 4), poly([(-.25, 4.75), (6, 8), (-.25, 11.25)], [1, 0, 1])
    twists = [turn(twist, -45), turn(mirror(twist), -45)]
    add('candy', 'diagonal', *shell(0, sweet), *plates(1, *[p for t in twists for p in behind(t, sweet)]), pivots=[(8, 8)], solid=(*plates(0, sweet), *plates(1, *[p for t in twists for p in behind(t, sweet)])))
    tray, sticks = poly([(2, 7), (14, 7), (12.25, 15), (3.75, 15)], [.75, .75, 1.25, 1.25]), [pen((x, y), (x, 7.5), part=1) for x, y in ((4.25, 3.25), (6.75, 1.75), (9.25, 2.5), (11.75, 1.75))]
    add('fries', 'upright', *shell(0, tray), *sticks, pivots=[(8, 15), (8, 7)], solid=(*plates(0, tray), *sticks))
    bowl_, noodle = bowl(8, 8.25, 6.75, .75), [pen((1.75, 2.5), (14.25, 2.5), part=1), *[pen((x, 2.5), (x, 9), part=1) for x in (5, 8, 11)]]
    add('noodles', 'square', *shell(0, bowl_), *noodle, pivots=[(8, 15), (8, 8.25)], solid=(*plates(0, bowl_), *noodle))
    crust, cone = ('U', 0, 0, circle_arc(8, 17.25, 13.5, -118, -62)), bend([(2.5, 5.25), (8, 14.25), (13.5, 5.25)], [0, .5, 0])
    # The filled slice begins below its crust, and what lies on it lies half a unit lower with it.
    bits, holes = [[disc(6.625, y, 1), disc(8.5, y+2, .75)] for y in (6.75, 7.25)]
    wedge = ease(common(poly([(1.5, 3), (8, 15), (14.5, 3)], [0, 1, 0]), disc(8, 17.25, 12)), .5)
    add('pizza', 'square', crust, cone, *plates(1, *bits), solid=(crust, *plates(0, cut(wedge, *holes)), *plates(1)))


def kitchen(add):
    pot, lid = box(2.5, 4, 13.5, 15, [3, 3, 2.25, 2.25]), box(4.25, 1, 11.75, 6, .75)
    add('jar', 'upright', *shell(0, pot), pen((3.25, 9.5), (12.75, 9.5)), *rails(1, moored(lid, pot)), pivots=[(8, 15), (8, 4)], solid=(*plates(0, cut(pot, bar((5.5, 9.5), (10.5, 9.5)))), *plates(1, *behind(lid, pot))))
    # Every wire begins at one point in the grip and is told by its middle, so the one between ends on the loop.
    grip, loop = lean(box(6.75, 10, 9.25, 17, 1.25)), round_((8, 4.25, 4.25), (8, 11.25, 1.25))
    wires = wall(0, lean(loop)), ('U', 0, 0, spin(line((8, .875), (8, 10.5)), 45))
    slits = [lean(ribbon(circle_arc(8-s*7.25, 4.25, 9, 90-s*(90+15), 90-s*(90-23)))) for s in (1, -1)]
    add('whisk', 'diagonal', *plates(0, grip), *wires, pivots=[(4, 12)], solid=plates(0, *apart(ease(cut(ease(join(grip, lean(loop)), .5), *slits), .25))))
    basin, tap = bowl(8, 7.5, 7, 1), bend([(4.75, 8), (4.75, 1.75), (9.5, 1.75), (9.5, 4)], [0, 1.75, 1.5, 0])
    add('sink', 'square', *shell(0, basin), tap, solid=(*plates(0, basin), tap))
    oven, door = box(1, 2.75, 15, 13.25, 2.25), pen((9.75, 3.5), (9.75, 12.5))
    knobs = [disc(12, 6.5, .75), disc(12, 9.5, .75)]
    add('microwave', 'tray', *shell(0, oven), door, *plates(1, *knobs), solid=(*plates(0, cut(oven, box(3.25, 5, 8.75, 11, .75), *knobs)), *plates(1)))
    # A box seen on its corner: two faces, and the two flaps behind as one line that turns in at the far corner of the rim.
    # The rim ends a hair inside the walls: run into their ends, it made a point with them that looked out as soon as the flaps moved.
    rim_, foot = [(1.75, 6.75), (8, 9.5), (14.25, 6.75)], [(14.25, 11.5), (8, 14.25), (1.75, 11.5)]
    flaps = bend([rim_[0], (4.75, 2.5), (8, 4), (11.25, 2.5), rim_[2]], [0, .75, .25, .75, 0], 1)
    add('box-open', 'square', bend([rim_[2], *foot, rim_[0]], [0, 1, .75, 1, 0]), bend([(1.8, 6.772), rim_[1], (14.2, 6.772)], .25), bend([rim_[1], foot[1]], []), flaps, pivots=[(8, 8), (8, 6.75)],
        solid=(*plates(0, *engraved(grow(poly(rim_+foot, [0, 0, 0, 1, 0, 1]), PEN/2), pen((8, 5), (8, 18)))), flaps))


def house(add):
    # The back is an arch that comes down on the arms, with a seam: without it, it is an armchair. Arms and seat are one line, and all of it is
    # told by its middle.
    seat = fillet_chain([(1.75, 7.25), (4.25, 7.25), (4.25, 9.75), (11.75, 9.75), (11.75, 7.25), (14.25, 7.25), (14.25, 12.5), (1.75, 12.5)], [1.25, 1.25, .5, .5, 1.25, 1.25, 1.75, 1.75], True)
    legs = [bend([(x, 12.5), (x, 14)], [0, 0]) for x in (4, 12)]
    rest = bend([(3, 7.25), (3, 3.25), (13, 3.25), (13, 7.25)], [0, 2, 2, 0], 1), bend([(8, 3.25), (8, 9.75)], [0, 0], 1)
    whole = ease(join(box(2.25, 2.5, 13.75, 9, [2.5, 2.5, 0, 0]), box(1, 6.5, 15, 13.25, 1.75)), .25)
    crease = ribbon(fillet_chain([(4.5, 7.5), (4.5, 9.5), (11.5, 9.5), (11.5, 7.5)], [0, .75, .75, 0])), bar((8, 0), (8, 9.5))
    add('sofa', 'square', ('U', 0, 0, seat), *legs, *rest, pivots=[(8, 13), (8, 8)], solid=(*plates(0, *apart(ease(cut(whole, *crease), .25))), *legs))
    # Two flanges with a stub of the axle on each, two turns of thread between them, and its loose end: without that, it is a ladder.
    ends = [pen((3, y), (13, y)) for y in (3, 13)]
    stubs = box(6.5, 1, 9.5, 2.75, [1.5, 1.5, .25, .25]), box(6.5, 13.25, 9.5, 15, [.25, .25, 1.5, 1.5])
    turns = bend([(4, 5.9), (12, 7.3)], [0, 0]), pen((4, 9.1), (14, 10.85))
    gaps = [poly([(0, y), (16, y+2.8), (16, y+3.8), (0, y+1)], 0) for y in (4.4, 8)]
    add('spool', 'square', *ends, *plates(0, *stubs), *[bend([(x, 3), (x, 13)], [0, 0]) for x in (4, 12)], *turns,
        solid=(*ends, *plates(0, *stubs, *apart(ease(cut(box(3.25, 3.5, 12.75, 12.5, 0), *gaps))))))
    handle, brush = leaned(0, (8, -.75), (8, 8)), lean(poly([(5.75, 7.25), (10.25, 7.25), (12.5, 14.75), (3.5, 14.75)], [1.25, 1.25, .75, .75]))
    straws = [leaned(1, (8, 12), (8, 14.25), kind='G')]
    add('broom', 'diagonal', *shell(0, brush), handle, *straws, pivots=[(11.5, 4.5), spin([(8, 9)], 45)[0]], solid=(*plates(0, ease(cut(brush, lean(bar((8, 10.75), (8, 19)))), .25)), handle))
    # The back stands on the seat, and the legs stand further in. All in one line, posts and legs were a chair.
    back = bend([(2.75, 9.25), (2.75, 3), (13.25, 3), (13.25, 9.25)], [0, 1.25, 1.25, 0]), ('S', 0, 0, [(2.75, 6.125), (13.25, 6.125)])
    planks = [('S', 0, 0, line_) for line_ in ([(1.75, 9.25), (14.25, 9.25)], [(4.25, 9.25), (4.25, 13.5)], [(11.75, 9.25), (11.75, 13.5)])]
    add('bench', 'square', *back, *planks, solid=(*plates(0, box(2, 2.25, 14, 7.5, [2, 2, .5, .5])), *planks))
    # Two bodies with a wall each lay beside each other here and parted with the pen. The tank is a line that ends on the axis of the rim.
    pan = poly([(2, 7), (15, 7), (13.25, 11.5), (10, 12.25), (10, 15), (4.5, 15), (4.5, 12), (2, 9.5)], [1, 1.25, 3, 1, 1, 1, 1.5, 1])
    tank = bend([(2.75, 7.75), (2.75, 1.75), (6.75, 1.75), (6.75, 7.75)], [0, 1.25, 1.25, 0])
    add('toilet', 'square', wall(0, pan), tank, solid=plates(0, pan, box(2, 1, 7.5, 6, [1.5, 1.5, .25, .25])))
    # The flag is up: there is post in it. The solid shows into the box through its open front: a slit along the door is a hair on a loaf.
    hood, door, post = box(1, 4, 15, 11.5, [3.75, 3.5, .75, .75]), box(1, 4, 8.75, 11.5, [3.75, 3.75, .25, .75]), pen((8, 10.75), (8, 14.25))
    # (it goes down on the line of the lid as a large icon has it: with the light pen that lies further out)
    flag = pen((11.25, 5), (11.25, 1.75), (13.5, 1.75), part=1)
    add('mailbox', 'square', *shell(0, hood), *shell(0, door), post, flag, pivots=[(8, 13.5), (11.25, 4.5)],
        solid=(*plates(0, cut(hood, box(2.5, 5.5, 7.25, 10, [2.25, 2.25, .25, .25]))), post, flag))


def wear(add):
    # One flowing line from the heel over the tongue to the toe: a collar cut out by a small circle left two horns.
    shoe = poly([(1, 2.75), (4.5, 3.75), (7.25, 2.25), (9.75, 6.25), (15, 7), (15, 13.75), (1, 13.75)], [1, 2.5, 1, 4, 2, 1.5, 1.5])
    add('sneaker', 'square', *shell(0, shoe), pen((2, 10), (14, 10)), solid=plates(0, *apart(ease(cut(shoe, bar((0, 10), (16, 10)))))))
    hiker = poly([(2, 1), (9.5, 1), (9.5, 6.25), (15, 8), (15, 15), (2, 15)], [1, 1, 1.5, 2.5, 1, 1])
    add('boot', 'square', *shell(0, hiker), pen((3, 10.75), (14, 10.75)), solid=plates(0, *apart(ease(cut(hiker, bar((0, 11.25), (16, 11.25)))))))
    # The heel is the wall of the back run on.
    upper, arch = [(1, 14.75), (1, 11.25), (5.75, 9.5), (9.75, 2.5), (15, 1.25)], [(11.5, 9), (7.25, 14.75)]
    pump, heel = poly([*upper, (15, 8), *arch], [1.25, 2.5, 4, 1, 1, .75, 3, 3]), pen((14.25, 6.5), (14.25, 14))
    add('high-heel', 'square', *shell(0, pump), heel,
        solid=plates(0, poly([*upper, (15, 14.75), (13.5, 14.75), (13.5, 8.5), *arch], [1.25, 2.5, 4, 1, 1, .75, .75, .25, 3, 3])))
    skate = poly([(2, 1), (7.75, 1), (7.75, 5), (14, 6.75), (14, 10.5), (2, 10.5)], [1, 1, 1.5, 2.25, .75, .75])
    blade = pen((4, 10), (4, 14)), pen((11, 10), (11, 14)), curve(0, line((1.75, 14.25), (13, 14.25)), circle_arc(13, 13, 1.25, 90, 20))
    add('ice-skate', 'square', *shell(0, skate), *blade, solid=(*plates(0, skate), *blade))
    veil, bands, folds = box(4, 3.75, 12, 12.75, [1.5, 1.5, 3.75, 3.75]), [box(.75, 4.5, 7, 10.25, 2), box(9, 4.5, 15.25, 10.25, 2)], [bar((6.5, 8), (9.5, 8))]
    loops = rails(0, [r for e in bands for r in moored(e, veil)])
    add('masked', 'strip', *shell(0, veil), *loops, *plates(1, *folds), pivots=[(8, 8)], solid=(*plates(0, cut(veil, *folds)), *loops, *plates(1)))
    # The visor is the foot of the crown run on, one line and long. With a button on top the thing is the lid of a dish, with a seam a slice of melon.
    peak = circle_arc(9.75, 19.5, 8, -52, -90)
    crown = curve(0, peak, line((9.75, 11.5), (3, 11.5)), circle_arc(3, 10.25, 1.25, 90, 180), line((1.75, 10.25), (1.75, 8)), circle_arc(5.75, 8, 4, 180, 360), line((9.75, 8), (9.75, 11.5)))
    add('cap', 'strip', crown, pivots=[(8, 11)], solid=(*plates(0, box(1, 3.25, 10.5, 12.25, [4.75, 4.75, .25, 2])), curve(0, peak)))
    felt, dip = ('U', 1, 0, fillet_chain([(4, 11), (5, 3.25), (8, 4.75), (11, 3.25), (12, 11)], [0, 1.25, 1.5, 1.25, 0])), ('U', 0, 0, circle_arc(8, 6, 6.75, 25, 155))
    dent = common(poly([(2.75, 14), (4.5, 2.25), (8, 4), (11.5, 2.25), (13.25, 14)], [.25, 1.75, 1.5, 1.75, .25]), disc(8, 6, 6.75))
    add('cowboy-hat', 'square', dip, felt, pen((4.5, 8.75), (11.5, 8.75), part=1), pivots=[(8, 12.5), (8, 11.5)], solid=(dip, *plates(1, *apart(ease(cut(dent, bar((0, 8.75), (16, 8.75))), .25)))), soft=True)
    # The brim is one shallow arc. Bent up at its ends it was a sledge.
    silk, brim = bend([(4.75, 13), (4, 2.25), (12, 2.25), (11.25, 13)], [0, 1, 1, 0]), curve(0, circle_arc(8, -6.75, 20, 71.75, 108.25))
    add('top-hat', 'square', silk, brim, curve(0, line((4.5, 9.25), (11.5, 9.25))), solid=(brim, *plates(0, ease(cut(poly([(3.25, 1.5), (12.75, 1.5), (12.25, 11.25), (3.75, 11.25)], [1.5, 1.5, .25, .25]), bar((0, 8.75), (16, 8.75))), .25))))
    # The strap is a mass, as that of `smartwatch`: a closed one holds a white too small for 12 px.
    dial, straps = disc(8, 8, 5.5), box(5, 1, 11, 15, 1.25)
    hands = ('G', 1, 0, [(8, 8), (9.75, 8)]), ('G', 2, 0, [(8, 8), (8, 5.75)])
    add('watch', 'upright', *shell(0, dial), *plates(0, *apart(ease(cut(straps, disc(8, 8, 4.5))))), *hands, pivots=[(8, 8)], solid=(*plates(0, ease(join(dial, straps))), *hands))
    lens, bridge = box(1, 5, 7, 11.5, [1.25, 1.25, 3, 3]), bend([(6.25, 7), (9.75, 7)], [])
    add('glasses', 'strip', wall(0, lens), wall(0, mirror(lens)), bridge, solid=(*plates(0, lens, mirror(lens)), bridge))
    # The lines of a wing run on under the knot. Closed there, each wing had a corner of its own beside the knot's.
    wing, knot = poly([(1, 3), (5, 4.75), (5, 11.25), (1, 13)], [1.25, .5, .5, 1.25]), box(6, 5, 10, 11, 1)
    sides = [bend([(8, 7), (x, 4.25), (x, 11.75), (8, 9)], [0, 1, 1, 0]) for x in (1.75, 14.25)]
    add('bow-tie', 'strip', *sides, *plates(1, knot), solid=(*plates(0, wing, mirror(wing)), *plates(1, knot)))
    # Both by their middle line, or the ring parts from the chain it hangs on as soon as the pen changes.
    chain_, gem = ('U', 0, 0, circle_arc(8, 2, 6.25, 0, 180)), disc(8, 10.75, 3.25)
    add('necklace', 'upright', chain_, wall(1, gem), pivots=[(8, 2), (8, 8.25)], solid=(chain_, *plates(1, gem)))
    vest = poly([(3.5, 1), (5.75, 1), (5.75, 4.75), (10.25, 4.75), (10.25, 1), (12.5, 1), (12.5, 5), (14, 7), (14, 15), (2, 15), (2, 7), (3.5, 5)], [.5, .5, 2, 2, .5, .5, 1, 1, .75, .75, 1, 1])
    seven = bend([(6.25, 8), (9.5, 8), (7.75, 12)], [0, .75, 0], 1)
    add('jersey', 'upright', *shell(0, vest), seven, solid=(*plates(0, cut(vest, ribbon(seven[3]))), *plates(1)))
    # One outline of circles, and the cuff as wide as the wrist: only a line parts them. The thumb stands up along the hand: lying out to the side it is a beak.
    palm, cuff = round_((10, 5, 4), (12.75, 13.75, 1.25), (7.25, 13.75, 1.25), (5.25, 10.25, -.75), (3.75, 6, 2), (*valley((3.75, 6), 2, (10, 5), 4, .5, -1), -.5)), curve(0, line((6.75, 10.75), (13.25, 10.75)))
    add('mitten', 'upright', wall(0, palm), cuff, solid=plates(0, *apart(ease(cut(palm, bar((0, 10.5), (16, 10.5)))))))
    # The thumb lies over the fist, and the line round it says so: without it, and on a narrow cuff, this is a cook's hat. In the solid the
    # fist is closed by a round of its own over the cuff.
    glove = ease(join(box(3.5, 1, 14.5, 11, [5, 5, 3.5, 3.5]), box(1.5, 5, 7, 11.25, 2.75), box(4.5, 8, 13.5, 15, 1)), .75)
    fist, cuff = ease(common(glove, box(-1, 0, 17, 11, 0)), 1), box(4.5, 12, 13.5, 15, [.25, .25, 1, 1])
    thumb = lambda *way: bend([*way, (7.25, 8)], [0, 2.5, 0])
    add('boxing-glove', 'upright', *shell(0, glove), thumb((4.6, 5), (7.25, 5.5)), pen((5.5, 10.75), (12.5, 10.75)),
        solid=plates(0, *apart(ease(cut(fist, ribbon(thumb((1, 4.75), (7.25, 5.25))[3])), .25)), cuff))


def rides(add):
    # The walls end in the wheels, which are discs. Rings under a body as wide as they are had its walls running down their sides. The
    # step behind the cab is the weight at its back. The mast stands well clear, and its fork is long enough to go under a load.
    axles = (2.75, 12.75), (8, 12.75)
    tyres = [disc(*p, 1.75) for p in axles]
    cab = bend([(3.75, 7), (3.75, 1.75), (6.25, 1.75), (8.25, 7), (8.25, 12.75)], [0, 1, 1, .75, 0])
    hull = bend([(2.25, 12.75), (2.25, 7), (8.25, 7)], [0, 1.25, 0]), ('S', 0, 0, [*axles])
    # The fork runs up its mast.
    fork = bend([(11.75, 1.75), (11.75, 7), (11.75, 12)], [0, 0, 0]), bend([(11.75, 9.5), (11.75, 12.75), (14.25, 12.75)], [0, .5, 0], 1)
    add('forklift', 'square', *plates(0, *tyres), cab, *hull, *fork, pivots=[(8, 8), (11.75, 12)],
        solid=(*plates(0, box(1.5, 6.25, 9, 9.75, [2, .75, .5, .5]), *tyres),
               bend([(3.75, 7.5), (3.75, 1.75), (6.25, 1.75), (8, 6.75)], [0, 1, 1, 0]), *fork))
    # Bonnet and cab end on the middle of the great tyre's line, and the axle runs from it under the bonnet.
    rear, front, pipe = disc(10.5, 10.5, 4.5), disc(3.25, 13, 2), pen((4.75, 3), (4.75, 6.25))
    farm = bend([(7.33, 12.5), (3.25, 12.5), (3.25, 6.25), (7.75, 6.25)], [0, .25, 1.25, 0]), bend([(7.75, 7.95), (7.75, 2.25), (12.25, 2.25), (12.25, 7.183)], [0, 1, 1.25, 0])
    body = poly([(2.5, 10.25), (2.5, 5.5), (7, 5.5), (7, 1.5), (13, 1.5), (13, 10.25)], [.25, 1.75, .25, 1.5, 1.75, .25])
    great = 10.5, 10.5, 4.5
    add('tractor', 'square', *farm, pipe, *plates(0, ring(10.5, 10.5, 4.5)), bead(3.25, 13, 2), bead(10.5, 10.5, 1), *spokes(great), hidden=(1,), pivots=[(8, 8), great[:2]],
        solid=(*plates(0, *apart(ease(cut(body, grow(rear, .75), grow(front, .75)), .25))), pipe, *plates(0, rear, front), ('Q', 0, 0, rail(disc(10.5, 10.5, 1.25)[0], True)),
               *spokes(great, full=True)))
    # Seat, tank and the arm that holds the rear wheel meet in one point, and arm and fork both aim at an axle. An engine under it was a tooth.
    fork, seat = bend([(6.75, 3), (9, 3), (11.45, 9.25)], [0, .75, 0]), bend([(2, 5.75), (5.75, 5.75), (6.75, 7), (10.5, 7)], [0, .75, .25, 0])
    arm = 'S', 0, 0, [(6.75, 7), polar(3.75, 11.25, 2.25, -54.8)]
    axles = [(x, 11.25, 2.75) for x in (3.75, 12.25)]
    add('motorbike', 'tray', fork, seat, arm, *[ring_(*a) for a in axles], *spokes(*axles), hidden=(1, 2), pivots=[(8, 8), *[a[:2] for a in axles]],
        solid=(fork, seat, arm, *plates(0, *[disc(*a) for a in axles]), *spokes(*axles, full=True)))
    # The roof of the cabin runs on as the boom to the small rotor, and the belly comes up to it: a round cabin with a stick was a pot with
    # its lid. The pane is cut out of the solid alone: as a line it filled the cabin.
    pod = fillet_chain([(1.75, 5.25), (14.25, 5.25), (9, 11.25), (1.75, 11.25)], [3, .25, 2, 3], True)
    rest = pen((14.25, 3), (14.25, 7)), pen((2.5, 14.25), (8.5, 14.25)), pen((6.5, 1.75), (6.5, 5)), pen((1.75, 1.75), (11.25, 1.75), part=1)
    add('helicopter', 'square', ('U', 0, 0, pod), *rest, pivots=[(8, 8), (6.5, 1.75)],
        solid=(*plates(0, cut(grow(solid(pod), .75), box(2.5, 6, 5.75, 8.25, [1.75, .25, .25, .25]))), *rest))
    arms = [ring_(x, y, 2.5, i) for i, (x, y) in enumerate(((3.5, 3.5), (3.5, 12.5), (12.5, 3.5), (12.5, 12.5)), 1)]
    # One line there and back through the body, which covers its turns.
    hub, ends = (8, 8), [(5, 5), (11, 5), (11, 11), (5, 11)]
    booms = pen(ends[0], *[p for end in ends[1:] for p in (hub, end)])
    add('drone', 'square', booms, *steady(0, box(6, 4.75, 10, 11.25, 2)), *arms, pivots=[(8, 8), (3.5, 3.5), (3.5, 12.5), (12.5, 3.5), (12.5, 12.5)])
    # Every tip is a full circle. The tail is one piece with a straight end, so the body does not look out between two halves of it.
    wing = round_((8.25, 5.5, .5), (14.25, 10, 1), (8.25, 8.25, .5))
    jet = ease(join(round_((8, .75, 1.25), (8, 13, 1)), wing, mirror(wing), round_((5.25, 14.5, .75), (8, 12.75, .5), (10.75, 14.5, .75))), .75)
    add('plane', 'diagonal', *plates(0, lean(jet)), solid=plates(0, lean(jet)))
    # Two circles of 10 close to a round nose. The fins are swept back and end round at every pen.
    side = (9**2-6.5**2)**.5-.5
    hull = round_((8, -.5, 1), (1.5, side, 10), (10.25, 10.25, 1.25), (5.75, 10.25, 1.25), (14.5, side, 10))
    # (its foot is under the line of the hull, the thinnest too: no more of it is seen as it goes behind)
    fin = poly([(5, 5.95), (5, 10.05), (1.75, 13), (1.75, 9)], [.25, .25, 1, 2])
    port, flame = disc(8, 5, 1), plates(3, lean(round_((8, 13.75, 1), (8, 15.75, .5))))
    # Fins, window and fire are parts of their own: it rolls about its length as it climbs. In the solid a fin has the round that leads
    # over to the hull.
    fins = lambda left, right, made=plates: (*made(1, lean(right)), *made(2, lean(left)))
    core, *sides = parted(ease(join(hull, fin, mirror(fin)), .5), hull)
    body, eye = cut(core, port)
    axle = [(8, 8), (8, 8), (8, 8), polar(8, 8, 4.75, 135), polar(8, 8, 3, -45)]
    add('rocket', 'diagonal', *shell(0, lean(hull)), *fins(fin, mirror(fin)), *plates(4, lean(port)), *flame, pivots=axle,
        solid=(*steady(0, lean([body])), *plates(4, lean([eye])), *fins(*sides, steady), *flame))
    # A second rocket: a full hull with no porthole, fins that are open loops, and one round puff of fire. Drawn on the page's own diagonal,
    # each circle and the same one `over` it. The hull is two circles of 11 from the nose to a foot that the bay round the fire cuts off. A
    # fin leads off level, comes down steeply and goes back round the fire, so both fins and the foot of the hull are one line.
    over, nose, fire, knee, toe = (lambda x, y, r=0: (16-y, 16-x, r)), (13, 3, 1.25), (3, 13), (4.25, 6, 1), (2.75, 8, .75)
    x, y = circle_circle_intersect(nose[:2], 11-1.25, (5, 11), 11-.5, -1)[0]
    hull = round_(nose, over(x, y, 11), (5, 11, .5), (x, y, 11))
    side = max(trim(rail(hull[0], True), disc(*fire, 4)), key=len)
    # In the solid the fins start deeper, or their bold ends fall short of the body.
    # The line falls into the foot, that is of the hull, and a fin on either side, that goes round the hull with the other as it rolls.
    def fins(root):
        line_ = belt(over(root, 5), over(*knee), over(*toe), (*fire, -4), toe, knee, (root, 5, 0), closed=False)
        bay = [i for i, p in enumerate(line_) if i % 3 == 0 and abs(dist(p, fire)-4) < 1e-6]
        a, b, c, d = (bearing(fire, p) for p in (line_[bay[0]], *sorted((side[0], side[-1]), key=lambda p: -p[1]), line_[bay[-1]]))
        foot = lambda a, b: circle_arc(*fire, 4, a, b)
        return curve(0, foot(b, c)), curve(1, line_[:bay[0]+1], foot(a, b)), curve(2, foot(c, d), line_[bay[-1]:])
    puff = plates(3, box(1, 11, 5, 15, [2, 2, 2, .75]))
    add('rocket-launch', 'square', *rails(0, [side]), *fins(x-sqrt(11**2-(5-y)**2)), *puff, pivots=[(8, 8), (8, 8), (8, 8), (4.5, 11.5)],
        solid=(*plates(0, ease(cut(grow(hull, .75), disc(*fire, 3.75)))), *fins(8.5), *puff))
    keel, house, mast = poly([(1, 8), (15, 8), (12.75, 14.5), (3.25, 14.5)], [.75, .75, 2, 2]), box(4, 3.75, 12, 10, 1.25), pen((8, 1.75), (8, 4.5))
    add('ship', 'square', *shell(0, keel), *rails(0, moored(house, keel)), mast, pivots=[(8, 11.5)], solid=(*plates(0, keel, *behind(house, keel)), mast))
    canopy, load = dome(8, 7.75, 6.75, .75), box(6, 12, 10, 15, .75)
    cords = [('G', 0, 0, [p, (8, 12.75)]) for p in ((3.5, 7), (12.5, 7))]
    add('parachute', 'upright', *shell(0, canopy), *cords, *steady(0, load), pivots=[(8, 1)], solid=(*plates(0, canopy, load), *cords))


def town(add):
    # The legs run through the middle of the lower two cabins. With a cabin at the foot between them they closed on it.
    hub, foot = (8, 7), 7.25*tan(radians(30))
    cabins, frame = [bead(*polar(*hub, 5.25, a), 1.5, 1) for a in range(0, 360, 60)], bend([(8-foot, 14.25), hub, (8+foot, 14.25)], [0, .25, 0])
    add('ferris-wheel', 'upright', frame, ('U', 1, 0, circle_arc(*hub, 5.25, 0, 360)), *cabins, pivots=[(8, 14), hub])
    add('road', 'square', pen((4.75, 1.75), (1.75, 14.25)), pen((11.25, 1.75), (14.25, 14.25)), *[pen((8, a), (8, b), part=1) for a, b in ((1.75, 3.25), (7.25, 8.75), (12.75, 14.25))])
    # The waist is above the middle and the foot is wide, which is what the tower is known by.
    silo = ease(cut(box(0, 5.75, 16, 15, 0), disc(-5, 8.25, 9.5), disc(21, 8.25, 9.5)), .5)
    steam = [('U', i, 0, circle_arc(x, 2.5, 2, 45, -45)) for i, x in ((1, 4.25), (2, 8.25))]
    add('cooling-tower', 'upright', *shell(0, silo), *steam, pivots=[(8, 15), (5.9, 6.5), (9.9, 6.5)], solid=(*plates(0, silo), *steam))
    basin = box(1.25, 9.25, 14.75, 14.75, [.5, .5, 3.75, 3.75])
    jets = [curve(1, line((8, 9.75), (8, 4.25)), circle_arc(8+s*2.75, 4.25, 2.75, a, b), line((8+s*5.5, 4.25), (8+s*5.5, 5.75))) for s, a, b in ((-1, 0, -180), (1, 180, 360))]  # up, over to its side, and down
    add('fountain', 'square', *shell(0, basin), *jets, pivots=[(8, 13.5), (8, 10)], solid=(*plates(0, basin), *jets), soft=True)
    # No stays: the wedges between them and the jib close up at 12 px.
    mast, jib = [pen((6, 1.75), (6, 14.25)), pen((3.25, 14.25), (8.75, 14.25))], curve(0, line((1.75, 4), (14.25, 4)))
    # The weight at its short end is a line shut on itself, so that it is as wide as the end of the jib at every pen.
    weight = ('U', 0, 0, fillet_chain([(1.75, 4), (2.75, 4), (2.75, 6), (1.75, 6)], .25, True)), pen((2.25, 4.5), (2.25, 5.5))
    add('crane', 'square', *mast, jib, *weight, curve(1, line((12.25, 4), (12.25, 8.75)), circle_arc(10.75, 8.75, 1.5, 0, 180)), pivots=[(6, 14), (12.25, 4)])
    add('utility-pole', 'square', pen((8, 1.75), (8, 14.25)), pen((1.75, 5.5), (14.25, 5.5)), pen((3.25, 5.5), (3.25, 2.75)), pen((12.75, 5.5), (12.75, 2.75)), pen((4, 9.25), (12, 9.25)))
    boards = [poly([(2.5, 1), (12.25, 1), (14.5, 3.5), (12.25, 6), (2.5, 6)], 1.), poly([(13.5, 7.25), (3.75, 7.25), (1.5, 9.75), (3.75, 12.25), (13.5, 12.25)], 1.)]
    pole = bend([(8, 5.5), (8, 7.75)], [0, 0]), bend([(8, 11.75), (8, 14.25)], [0, 0])
    add('signpost', 'square', *pole, *shell(1, boards[0]), *shell(2, boards[1]), pivots=[(8, 14)], solid=(*pole, *plates(1, boards[0]), *plates(2, boards[1])))
    # Its collar parts the bonnet from the barrel. Every line keeps its place at every pen, so the walls end in the middle of the foot.
    barrel = curve(0, line((5, 14.25), (5, 6.75)), circle_arc(8, 6.75, 3, 180, 360), line((11, 6.75), (11, 14.25)))
    caps = [('S', 0, 0, ends) for ends in ([(2.25, 14.25), (13.75, 14.25)], [(8, 1.75), (8, 3.75)], [(2, 9.5), (2, 11.5)], [(14, 9.5), (14, 11.5)], [(2, 10.5), (5, 10.5)], [(14, 10.5), (11, 10.5)])]
    add('fire-hydrant', 'upright', barrel, *caps, ('S', 0, 0, [(5, 7.25), (11, 7.25)]),
        solid=(*plates(0, *apart(ease(cut(box(4.25, 3, 11.75, 14.25, [3.75, 3.75, .25, .25]), box(0, 6.75, 16, 7.75, 0))))), *caps))


def nature(add):
    # A bee from the side: two bands, an eye, and one wing laid back. Two that stand up are the ears of a rabbit.
    fuzz, eye, wing = box(1, 7, 15, 15, 4), disc(11.5, 11, .75), round_((6.5, 4.25, 3), (9.75, 7.75, 1.25))
    bands = [pen((x, 7.5), (x, 14.5)) for x in (5.25, 8.75)]
    add('bee', 'square', *shell(0, fuzz), *bands, *plates(0, eye), *rails(1, moored(wing, fuzz)), pivots=[(8, 8), (9.5, 7.5)],
        solid=(*plates(0, *apart(ease(cut(fuzz, eye, *[bar((x, 0), (x, 17)) for x in (5.25, 8.75)])))),
               *plates(1, *apart(ease(cut(wing, grow(fuzz)), .5)))))
    # Each leaf starts on the line of the twig and stands well out of it: laid along the twig it drowned.
    # Three to a side, the last one over the end of the twig: smaller ones were notches in it.
    twig, leaves = circle_arc(8.5, 7.25, 5, 113, 204), []
    for a, out, to in ((117, 2.5, 197), (162, 2.5, 236), (208, 2, 290)):
        at = polar(*polar(8.5, 7.25, 5, a), out, to)
        leaves.append(ease(turn(almond(*at, 2.5, 3), to, at), .5))
    add('laurel', 'square', ('U', 0, 0, twig), ('U', 0, 0, [(16-x, y) for x, y in twig]), *steady(0, *leaves, *map(mirror, leaves)))
    # The ring goes round the ball and the ball gives way to it: drawn across a whole circle it struck it out.
    globe, belt_, gap = disc(8, 8, 6), spin(circle_arc(8, -1.75, 10.5, 128, 52), -25), spin(circle_arc(8, -1.75, 10.5, 140, 40), -25)
    add('planet', 'square', *rails(0, trim(rail(grow(globe, -PEN/2)[0], True), ribbon(gap, 2*PEN+2*AIR))), ('U', 1, 0, belt_), pivots=[(8, 8)],
        solid=(*plates(0, *apart(ease(cut(globe, ribbon(gap, PEN+2*AIR))))), ('U', 1, 0, belt_)))
    moon, sun = disc(6, 10, 5), disc(8.5, 7.5, 4.25)
    # As thick at the far end as at the near one, whose round is the face. The filled face is a ring cut out of the one mass.
    trunk, stub = round_((5.5, 10.5, 4.5), (10.5, 5.5, 4.5)), pen((6.2, 4.7), (3.75, 2.25))
    add('log', 'diagonal', *shell(0, trunk), ring_(5.5, 10.5, 4.5), *plates(0, disc(5.5, 10.5, 1)), stub, solid=(*plates(0, cut(trunk, cut(disc(5.5, 10.5, 3.25), disc(5.5, 10.5, 1.75)))), stub))
    # Two arches: with a third the white between them was half the line.
    add('rainbow', 'strip', *[curve(i, line((8-r, 12.25), (8-r, 10.5)), circle_arc(8, 10.5, r, 180, 360), line((8+r, 10.5), (8+r, 12.25))) for i, r in enumerate((6.25, 3))])
    # The ground is a `U` like the trunk: an `L` moves as the pen changes, and the trunk's ends looked out over it or under it.
    prick, sand = bend([(6.25, 14), (6.25, 1.75), (9.75, 1.75), (9.75, 14)], [0, 1.75, 1.75, 0]), curve(0, line((3.5, 14.25), (12.5, 14.25)))
    limbs = bend([(6.25, 9), (2, 9), (2, 5.5)], [0, 1.75, 0]), bend([(9.75, 7.25), (14, 7.25), (14, 3.5)], [0, 1.75, 0])
    add('cactus', 'square', prick, *limbs, sand, solid=(*plates(0, box(5.5, 1, 10.5, 14.5, [2.25, 2.25, .25, .25])), *limbs, sand))
    # The ears hang from the crown over the cheeks and are masses, as those of `rabbit`: thin ones beside the head were a child's hair. In
    # the solid they are parted from the cheeks alone, so skull and ears stay one head.
    skull, ear = box(3, 2, 13, 14, [4, 4, 5, 5]), poly([(.75, 9), (2.25, 2.25), (5, 2.25), (3.75, 9)], [1.25, 1.5, .75, 1.25])
    nose, eyes = round_((7.5, 10, 1), (8.5, 10, 1)), [disc(6.25, 7.25, .75), disc(9.75, 7.25, .75)]
    slit = grow(common(ear, box(-2, 5, 18, 18, 0)))
    head = ease(join(ease(cut(skull, slit, mirror(slit)), .25), ear, mirror(ear)), .25)
    add('dog', 'square', *shell(0, skull), *steady(0, ear, mirror(ear)), *plates(0, nose), *plates(1, *eyes), pivots=[(8, 8), (8, 7.25)],
        solid=(*plates(0, cut(head, nose, *eyes)), *plates(1)))
    case, head = dome(6.75, 11.25, 5.75, .75), disc(12.75, 7.5, 2.25)
    feet = pen((3.75, 11), (3.75, 13)), pen((9.75, 11), (9.75, 13))
    add('turtle', 'strip', *shell(0, case), *rails(0, moored(head, case)), *feet, solid=(*plates(0, case, *behind(disc(13.25, 7.25, 2), case)), *feet))
    # Eyes as large as the head has room for, under a brow that dips, and a beak: small ones are a cat's, and two rings were a mask.
    brow = poly([(.75, 1), (8, 4), (15.25, 1), (15.25, 14.5), (.75, 14.5)], [1, 1.5, 1, 5.75, 5.75])
    beak = poly([(6.75, 10), (9.25, 10), (8, 12.75)], .5)
    add('owl', 'upright', *shell(0, brow), *steady(0, beak), *plates(1, *[disc(x, 8, 2) for x in (11, 5)]), pivots=[(8, 15)],
        solid=(*plates(0, cut(brow, *[cut(disc(x, 8, 2.25), disc(x, 8, 1.25)) for x in (10.75, 5.25)], poly([(6.5, 10.75), (9.5, 10.75), (8, 13)], .5))), *plates(1)))
    # The head is a cap that ends under the wall of the wings. A head that stood free was a second body.
    wing, head = disc(8, 9.5, 5.5), disc(8, 4.5, 2.75)
    dots = [disc(8+s*2.35, 10.25, .75) for s in (1, -1)]
    feelers = [pen((8+s*1.25, 3), (8+s*2.75, 1.75)) for s in (1, -1)]
    add('ladybug', 'upright', *shell(0, wing), *steady(0, ease(cut(head, grow(wing, -.75)), .25)), *feelers, pen((8, 5), (8, 14)), *plates(0, *dots),
        solid=(*plates(0, *apart(ease(cut(join(wing, head), bar((8, 6.25), (8, 18)), *dots)))), *feelers))
    # Each claw turns with its arm about the shoulder, in the wall of the shell.
    claws = [part for i, (s, a) in enumerate(((1, -15), (-1, -75))) for part in (('U', i, 0, circle_arc(8-s*4.5, 3.5, 1.75, a, a+270)), pen((8-s*4.25, 5.25), (8-s*3.5, 7.5), part=i))]
    limbs = [pen((8-s*a, b), (8-s*c, d), part=2) for s in (1, -1) for a, b, c, d in ((4.75, 10.5, 6.25, 11.25), (3.5, 13, 4.5, 14.25))]
    back, eyes = box(2, 6.75, 14, 13.75, [2.5, 2.5, 4.25, 4.25]), [disc(6.25, 10.25, .75), disc(9.75, 10.25, .75)]
    add('crab', 'square', *shell(2, back), *claws, *limbs, *plates(2, *eyes), pivots=[(4.5, 7.5), (11.5, 7.5), (8, 8)], solid=(*plates(2, cut(back, *eyes)), *claws, *limbs))
    # The first pair of legs reaches up and in, the last one down and in: that grip is what says spider.
    body, head = disc(8, 9.5, 3.5), disc(8, 5.25, 2)
    legs = [('U', 0, 0, fillet_chain([(8-s*x, y) for x, y in q], [0, 1.5, 0])) for s in (1, -1) for q in ([(2.75, 8), (5.75, 6), (5, 1.75)], [(2.75, 11), (5.75, 12.5), (5, 14.25)])]
    side = pen((1.75, 9.5), (5, 9.5)), pen((11, 9.5), (14.25, 9.5))
    add('spider', 'square', *shell(0, body), *steady(0, ease(cut(head, grow(body, -.75)), .25)), *legs, *side, solid=(*plates(0, ease(join(body, head), .5)), *legs, *side))
    low, sun = cloud((3.75, 11.75, 2.75), (7.5, 10, 3.75), (11, 11.75, 2.75)), disc(10.25, 6, 3)
    # Seven rays stand round the sun, three of them behind the cloud: they are seen as the sun goes round.
    glow = [pen(polar(10.25, 6, 4.5, a), polar(10.25, 6, 4.9, a), part=i) for i, a in enumerate((-137+360/7*k for k in range(7)), 1)]
    add('cloud-sun', 'square', *shell(0, low), *rails(0, moored(sun, low)), *glow, pivots=[(8, 11), *[(10.25, 6)]*7], hidden=(5, 6, 7), solid=(*plates(0, low), *plates(0, *behind(sun, low)), *glow))
    # The moon is whole and stands clear of the cloud, as in `cloud-moon-rain`.
    low, moon = cloud((3.75, 11.75, 2.75), (7.25, 10.25, 3.75), (11, 11.75, 2.75)), sickle(12.25, 3.75, 3, 2.75, 2.5)
    add('cloud-moon', 'square', *plates(0, moon), *shell(1, low), pivots=[(12.25, 3.75), (7, 11)], solid=(*plates(0, moon), *plates(1, low)))


def things(add):
    # Each bud is one mass, its stem as long as its head: a ring on a long thin stem was a q, and the two a pair of scissors.
    bud = ease(join(disc(4, 5.5, 2.75), box(4.5, 5.5, 6.75, 13.25, [0, 0, 1, 1])), .5)
    add('earbuds', 'square', *plates(0, bud), *plates(1, mirror(bud)), pivots=[(5, 8), (11, 8)])
    one, two = disc(6, 10, 5), disc(10, 6, 5)
    slot = pen((6, 8.5), (6, 11.5))
    add('coins', 'square', *shell(0, one), slot, *rails(1, moored(two, one)), pivots=[(6, 10), (10.5, 5.5)], solid=(*plates(0, *engraved(one, slot)), *plates(1, *behind(two, one))))
    pig = ease(join(box(1.25, 4.75, 12.75, 12.75, 4), box(10, 7.5, 15, 11.5, [0, 1, 1, 0])), 1.5)
    # The ear runs into back and forehead on a round, and its root lies inside the wall at every pen.
    whole = ease(join(pig, poly([(7.75, 5.75), (10.75, 2.25), (11.25, 7)], [0, .75, 0])), 1)
    head = poly([(7, -1), (7, 8.75), (8.75, 8.75), polar(8.75, 8.75, 9, -20), (17, -1)], 0)
    ear = ease(cut(common(whole, head), grow(pig, -.75)), .25)
    feet, coin = [pen((x, 12), (x, 14.25)) for x in (4.75, 9.75)], bead(5.75, 2.25, 1.5, 1)
    add('piggy-bank', 'square', *shell(0, pig), *steady(0, ear), *feet, bead(8.75, 8.5), coin, pivots=[(8, 14), (5.75, .5)],
        solid=(*plates(0, cut(whole, disc(8.75, 8.5, .75))), *feet, coin))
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
    add('lifebuoy', 'disc', ring_(8, 8, 7), ring_(8, 8, 3.5), *[pen(polar(8, 8, 2.75, a), polar(8, 8, 6.25, a)) for a in (45, 135, 225, 315)],
        solid=plates(0, *apart(ease(cut(disc(8, 8, 7), disc(8, 8, 2.75), *[turn(bar((-1, 8), (17, 8), AIR), a) for a in (45, 135)]), .25))))
    add('pi', 'square', pen((1.75, 3.75), (14.25, 3.75)), pen((5, 3.75), (5, 13)), bend([(10.75, 3.75), (10.75, 13), (13.25, 13)], [0, 1.75, 0]))
    add('dart', 'square', ('U', 0, 0, circle_arc(7, 9, 5.25, 0, 270)), bead(7, 9, 1.25), pen((7, 9), (13.75, 2.25), part=1), bend([(10.75, 2), (10.75, 5.25), (14, 5.25)], [0, .5, 0], 1), pivots=[(7, 14.25), (7, 9)])
    bat = turn(ease(join(disc(8, 5, 5.25), box(6, 9, 10, 16, [0, 0, 1.5, 1.5])), .75), -45)
    edge = leaned(0, (3.75, 6.25), (12.25, 6.25), angle=-45)
    add('table-tennis', 'square', *shell(0, bat), edge, bead(2.75, 13, 1.5, 1), pivots=[(8, 8)], solid=(*plates(0, *apart(ease(cut(bat, turn(bar((0, 6.5), (16, 6.5)), -45)), .25))), bead(2.75, 13, 1.5, 1)))
    # One mark: the plunger, from wall to wall, that goes with its rod. In the solid it is the air between two halves.
    tube, plunger = lean(box(4.75, 2.5, 11.25, 11.5, 1)), leaned(1, (5.5, 6.5), (10.5, 6.5), kind='G')
    rod = [leaned(0, (8, 11.5), (8, 15.75)), leaned(1, (8, .25), (8, 2.5)), leaned(1, (5.5, .25), (10.5, .25))]
    add('syringe', 'diagonal', *shell(0, tube), plunger, *rod, pivots=[(7.5, 8.5), (10.5, 5.5)], solid=(*plates(0, *engraved(tube, leaned(0, (4, 6.5), (12, 6.5)))), leaned(0, (8, 10.5), (8, 15.75)), leaned(1, (8, .25), (8, 4)), rod[2]))
    add('hockey', 'square', bend([(13, 1.75), (7.25, 13), (1.75, 13)], [0, 1.75, 0]), *plates(1, box(10.5, 11.5, 14.5, 13.75, .75)), pivots=[(8, 8), (12.5, 12.5)])
    block, studs = box(1, 5.75, 15, 14.25, 1.25), [box(x, 2, x+4.75, 8, 1.25) for x in (2.25, 9)]
    caps = [bend([(x, 6.5), (x, 2.75), (x+3.25, 2.75), (x+3.25, 6.5)], [0, .5, .5, 0]) for x in (3, 9.75)]
    add('toy-brick', 'square', wall(0, block), *caps, solid=plates(0, ease(join(block, *studs), .25)))
    # The tape runs from reel to reel. Without it they were the eyes of a face, and the foot, drawn as a line, its mouth.
    tape, reels = box(1, 2.5, 15, 13.5, 2), [disc(x, 7.25, 1.5) for x in (5, 11)]
    hatch = poly([(4.25, 14), (5, 11), (11, 11), (11.75, 14)], [0, .5, .5, 0])
    foot = ease(cut(hatch, box(0, 13.5, 16, 20, 0)), .25)
    add('cassette', 'square', *shell(0, tape), *plates(1, *reels), pen((5, 7.25), (11, 7.25)), *steady(0, foot), pivots=[(8, 8), (8, 8)],
        solid=(*plates(0, *apart(ease(cut(tape, join(*reels, bar((4.5, 7.25), (11.5, 7.25))), grow(hatch)), .25)), foot), *plates(1)))
    # The trigger hangs in front, under the nozzle: behind it, it is the pump of a soap.
    jug = poly([(3.75, 6.5), (6.25, 6.5), (9.25, 10), (9.25, 15), (1, 15), (1, 10)], [.25, .25, 1.75, 2, 2, 1.75])
    head = ease(join(box(2, 1, 9.25, 3.5, [1.25, .75, .75, 1.25]), box(3.75, 2, 6.25, 7, 0)), .25)
    trigger, mist = pen((7.75, 2.75), (9, 6), part=2), [bead(x, y, .75, 1) for x, y in ((11.75, 2.5), (14.25, 1.25), (14.25, 3.75))]
    add('spray-bottle', 'square', *shell(0, jug), *plates(0, head), trigger, *mist, pivots=[(5, 15), (9.25, 2.25), (7.75, 2.75)], solid=(*plates(0, ease(join(jug, head), .25)), trigger, *mist))
    case, wax = box(4.5, 7, 11.5, 15, 1.25), poly([(5.25, 3.75), (10.75, .5), (10.75, 6), (5.25, 6)], [1, 1.75, .25, .25])
    stick = bend([(6, 7.75), (6, 4.25), (10, 1.75), (10, 7.75)], [0, .75, 1, 0], 1)
    add('lipstick', 'upright', wall(0, case), stick, pivots=[(8, 14.5), (8, 7.75)], solid=(*plates(0, case), *plates(1, wax)))
    # Known by its row of contacts. A notch in the edge was a broken wall.
    ram, chip, teeth = box(1, 3.5, 15, 11, 1.75), pen((5, 7.25), (11, 7.25), part=1), [pen((x, 10.5), (x, 12.25)) for x in (3.5, 6.5, 9.5, 12.5)]
    add('memory', 'tray', *shell(0, ram), *teeth, chip, pivots=[(8, 12), (8, 7.25)], solid=(*plates(0, *engraved(ram, chip)), *teeth, *plates(1)))
    # Two posts and no bar above or below, so that a bead has room to stand out of its rod by a whole unit. In the solid the frame is one
    # plate, and rods and beads are holes in it.
    rods, beads = (5.25, 10.75), ((5.25, 5.25), (10.75, 10.75), (9.75, 5.25))
    add('abacus', 'square', *[pen((x, 1.75), (x, 14.25)) for x in (1.75, 14.25)], *[pen((1.75, y), (14.25, y)) for y in rods],
        *[q for i, p in enumerate(beads) for q in plates(i, disc(*p, 1.75))], pivots=[(8, 8)],
        solid=(*plates(0, cut(box(1, 1, 15, 15, 2.5), *[bar((2.75, y), (13.25, y)) for y in rods])), *[('Q', i, 0, circle_arc(*p, 1.75, 0, 360)) for i, p in enumerate(beads)]),
        body=())
    # The beam stands in the gap of the inner ring, and takes it with it. The gap is as wide as the white between the rings. In the
    # solid it ends inside the rim: through it, it left two points there.
    add('radar', 'disc', ring_(8, 8, 7), ('U', 1, 0, circle_arc(8, 8, 3.25, 20, 250)), leaned(1, (8, 8), (14.25, 8), angle=-45), bead(8, 8, 1.25, 1), pivots=[(8, 8)],
        solid=(*plates(0, disc(8, 8, 7)), ('Q', 1, 0, circle_arc(8, 8, 3.5, 20, 250)), ('G', 1, 0, leaned(1, (8, 8), (12.7, 8), angle=-45)[3]), ('Q', 1, 0, circle_arc(8, 8, 1.25, 0, 360))))
    # A pan is a line and not a plate: solid pans under cords run together at 12 px.
    pans = [('U', i, *p[2:]) for i, x in ((2, 3.75), (3, 12.25)) for p in shell(i, round_((x, 8.5, 2), (x, 4, .25)))]
    beam = [pen((3.75, 3.75), (12.25, 3.75), part=1), *pans]
    add('scale', 'square', pen((8, 1.75), (8, 14.25)), pen((4.75, 14.25), (11.25, 14.25)), *beam, pivots=[(8, 14), (8, 3.75), (3.75, 3.75), (12.25, 3.75)])
    cone, peg = round_((3.75, 7, 2.5), (12.25, 7, 2.5), (8, 14.25, .75)), pen((8, 1.75), (8, 5))
    # What is painted round its belly, drawn where it is on the rim, which hides it there.
    # It has the bow of the wall there, and is straight before the eye: upright on the rim it stood out over the round of the shoulder.
    rim = trim(trim(rail(grow(cone, -PEN/2)[0], True), box(-1, -1, 12.75, 17, 0))[0], box(-1, 8.75, 17, 17, 0))
    paint = lambda kind, place, top: [(kind, i, place, [(14, top), (14, 8.5)]) for i in (1, 2, 3)]
    add('spinning-top', 'upright', *shell(0, cone), peg, pen((3.25, 9.25), (12.75, 9.25)), *[('Q', i, 0, run) for i in (1, 2, 3) for run in rim], hidden=(1, 2, 3), pivots=[(8, 8)]*4,
        solid=(*plates(0, *apart(ease(cut(cone, bar((0, 9), (16, 9))), .25))), peg, *paint('G', (0, 0), 5)), soft=True)
    # Pipe and bell are one line: it leaves the pipe on its tangent, goes round the rim and comes back.
    y, up = 6.75, 1.5+sqrt(6.25**2-5.75**2)
    bell = lambda out: [(7.5, y-5.25, out-5.25), (13.25, up, 1+out), (13.25, 2*y-up, 1+out), (7.5, y+5.25, out-5.25)]
    horn = 'U', 0, 0, belt((2, y, 0), *bell(0), (7.25, y, 0), closed=False)
    flare = ease(cut(round_((7.5, y-.75, 0), *bell(.75), (7.5, y+.75, 0)), box(0, 0, 8.75, 16, 0)), .25)
    # Each valve stands on a leg of the loop.
    tubes = pen((1.75, y-1.5), (1.75, y+1.5)), bend([(4.5, y), (4.5, 11.75), (8.25, 11.75), (8.25, y)], [0, 1.75, 1.75, 0])
    valves = [pen((x, 4), (x, y), part=i) for i, x in enumerate((8.25, 4.5))]
    add('trumpet', 'square', horn, *tubes, *valves, pivots=[(8, 8), (4.5, y)], solid=(*plates(0, flare), pen((2, y), (9.5, y)), *tubes, *valves))
    # The lens is a true ring, and the barrel is the two tangents of it, closed at the top. Both are lines about one axis.
    barrel, bridge = round_((4, 10.75, 3.25), (3.5, 4.25, 2), (4.5, 4.25, 2)), pen((6, 5.75), (10, 5.75))
    tube = trim(rail(grow(barrel, -PEN/2)[0], True), box(-2, 10.75, 18, 18, 0))[0]
    halves = [curve(0, run) for run in (tube, circle_arc(4, 10.75, 2.5, 0, 360))]
    add('binoculars', 'square', *halves, *[(k, i, s, [(16-x, y) for x, y in run]) for k, i, s, run in halves], bridge,
        solid=(*plates(0, *[f(cut(barrel, disc(4, 10.75, 1.75))) for f in (lambda q: q, mirror)]), bridge))
    # What is taken away is one open corner. In pieces it was three hooks.
    bite, gone = ease(cut(box(1, 1, 11, 11, 2.25), box(6, 6, 17, 17, 1)), .75), bend([(14.25, 7), (14.25, 14.25), (7, 14.25)], [0, 1.5, 0], 1)
    add('subtract', 'square', *shell(0, bite), gone, pivots=[(8, 8), (10.25, 10.25)], solid=(*plates(0, bite), gone))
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
    # Each orbit is an ellipse, 15.5 by 7: a circle for each tip, one for each shoulder and one for each side. With points it was a star of
    # four corners. The solid has the same orbits and a larger core.
    neck = polar(14, 8, 1.75-5, 40)
    way = degrees(acos((neck[0]-8)/10.25))
    half = chain(circle_arc(14, 8, 1.75, -40, 40), circle_arc(*neck, 5, 40, way), circle_arc(*polar(*neck, 5-15.25, way), 15.25, way, 180-way),
                 circle_arc(16-neck[0], neck[1], 5, 180-way, 140))
    orbits = [('U', 0, 0, spin(chain(half, spin(half, 180), closed=True), a)) for a in (45, -45)]
    add('atom', 'square', *orbits, bead(8, 8, 1.25, 1), pivots=[(8, 8)], solid=(*orbits, bead(8, 8, 1.5, 1)))


def faces(add):
    ball = disc(8, 8, 7)

    def love(x, y):
        return round_((x-.75, y, .75), (*valley((x-.75, y), .75, (x+.75, y), .75, .25, -1), -.25), (x+.75, y, .75), (x, y+1.5, .25))
    eyes, smile = [love(5.75, 5.75), love(10.25, 5.75)], arc(8, 7.5, 3.25, 150, 30, PEN)
    add('heart-eyes', 'disc', ring_(8, 8, 7), *plates(0, smile), *steady(1, eyes[0]), *steady(2, eyes[1]), pivots=[(8, 8), (5.75, 6), (10.25, 6)], solid=(*plates(0, cut(ball, *eyes, smile)), *plates(1), *plates(2)))


def draw(add):
    for group in (food, kitchen, house, wear, rides, town, nature, things, faces):
        group(add)
