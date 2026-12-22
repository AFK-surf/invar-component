"""Travel, Health, Faces, Play and Objects on the 16-unit grid.

The measures are those of Commerce and Nature: a pen of 1.5 for the object, a
fine line of 1 for what is on it, and 1 of air between two plates. Vehicles
face the reader and tools lean on the diagonal.
"""
from math import acos, degrees, dist, sin, sqrt

from icon_cut import (AIR, HALO, PEN, arc, bar, box, common, cut, disc, ease, grow, join, mirror, plates, poly,
                      rail, rails, ribbon, sill, round_, shell, shift, solid, trim, turn)
from icon_geom import belt, chain, circle_arc, fillet_chain, line, polar, valley

from .shard_a_nav_edit import _heart
from .shard_e_world import TAU, bend, bowl, dome, drop, lens, ring, star

CORNER_MARKS = [('A', 0, 11, c) for c in (
    [(1, 5), (1, 1), (5, 1)], [(11, 1), (15, 1), (15, 5)], [(15, 11), (15, 15), (11, 15)], [(5, 15), (1, 15), (1, 11)])]
FOOT = [(5, 14.25), (11, 14.25)]


def yielding(shape, *tools):
    """The pen line of a silhouette, stopped one unit short of other plates."""
    runs = [rail(loop, True) for loop in ease(grow(shape, -PEN/2), .5)]
    for tool in tools:
        runs = [r for run in runs for r in trim(run, grow(tool, HALO))]
    # A run shorter than the pen is wide would be left as a stray dot.
    return [r for r in runs if dist(r[0], r[-1]) > PEN or len(r) > 7]


def feet(*xs, y0=12.25, y1=14.25):
    return [('L', 0, 0, [(x, y0), (x, y1)]) for x in xs]


