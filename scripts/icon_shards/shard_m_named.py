"""Objects that a reader took for something else, drawn again round the one part
that names them: the peel of a banana, the stitches of a ball, the teeth of a saw.
"""
from math import acos, atan2, degrees, pi, sqrt

from icon_cut import (AIR, PEN, apart, arc, bar, box, common, cut, disc, ease, grow, join, mirror, oval, pen, plates, poly, rails,
                      ribbon, round_, shell, solid, turn)
from icon_geom import chain, circle_arc, circle_circle_intersect, fillet_chain, line, polar, spin
from icon_parts import behind, bend, cloud, curve, drop, engraved, half_down, lean, leaned, moored, ring_, spokes, steady, wall, yielding
from icon_quality import BAR


# The slope of a wave made of two arcs of 2.5 whose centres are 4 apart.
LEVEL = degrees(atan2(3, 4))


def fare(add):
    peel = ease(cut(common(disc(4.25, 4.5, 10.25), box(1, 4, 16, 16, 0)), disc(3, 2.5, 7.75)), .75)
    stalk = pen((12.5, 4.75), (12.5, 1.75))
    add('banana', 'square', *shell(0, peel), stalk, solid=(*plates(0, peel), stalk))
    pod = ease(cut(common(disc(3, 5, 9.5), box(0, 5, 16, 16, 0)), disc(-3, 6.25, 9.5)), .5)
    cap, stem = box(5.75, 3.75, 13.25, 6.5, [1.5, 1.5, .5, .5]), bend([(9.5, 4), (9.5, 1.75), (12, 1.75)], [0, 1, 0], 1)
    add('pepper', 'square', *shell(0, pod), *plates(1, cap), stem, pivots=[(10, 3)], solid=(*plates(0, *behind(pod, cap)), *plates(1, cap), stem))
    # The bite stops a line of white short of the hole, or the two wind up into a spiral. The ring is too narrow for sprinkles.
    dough = ease(cut(disc(8, 8, 7), disc(14.5, 1.5, 4)), .5)
    add('donut', 'disc', *shell(0, dough), ring_(8, 8, 2.75), solid=plates(0, cut(dough, disc(8, 8, 2))))
    # Three circles that end on the rim of the bucket, inside its width. Two stripes in both faces, or it is a cupcake.
    puff = cloud((4.5, 5, 2.75), (8, 3.5, 2.5), (11.5, 5, 2.75), nick=.5)
    tub = 'U', 0, 0, fillet_chain([(2.25, 7.25), (13.75, 7.25), (12.5, 14.25), (3.5, 14.25)], [.25, .25, 1, 1], True)
    at = lambda y: 1.5+(14.25-y)/16.8  # how far a stripe stands from the middle: a third of the bucket there
    stripes = [bend([(8+s*at(y), y) for y in (7.25, 14.25)], [0, 0]) for s in (-1, 1)]
    slits = [bar(*[(8+s*at(y), y) for y in (2, 17)], AIR, False) for s in (-1, 1)]
    add('popcorn', 'upright', tub, *stripes, *rails(1, moored(puff, box(-2.5, 6.75, 18.5, 20.5, 0))), pivots=[(8, 14.5), (8, 6)],
        solid=(*plates(0, *apart(ease(cut(poly([(1.5, 7.5), (14.5, 7.5), (13.25, 15), (2.75, 15)], [.5, .5, 1.75, 1.75]), *slits), .25))), *plates(1, ease(cut(puff, box(-2, 6.5, 18, 20, 0)), .5))))
    # Two circles with one hollow between them, and the bone. A dot and a curved line were the eye and the mouth of a face.
    chop, bone = cloud((9.5, 7.5, 5.5), (5, 11.25, 3.75), nick=4), (9.75, 7.25)
    add('steak', 'square', *shell(0, chop), curve(0, circle_arc(*bone, 1.75, 90, 450)), solid=plates(0, *apart(cut(chop, cut(disc(*bone, 2.25), disc(*bone, 1.25))))))
    half = lambda r, y: common(disc(9, 4.5, r), box(-1, y+.5, 19, 17, 0))
    rind, pips = turn(ease(cut(half(7.75, 4), half(6.25, 3)), .5), -30), [turn(disc(x, y, .75), -30) for x, y in ((7, 6.25), (11, 6.25), (9, 8))]
    flesh = turn(ease(half(5.25, 4), .5), -30)
    add('watermelon', 'square', *plates(0, rind, cut(flesh, *pips)))
    # The wall runs straight up into the collar, so both are lines about their middle. The foot of the teat is hidden in the collar.
    teat, collar = ease(common(ease(join(disc(8, 5.75, 2.5), box(7, 1, 9, 5, 1)), .5), box(0, 0, 16, 5.75, 0))), bend([(4.25, 6), (11.75, 6)], [0, 0])
    # The milk stands half way up, from wall to wall. A mark that hangs on one wall makes a letter of the bottle.
    bottle, milk = bend([(5, 6), (5, 14.25), (11, 14.25), (11, 6)], [0, 2, 2, 0]), bend([(5, 10), (11, 10)], [0, 0])
    # Solid, the milk is black and the glass over it empty. Parted by a slit, the lower half is a bowl.
    full = ease(cut(box(4.25, 6.5, 11.75, 15, [.25, .25, 2.75, 2.75]), box(5.75, 5, 10.25, 9.25, 0)), .25)
    add('baby-bottle', 'upright', bottle, milk, collar, *steady(1, teat), pivots=[(8, 15)], solid=(*plates(0, full), collar, *steady(1, teat)), soft=True,
        turned=[(8, 8)])


    # The seaweed is as tall as the rice is deep. Taller it is the side of a puck, and lower the roll is a doughnut.
    face, roll = oval(8, 6.25, 7, 10, 2.75), oval(8, 6.25, 7, 10, 2.75, 3.25)
    rice, filling = grow(face, -1.25), box(5.5, 5, 10.5, 7.5, 1.25)
    add('sushi', 'square', *plates(0, cut(roll, rice)), *plates(1, filling), pivots=[(8, 8)], soft=True)
    # Three whole bars. With walls in common the lower two were one foot with a line in it, and the pile a jug.
    bars = [poly([(x+1, y), (x+6, y), (x+7, y+5.5), (x, y+5.5)], 1) for x, y in ((4.5, 2), (.625, 8.5), (8.375, 8.5))]
    add('gold-bar', 'square', *shell(1, bars[0]), *shell(0, bars[1]), *shell(0, bars[2]), pivots=[(8, 13), (8, 7)],
        solid=(*plates(1, bars[0]), *plates(0, *bars[1:])))


