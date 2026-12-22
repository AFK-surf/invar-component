"""Travel, Health, Faces, Play and Objects on the 16-unit grid.

The measures are those of Commerce and Nature: a pen of 1.5 for every
line and 1 of air, between two plates or cut out of one. Vehicles
face the reader and tools lean on the diagonal.
"""
from math import acos, degrees, dist, sin

from icon_cut import (AIR, HALO, PEN, almond, apart, arc, bar, box, common, cut, disc, ease, grow, join, mirror, pen, plates, poly, rail, ring,
                      rails, ribbon, round_, shell, shift, solid, trim, turn)
from icon_geom import belt, chain, circle_arc, fillet_chain, line, polar, valley

from .shard_a_nav_edit import _heart
from .shard_e_world import TAU, bend, bowl, dome, drop, spark, star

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


def moored(shape, *bodies):
    """The pen line of a part that is fixed to another: it ends inside the
    other's wall, so the two are one object. A gap says they are not. Half the
    lightest pen deep, or its round end looks out on the inside."""
    runs = [rail(loop, True) for loop in ease(grow(shape, -PEN/2), .5)]
    for body in bodies:
        runs = [r for run in runs for r in trim(run, grow(body, -.5))]
    return runs


def behind(shape, *fronts):
    """The filled part that others stand before: a slit keeps the two readable."""
    return apart(ease(cut(shape, *[grow(f) for f in fronts]), .25))


def engraved(plate, *marks, w=AIR):
    """A filled plate with the lines and dots of its outline cut out of it."""
    tools = []
    for kind, _, _, pts in marks:
        if kind in 'KC':
            tools.append(disc(*pts[0], pts[1][0]))
        elif kind in 'LG':
            for p, q in zip(pts, pts[1:]):
                u = (q[0]-p[0])/dist(p, q)*w/2, (q[1]-p[1])/dist(p, q)*w/2
                tools.append(bar((p[0]-u[0], p[1]-u[1]), (q[0]+u[0], q[1]+u[1]), w))
        else:
            tools.append(ribbon(pts, w))
    return apart(ease(cut(plate, *tools), .25))


def rim(part, pts, radii):
    """The pen line along the inside of a polygon, as one closed line. The wall of
    a shell swings round a hollow corner in an arc wider than the pen, which reads
    as a hump; here the line turns there as sharply as it does anywhere else."""
    w, n, edges = PEN/2, len(pts), []
    for (x, y), (u, v) in zip(pts, pts[1:]+pts[:1]):
        d = dist((x, y), (u, v))
        u, v = (u-x)/d, (v-y)/d
        edges.append((u, v, x-w*v, y+w*u))
    axis, bends = [], []
    for i, r in enumerate(radii):
        (a, b, x, y), (c, d, u, v) = edges[i-1], edges[i]
        cross = a*d-b*c
        t = ((u-x)*d-(v-y)*c)/cross
        axis.append((x+t*a, y+t*b))
        bends.append(max(.25, r-w) if cross > 0 else r)
    return 'U', part, 0, fillet_chain(axis, bends, True)


def feet(*xs, y0=12.25, y1=14.25):
    return [('L', 0, 0, [(x, y0), (x, y1)]) for x in xs]