def travel(add):
    wing = poly([(8, 4.25), (14.5, 9.25), (14.5, 11.25), (8, 9.5)], [0, .75, .5, 0])
    fin = poly([(7.5, 11.125), (11, 13.75), (11, 15.25), (7.5, 14.375)], [0, .5, .5, 0])
    craft = ease(join(bar((8, 8-(7-1.5)*sqrt(2)-1.5), (8, 14.25), 3), wing, mirror(wing), fin, mirror(fin)), .5)
    wing = poly([(8, 3), (14.75, 9), (14.75, 12), (8, 9.75)], [0, 1, .75, 0])
    fin = poly([(7.5, 10.5), (11.25, 13.25), (11.25, 15.75), (7.5, 14.5)], [0, .75, .75, 0])
    jet = ease(join(bar((8, 8-(7-2)*sqrt(2)-2), (8, 14.5), 4), wing, mirror(wing), fin, mirror(fin)), .5)
    add('plane', 'square', *shell(0, turn(jet, 45)), solid=plates(0, turn(craft, 45)))

    def car(name, dy, *sign):
        body = ease(join(box(1, 6.5+dy, 15, 13.25, [1.5, 1.5, 1, 1]), poly([(2.75, 9), (4.5, 2+dy), (11.5, 2+dy), (13.25, 9)], [0, 1.5, 1.5, 0])), .25)
        glass = poly([(4.75, 7+dy), (5.5, 3.5+dy), (10.5, 3.5+dy), (11.25, 7+dy)], [.5, .5, .5, .5])
        lamps = [bar((3.5, 9.5+dy*2/3), (5.25, 9.5+dy*2/3)), bar((10.75, 9.5+dy*2/3), (12.5, 9.5+dy*2/3))]
        wheels = feet(3.25, 12.75, y0=12.5)
        add(name, 'square', *shell(0, body), *plates(0, bar((3.5, 7+dy), (12.5, 7+dy))), *plates(1, *lamps), *wheels, *plates(1, *sign),
            solid=(*plates(0, cut(body, glass, *lamps)), *plates(1), *wheels, *plates(1, *sign)))
    car('car', 0)
    car('taxi', 1.5, box(6, 1, 10, 2.5, .5))

    def coach(name, body, glass, marks, extra, legs):
        add(name, 'upright', *shell(0, body), *plates(0, *extra), *plates(1, *marks), *legs,
            solid=(*plates(0, cut(body, *glass, *marks)), *plates(0, *extra[1:]), *plates(1), *legs))
    lamps = [bar((5.25, 10.25), (6.75, 10.25)), bar((9.25, 10.25), (10.75, 10.25))]
    coach('bus', box(3, 1, 13, 13, 2), [box(4.25, 2.75, 11.75, 7.75, .75)], lamps,
          [bar((3.5, 7.75), (12.5, 7.75)), bar((1.5, 4), (1.5, 7)), bar((14.5, 4), (14.5, 7))], feet(4.5, 11.5))
    splay = [('L', 0, 0, [(5, 12.5), (3.75, 14.25)]), ('L', 0, 0, [(11, 12.5), (12.25, 14.25)])]
    lights = [disc(5.75, 9.75, .75), disc(10.25, 9.75, .75)]
    cab = poly([(3.5, 1), (12.5, 1), (13.75, 12.75), (2.25, 12.75)], [3, 3, 2.5, 2.5])
    coach('train', cab, [poly([(5, 3.25), (11, 3.25), (11.75, 7.75), (4.25, 7.75)], [1, 1, .75, .75])], lights,
          [bar((3.25, 7.5), (12.75, 7.5))], splay)
    wire = [bar((3.25, 8), (12.75, 8)), bar((4.5, 1.5), (11.5, 1.5))]
    add('tram', 'upright', *shell(0, box(3, 3.5, 13, 13, 2)), *plates(0, *wire), *plates(1, disc(8, 10, .75)), *splay,
        solid=(*plates(0, cut(box(3, 3.5, 13, 13, 2), box(4.5, 5, 7.5, 8.75, .5), box(8.5, 5, 11.5, 8.75, .5), disc(8, 11, .75)), wire[1]), *plates(1), *splay))
    wheel = [disc(4.75, 12.5, 2), disc(11.75, 12.5, 2)]
    load, hood = box(1, 2.5, 9, 11.25, [1.5, 1.5, .5, .5]), poly([(10, 5), (12.75, 5), (15, 8), (15, 11.25), (10, 11.25)], [.25, 1, 1, 1.25, .25])
    truck = poly([(1, 2.5), (10, 2.5), (10, 5), (12.75, 5), (15, 8), (15, 12), (1, 12)], [1.75, 1.25, .25, 1, 1, 1.25, 1.75])
    add('truck', 'tray', *rails(0, yielding(truck, *wheel)), ('L', 0, 0, [(9.25, 5.5), (9.25, 10)]), *plates(1, *wheel),
        solid=(*plates(0, *[ease(cut(p, *[grow(w) for w in wheel]), .25) for p in (load, hood)]), *plates(1, *wheel)))
    frame = bend([(4, 10.75), (6, 6.25), (10.5, 6.25), (12, 10.75)], .25)
    add('bike', 'tray', *plates(0, ring(4, 10.75, 3.25), ring(12, 10.75, 3.25)), frame,
        bend([(10.5, 6.25), (9.5, 3.25), (11.5, 3.25)], .25), ('L', 0, 0, [(4.75, 4), (7, 4)]), ('L', 0, 0, [(6, 6.25), (5.75, 4)]))
    sheets = [poly([(8.5, 1), (14, 9), (8.5, 9)], [.25, .5, .25]), poly([(7.5, 3.25), (7.5, 9), (3, 9)], [.25, .25, .5])]
    keel = poly([(1, 10), (15, 10), (12.75, 15), (3.25, 15)], [.5, .5, 2, 2])
    add('sailboat', 'square', *plates(1, *sheets), *shell(0, keel), pivots=[(8, 15), (8, 15)], solid=(*plates(1, *sheets), *plates(0, keel)))
    tube = ease(common(lens(8, 6.5, 8, 10.25, 90), box(0, -4, 16, 11, 0)), .75)
    vane = poly([(10.5, 5.5), (14, 8.5), (14, 12), (10.5, 10)], [0, .75, .5, 0])
    vane = ease(cut(vane, grow(tube)))
    jet = turn(bar((8, 12.25), (8, 16.5), PEN), 45)
    port = turn(disc(8, 5.5, 1.25), 45)
    vanes = [turn(vane, 45), turn(mirror(vane), 45)]
    add('rocket', 'square', *shell(0, turn(tube, 45)), *plates(0, port), *plates(2, *vanes), *plates(1, jet),
        pivots=[(8, 8), (4.5, 11.5), (8, 8)], solid=(*plates(0, cut(turn(tube, 45), port)), *plates(2, *vanes), *plates(1, jet)))
    needle = turn(poly([(8, 3.25), (10, 8), (8, 12.75), (6, 8)], [.25, .5, .25, .5]), 45)
    add('compass', 'disc', ('C', 0, 0, [(8, 8), (7, 0)]), *plates(1, cut(needle, disc(8, 8, .75))),
        solid=(*plates(0, cut(disc(8, 8, 7), needle)), *plates(1, disc(8, 8, .75))))
    boards = [poly([(3, 1.75), (11.75, 1.75), (14.25, 4), (11.75, 6.25), (3, 6.25)], [.75, .5, .5, .5, .75]),
              poly([(13, 7.25), (4.25, 7.25), (1.75, 9.5), (4.25, 11.75), (13, 11.75)], [.75, .5, .5, .5, .75])]
    pole = plates(0, box(7.25, 12.75, 8.75, 15, [.25, .25, .5, .5]))
    add('signpost', 'square', *shell(1, boards[0]), *shell(2, boards[1]), *pole, pivots=[(8, 14), (3, 4), (13, 9.5)],
        solid=(*plates(1, boards[0]), *plates(2, boards[1]), *pole))
    trunk, straps = box(2.5, 4, 13.5, 13.5, 2), [bar((6, 6.75), (6, 10.75)), bar((10, 6.75), (10, 10.75))]
    grip = ('A', 1, 5, [(5.25, 4.5), (5.25, 1), (10.75, 1), (10.75, 4.5)])
    add('luggage', 'upright', *shell(0, trunk), grip, *plates(0, *straps), *feet(5, 11, y0=13), pivots=[(8, 9), (8, 4.25)],
        solid=(*plates(0, cut(trunk, *straps)), grip, *feet(5, 11, y0=13)))
    flukes = [poly([(2.5, 6.5), (4.5, 9.75), (.75, 9.75)], .25), poly([(13.5, 6.5), (15.25, 9.75), (11.5, 9.75)], .25)]
    add('anchor', 'square', ('E', 0, 0, [(8, 3.25), (1.5, 1.5), (0, TAU)]), ('L', 0, 0, [(8, 5), (8, 14)]),
        ('U', 0, 0, circle_arc(8, 8.75, 5.5, 0, 180)), ('L', 0, 0, [(5.75, 7.25), (10.25, 7.25)]), *plates(0, *flukes), pivots=[(8, 3.5)])
    add('traffic-light', 'upright', *shell(0, box(3.5, 1, 12.5, 15, 3)),
        *[('K', i, 0, [(8, y), (1.25, 0)]) for i, y in enumerate((4.5, 8, 11.5), 1)],
        pivots=[(8, 8), (8, 4.5), (8, 8), (8, 11.5)])
    cone = poly([(6.75, 1), (9.25, 1), (12.75, 12.5), (3.25, 12.5)], [.75, .75, .25, .25])
    bands = [bar((0, 4.75), (16, 4.75), AIR, False), bar((0, 8.75), (16, 8.75), AIR, False)]
    add('traffic-cone', 'square', *shell(0, cone), *plates(0, bar((5.75, 5), (10.25, 5)), bar((4.5, 8.75), (11.5, 8.75))),
        ('L', 0, 0, [(1.75, 14.25), (14.25, 14.25)]), solid=(*plates(0, ease(cut(cone, *bands))), ('L', 0, 0, [(1.75, 14.25), (14.25, 14.25)])))
    head = bend([(2.75, 6.25), (2.75, 2.75), (13.25, 2.75), (13.25, 6.25)], [0, 1.25, 1.25, 0])
    pillows = plates(1, box(4.5, 4.5, 7.5, 7, .75), box(8.5, 4.5, 11.5, 7, .75))
    quilt = box(1, 8, 15, 12.75, [1.5, 1.5, .5, .5])
    add('bed', 'square', head, *pillows, *shell(0, quilt), *feet(1.75, 14.25, y0=12), pivots=[(8, 10), (8, 7)],
        solid=(head, *pillows, *plates(0, quilt), *feet(1.75, 14.25, y0=12)))
    fly = poly([(8, 2), (15.25, 14), (.75, 14)], [.75, .75, .75])
    flap = poly([(8, 8), (11.5, 15), (4.5, 15)], [.25, 0, 0])
    add('tent', 'tray', *shell(0, fly), ('G', 0, 0, [(8, 8.25), (5.5, 13)]), ('G', 0, 0, [(8, 8.25), (10.5, 13)]),
        solid=plates(0, ease(cut(fly, flap))))
    roof = poly([(8, 1), (15, 5), (15, 7), (1, 7), (1, 5)], [.75, .75, .25, .25, .75])
    add('bank', 'square', *shell(1, roof), *[('L', 0, 0, [(x, 8.75), (x, 11.75)]) for x in (3.25, 8, 12.75)], ('L', 0, 0, [(1.75, 14.25), (14.25, 14.25)]), pivots=[(8, 12), (8, 6)],
        solid=(*plates(1, cut(roof, disc(8, 4, .75))), *[('L', 0, 0, [(x, 8.75), (x, 11.75)]) for x in (3.25, 8, 12.75)], ('L', 0, 0, [(1.75, 14.25), (14.25, 14.25)])))
    works = poly([(1.25, 1), (4.25, 1), (4.75, 8), (9.75, 5), (9.75, 8), (15, 5), (15, 15), (1, 15)], [.5, .5, .25, .25, .25, .5, 1.5, 1.5])
    panes = [box(x, 10.5, x+1.5, 12, .25) for x in (3.75, 7.25, 10.75)]
    add('factory', 'square', *shell(0, works), *plates(1, *panes), solid=(*plates(0, cut(works, *panes)), *plates(1)))
    ward = poly([(1, 2), (5, 2), (5, 5), (6, 5), (6, 2), (10, 2), (10, 5), (11, 5), (11, 2), (15, 2), (15, 14.75), (1, 14.75)], [.5]*10+[1, 1])
    add('castle', 'square', *shell(0, ward), ('U', 0, 0, chain(line((6.25, 14), (6.25, 11.5)), circle_arc(8, 11.5, 1.75, 180, 360), line((9.75, 11.5), (9.75, 14)))),
        pivots=[(8, 14)], solid=plates(0, ease(cut(ward, box(6.25, 9.75, 9.75, 17, [1.75, 1.75, 0, 0])), .25)))
    air = round_((8, 6.25, 5.25), (9, 11.25, .5), (7, 11.25, .5))
    car_ = box(6, 12.75, 10, 15, [.25, .25, 1, 1])
    seams = [arc(13, 6, 7.5, 154, 204), arc(3, 6, 7.5, -24, 26)]
    add('hot-air-balloon', 'upright', *shell(0, air), *plates(1, car_), pivots=[(8, 7), (8, 11)],
        solid=(*plates(0, cut(air, *seams)), *plates(1, car_)))
    pump = box(1.75, 1, 9.75, 15, [1.75, 1.75, .25, .25])
    hose = bend([(9.5, 8.25), (11.75, 8.25), (11.75, 12.25), (14.25, 12.25), (14.25, 5.5), (12, 3.25)], [0, 1, 1.25, 1.25, .75, 0])
    add('fuel', 'square', *shell(0, pump), hose, *plates(0, bar((2.25, 7), (9.25, 7))), solid=(*plates(0, cut(pump, box(3.5, 2.75, 8, 6.75, .5))), hose))
    sign = turn(box(2.5, 2.5, 13.5, 13.5, 1.75), 45)
    way = ease(join(ribbon(fillet_chain([(5.75, 11), (5.75, 7.5), (9.75, 7.5)], [0, 1.25, 0]), PEN, False), poly([(9, 5), (11.75, 7.5), (9, 10)], .25)))
    add('road-sign', 'square', *shell(0, sign), *plates(1, way), solid=(*plates(0, cut(sign, way)), *plates(1)))


