"""Travel, Health, Faces, Play and Objects on the 16-unit grid.

The measures are those of Commerce and Nature: a pen of 1.5 for every
line and 1 of air, between two plates or cut out of one. Vehicles
face the reader and tools lean on the diagonal.
"""
from math import acos, asin, degrees, sin

from icon_bodies import calendar, carved, charged, heart_line, tick
from icon_cut import (AIR, HALO, PEN, almond, apart, arc, bar, box, common, cut, disc, ease, grow, join, Line, pen, plates, poly,
                      rail, rails, ribbon, ring, round_, shell, shift, solid, trim, turn)
from icon_geom import belt, chain, circle_arc, circle_circle_intersect, fillet_chain, line, polar, spin, valley
from icon_parts import CORNER_MARKS, TAU, bead, bend, bowl, dome, engraved, moored, rim, spark, star, steady, wall


FOOT = [(5, 14.25), (11, 14.25)]


def foot(x, y, out, heel=1.75, long=5.25, arch=2.75):
    """A print: ball, slight waist and heel in one outline, and one gap across it, `arch` below the middle of the ball. It leans `out`."""
    left, right = sorted(valley((x, y), 2.25, (x, y+long), heel, 7, s) for s in (-1, 1))
    whole = round_((x, y, 2.25), (*right, -7), (x, y+long, heel), (*left, -7))
    return [turn(ease(common(whole, box(0, a, 16, b, 0)), .5), out, (x, y+2.5)) for a, b in ((-3, y+arch), (y+arch+1, 20))]


def feet(*xs, y0=12.25, y1=14.25):
    return [('L', 0, 0, [(x, y0), (x, y1)]) for x in xs]


