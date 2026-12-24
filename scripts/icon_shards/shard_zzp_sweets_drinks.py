"""Sweet things, what is poured, and what stands on the table."""
from math import asin, degrees, sqrt

from icon_cut import PEN, box, common, cut, disc, ease, join, oval, pen, plates, poly, rail, ribbon, shell, solid, turn
from icon_geom import belt, chain, circle_arc, fillet_chain, line, polar, spin, valley
from icon_parts import bend, lobed, rim, wall

MARK = 0, 0   # a cut that stays a mark and does not run out over the edge


def mark(*points, part=0):
    """A straight line that is a mark in the solid too, with its two round ends."""
    return 'G', part, MARK, list(points)


def dot(x, y, r=.75, part=0):
    """A dot in a small white. It does not grow with the pen, or it would touch its neighbour beside a heavy one."""
    return 'O', part, 0, [(x, y), (r, 0)]*2


def hole(shape, part=0):
    """A hole of its own shape in what is filled."""
    return [('Q', part, 0, rail(loop, True)) for loop in shape]


def frame(x0, y0, x1, y1):
    """The four corners of a `B` that stands straight."""
    return [(x0, y0), (x1, y0), (x1, y1), (x0, y1)]


def mirrored(*runs):
    """The other half of an outline that is told from the middle of its top, clockwise, to the middle of its foot."""
    return [*runs, *[[(16-x, y) for x, y in run[::-1]] for run in runs[::-1]]]


def coil(x, y, start, count, out=0.):
    """A line that winds inwards with the clock from the angle `start`, in quarter circles each .75 less than the one before, so that a whole
    turn is 3 units, moved outwards by `out`."""
    runs = []
    for i in range(count):
        a = start+90*i
        runs.append(circle_arc(x, y, 6.25-.75*i+out, a, a+90))
        x, y = polar(x, y, .75, a+90)
    return runs