def health(add):
    heart = solid(_heart())
    beat = lambda x0, x1, w: ribbon(fillet_chain([(x0, 7.5), (5.5, 7.5), (7, 4.25), (9, 10.75), (10.5, 7.5), (x1, 7.5)], [0, .75, .75, .75, .75, 0]), w)
    add('heart-pulse', 'square', ('V', 0, 0, _heart()), *plates(1, beat(3.75, 12.25, AIR)), pivots=[(8, 8), (8, 7.5)],
        solid=(*plates(0, ease(cut(heart, beat(-1, 17, AIR)))), *plates(1)))
    capsule = turn(bar((8, -.75), (8, 16.75), 7.5), 45)
    half = lambda y0, y1: turn(ease(common(bar((8, -.75), (8, 16.75), 7.5), box(0, y0, 16, y1, 0))), 45)
    add('pill', 'square', *shell(0, capsule), *plates(0, half(8, 20)), solid=plates(0, half(-4, 7.5), half(8.5, 20)))
    holes = [turn(disc(8+x, 8+y, .5), 45) for x in (-1, 1) for y in (-1, 1)]
    add('bandage', 'square', *shell(0, capsule), *plates(0, *[turn(bar((4.75, 8+k*2.75), (11.25, 8+k*2.75)), 45) for k in (-1, 1)]), *plates(1, *holes),
        solid=(*plates(0, half(-4, 4.75), half(11.25, 20), turn(cut(box(4.25, 5.75, 11.75, 10.25, .25), *[disc(8+x, 8+y, .5) for x in (-1, 1) for y in (-1, 1)]), 45)), *plates(1)))
    kit = box(1, 4.25, 15, 14.5, 2)
    handle = ('A', 1, 5, [(5, 5), (5, 1.5), (11, 1.5), (11, 5)])
    cross = ease(join(bar((5.5, 9.375), (10.5, 9.375), PEN, False), bar((8, 6.875), (8, 11.875), PEN, False)))
    add('first-aid', 'tray', *shell(0, kit), handle, *plates(0, cross), pivots=[(8, 10), (8, 4.5)], solid=(*plates(0, cut(kit, cross)), handle))
    ward = box(2, 1, 14, 15, 1.5)
    plus = ease(join(bar((5.75, 5.5), (10.25, 5.5), PEN, False), bar((8, 3.25), (8, 7.75), PEN, False)))
    door = box(6.25, 10.5, 9.75, 17, [.5, .5, 0, 0])
    add('hospital', 'upright', *shell(0, ward), *plates(1, plus), ('A', 0, 2, [(5.75, 14.25), (5.75, 10), (10.25, 10), (10.25, 14.25)]),
        solid=(*plates(0, ease(cut(ward, plus, door))), *plates(1)))
    crown = ((4.75, 5, 3.75), (11.25, 5, 3.75))
    tooth = round_(crown[0], (*valley(crown[0][:2], 3.75, crown[1][:2], 3.75, 3, -1), -3), crown[1],
                   (10.75, 13.75, 1.25), (8, 11.25, -1), (5.25, 13.75, 1.25))
    add('tooth', 'square', *shell(0, tooth), solid=plates(0, tooth))
    tube = fillet_chain([(1.75, 1.75), (1.75, 8), (8.25, 8), (8.25, 1.75)], [0, 3.25, 3.25, 0])
    cord = fillet_chain([(5, 8), (5, 14.25), (12.25, 14.25), (12.25, 9)], [0, 3, 3, 0])
    add('stethoscope', 'square', ('T', 0, 0, tube), ('T', 0, 0, cord), ('E', 1, 0, [(12.25, 6.75), (2, 2), (0, TAU)]), pivots=[(8, 8), (12.25, 7)])
    strand = fillet_chain([(4, 1.75), (4, 4.5), (12, 11.5), (12, 14.25)], [0, 5, 5, 0])
    add('dna', 'upright', ('T', 0, 0, strand), ('T', 0, 0, [(16-x, y) for x, y in strand]),
        *plates(1, bar((4, 2.5), (12, 2.5)), bar((5, 4.75), (11, 4.75)), bar((5, 11.25), (11, 11.25)), bar((4, 13.5), (12, 13.5))))
    man = [disc(8, 4.5, 1.25), ease(join(bar((4.5, 7.25), (11.5, 7.25), PEN), poly([(6.75, 7), (9.25, 7), (9.5, 9), (10.5, 12), (9.25, 12.5), (8, 10), (6.75, 12.5), (5.5, 12), (6.5, 9)], [0, 0, .5, .5, .5, .25, .5, .5, .5])))]
    add('accessibility', 'disc', ('C', 0, 0, [(8, 8), (7, 0)]), *plates(1, *man), solid=(*plates(0, cut(disc(8, 8, 7), *man)), *plates(1)))
    ear = belt((3.5, 6.5, 0), (8, 6.25, 4.5), (8, 11.75, 2.5), (4.75, 12.5, 0), closed=False)
    add('ear', 'upright', ('T', 0, 0, ear),
        ('T', 1, 0, chain(circle_arc(8, 6.25, 1.75, 180, 360), line((9.75, 6.25), (9.75, 7)), circle_arc(8, 7, 1.75, 0, 90))),
        pivots=[(8, 8), (8, 6.5)])
    bone = ease(join(disc(8, 7, 6), box(4.75, 9, 11.25, 15, [0, 0, .75, .75])), .75)
    sockets = [disc(6, 7.25, 1.5), disc(10, 7.25, 1.5)]
    teeth = [bar((x, 12.75), (x, 17)) for x in (6.75, 9.25)]
    add('skull', 'upright', *shell(0, bone), *plates(1, *sockets), *plates(0, bar((8, 12.25), (8, 14.5))),
        solid=(*plates(0, ease(cut(bone, *sockets, *teeth))), *plates(1)))
    sole, heel = round_((4.5, 3.25, 2.25), (4.25, 6.25, 1.5)), box(2.75, 8.75, 5.75, 11.5, [.25, .25, 1.25, 1.25])
    step = [ease(common(sole, box(0, 0, 9, 7.75, 0))), heel]
    add('footprints', 'square', *plates(1, *step), *plates(2, *[shift(mirror(p), -.25, 3.5) for p in step]), pivots=[(8, 8), (4.25, 8), (11.5, 11)])
    vial = turn(box(5, 4.25, 11, 11.5, [.75, .75, 1.25, 1.25]), 45)
    rod = [turn(ease(join(bar((8, .75), (8, 3.25), PEN, False), bar((5.75, .75), (10.25, .75), PEN))), 45)]
    spike = turn(bar((8, 12.5), (8, 16.75)), 45)
    dose = lambda x: [turn(bar((8, y), (x, y)), 45) for y in (6.5, 9)]
    add('syringe', 'square', *shell(0, vial), *plates(1, *rod), *plates(0, turn(bar((8, 11), (8, 16.75)), 45), *dose(10.25)),
        pivots=[(8, 8), (11, 5)], solid=(*plates(0, ease(cut(vial, *dose(13))), spike), *plates(1, *rod)))