def gear(add):
    # One wedge on the diagonal, as the other blades lie: level, it is a key and the teeth are its bit. There are three and they rake towards the
    # nose: smaller ones are lost in the steps of a slanted edge at 16 px.
    teeth = [p for i in range(3) for p in ((15.5-3.25*i, 11.25), (13.5-3.25*i, 9.25))]
    whole = poly([(-.25, 4.75), (5.5, 4.75), (16.5, 7.25), *teeth, (5.5, 11.25), (-.25, 11.25)], [3, 1, 1, .5, *[.25]*5, .5, 3])
    grip, window = box(-.25, 4.75, 5, 11.25, [3, .5, .5, 3]), box(1.5, 6.25, 3.5, 9.75, 1)
    blade = ease(cut(whole, box(-1, 0, 4, 16, 0)), .25)
    add('saw', 'square', *shell(0, turn(grip, -45)), *steady(0, turn(blade, -45)), solid=plates(0, turn(cut(whole, window), -45)))
    # The end of the blade is its widest place. One that narrows to its end is the head of an arrow.
    haft = lean(box(5.25, -.25, 10.75, 7.25, [2.5, 2.5, 1, 1]))
    tip = lean(poly([(7.25, 11.75), (8.75, 11.75), (9.75, 16), (6.25, 16)], [.25, .25, .5, .5]))
    shank = leaned(0, (8, 6.5), (8, 14.25))
    add('screwdriver', 'diagonal', *shell(0, haft), shank, *plates(0, tip), solid=(*plates(0, haft), shank, *plates(0, tip)))
    # The machine of `printer`, and what comes out of it is a sheet no more. The strips run out of its lower edge and stand clear
    # of the machine and of each other. Hung on it they are the legs of a chair. Solid, the sheet stays a sheet: filled, it is a hat on its brim.
    works, sheet = box(1, 4.5, 15, 9.5, 1.5), bend([(4.25, 5.25), (4.25, 1.75), (11.75, 1.75), (11.75, 5.25)], [0, .5, .5, 0])
    ways = 3.5, 6.5, 9.5, 12.5
    strips = [pen((x, 11.75), (x, 14.25), part=1+i) for i, x in enumerate(ways)]
    add('shredder', 'square', *shell(0, works), sheet, *strips, pivots=[(8, 8), *[(x, 8.75) for x in ways]],
        solid=(*plates(0, works), sheet, *strips))
    tank = box(5.5, 5.5, 13.5, 15, [3.25, 3.25, 1.25, 1.25])
    hose, lever = (bend([(9.5, 6.25), (9.5, 3.5)], []), bend([(9.5, 3.5), (2.75, 3.5), (2.75, 9)], [0, 2.5, 0])), bend([(9.5, 3.5), (13.5, 2)], [], 2)
    horn = poly([(1.75, 8), (3.75, 8), (4.5, 12), (1, 12)], .75)
    foam = plates(1, *[disc(x, y, .5) for x, y in ((1.25, 13.75), (2.75, 14.5), (4.25, 13.75))])
    add('extinguisher', 'upright', wall(0, tank), *hose, *steady(0, horn), *foam, lever, hidden=(1,), pivots=[(8, 15), (2.75, 10.75), (9.5, 3.5)], solid=(*plates(0, tank), *hose, *plates(0, horn), *foam, lever), soft=True)
    # The panels lie on the body, line on line, and are as large as it is: small and on a rod they were a dumb-bell. One wave, of its middle.
    bus = turn(box(5.5, 4.25, 10.5, 11.75, 1), 45)
    wings = [bend(spin([(8+s*x, 8+y) for x, y in ((1.75, -1.5), (7.25, -1.5), (7.25, 1.5), (1.75, 1.5))], 45), [0, .5, .5, 0]) for s in (-1, 1)]
    seen = [turn(box(*b), 45) for b in ((0, 5.75, 4.5, 10.25, [1, .5, .5, 1]), (11.5, 5.75, 16, 10.25, [.5, 1, 1, .5]))]
    call = 'U', 1, 0, spin(circle_arc(8, 8, 6.5, 64, 116), 45)
    add('satellite', 'square', wall(0, bus), *wings, call, pivots=[(8, 8), (8, 8)], solid=(*plates(0, bus, *seen), call))
    # It stands on a stove: a low dome, a bow over it and a spout, a quarter of a circle. With its handle at the side it is a jug.
    belly = fillet_chain([(4.25, 14.25), (4.25, 6.75), (14.25, 6.75), (14.25, 14.25)], [1.25, 4, 4, 1.25], True)
    pot = box(3.5, 6, 15, 15, [4.75, 4.75, 2, 2])
    # The body is the larger half, or it is a padlock. The opening under the bow stays clear: a knob in it makes a heart of it.
    grip, spout = bend([(5.75, 7.5), (5.75, 2.5), (12.75, 2.5), (12.75, 7.5)], [0, 2.5, 2.5, 0]), curve(0, circle_arc(5.25, 7, 3.5, 180, 112))
    add('kettle', 'square', ('U', 0, 0, belly), grip, spout, pivots=[(8, 14.25)], solid=(*plates(0, pot), grip, spout), soft=True)
    # The handle says that it is no tumbler on a box, and no pot on a stove.
    lid, sides = bend([(3.75, 1.75), (10.25, 1.75)], [0, 0]), bend([(4.25, 1.75), (5, 9.75), (9, 9.75), (9.75, 1.75)], [0, .75, .75, 0])
    hold = bend([(9.75, 4.25), (12.75, 4.25), (12.75, 8), (9.375, 8)], [0, 1.25, 1.25, 0])
    motor, jug = cut(box(3.5, 11.5, 12.5, 15, [1.25, 1.25, 1, 1]), disc(8, 13.25, .75)), cut(
        poly([(3.75, 3.5), (13.5, 3.5), (13.5, 8.75), (9.875, 8.75), (9.75, 10.5), (4.25, 10.5)], [.25, 2, 2, .25, 1.25, 1.25]),
        poly([(10.14, 5), (12, 5), (12, 7.25), (9.98, 7.25)], [.25, .5, .5, .25]))
    add('blender', 'upright', lid, sides, hold, *plates(0, motor), solid=(lid, *plates(0, jug, motor)))
    head = common(poly([(9, 4), (2.75, 4), (2.75, -1), (0, -1), (0, 14), (2.75, 14), (2.75, 9), (9, 9)], [0, 3.5, 0, 0, 0, 0, 3.5, 0]), disc(9.5, 6.5, 7))
    # Its edge is on the side to which it falls.
    add('axe', 'diagonal', *plates(0, lean(ease(mirror(head), .5))), leaned(0, (7, 2), (7, 15.75)), pivots=[(3, 11.5)])
    # A stout grip, a thin neck and the bristles at its end: a plain stick with three of them is a rake.
    hairs, grip = [('U', 0, 0, spin(line((x, 10.25), (x, 6.25)), -45)) for x in (9, 11.75, 14.5)], turn(box(-.25, 8.75, 6, 11.75, 1.5), -45)
    add('toothbrush', 'square', ('U', 0, 0, spin(line((4, 10.25), (15.5, 10.25)), -45)), *hairs, *plates(0, grip))