def travel(add):

    def car(name, y, floor, top, x, *sign):
        # Body and window are lines that meet by their axes, as in `car-lock`, so there is one wall under the glass at every pen. `y` is
        # that wall and `x` the corner of the roof. The lamps stand in the middle of the white below.
        body = 'U', 1, 0, fillet_chain([(1.75, y), (14.25, y), (14.25, floor), (1.75, floor)], 1.5, True)
        window = fillet_chain([(3.5, y), (x, top), (16-x, top), (12.5, y)], [0, 1.25, 1.25, 0])
        lamps = [disc(a, (y+floor)/2, .75) for a in (4.75, 11.25)]
        # A wheel begins low in the bumper, so that nothing of it is seen above when the body sinks.
        wheels = [bend([(a, floor+.7), (a, 14.25)], [0, 0]) for a in (3.25, 12.75)]
        # The wheels stand on the ground (part 0), the body rides on its springs above them (part 1).
        add(name, 'square', *wheels, body, ('U', 1, 0, window), *plates(1, *sign, *lamps),
            solid=(*wheels, *plates(1, *sign, cut(ease(join(box(1, y-.75, 15, floor+.75, 2.25), ribbon(window, PEN)), .25), *lamps))))
    car('car', 7.25, 12.5, 2.75, 5)
    car('taxi', 8, 12.75, 4.25, 4.75, box(6, 1, 10, 2.5, .75))

    def coach(name, body, glass, marks, extra, legs, ride=0):
        # `ride` is the part of the body: 1 when it has springs under it.
        add(name, 'upright', *legs, *shell(ride, body), *plates(ride, *extra), *plates(1, *marks),
            solid=(*legs, *plates(ride, cut(body, *glass, *marks)), *plates(ride, *extra[1:]), *plates(1)))
    # No mirrors: beside the body they were the ears of a bear, and the body is broader for want of them.
    lamps = [disc(x, 9.5, .75) for x in (5.5, 10.5)]
    coach('bus', box(2, 1, 14, 13, 2.25), [box(3.5, 2.5, 12.5, 6, [1, 1, .5, .5])], lamps,
          [bar((2.5, 6.75), (13.5, 6.75))], feet(5.5, 10.5, y0=12.9), 1)
    splay = [('L', 0, 0, [(5, 12.5), (3.75, 14.25)]), ('L', 0, 0, [(11, 12.5), (12.25, 14.25)])]
    lights = [disc(5.75, 9.5, .75), disc(10.25, 9.5, .75)]
    cab = poly([(3.5, 1), (12.5, 1), (13.75, 12.75), (2.25, 12.75)], [3, 3, 2.5, 2.5])
    coach('train', cab, [poly([(5, 3.25), (11, 3.25), (11.75, 7.75), (4.25, 7.75)], [1, 1, .75, .75])], lights,
          [bar((3, 7), (13, 7))], splay)
    wire = [bar((3.25, 7.75), (12.75, 7.75)), bar((4.5, 1.5), (11.5, 1.5))]
    add('tram', 'upright', *shell(0, box(3, 3.5, 13, 13, 2)), *plates(0, *wire), *plates(1, disc(8, 10, .75)), *splay,
        solid=(*plates(0, cut(box(3, 3.5, 13, 13, 2), box(4.5, 5, 7.5, 8.75, .5), box(8.5, 5, 11.5, 8.75, .5), disc(8, 11, .75)), wire[1]), *plates(1), *splay),
        body=plates(0, box(3.75, 7.75, 12.25, 12.25, [0, 0, 1.25, 1.25])))
    # The hull is deep enough for a white field under the heavy pen, and the sails keep their size under the light one.
    sheets = [poly([(8.5, 1), (14, 8.5), (8.5, 8.5)], [.5, .75, .5]), poly([(7.5, 3), (7.5, 8.5), (2.75, 8.5)], [.5, .5, .75])]
    keel = poly([(1, 9.5), (15, 9.5), (12.75, 15), (3.25, 15)], [.75, .75, 2, 2])
    add('sailboat', 'square', *steady(1, *sheets), *shell(0, keel), pivots=[(8, 13.5)] * 2, solid=(*plates(1, *sheets), *plates(0, keel)))
    needle = turn(poly([(8, 2.75), (10.25, 8), (8, 13.25), (5.75, 8)], [.75, .75, .75, .75]), 45)
    add('compass', 'disc', ('C', 0, 0, [(8, 8), (7, 0)]), *plates(1, cut(needle, disc(8, 8, .75))), pivots=[(8, 8)] * 2,
        solid=(*plates(0, cut(disc(8, 8, 7), needle)), *plates(1, disc(8, 8, .75))))
    # Arms and flukes are one line. The shank is a line that keeps its place at every pen: stretched to the box it looked out below.
    bend_ = 8, 8
    arms = 'U', 0, 0, belt((4.25, 9.5, 0), (*polar(*bend_, 6, 172), -.25), (*bend_, -6.25), (*polar(*bend_, 6, 8), -.25), (11.75, 9.5, 0), closed=False)
    shank = bend([(8, 5.25), (8, 14.25)], [0, 0])
    add('anchor', 'square', ('C', 0, 0, [(8, 3.5), (2.5, 0)]), shank, arms, pivots=[(8, 3.5)],
        solid=(('E', 0, 0, [(8, 3.5), (2.5, 2.5), (0, TAU)]), shank, arms))
    add('traffic-light', 'upright', *shell(0, box(3.5, 1, 12.5, 15, 3)),
        *[('K', i, 0, [(8, y), (1.25, 0)]) for i, y in enumerate((11.375, 8, 4.625), 1)],
        pivots=[(8, 8), (8, 11.375), (8, 8), (8, 4.625)])  # from green up, as they come on
    # Its bands run from wall to wall and it stands on its plate, so it is no letter A.
    base, bands = bend([(1.75, 14.25), (14.25, 14.25)], [0, 0]), [bend([(8-h, y), (8+h, y)], [0, 0]) for y, h in ((5.5, 2.325), (10, 3.315))]
    slits = [bar((0, y), (16, y), AIR, False) for y in (5.5, 10)]
    add('traffic-cone', 'square', bend([(3.75, 14.25), (6.5, 1.75), (9.5, 1.75), (12.25, 14.25)], [0, .5, .5, 0]), *bands, base,
        solid=(*plates(0, *apart(ease(cut(poly([(5.9, 1), (10.1, 1), (13, 14.25), (3, 14.25)], [1, 1, 0, 0]), *slits), .25))), base))
    # Head, quilt and legs are lines that end on each other's axis. The quilt of the solid is a plate under them: out to their edge it
    # was painted twice.
    head = bend([(2.75, 8.25), (2.75, 2.25), (13.25, 2.25), (13.25, 8.25)], [0, 1.5, 1.5, 0])
    side = bend([(1.75, 14.25), (1.75, 8.25), (14.25, 8.25), (14.25, 14.25)], [0, 1.5, 1.5, 0]), bend([(1.75, 12), (14.25, 12)], [0, 0])
    pillows = steady(1, box(4.5, 4.25, 7.5, 6.5, .75), box(8.5, 4.25, 11.5, 6.5, .75))
    add('bed', 'square', head, *side, *pillows, pivots=[(8, 10), (8, 7)],
        solid=(head, *side, *plates(0, box(1.75, 8.25, 14.25, 12, [1.5, 1.5, .25, .25])), *pillows))
    fly = poly([(8, 2), (15.25, 14), (.75, 14)], [.75, .75, .75])
    # The sides of the door run with those of the tent. In the solid it stops above the ground: open to it, the tent was an A without its bar.
    flap = [(8, 7.5), (11.75, 13.75), (4.25, 13.75)]
    add('tent', 'tray', *shell(0, fly), *steady(0, poly(flap, [.75, .25, .25])), solid=plates(0, cut(fly, ease(common(poly(flap, [.75, 0, 0]), box(0, 0, 16, 12.5, 0)), .5))))
    # The columns stand on the floor and carry the roof. Free of both they were loose bars.
    roof = poly([(8, .75), (15, 4.75), (15, 7), (1, 7), (1, 4.75)], 1.)
    row = *[bend([(x, 6.25), (x, 14.25)], [0, 0]) for x in (3.25, 8, 12.75)], bend([(1.75, 14.25), (14.25, 14.25)], [0, 0])
    add('bank', 'square', wall(1, roof), *row, pivots=[(8, 12), (8, 6)], solid=(*plates(1, roof), *row))
    # One gate. A row of windows crowded the teeth of the roof and was grey at 16 px, and two of them were eyes.
    roofs, rounds = [(1, 1), (6, 1), (6, 7.25), (10.5, 4.25), (10.5, 7.25), (15, 4.25), (15, 15), (1, 15)], [1, 1, .5, 1, .5, 1, 1.5, 1.5]
    gate = lambda foot, r: box(6.25, 10.25, 9.75, foot, [1, 1, r, r])
    add('factory', 'square', rim(0, roofs, rounds), *steady(0, gate(14.5, .25)), solid=plates(0, ease(cut(poly(roofs, rounds), gate(17, 0)), .25)))
    # Three teeth on a band no thicker than the pen, which stands out over the wall: a deeper one was a black bar on a line drawing.
    # The battlements and the gate keep their size: slimmed under the light pen, the corners went sharp and the notches became scoops.
    crown = poly([(1, 1), (4, 1), (4, 3.5), (6.5, 3.5), (6.5, 1), (9.5, 1), (9.5, 3.5), (12, 3.5), (12, 1), (15, 1), (15, 5), (1, 5)],
                 [.75, .75, .25, .25]*2+[.75]*4)
    keep, arch = join(crown, box(2.5, 4.75, 13.5, 15, [0, 0, 1.75, 1.75])), lambda foot, r: box(6.25, 9.75, 9.75, foot, [1.75, 1.75, r, r])
    add('castle', 'square', *steady(0, crown, arch(14.5, .25)), bend([(3.25, 4.25), (3.25, 14.25), (12.75, 14.25), (12.75, 4.25)], [0, 1, 1, 0]),
        pivots=[(8, 14)], solid=plates(0, ease(cut(keep, arch(17, 0)), .25)))
    # Two meridians that end on the middle of the wall: carried on to its edge, they were bumps there. The angle is that of the crossing.
    seam = degrees(acos((12**2+10.25**2-4.75**2)/(2*12*10.25)))
    gores = lambda a: [circle_arc(8-s*10.25, 6.25, 12, 90-s*90-a, 90-s*90+a) for s in (1, -1)]
    # Envelope, ropes and basket have one outline, and the ropes leave the envelope on its tangents: with a corner there the basket was
    # the cap of a bulb. The mouth of the envelope is a line inside.
    air = solid(belt((8, 6.25, 5.5), (9.75, 14, 1), (6.25, 14, 1)))
    under = ease(cut(common(grow(air, -PEN), box(0, 9, 16, 16, 0)), disc(8, 3.5, 8.25)))
    add('hot-air-balloon', 'upright', *shell(0, air), *[('Q', 0, 0, g) for g in gores(seam)], ('Q', 0, 0, circle_arc(8, 3.5, 7.5, 63, 117)),
        pivots=[(8, 7)], solid=plates(0, cut(air, under, *[ribbon(g, AIR) for g in gores(.7*seam)])))
    pump = box(1, 1, 8.5, 15, [1.75, 1.75, .75, .75])
    hose = bend([(8, 9), (10.5, 9), (10.5, 12.5), (14.25, 12.5), (14.25, 5.5), (12, 3.25)], [0, 1, 1.75, 1.75, .75, 0])
    add('fuel', 'square', *shell(0, pump), hose, pen((1.75, 6.5), (7.75, 6.5)), solid=(*plates(0, cut(pump, box(2.75, 2.75, 6.75, 5.75, .5))), hose))
    sign = turn(box(2.5, 2.5, 13.5, 13.5, 1.75), 45)
    # The head keeps its size with every pen, or it clots under the heavy one.
    stem, head = fillet_chain([(6.25, 9.75), (6.25, 7), (9.5, 7)], [0, 1.5, 0]), poly([(8.75, 4.75), (11.5, 7), (8.75, 9.25)], .5)
    add('road-sign', 'square', *shell(0, sign), ('Q', 1, 0, stem), *steady(1, head), solid=(*plates(0, cut(sign, ease(join(ribbon(stem, PEN), head), .25))), *plates(1)))