def baked(add):
    # Eight lobes round the square and four grooves right through: with straight sides it was a table, with a butter pat on it a keyboard.
    iron = lobed(*[(x, y, 2.5, 1) for x, y in ((4, 4), (8, 4), (12, 4), (12, 8), (12, 12), (8, 12), (4, 12), (4, 8))])
    add('waffle', 'square', *shell(0, iron), *[('G', 0, 0, [(x, 2.5), (x, 13.5)]) for x in (6, 10)], *[('G', 0, 0, [(2.5, y), (13.5, y)]) for y in (6, 10)], soft=True)

    # Each cake hangs on the line of the one above, so three make a stack and no pile of coins. The butter is a low square pat: a round one
    # was the knob of a lid. The syrup is a tongue of the upper cake that hangs before the next one: as a line of the pen it was a hook.
    def side(y, s):
        return circle_arc(8+s*4.5, y+1.75, 1.75, -90 if s > 0 else 90, 90 if s > 0 else 270)

    x = 9
    tongue = [circle_arc(x+2, 7.75, .5, 270, 180), line((x+1.5, 7.75), (x+1.5, 8.75)), circle_arc(x, 8.75, 1.5, 0, 180), line((x-1.5, 8.75), (x-1.5, 7.75)), circle_arc(x-2, 7.75, .5, 0, -90)]
    top = 'U', 0, 0, chain(line((3.5, 3.75), (12.5, 3.75)), side(3.75, 1), line((12.5, 7.25), (x+2, 7.25)), *tongue, line((x-2, 7.25), (3.5, 7.25)), side(3.75, -1), closed=True)
    under = [('U', 0, 0, chain(side(y, 1), line((12.5, y+3.5), (3.5, y+3.5)), side(y, -1))) for y in (7.25, 10.75)]
    add('pancakes', 'square', top, *under, *plates(0, box(5.5, 1.875, 10.5, 4, [.75, .75, .25, .25])),
        solid=(*[('B', 0, 7, frame(1, y, 15, z)) for y, z in ((3, 6.5), (7.5, 10.5), (11.5, 15))], *hole(box(x-2.125, 7, x+2.125, 9.75, [.25, .25, 1.75, 1.75])),
               pen((x-.375, 5.5), (x-.375, 8), (x+.375, 8), (x+.375, 5.5)), pen((6.25, 3.5), (6.25, 2.625), (9.75, 2.625), (9.75, 3.5))))

    # The outer turn closes on the roll in a round end. Square to the turn below, that end was the stick of a lollipop. The solid is one band
    # two units wide with a unit of air all the way in, and the air ends round as well.
    a = 45
    outer, inner = coil(8, 8, a, 9, .75), coil(8, 8, a, 5, -1.25)
    (u, v), (p, q) = outer[-1][-1], inner[-1][-1]
    band = chain(circle_arc(*polar(8, 8, 6, a), 1, a-180, a), *outer, circle_arc((u+p)/2, (v+q)/2, .5, a+990, a+810), *[arc[::-1] for arc in inner[::-1]], closed=True)
    add('cinnamon-roll', 'disc', ('U', 0, 0, chain(circle_arc(*polar(8, 8, 4.75, a), 1.5, a-180, a), *coil(8, 8, a, 7))), solid=[('P', 0, 0, band)])

    # From the side: from above the rim and the slits were a seal. The dish is wide at its foot and slants, or it is a muffin.
    # The crust stands out on both sides: flush with the dome it stepped back under a heavy pen. The slits are as far from the dome as from the crust
    # and from each other.
    crust, slits = box(1, 8, 15, 10, 1), ((5.625, 6), (8, 5.5), (10.375, 6))
    add('pie', 'square', ('U', 0, 0, circle_arc(8, 8.5, 5.75, 180, 360)), *plates(0, crust), ('A', 0, 7, [(2.2, 9.6), (3.75, 14.5), (12.25, 14.5), (13.8, 9.6)]),
        *[('I', 0, PEN, [(x, y), (x, 6.375)]*3) for x, y in slits],
        solid=(*plates(0, ease(common(disc(8, 8.5, 6.5), box(0, 0, 16, 7, 0)), .5), crust), ('B', 0, (7, 0), [(2.6, 11), (13.4, 11), (12.25, 14.5), (3.75, 14.5)]),
               *[mark((x, y-1.25), (x, 5.5)) for x, y in slits]))

    # The caramel is the dark part and hangs in three runs, in the solid too.
    flan, plate = poly([(4, 1.75), (12, 1.75), (13.5, 12.5), (2.5, 12.5)], [2.25, 2.25, .75, .75]), pen((1.75, 14.25), (14.25, 14.25))

    def drips(outer, middle, f, *ends):
        """Three runs side by side, from the right to the left, with clefts of the radius `f`, and what is before and after them."""
        half = [*ends, outer, (*valley(outer[:2], outer[2], middle[:2], middle[2], f, -1), -f)]
        return *half, middle, *[(16-x, y, r) for x, y, r in half[::-1]]

    # Its shoulders and its outer runs lie in the wall of the flan: flush with the edge they were a bump on it. In the solid the line leaves
    # nearly level, or the flan has two horns.
    caramel = belt(*drips((11, 5.25, 1), (8, 4.5, 1.75), .25, (10, 4, 2)))
    add('pudding', 'square', *shell(1, flan), ('P', 1, 0, caramel), plate, pivots=[(8, 8), (8, 13)],
        solid=(*shell(1, flan), ('Q', 1, 0, belt(*drips((11.25, 4.75, 1.75), (8, 4.75, 1.75), .75, (14.5, 5.5, 0)), closed=False)), plate))