def travel(add):

    def car(name, top, y, *sign):
        # y is the bonnet. The line under the glass runs on in its wall, and the lamps stand in the middle of the white below.
        body = ease(join(box(1, y, 15, 13.25, [1.5, 1.5, 1, 1]), poly([(2.75, y+2.5), (4.5, top), (11.5, top), (13.25, y+2.5)], [0, 1.5, 1.5, 0])), .25)
        glass = poly([(4.75, y+.5), (5.5, top+1.5), (10.5, top+1.5), (11.25, y+.5)], [.5, .5, .5, .5])
        lamps = [bar((x-.875, y/2+6.625), (x+.875, y/2+6.625)) for x in (4.625, 11.375)]
        # A wheel begins low in the bumper, so that nothing of it is seen above when the body sinks.
        wheels = feet(3.25, 12.75, y0=13.2)
        # The wheels stand on the ground (part 0), the body rides on its springs above them (part 1).
        add(name, 'square', *wheels, *shell(1, body), *plates(1, box(2.25, y, 13.75, y+1.5, .25), *sign, *lamps),
            solid=(*wheels, *plates(1, cut(ease(join(body, *sign), .25), glass, *lamps))))
    car('car', 2, 6.5)
    car('taxi', 3.5, 7, bar((6.25, 1.75), (9.75, 1.75), PEN))

    def coach(name, body, glass, marks, extra, legs, ride=0):
        # `ride` is the part of the body: 1 when it has springs under it.
        add(name, 'upright', *legs, *shell(ride, body), *plates(ride, *extra), *plates(1, *marks),
            solid=(*legs, *plates(ride, cut(body, *glass, *marks)), *plates(ride, *extra[1:]), *plates(1)))
    lamps = [disc(x, 10, .75) for x in (6, 10)]
    coach('bus', box(3, 1, 13, 13, 2), [box(4.25, 2.75, 11.75, 7.75, .75)], lamps,
          [bar((3.5, 7.75), (12.5, 7.75)), bar((1.5, 4), (1.5, 7)), bar((14.5, 4), (14.5, 7))], feet(5.25, 10.75, y0=12.9), 1)
    splay = [('L', 0, 0, [(5, 12.5), (3.75, 14.25)]), ('L', 0, 0, [(11, 12.5), (12.25, 14.25)])]
    lights = [disc(5.75, 9.5, .75), disc(10.25, 9.5, .75)]
    cab = poly([(3.5, 1), (12.5, 1), (13.75, 12.75), (2.25, 12.75)], [3, 3, 2.5, 2.5])
    coach('train', cab, [poly([(5, 3.25), (11, 3.25), (11.75, 7.75), (4.25, 7.75)], [1, 1, .75, .75])], lights,
          [bar((3, 7), (13, 7))], splay)
    wire = [bar((3.25, 7.75), (12.75, 7.75)), bar((4.5, 1.5), (11.5, 1.5))]
    add('tram', 'upright', *shell(0, box(3, 3.5, 13, 13, 2)), *plates(0, *wire), *plates(1, disc(8, 10, .75)), *splay,
        solid=(*plates(0, cut(box(3, 3.5, 13, 13, 2), box(4.5, 5, 7.5, 8.75, .5), box(8.5, 5, 11.5, 8.75, .5), disc(8, 11, .75)), wire[1]), *plates(1), *splay))
    sheets = [poly([(8.5, 1), (14, 9), (8.5, 9)], [.5, .75, .5]), poly([(7.5, 3), (7.5, 9), (2.75, 9)], [.5, .5, .75])]
    keel = poly([(1, 10), (15, 10), (12.75, 15), (3.25, 15)], [.5, .5, 2, 2])
    add('sailboat', 'square', *plates(1, *sheets), *shell(0, keel), pivots=[(8, 15), (8, 15)], solid=(*plates(1, *sheets), *plates(0, keel)))
    needle = turn(poly([(8, 2.75), (10.25, 8), (8, 13.25), (5.75, 8)], [.75, .75, .75, .75]), 45)
    add('compass', 'disc', ('C', 0, 0, [(8, 8), (7, 0)]), *plates(1, cut(needle, disc(8, 8, .75))),
        solid=(*plates(0, cut(disc(8, 8, 7), needle)), *plates(1, disc(8, 8, .75))))
    add('anchor', 'square', ('C', 0, 0, [(8, 3.5), (2.5, 0)]), pen((8, 5.25), (8, 14.25)), ('U', 0, 0, circle_arc(8, 8.25, 6, 0, 180)),
        pen((2, 8.25), (4, 8.25)), pen((12, 8.25), (14, 8.25)), pivots=[(8, 3.5)], solid=(('E', 0, 0, [(8, 3.5), (2.5, 2.5), (0, TAU)]), pen((8, 5.25), (8, 14.25)),
        ('U', 0, 0, circle_arc(8, 8.25, 6, 0, 180)), pen((2, 8.25), (4, 8.25)), pen((12, 8.25), (14, 8.25))))
    add('traffic-light', 'upright', *shell(0, box(3.5, 1, 12.5, 15, 3)),
        *[('K', i, 0, [(8, y), (1.25, 0)]) for i, y in enumerate((4.625, 8, 11.375), 1)],
        pivots=[(8, 8), (8, 4.625), (8, 8), (8, 11.375)])
    cone = poly([(6.25, 1), (9.75, 1), (12.75, 12.5), (3.25, 12.5)], [.75, .75, .25, .25])
    bands = [bar((0, 4.75), (16, 4.75), AIR, False), bar((0, 8.75), (16, 8.75), AIR, False)]
    add('traffic-cone', 'square', *shell(0, cone), *plates(0, poly([(5.5, 5.75), (10.5, 5.75), (11.25, 8.75), (4.75, 8.75)], .25)),
        ('L', 0, 0, [(1.75, 14.25), (14.25, 14.25)]), solid=(*plates(0, ease(cut(cone, *bands))), ('L', 0, 0, [(1.75, 14.25), (14.25, 14.25)])))
    head = bend([(2.75, 6.25), (2.75, 2.75), (13.25, 2.75), (13.25, 6.25)], [0, 1.25, 1.25, 0])
    pillows = plates(1, box(4.5, 4.5, 7.5, 7, .75), box(8.5, 4.5, 11.5, 7, .75))
    quilt = box(1, 8, 15, 12.75, [1.5, 1.5, .5, .5])
    add('bed', 'square', head, *pillows, *shell(0, quilt), *feet(1.75, 14.25, y0=12), pivots=[(8, 10), (8, 7)],
        solid=(head, *pillows, *plates(0, quilt), *feet(1.75, 14.25, y0=12)))
    fly = poly([(8, 2), (15.25, 14), (.75, 14)], [.75, .75, .75])
    add('tent', 'tray', *shell(0, fly), *plates(0, poly([(8, 7.75), (11.25, 13.75), (4.75, 13.75)], [.5, .25, .25])), solid=plates(0, ease(cut(fly, poly([(8, 7.75), (11.75, 15), (4.25, 15)], [.5, 0, 0])))))
    roof = poly([(8, 1), (15, 5), (15, 7), (1, 7), (1, 5)], [.75, .75, .25, .25, .75])
    add('bank', 'square', *shell(1, roof), *[('L', 0, 0, [(x, 8.75), (x, 11.75)]) for x in (3.25, 8, 12.75)], ('L', 0, 0, [(1.75, 14.25), (14.25, 14.25)]), pivots=[(8, 12), (8, 6)],
        solid=(*plates(1, cut(roof, disc(8, 4, .75))), *[('L', 0, 0, [(x, 8.75), (x, 11.75)]) for x in (3.25, 8, 12.75)], ('L', 0, 0, [(1.75, 14.25), (14.25, 14.25)])))
    roofs = [(1, 1), (5.5, 1), (5.5, 7.5), (10.25, 4.25), (10.25, 7.5), (15, 4.25), (15, 15), (1, 15)]
    works = poly(roofs, [.75, .75, .25, .75, .25, .75, 1.5, 1.5])
    panes = [box(x, 10.5, x+1.5, 12, .25) for x in (4, 7.25, 10.5)]
    add('factory', 'square', rim(0, roofs, [.75, .75, .25, .75, .25, .75, 1.5, 1.5]), *plates(1, *panes), solid=(*plates(0, cut(works, *panes)), *plates(1)))
    crown = poly([(1.25, 1.75), (4.5, 1.75), (4.5, 3.75), (6.375, 3.75), (6.375, 1.75), (9.625, 1.75), (9.625, 3.75), (11.5, 3.75), (11.5, 1.75), (14.75, 1.75), (14.75, 7), (1.25, 7)], [.5, .5, .25, .25]*3)
    keep = join(crown, box(2.25, 6, 13.75, 14.75, [0, 0, 1, 1]))
    add('castle', 'square', *plates(0, crown, box(6.25, 9.75, 9.75, 14.5, [1.75, 1.75, .25, .25])), bend([(3, 6), (3, 14), (13, 14), (13, 6)], [0, .5, .5, 0]), pivots=[(8, 14)],
        solid=plates(0, ease(cut(keep, box(6.25, 9.75, 9.75, 17, [1.75, 1.75, 0, 0])), .25)))
    air = ease(join(disc(8, 6.5, 5.5), poly([(4.25, 9), (11.75, 9), (9.75, 11.5), (6.25, 11.5)], 0)), .5)
    car_, gores = box(6.25, 13, 9.75, 15, [.25, .25, 1, 1]), [(18, 156, 204), (-2, -24, 24)]
    add('hot-air-balloon', 'upright', *shell(0, air), *[('Q', 0, 0, circle_arc(x, 6.5, 12, a, b)) for x, a, b in gores], *plates(1, car_), pivots=[(8, 7), (8, 11)],
        solid=(*plates(0, *apart(ease(cut(air, *[arc(8+s*13.5, 6.5, 16, 90+s*90-40, 90+s*90+40, AIR, False) for s in (1, -1)])))), *plates(1, car_)))
    pump = box(1.75, 1, 9.75, 15, [1.75, 1.75, .25, .25])
    hose = bend([(9.5, 7), (11.75, 7), (11.75, 12.25), (14.25, 12.25), (14.25, 5.5), (12, 3.25)], [0, 1, 1.25, 1.25, .75, 0])
    add('fuel', 'square', *shell(0, pump), hose, *plates(0, bar((2.25, 7), (9.25, 7))), solid=(*plates(0, cut(pump, box(3.5, 2.75, 8, 6.25, .5))), hose))
    sign = turn(box(2.5, 2.5, 13.5, 13.5, 1.75), 45)
    way = ease(join(ribbon(fillet_chain([(6.25, 9.5), (6.25, 7.25), (9.75, 7.25)], [0, 1.25, 0]), PEN), poly([(8.75, 4.75), (12, 7.25), (8.75, 9.75)], .5)))
    add('road-sign', 'square', *shell(0, sign), *plates(1, way), solid=(*plates(0, cut(sign, way)), *plates(1)))


