"""Fruit, vegetables and savoury dishes."""
from math import sqrt

from icon_cut import almond, box, common, cut, disc, ease, grow, join, mirror, oval, pen, plates, poly, rails, ribbon, round_, shell, solid, turn
from icon_geom import bearing, chain, circle_arc, circle_circle_intersect, line, polar, spin, valley
from icon_parts import bead, behind, bend, curve, lean, lobed, steam, yielding
from icon_shards.shard_e_world import ripple


def flanks(a, b, r, side):
    """Where the two circles of radius r stand that run from the round a to the round b on a tangent."""
    (*p, k), (*q, m) = a, b
    return circle_circle_intersect(p, r-side*k, q, r-side*m, 1)[0], circle_circle_intersect(p, r-side*k, q, r-side*m, -1)[0]


def fruit(add):
    # Cut across, and leaning, for a level round with dots in it is a dial or a cookie. Its seeds point at the pale core.
    half, ring = lean(oval(8, 8, 7.5, 8, 6)), ((-4.2, 0), (-2.1, -3), (2.1, -3), (4.2, 0), (2.1, 3), (-2.1, 3))
    seeds = [('G', 0, (0, 0), spin([(8+k*x, 8+k*y) for k in (.94, 1.04)], 45)) for x, y in ring]
    add('kiwi', 'square', *shell(0, half), *plates(0, lean(oval(8, 8, 2.25, 2.75, 1.25))), *seeds)
    # A whole nut with its three eyes, opened flat for a straw. The open half with its white was an eye.
    nut = ease(cut(disc(8, 9, 6), box(0, -3, 16, 5.25, 0)), .75)
    add('coconut', 'square', *shell(0, nut), *[bead(*p) for p in ((6.25, 8.75), (9.75, 8.75), (8, 11.25))], pen((8.25, 5.5), (9.75, 1.75), (12.5, 1.75)))
    # The crown of a blueberry looks at us, so it is a star in the round. Without the leaf two such rounds are `coins`.
    front, back, at = disc(6, 10, 5), disc(12, 7.75, 3.5), lambda a: polar(6.25, 9.75, 1.6, a)
    berry, leaf = ('C', 0, 0, [(6, 10), (5, 0)]), plates(0, ease(almond(6.75, 2.5, 2.75, 3.25, 15), .5))
    crown = [('G', 0, (0, 0), [at(a), (6.25, 9.75), at(a+144)]) for a in (-70, 2)]+[('G', 0, (0, 0), [(6.25, 9.75), at(218)])]
    add('blueberry', 'square', berry, *crown, *rails(0, yielding(back, front)), *leaf, solid=(berry, *crown, *plates(0, *behind(back, front)), *leaf))
    # Broken open, with the seeds in a row under the skin. Three seeds in a whole one were the holes of `bowling`. They do not grow with the pen, or
    # they would touch the skin beside a heavy one.
    ball, hub, at = disc(8, 9, 6), (8+6.1*sqrt(.5), 9+6.1*sqrt(.5)), lambda u, v: (8+(u-v)*sqrt(.5), 9+(u+v)*sqrt(.5))
    crown = lambda foot, k: poly([(10, foot), (6, foot), (4.75, .5), (6.9, 1.75), (8, .25), (9.1, 1.75), (11.25, .5)], [k, k, .5, .25, .5, .25, .5])
    seeds = [('O', 0, 0, [at(*p), (.75, 0)]*2) for p in ((1.75, -2.25), (2.3, 0), (1.75, 2.25))]
    add('pomegranate', 'upright', ('C', 0, 0, [(8, 9), (6, 0)]), *plates(0, crown(3.9, .25)), curve(0, circle_arc(*hub, 7.25, 183, 267)), *seeds,
        solid=(*plates(0, cut(ease(join(ball, crown(4.5, 0)), .5), ease(common(disc(8, 9, 4.5), disc(*hub, 6.5)), .5))), *seeds))
    # The hole of its stone, at the end away from the twig, and a leaf as slender as an olive's: with a broad one it was `cherry`.
    olive, leaf = turn(oval(6.25, 10, 5.25, 6, 3.5), -50, (6.25, 10)), ease(almond(7.75, 3.25, 3.5, 6, 25), .5)
    add('olive', 'square', *shell(0, olive), bead(*polar(6.25, 10, 1.4, 130), 1.25), *plates(0, leaf), curve(0, circle_arc(16.5, 8.5, 7, 191, 250)))