def sweets(add):
    # The foot of each shell is scalloped and the cream stands back between them: without the foot it was a burger. Of the four lobes
    # the outer two run up into the sides, and they meet at 4.5 and 11.5.
    meet = 4.25+sqrt(4-1.5**2)
    a, b, y = degrees(asin(1.5/2)), degrees(asin(1.75/2.5)), meet-sqrt(2.5**2-1.75**2)
    lid = ease(solid(chain(line((4, 1.25), (12, 1.25)), circle_arc(12, 4.25, 3, -90, 0), circle_arc(13, 4.25, 2, 0, 90+a), *[circle_arc(x, y, 2.5, 90-b, 90+b) for x in (9.75, 6.25)],
                           circle_arc(3, 4.25, 2, 90-a, 180), circle_arc(4, 4.25, 3, 180, 270), closed=True)), .25)
    add('macaron', 'square', *shell(0, lid), *shell(0, turn(lid, 180, (8, 8))), pen((3.25, 8), (12.75, 8)))

    # Broad enough for stripes: a line with a hook is the grip of an umbrella. They lean to the axis everywhere, also round the bend, and
    # in the solid they are marks: cut right through, they left it in shards.
    x, y, r, foot = 4.25, 7.25, 3.75, 12.5
    cane = ribbon(chain(line((x, foot), (x, y)), circle_arc(x+r, y, r, 180, 360), line((x+2*r, y), (x+2*r, 9))), 5)

    def stripe(s, o, k=.5):
        """Across the cane at the length s from its foot, o to each side."""
        if s < foot-y:
            return [(x-o, foot-s+k*o), (x+o, foot-s-k*o)]
        a, d = 180+degrees((s-foot+y)/r), degrees(k*o/r)
        return [polar(x+r, y, r+o, a-d), polar(x+r, y, r-o, a+d)]

    at = 1.6, 6.3, 11.1, 15.9
    add('candy-cane', 'square', wall(0, cane), *[('G', 0, 0, stripe(s, 1.75)) for s in at], solid=(*plates(0, cane), *[mark(*stripe(s, 1)) for s in at]))

    # One outline of arcs. The arms lie level and the legs are short: with every limb at the same angle it was a flower. The hollows are
    # rounder than they look, for a closed line gives half a pen of them away, and the legs are as wide as the arms, or the white in them is a needle.
    neck, pit = sqrt(4.5**2-1.25**2), sqrt(2.75**2-2**2)
    chin, hip = degrees(asin(1.25/4.5)), degrees(asin(2/2.75))
    man = solid(chain(circle_arc(8, 4.25, 3.25, -180-chin, chin), *mirrored(
        circle_arc(8+neck, 5.5, 1.25, 180+chin, 90), line((8+neck, 6.75), (13.25, 6.75)), circle_arc(13.25, 8.5, 1.75, -90, 90), line((13.25, 10.25), (11.25+pit, 10.25)),
        circle_arc(11.25+pit, 11.25, 1, -90, -180-hip), circle_arc(11.25, 13.25, 1.75, -hip, 180), circle_arc(8, 13.25, 1.5, 0, -90)), closed=True))
    add('gingerbread-man', 'square', *shell(0, man), *[dot(8, y) for y in (6.375, 8.75)])