def health(add):
    heart = solid(_heart())
    split = fillet_chain([(-1, 7.25), (5.25, 7.25), (6.5, 3.5), (8.75, 11.5), (10, 7.25), (17, 7.25)], [0, .5, 1, 1, .5, 0])
    trace = ribbon(fillet_chain([(4.25, 7.25), (5.5, 7.25), (6.5, 5.5), (8.75, 10.25), (9.75, 7.25), (11.75, 7.25)], [0, .5, .5, .5, .5, 0]))
    add('heart-pulse', 'square', ('V', 0, 0, _heart()), *plates(1, trace), pivots=[(8, 8), (8, 7.5)],
        solid=(*plates(0, heart), ('Q', 1, 0, split)))
    capsule = turn(bar((8, -.75), (8, 16.75), 7.5), 45)
    half = lambda y0, y1: turn(ease(common(bar((8, -.75), (8, 16.75), 7.5), box(0, y0, 16, y1, 0))), 45)
    add('pill', 'square', *shell(0, capsule), *plates(0, half(8, 20)), solid=plates(0, half(-4, 7.5), half(8.5, 20)))
    pads = [disc(8, 8, 1)]
    add('bandage', 'square', *shell(0, capsule), *plates(0, *[turn(bar((4.75, 8+k*2.75), (11.25, 8+k*2.75)), 45) for k in (-1, 1)]), *plates(1, *pads),
        solid=(*plates(0, half(-4, 4.75), half(11.25, 20), cut(turn(box(4.25, 5.75, 11.75, 10.25, .25), 45), *pads)), *plates(1)))
    kit = box(1, 4.25, 15, 14.5, 2)
    handle = ('A', 0, 5, [(5, 5), (5, 1.5), (11, 1.5), (11, 5)])
    cross = ease(join(bar((5.5, 9.375), (10.5, 9.375), PEN, False), bar((8, 6.875), (8, 11.875), PEN, False)))
    add('first-aid', 'tray', *shell(0, kit), handle, *plates(0, cross), pivots=[(8, 2.25)], solid=(*plates(0, cut(kit, cross)), handle))
    ward = box(2, 1, 14, 15, 1.5)
    plus = ease(join(bar((5.75, 6.25), (10.25, 6.25), PEN, False), bar((8, 4), (8, 8.5), PEN, False)))
    door = box(6.25, 10.5, 9.75, 17, [.5, .5, 0, 0])
    add('hospital', 'upright', *shell(0, ward), *plates(1, plus), ('A', 0, 2, [(5.75, 14.25), (5.75, 10), (10.25, 10), (10.25, 14.25)]),
        solid=(*plates(0, ease(cut(ward, shift(plus, 0, -.5), door))), *plates(1)))
    crown = ((4.75, 5, 3.75), (11.25, 5, 3.75))
    tooth = round_(crown[0], (*valley(crown[0][:2], 3.75, crown[1][:2], 3.75, 3, -1), -3), crown[1],
                   (11.25, 13.25, 1.75), (8, 11.25, -1), (4.75, 13.25, 1.75))
    add('tooth', 'square', *shell(0, tooth), solid=plates(0, tooth))
    tube = fillet_chain([(1.75, 1.75), (1.75, 8), (8.25, 8), (8.25, 1.75)], [0, 3.25, 3.25, 0])
    cord = fillet_chain([(5, 8), (5, 14.25), (12.5, 14.25), (12.5, 8)], [0, 3, 3, 0])
    add('stethoscope', 'square', ('U', 0, 0, tube), ('U', 0, 0, cord), *plates(1, disc(12.5, 7.25, 2)), pivots=[(8, 8), (12.5, 7.25)])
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
    add('footprints', 'square', # The foot behind stands. The next one comes down heel first, then its sole.
        *plates(0, *[shift(mirror(p), -.25, 3.5) for p in step]), *plates(1, heel, step[0]))


