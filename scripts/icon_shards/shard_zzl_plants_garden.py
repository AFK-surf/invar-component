"""Plants, their fruits and what a garden is kept with."""
from math import atan2, degrees, sqrt

from icon_cut import (
    PEN, almond, box, common, cut, disc, ease, grow, join, mirror, pen, plates, poly, rail, rails, round_, shell, trim, turn)
from icon_geom import circle_arc, circle_circle_intersect, fillet_chain, line, polar, spin
from icon_parts import bead, behind, bend, curve, lobed, moored, spokes, star, steady


def leaf(x, y, way, half=2.5, r=2.75):
    """A leaf in one mass that grows out of (x, y), `way` degrees up from the level."""
    return ease(turn(almond(x+half, y, half, r), -way, (x, y)), .5)


def flowers(add):
    stem = lambda foot: curve(0, line((8, foot), (8, 14.25)))
    # One petal has a corner and the rest is wound up in it. Seen from the side, with petals that lie over each other, it is a heart; and a
    # round head with a scroll is `lollipop`.
    head = poly([(2.25, 1), (13.75, 1), (13.75, 11.25), (2.25, 11.25)], [1, 5, 5, 5])
    scroll = 'Q', 0, (0, 0), curve(0, circle_arc(9, 5.75, 1.5, 215, 360), circle_arc(8, 5.75, 2.5, 0, 155))[3]
    add('rose', 'upright', *shell(0, head), scroll, stem(10.5), *steady(0, leaf(8, 14.25, 22, 2.75, 3.25)), pivots=[(8, 14.25)])

    head = lobed(*[(*polar(8, 6.25, 3.75, 45*i-90), 1.5, .5) for i in range(8)])
    add('sunflower', 'upright', *shell(0, head), bead(8, 6.25, 2), stem(10.5), *steady(0, leaf(8, 14.25, 24, 2.5, 2.75)), pivots=[(8, 14.25)])

    # Five petals apart, each with its notch. In one outline the notches and the clefts between the petals were ten waves, and it was a cookie.
    petal = lobed((6.75, 2.6, 1.5, .5), (9.25, 2.6, 1.5, 0), (8, 5.9, .75, 0))
    add('cherry-blossom', 'disc', *plates(0, *[turn(petal, 72*i) for i in range(5)]))

    # One bloom, and two buds whose stems cross below it where the hand holds them. In a cone of paper it is a pot, three equal heads are clubs,
    # and with a third stem it had arms and legs.
    bloom = cut(lobed(*[(*polar(8, 4.5, 2.25, 72*i-90), 1.5, .25) for i in range(5)]), disc(8, 4.5, 1.25))
    bud, stalk = ease(turn(almond(2.75, 6.5, 2.25, 2.5), 52, (2.75, 6.5)), .5), [(2.75, 6.5), (3.75, 8), (8, 11), (11.5, 14.25)]
    add('bouquet', 'upright', *plates(0, bloom, bud, mirror(bud)), *[bend(way, [0, 2, 1, 0]) for way in (stalk, [(16-x, y) for x, y in stalk])])


def woods(add):
    # It is known by its joints, and by a stem that is slimmer between them. Two stems with leaves on one side were the letters IK.
    joints, culm = (5.75, 10.5), box(6, 1, 10, 15, 0)
    for a, b in zip((1, *joints), (*joints, 15)):
        for s in (1, -1):
            culm = cut(culm, disc(8+s*(2+sqrt(5.5**2-(b-a)**2/4)), (a+b)/2, 5.5))
    add('bamboo', 'square', *plates(0, ease(culm, .5), leaf(10.75, 4.25, 26, 2.5, 3), mirror(leaf(10.75, 9.25, 26, 2.5, 3))),
        *[('G', 0, 0, [(6, y), (10, y)]) for y in joints], dark=True)

    cap = poly([(1.5, 8.25), (1.5, 2.75), (14.5, 2.75), (14.5, 8.25)], [1.25, 3.75, 3.75, 1.25])
    # Two large circles for its flanks, so that it is round and still has a tip.
    tip, side = (8, 14, 1), 7
    x, y = min((circle_circle_intersect((11.25, 8), side-2, tip[:2], side-1, s)[0] for s in (1, -1)), key=lambda p: p[0])
    nut = round_((4.75, 8, 2), (11.25, 8, 2), (x, y, side), tip, (16-x, y, side))
    add('acorn', 'upright', *shell(0, cap), *rails(0, moored(nut, cap)), pen((8, 1.75), (8, 3.75)),
        solid=(*plates(0, cap, *behind(nut, cap)), pen((8, 1.75), (8, 3.75))))

    # An egg parted along the edges of its scales, which hang over the row below and between its scales. Rows with lobes of their own had
    # ears, and it was a bat.
    egg = round_((6.5, 6.75, 4.25), (9.5, 6.75, 4.25), (8, 12.5, 2.5))
    row = lambda y, *xs: lobed((xs[0]-1, -5, .5, 0), (xs[-1]+1, -5, .5, 0), *[(x, y, 2.75, .5) for x in xs[:0:-1]], (xs[0], y, 2.75, 0))
    high, low = row(4.25, 3, 8, 13), row(8, 5.5, 10.5)
    add('pinecone', 'upright', *steady(0, *[ease(p, .5) for p in (common(egg, high), cut(common(egg, low), grow(high)), cut(egg, grow(low)))]),
        pen((8, 1.75), (8, 3.5)))

    # The crown of `tree` on the ground, with a twig in it. With berries it was a cake, and with a smaller one before it a sun behind a hill.
    crown = lobed((4.25, 10, 3.25, .5), (8, 6.75, 4, .5), (11.75, 10, 3.25, 0), (11.25, 16.5, .5, 0), (4.75, 16.5, .5, 0))
    add('bush', 'tray', ('F', 0, 0, max(trim(rail(grow(crown, -PEN/2)[0], True), box(-9, 14, 40, 40, 0)), key=len)),
        curve(0, line((1.75, 14), (14.25, 14))), *[('G', 0, (0, 0), run) for run in ([(8, 13.5), (8, 8.75)], [(8, 11.25), (10, 9.25)])])

    # `pine` in one outline, which leaves room above it for the star that says which tree it is. With balls as well it was a shirt with buttons.
    fir = ease(join(poly([(8, 4.5), (12.5, 8.75), (3.5, 8.75)], [1, .75, .75]), poly([(8, 5.5), (14.75, 13.5), (1.25, 13.5)], [1, 1.25, 1.25])), .25)
    add('christmas-tree', 'upright', *shell(0, fir), pen((8, 13), (8, 14.25)),
        *steady(0, star(8, 2.5, 2, corner=.5)), pivots=[(8, 14.25)])