def wear(add):
    # Two zips on a high round sack. A pocket drawn as an arch was a door.
    sack, handle = box(2.25, 3.75, 13.75, 15, [5.5, 5.5, 2.25, 2.25]), bend([(6, 4.75), (6, 1.75), (10, 1.75), (10, 4.75)], [0, 1.25, 1.25, 0])
    zips = bend([(6.75, 7.5), (9.25, 7.5)], []), bend([(5.75, 11), (10.25, 11)], [])
    add('backpack', 'upright', wall(0, sack), handle, *zips, solid=(*plates(0, *engraved(sack, *zips)), handle))
    # The loop, the sides of the bib and the ties are one stroke. As parts on each other they were a robot.
    band = curve(0, circle_arc(8, 4.25, 2.5, 180, 360), line((10.5, 4.25), (10.5, 6.25)), circle_arc(13.5, 6.25, 3, 180, 90), line((13.5, 9.25), (14.25, 9.25)))
    band, skirt = [band, (*band[:3], [(16-x, y) for x, y in band[3]])], bend([(3.25, 9.25), (3.75, 14.25), (12.25, 14.25), (12.75, 9.25)], [0, 1.25, 1.25, 0])
    top, pouch = curve(0, line((5.5, 5.75), (10.5, 5.75))), pen((6.5, 11), (9.5, 11))
    bib = cut(poly([(5.75, 5.5), (10.25, 5.5), (10.25, 7), (13, 9), (12.25, 14.25), (3.75, 14.25), (3, 9), (5.75, 7)], [0, 0, 0, 0, 1.25, 1.25, 0, 0]), disc(13.5, 6.25, 3), disc(2.5, 6.25, 3))
    add('apron', 'square', *band, skirt, top, pouch, pivots=[(8, 2)], solid=(*band, skirt, top, *plates(0, *engraved(bib, pouch))))
    # A strap with a round end and a hole, held by the buckle: in one piece, for a tongue alone in front of a frame was two letters.
    buckle, strap = box(1, 2.5, 7.5, 13.5, 2), curve(0, line((6.75, 5), (11.25, 5)), circle_arc(11.25, 8, 3, -90, 90), line((11.25, 11), (6.75, 11)))
    add('belt', 'square', wall(0, buckle), strap, curve(0, line((1.75, 8), (6.75, 8))), *plates(0, disc(11, 8, 1)), pivots=[(8, 8)],
        solid=plates(0, cut(ease(join(buckle, box(5, 4.25, 15, 11.75, [0, 3.75, 3.75, 0]))), box(2.5, 4, 6, 7.25, .5), box(2.5, 8.75, 6, 12, .5), disc(11, 8, 1))))


def rides(add):
    axles = [(8+s*3.75, 10.75, 3.25) for s in (-1, 1)]
    wheels, turns = [ring_(*a) for a in axles], spokes(*axles)
    # The frame ends in the rings: run on to the hubs it filled the wheels. The saddle parts it from a scooter.
    frame = (bend([polar(4.25, 10.75, 2.5, -58), (6.5, 6.25), (10.25, 6.25)], [0, .5, 0]), bend([polar(11.75, 10.75, 2.5, -108), (9.75, 2.25), (12, 2.25)], [0, .25, 0]),
             bend([(6.5, 6.25), (5.75, 3.75)], [0, 0]), bend([(4.5, 3.75), (7, 3.75)], [0, 0]))
    add('bike', 'tray', *wheels, *frame, *turns, hidden=(1, 2), pivots=[(8, 8), *[a[:2] for a in axles]],
        solid=(*[('E', 0, 0, [(x, y), (r, r), (0, 2*pi)]) for x, y, r in axles], *frame, *turns))