def faces(add):
    ball, eyes = disc(8, 8, 7), [disc(5.5, 6, 1), disc(10.5, 6, 1)]

    def face(name, mouth, look=eyes, gap=None, eye=(1, 1), lip=0, pivots=((8, 8), (8, 6))):
        # `eye` and `lip` are the parts of the eyes and of the mouth: one that moves by itself, or both as the face on the ball of the head.
        # An open round eye is a dot: it can be shut to a dash of the same pen.
        dots = [('K', i, 0, [p, (1, 0)]) for i, p in zip(eye, ((5.5, 6), (10.5, 6)))]
        add(name, 'disc', ('C', 0, 0, [(8, 8), (7, 0)]), *(dots if look is eyes else [r for i, e in zip((*eye, *eye), look) for r in plates(i, e)]), *plates(lip, *mouth), pivots=pivots,
            solid=(*plates(0, cut(ball, *(gap or look), *mouth)), *plates(1)))
    whole = dict(eye=(1, 1), lip=1, pivots=[(8, 8), (8, 8)])
    grin = arc(8, 7.5, 3.25, 150, 30, PEN)
    sulk = arc(8, 12.5, 3.25, 217, 323, PEN)
    lids = dict(eye=(1, 2), pivots=[(8, 8), (5.5, 6), (10.5, 6)])
    face('smile', [grin], **lids)
    face('frown', [sulk], **whole)
    face('meh', [bar((5, 10), (11, 10), PEN)], **lids)
    face('laugh', [bowl(8, 8.25, 3.5, .75)], eye=(0, 0), lip=1, pivots=[(8, 8), (8, 8.25)])
    face('wink', [grin], [eyes[0], bar((9.25, 6), (11.75, 6), PEN)], **whole)
    face('surprised', [disc(8, 10.25, 1.5)], eye=(1, 2), lip=3, pivots=[(8, 8), (5.5, 6), (10.5, 6), (8, 10.25)])
    face('angry', [sulk], [bar((8+s*1.25, 6.75), (8+s*3.75, 5.375), PEN) for s in (-1, 1)], **whole)
    face('star-eyes', [bowl(8, 9.75, 2.5, .5)], [spark(5.5, 6.5, 1.5), spark(10.5, 6.5, 1.5)], eye=(1, 2), pivots=[(8, 8), (5.5, 6.5), (10.5, 6.5)])
    shades = [box(3.75, 5.25, 7.25, 8.5, [.25, .25, 1.5, 1.5]), box(8.75, 5.25, 12.25, 8.5, [.25, .25, 1.5, 1.5])]
    face('cool', [arc(8, 8.25, 3.25, 140, 40, PEN)], [bar((1.75, 5.5), (14.25, 5.5)), *shades], gap=[ease(join(bar((2.75, 5.5), (13.25, 5.5)), *shades))])
    lick = ease(join(bar((4.5, 9), (11.5, 9), PEN), box(7.25, 9, 10, 12, [0, 0, 1.25, 1.25])))
    face('tongue', [lick], **lids)
    hem = [(12, 13, 2), (8, 13, 2), (4, 13, 2)]
    nips = [(*valley(a[:2], 2, b[:2], 2, .25, -1), -.25) for a, b in zip(hem, hem[1:])]
    sheet = round_(hem[0], nips[0], hem[1], nips[1], hem[2], (8, 7, 6))
    looks = [bar((x, 5.75), (x, 8.25), PEN) for x in (6, 10)]
    add('ghost', 'upright', *shell(0, sheet), *plates(1, *looks), solid=(*plates(0, cut(sheet, *looks)), *plates(1)))
    act = poly([(1.25, 1.5), (8, 3), (14.75, 1.5), (14.75, 15), (1.25, 15)], [.75, 5, .75, 6.5, 6.5])
    show = [*[arc(x, 7.5, 1.25, 200, 340, PEN) for x in (5.5, 10.5)], bowl(8, 9.25, 3, .5)]
    add('theater', 'upright', *shell(0, act), *plates(1, *show), solid=(*plates(0, cut(act, *show)), *plates(1)))