def health(add):
    heart = solid(heart_line())
    split = fillet_chain([(-1, 7.25), (5.25, 7.25), (6.5, 3.5), (8.75, 11.5), (10, 7.25), (17, 7.25)], [0, .5, 1, 1, .5, 0])
    # Its two ends stand off the walls by a unit or nearly so: where they are the heart has begun to close.
    trace = ribbon(fillet_chain([(4.875, 7.25), (5.75, 7.25), (6.625, 5.625), (8.75, 10), (9.75, 7.25), (11.125, 7.25)], [0, .5, .5, .5, .5, 0]))
    add('heart-pulse', 'square', ('V', 0, 0, heart_line()), *plates(1, trace), pivots=[(8, 8), (8, 7.5)],
        solid=(*plates(0, heart), ('Q', 1, 0, split)))
    capsule = turn(bar((8, -.75), (8, 16.75), 7.5), 45)
    half = lambda y0, y1: turn(ease(common(bar((8, -.75), (8, 16.75), 7.5), box(0, y0, 16, y1, 0))), 45)
    add('pill', 'square', *shell(0, capsule), *plates(0, half(8, 20)), solid=plates(0, half(-4, 7.5), half(8.5, 20)))
    pads = [disc(8, 8, 1)]
    add('bandage', 'square', *shell(0, capsule), *plates(0, *[turn(bar((4.75, 8+k*2.75), (11.25, 8+k*2.75)), 45) for k in (-1, 1)]), *plates(1, *pads),
        solid=(*plates(0, half(-4, 4.75), half(11.25, 20), cut(turn(box(4.25, 5.75, 11.75, 10.25, .25), 45), *pads)), *plates(1)))
    # The window under the handle is as high as the pen is wide, or the bold one shuts it.
    kit = box(1, 4.5, 15, 14.5, 2)
    handle = ('A', 0, 5, [(5, 5.25), (5, 1), (11, 1), (11, 5.25)])
    cross = ease(join(bar((5.5, 9.5), (10.5, 9.5), PEN), bar((8, 7), (8, 12), PEN)))
    add('first-aid', 'tray', *shell(0, kit), handle, *plates(0, cross), pivots=[(8, 2.25)], solid=(*plates(0, cut(kit, cross)), handle))
    ward = box(2, 1, 14, 15, 1.5)
    plus = shift(cross, 0, -3.25)
    # The door is a mass, as that of `apartment`: in walls of its own it had a speck of white.
    door = box(6.25, 10.5, 9.75, 17, [.75, .75, 0, 0])
    add('hospital', 'upright', *shell(0, ward), *plates(1, plus), *steady(0, ease(common(door, box(0, 0, 16, 14.75, 0)), .25)),
        solid=(*plates(0, ease(cut(ward, plus, door))), *plates(1)))
    crown = ((4.75, 5, 3.75), (11.25, 5, 3.75))
    tooth = round_(crown[0], (*valley(crown[0][:2], 3.75, crown[1][:2], 3.75, 3, -1), -3), crown[1],
                   (11.25, 13.25, 1.75), (8, 11.25, -1), (4.75, 13.25, 1.75))
    add('tooth', 'square', *shell(0, tooth), solid=plates(0, tooth))
    tube = fillet_chain([(1.75, 1.75), (1.75, 8), (8.25, 8), (8.25, 1.75)], [0, 3.25, 3.25, 0])
    cord = fillet_chain([(5, 8), (5, 14.25), (12.5, 14.25), (12.5, 8)], [0, 3, 3, 0])
    add('stethoscope', 'square', ('U', 0, 0, tube), ('U', 0, 0, cord), *plates(1, disc(12.5, 7.25, 2)), pivots=[(8, 8), (12.5, 7.25)], soft=True)
    # The figure is drawn with the pen of its ring: arms, trunk and legs.
    man = [('G', 1, 0, p) for p in ([(5, 7.5), (11, 7.5)], [(8, 7.5), (8, 9)], [(6.25, 11.25), (8, 9), (9.75, 11.25)])]
    add('accessibility', 'disc', ('C', 0, 0, [(8, 8), (7, 0)]), ('K', 1, 0, [(8, 4.75), (1, 0)]), *man)
    # The fold is one arc about the middle of the rim.
    ear = belt((3.25, 6.5, 0), (8, 6.5, 4.75), (7.75, 11.75, 2.5), (5, 12.75, 0), closed=False)
    add('ear', 'upright', ('U', 0, 0, ear), ('U', 1, 0, circle_arc(8, 6.5, 1.75, 180, 420)), pivots=[(8, 8), (8, 6.5)])
    bone = ease(join(disc(8, 7, 6), box(4.75, 9, 11.25, 15, [0, 0, 1.25, 1.25])), 1.5)
    sockets = [disc(x, 7.25, 1.5) for x in (6, 10)]
    add('skull', 'upright', *shell(0, bone), *plates(1, *sockets), pen((8, 12.75), (8, 14.25)),
        solid=(*plates(0, ease(cut(bone, *sockets, bar((8, 12), (8, 17))))), *plates(1)))

    sole, heel = foot(4.5, 3.5, -6)
    add('footprints', 'square', # The foot behind stands. The next one comes down heel first, then its sole.
        *plates(0, *foot(11.5, 7.25, 6)), *plates(1, heel, sole))


