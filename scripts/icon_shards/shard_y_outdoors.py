"""Sport on the water, on the snow and on the grass, and more of the weather: what a trip outdoors asks about."""
from math import acos, degrees, radians, sin, sqrt, tan

from icon_cut import AIR, apart, bar, box, cut, disc, ease, pen, plates, rails, ribbon, round_, shell, solid, turn
from icon_geom import arrowhead, chain, circle_arc, fillet_chain, line, polar, spin
from icon_parts import bead, behind, bend, cloud, curve, gust, lean, leaned, moored, wisp
from icon_shards.shard_e_world import swell


def canoe(end, sheer, low, bilge):
    """A long shallow hull from the side: two round ends, the hollow of the rim between them, a flat floor."""
    middle = end-sqrt((sheer+.75)**2-6.25**2)
    return round_((1.75, end, .75), (8, middle, -sheer), (14.25, end, .75), (15-bilge, low-bilge, bilge), (1+bilge, low-bilge, bilge))


def parasol(cx, base, r=6.75, hollow=4.5):
    """Half a disc with two equal hollows under it, so that the pole goes on from the point between them. With the three of `umbrella`
    it ran into the middle of one, and beside its tilt that was a knot."""
    a = degrees(acos(r/2/hollow))
    runs = [circle_arc(cx, base, r, 180, 360), *[circle_arc(cx+x, base+hollow*sin(radians(a)), hollow, -a, a-180) for x in (r/2, -r/2)]]
    for run, before in zip(runs[1:], runs):
        run[0] = before[-1]
    runs[-1][-1] = runs[0][0]
    return ease(solid(chain(*runs, closed=True)))


def draw(add):
    # The paddle lies beside the hull. Across it the two were a bowl with a spoon.
    hull, paddle = canoe(2.75, 10, 8.5, 4), (pen((1.75, 12.75), (10, 12.75)), *plates(0, box(9.25, 11, 15, 14.5, 1.75)))
    add('canoe', 'square', *paddle, *shell(1, hull), pivots=[(8, 12.75), (8, 6.25)], solid=(*paddle, *plates(1, hull)), soft=True)

    # Long, and round in the shoulders: a short box on a stick is a paint roller.
    bat, haft, ball = lean(box(5.5, 4.25, 10.5, 16.25, [2.25, 2.25, 1, 1])), leaned(0, (8, -.5), (8, 5)), bead(12.75, 12.5, 1.5, 1)
    add('cricket', 'square', *shell(0, bat), haft, ball, pivots=[(8, 8), (12.75, 12.5)], solid=(*plates(0, bat), haft, ball))

    # It bends under its load, and the reel says what it is. The hook hangs high: near the reel it closed the drawing to a triangle.
    rod, tip = fillet_chain([(1.75, 14.25), (7.5, 3), (13.5, 1.75)], [7]), (13.5, 1.75)
    add('fishing-rod', 'square', ('U', 0, 0, rod), bead(5.25, 10, 1.5), curve(1, line(tip, (13.5, 8)), circle_arc(11.75, 8, 1.75, 0, 180)),
        pivots=[(1.75, 14.25)] * 2)

    # The one who stands on them: alone, a pair of skis is two dashes at 12 px, and a boot on one is an ice skate. The body is a single line.
    add('skis', 'square', bead(10.5, 2.75, 1.75), bend([(13, 7.25), (8, 5.75), (5.5, 8.75), (9.25, 10.25), (8.25, 12.75)], [0, 1, 1, .75, 0]),
        bend([(1.75, 12), (12, 13.75), (14.25, 12)], [0, 2.5, 0]))

    # The goal areas make a pitch of it. With a ring in the middle in their place it was a safe or a banknote.
    turf, goal = box(1, 2.5, 15, 13.5, 2.25), lambda x, front: fillet_chain([(x, 5.75), (front, 5.75), (front, 10.25), (x, 10.25)], [.75, .75])
    add('sports-field', 'square', *shell(0, turf), pen((8, 3.5), (8, 12.5)), *rails(0, [goal(1.75, 4.75), goal(14.25, 11.25)]),
        solid=plates(0, *apart(ease(cut(turf, bar((8, 0), (8, 16), AIR, False), ribbon(goal(-1, 4.75)), ribbon(goal(17, 11.25)))))))

    hum = [('U', 1, 0, circle_arc(8, 5.25, 5.75, a-27, a+27)) for a in (0, 180)]
    add('tuning-fork', 'square', bend([(5.75, 1.75), (5.75, 10), (10.25, 10), (10.25, 1.75)], [0, 2.25, 2.25, 0]), pen((8, 10), (8, 14.25)), *hum,
        pivots=[(8, 14.25), (8, 5.25)])

    # The umbrella of the set, tilted, on a straight pole in the sand.
    shade, foot = turn(parasol(7.75, 8), -25, (7.75, 8)), (7.75+6.25*tan(radians(25)), 14.25)
    pole, sand = pen(polar(7.75, 8, 1.5, -115), foot, part=1), pen((foot[0]-3.75, 14.25), (foot[0]+3.75, 14.25))
    add('beach-umbrella', 'square', *shell(1, shade), pole, sand, pivots=[foot, foot], solid=(*plates(1, shade), pole, sand))
    weather(add)