def play(add):
    cup = box(4, 1, 12, 10, [.5, .5, 4, 4])
    ears = [bend([(8+s*3.5, 2.75), (8+s*6.25, 2.75), (8+s*6.25, 7), (8+s*3, 7)], [0, .5, 2.25, 0]) for s in (-1, 1)]
    foot = [('L', 0, 0, [(8, 9.5), (8, 14)]), ('L', 0, 0, FOOT)]
    add('trophy', 'square', *shell(0, cup), *ears, *foot, pivots=[(8, 14)], solid=(*plates(0, cut(cup, star(8, 5.25, 2.75, corner=.5))), *ears, *foot))
    tails = [poly([(8+s*5.75, 1), (8+s*2.25, 1), (8+s*.5, 4), (8+s*3.75, 5.25)], .25) for s in (-1, 1)]
    coin = disc(8, 10.25, 4.75)
    tails = [ease(cut(t, grow(coin))) for t in tails]
    badge = star(8, 10.35, 2.75, corner=.5)
    add('medal', 'upright', *plates(0, *tails), *shell(1, coin), *plates(1, disc(8, 10.25, 1.25)), pivots=[(8, 1), (8, 10.25)],
        solid=(*plates(0, *tails), *plates(1, cut(coin, badge))))
    pad = round_((5, 6.25, 3.25), (11, 6.25, 3.25), (12.75, 11.25, 2.25), (8, 13.75, -3), (3.25, 11.25, 2.25))
    keys = [ease(join(bar((4, 7), (7.5, 7), 1.25, False), bar((5.75, 5.25), (5.75, 8.75), 1.25, False))), disc(10.75, 7, 1)]
    add('gamepad', 'tray', *shell(0, pad), *plates(0, *keys), solid=plates(0, cut(pad, *keys)))
    die, pips = box(1.5, 1.5, 14.5, 14.5, 3), [disc(*p, 1) for p in ((5.25, 5.25), (10.75, 5.25), (8, 8), (5.25, 10.75), (10.75, 10.75))]
    add('dice', 'square', *shell(0, die), *plates(1, *pips), solid=(*plates(0, cut(die, *pips)), *plates(1)))
    ball = disc(8, 8, 7)

    def ribs(name, lines, runs):
        add(name, 'disc', ('C', 0, 0, [(8, 8), (7, 0)]), *plates(0, *lines), solid=plates(0, ease(cut(ball, *runs))))
    # Three seams of the four: with the fourth, half the whites are under a pixel at 12 px.
    ribs('basketball', [ease(join(bar((1.5, 8), (14.5, 8)), arc(0, 8, 5.75, -55, 55), arc(16, 8, 5.75, 125, 235)))],
         [bar((-1, 8), (17, 8)), arc(0, 8, 5.75, -80, 80), arc(16, 8, 5.75, 100, 260)])
    ribs('tennis', [arc(1.25, 1.25, 7, 14, 76), arc(14.75, 14.75, 7, 194, 256)], [arc(1.25, 1.25, 7, -40, 130), arc(14.75, 14.75, 7, 140, 310)])
    skin = turn(ease(almond(8, 8, 9.25, 10.5), 1.5), -45)
    lace = ease(join(bar((3.75, 8), (12.25, 8)), *[bar((x, 6.25), (x, 9.75)) for x in (6, 10)]))
    add('football', 'square', *shell(0, skin), *plates(0, turn(lace, -45)), solid=plates(0, cut(skin, turn(lace, -45))))
    disks = [box(3.5, 3, 6.25, 13, .75), box(9.75, 3, 12.5, 13, .75)]
    ends = [bar((x, 5.25), (x, 10.75), PEN) for x in (1.75, 14.25)]
    add('dumbbell', 'strip', ('L', 0, 0, [(6, 8), (10, 8)]), *plates(1, *disks, *ends))
    horn = poly([(5.25, 4), (12, 10.75), (1, 15)], [.75, .75, .75])
    # In the order in which they leave the mouth: the streamer, the two beside it, the one ahead.
    burst = ('L', 1, 0, [(10, 6), (11.75, 4.25)]), *plates(2, disc(8.5, 2.25, 1), disc(13.75, 7.5, 1)), *plates(3, disc(13.75, 2.25, 1))
    add('party', 'square', *shell(0, horn), *burst, pivots=[(2, 14)], solid=(*plates(0, horn), *burst))
    pent = poly([polar(8, 8, 2.75, -90+72*i) for i in range(5)], .25)
    seams = [bar(polar(8, 8, .5, -90+72*i), polar(8, 8, 6.5, -90+72*i)) for i in range(5)]
    panels = ease(cut(ball, grow(pent), *[bar(polar(8, 8, 2.5, -90+72*i), polar(8, 8, 9, -90+72*i)) for i in range(5)]))
    add('soccer', 'disc', ('C', 0, 0, [(8, 8), (7, 0)]), *plates(0, pent, *seams), solid=plates(0, pent, panels))
    pennant = poly([(9.75, 1), (15.25, 3.75), (9.75, 6.5)], [.5, .75, .5])
    add('golf', 'square', *rails(0, trim(chain(circle_arc(11.75, 12.5, 1.75, -90, 90), line((11.75, 14.25), (4.25, 14.25)), circle_arc(4.25, 12.5, 1.75, 90, 270), line((4.25, 10.75), (11.75, 10.75)), closed=True), grow(box(7.25, 1, 8.75, 12, 0), HALO))),
        ('L', 0, 0, [(8, 1.75), (8, 11.75)]), *plates(1, pennant), pivots=[(8, 13), (9.75, 3.75)],
        solid=(*plates(0, ease(cut(box(1.75, 10.5, 14.25, 15, 2.25), grow(box(7.25, 1, 8.75, 12.25, [0, 0, .75, .75]))))), ('L', 0, 0, [(8, 1.75), (8, 11.5)]), *plates(1, pennant)))
    holes = [disc(8.25, 4.5, 1), disc(11.5, 5.25, 1), disc(9.75, 7.75, 1)]
    add('bowling', 'disc', ('C', 0, 0, [(8, 8), (7, 0)]), *plates(1, disc(8.5, 4.75, .75), disc(11, 5.5, .75), disc(9.5, 7.5, .75)), solid=(*plates(0, cut(ball, *holes)), *plates(1)), pivots=[(8, 8)])
    front = turn(box(6.5, 2, 14, 13.25, 1.25), 10, (10, 8))
    # The card behind ends in the straight side of the one in front, above its round corner.
    back, side = turn(box(1.75, 3, 12, 12.25, [1.25, 0, 0, 1.25]), -8, (6, 9)), turn(box(6.5, -9, 30, 30, 0), 10, (10, 8))
    pip = turn(poly([(10.25, 5.5), (11.75, 7.625), (10.25, 9.75), (8.75, 7.625)], .5), 10, (10, 8))
    add('cards', 'square', *rails(1, moored(back, side)), *shell(0, front), *plates(0, pip), pivots=[(10, 8), (6, 13)],
        solid=(*plates(0, cut(front, pip)), *plates(1, ease(cut(back, grow(side))))))
    top = poly([(3.25, 1), (5, 1), (5, 2.75), (7, 2.75), (7, 1), (9, 1), (9, 2.75), (11, 2.75), (11, 1), (12.75, 1), (12.75, 5.5), (3.25, 5.5)], [.25]*10+[.75, .75])
    body = poly([(5, 6.5), (11, 6.5), (11.75, 11.75), (4.25, 11.75)], .25)
    add('chess', 'upright', *plates(1, top), *[('L', 0, 0, [(5.625, 4.5), (5, 12)]), ('L', 0, 0, [(10.375, 4.5), (11, 12)])], *plates(0, box(2, 12, 14, 15, .75)),
        pivots=[(8, 15), (8, 6)], solid=(*plates(1, top), *plates(0, body, box(2, 12.75, 14, 15, .75))))
    slip = ease(cut(box(1, 3, 15, 13, 1.5), disc(1, 8, 1.5), disc(15, 8, 1.5)), .25)
    stub = lambda *ys: [bar((10.25, y), (10.25, y+1.5)) for y in ys]
    add('ticket', 'tray', *shell(0, slip), *plates(0, *stub(5.75, 8.75)), solid=plates(0, cut(slip, *stub(5.25, 9.25))))