def table(add):
    # A round pot, and the honey is what runs down it from the rim, one thread longer than the other. With a drop on it the jar held anything.
    pot, brim, threads = box(1.75, 3.75, 14.25, 15, [2.5, 2.5, 4.5, 4.5]), box(3, 1, 13, 4.5, 1), ((6, 8), (10, 10.25))
    add('honey', 'square', *shell(0, pot), *plates(0, brim), *[pen((x, 4), (x, y)) for x, y in threads],
        solid=(*plates(0, brim, box(1.75, 5.5, 14.25, 15, [.75, .75, 4.5, 4.5])), *[mark((x, 5.25), (x, y)) for x, y in threads]))

    # Tall and wider than its nozzle, with the sauce seen in it: low, with a drop on it, it held glue. The wave is level where it meets the walls.
    flask = 'B', 0, 8, frame(4, 5, 12, 15)
    a, y = degrees(asin(1.5/2)), 11.25-sqrt(4*2**2-3**2)
    wave = circle_arc(5, 11.25, 2, -90, a-90), circle_arc(8, y, 2, 90+a, 90-a), circle_arc(11, 11.25, 2, -90-a, -90)
    nozzle = [plates(0, poly([(7.25, 1), (8.75, 1), (9.5, y), (6.5, y)], [.5, .5, .25, .25])) for y in (5.5, 4)]
    add('sauce-bottle', 'upright', flask, *nozzle[0], ('Q', 0, 0, chain(*wave)),
        solid=(flask, *nozzle[1], ('Q', 0, 0, chain(line((3.5, 9.25), (5, 9.25)), *wave, line((11, 9.25), (12.5, 9.25))))))

    # The cap is the dark part and hardly wider than the glass under it, which gets wider to its foot: a wide light one was a mushroom.
    cap = *plates(0, box(3.5, 1, 12.5, 6.5, [3, 3, .5, .5])), *[dot(*h) for h in ((5.75, 4.25), (8, 3.25), (10.25, 4.25))]
    add('salt-shaker', 'upright', *cap, ('A', 0, 8, [(4, 6), (2.25, 15), (13.75, 15), (12, 6)]),
        solid=(*cap, ('B', 0, (8, 0), [(3.75, 7.5), (12.25, 7.5), (13.75, 15), (2.25, 15)])))

    # The slice is the dark part. It has the height of the block, a front as wide as it is thick, and the air of the set on every side.
    edge, k = [(1, 5), (4, 2), (12.25, 2), (9.25, 5), (9.25, 11), (1, 11)], 14.25+sqrt(2)
    slice_, dish = [(10.25, k-10.25), (k-2, 2), (15, 2), (15, 8), (12, 11), (10.25, 11)], pen((1.75, 13.25), (14.25, 13.25))
    add('butter', 'square', rim(0, edge, [1, 1, .75, .25, 1, 1]), ('G', 0, 0, [(2, 5.75), (8.5, 5.75)]), *plates(0, poly(slice_, .5)), dish,
        solid=(*plates(0, poly(edge[:4], [.5, .75, .75, .5])), ('B', 0, 4, frame(1, 6, 9.25, 11)), ('B', 0, 2, slice_), dish))


def coffee(add):
    r, h = 7, 3.25
    a, k = degrees(asin(h/r)), sqrt(r*r-h*h)
    seam = chain(circle_arc(8-h, 8+k, r, -90-a, -90+a), circle_arc(8+h, 8-k, r, 90+a, 90-a))
    add('coffee-bean', 'square', *shell(0, turn(oval(8, 8, 7.5, 9.25, 3.75), -45)), ('Q', 0, 0, spin(seam, -45)))

    # The head, the back and the base are one line, and the pot under the outlet is dark. It has no ear: in this room a heavy pen shuts the
    # hole of one, and an open hook is a trunk.
    stand = 'U', 0, 0, fillet_chain([(2.75, 4.75), (13.25, 4.75), (13.25, 1.75), (2.75, 1.75), (2.75, 14.25), (14.25, 14.25)], [0, .75, 1.25, 1.25, 1.25, 0])
    house = poly([(2, 1), (14, 1), (14, 5.5), (3.5, 5.5), (3.5, 13.5), (15, 13.5), (15, 15), (2, 15)], [2, 2, 1, .5, .5, .75, .75, 2])
    outlet, pot = pen((9, 5), (9, 6.25)), poly([(7, 7.75), (11, 7.75), (12.5, 12.5), (5.5, 12.5)], [.25, .25, 1.25, 1.25])
    add('coffee-maker', 'square', stand, outlet, *plates(0, pot), solid=(*plates(0, house, pot), outlet))