def around(add):
    # A tall pole and a small shade, or it is a lamp for a desk. The shade is steady: under the thin pen its round corners were gone.
    post = bend([(5, 14.25), (5, 1.75), (10.5, 1.75), (10.5, 5.5)], [0, 2.75, 2.75, 0]), ('S', 0, 0, [(2.75, 14.25), (7.75, 14.25)])
    add('street-lamp', 'upright', *post, *steady(0, ease(common(disc(10.5, 7.25, 3), box(0, 0, 16, 6.75, 0)), .5)), pivots=[(5, 15)])
    ball = disc(8, 8, 7)
    # Two seams, and stitches on the inner side only: across the seam they fill the gap to the rim.
    seams = [('Q', 0, 0, circle_arc(8-s*8.5, 8, 5.75, (1-s)*90-38, (1-s)*90+38)) for s in (1, -1)]
    stitch = [('G', 0, 0, [polar(8-s*8.5, 8, r, (1-s)*90+a) for r in (5.75, 7.75)]) for s in (1, -1) for a in (-22, 22)]
    seam = lambda s: [arc(8-s*8.5, 8, 5.75, (1-s)*90-60, (1-s)*90+60), *[bar(polar(8-s*8.5, 8, 5.5, (1-s)*90+a), polar(8-s*8.5, 8, 8.25, (1-s)*90+a)) for a in (-22, 22)]]
    add('baseball', 'disc', *shell(0, ball), *seams, *stitch, solid=plates(0, *apart(ease(cut(ball, *[join(*seam(s)) for s in (1, -1)]), .25))))
    lobes = [disc(8, 4.5, 3.5), disc(4.5, 9, 3.5), disc(11.5, 9, 3.5)]
    clover = ease(join(*lobes, poly([(8, 4), (11, 9), (5, 9)], 0), poly([(6.5, 8.5), (9.5, 8.5), (11, 15), (5, 15)], 0)), .5)
    add('club', 'upright', *shell(0, clover))
    bag, level = box(3, 1, 13, 11, [2, 2, 3.5, 3.5]), box(3.25, 6, 12.75, 10.75, [.25, .25, 3.25, 3.25])
    hose = bend([(8, 10.5), (8, 14.25), (12.25, 14.25)], [0, 1.75, 0])
    add('blood-bag', 'upright', *shell(0, bag), *plates(0, level), hose, solid=(*plates(0, *apart(ease(cut(bag, bar((0, 5.75), (16, 5.75))), .25))), hose))
    gem = poly([(8, .25), (15.75, 8), (8, 15.75), (.25, 8)], 1.75)
    core = poly([(8, 4.75), (11.25, 8), (8, 11.25), (4.75, 8)], .5)
    add('milestone', 'square', *shell(0, gem), *plates(1, core), pivots=[(8, 8)], solid=(*plates(0, cut(gem, core)), *plates(1)))
    lift, up = box(1.5, 1, 14.5, 15, 2.25), poly([(8, 3.5), (11.25, 7), (4.75, 7)], .5)
    down = turn(up, 180, (8, 8))
    add('elevator', 'square', *shell(0, lift), *steady(1, up), *steady(2, down), pivots=[(8, 8)], solid=plates(0, cut(lift, up, down)))
    iron, hold = ease(common(disc(8, 10, 5.25), box(0, 0, 16, 14.75, 0)), 1), box(3.5, 1, 12.5, 9, [2.5, 2.5, 0, 0])
    add('kettlebell', 'upright', *shell(0, iron), *rails(0, moored(hold, iron)), pivots=[(8, 1.75)], solid=(*plates(0, iron), *rails(0, moored(hold, iron))))
    # The cable comes over the towers and goes down to the banks. Drawn in to a stub, its ends were the roof of a gate.
    towers, deck = [pen((x, 2.25), (x, 14.25)) for x in (4.75, 11.25)], pen((1.75, 10.75), (14.25, 10.75))
    bank = circle_circle_intersect((4.75, 2.25), 7, (1.75, 7.25), 7, 1)[0]
    a, b = [degrees(atan2(y-bank[1], x-bank[0])) for x, y in ((4.75, 2.25), (1.75, 7.25))]
    cable = [curve(0, circle_arc(8, 2.25, 3.25, 180, 0)), curve(0, circle_arc(*bank, 7, a, b)), curve(0, circle_arc(16-bank[0], bank[1], 7, 180-a, 180-b))]
    add('bridge', 'square', *towers, deck, *cable)
    # The limb of one disc before the other. It ends in the inner half of the ring's line, so that its round ends never look out of it.
    limb = curve(1, circle_arc(11, 5, 5.25, 59, 211))
    add('eclipse', 'disc', ring_(8, 8, 7), limb, pivots=[(8, 8)], solid=plates(0, *apart(ease(cut(disc(8, 8, 7), arc(11, 5, 5.25, 0, 270)), .5))))
    # Slim pickets with a point each that stand well over their rails, and no rail beyond them: round ones that a rail runs past are bars of a grid.
    pickets = [poly([(x, 2.75), (x+1.125, 1), (x+2.25, 2.75), (x+2.25, 14), (x, 14)], .5) for x in (1, 6.875, 12.75)]
    add('fence', 'square', *plates(0, *pickets), *[pen((2.125, y), (13.875, y)) for y in (7.25, 11.25)])
    # The roof lies under the lower sails, line on line, so that it is there when they turn. They reach far past its eaves and
    # the walls stand close together: short ones over a wide tower are a cross on a flask. Walls that came from the hub itself left slivers.
    hub = (8, 6.5)
    tower = 'U', 0, 0, fillet_chain([hub, (9.35, 7.85), (10.75, 14.25), (5.25, 14.25), (6.65, 7.85)], [.25, .25, .75, .75, .25], True)
    sails = [('S', 1, 0, [(8-s*4.75, 1.75), (8+s*4.75, 11.25)]) for s in (1, -1)]
    add('windmill', 'upright', tower, *sails, pivots=[(8, 14.5), hub],
        solid=(*plates(0, poly([(8, 6), (9.88, 7.85), (11.5, 15), (4.5, 15), (6.12, 7.85)], [.25, .25, 1.25, 1.25, .25])), *sails))
    roll = ease(cut(disc(8, 9.75, 7), disc(8, 15.75, 5.75), box(0, 13.25, 16, 20, 0)), .75)
    seams_ = [('G', 0, 0, [polar(8, 14, 4.75, a), polar(8, 14, 10, a)]) for a in (-66, -114)]
    slits = [bar(polar(8, 14, 2, a), polar(8, 14, 14, a)) for a in (-66, -114)]
    add('croissant', 'square', *shell(0, roll), *seams_, solid=plates(0, *apart(ease(cut(roll, *slits), .5))))
    # The upper wings are broad and reach up and out, and the lower ones are small: four alike are a clover. The V between them is as deep as the pen
    # leaves it, and feelers would fill it.
    flank = (4.25, 4.75, 2.75), (4.75, 9, -1.25), (2.75, 12, 2.25)
    wings = round_(*[(8+x, y, q) for x, y, q in flank], (8, 14.25, -1), *[(8-x, y, q) for x, y, q in flank[::-1]], (8, 6.75, -.25))
    trunk = pen((8, 7.5), (8, 12.5))
    add('butterfly', 'square', trunk, *shell(1, wings), pivots=[(8, 8)], solid=plates(1, *apart(ease(cut(wings, bar((8, -2), (8, 18))), .25))))
    hood, wheel = box(7.5, 7.5, 15, 15, [3.5, 3.5, 1, 1]), disc(11.25, 11.25, 1)
    wand = bend([(3, 14), (4.25, 1.75), (11.25, 1.75), (11.25, 8)], [0, 2.75, 2.75, 0], 1), pen((1.75, 14.25), (4.25, 14.25), part=1)
    add('vacuum', 'square', *shell(0, hood), *plates(0, wheel), *wand, pivots=[(11.25, 11.25), (11.25, 8)], solid=(*plates(0, cut(hood, wheel)), *wand), soft=True)