def objects(add):
    bulb = round_((8, 6.25, 5.25), (9.75, 11.25, .75), (6.25, 11.25, .75))
    socket = ('L', 0, 0, [(6.75, 14), (9.25, 14)])
    add('light-bulb', 'upright', *shell(0, bulb), socket, solid=(*plates(0, cut(bulb, arc(8, 6.25, 2.75, 180, 262))), socket))
    caps = [('L', 0, 0, [(3.75, y), (12.25, y)]) for y in (1.75, 14.25)]
    glass = poly([(3.75, 1), (12.25, 1), (12.25, 4.5), (9.25, 8), (12.25, 11.5), (12.25, 15), (3.75, 15), (3.75, 11.5), (6.75, 8), (3.75, 4.5)], [.25, .25, 1.5, .5, 1.5, .25, .25, 1.5, .5, 1.5])
    sand = [poly([(4, 3.5), (12, 3.5), (12, 4.5), (9.25, 8), (12, 11.5), (12, 12.5), (4, 12.5), (4, 11.5), (6.75, 8), (4, 4.5)], [.25, .25, 1, .25, 1, .25, .25, 1, .25, 1])]
    pile = poly([(8, 10.75), (9.75, 14.25), (6.25, 14.25)], .5)
    add('hourglass', 'upright', *shell(0, glass), *caps, *plates(1, pile), pivots=[(8, 8)], solid=(*plates(0, *sand), *caps))
    lugs = [('L', 0, 0, [(1.75, 4), (4, 1.75)]), ('L', 0, 0, [(14.25, 4), (12, 1.75)])]
    dial = disc(8, 8.75, 6.25)
    hands = ribbon(fillet_chain([(8, 5.75), (8, 8.75), (10.5, 10)], [0, 1, 0]), PEN)
    add('alarm-clock', 'square', *shell(0, dial), *plates(0, hands), *lugs, pivots=[(8, 14.25)], solid=(*plates(0, cut(dial, hands)), *lugs))
    bow = ribbon(chain(line((4.75, 3.25), (4.75, 10.75)), circle_arc(8, 10.75, 3.25, 180, 0), line((11.25, 10.75), (11.25, 3.25))), 4.5, False)
    bow = turn(ease(bow), 45)
    joints = [bar((2, 6), (7.25, 6), AIR, False), bar((8.75, 6), (14, 6), AIR, False)]
    joints = [turn(j, 45) for j in joints]
    jar = poly([(5.5, 1), (10.5, 1), (10.5, 6), (14.75, 15), (1.25, 15), (5.5, 6)], [.25, .25, .5, 1.75, 1.75, .5])
    lip = ('L', 0, 0, [(4.75, 1.75), (11.25, 1.75)])
    add('flask', 'square', *shell(0, jar), lip, *plates(1, bar((4, 9.75), (12, 9.75)), disc(9.25, 12, .75)), pivots=[(8, 1.75), (8, 9.75)],
        solid=(*plates(0, ease(cut(jar, box(0, -2, 16, 3.5, 0), disc(8, 11, .75), disc(5.75, 12, .75)))), lip))
    maul, shaft = turn(box(3, 2.25, 13, 6.75, 1.25), 45), turn(box(7, 7.75, 9, 17, [.25, .25, 1, 1]), 45)
    band = turn(bar((10, 0), (10, 9), AIR, False), 45)
    add('hammer', 'square', *shell(0, maul), *plates(0, shaft), pivots=[(2.25, 13.75)], solid=plates(0, ease(cut(maul, band)), shaft))
    stick = turn(box(1, 5, 15, 11, 1), -45)
    marks = [(i, x) for i, x in ((1, 4.75), (2, 8), (3, 11.25))]
    add('ruler', 'square', *shell(0, stick), *[r for i, x in marks for r in plates(i, turn(bar((x, 5.25), (x, 8.25)), -45))], pivots=[(8, 8)]*4,
        solid=(*plates(0, ease(cut(stick, *[turn(bar((x, 3), (x, 8)), -45) for _, x in marks]))), *plates(1), *plates(2), *plates(3)))
    seat = poly([(1.75, 6), (4.25, 6), (4.25, 9), (11.75, 9), (11.75, 6), (14.25, 6), (14.25, 13), (1.75, 13)], [1.25, 1.25, .25, .25, 1.25, 1.25, 1, 1])
    # The back is one closed line and the arms a second one that sets out from it.
    rest = 'U', 0, 0, fillet_chain([(5.25, 2.25), (10.75, 2.25), (10.75, 9), (5.25, 9)], [1, 1, .25, .25], True)
    arms = bend([(5.25, 6.75), (2.5, 6.75), (2.5, 12.25), (13.5, 12.25), (13.5, 6.75), (10.75, 6.75)], [0, 1, .5, .5, 1, 0])
    add('armchair', 'tray', rest, arms, *feet(4, 12, y0=12.5),
        solid=(*plates(0, seat, box(5.25, 1.5, 10.75, 8, [1.75, 1.75, .25, .25])), *feet(4, 12, y0=12.5)))
    shade = poly([(5, 1), (11, 1), (13.75, 8), (2.25, 8)], [.75, .75, .75, .75])
    add('lamp', 'upright', *shell(1, shade), ('L', 0, 0, [(8, 7.75), (8, 14)]), ('L', 0, 0, [(4.75, 14.25), (11.25, 14.25)]), pivots=[(8, 14), (8, 8)],
        solid=(*plates(1, shade), *plates(0, box(7.25, 9, 8.75, 12.5, .25), box(4, 13.5, 12, 15, .5))))
    set_ = box(1, 4.5, 15, 14.75, 2.25)
    aerial = bend([(5, 1.75), (8, 4.75), (11, 1.75)], .25, 1)
    dials = lambda x: [disc(x, 8, .75), disc(x, 11, .75)]
    add('tv', 'square', *shell(0, set_), aerial, *plates(0, *dials(11.5)), pivots=[(8, 10), (8, 4.75)],
        solid=(*plates(0, cut(set_, box(3, 6.5, 10, 12.75, 1), *dials(12.25))), aerial))
    wireless = box(1, 5.75, 15, 14.75, 1.75)
    cone_, slots = disc(5.25, 10.25, 2.25), [bar((9.5, y), (12.5, y)) for y in (9, 11.5)]
    aerial = pen((4.5, 6.25), (9, 1.75), part=1)
    add('radio', 'square', *shell(0, wireless), aerial, *plates(0, ring(5.5, 10.25, 2.25), *slots), pivots=[(8, 10), (4.5, 6.25)],
        solid=(*plates(0, cut(wireless, cone_, *slots), disc(5.25, 10.25, 1)), aerial))
    whole = poly([(1, 4.75), (6.75, 4.75), (12, 1.5), (12, 13), (6.75, 9.75), (1, 9.75)], [2, .25, .75, .75, .25, 2])
    grip, voice = bend([(2.75, 9.5), (2.75, 14.25), (6.25, 14.25), (6.25, 9.5)], [0, 1.5, 1.5, 0]), pen((14.25, 6), (14.25, 8.5), part=1)
    add('megaphone', 'square', *shell(0, whole), grip, voice, pivots=[(4, 8), (12, 7.25)], solid=(*plates(0, whole), grip, voice))
    # The board is a line as well, so the cap ends on its axis and the tassel hangs from its corner.
    rhomb = [(8, 2.5), (14.25, 5.5), (8, 8.5), (1.75, 5.5)]
    board = grow(poly(rhomb, 0), PEN/2)
    robe = ease(cut(poly([(3.5, 6), (12.5, 6), (12.5, 13.75), (3.5, 13.75)], [0, 0, 2.25, 2.25]), grow(board)))
    tassel = ('L', 1, 0, [(14.25, 5.5), (14.25, 11)])
    add('graduation-cap', 'tray', ('L', 0, 0, rhomb+rhomb[:1]), bend([(4.25, 6.75), (4.25, 13), (11.75, 13), (11.75, 6.75)], [0, 1.5, 1.5, 0]), tassel, pivots=[(8, 8), (14.25, 6)],
        solid=(*plates(0, board, robe), tassel))
    tee = [(5.25, 1.5), (8, 4), (10.75, 1.5), (15.25, 4), (14, 8), (12, 8), (12, 14.5), (4, 14.5), (4, 8), (2, 8), (.75, 4)]
    add('shirt', 'square', rim(0, tee, [.75, 2.75, .75, .75, .75, .25, .75, .75, .25, .75, .75]), solid=plates(0, poly(tee, [.75, 2, .75, 1, 1, .25, 1, 1, .25, 1, 1])))
    nap, hold = box(1, 1, 12.25, 6, 1), box(5.75, 11, 8.75, 15, [.25, .25, 1, 1])
    crank = bend([(12, 3.5), (14.25, 3.5), (14.25, 8.25), (7.25, 8.25), (7.25, 11.5)], [0, .75, .75, .75, 0])
    add('paint-roller', 'square', *shell(0, nap), crank, *plates(0, hold), pivots=[(7, 14)], solid=(*plates(0, nap, hold), crank))
    pad_, rings = box(2.75, 1, 14.25, 15, 1.25), [bar((1, y), (4.5, y), PEN) for y in (5, 11)]
    add('notebook', 'square', *shell(0, pad_), *plates(0, *[bar((1, y), (4, y), PEN) for y in (5, 11)]), *plates(1, bar((6.5, 5), (10.5, 5))), pivots=[(8, 8), (8.5, 5)],
        solid=(*plates(0, ease(cut(pad_, bar((7.75, 5), (11.75, 5)), *[grow(r, .75) for r in rings]))), *plates(0, *rings)))
    # The hook turns into its neck on a circle that touches both.
    lean = degrees(acos(1/3.25))
    neck = 4+3.25*sin(acos(1/3.25))
    hook = chain(circle_arc(8, 4, 2.25, 190, 360+lean), circle_arc(9, neck, 1, 180+lean, 180), line((8, neck), (8, 7.75)))
    add('hanger', 'tray', ('U', 0, 0, hook),
        ('U', 0, 0, fillet_chain([(8, 7.75), (14.75, 13.25), (1.25, 13.25)], [0.75, 1, 1], True)), pivots=[(8, 2.5)])
    gable = poly([(8, 1), (15, 4.5), (15, 15), (1, 15), (1, 4.5)], [.75, 1, .75, .75, 1])
    bay = box(4, 6.75, 12, 17, [.5, .5, 0, 0])
    add('garage', 'square', ('A', 0, 4, [(1, 14.25), (1, 4.5), (8, 1), (15, 4.5), (15, 14.25)]), *plates(1, *[bar((4.5, y), (11.5, y), PEN) for y in (8.25, 11.25, 14.25)]),
        solid=(*plates(0, ease(cut(gable, bay))), *plates(1, *[box(5, y, 11, y+1.75, .25) for y in (7.75, 10.5, 13.25)])))
    orb = disc(8, 6.75, 5.75)
    plinth = ease(cut(box(3, 10, 13, 15, [0, 0, 1, 1]), grow(orb)))
    glint = spark(8, 6.75, 2.5)
    add('crystal-ball', 'upright', *shell(0, orb), *plates(1, glint), *plates(0, plinth), pivots=[(8, 13), (8, 6.75)], solid=(*plates(0, cut(orb, glint), plinth), *plates(1)))
    brush = poly([(6.75, 1), (9.25, 1), (9.25, 5), (13, 5), (13, 8), (3, 8), (3, 5), (6.75, 5)], [1.25, 1.25, .5, .75, .25, .25, .75, .5])
    hair = poly([(3, 9), (13, 9), (13.75, 15), (2.25, 15)], [.25, .25, .5, .5])
    add('brush', 'upright', rim(0, [(5.75, 1), (10.25, 1), (10.25, 4.75), (13, 4.75), (13, 9), (3, 9), (3, 4.75), (5.75, 4.75)], [1.75, 1.75, .25, 1, .75, .75, 1, .25]), ('A', 0, 2, [(3, 8), (2, 15), (14, 15), (13, 8)]), pen((8, 11.75), (8, 14)),
        pivots=[(8, 2)], solid=plates(0, brush, ease(cut(hair, *[bar((x, 11.5), (x, 18)) for x in (6.25, 9.75)]))))
    pail = poly([(2.5, 7.5), (13.5, 7.5), (12.25, 15), (3.75, 15)], [.25, .25, 1.5, 1.5])
    lift = ('U', 1, 0, circle_arc(8, 5.75, 4, 180, 360))
    add('bucket', 'upright', ('L', 0, 0, [(2.5, 6), (13.5, 6)]), ('A', 0, 5, [(2.75, 6), (3.75, 15), (12.25, 15), (13.25, 6)]), lift, pivots=[(8, 1.75)],
        solid=(('L', 0, 0, [(2.5, 5.75), (13.5, 5.75)]), *plates(0, pail), lift))
    add('ladder', 'upright', ('L', 0, 0, [(4.25, 1.75), (4.25, 14.25)]), ('L', 0, 0, [(11.75, 1.75), (11.75, 14.25)]), *[('L', 1, 0, [(4.25, y), (11.75, y)]) for y in (4, 8, 12)])
    torch = poly([(3.75, 1), (12.25, 1), (12.25, 3), (10.75, 6.5), (5.25, 6.5), (3.75, 3)], [.5, .5, 1, .25, .25, 1])
    barrel = box(5.25, 7.5, 10.75, 15, [.25, .25, 1.25, 1.25])
    knob = bar((8, 9), (8, 11.25))
    add('flashlight', 'upright', *shell(0, poly([(3.5, 1), (12.5, 1), (12.5, 3), (11, 7), (5, 7), (3.5, 3)], [.75, .75, 1, .25, .25, 1])), ('A', 0, 4, [(5, 6.5), (5, 15), (11, 15), (11, 6.5)]), *plates(1, knob),
        solid=(*plates(0, torch, cut(barrel, knob)), *plates(1)))
    wax = box(5, 6.75, 11, 12.5, [1, 1, .25, .25])
    add('candle', 'upright', *plates(1, drop(8, 4, 1.75, 1, .25)), *shell(0, box(4.75, 6.75, 11.25, 15, [1, 1, .25, .25])), ('L', 0, 0, [(2.75, 14.25), (13.25, 14.25)]), pivots=[(8, 14), (8, 6)],
        solid=(*plates(1, drop(8, 4, 1.75, 1, .25)), *plates(0, wax), ('L', 0, 0, [(2.75, 14.25), (13.25, 14.25)])))
    add('door', 'upright', *rails(1, [fillet_chain([(3.75, 14.25), (3.75, 1.75), (12.25, 1.75), (12.25, 14.25)], [0, 1, 1, 0])]), ('L', 0, 0, [(1.75, 14.25), (14.25, 14.25)]), *plates(1, disc(9.5, 8, 1)), pivots=[(8, 8), (3.75, 8)],
        solid=(*plates(1, cut(box(3, 1, 13, 12.5, [1.75, 1.75, .25, .25]), disc(10.25, 7.5, 1))), *plates(1), ('L', 0, 0, [(1.75, 14.25), (14.25, 14.25)])))
    gong = dome(8, 12.25, 6.5, .5)
    press = lambda foot: (pen((1.75, 14), (14.25, 14)), pen((8, 3.25), (8, foot), part=1), pen((6.5, 2.75), (9.5, 2.75), part=1))
    add('service-bell', 'tray', *shell(0, gong), *press(5.5), pivots=[(8, 13), (8, 5)], solid=(*plates(0, gong), *press(8)))