def faces(add):
    ball, eyes = disc(8, 8, 7), [disc(5.5, 6, 1), disc(10.5, 6, 1)]

    def face(name, mouth, look=eyes, gap=None, eye=(1, 1), lip=0, pivots=((8, 8), (8, 6))):
        # `eye` and `lip` are the parts of the eyes and of the mouth: one that moves by itself, or both as the face on the ball of the head.
        # An open round eye is a dot: it can be shut to a dash of the same pen.
        dots = [('K', i, 0, [p, (1, 0)]) for i, p in zip(eye, ((5.5, 6), (10.5, 6)))]
        add(name, 'disc', ('C', 0, 0, [(8, 8), (7, 0)]), *[r for n, (i, e) in enumerate(zip((*eye, *eye), look)) for r in ([dots[n]] if e in eyes else plates(i, e))], *plates(lip, *mouth), pivots=pivots,
            solid=(*plates(0, cut(ball, *(gap or look), *mouth)), *plates(1)))
    whole = dict(eye=(1, 1), lip=1, pivots=[(8, 8), (8, 8)])
    grin = arc(8, 7.5, 3.25, 150, 30, PEN)
    sulk = arc(8, 12.5, 3.25, 217, 323, PEN)
    lids = dict(eye=(1, 2), pivots=[(8, 8), (5.5, 6), (10.5, 6)])
    face('smile', [grin], **lids)
    face('frown', [sulk], **whole)
    face('meh', [bar((5, 10), (11, 10), PEN)], **lids)
    face('laugh', [bowl(8, 8.25, 3.5, .75)], eye=(0, 0), lip=1, pivots=[(8, 8), (8, 8.25)])
    # The shut eye is half as wide again as the open one: shorter, the two are the eyes of `smile` at 12 px.
    face('wink', [grin], [eyes[0], bar((8.5, 6), (11.75, 6), PEN)], **whole)
    face('surprised', [disc(8, 10.25, 1.5)], eye=(1, 2), lip=3, pivots=[(8, 8), (5.5, 6), (10.5, 6), (8, 10.25)])
    face('angry', [sulk], [bar((8+s*1.25, 6.75), (8+s*3.75, 5.375), PEN) for s in (-1, 1)], **whole)
    face('star-eyes', [bowl(8, 9.75, 2.5, .5)], [spark(5.5, 6.5, 1.25), spark(10.5, 6.5, 1.25)], eye=(1, 2), pivots=[(8, 8), (5.5, 6.5), (10.5, 6.5)])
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
    add('theater', 'upright', *shell(0, act), *plates(1, *show), solid=(*plates(0, cut(act, *show)), *plates(1)), soft=True)