def small(add):
    """What a reader named at 20 px and not at 12: fewer parts, each larger."""
    # The sausage is the mass, and the bun a line round it.
    link, bun = box(0, 5.75, 16, 10.25, 2.25), box(2.25, 2.25, 13.75, 13.75, 3.5)
    # One long wave of mustard: three short ones are crumbs at 16 px.
    sauce = ribbon(chain(circle_arc(6, 9.5, 2.5, 180+LEVEL, 360-LEVEL), circle_arc(10, 6.5, 2.5, 180-LEVEL, LEVEL)))
    halves, sausage = apart(ease(cut(bun, box(-1, 4.75, 17, 11.25, 0)), .75)), plates(1, turn(cut(link, sauce), -45))
    add('hot-dog', 'square', *rails(0, [spin(run, -45) for run in yielding(bun, link)]), *sausage, pivots=[(8, 8)],
        solid=(*plates(0, *[turn(h, -45) for h in halves]), *sausage), body=())
    tiles = [box(x, y, x+4, y+4, .75) for x, y in ((6, 3.25), (11, 3.25), (1, 8.25), (6, 8.25))]
    add('tetromino', 'square', *plates(0, *tiles))
    bone, pips = lean(box(3.25, 1.25, 12.75, 14.75, 2)), [lean(disc(x, y, 1)) for x, y in ((6.5, 4.5), (9.5, 5.5), (8, 11))]
    split = leaned(0, (4.5, 8), (11.5, 8))
    add('domino', 'diagonal', *shell(0, bone), split, *plates(1, *pips), solid=(*plates(0, *engraved(cut(bone, *pips), leaned(0, (0, 8), (16, 8)))), *plates(1)))
    can = poly([(5, 1), (11, 1), (12.75, 3.5), (12.75, 12.5), (11, 15), (5, 15), (3.25, 12.5), (3.25, 3.5)], [.5, .5, 1, 1, .5, .5, 1, 1])
    lid, wave = pen((4, 4.75), (12, 4.75)), ('U', 0, 0, chain(circle_arc(6.4, 11.2, 2, 180+LEVEL, 360-LEVEL), circle_arc(9.6, 8.8, 2, 180-LEVEL, LEVEL)))
    add('soda-can', 'upright', *shell(0, can), lid, solid=plates(0, *engraved(can, pen((0, 4.75), (16, 4.75)), wave)))
    rise, fall = box(1.5, 4, 6.5, 11.5, 1), box(9.5, 5.25, 14.5, 12.5, 1)
    wicks = [pen((4, 1.75), (4, 4.5)), pen((4, 11), (4, 14.25))], [pen((12, 1.75), (12, 5.5)), pen((12, 12), (12, 14.25))]
    add('chart-candles', 'square', *shell(0, rise), *wicks[0], *plates(1, fall), *[(k, 1, s, p) for k, _, s, p in wicks[1]], pivots=[(8, 8)])
    # The outer teeth and the edge of the spine are one line, and all teeth stand on the same step of the grid.
    spine = bend([(1.75, 12.75), (1.75, 3.5), (13.75, 3.5), (13.75, 12.75)], [0, 1, 1, 0]), *steady(0, box(1.75, 3.5, 13.75, 5.75, .25))
    add('comb', 'square', *spine, *[bend([(x, 4), (x, 12.75)], [0, 0]) for x in (4.75, 7.75, 10.75)])
    case, grip = box(2.5, 5, 13.5, 14, 2), bend([(5.75, 5.75), (5.75, 1.75), (10.25, 1.75), (10.25, 5.75)], [0, 1, 1, 0], 1)
    strap_, feet = pen((5.75, 9.5), (10.25, 9.5)), [pen((x, 13.5), (x, 14.25)) for x in (5.75, 10.25)]
    add('luggage', 'upright', *shell(0, case), grip, strap_, *feet, solid=(*plates(0, *engraved(case, strap_)), grip, *feet))
    # Two strands that cross once, each of two equal arcs, with a rung in each half that leaves their ends free. It leans: upright it was
    # an hourglass.
    r, wide = 8, 3
    a = degrees(acos((r-wide)/r))
    halves = [circle_arc(8+s*(wide-r), 8-polar(0, 0, r, a)[1], r, *((0, a) if s > 0 else (180, 180-a))) for s in (1, -1)]
    add('dna', 'square', *[leaned(0, *chain(run, [(16-x, 16-y) for x, y in run][::-1]), kind='U') for run in halves],
        *[leaned(0, *line((5.5, y), (10.5, y)), kind='U') for y in (3.25, 12.75)])
    port = poly([(1.25, 2), (14.75, 2), (14.75, 11.5), (11.75, 11.5), (11.75, 14.25), (4.25, 14.25), (4.25, 11.5), (1.25, 11.5)], [1.75, 1.75, 1, .5, 1, 1, .5, 1])
    pins = [pen((x, 2.75), (x, 6)) for x in (5, 8, 11)]
    add('ethernet', 'square', *shell(0, port), *pins, solid=plates(0, *engraved(port, *[pen((x, 4), (x, 7)) for x in (5, 8, 11)])))
    cuffs = [ring_(8+s*3.5, 8-s*3.5, 3.5, i) for i, s in enumerate((-1, 1))]
    # The housings leave each ring where they are as wide as it, and stop short of its white.
    locks, link = [turn(box(5.5, 5.5, 10.5, 7, [.25, .25, .5, .5]), a) for a in (45, 225)], leaned(0, (8, 6.25), (8, 9.75))
    add('handcuffs', 'diagonal', *cuffs, *plates(0, *locks), link, solid=(*[('E', 0, 0, [(8+s*3.5, 8-s*3.5), (3.5, 3.5), (0, 2*pi)]) for s in (-1, 1)], *plates(0, *locks), link))
    ball = disc(8, 8, 7)
    seams = [('Q', 0, 0, spin(circle_arc(*c, r, a, b), t)) for t in (0, 120, 240) for c, r, a, b in ((polar(8, 8, 6, -26), 6, 154, 209),)]
    add('volleyball', 'disc', *shell(0, ball), *seams)
    # Lower than it is wide, and its three steps of one width: taller it was a skyline.
    first = bend([(5.75, 12.75), (5.75, 3.75), (10.25, 3.75), (10.25, 12.75)], [0, .75, .75, 0])
    sides = bend([(5.75, 6.75), (1.75, 6.75), (1.75, 12.75), (14.25, 12.75), (14.25, 8.75), (10.25, 8.75)], [0, .75, .75, .75, .75, 0])
    add('podium', 'square', first, sides, solid=plates(0, box(1, 6, 5, 13.5, [1, 1, .5, 1]), box(6, 3, 10, 13.5, [1, 1, .5, .5]), box(11, 8, 15, 13.5, [1, 1, 1, .5])))
    # The broad one stands off the middle: as many on its left as on its right are a grille.
    bars_ = [box(5, 2.25, 8, 13.75, .75), *[bar((x, 2.25), (x, 13.75)) for x in (1.75, 10.75, 14.25)]]
    add('barcode', 'square', *plates(0, *bars_))
    # Low and round, with a knob on the lid. A tall body with a stick on it is an oil lamp.
    pot, knob = box(4.5, 5.5, 12.5, 14, [4, 4, 3, 3]), disc(8.5, 4.75, 1.25)
    ear = curve(2, line((5.5, 12.25), (4.25, 12.25)), circle_arc(4.25, 9.75, 2.5, 90, 270), line((4.25, 7.25), (6, 7.25)))
    spout = curve(2, circle_arc(10.75, 7.5, 3.5, 75, 0))
    # It comes out from behind the spout, where that is when the pot is half tipped, and is let go where that is when it is tipped.
    tea = steady(1, drop(14.25, 13, 1, 11.25))
    add('teapot', 'square', *shell(2, pot), *plates(2, knob), ear, spout, *tea, hidden=(1,), pivots=[(8, 14), (14.25, 9.75), (8, 9)],
        solid=(*plates(2, ease(join(pot, knob), .25)), ear, spout, *tea))
    # Caught in the turn: upright, three blades over a mast read as an aeroplane. The blades are the hub where they meet.
    hub, base = (8.5, 6.25), (pen((8.5, 6.25), (8.5, 14.25)), pen((6, 14.25), (11, 14.25)))
    blades = [curve(1, line(hub, polar(*hub, 5, a))) for a in (-75, 45, 165)]
    add('wind-turbine', 'square', *blades, *base, pivots=[(8.5, 15), hub])