def devices(add):
    """Joined to the older groups: Interface and State."""
    cell, pole = box(1, 3.75, 12.75, 12.25, 2), pen((14.25, 6.75), (14.25, 9.25))
    def charge(name, x1):
        level = box(3.5, 6.25, x1, 9.75, .5)
        add(name, 'strip', *shell(0, cell), pole, *plates(1, level), pivots=[(8, 8), (3.5, 8)],
            solid=(*plates(0, cell if x1 > 8 else cut(cell, box(3, 5.75, x1, 10.25, .5))), pole, *plates(1)))
    charge('battery', 10.25)
    charge('battery-low', 5.5)
    socket = box(3, 5, 13, 11.5, [.75, .75, 4, 4])
    prongs = [('L', 0, 0, [(x, 1.75), (x, 5.5)]) for x in (5.75, 10.25)]
    add('plug', 'upright', *shell(0, socket), *prongs, ('L', 0, 0, [(8, 11), (8, 14.25)]), pivots=[(8, 14)], solid=(*plates(0, socket), *prongs, ('L', 0, 0, [(8, 11), (8, 14.25)])))
    shell_, wheel = box(3.25, 1, 12.75, 15, 4.5), bar((8, 3.75), (8, 6.75), PEN)
    add('mouse', 'upright', *shell(0, shell_), *plates(1, wheel), pivots=[(8, 8), (8, 5)], solid=(*plates(0, cut(shell_, wheel)), *plates(1)))
    cabinet = box(2.75, 1, 13.25, 15, 1.75)
    add('speaker', 'upright', *shell(0, cabinet), *plates(0, disc(8, 4.5, .75)), *plates(1, ring(8, 9.5, 2.75, PEN)), pivots=[(8, 8), (8, 9.5)],
        solid=(*plates(0, cut(cabinet, disc(8, 4.5, 1), disc(8, 9.5, 3))), *plates(1, disc(8, 9.5, 1.5))))
    add('fingerprint', 'square', ('U', 2, 0, circle_arc(8, 8, 6.25, 160, 380)),
        ('U', 1, 0, chain(line((4.5, 12.75), (4.5, 8)), circle_arc(8, 8, 3.5, 180, 360), line((11.5, 8), (11.5, 11.5)))), ('L', 0, 0, [(8, 8), (8, 14.25)]))
    add('scan', 'square', *CORNER_MARKS, ('L', 1, 0, [(4.25, 8), (11.75, 8)]))
    add('face-id', 'square', *CORNER_MARKS, ('K', 1, 0, [(5.5, 5.5), (1, 0)]), ('K', 2, 0, [(10.5, 5.5), (1, 0)]), *plates(0, arc(8, 7.5, 3.25, 145, 35, PEN)), pivots=[(8, 8), (5.5, 5.5), (10.5, 5.5)])
    add('password', 'strip', *shell(0, box(1, 3.5, 15, 12.5, 2)), *[('K', i, 0, [(x, 8), (1, 0)]) for i, x in ((1, 4.75), (2, 8), (3, 11.25))])
    page = box(1.5, 3, 14.5, 15, 2.75)
    pegs = [('L', 0, 0, [(x, 1.75), (x, 4)]) for x in (5.25, 10.75)]
    # The mark stands in the middle of the white under the band, not of the page.
    sheet = box(1.5, 6.75, 14.5, 15, [.25, .25, 2.75, 2.75])
    head = box(1.5, 3, 14.5, 5.75, [2.25, 2.25, .25, .25])
    plus = ease(join(bar((5.75, 9.75), (10.25, 9.75), PEN, False), bar((8, 7.5), (8, 12), PEN, False)))
    tick = fillet_chain([(5.75, 9.75), (7.25, 11.25), (10.25, 8.25)], [0, .75, 0])
    marks = {'calendar-plus': plus, 'calendar-check': ribbon(tick, PEN),
             'calendar-minus': bar((5.5, 9.75), (10.5, 9.75), PEN)}
    for name, mark in marks.items():
        add(name, 'square', *shell(0, page), *plates(0, box(1.5, 3, 14.5, 6, [2.75, 2.75, .25, .25])), *pegs, *plates(1, mark), pivots=[(8, 8), (8, 9.75)],
            solid=(*plates(0, head, sheet), ('Q', 1, 0, [(x, y+.75) for x, y in tick]), *pegs) if name == 'calendar-check' else
                  (*plates(0, head, cut(sheet, shift(mark, 0, .75))), *pegs, *plates(1)))


def draw(add):
    travel(add)
    health(add)
    faces(add)
    play(add)
    objects(add)
    devices(add)