def yard(add):
    # The front wall runs on into the handle, which comes over and down to the back: both are lines, so that they stay flush at every pen. The
    # wall is parted where the spout covers the joint. A bow that stands on both walls is a padlock.
    tub = max(trim(rail(box(6.25, 8, 12, 14, [.5, .5, 1.25, 1.25])[0], True), box(5, 11.95, 7, 12.05, 0)), key=len)
    add('watering-can', 'square', ('F', 0, 0, tub), bend([(6.25, 12), (4.25, 12), (2.25, 5.25)], [0, 1.25, 0]), pen((1, 5.62), (3.5, 4.88)),
        curve(0, line((6.25, 9.25), (6.25, 5.75)), circle_arc(10.25, 5.75, 4, 180, 360+degrees(atan2(sqrt(4**2-1.75**2), 1.75)))))

    # A low deck with the motor on it, small wheels and a long handle. The line of the body goes on over both wheels to their inner side, so that
    # the solid is closed along the axle. With a wide gap round each wheel it was a tractor.
    r, hubs = 1.75, ((4, 12.5), (12.5, 12.5))
    turning = spokes(*[(*p, r+PEN/2) for p in hubs])
    top = fillet_chain([(3.5, 10.25), (3.5, 8.75), (7.25, 8.75), (7.25, 5.75), (10.75, 5.75), (10.75, 8.75), (13, 8.75), (13, 10.25)],
                       [0, .25, 1, .75, .75, 1, 1.25, 0])
    deck = curve(0, circle_arc(*hubs[0], r, 0, -90), circle_arc(4, 10.25, .5, 90, 180), top,
                 circle_arc(12.5, 10.25, .5, 0, 90), circle_arc(*hubs[1], r, -90, -180))
    add('lawn-mower', 'square', ('F', *deck[1:]), pen((5.75, 12.5), (10.75, 12.5)), *[('U', 0, 0, circle_arc(*p, r, 90, 450)) for p in hubs],
        pen((4.25, 8.75), (1.75, 1.75)), *turning, hidden=(1, 2), pivots=[(8, 8), *hubs], turned=list(hubs))

    # Rolled up, each turn 1.5 apart. In two bends it was the `snake`.
    y, turns = 4.5, [line((8.5, 4.5), (6.5, 4.5))]
    for i, r in enumerate((4.75, 3.25, 1.75)):
        s = -1 if i % 2 else 1
        turns.append(circle_arc(6.5, y+s*r, r, -90*s, -90*s-180))
        y += 2*s*r
    nozzle = poly([(8, 3.5), (11.25, 2.625), (11.25, 6.375), (8, 5.5)], [.25, .5, .5, .25])
    add('garden-hose', 'square', curve(0, *turns), *plates(0, nozzle), *[bead(*p, .75, 1) for p in ((13, 4.5), (14.25, 2.25), (14.25, 6.75))],
        pivots=[(8, 8), (11.25, 4.5)])

    # A broad blade against a thin hook, and two grips of one bow: `pliers` have two jaws alike, `scissors` two rings.
    screw, lean = (8, 7.25), lambda run: spin(run, 45)

    def bow(end, r, side):
        c = circle_circle_intersect(screw, r, end, r, side)[0]
        a, b = (degrees(atan2(q[1]-c[1], q[0]-c[0])) for q in (screw, end))
        return circle_arc(*c, r, a, a+(b-a+180) % 360-180)
    blade = ease(join(ease(common(disc(6.75, 4, 4.5), turn(box(7.75, -5, 30, 30, 0), 8)), .5), disc(*screw, 1.5)), .25)
    grip = bow((5.25, 14.5), 5, -1)
    add('secateurs', 'square', *plates(0, turn(blade, 45)), curve(0, lean(grip)), curve(1, lean(bow((5, 1.75), 5, 1))),
        curve(1, lean([(16-x, y) for x, y in grip])), pivots=[lean([screw])[0]]*2)


def draw(add):
    for part in (flowers, woods, yard):
        part(add)