def faces(add):
    ball, eyes = disc(8, 8, 7), [disc(5.5, 6.5, 1), disc(10.5, 6.5, 1)]

    def face(name, mouth, look=eyes, over=()):
        add(name, 'disc', ('C', 0, 0, [(8, 8), (7, 0)]), *plates(0, *look), *plates(1, *mouth), *plates(1, *over), pivots=[(8, 8), (8, 10.5)],
            solid=(*plates(0, cut(ball, *look, *mouth)), *plates(1)))
    grin = arc(8, 8, 3.25, 150, 30, PEN)
    sulk = arc(8, 13, 3.25, 217, 323, PEN)
    lids = [arc(x, 6, 1.25, 160, 20, PEN) for x in (5.5, 10.5)]
    face('smile', [grin])
    face('frown', [sulk])
    face('meh', [bar((5, 10.5), (11, 10.5), PEN)])
    face('laugh', [bowl(8, 9, 3.5, .75)])
    face('wink', [grin], [eyes[0], bar((9.25, 6.5), (12, 6.5), PEN)])
    face('surprised', [disc(8, 11, 1.5)])
    face('sleepy', [disc(8, 11, 1.25)], lids)
    face('angry', [sulk], [bar((8+s*1.25, 7), (8+s*4, 5.5), PEN) for s in (-1, 1)])
    love = lambda x, y: round_((x-1, y, 1), (*valley((x-1, y), 1, (x+1, y), 1, .25, -1), -.25), (x+1, y, 1), (x, y+2, .25))
    face('heart-eyes', [bowl(8, 10.25, 2.5, .5)], [love(5, 5.75), love(11, 5.75)])
    face('star-eyes', [bowl(8, 10.25, 2.5, .5)], [star(5.35, 6.5, 2), star(10.65, 6.5, 2)])
    shades = ease(join(bar((2, 5.5), (14, 5.5), AIR), box(3.25, 5.5, 7.25, 8.5, [0, 0, 1.5, 1.5]), box(8.75, 5.5, 12.75, 8.5, [0, 0, 1.5, 1.5])))
    face('cool', [arc(8, 8.25, 3.25, 140, 40, PEN)], [shades])
    lick = ease(join(bar((4.5, 9.5), (11.5, 9.5), PEN), box(7.5, 9.5, 10.25, 12.5, [0, 0, 1.25, 1.25])))
    face('tongue', [lick])
    cloth, below = box(4.25, 8.5, 11.75, 13, [.75, .75, 2, 2]), common(ball, box(4, 8.5, 12, 16, [.75, .75, 0, 0]))
    folds = [bar((6.5, 10.5), (9.5, 10.5))]
    ties = [bar((1.5, 7.5), (5, 9.25)), bar((14.5, 7.5), (11, 9.25))]
    add('masked', 'disc', ('C', 0, 0, [(8, 8), (7, 0)]), *plates(0, *[disc(x, 5.75, 1) for x in (5.5, 10.5)]), *plates(1, ease(cut(join(cloth, *ties), *folds))),
        pivots=[(8, 8), (8, 10.5)], solid=(*plates(0, ease(cut(ball, disc(5.5, 5.75, 1), disc(10.5, 5.75, 1), grow(box(4, 8.5, 12, 18, [.75, .75, 0, 0]))))), *plates(1, ease(cut(below, *folds)))))
    hem = [(12, 13, 2), (8, 13, 2), (4, 13, 2)]
    nips = [(*valley(a[:2], 2, b[:2], 2, .25, -1), -.25) for a, b in zip(hem, hem[1:])]
    sheet = round_(hem[0], nips[0], hem[1], nips[1], hem[2], (8, 7, 6))
    looks = [bar((x, 5.75), (x, 8.25), PEN) for x in (6, 10)]
    add('ghost', 'upright', *shell(0, sheet), *plates(1, *looks), solid=(*plates(0, cut(sheet, *looks)), *plates(1)))
    act = poly([(2, 1.5), (8, 3), (14, 1.5), (14, 15), (2, 15)], [.75, 5, .75, 5.75, 5.75])
    show = [*[arc(x, 7.5, 1.5, 200, 340, PEN) for x in (5.25, 10.75)], bowl(8, 9.25, 3, .5)]
    add('theater', 'upright', *shell(0, act), *plates(1, *show), solid=(*plates(0, cut(act, *show)), *plates(1)))