def cups(add):
    # The dome is what parts it from a drink, so it is as high as the white in it can be read. The straw is wider than a pearl.
    dome = 'A', 0, 9, [(12.5, 6), (12.5, 2.75), (3.5, 2.75), (3.5, 6)]
    straw = plates(1, turn(box(6.75, .5, 9.25, 3.25, .25), 15, (8, 3.25)))
    pearls = (6.6, 11.6), (9.4, 11.6), (8, 9.2)
    add('bubble-tea', 'upright', ('B', 0, (8, .5), [(2.5, 5.5), (13.5, 5.5), (12.5, 15), (3.5, 15)]), dome, *straw, *[dot(x, y, 1) for x, y in pearls],
        pivots=[(8, 10), (8, 3.5)],
        solid=(pen((3.25, 6.25), (12.75, 6.25)), dome, *straw, ('B', 0, (8, .5), [(2.75, 8), (13.25, 8), (12.5, 15), (3.5, 15)]), *[dot(x, y+.5, 1) for x, y in pearls]))

    # Tall, and a little narrower at the brim: with straight sides and its bubbles on one plumb line it was a traffic light. The bubbles
    # stand in the middle, or beside a heavy pen they touch its walls.
    flute, stem = poly([(5, 1), (11, 1), (11.75, 11.5), (4.25, 11.5)], [.5, .5, 3.25, 3.25]), (pen((8, 11), (8, 14.25)), pen((5.25, 14.25), (10.75, 14.25)))
    # They come out of the foot and the wall of the glass. From the place of the one below, the upper one ran into it.
    bubbles = (8.25, 4.5), (7.75, 7.75)
    add('champagne', 'upright', *shell(0, flute), *stem, *[('O', i, 0, [(x, y), (.75, 0), (8, y), (.75, 0)]) for i, (x, y) in enumerate(bubbles, 1)], pivots=[(8, 11.5), (10, 8), (8, 10)],
        solid=(*plates(0, flute), *stem, *[q for i, b in enumerate(bubbles, 1) for q in hole(disc(*b, .75), i)]))

    # Its neck is a dark sleeve and its label a dark band. An outlined neck with a line below is the bottle.
    neck, body = [box(6.5, 1, 9.5, y, [.5, .5, .25, .25]) for y in (6.5, 7)], box(4.25, 5.25, 11.75, 15, [3.25, 3.25, 1.5, 1.5])
    add('wine-bottle', 'upright', *shell(0, body), *plates(0, neck[0], box(4.75, 8.75, 11.25, 11.5, .25)),
        solid=(*plates(0, ease(join(body, neck[1]), .5)), *[('G', 0, 0, [(3, y), (13, y)]) for y in (8.25, 12)]))

    jug = poly([(1.25, 1), (10, 1), (10, 4.25), (11.75, 8), (11.75, 15), (1.75, 15), (1.75, 8), (3.75, 4.75)], [1, .75, 2, 3, 2.5, 2.5, 3, 2])
    add('jug', 'square', *shell(0, jug), bend([(9.5, 3), (14.25, 3), (14.25, 10.75), (11.25, 10.75)], [0, 2.25, 2.25, 0]), ('G', 0, 0, [(2.5, 8.75), (11, 8.75)]))

    # Half full: the solid shows the water, and the glass above it stays a line.
    def side(y):
        return 2.5+(y-1)*1.25/14

    glass, lip = [(2.5, 1), (13.5, 1), (12.25, 15), (3.75, 15)], side(1.75)
    air = poly([(side(0)+1.5, 0), (14.5-side(0), 0), (14.5-side(7), 7), (side(7)+1.5, 7)], [0, 0, .25, .25])
    add('water-glass', 'upright', ('A', 0, 7, [(lip, 1.75), glass[3], glass[2], (16-lip, 1.75)]), pen((4.125, 7.25), (11.875, 7.25)),
        solid=plates(0, ease(cut(poly(glass, [0, 0, 1.75, 1.75]), air), .5)))

    # Low and wide on a saucer, and the tag of the bag hangs over its wall. Its ear is that of `coffee`, and low
    # enough to leave the wall below the round of the rim at every pen.
    cup, x = box(1.75, 2.5, 11.25, 11.75, [.5, .5, 4.5, 4.5]), 5.75
    ear, saucer = bend([(10.5, 4.75), (14, 4.75), (14, 8.75), (10.5, 8.75)], [0, 1.75, 1.75, 0]), pen((1.75, 14.25), (11.25, 14.25))
    tag = box(x-1.25, 5.25, x+1.25, 8, .5)
    add('teacup', 'square', *shell(0, cup), ear, saucer, pen((x, 3.25), (x, 6), part=1), *plates(1, tag), pivots=[(8, 8), (x, 3.25)],
        solid=(*shell(0, cup), ear, saucer, ('G', 1, 0, [(x, 1), (x, 6)]), *hole(tag, 1)))


def draw(add):
    for shelf in baked, sweets, table, coffee, cups:
        shelf(add)