def vegetables(add):
    # One flank hollow and one full, and a cap that hangs down in a tooth: with a plain edge it is an acorn.
    low, neck = (5.25, 10.75, 4.25), (10.75, 5.5, 2.75)
    body = round_(low, (*flanks(low, neck, 7, -1)[1], -7), neck, (*flanks(low, neck, 12, 1)[1], 12))
    at = lambda along, across: (12.5-(along-across)*sqrt(.5), 3.75+(along+across)*sqrt(.5))
    cap = lambda shape: ease(common(shape, cut(poly([at(-6, -9), at(5.25, -9), at(5.25, 9), at(-6, 9)], 0), *[disc(*at(5.75, s*2.16), 2.25) for s in (-1, 1)])), .25)
    stalk = pen((12, 4.25), (14.25, 2))
    add('eggplant', 'square', *shell(0, body), *plates(0, cap(grow(body, -.25))), stalk, solid=(*plates(0, *behind(body, cap(body)), cap(body)), stalk))
    # Flatter than `apple` and `orange`, and known by the three leaves that hang from its stalk. They leave the wall steeply: flat on it, there
    # was a needle of white under each. In the solid they spread from one spot, a little lower, so that the ball keeps its edge.
    ball, stalk = box(1, 3.25, 15, 15, 5.5), pen((8, 1.75), (8, 4))
    add('tomato', 'square', *shell(0, ball), pen((8, 1.75), (8, 7.75)), pen((6.25, 4), (5, 6.75)), pen((9.75, 4), (11, 6.75)), pivots=[(8, 1.75)],
        solid=(*shell(0, ball), ('G', 0, (0, 0), [(11.5, 6.5), (8, 4.75), (4.5, 6.5)]), ('G', 0, (0, 0), [(8, 4.75), (8, 8.35)]), stalk))
    # Its slice lies before it, with three seeds, and is hardly wider than the rest. On the end of the rest it was `log`.
    rest, slice_, face = lean(box(4.25, -1.25, 11.75, 12, 3.75)), disc(5.5, 10.5, 4.5), ('C', 0, 0, [(5.5, 10.5), (4.5, 0)])
    seeds = [bead(*polar(5.5, 10.5, 1.4, a)) for a in (-90, 30, 150)]
    add('cucumber', 'square', face, *seeds, *rails(0, yielding(rest, slice_)), solid=(face, *seeds, *plates(0, *behind(rest, slice_))))
    # One wide bulb under a neck, and two seams that run from its shoulders to the foot. `onion` is round, and has its skins inside.
    neck, clove, over = (8, 2.25, 1.25), (5.25, 10.25, 4.25), lambda w: (16-w[0], *w[1:])
    waist = *min(valley(neck[:2], neck[2], clove[:2], clove[2], 5, k) for k in (1, -1)), -5
    bulb = round_(neck, over(waist), over(clove), clove, waist)

    def seam(p, q):
        hub = max(circle_circle_intersect(p, 20, q, 20, k)[0] for k in (1, -1))
        return circle_arc(*hub, 20, bearing(hub, p) % 360, bearing(hub, q) % 360)
    line_, slit = seam((5.6, 6.75), (6, 13.75)), ribbon(seam((5.5, 7.75), (6.25, 16.5)))
    add('garlic', 'upright', *shell(0, bulb), curve(0, line_), curve(0, [(16-x, y) for x, y in line_]), solid=plates(0, ease(cut(bulb, slit, mirror(slit)))))
    # A head with a frill, and in it the rib of a leaf that bends and has one more on its hollow side: an upright one with a pair was a tree.
    head = lobed(*[(*polar(8, 8, 4.75, 360/7*i-90), 2.25, 4) for i in range(7)])
    rib, twig = lambda y: chain(line((8, y), (8, 9)), circle_arc(12, 9, 4, 180, 238)), circle_arc(8, 6, 4.5, 90, 135)
    add('cabbage', 'disc', *shell(0, head), curve(0, rib(14)), curve(0, twig), solid=(*shell(0, head), *[('Q', 0, (0, 0), run) for run in (rib(12.75), twig)]), soft=True)
    # Three peas, and a stalk that bends: without the stalk the pod was `leaf`.
    pod = ease(almond(7.25, 8.75, 8, 10, -45), 1)
    add('pea-pod', 'square', *shell(0, pod), *[bead(7.25+d*sqrt(.5), 8.75-d*sqrt(.5), r) for d, r in ((-3, 1), (0, 1.25), (3, 1))], curve(0, circle_arc(14, 4.25, 2.5, 180, 270)))