def roomy(add):
    """Drawings whose small cells closed to grey: fewer cells, each larger."""
    corners = (1, 1), (9, 1), (1, 9)
    finders = [box(x, y, x+6, y+6, 1.25) for x, y in corners]
    dots = [box(x, y, x+2.5, y+2.5, .5) for x, y in ((9, 9), (12.5, 12.5), (12.5, 9))]
    add('qr-code', 'square', *[p for q in finders for p in shell(0, q)], *plates(1, *dots), pivots=[(8, 8)],
        solid=(*plates(0, *[cut(q, box(x+2, y+2, x+4, y+4, .25)) for q, (x, y) in zip(finders, corners)]), *plates(1, *dots)))
    # Two events, the way from one to the other, and a row to each. The events are the rings of the git family and not the
    # dots of `list`, and the rail is welded into both: with dots and a loose rail it was a list of five pieces.
    add('timeline', 'square', *[('C', 0, 0, [(3.75, y), (2.5, 0)]) for y in (3.75, 12.25)], pen((3.75, 5.75), (3.75, 10.25)), pen((8.75, 3.75), (14.25, 3.75), part=1), pen((8.75, 12.25), (12, 12.25), part=2))
    # One even band, 5 wide round a slot of 4. It is a line and not a shell, whose hollow sides are scaled and not moved in.
    yoke = ease(cut(box(1, 1, 15, 15, [7, 7, 1, 1]), box(6, 6, 10, 17, [2, 2, 0, 0])), 1)
    poles = [bend([(x, 10.25), (x+3.5, 10.25)], []) for x in (1.75, 10.75)]
    add('magnet', 'square', wall(0, yoke), *poles, solid=plates(0, *engraved(yoke, pen((0, 10.25), (16, 10.25)))))
    stove, glass, knobs = box(1.5, 1, 14.5, 15, 2), box(4.25, 7, 11.75, 12.25, 1), [disc(x, 4.5, .75) for x in (5, 8, 11)]
    add('oven', 'square', *shell(0, stove), *plates(0, *knobs), *plates(1, glass), pivots=[(8, 8)], solid=(*plates(0, cut(stove, glass, *knobs)), *plates(1)))
    desk, screen = box(2.25, 1, 13.75, 15, 2), box(4.75, 3.75, 11.25, 5.75, .75)
    keys = [disc(x, y, 1) for x in (5.75, 10.25) for y in (8.25, 11.5)]
    add('calculator', 'upright', *shell(0, desk), *steady(0, screen), *plates(1, *keys), pivots=[(8, 8)], solid=(*plates(0, cut(desk, screen, *keys)), *plates(1)))
    # Wide and low under a domed lid with a broad knob: on a stalk it is an acorn. A straight lid with a handle on it is the one of `trash`.
    vessel, brim = bend([(2.75, 7.25), (2.75, 14.25), (13.25, 14.25), (13.25, 7.25)], [0, 2.5, 2.5, 0]), pen((1.75, 7.25), (14.25, 7.25), part=1)
    lid, knob = bend([(2.75, 7.25), (2.75, 3.75), (13.25, 3.75), (13.25, 7.25)], [0, 3.25, 3.25, 0], 1), box(6.5, 1, 9.5, 4, [.75, .75, .25, .25])
    add('pot', 'square', vessel, brim, lid, *plates(1, knob), pivots=[(8, 15), (1.75, 7.25)],
        solid=(*plates(0, box(2, 9, 14, 15, [.25, .25, 3.25, 3.25])), brim, *plates(1, ease(join(box(2, 3, 14, 7.5, [4, 4, .25, .25]), knob), .25))))
    # The cover and the leaves of `dictionary` and of the books with a mark, so that they are one volume in a row.
    cover, leaves = [box(2.25, y, 13.75, 15, [2.25, .75, .75, 2.25]) for y in (1, 10.5)]
    ribbon_ = poly([(8, 0), (10, 0), (10, 7.5), (8, 7.5)], [0, 0, .5, .5])
    add('book', 'upright', *shell(0, cover), *shell(0, leaves), *steady(0, ease(common(ribbon_, box(0, 1.25, 16, 16, 0)))),
        solid=plates(0, *engraved(cut(cover, bar((9, -3), (9, 7.5), PEN)), pen((4, 11.5), (15, 11.5)))))
    # The wall is a line on its own middle and the slice keeps its size, so the gap between them hardly changes with the pen.
    pie = ease(cut(disc(7.75, 8.25, 6.75), box(7.75, 0, 16, 8.25, 0)), .75)
    slice_ = ease(common(disc(9.25, 6.75, 5.75), box(9.25, 0, 16, 6.75, 0)), .5)
    add('chart-pie', 'disc', wall(0, pie), *steady(1, slice_), pivots=[(8, 8), (9.25, 6.75)], solid=(*plates(0, pie), *plates(1, slice_)))
    # The sugar winds in from the rim, which it meets square. A ring that is open on one side has nowhere to come from, and closes under a bold
    # pen. It winds to the left: to the right it is an e.
    sweet, stick = disc(8, 6.5, 5.5), pen((8, 11.5), (8, 14.25))
    swirl = curve(0, circle_arc(8, 6, 1.5, 195, 360), circle_arc(7.25, 6, 2.25, 0, 90), line((7.25, 8.25), (4, 8.25)))
    add('lollipop', 'upright', *shell(0, sweet), swirl, stick, solid=(*plates(0, *engraved(sweet, swirl)), stick))
    courses, joints = box(1, 1.5, 15, 14.5, 1.5), [((9.75, 2.25), (9.75, 6)), ((6.25, 6), (6.25, 10)), ((9.75, 10), (9.75, 13.75))]
    add('bricks', 'square', wall(0, courses), *[bend([(1.75, y), (14.25, y)], []) for y in (6, 10)], *[bend(j, []) for j in joints],
        solid=plates(0, *engraved(courses, *[pen((0, y), (16, y)) for y in (6, 10)], *[pen((9.75, 0), (9.75, 5.75)), pen((6.25, 6.25), (6.25, 9.75)), pen((9.75, 10.25), (9.75, 16))])))
    # The knot is a mass, as that of `bow-tie`, and the blade runs out from under it.
    knot, blade = poly([(5.5, 1), (10.5, 1), (9.75, 4.75), (6.25, 4.75)], [.75, .75, .5, .5]), poly([(5.75, 5.75), (10.25, 5.75), (11.75, 11.75), (8, 15.25), (4.25, 11.75)], [.25, .25, 1.5, 1.25, 1.5])
    add('tie', 'upright', *plates(0, knot), bend([(7, 4), (5, 11.5), (8, 14.25), (11, 11.5), (9, 4)], [0, .75, .5, .75, 0], 1), pivots=[(8, 1), (8, 4.5)], solid=(*plates(0, knot), *plates(1, blade)))
    # A lane stands for a line and is a third thicker than one, whatever the pen.
    lanes = [box(x, y, x+9, y+2, 1) for x, y in ((1, 2.5), (3.5, 7), (6, 11.5))]
    add('roadmap', 'square', *[(kind, part, BAR, pts) for kind, part, _, pts in plates(0, *lanes)])