def weather(add):
    # The wind carries the dust along: each grain comes from the place of the one before it, or the old and the new are one lump on
    # the way. The gust stays, or nothing is there halfway. The grains stand in one row: strewn about, they were dirt, and above the
    # line the end of the gust was one more of them.
    dust = (3.5, 12.5), (8, 12.5), (12.5, 12.5)
    add('air-quality', 'square', ('U', 0, 0, gust(1.75, 8.25, 11.25, 3, True)), *[bead(x, y, 1.25, i) for i, (x, y) in enumerate(dust, 1)],
        pivots=[(8, 8), *[(x-4.5, y) for x, y in dust]])

    # Half of the sun looks out, as in `cloud-sun`. Less of it is a leaf in the solid.
    low, sun = cloud((3.25, 8.75, 2.25), (6.25, 7.5, 3), (9.5, 8.75, 2.25)), disc(9.75, 5.25, 3)
    glow = [pen(polar(9.75, 5.25, 4.75, a), polar(9.75, 5.25, 5, a)) for a in (-55, -5)]
    fall = [pen((x+.5, 12.75), (x-.375, 14.25), part=i) for i, x in ((1, 4.5), (2, 8))]
    add('cloud-sun-rain', 'square', *shell(0, low), *rails(0, moored(sun, low)), *glow, *fall, pivots=[(6.5, 8), (6.3, 10.5), (9.8, 10.5)],
        solid=(*plates(0, low), *plates(0, *behind(sun, low)), *glow, *fall))

    # The sun goes down behind the first bank. The banks drift past each other: one under the other they were a horizon. The rays are
    # `U` lines: an `L` moves its far end as the pen changes, and they turned.
    banks = pen((1.75, 11.25), (11.5, 11.25), part=1), pen((4.5, 14.25), (14.25, 14.25), part=2)
    beams = [curve(0, line(polar(8, 7.75, 5.5, a), polar(8, 7.75, 6.25, a))) for a in (-150, -90, -30)]
    add('haze', 'square', curve(0, circle_arc(8, 7.75, 3, 175, 365)), *beams, *banks,
        solid=(*plates(0, ease(cut(disc(8, 7.75, 3.75), box(0, 8.75, 16, 16, 0)))), *beams, *banks))

    # The plate it rises from parts it from `waves` on its side. The wisps are slow, so that they keep a line and more of air where they lean.
    add('heat', 'square', pen((1.75, 14.25), (14.25, 14.25)), *[wisp(x, 6.07, i, 3.5, 38.5) for i, x in enumerate((3.5, 8, 12.5), 1)],
        pivots=[(8, 8), *[(x, 14.25) for x in (3.5, 8, 12.5)]])

    # The arms leave the ring on its tangent and trail behind as it turns against the clock, as in the northern half of the world.
    # The ring is a line like them: a closed body keeps its outer edge and not its middle, and the arms came through its wall.
    eye = curve(0, circle_arc(8, 8, 3, 190, 550))
    arm = spin(circle_arc(11.75, 8, 6.75, 180, 278), 14)
    arms = [('U', 0, 0, arm), ('U', 0, 0, [(16-x, 16-y) for x, y in arm])]
    add('hurricane', 'square', eye, *arms, pivots=[(8, 8)], solid=(eye, *plates(0, cut(disc(8, 8, 3), disc(8, 8, 1.5))), *arms))

    # The water of `waves`, a little closer. Its trough lies under the arrow.
    for name, way, tail, head in (('tide-high', -90, 7, 1.75), ('tide-low', 90, 1.75, 7)):
        sign = pen((8, tail), polar(8, head, -.9, way)), pen(*arrowhead((8, head), way))
        add(name, 'square', *[('U', 0, 0, swell(y)) for y in (9, 12.75)], *sign, pivots=[(8, 8)])