def play(add):
    cup = box(4, 1, 12, 10, [.5, .5, 4, 4])
    ears = [bend([(8+s*3.5, 2.75), (8+s*6.25, 2.75), (8+s*6.25, 7), (8+s*3, 7)], [0, .5, 2.25, 0]) for s in (-1, 1)]
    foot = [('L', 0, 0, [(8, 9.5), (8, 14)]), ('L', 0, 0, FOOT)]
    add('trophy', 'square', *shell(0, cup), *ears, *foot, pivots=[(8, 14)], solid=(*plates(0, cut(cup, star(8, 5, 2.25))), *ears, *foot))
    tails = [poly([(8+s*5.75, 1), (8+s*2.25, 1), (8+s*.5, 4), (8+s*3.75, 5.25)], .25) for s in (-1, 1)]
    coin = disc(8, 10.25, 4.75)
    tails = [ease(cut(t, grow(coin))) for t in tails]
    badge = star(8, 10.35, 2.5)
    add('medal', 'upright', *shell(0, coin), *plates(1, *tails), *plates(0, disc(8, 10.25, 1.25)), pivots=[(8, 1), (8, 1)],
        solid=(*plates(0, cut(coin, badge)), *plates(1, *tails)))
    pad = round_((5, 6.25, 3.25), (11, 6.25, 3.25), (12.75, 11.25, 2.25), (8, 13.75, -3), (3.25, 11.25, 2.25))
    keys = [ease(join(bar((4, 7), (7.5, 7), 1.25, False), bar((5.75, 5.25), (5.75, 8.75), 1.25, False))), disc(10.75, 7, 1)]
    add('gamepad', 'tray', *shell(0, pad), *plates(0, keys[0]), *plates(1, keys[1]), pivots=[(8, 8), (10.75, 7)], solid=(*plates(0, cut(pad, *keys)), *plates(1)))
    die, pips = box(1.5, 1.5, 14.5, 14.5, 3), [disc(*p, 1) for p in ((5, 5), (11, 5), (8, 8), (5, 11), (11, 11))]
    add('dice', 'square', *shell(0, die), *plates(1, *pips), solid=(*plates(0, cut(die, *pips)), *plates(1)))
    ball = disc(8, 8, 7)

    def ribs(name, lines, runs):
        add(name, 'disc', ('C', 0, 0, [(8, 8), (7, 0)]), *plates(0, *lines), solid=plates(0, ease(cut(ball, *runs))))
    ribs('basketball', [ease(join(bar((8, 1.5), (8, 14.5)), bar((1.5, 8), (14.5, 8)), arc(.5, 8, 4.5, -56, 56), arc(15.5, 8, 4.5, 124, 236)))],
         [bar((8, -1), (8, 17)), bar((-1, 8), (17, 8)), arc(.5, 8, 4.5, -80, 80), arc(15.5, 8, 4.5, 100, 260)])
    ribs('tennis', [ease(common(arc(x, x, 5.5, a, a+170), disc(8, 8, 6.5))) for x, a in ((1.75, -40), (14.25, 140))], [arc(1.75, 1.75, 5.5, -40, 130), arc(14.25, 14.25, 5.5, 140, 310)])
    skin = turn(ease(lens(8, 8, 9.25, 10.5), 1.5), -45)
    lace = ease(join(bar((4.75, 8), (11.25, 8)), *[bar((x, 6), (x, 10)) for x in (6.5, 9.5)]))
    add('football', 'square', *shell(0, skin), *plates(0, turn(lace, -45)), solid=plates(0, cut(skin, turn(lace, -45))))
    disks = [box(3.5, 3, 6.25, 13, .75), box(9.75, 3, 12.5, 13, .75)]
    ends = [box(1, 5.25, 2.5, 10.75, .5), box(13.5, 5.25, 15, 10.75, .5)]
    add('dumbbell', 'strip', ('L', 0, 0, [(6, 8), (10, 8)]), *plates(1, *disks, *ends))
    horn = poly([(5.25, 4), (12, 10.75), (1, 15)], [.75, .75, .75])
    bits = [disc(8.5, 2.25, 1), disc(13.75, 7.5, 1), disc(13.75, 2.25, 1)]
    add('party', 'square', *shell(0, horn), ('L', 1, 0, [(9.75, 6.25), (11.5, 4.5)]), *plates(1, *bits), pivots=[(2, 14), (9.5, 6.5)],
        solid=(*plates(0, horn), ('L', 1, 0, [(9.75, 6.25), (11.5, 4.5)]), *plates(1, *bits)))
    pent = poly([polar(8, 8, 3, -90+72*i) for i in range(5)], .25)
    seams = [bar(polar(8, 8, 2.5, -90+72*i), polar(8, 8, 6.5, -90+72*i)) for i in range(5)]
    panels = ease(cut(ball, grow(pent), *[bar(polar(8, 8, 2.5, -90+72*i), polar(8, 8, 9, -90+72*i)) for i in range(5)]))
    add('soccer', 'disc', ('C', 0, 0, [(8, 8), (7, 0)]), *plates(0, ease(join(pent, *seams))), solid=plates(0, pent, panels))
    pennant = poly([(9.5, 1), (14.5, 3.75), (9.5, 6.5)], [.25, .5, .25])
    add('golf', 'square', *rails(0, trim(chain(circle_arc(11.75, 12.5, 1.75, -90, 90), line((11.75, 14.25), (4.25, 14.25)), circle_arc(4.25, 12.5, 1.75, 90, 270), line((4.25, 10.75), (11.75, 10.75)), closed=True), grow(box(7.25, 1, 8.75, 12, 0), HALO))),
        ('L', 1, 0, [(8, 1.75), (8, 11.75)]), *plates(1, pennant), pivots=[(8, 13), (8, 12)],
        solid=(*plates(0, ease(cut(box(1.75, 10.5, 14.25, 15, 2.25), grow(box(7.25, 1, 8.75, 12.25, [0, 0, .75, .75]))))), ('L', 1, 0, [(8, 1.75), (8, 11.5)]), *plates(1, pennant)))
    holes = [disc(8.25, 4.5, 1), disc(11.5, 5.25, 1), disc(9.75, 7.75, 1)]
    add('bowling', 'disc', ('C', 0, 0, [(8, 8), (7, 0)]), *plates(1, disc(8.5, 4.75, .75), disc(11, 5.5, .75), disc(9.5, 7.5, .75)), solid=(*plates(0, cut(ball, *holes)), *plates(1)), pivots=[(8, 8), (9.75, 6)])
    face_ = disc(6.75, 6.75, 5.75)
    stem = turn(box(6.75, 14.75-1, 9.25, 17.5, [.25, .25, 1, 1]), -45, (8, 8))
    blade = ease(cut(join(face_, turn(poly([(5, 9), (11, 9), (9.25, 14.25), (6.75, 14.25)], 0), -45)), turn(box(0, 12.75, 16, 30, 0), -45)), .75)
    pong = disc(3.25, 13.25, 1.75)
    blade = ease(cut(blade, grow(pong)))
    add('table-tennis', 'square', *shell(0, blade), *plates(0, stem), *plates(1, pong), pivots=[(8, 8), (3.25, 13.25)], solid=(*plates(0, blade, stem), *plates(1, pong)))
    vest = poly([(3.5, 1), (5.75, 1), (5.75, 4.75), (10.25, 4.75), (10.25, 1), (12.5, 1), (12.5, 5), (14, 7), (14, 15), (2, 15), (2, 7), (3.5, 5)], [.5, .5, 2, 2, .5, .5, 1, 1, .75, .75, 1, 1])
    one = poly([(9, 7.5), (9, 12.75), (7.5, 12.75), (7.5, 9.25), (6.5, 9.5), (6.5, 8.25)], .25)
    add('jersey', 'upright', *shell(0, vest), *plates(1, one), solid=(*plates(0, cut(vest, one)), *plates(1)))
    front = turn(box(6.5, 2, 14, 13.25, 1.25), 10, (10, 8))
    back = turn(box(2, 3, 8.5, 13.5, 1.25), -12, (6, 9))
    pip = turn(poly([(10.25, 5.25), (11.75, 7.625), (10.25, 10), (8.75, 7.625)], .25), 10, (10, 8))
    add('cards', 'square', *rails(1, yielding(back, front)), *shell(0, front), *plates(0, pip), pivots=[(10, 8), (6, 13)],
        solid=(*plates(0, cut(front, pip)), *plates(1, ease(cut(back, grow(front))))))
    tape = box(1, 2.75, 15, 13.25, 1.75)
    reels = box(3.75, 5.25, 12.25, 9.25, 2)
    spool = [disc(5.75, 7.25, .75), disc(10.25, 7.25, .75)]
    skirt = poly([(5, 11.25), (11, 11.25), (12, 15), (4, 15)], [.25, .25, 0, 0])
    add('cassette', 'tray', *shell(0, tape), *plates(1, *[ring(x, 7, 1.75) for x in (5.5, 10.5)]), *plates(0, ribbon(fillet_chain([(4.25, 12.5), (5.25, 10.5), (10.75, 10.5), (11.75, 12.5)], [0, .75, .75, 0]))), pivots=[(8, 8), (8, 6.75)],
        solid=(*plates(0, ease(cut(tape, reels, skirt))), *plates(1, *spool)))
    top = poly([(3.25, 1), (5, 1), (5, 2.75), (7, 2.75), (7, 1), (9, 1), (9, 2.75), (11, 2.75), (11, 1), (12.75, 1), (12.75, 5.5), (3.25, 5.5)], [.25]*10+[.75, .75])
    body = poly([(5, 6.5), (11, 6.5), (11.75, 11.75), (4.25, 11.75)], .25)
    add('chess', 'upright', *plates(1, top), *[('L', 0, 0, [(5.5, 6), (5, 12)]), ('L', 0, 0, [(10.5, 6), (11, 12)])], *plates(0, box(2, 12, 14, 15, .75)),
        pivots=[(8, 15), (8, 6)], solid=(*plates(1, top), *plates(0, body, box(2, 12.75, 14, 15, .75))))
    slip = ease(cut(box(1, 3, 15, 13, 1.5), disc(1, 8, 1.75), disc(15, 8, 1.75)), .25)
    stub = [bar((10.25, y), (10.25, y+1.5)) for y in (5.25, 9.25)]
    add('ticket', 'tray', *shell(0, slip), *plates(0, *stub), solid=plates(0, cut(slip, *stub)))