def play(add):
    cup = box(4, 1, 12, 10, [.5, .5, 4, 4])
    # Its ears and its star are parts of their own: they go round the cup when it is turned.
    ears = [bend([(8+s*3.5, 2.75), (8+s*6.25, 2.75), (8+s*6.25, 7), (8+s*3, 7)], [0, .5, 2.25, 0], i) for i, s in ((1, 1), (2, -1))]
    foot = [('L', 0, 0, [(8, 9.5), (8, 14)]), ('L', 0, 0, FOOT)]
    front, mark = cut(cup, star(8, 5.25, 2.75, corner=.5))
    add('trophy', 'square', *shell(0, cup), *ears, *foot, pivots=[(8, 14), (8, 5), (8, 5), (8, 5.25)],
        solid=(*plates(0, [front]), *plates(3, [mark]), *ears, *foot))
    tails = [poly([(8+s*5.75, 1), (8+s*2.25, 1), (8+s*.5, 4), (8+s*3.75, 5.25)], .25) for s in (-1, 1)]
    coin = disc(8, 10.25, 4.75)
    tails = [ease(cut(t, grow(coin))) for t in tails]
    badge = star(8, 10.35, 2.75, corner=.5)
    add('medal', 'upright', *plates(0, *tails), *shell(1, coin), *plates(1, disc(8, 10.25, 1.25)), pivots=[(8, 1), (8, 10.25)],
        solid=(*plates(0, *tails), *plates(1, cut(coin, badge))))
    pad = round_((5, 6.25, 3.25), (11, 6.25, 3.25), (12.75, 11.25, 2.25), (8, 13.75, -3), (3.25, 11.25, 2.25))
    keys = [ease(join(bar((4, 7), (7.5, 7), 1.25, False), bar((5.75, 5.25), (5.75, 8.75), 1.25, False))), disc(10.75, 7, 1)]
    add('gamepad', 'tray', *shell(0, pad), *steady(1, keys[0]), *plates(2, keys[1]), pivots=[(8, 8.75), (5.75, 7), (10.75, 7)],
        solid=(*plates(0, pad), *[('Q', i, 0, rail(key[0], True)) for i, key in enumerate(keys, 1)]))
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
    lace = ease(join(bar((2.75, 8), (13.25, 8)), *[bar((x, 5.75), (x, 10.25)) for x in (6, 10)]))
    add('football', 'square', *shell(0, skin), *plates(0, turn(lace, -45)), solid=plates(0, cut(skin, turn(lace, -45))))
    disks = [box(3.5, 3, 6.25, 13, .75), box(9.75, 3, 12.5, 13, .75)]
    ends = [bar((x, 5.25), (x, 10.75), PEN) for x in (1.75, 14.25)]
    add('dumbbell', 'strip', ('L', 0, 0, [(6, 8), (10, 8)]), *plates(1, *disks, *ends))
    horn = poly([(5.25, 4), (12, 10.75), (1, 15)], [.75, .75, .75])
    # In the order in which they leave the mouth: the streamer with the one ahead of it, and the two beside them. Each comes
    # out of the line of the mouth on its own way from the point of the horn.
    burst = ('L', 1, 0, [(10, 6), (11.75, 4.25)]), *plates(1, disc(13.75, 2.25, 1)), *plates(2, disc(8.5, 2.25, 1)), *plates(3, disc(13.75, 7.5, 1))
    add('party', 'square', *shell(0, horn), *burst, pivots=[(2, 14), (8.1, 7.9), (6.5, 6.3), (9.7, 9.5)], solid=(*plates(0, horn), *burst))
    # A star looks out of the box: its lowest point is behind the rim, so it ends in one level edge, a unit over it. The points stand at every
    # 72 degrees from the right-hand one, 14 below the level, and the hollows between them; where the two lowest sides meet the edge it is cut.
    rim, (x, y), r = 7.5, (5.5, 5.14), 4
    at = lambda k: polar(x, y, r*(.6 if k % 2 else 1), 14-36*k)
    seen = lambda a, b: (a[0]+(b[0]-a[0])*(rim-1-a[1])/(b[1]-a[1]), rim-1)
    star_ = poly([seen(at(0), at(-1)), *map(at, range(6)), seen(at(5), at(6))], [.5, .5, .25, .5, .25, .5, .25, .5])
    # The dot and the wedge are loose and turn each about its own middle. The slot is a hand's: near the rim, as far as the line of that lets it.
    dot_, wedge, crate = (10.5, 2), (13, 4.75), ('B', 0, (9, 0), [(2.5, rim), (13, rim), (13, 15), (2.5, 15)])
    slot = lambda y, side: ('G', 0, side, [(6.75, y), (8.75, y)])
    things = (*steady(1, star_), *steady(2, disc(*dot_, 1)), *steady(3, poly([polar(*wedge, 1.75, 120*i) for i in range(3)], .5)))
    add('toy-box', 'square', crate, slot(11, 0), *things, solid=(crate, slot(9.5, (0, 0)), *things), pivots=[(7.75, 15), (x, rim-1), dot_, wedge])
    pent = poly([polar(8, 8, 2.75, -90+72*i) for i in range(5)], .25)
    seams = [bar(polar(8, 8, .5, -90+72*i), polar(8, 8, 6.5, -90+72*i)) for i in range(5)]
    panels = ease(cut(ball, grow(pent), *[bar(polar(8, 8, 2.5, -90+72*i), polar(8, 8, 9, -90+72*i)) for i in range(5)]))
    add('soccer', 'disc', ('C', 0, 0, [(8, 8), (7, 0)]), *plates(0, pent, *seams), solid=plates(0, pent, panels))
    pennant = poly([(9.75, 1), (15.25, 3.75), (9.75, 6.5)], [.5, .75, .5])
    add('golf', 'square', *rails(0, trim(chain(circle_arc(11.75, 12.5, 1.75, -90, 90), line((11.75, 14.25), (4.25, 14.25)), circle_arc(4.25, 12.5, 1.75, 90, 270), line((4.25, 10.75), (11.75, 10.75)), closed=True), grow(box(7.25, 1, 8.75, 12, 0), HALO))),
        ('L', 0, 0, [(8, 1.75), (8, 11.75)]), *plates(1, pennant), pivots=[(8, 13), (9.75, 3.75)],
        solid=(*plates(0, ease(cut(box(1.75, 10.5, 14.25, 15, 2.25), grow(box(7.25, 1, 8.75, 12.25, [0, 0, .75, .75]))))), ('L', 0, 0, [(8, 1.75), (8, 11.5)]), *plates(1, pennant)), body=())
    # Leant over, or they are the eyes and the mouth of a face.
    holes = [(7, 5), (10.5, 6), (7, 8.5)]
    add('bowling', 'disc', ('C', 0, 0, [(8, 8), (7, 0)]), *[bead(*p, 1, 1) for p in holes], pivots=[(8, 8)],
        solid=(*plates(0, cut(ball, *[disc(*p, 1) for p in holes])), *plates(1)))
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
    # The bells are what rings, and the clock under them stands.
    lugs = [('L', 1, 0, [(1.75, 4), (4, 1.75)]), ('L', 1, 0, [(14.25, 4), (12, 1.75)])]
    dial = disc(8, 8.75, 6.25)
    hands = ribbon(fillet_chain([(8, 5.75), (8, 8.75), (10.5, 10)], [0, 1, 0]), PEN)
    add('alarm-clock', 'square', *shell(0, dial), *plates(0, hands), *lugs, pivots=[(8, 14.25), (8, 8.75)], solid=(*plates(0, cut(dial, hands)), *lugs))
    bow = ribbon(chain(line((4.75, 3.25), (4.75, 10.75)), circle_arc(8, 10.75, 3.25, 180, 0), line((11.25, 10.75), (11.25, 3.25))), 4.5, False)
    bow = turn(ease(bow), 45)
    joints = [bar((2, 6), (7.25, 6), AIR, False), bar((8.75, 6), (14, 6), AIR, False)]
    joints = [turn(j, 45) for j in joints]
    jar = poly([(5.5, 1), (10.5, 1), (10.5, 6), (14.75, 15), (1.25, 15), (5.5, 6)], [.25, .25, .5, 1.75, 1.75, .5])
    lip = ('L', 0, 0, [(4.75, 1.75), (11.25, 1.75)])
    # The same two bubbles in both, in the middle of what is in the jar.
    bubbles = disc(6.25, 12, .75), disc(9.25, 11.25, .75)
    add('flask', 'square', *shell(0, jar), lip, *plates(1, bar((4, 8.75), (12, 8.75)), *bubbles), pivots=[(8, 1.75), (8, 8.75)], solid=(*plates(0, ease(cut(jar, box(0, -2, 16, 1.5, 0), *bubbles))), lip))
    # The claw runs on as the top of the head, and the handle is its near side: two lines of the pen. Only the head is filled.
    head, hold = [('U', 0, 0, spin(run, 45)) for run in (fillet_chain([(2.75, 4.5), (5, 1.25), (13, 1.25), (13, 6), (8.5, 6)], [0, 2.5, .75, .75, 0]), line((8.5, 1.25), (8.5, 14.75)))]
    add('hammer', 'square', head, hold, pivots=[(3, 14)], solid=(*plates(0, turn(box(8.5, 1.25, 13, 6, .75), 45)), head, hold))
    stick = turn(box(1.25, 4.5, 14.75, 11.5, 1), -45)
    marks = lambda edge: [('U', i, 0, spin(line((x, edge), (x, y)), -45)) for i, x, y in ((1, 4.75, 6.75), (2, 8, 8.25), (3, 11.25, 6.75))]
    add('ruler', 'square', wall(0, stick), *marks(5.25), pivots=[(8, 8)]*4, solid=(*plates(0, *engraved(stick, *marks(3))), *plates(1), *plates(2), *plates(3)))
    seat = poly([(1.25, 6), (4, 6), (4, 9), (12, 9), (12, 6), (14.75, 6), (14.75, 13.5), (1.25, 13.5)], [1.25, 1.25, .25, .25, 1.25, 1.25, 1.5, 1.5])
    # The back is one closed line and the arms a second one that sets out from it.
    rest = 'U', 0, 0, fillet_chain([(4.75, 1.75), (11.25, 1.75), (11.25, 9), (4.75, 9)], [2, 2, .25, .25], True)
    arms, legs = bend([(4.75, 6.75), (2, 6.75), (2, 12.75), (14, 12.75), (14, 6.75), (11.25, 6.75)], [0, 1.25, 1, 1, 1.25, 0]), [bend([(x, 12.75), (x, 14.25)], []) for x in (4, 12)]
    add('armchair', 'tray', rest, arms, *legs, solid=(*plates(0, seat, box(5, 1, 11, 8, [2.5, 2.5, .25, .25])), *legs))
    shade = poly([(5, 1), (11, 1), (13.75, 8), (2.25, 8)], [.75, .75, .75, .75])
    stand = ('L', 0, 0, [(8, 7.75), (8, 14)]), ('L', 0, 0, [(4.75, 14.25), (11.25, 14.25)])
    add('lamp', 'upright', *shell(1, shade), *stand, pivots=[(8, 14), (8, 8)], solid=(*plates(1, shade), *stand))
    set_ = box(1, 4.5, 15, 14.75, 2.25)
    aerial = bend([(5, 1.75), (8, 4.75), (11, 1.75)], .25, 1)
    dials = lambda x: [disc(x, 8, .75), disc(x, 11, .75)]
    add('tv', 'square', *shell(0, set_), aerial, *plates(0, *dials(11.5)), pivots=[(8, 10), (8, 4.75)],
        solid=(*plates(0, cut(set_, box(3, 6.5, 10, 12.75, 1), *dials(12.25))), aerial), body=plates(0, set_))
    wireless = box(1, 5.75, 15, 14.75, 1.75)
    cone_, slot = disc(5.75, 10.25, 1.75), bar((9.5, 10.25), (12.25, 10.25))
    aerial = pen((4.5, 6.25), (9, 1.75), part=1)
    add('radio', 'square', *shell(0, wireless), aerial, *plates(0, cone_, slot), pivots=[(8, 10), (4.5, 6.25)],
        solid=(*plates(0, cut(wireless, cone_, slot)), aerial))
    whole = poly([(1, 4.25), (7.25, 4.25), (11.5, 1), (11.5, 13), (7.25, 9.75), (1, 9.75)], [2.75, .5, 1, 1, .5, 2.75])
    grip, voice = bend([(3.75, 9), (3.75, 14.25), (7.5, 14.25), (7.5, 9.25)], [0, 1.25, 1.25, 0]), ('U', 1, 0, circle_arc(10.5, 7, 3.75, -38, 38))
    add('megaphone', 'square', wall(0, whole), grip, voice, pivots=[(4, 8), (10.5, 7)], solid=(*plates(0, whole), grip, voice),
        turned=[(5.6, 12)])
    # The board is a line as well, so the cap ends on its axis and the tassel hangs from its corner.
    rhomb = [(8, 2.5), (14.25, 5.5), (8, 8.5), (1.75, 5.5)]
    board = grow(poly(rhomb, 0), PEN/2)
    robe = ease(cut(box(4, 6, 12, 13, [0, 0, 3.25, 3.25]), grow(board)), .5)
    tassel = ('L', 1, 0, [(14.25, 5.5), (14.25, 9.5)])
    add('graduation-cap', 'tray', ('L', 0, 0, rhomb+rhomb[:1]), bend([(4.75, 7), (4.75, 12.25), (11.25, 12.25), (11.25, 7)], [0, 2.5, 2.5, 0]), tassel, pivots=[(8, 8), (14.25, 6)],
        solid=(*plates(0, board, robe), tassel), body=plates(0, poly(rhomb, 0), box(4.75, 6, 11.25, 12.25, [0, 0, 2.5, 2.5])))
    tee = [(5.25, 1.5), (8, 4), (10.75, 1.5), (15.25, 4), (14, 8), (12, 8), (12, 14.5), (4, 14.5), (4, 8), (2, 8), (.75, 4)]
    add('shirt', 'square', rim(0, tee, [.75, 2.75, .75, .75, .75, .25, .75, .75, .25, .75, .75]), solid=plates(0, poly(tee, [.75, 2, .75, 1, 1, .25, 1, 1, .25, 1, 1])))
    nap, hold = box(1, 1, 12.25, 6, 1), box(5.75, 11, 8.75, 15, [.25, .25, 1, 1])
    crank = bend([(12, 3.5), (14.25, 3.5), (14.25, 8.25), (7.25, 8.25), (7.25, 11.5)], [0, .75, .75, .75, 0])
    add('paint-roller', 'square', *shell(0, nap), crank, *plates(0, hold), pivots=[(7, 14)], solid=(*plates(0, nap, hold), crank))
    pad_, rings, label = box(2.75, 1, 14.25, 15, 1.25), plates(0, *[bar((1, y), (4, y)) for y in (5, 11)]), bar((5.75, 5.5), (11.25, 5.5))
    add('notebook', 'square', *shell(0, pad_), *rings, *plates(1, label), pivots=[(8, 8), (8.5, 5.5)], solid=(*plates(0, cut(pad_, label)), *rings))
    # The hook turns into its neck on a circle that touches both, wide enough for the bold pen, and then runs straight down.
    lean_ = degrees(acos(1.75/3.75))
    neck = 3.75+3.75*sin(acos(1.75/3.75))
    hook = chain(circle_arc(8, 3.75, 2, 185, 360+lean_), circle_arc(9.75, neck, 1.75, 180+lean_, 180), line((8, neck), (8, 8)))
    add('hanger', 'tray', ('U', 0, 0, hook),
        ('U', 0, 0, fillet_chain([(8, 8), (15.5, 13.5), (.5, 13.5)], [1, 1.25, 1.25], True)), pivots=[(8, 2.5)])
    gable = poly([(8, 1), (15, 4.5), (15, 15), (1, 15), (1, 4.5)], [.75, 1, .75, .75, 1])
    bay = box(4, 6.75, 12, 17, [.5, .5, 0, 0])
    walls = [(1.75, 14.25), (1.75, 5), (8, 1.75), (14.25, 5), (14.25, 14.25)]
    # Slats and walls are lines of one kind, so they keep one pitch and one ground at every pen.
    add('garage', 'square', bend(walls, [0, 1, .75, 1, 0]), *[bend([(4.75, y), (11.25, y)], [], 1) for y in (8.25, 11.25, 14.25)],
        solid=(*plates(0, ease(cut(gable, bay))), *plates(1, *[box(5, y, 11, y+1.75, .25) for y in (7.75, 10.5, 13.25)])), body=plates(0, poly(walls, [0, 1, .75, 1, 0])))
    orb = disc(8, 6.75, 5.75)
    plinth = ease(cut(box(3, 10, 13, 15, [0, 0, 1.25, 1.25]), grow(orb)), .5)
    glint = spark(8, 6.75, 2.5)
    add('crystal-ball', 'upright', *shell(0, orb), *steady(1, glint), *steady(0, plinth), pivots=[(8, 13), (8, 6.75)], solid=(*plates(0, cut(orb, glint), plinth), *plates(1)))
    # One outline from the handle to the hairs, and one line across it. Filled, the handle needs no white and is slimmer.
    brush = lambda x, r, s: poly([(x, 1), (16-x, 1), (16-x, 5.75), (13.75, 5.75), (13.75, 15), (2.25, 15), (2.25, 5.75), (x, 5.75)], [r, r, s, 1.5, 1, 1, 1.5, s])
    hair = [bend([(3, 9.5), (13, 9.5)], []), *[bend([(x, 14.25), (x, 12)], [], 1) for x in (6.25, 9.75)]]
    add('brush', 'upright', wall(0, brush(5.75, 2.25, 1)), *hair, pivots=[(8, 2), (8, 9.5)], solid=plates(0, *engraved(brush(6.25, 1.75, .75), pen((0, 9.5), (16, 9.5)), *[pen((x, 12), (x, 17)) for x in (6.25, 9.75)])))
    # Brim, body and handle meet on their axes.
    pail = poly([(2.5, 7.5), (13.5, 7.5), (12.25, 15), (3.75, 15)], [.25, .25, 1.5, 1.5])
    brim, lift = bend([(2.5, 6), (13.5, 6)], []), ('U', 1, 0, circle_arc(8, 6, 4.25, 180, 360))
    add('bucket', 'upright', brim, bend([(3.5, 6), (4.5, 14.25), (11.5, 14.25), (12.5, 6)], [0, .75, .75, 0]), lift, pivots=[(8, 1.75)], solid=(brim, *plates(0, pail), lift))
    add('ladder', 'upright', ('L', 0, 0, [(4.25, 1.75), (4.25, 14.25)]), ('L', 0, 0, [(11.75, 1.75), (11.75, 14.25)]), *[('L', 1, 0, [(4.25, y), (11.75, y)]) for y in (4, 8, 12)])
    torch = poly([(3, 5), (13, 5), (13, 6.5), (11, 9.5), (11, 15), (5, 15), (5, 9.5), (3, 6.5)], [1, 1, 1, .5, 1.75, 1.75, .5, 1])
    beams = [bend(run, [], 1) for run in ([(3.25, 2), (4, 3)], [(8, 1.75), (8, 2.75)], [(12.75, 2), (12, 3)])]
    add('flashlight', 'upright', wall(0, torch), bend([(5.75, 9.5), (10.25, 9.5)], []), *beams, solid=(*plates(0, *engraved(torch, pen((0, 9.5), (16, 9.5)))), *beams))
    # A flame that leans: two circles for its sides, each touching the round foot and the small tip from within.
    sides = [(*circle_circle_intersect((8, 4), 2.5, (8.5, 1.5), 3.5, s)[0], 4) for s in (1, -1)]
    flame, dish = steady(1, round_((8, 4, 1.5), max(sides), (8.5, 1.5, .5), min(sides))), bend([(3, 14.25), (13, 14.25)], [])
    add('candle', 'upright', *flame, bend([(6, 14.25), (6, 7.25), (10, 7.25), (10, 14.25)], [0, 1, 1, 0]), dish, pivots=[(8, 14), (8, 5.5)],
        solid=(*flame, *plates(0, box(5.25, 6.5, 10.75, 14.25, [1.75, 1.75, .25, .25])), dish))
    # The leaf lies in its frame. That is seen once the leaf is open, and is not there while it is shut.
    frame = lambda foot: fillet_chain([(3.75, foot), (3.75, 1.75), (12.25, 1.75), (12.25, foot)], [0, 1, 1, 0])
    # The sill is a line of the same kind as the jambs, so they end on its axis at every pen.
    sill = bend([(1.75, 14.25), (14.25, 14.25)], [])
    leaf = cut(box(3, 1, 13, 14.25, [1.75, 1.75, .25, .25]), disc(9.75, 8, 1))
    add('door', 'upright', *rails(2, [frame(14.25)]), *rails(1, [frame(14.25)]), sill, *plates(2, disc(9.5, 8, 1)), pivots=[(8, 8), (8, 8), (3.75, 14.25)], hidden=(1,),
        solid=(('U', 1, 0, frame(14.25)), *plates(2, leaf), sill))
    gong = ('U', 0, 0, circle_arc(8, 13, 5.25, 180, 360)), bend([(1.75, 13), (14.25, 13)], [])
    # The knob goes down into its neck, which stands, and the sound leaves the bell on both sides of it.
    neck, press = bend([(8, 6.5), (8, 7.75)], []), (bend([(8, 4.75), (8, 6.5)], [], 2), bend([(6.75, 4.75), (9.25, 4.75)], [], 2))
    sound = [pen(polar(8, 13, 8.25, a), polar(8, 13, 10.25, a), part=1) for a in (-128, -52)]
    add('service-bell', 'tray', *gong, neck, *sound, *press, hidden=(1,), pivots=[(8, 13), (8, 13), (8, 5)], solid=(*plates(0, dome(8, 13, 6)), gong[1], neck, *sound, *press))