def sparse(add):
    """Read at 20 px and grey at 12: one mark instead of three, or the same mark larger."""
    # A roof with eaves over glass that narrows to its foot, and a flame in it. Under a bow it is `lock` at 12 px, and one of paper is a round
    # thing with a lid. Solid it is one piece: with a slit under the roof it is a cup to take away.
    hook, flame = pen((8, 1.75), (8, 3.5)), drop(8, 10.5, 1.5, 7.5)
    roof = poly([(1.75, 4.75), (5.75, 2.5), (10.25, 2.5), (14.25, 4.75), (14.25, 6), (1.75, 6)], [.5, 1, 1, .5, .5, .5])
    pane = poly([(3.25, 5.5), (12.75, 5.5), (11.75, 15), (4.25, 15)], [0, 0, 1.25, 1.25])
    glass = bend([(4, 5.25), (5, 14.25), (11, 14.25), (12, 5.25)], [0, .75, .75, 0])
    add('lantern', 'upright', hook, *plates(0, roof), glass, *plates(0, flame), pivots=[(8, 1.75)],
        solid=(hook, *plates(0, cut(ease(join(roof, pane), .25), flame))))
    # The cob is the mass, slimmer at its tip, in two rows of large grains, and the husk two leaves in the pen that part from under it.
    cob = poly([(5, 1), (11, 1), (12, 9.25), (8, 12), (4, 9.25)], [2.75, 2.75, 1.5, .75, 1.5])
    grains = [box(x, y, x+w, y+2.25, .5) for y, w, xs in ((3.25, 1.75, (5.625, 8.625)), (6.75, 2, (5.375, 8.625))) for x in xs]
    husk = bend([(1.75, 5.5), (3, 10.75), (8, 14.25), (13, 10.75), (14.25, 5.5)], [0, 5, .5, 5, 0], 1)
    add('corn', 'upright', *plates(0, cut(cob, *grains)), husk, pivots=[(8, 15), (8, 12)])
    ball = disc(8, 8, 7)
    eight, eyes = ease(join(disc(8, 5.75, 2.25), disc(8, 9.75, 2.75)), .25), [disc(8, 5.75, .75), disc(8, 9.75, 1.25)]
    add('billiard-ball', 'disc', *shell(0, ball), *plates(1, cut(eight, *eyes)), pivots=[(8, 8)], solid=(*plates(0, cut(ball, eight)), *plates(1, *eyes)))
    keys, marks = box(3.5, 1, 12.5, 15, 3), [disc(8, 5.25, 1.5), *[disc(x, y, .75) for x in (6.75, 9.25) for y in (9, 11.5)]]
    add('remote', 'upright', *shell(0, keys), *plates(1, *marks), pivots=[(8, 8)], solid=plates(0, cut(keys, *marks)))
    # The lamp stands over its gallery on a unit of air, and lets the light out on both sides.
    tower, lamp = poly([(5.25, 6), (10.75, 6), (12, 15), (4, 15)], [.25, .25, 1.25, 1.25]), box(6, 1, 10, 4.25, [2, 2, .25, .25])
    deck, band = pen((4.25, 6), (11.75, 6)), pen((5.5, 10.5), (10.5, 10.5))
    beams = [pen((8+s*4, 3), (8+s*6.25, 3), part=1) for s in (-1, 1)]
    add('lighthouse', 'upright', bend([(6, 6), (4.875, 14.25), (11.125, 14.25), (10, 6)], [0, .5, .5, 0]), *steady(0, lamp), deck, band, *beams, pivots=[(8, 15), (8, 3)],
        solid=(*plates(0, *apart(ease(cut(ease(join(tower, box(3.5, 5.25, 12.5, 6.75, .75)), .25), bar((0, 10.5), (16, 10.5))), .25))), *steady(0, lamp), *beams))
    urn, slip = box(1, 9, 15, 15, 1.75), box(3, 1, 13, 11, 1)
    tick, slot = [curve(1, fillet_chain([(6.25, y+1), (7.5, y+2.25), (9.75, y)], .75)) for y in (5, 3.5)]
    add('ballot', 'square', *shell(0, urn), *rails(0, moored(slip, urn)), tick, pivots=[(8, 15), (8, 5)], solid=(*plates(0, urn, *[p for q in behind(slip, urn) for p in engraved(q, slot)]), *plates(1)))
    # Slats as wide as the rail they hang from, and the cord comes out from under the last. Ragged, they are the lines of a text.
    slats, rail_ = [pen((1.75, y), (14.25, y)) for y in (5.75, 8.75, 11.75)], [(op, i, BAR, run) for op, i, _, run in plates(0, box(1, 1, 15, 3.5, .75))]
    add('blinds', 'square', *rail_, *slats, pen((11.75, 11.75), (11.75, 14.25), part=1), pivots=[(8, 2), (11.75, 11.75)])
    gems = [poly([(x, y-3), (x+3, y), (x, y+3), (x-3, y)], .75) for x, y in ((8, 3.75), (12.25, 8), (8, 12.25), (3.75, 8))]
    add('component', 'diagonal', *[r for i, p in enumerate(gems) for r in plates(i, p)])
    # The wall is a line and no shell: a shell of a body taller than it is wide makes an egg of the white in a round bulb.
    neck, bulb = 10.75-sqrt(19), disc(8, 10.75, 1.75)  # a hollow of 1.5 touches the glass and the bulb at once there
    glass = round_((8, 3.25, 2.25), (11.75, neck, -1.5), (8, 10.75, 4.25), (4.25, neck, -1.5))
    add('thermometer', 'square', wall(0, glass), *plates(1, disc(8, 10.75, 1.25)), pivots=[(8, 8), (8, 10.75)],
        solid=(*plates(0, cut(glass, ease(join(bulb, bar((8, 4.5), (8, 10.75)))))), *plates(1)))
    case = poly([(5, 1), (11, 1), (13.75, 15), (2.25, 15)], [1.25, 1.25, 1, 1])
    add('metronome', 'upright', *shell(0, case), pen((3.75, 11.25), (12.25, 11.25)), pen((8, 11.12), (9.12, 6.4), part=1), pivots=[(8, 15), (8, 11.25)],
        solid=(*plates(0, case), ('G', 0, 0, [(0, 11.25), (16, 11.25)]), ('G', 1, 0, [(8, 11.25), (9.12, 6.4)])))
    carton = poly([(5, 1), (11, 1), (11, 2.5), (13.25, 5), (13.25, 15), (2.75, 15), (2.75, 5), (5, 2.5)], [.25, .25, .5, .75, 1.5, 1.5, .75, .5])
    add('milk', 'upright', *shell(0, carton), *plates(0, ease(cut(carton, box(0, 6.5, 16, 16, 0)))), solid=plates(0, *apart(ease(cut(carton, bar((0, 6.25), (16, 6.25))), .25))))
    # Two leaves in the pen, as those of `sprout`: filled ones outweighed the pot.
    tub, stem = poly([(3.25, 9.25), (12.75, 9.25), (11.75, 15), (4.25, 15)], [.5, .5, 1.25, 1.25]), pen((8, 9.75), (8, 6.5), part=1)
    leaves = [fillet_chain([(8, 6.75), (8+s, 1.75), (8+s*6.25, 1.75), (8+s*5.25, 6.75)], [.25, 4, .5, 4], True) for s in (1, -1)]
    add('potted-plant', 'upright', *shell(0, tub), stem, *[curve(1, leaf) for leaf in leaves], pivots=[(8, 15), (8, 9.25)],
        solid=(*plates(0, tub), stem, *plates(1, ease(join(*[grow(solid(leaf), .75) for leaf in leaves]), .5))))
    # Eyes that are half shut, and a small breath. Lines that hang are beans under a bold pen, and short ones the eyes of `surprised` at 12 px.
    ball, marks = disc(8, 8, 7), [*[ease(half_down(8+s*2.75, 6, 1.75), .5) for s in (-1, 1)], disc(8, 10.75, 1)]
    add('sleepy', 'disc', *shell(0, ball), *plates(1, *marks), pivots=[(8, 8)], solid=(*plates(0, cut(ball, *marks)), *plates(1)))


def draw(add):
    for part in (fare, gear, wear, rides, around, small, roomy, sparse):
        part(add)