def objects(add):
    bulb = round_((8, 6.25, 5.25), (9.75, 11, .75), (6.25, 11, .75))
    socket = ('L', 0, 0, [(6.75, 14.25), (9.25, 14.25)])
    add('light-bulb', 'upright', *shell(0, bulb), socket, solid=(*plates(0, cut(bulb, arc(8, 6.25, 2.75, 180, 262))), socket))
    caps = [('L', 0, 0, [(3.75, y), (12.25, y)]) for y in (1.75, 14.25)]
    glass = poly([(4, 1.5), (12, 1.5), (12, 4.5), (9.25, 8), (12, 11.5), (12, 14.5), (4, 14.5), (4, 11.5), (6.75, 8), (4, 4.5)], [.25, .25, 1.5, .5, 1.5, .25, .25, 1.5, .5, 1.5])
    sand = [poly([(4, 3.5), (12, 3.5), (12, 4.5), (9.25, 8), (12, 11.5), (12, 12.5), (4, 12.5), (4, 11.5), (6.75, 8), (4, 4.5)], [.25, .25, 1, .25, 1, .25, .25, 1, .25, 1])]
    pile = poly([(8, 10.75), (9.75, 13.5), (6.25, 13.5)], .25)
    add('hourglass', 'upright', *shell(0, glass), *caps, *plates(1, pile), pivots=[(8, 8), (8, 12)], solid=(*plates(0, *sand), *caps))
    lugs = [('L', 1, 0, [(1.75, 4), (4, 1.75)]), ('L', 1, 0, [(14.25, 4), (12, 1.75)])]
    dial = disc(8, 8.75, 6.25)
    hands = ribbon(fillet_chain([(8, 5.5), (8, 8.75), (10.5, 10)], [0, 1, 0]), PEN)
    add('alarm-clock', 'square', *shell(0, dial), *plates(0, hands), *lugs, pivots=[(8, 8.75), (8, 8.75)], solid=(*plates(0, cut(dial, hands)), *lugs))
    case = disc(8, 8, 4.75)
    strap = ease(cut(poly([(5.25, 1), (10.75, 1), (11.25, 8), (4.75, 8)], [.75, .75, 0, 0]), grow(case)))
    straps = [strap, turn(strap, 180)]
    tick = ribbon(fillet_chain([(8, 5.25), (8, 8), (9.75, 9)], [0, .75, 0]))
    add('watch', 'upright', *shell(0, case), *plates(1, tick), *plates(0, *straps), solid=(*plates(0, cut(case, tick), *straps), *plates(1)))
    add('glasses', 'strip', ('C', 0, 0, [(4.25, 9.5), (3.25, 0)]), ('C', 0, 0, [(11.75, 9.5), (3.25, 0)]),
        ('U', 0, 0, circle_arc(8, 9.75, 1.25, 200, 340)), ('L', 0, 0, [(1.75, 8.75), (3.25, 3.75)]), ('L', 0, 0, [(14.25, 8.75), (12.75, 3.75)]))
    bow = ribbon(chain(line((4.75, 3.25), (4.75, 10.75)), circle_arc(8, 10.75, 3.25, 180, 0), line((11.25, 10.75), (11.25, 3.25))), 3.5, False)
    bow = turn(ease(bow), 45)
    joints = [bar((2, 6), (7.25, 6), AIR, False), bar((8.75, 6), (14, 6), AIR, False)]
    joints = [turn(j, 45) for j in joints]
    sparks = [turn(bar((x, 0), (x, 2)), 45) for x in (6.75, 9.25)]
    add('magnet', 'square', *shell(0, bow), *plates(0, *[turn(bar((x-1.25, 6), (x+1.25, 6)), 45) for x in (4.75, 11.25)]), *plates(1, *sparks), pivots=[(5, 11), (12, 4)],
        solid=(*plates(0, ease(cut(bow, *joints))), *plates(1, *sparks)))
    jar = poly([(5.5, 1.5), (10.5, 1.5), (10.5, 6), (14.75, 15), (1.25, 15), (5.5, 6)], [.25, .25, .5, 1.75, 1.75, .5])
    lip = ('L', 0, 0, [(4.75, 1.75), (11.25, 1.75)])
    add('flask', 'square', *shell(0, jar), lip, *plates(1, bar((4, 9.75), (12, 9.75)), disc(9.25, 12, .75)), pivots=[(8, 14), (8, 14)],
        solid=(*plates(0, ease(cut(jar, box(0, -2, 16, 3.5, 0), disc(8, 11, .75), disc(5.75, 12, .75)))), lip))
    maul, shaft = turn(box(3, 2.25, 13, 6.75, 1.25), 45), turn(box(7, 7.75, 9, 17, [.25, .25, 1, 1]), 45)
    band = turn(bar((10, 0), (10, 9), AIR, False), 45)
    add('hammer', 'square', *shell(0, maul), *plates(0, shaft), pivots=[(2.25, 13.75)], solid=plates(0, ease(cut(maul, band)), shaft))
    stick = turn(box(.75, 5.25, 15.25, 10.75, 1), -45)
    marks = [(i, x) for i, x in ((1, 4.5), (2, 8), (3, 11.5))]
    add('ruler', 'square', *shell(0, stick), *[r for i, x in marks for r in plates(i, turn(bar((x, 6), (x, 8)), -45))], pivots=[(8, 8)]*4,
        solid=(*plates(0, ease(cut(stick, *[turn(bar((x, 3), (x, 8)), -45) for _, x in marks]))), *plates(1), *plates(2), *plates(3)))
    add('scale', 'square', ('L', 0, 0, [(8, 1.75), (8, 14)]), ('L', 0, 0, FOOT), ('L', 1, 0, [(2.5, 3.75), (13.5, 3.75)]),
        *plates(1, *[ease(join(bowl(cx, 9.75, 2.75, .5), bar((cx-.25, 3.5), (cx-2, 10.5)), bar((cx+.25, 3.5), (cx+2, 10.5)))) for cx in (3.75, 12.25)]), pivots=[(8, 14), (8, 3.75)])
    seat = poly([(1, 6), (4.25, 6), (4.25, 9), (11.75, 9), (11.75, 6), (15, 6), (15, 13), (1, 13)], [1.25, 1.25, .25, .25, 1.25, 1.25, 1, 1])
    add('armchair', 'tray', *shell(0, seat), ('A', 0, 8, [(3, 6.5), (3, 2), (13, 2), (13, 6.5)]), *feet(3.25, 12.75, y0=12.5),
        solid=(*plates(0, seat, box(5.25, 2, 10.75, 8, [2, 2, .25, .25])), *feet(3.25, 12.75, y0=12.5)))
    shade = poly([(5, 1), (11, 1), (13.75, 8), (2.25, 8)], [.75, .75, .75, .75])
    add('lamp', 'upright', *shell(1, shade), ('L', 0, 0, [(8, 7.75), (8, 14)]), ('L', 0, 0, [(4.75, 14.25), (11.25, 14.25)]), pivots=[(8, 14), (8, 8)],
        solid=(*plates(1, shade), *plates(0, box(7.25, 9, 8.75, 12.5, .25), box(4, 13.5, 12, 15, .5))))
    set_ = box(1, 4.5, 15, 14.75, 2.25)
    aerial = bend([(5, 1.75), (8, 4.75), (11, 1.75)], .25, 1)
    dials = [disc(12, 8, .75), disc(12, 11, .75)]
    add('tv', 'square', *shell(0, set_), aerial, *plates(0, *dials), pivots=[(8, 10), (8, 4.75)],
        solid=(*plates(0, cut(set_, box(3, 6.5, 10, 12.75, 1), *dials)), aerial))
    wireless = box(1, 5, 15, 14.75, 1.75)
    cone_, slots = disc(5.25, 9.875, 2.25), [bar((9.5, 8.5), (12.5, 8.5)), bar((9.5, 11.25), (12.5, 11.25))]
    add('radio', 'square', *shell(0, wireless), ('L', 1, 0, [(4.25, 5.25), (12, 1.75)]), *plates(0, ring(5.5, 9.875, 2), *slots), pivots=[(8, 10), (4.25, 5.25)],
        solid=(*plates(0, cut(wireless, cone_, *slots), disc(5.25, 9.875, 1)), ('L', 1, 0, [(4.25, 5.25), (12, 1.75)])))
    whole = poly([(1, 4.75), (5.5, 4.75), (12.25, 1.5), (12.25, 13), (5.5, 9.75), (1, 9.75)], [2, .25, .75, .75, .25, 2])
    mouth = [box(1, 4.75, 5, 9.75, [2, .25, .25, 2]), poly([(6, 4.5), (12.25, 1.5), (12.25, 13), (6, 10)], [.25, .75, .75, .25])]
    grip = box(2.75, 10.75, 6, 15, [.25, .25, 1, 1])
    voice = ('L', 1, 0, [(14.25, 6), (14.25, 8.5)])
    add('megaphone', 'square', *shell(0, whole), *plates(0, bar((5.5, 5.25), (5.5, 9.25)), grip), voice, pivots=[(4, 8), (12, 7.25)], solid=(*plates(0, *mouth, grip), voice))
    board = poly([(8, 1.75), (15.25, 5.5), (8, 9.25), (.75, 5.5)], [.75, .5, .75, .5])
    robe = ease(cut(poly([(3.25, 6), (12.75, 6), (12.75, 13.75), (3.25, 13.75)], [0, 0, 2.25, 2.25]), grow(board)))
    tassel = ('L', 1, 0, [(14.25, 5.75), (14.25, 11)])
    add('graduation-cap', 'tray', *shell(0, board), ('A', 0, 8, [(3.25, 7.75), (3.25, 13.75), (12.75, 13.75), (12.75, 7.75)]), tassel, pivots=[(8, 8), (14.25, 6)],
        solid=(*plates(0, board, robe), tassel))
    tee = poly([(5.25, 1.5), (8, 4), (10.75, 1.5), (15.25, 4), (13.75, 8.25), (12, 7.5), (12, 14.5), (4, 14.5), (4, 7.5), (2.25, 8.25), (.75, 4)],
               [.5, 2, .5, .75, .5, .25, .75, .75, .25, .5, .75])
    add('shirt', 'square', *shell(0, tee), solid=plates(0, tee))
    sack = box(2.25, 3, 13.75, 15, [4.5, 4.5, 1.5, 1.5])
    loop = ('A', 1, 5, [(5.75, 3.75), (5.75, 1), (10.25, 1), (10.25, 3.75)])
    pocket = fillet_chain([(5, 17), (5, 9.75), (11, 9.75), (11, 17)], [0, 1.25, 1.25, 0])
    tag = bar((6.25, 6.5), (9.75, 6.5))
    add('backpack', 'upright', *shell(0, sack), loop, *plates(0, ribbon(fillet_chain([(5, 14), (5, 9.75), (11, 9.75), (11, 14)], [0, 1.25, 1.25, 0])), tag), pivots=[(8, 9), (8, 3.5)],
        solid=(*plates(0, ease(cut(sack, ribbon(pocket), tag))), loop))
    buoy = cut(disc(8, 8, 7), disc(8, 8, 3))
    ropes = [bar(polar(8, 8, 2, a), polar(8, 8, 9, a)) for a in (45, 135, 225, 315)]
    add('lifebuoy', 'disc', ('C', 0, 0, [(8, 8), (7, 0)]), ('E', 0, 0, [(8, 8), (3, 3), (0, TAU)]), *plates(0, *[bar(polar(8, 8, 3.25, a), polar(8, 8, 6.5, a)) for a in (45, 135, 225, 315)]),
        solid=plates(0, ease(cut(buoy, *ropes))))
    nap, hold = box(1, 1, 12.25, 6, 1), box(5.75, 11, 8.75, 15, [.25, .25, 1, 1])
    crank = bend([(12, 3.5), (14.25, 3.5), (14.25, 8.25), (7.25, 8.25), (7.25, 11.5)], [0, .75, .75, .75, 0])
    add('paint-roller', 'square', *shell(0, nap), crank, *plates(0, hold), pivots=[(7, 14)], solid=(*plates(0, nap, hold), crank))
    cover, title = box(2, 1, 14, 15, 1.75), bar((6, 5), (10, 5))
    add('book', 'upright', *shell(0, cover), *plates(0, bar((2.5, 11.25), (13.5, 11.25))), *plates(1, title),
        solid=(*plates(0, cut(box(2, 1, 14, 10.75, [1.75, 1.75, .25, .25]), title), box(2, 11.75, 14, 15, [.25, .25, 1.5, 1.5])), *plates(1)))
    pad_, rings = box(2.75, 1, 14.25, 15, 1.25), [bar((1, y), (4.5, y), PEN) for y in (4.5, 8, 11.5)]
    label = bar((7.25, 4.75), (11, 4.75))
    add('notebook', 'square', *shell(0, pad_), *plates(1, *[bar((1, y), (4, y), PEN) for y in (4.5, 8, 11.5)]), *plates(0, label), pivots=[(8, 8), (2.5, 8)],
        solid=(*plates(0, ease(cut(pad_, label, *[grow(r, .75) for r in rings]))), *plates(1, *rings)))
    machine = box(2.5, 1, 13.5, 15, 1.75)
    screen = box(4.75, 3.25, 11.25, 6, .5)
    keys = [box(x, y, x+1.5, y+1.5, .25) for x in (4.75, 7.25, 9.75) for y in (8, 11)]
    add('calculator', 'upright', *shell(0, machine), *plates(0, screen), *plates(1, *keys), solid=(*plates(0, cut(machine, screen, *keys)), *plates(1)))
    flap = poly([(3, 6.5), (1, 3), (6, 3), (7.5, 6.5)], [.25, .5, .5, .25])
    crate = box(2.25, 7.5, 13.75, 15, [.25, .25, 1.5, 1.5])
    add('box-open', 'square', *plates(1, flap, mirror(flap)), *shell(0, crate), *plates(0, bar((8, 8), (8, 11))), pivots=[(8, 12), (8, 7)],
        solid=(*plates(1, flap, mirror(flap)), *plates(0, ease(cut(crate, bar((8, 6), (8, 11)))))))
    # The hook turns into its neck on a circle that touches both.
    lean = degrees(acos(1/3.25))
    neck = 4+3.25*sin(acos(1/3.25))
    hook = chain(circle_arc(8, 4, 2.25, 190, 360+lean), circle_arc(9, neck, 1, 180+lean, 180), line((8, neck), (8, 7.75)))
    add('hanger', 'tray', ('U', 0, 0, hook),
        ('U', 0, 0, fillet_chain([(8, 7.75), (14.75, 13.25), (1.25, 13.25)], [0.75, 1, 1], True)))
    rows = [(2.5, ((1, 7.5), (8.5, 15))), (6.5, ((1, 4), (5, 11), (12, 15))), (10.5, ((1, 7.5), (8.5, 15)))]
    wall = box(1, 2.5, 15, 13.5, 1)
    mortar = [bar((1.5, y), (14.5, y)) for y in (6.25, 9.75)] + [bar((x, y), (x, y+3.5)) for x, y in ((8, 2.75), (5, 6.25), (11, 6.25), (8, 9.75))]
    add('bricks', 'tray', *shell(0, wall), *plates(0, ease(join(*mortar), .25)),
        solid=[r for y, xs in rows for a, b in xs for r in plates(0, box(a, y, b, y+3, .5))])
    gable = poly([(8, 1), (15, 4.5), (15, 15), (1, 15), (1, 4.5)], [.75, 1, .75, .75, 1])
    bay = box(4, 6.75, 12, 17, [.5, .5, 0, 0])
    add('garage', 'square', ('A', 0, 4, [(1, 15), (1, 4.75), (8, 1.25), (15, 4.75), (15, 15)]), *plates(1, *[bar((4.5, y), (11.5, y), PEN) for y in (8.25, 11.25, 14.25)]),
        solid=(*plates(0, ease(cut(gable, bay))), *plates(1, *[box(5, y, 11, y+1.75, .25) for y in (7.75, 10.5, 13.25)])))
    orb = disc(8, 6.75, 5.75)
    plinth = ease(cut(box(3, 10, 13, 15, [0, 0, 1, 1]), grow(orb)))
    glint = poly([polar(8, 6.75, 3 if i % 2 == 0 else 1.1, -90+45*i) for i in range(8)], .25)
    add('crystal-ball', 'upright', *shell(0, orb), *plates(1, glint), *plates(0, plinth), pivots=[(8, 13), (8, 6.75)], solid=(*plates(0, cut(orb, glint), plinth), *plates(1)))
    brush = poly([(6.75, 1), (9.25, 1), (9.25, 5), (13, 5), (13, 8), (3, 8), (3, 5), (6.75, 5)], [1.25, 1.25, .5, .75, .25, .25, .75, .5])
    hair = poly([(3, 9), (13, 9), (13.75, 15), (2.25, 15)], [.25, .25, .5, .5])
    add('brush', 'upright', *shell(0, poly([(6.25, 1), (9.75, 1), (9.75, 5), (13, 5), (13, 9), (3, 9), (3, 5), (6.25, 5)], [1.5, 1.5, .5, 1, .25, .25, 1, .5])), ('A', 0, 2, [(3, 8.5), (2, 15), (14, 15), (13, 8.5)]), *plates(1, *[bar((x, 11.5), (x, 14.5)) for x in (6.5, 9.5)]),
        pivots=[(8, 2), (8, 12)], solid=(*plates(0, brush, ease(cut(hair, *[bar((x, 11.5), (x, 18)) for x in (6.25, 9.75)]))), *plates(1)))
    pail = poly([(2.5, 7.25), (13.5, 7.25), (12.25, 15), (3.75, 15)], [.25, .25, 1.5, 1.5])
    lift = ('U', 1, 0, circle_arc(8, 5.75, 4, 180, 360))
    add('bucket', 'upright', ('L', 0, 0, [(2.5, 6), (13.5, 6)]), ('A', 0, 5, [(2.75, 6), (3.75, 15), (12.25, 15), (13.25, 6)]), lift, pivots=[(8, 10), (8, 5.5)],
        solid=(('L', 0, 0, [(2.5, 5.5), (13.5, 5.5)]), *plates(0, pail), lift))
    add('ladder', 'upright', ('L', 0, 0, [(4.25, 1.75), (4.25, 14.25)]), ('L', 0, 0, [(11.75, 1.75), (11.75, 14.25)]), *[('L', 1, 0, [(4.25, y), (11.75, y)]) for y in (4, 8, 12)])
    torch = poly([(3.75, 1), (12.25, 1), (12.25, 3), (10.75, 6.5), (5.25, 6.5), (3.75, 3)], [.5, .5, 1, .25, .25, 1])
    barrel = box(5.25, 7.5, 10.75, 15, [.25, .25, 1.25, 1.25])
    knob = bar((8, 9), (8, 11.25))
    add('flashlight', 'upright', *shell(0, poly([(3.5, 1), (12.5, 1), (12.5, 3), (11, 7), (5, 7), (3.5, 3)], [.75, .75, 1, .25, .25, 1])), ('A', 0, 4, [(5, 6.5), (5, 15), (11, 15), (11, 6.5)]), *plates(1, knob),
        solid=(*plates(0, torch, cut(barrel, knob)), *plates(1)))
    scope = round_((4.25, 11.25, 3.25), (4.75, 2.5, 1.5), (6, 2.5, 1.5))
    pair = ease(join(scope, mirror(scope), box(6.5, 5.5, 9.5, 9, 0)), .25)
    lenses = [disc(4.25, 11.25, 1), disc(11.75, 11.25, 1)]
    add('binoculars', 'square', *shell(0, pair), *plates(1, *lenses), solid=(*plates(0, cut(pair, *[grow(p, .5) for p in lenses])), *plates(1)))
    tank = box(5.5, 6, 13, 15, [3, 3, 1, 1])
    valve = [('L', 0, 0, [(9.25, 1.75), (9.25, 5.5)]), ('L', 1, 0, [(6.75, 1.75), (12.75, 1.75)]), bend([(9.25, 4), (2.5, 4), (2.5, 8)], [0, 2, 0])]
    nozzle = poly([(2, 7.5), (3, 7.5), (4, 11), (1, 11)], [.25, .25, .5, .5])
    add('extinguisher', 'upright', *shell(0, tank), *valve, *plates(0, nozzle, bar((6, 11), (12.5, 11))), pivots=[(9.25, 10), (9.25, 1.75)],
        solid=(*plates(0, box(5.5, 6, 13, 10.5, [3, 3, .25, .25]), box(5.5, 11.5, 13, 15, [.25, .25, 1, 1]), nozzle), *valve))
    lego = ease(join(box(1, 5.25, 15, 14.25, 1.25), box(3, 2.25, 7, 7, [.5, .5, 0, 0]), box(9, 2.25, 13, 7, [.5, .5, 0, 0])))
    add('toy-brick', 'square', *shell(0, box(1, 5, 15, 14.25, 1.25)), *plates(0, box(3, 2.25, 6.75, 6.25, [.75, .75, .25, .25]), box(9.25, 2.25, 13, 6.25, [.75, .75, .25, .25])), solid=plates(0, lego))
    wax = box(5, 6.75, 11, 12.5, [1, 1, .25, .25])
    add('candle', 'upright', *plates(1, drop(8, 4, 1.75, 1, .25)), *shell(0, box(4.75, 7.25, 11.25, 15, [1, 1, .25, .25])), ('L', 0, 0, [(2.75, 14.25), (13.25, 14.25)]), pivots=[(8, 14), (8, 6)],
        solid=(*plates(1, drop(8, 4, 1.75, 1, .25)), *plates(0, wax), ('L', 0, 0, [(2.75, 14.25), (13.25, 14.25)])))
    add('door', 'upright', *rails(0, [fillet_chain([(3.75, 14.25), (3.75, 1.75), (12.25, 1.75), (12.25, 14.25)], [0, 1, 1, 0])]), ('L', 0, 0, [(1.75, 14.25), (14.25, 14.25)]), *plates(1, disc(9.75, 8, 1)), pivots=[(8, 8), (9.75, 8)],
        solid=(*plates(0, cut(box(3, 1, 13, 12.5, [1.75, 1.75, .25, .25]), disc(10.25, 7.5, 1))), *plates(1), ('L', 0, 0, [(1.75, 14.25), (14.25, 14.25)])))
    gong = dome(8, 11.75, 6.5, .5)
    add('service-bell', 'tray', *shell(0, gong), ('L', 0, 0, [(1.75, 14), (14.25, 14)]), ('L', 1, 0, [(8, 3.25), (8, 5.5)]), ('L', 1, 0, [(6.5, 2.75), (9.5, 2.75)]), pivots=[(8, 13), (8, 5)],
        solid=(*plates(0, dome(8, 12.25, 6.5, .5)), ('L', 0, 0, [(1.75, 14), (14.25, 14)]), ('L', 1, 0, [(8, 3.25), (8, 5.75)]), ('L', 1, 0, [(6.5, 2.75), (9.5, 2.75)])))