def devices(add):
    """Joined to the older groups: Interface and State."""
    charged(add, 'battery', 1)
    charged(add, 'battery-low', .25, 1)
    socket = box(3, 5, 13, 11.5, [1.25, 1.25, 4, 4])
    prongs = [('L', 0, 0, [(x, 1.75), (x, 5.5)]) for x in (5.75, 10.25)]
    add('plug', 'upright', *shell(0, socket), *prongs, ('L', 0, 0, [(8, 11), (8, 14.25)]), pivots=[(8, 14)])
    shell_, wheel = box(3.25, 1, 12.75, 15, 4.5), bar((8, 3.75), (8, 6.75), PEN)
    add('mouse', 'upright', *shell(0, shell_), *plates(1, wheel), pivots=[(8, 8), (8, 5)], solid=(*plates(0, cut(shell_, wheel)), *plates(1)))
    # Solid and outline have one frame, or their corners differ.
    cabinet, tweeter, cone = ('B', 0, 9, [(2.5, 1), (13.5, 1), (13.5, 15), (2.5, 15)]), disc(8, 4.25, .75), disc(8, 9.5, 3)
    add('speaker', 'upright', cabinet, *plates(0, tweeter), *plates(1, ring(8, 9.5, 3, PEN)), pivots=[(8, 8), (8, 9.5)],
        solid=(cabinet, *plates(0, tweeter), *plates(1, cone, disc(8, 9.5, 1.5))))
    # Two ridges with the same white all the way down, closing a little towards the root of the finger, and no two ends on one height.
    def ridge(top, left, right):
        side = top+22
        return chain(circle_arc(30, 8, side, 180-degrees(asin(left/side)), 180), circle_arc(8, 8, top, 180, 360),
                     circle_arc(-14, 8, side, 0, degrees(asin(right/side))))
    add('fingerprint', 'square', ('U', 2, 0, ridge(6.25, 2.75, 5.25)), ('U', 1, 0, ridge(3.25, 6.25, 3.25)), ('L', 0, 0, [(8, 8.75), (8, 12.25)]))
    add('scan', 'square', *CORNER_MARKS, ('L', 1, 0, [(4.25, 8), (11.75, 8)]))
    add('face-id', 'square', *CORNER_MARKS, ('K', 1, 0, [(5.5, 5.5), (1, 0)]), ('K', 2, 0, [(10.5, 5.5), (1, 0)]), *plates(0, arc(8, 7.5, 3.25, 145, 35, PEN)), pivots=[(8, 8), (5.5, 5.5), (10.5, 5.5)])
    add('password', 'strip', *shell(0, box(1, 3.5, 15, 12.5, 2)), *[('O', i, 0, [(x, 8), (1, 0)]*2) for i, x in ((1, 5), (2, 8), (3, 11))])
    plus = ease(join(bar((5.25, 9.75), (10.75, 9.75), PEN), bar((8, 7), (8, 12.5), PEN)))
    calendar(add, 'calendar-plus', plus)
    calendar(add, 'calendar-check', Line((), None, [(kind, run) for kind, _, _, run in tick(8, 9.625)]), carved(tick(8, 10.625)))
    calendar(add, 'calendar-minus', bar((5.25, 9.75), (10.75, 9.75), PEN))


def draw(add):
    travel(add)
    health(add)
    faces(add)
    play(add)
    objects(add)
    devices(add)