def meat(add):
    # Two strips with the fat in the middle of each, their long edges one wave moved across. In lines alone they were two ribbons.
    def strip(x):
        a, b = [spin(ripple(1.5, 14.5, x+d, 3, 3.25), -90) for d in (-2.625, 2.625)]
        body = ease(solid(chain(a, line(a[-1], b[-1]), b[::-1], line(b[0], a[0]), closed=True)), 1)
        return *plates(0, body), ('Q', 0, (0, 0), spin(ripple(4.25, 11.75, x, 3, 2.5), -90))
    add('bacon', 'square', *strip(4.75), *strip(11.25), dark=True)
    # Tied off at both ends, and scored: smooth it is `banana`, and without its ends a loaf.
    at = lambda r, a: polar(1.5, 1.5, r, a)
    link, ends = ribbon(circle_arc(1.5, 1.5, 10, 20, 70), 6), [pen(at(10, a), at(10, b)) for a, b in ((-2, 7), (92, 83))]
    cuts = lambda near, far, side: [('G', 0, side, [at(near, a+3), at(far, a-3)]) for a in (62, 45, 28)]
    add('sausage', 'square', *shell(0, link), *cuts(9.6, 12.25, 0), *ends, solid=(*shell(0, link), *cuts(8.9, 11.1, (0, 0)), *ends))
    # The cut face with its bone looks at us, and the shank ends in the bone of `drumstick`. It leans: level, with a round in the
    # face and a knuckle behind, it was `fish`. The far edge of the face is a line that ends in the wall.
    high, shank, tilt = (4.75, 5.25, 3), (10, 8, 1.75), lambda shape: turn(shape, -45)
    under, side = lambda w: (w[0], 16-w[1], w[2]), (*flanks(high, shank, 11, 1)[0], 11)
    leg = tilt(round_((4.75+sqrt(4.5**2-2.75**2), 8, 7.5), high, side, shank, under(side), under(high)))
    knuckle = turn(ease(join(box(7.25, 12.5, 8.75, 15, 0), disc(7, 15, 1.25), disc(9, 15, 1.25)), .25), -135)
    add('ham', 'square', *shell(0, leg), *plates(0, knuckle), bead(*spin([(4.5, 8)], -45)[0], 1.25), ('Q', 0, 0, spin(circle_arc(-16.5, 8, 24, -11, 11), -45)))


def dishes(add):
    # A frill of five folds, and the seam under it. Folds drawn as lines were the ribs of a shell.
    frill = [(*polar(8, 11.25, 5.5, a), 2, 1.75) for a in (-162, -126, -90, -54, -18)]
    frill[-1] = *frill[-1][:3], 0
    body = lobed(*frill, (11.75, 11, 2.5, 0), (4.25, 11, 2.5, 0))
    add('dumpling', 'square', *shell(0, body), ('Q', 0, 0, circle_arc(8, 15.75, 7, -135, -45)))
    # Two round tiers that lie on each other, under a flat lid that is wider. On straight walls it was a crate, and with a domed lid `pot`
    # or, filled, `burger`. Both tiers are lines that meet on one axis.
    lid, wisps = pen((1.75, 7.25), (14.25, 7.25)), (steam(6), steam(10, 2))
    upper = bend([(2.25, 7.25), (2.25, 10.75), (13.75, 10.75), (13.75, 7.25)], [0, 1.75, 1.75, 0])
    lower = bend([(4, 10.75), (2.25, 10.75), (2.25, 14.25), (13.75, 14.25), (13.75, 10.75), (12, 10.75)], [0, 1.75, 1.75, 1.75, 1.75, 0])
    tiers = [('B', 0, 5, [(1.5, y), (14.5, y), (14.5, z), (1.5, z)]) for y, z in ((9, 11.5), (12.5, 15))]
    add('steamer-basket', 'square', lid, upper, lower, *wisps, pivots=[(8, 11), (5.95, 7), (9.95, 7)], solid=(lid, *tiers, *wisps))
    # `burger` between two slices cut across: the upper one is a wedge.
    slice_, salad = poly([(-.25, 7.75), (8.75, .75), (16.25, 7.75)], [.75, 1.75, .75]), curve(0, ripple(1.75, 14.25, 10, 3, 4, False))
    heel = bend([(1.75, 13), (1.75, 14.25), (14.25, 14.25), (14.25, 13)], [0, 1, 1, 0])
    add('sandwich', 'square', *shell(1, slice_), salad, heel, pivots=[(8, 11), (8, 6)],
        solid=(*plates(1, slice_), salad, *plates(0, box(1, 12.25, 15, 15, [.5, .5, 1.5, 1.5]))))
    # The filling swells out over the roll, and is one body with it: as a line of its own it left a step at the rim. The paper ends on a slant.
    tall = [disc(x, y, 1.75) for x, y in ((5, 3.75), (8, 2.5), (11, 3.75))]
    roll = ease(join(box(3.5, 4.75, 12.5, 15.25, [.5, .5, 3.25, 3.25]), box(5, 3.5, 11, 5.5, 0), *tall), .5)
    add('burrito', 'square', *shell(0, turn(roll, 25)), *[('G', 0, 0, spin(run, 25)) for run in ([(4.25, 5.5), (11.75, 5.5)], [(4.25, 11.75), (11.75, 8.75)])])


def draw(add):
    fruit(add)
    vegetables(add)
    meat(add)
    dishes(add)