def devices(add):
    """Joined to the older groups: Interface and State."""
    cell, pole = box(1, 3.75, 13, 12.25, 2), plates(0, box(14, 6.25, 15, 9.75, [.25, .5, .5, .25]))
    def charge(name, x1):
        level = box(3.5, 6.25, x1, 9.75, .5)
        add(name, 'strip', *shell(0, cell), *pole, *plates(1, level), pivots=[(8, 8), (3.5, 8)],
            solid=(*plates(0, cell if x1 > 8 else cut(cell, box(3, 5.75, x1, 10.25, .5))), *pole, *plates(1)))
    charge('battery', 10.5)
    charge('battery-low', 5.5)
    socket = box(3, 5, 13, 11.5, [.75, .75, 4, 4])
    prongs = [('L', 0, 0, [(x, 1.75), (x, 5.5)]) for x in (5.75, 10.25)]
    add('plug', 'upright', *shell(0, socket), *prongs, ('L', 0, 0, [(8, 11), (8, 14.25)]), pivots=[(8, 14)], solid=(*plates(0, socket), *prongs, ('L', 0, 0, [(8, 11), (8, 14.25)])))
    shell_, wheel = box(3.25, 1, 12.75, 15, 4.5), bar((8, 3.75), (8, 6.75), PEN)
    add('mouse', 'upright', *shell(0, shell_), *plates(1, wheel), pivots=[(8, 8), (8, 5)], solid=(*plates(0, cut(shell_, wheel)), *plates(1)))
    cabinet = box(2.75, 1, 13.25, 15, 1.75)
    add('speaker', 'upright', *shell(0, cabinet), *plates(0, disc(8, 4.5, 1)), *plates(1, ring(8, 9.75, 2.75, PEN)), pivots=[(8, 8), (8, 9.75)],
        solid=(*plates(0, cut(cabinet, disc(8, 4.25, 1), disc(8, 9.75, 3.25))), *plates(1, disc(8, 9.75, 1.5))))
    add('fingerprint', 'square', ('U', 0, 0, circle_arc(8, 8, 6.25, 160, 380)),
        ('U', 1, 0, chain(line((4.5, 12.75), (4.5, 8)), circle_arc(8, 8, 3.5, 180, 360), line((11.5, 8), (11.5, 11.5)))), ('L', 2, 0, [(8, 8), (8, 14.25)]))
    add('scan', 'square', *CORNER_MARKS, ('L', 1, 0, [(4.25, 8), (11.75, 8)]))
    add('face-id', 'square', *CORNER_MARKS, ('K', 1, 0, [(5.5, 6), (1, 0)]), ('K', 1, 0, [(10.5, 6), (1, 0)]), *plates(1, arc(8, 8, 3.25, 145, 35, PEN)))
    add('password', 'strip', *shell(0, box(1, 3.5, 15, 12.5, 2)), *[('K', i, 0, [(x, 8), (1, 0)]) for i, x in ((1, 4.75), (2, 8), (3, 11.25))])
    page = box(1.5, 2.25, 14.5, 15, 2.25)
    pegs = [('L', 0, 0, [(x, 1.75), (x, 3.5)]) for x in (5.25, 10.75)]
    sheet = box(1.5, 7, 14.5, 15, [.25, .25, 2.25, 2.25])
    head = box(1.5, 2.25, 14.5, 6, [2.25, 2.25, .25, .25])
    plus = ease(join(bar((5.75, 10.5), (10.25, 10.5), PEN, False), bar((8, 8.25), (8, 12.75), PEN, False)))
    marks = {'calendar-plus': plus, 'calendar-check': ribbon(fillet_chain([(5.9, 10.6), (7.4, 12.1), (10.4, 9.1)], [0, .75, 0]), PEN),
             'calendar-minus': bar((5.5, 10.5), (10.5, 10.5), PEN)}
    for name, mark in marks.items():
        add(name, 'square', *shell(0, page), *plates(0, box(1.5, 2.25, 14.5, 6.25, [2.25, 2.25, .25, .25])), *pegs, *plates(1, mark), pivots=[(8, 8), (8, 10.5)],
            solid=(*plates(0, head, cut(sheet, mark)), *pegs, *plates(1)))


def draw(add):
    travel(add)
    health(add)
    faces(add)
    play(add)
    objects(add)
    devices(add)
