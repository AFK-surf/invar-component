"""Commerce, Weather, Nature and Food drawings on the 16-unit grid.

Three measures carry the whole file. The pen is 1.5 and draws every
line. A line cut out of a plate is 1. Two plates stand 1 apart. Everything is
cut from circles and straight lines by `icon_cut`, so those measures are exact.
"""
from math import asin, cos, degrees, radians, sqrt

from icon_bodies import knuckles
from icon_cut import (AIR, HALO, PEN, almond, apart, arc, bar, box, common, cut, disc, ease, grow, join, mirror, pen, plates, poly,
                      rail, rails, round_, shell, trim, turn)
from icon_bodies import basket
from icon_geom import arrowhead, chain, circle_arc, circle_circle_intersect, fillet_chain, line, polar, spin, valley
from icon_parts import TAU, behind, bend, cloud, curve, dome, drop, gust, moored, steady, steam


# A cookie with a bite taken out of it.
BISCUIT = ease(cut(disc(8, 8, 7), disc(14, 1.5, 4.5)), .5)


def swell(y, r=3.25):
    """A line of water from side to side: a crest at y, a trough in the middle and a crest again, three equal arcs, each on the
    tangent of the last."""
    half = 12.5/6
    a = degrees(asin(half/r))
    crest = lambda x: circle_arc(x, y+r, r, -90-a, -90+a)
    return chain(crest(1.75+half), circle_arc(8, y+r-2*r*cos(radians(a)), r, 90+a, 90-a), crest(14.25-half))


def blade(part, foot, tip, r):
    """A leaf by its middle line: two lines from its foot round either side to its tip, so that it hangs on a stem at every pen."""
    return [bend([foot, side, tip], r, part) for side in ((tip[0], foot[1]), (foot[0], tip[1]))]


def fringe(x0, x1, top, y, n, corner, inset=0., nick=.25, r=None):
    """A cloth edge: a straight top and n equal half circles hanging below y.
    Circles of a wider radius r overlap, so that the white inside an outline
    still fills them: r less the pen is what is left of a lobe."""
    r = r or (x1-x0)/n/2
    step = (x1-x0-2*r)/(n-1)
    lobes = [(x1-r-step*i, y, r) for i in range(n)]
    wheels = [(x0+inset+corner, top+corner, corner), (x1-inset-corner, top+corner, corner)]
    for i, a in enumerate(lobes):
        wheels.append(a)
        if i < n-1:
            b = lobes[i+1]
            wheels.append((*valley(a[:2], r, b[:2], r, nick, -1), -nick))
    return round_(*wheels)


def ripple(x0, x1, y, n, r, up=True):
    """A wavy line: n equal arcs of radius r in a row, over and under y in turn, tangent where they meet."""
    half = (x1-x0)/n/2
    a = degrees(asin(half/r))
    k, out = r*cos(radians(a)), []
    for i in range(n):
        x = x0+half*(2*i+1)
        out.append(circle_arc(x, y+k, r, 270-a, 270+a) if (i % 2 == 0) == up else circle_arc(x, y-k, r, 90+a, 90-a))
    return chain(*out)


def commerce(add):
    bag = poly([(2.25, 4.25), (13.75, 4.25), (14.5, 15), (1.5, 15)], [1, 1, 2, 2])
    strap = chain(line((5.25, 7.25), (5.25, 4.5)), circle_arc(8, 4.5, 2.75, 180, 360), line((10.75, 4.5), (10.75, 7.25)))
    add('shopping-bag', 'square', *shell(0, bag), ('U', 1, 0, strap), pivots=[(8, 1.75)],
        solid=(*plates(0, bag),
               ('U', 1, 0, chain(line((5.25, 5), (5.25, 4.5)), circle_arc(8, 4.5, 2.75, 180, 360), line((10.75, 4.5), (10.75, 5))))))
    frame = bend([(1.75, 1.75), (3.25, 1.75), (4.75, 11.25), (13.25, 11.25)], [0, .75, .75, 0])
    wheels = plates(0, disc(5.75, 14, 1), disc(12.25, 14, 1))
    add('shopping-cart', 'square', frame, bend([(3.75, 4.5), (14.25, 4.5), (13.25, 11.25)], [0, .75, 0]), *wheels,
        solid=(frame, *plates(0, poly([(5.25, 4), (15, 4), (14, 9.5), (6.25, 9.5)], [.25, .75, .75, .25])), *wheels), body=basket())
    tub = poly([(1, 6), (15, 6), (13.75, 15), (2.25, 15)], [.75, .75, 1.75, 1.75])
    slats = [bar((x, 8.75), (x, 12.25)) for x in (5.25, 8, 10.75)]
    grips = [('L', 1, 0, [(8+s*3.75, 6.5), (8+s*1.75, 1.75)]) for s in (-1, 1)]
    add('basket', 'tray', *shell(0, tub), *grips, *plates(0, *slats), pivots=[(8, 1.75)],
        solid=(*plates(0, cut(tub, *slats)), *grips))
    slip = poly([(2.5, 1), (13.5, 1), (13.5, 15), (10.75, 13), (8, 15), (5.25, 13), (2.5, 15)],
                [1.5, 1.5, .5, .75, .75, .75, .5])
    rows = [bar((5.25, 5.5), (10.75, 5.5)), bar((5.25, 9), (8.75, 9))]
    add('receipt', 'upright', *shell(0, slip), *plates(1, rows[0]), *plates(0, rows[1]), pivots=[(8, 8), (8, 5.5)],
        solid=(*plates(0, cut(slip, *rows)), *plates(1)))
    purse, clasp = box(1, 4.5, 15, 14.5, 2.25), box(10.5, 7.75, 15, 11.25, [1.5, .25, .25, 1.5])
    note = box(3, 1.5, 13, 3.5, [1, 1, .25, .25])
    add('wallet', 'tray', *shell(0, purse), bend([(14.25, 7.75), (10.5, 7.75), (10.5, 11.25), (14.25, 11.25)], [0, 1.75, 1.75, 0], 1),
        *plates(0, note), pivots=[(8, 9), (12.5, 9.5)],
        solid=(*plates(0, ease(cut(purse, grow(box(10.5, 7.75, 17, 11.25, [1.5, 0, 0, 1.5])))), note), *plates(1, clasp)))
    bill = box(1, 3, 15, 13, 2)
    # The seal is a disc: a ring needs more room than the dots beside it leave.
    add('banknote', 'strip', *shell(0, bill), *plates(1, disc(8, 8, 2)), *plates(0, disc(4, 8, .75), disc(12, 8, .75)),
        solid=(*plates(0, cut(bill, disc(8, 8, 2.5), disc(3.5, 8, .75), disc(12.5, 8, .75))), *plates(1)))
    top = circle_arc(8, 6.5, 1.5, -20, -270)
    low = circle_arc(8, 9.5, 1.5, -90, 160)
    low[0] = top[-1]
    # Its two strokes stop a unit before the rim: under a bold pen they ran into it.
    dollar = [('Q', 1, 0, chain(top, low)), ('G', 1, 0, [(8, 4.25), (8, 5)]), ('G', 1, 0, [(8, 11), (8, 11.75)])]
    add('coin', 'disc', ('C', 0, 0, [(8, 8), (7, 0)]), *dollar, pivots=[(8, 8)] * 2)
    add('percent', 'square', ('E', 0, 0, [(4.25, 4.25), (3, 3), (0, TAU)]), ('L', 0, 0, [(13, 3), (3, 13)]),
        ('E', 1, 0, [(11.75, 11.75), (3, 3), (0, TAU)]))
    # The lid is one line, and the bow stands on it: as a band it was the darkest thing in the row.
    lid, wrap = pen((1.75, 5.75), (14.25, 5.75), part=1), box(2.25, 7.5, 7.5, 15, [.25, .25, .25, 2.25])
    loop = [(8, 5.75), (6.25, 1.75), (3, 1.75), (3, 5.75), (6.5, 5.75)]
    bows = [('U', 1, 0, fillet_chain([(8+s*(x-8), y) for x, y in loop], [0, 1, 2, 2, 0])) for s in (1, -1)]
    add('gift', 'square', bend([(3, 5.75), (3, 14.25), (13, 14.25), (13, 5.75)], [0, 1.5, 1.5, 0]), ('G', 0, 0, [(8, 5.75), (8, 14)]), lid, *bows,
        pivots=[(8, 12), (14.25, 5.75)], solid=(*plates(0, wrap, mirror(wrap)), lid, *bows))
    awning = fringe(1, 15, 1, 5, 3, 1, 1.25, r=2.5)
    door = box(6.25, 10.25, 9.75, 17, .75)
    add('store', 'square', *shell(1, awning), ('A', 0, 6, [(2.25, 6.75), (2.25, 15), (13.75, 15), (13.75, 6.75)]),
        ('A', 0, 3, [(5.5, 14.25), (5.5, 9.5), (10.5, 9.5), (10.5, 14.25)]), pivots=[(8, 11), (8, 1)],
        solid=(*plates(1, awning), *plates(0, ease(cut(box(2.25, 4, 13.75, 15, [0, 0, 1.25, 1.25]), grow(awning), door)))))
    tines = poly([(1, 2.5), (5, 6.75), (8, 1.25), (11, 6.75), (15, 2.5), (13.5, 11.5), (2.5, 11.5)], [.75, .5, .75, .5, .75, .75, .75])
    band = bar((2.5, 14.25), (13.5, 14.25), PEN)
    add('crown', 'tray', *shell(0, tines), *plates(0, band), solid=plates(0, tines, band))
    tag = poly([(1, 1), (8, 1), (15, 8), (8, 15), (1, 8)], [2, 1.25, 1.5, 1.5, 1.25])
    # The hole of the tag is the first dot of the percent sign.
    percent = [disc(4.75, 4.75, 1), disc(9, 9, 1), bar((8.625, 5.125), (5.125, 8.625))]
    add('discount', 'square', *shell(0, tag), *plates(0, *percent), pivots=[(4.75, 4.75)], solid=plates(0, cut(tag, *percent)))
    chart = fillet_chain([(1.75, 1.75), (1.75, 14.25), (14.25, 14.25)], [0, 1.5, 0])
    add('stocks', 'square', ('U', 0, 0, chart), bend([(5, 9.75), (7.75, 7), (9.25, 8.5), (13.5, 4.25)], .25, 1),
        ('L', 1, 0, arrowhead((14.25, 3.5), -45)))


def weather(add):
    sky = cloud((4, 6.5, 3), (8, 5, 4), (12, 6.5, 3))
    over = shell(0, sky)
    add('cloud-rain', 'square', *over,
        *[('L', i, 0, [(x+.5, 11.75), (x-.5, 14.25)]) for i, x in ((1, 4.5), (2, 8), (3, 11.5))],
        pivots=[(8, 6), (6.2, 8.75), (9.7, 8.75), (13.4, 8.2)])  # the line of the cloud, as far back as each drop slants
    add('cloud-snow', 'square', *over, *[r for i, x, y in ((1, 4.5, 11.75), (2, 8, 14), (3, 11.5, 11.75)) for r in plates(i, disc(x, y, 1))],
        pivots=[(8, 6), (4.5, 8.75), (8, 8.75), (11.5, 8.75)])
    # A bolt of the pen in the cloud of `cloud-rain`. The cloud makes way for its first stroke alone, carried on past the bend: round the
    # whole of it the gap ate the cloud.
    bolt, stroke = ('L', 1, 0, [(9, 6.5), (6.5, 11.25), (9.25, 11.25), (7.5, 14.25)]), bar((9.35, 5.84), (4, 16), PEN)
    add('cloud-lightning', 'square', *rails(0, trim(rail(grow(sky, -.75)[0], True), grow(stroke, HALO))), bolt, pivots=[(8, 5), (8, 11)],
        solid=(*plates(0, ease(cut(sky, grow(stroke)), .75)), bolt))
    # The lower line is a rail, or it draws in at the edge as the pen grows and the two close up.
    add('cloud-fog', 'square', *over, ('L', 1, 0, [(2.75, 11.5), (13.25, 11.5)]), ('S', 2, 0, [(5, 14.25), (11, 14.25)]))
    # Curves and no axes: an axis is pulled in at the edge as the pen changes, and the curls lost their circles.
    add('wind', 'tray', curve(0, gust(1.75, 5.25, 6.25, 1.75, True)), curve(1, gust(1.75, 8, 12, 2.25, True)),
        curve(2, gust(1.75, 10.75, 8.75, 1.75, False)))
    add('tornado', 'square', *[('L', i, 0, [(a, y), (b, y)]) for i, (a, b, y) in
                               enumerate(((1.75, 14.25, 1.75), (4.25, 13.75, 4.875), (5.75, 12.25, 8), (6, 10, 11.125), (5.25, 7.25, 14.25)))], pivots=[(6.25, 14.25)])
    add('droplet', 'upright', *shell(0, drop(8, 9.75, 5.25, 1, .75)))
    # Both drops are drawn with the pen: a small solid one was a blot beside a thin line.
    add('droplets', 'square', *shell(0, drop(5, 11, 4, 4)), *shell(1, drop(12, 5.75, 3, 1)),
        pivots=[(5, 11), (12, 1)])
    # Two equal hollows that meet on the stick. Of three the stick ran into the middle one, and with a level hem it was the cover of a dish.
    dip = 9.5+sqrt(7**2-3.5**2)
    shade = ease(cut(common(disc(8, 9.5, 7), box(0, 0, 16, 9.5, 0)), disc(4.5, dip, 7), disc(11.5, dip, 7)), .75)
    stick = ('U', 1, 0, fillet_chain([(8, 8.5), (8, 14.25), (11.5, 14.25), (11.5, 12.25)], [0, 1.75, 1.75, 0]))
    nib = bar((8, 1), (8, 3.5))
    add('umbrella', 'square', *shell(0, shade), *plates(0, nib), stick, pivots=[(8, 14)],
        solid=(*plates(0, ease(join(shade, nib))), stick))
    # Every arm ends in a fork, so all six are alike. Barbs further in close up into a blot at 12 px, and bare arms are `asterisk`.
    arms = [('L', 0, 0, spin([polar(8, 4, 2.5, -90+40*s), (8, 4), (8, 12), polar(8, 12, 2.5, 90-40*s)], 60*i)) for i in range(3) for s in (1, -1)]
    add('snowflake', 'disc', *arms)
    # Six rays stand round the sun, three of them under the ground: they are seen as the sun goes round.
    beams = [('L', i, 0, [polar(8, 11, 5.75, a), polar(8, 11, 6.75, a)]) for i, a in enumerate(range(-150, 210, 60), 1)]
    ground = ('L', 0, 0, [(1.75, 13.75), (14.25, 13.75)])
    add('sunrise', 'tray', ('U', 0, 0, circle_arc(8, 11, 3.25, 180, 360)), *beams, ground, pivots=[(8, 11)], hidden=(4, 5, 6),
        solid=(*plates(0, dome(8, 12, 4, .25)), *beams, ground))
    # It goes down: an arrow in the place of the middle ray. The sun stands lower than in `sunrise`, so the arrow has a shaft, and
    # its ends stop as far above the ground as its crown is from the arrow.
    ground = ('L', 0, 0, [(1.75, 14.25), (14.25, 14.25)])
    sinks = *[('U', 1, 0, line(polar(8, 12, 6, a), polar(8, 12, 7, a))) for a in (-150, -30)], pen((8, 1.75), (8, 5.1), part=1), pen(*arrowhead((8, 6), 90, 2.25), part=1)
    add('sunset', 'tray', ground, ('U', 1, 0, circle_arc(8, 12, 3.25, 193.3, 346.7)), *sinks, pivots=[(8, 11)]*2,
        solid=(ground, *plates(1, dome(8, 12, 4, .25)), *sinks))


def nature(add):
    leaf = poly([(3, 1), (15, 1), (15, 13), (3, 13)], [8, .75, 8, .75])
    stem = ('L', 1, 0, [(1.75, 14.25), (3.75, 12.25)])
    add('leaf', 'square', *blade(0, (3.75, 12.25), (14.25, 1.75), 7.25), ('L', 1, 0, [(1.75, 14.25), (10, 6)]), pivots=[(1.75, 14.25)],
        solid=(*plates(0, cut(leaf, bar((5, 11), (11.25, 4.75)))), stem))
    # Both leaves share the stem as their inner wall. In the solid the lower one stands off the other and touches the stem alone.
    leaf = poly([(7.25, 1), (15, 1), (15, 8.5), (7.25, 8.5)], [5, .75, 5, .75])
    bud = poly([(1, 4.25), (6.25, 4.25), (6.25, 9.5), (8, 9.5), (8, 11.5), (1, 11.5)], [.75, 4, 1, .25, .25, 4.75])
    stem = pen((8, 7.75), (8, 14.25))
    add('sprout', 'square', *blade(0, (8, 7.75), (14.25, 1.75), 4.25), *blade(1, (8, 10.75), (1.75, 5), 4), stem, pivots=[(8, 14), (8, 14)],
        solid=(*plates(0, leaf), *plates(1, bud), stem))
    # Three circles with a cleft between every two, also where the trunk goes in: on a flat base it was a cloud on a pin.
    lobes = [(5.25, 7.5, 3.5), (8, 5, 4), (10.75, 7.5, 3.5)]
    crown = round_(*[w for a, b in zip(lobes, lobes[1:]+lobes[:1]) for w in (a, (*valley(a[:2], a[2], b[:2], b[2], 1, -1), -1))])
    trunk = pen((8, 7.5), (8, 14.25))
    # In the solid the trunk grows into the crown between two slits. Free in one wide slot it was a stick in a keyhole.
    add('tree', 'upright', *shell(0, crown), trunk, pivots=[(8, 14)],
        solid=(*plates(0, ease(cut(crown, box(6, 7.5, 10, 18, [.5, .5, 0, 0])), .5)), trunk))
    # Two tiers, the lower one from under the upper. In one outline the step between them closed under a bold pen.
    top, skirt = poly([(8, .25), (13.25, 8), (2.75, 8)], 1), poly([(8, 3), (14.75, 13), (1.25, 13)], [1, 1.25, 1.25])
    # What is seen of the lower tier in the solid, cut level: along the round corners of the upper one it had two horns.
    bole, hem = pen((8, 12.5), (8, 14.25)), poly([(3.95, 9), (12.05, 9), (14.75, 13), (1.25, 13)], [.5, .5, 1.25, 1.25])
    add('pine', 'upright', *shell(0, top), *rails(0, moored(skirt, top)), bole, pivots=[(8, 14)], solid=(*plates(0, top, hem), bole))
    wheels = []
    for i in range(5):
        a, b = (polar(8, 8, 4.25, -90+72*k) for k in (i, i+1))
        wheels += [(*a, 2.75), (*valley(a, 2.75, b, 2.75, .5, -1), -.5)]
    bloom = round_(*wheels)
    add('flower', 'disc', *shell(0, bloom), *plates(1, disc(8, 8, 1.25)),
        solid=(*plates(0, cut(bloom, disc(8, 8, 2.25))), *plates(1, disc(8, 8, 1.25))))
    tulip = poly([(3.25, 1.25), (6, 3.25), (8, 1), (10, 3.25), (12.75, 1.25), (12.75, 9), (3.25, 9)], [.75, .5, .75, .5, .75, 4.25, 4.25])
    # A leaf on either side, both from the foot of the stem: in one arc they were an anchor. The stem is a `U`: an `L` moves its end
    # as the pen changes and came out under the leaves.
    leaf = circle_arc(4.5, 5.95, 9, 67.1, 27)
    stalk = ('U', 0, 0, line((8, 8.5), (8, 14.25))), ('U', 1, 0, leaf), ('U', 1, 0, [(16-x, y) for x, y in leaf])
    add('tulip', 'upright', *shell(0, tulip), *stalk, pivots=[(8, 14), (8, 14)], solid=(*plates(0, tulip), *stalk))
    # A tall tongue and a short one, each an easing between circles.
    fire = round_((8.75, 1.5, .5), (8, 9.5, 5.5), (3.5, 5, .5), (6.25, 5.5, -.75))
    core = drop(8, 11, 1.75, 6.75, .5)
    add('flame', 'upright', *shell(0, fire), *plates(0, drop(8, 10.75, 1.25, 8.25, .5)), pivots=[(8, 15)],
        solid=plates(0, cut(fire, core)))
    range_ = ease(common(join(poly([(6, 2), (11.6875, 15), (.3125, 15)], 0), poly([(11.25, 5.75), (16.5, 15.5), (6, 15.5)], 0)), box(0, 0, 18, 14, 0)), .75)
    add('mountain', 'tray', *shell(0, range_), solid=plates(0, range_), pivots=[(8, 14)])
    add('waves', 'tray', *[('U', i, 0, swell(y)) for i, y in enumerate((2.75, 7.25, 11.75))])
    heel = round_((8, 9.75, 2.5), (10.75, 12.5, 2.25), (8, 12.5+sqrt(6.25**2-2.75**2), -4), (5.25, 12.5, 2.25))

    def toe(x, y, tilt):
        return turn(bar((x, y-1.75), (x, y+1.75), 2.5), tilt, (x, y))
    add('paw', 'square', *shell(0, heel), *[r for i, t in enumerate(((2.5, 8.25, -20), (5.75, 3.5, -8), (10.25, 3.5, 8), (13.5, 8.25, 20)), 1)
                                            for r in plates(i, toe(*t))],
        solid=(*plates(0, heel), *[r for i, t in enumerate(((2.5, 8.25, -20), (5.75, 3.5, -8), (10.25, 3.5, 8), (13.5, 8.25, 20)), 1) for r in plates(i, toe(*t))]))
    head = poly([(1.25, 1.25), (5.5, 4), (10.5, 4), (14.75, 1.25), (14.75, 14.75), (1.25, 14.75)], [.75, 1, 1, .75, 5.5, 5.5])
    eyes = [bar((5.25, 7.5), (5.25, 9.25), PEN), bar((10.75, 7.5), (10.75, 9.25), PEN)]
    nose = bar((7.25, 11), (8.75, 11), PEN)
    add('cat', 'square', *shell(0, head), *plates(1, eyes[0]), *plates(2, eyes[1]), *plates(0, nose),
        pivots=[(8, 8), (5.25, 8.5), (10.75, 8.5)], solid=(*plates(0, cut(head, *eyes, nose)), *plates(1), *plates(2)))
    trout = almond(6.5, 8, 5.75, 6.25)
    tail = poly([(10.5, 8), (15, 4.25), (15, 11.75)], [.25, .75, .75])
    fin = poly([(10.75, 8), (15, 4.5), (15, 11.5)], [.5, .75, .75])
    add('fish', 'strip', *shell(0, ease(trout, .5)), *plates(1, fin), *plates(0, disc(5, 8, .75)), pivots=[(8, 8), (11.4, 8)],
        solid=(*plates(0, cut(ease(trout, .5), disc(4.25, 7.5, .75), arc(4, 8, 3.5, -38, 38))), *plates(1, *behind(tail, trout))))
    ossa = turn(knuckles(), 45)
    add('bone', 'square', *shell(0, ossa), solid=plates(0, ossa))
    cap = dome(8, 8.5, 7, .75)
    stalk = poly([(5.75, 9.5), (10.25, 9.5), (11, 15), (5, 15)], [.25, .25, 1.75, 1.75])
    spots = [disc(5.25, 5.5, 1), disc(10.25, 4.75, 1.25)]
    add('mushroom', 'square', *shell(1, cap), ('A', 0, 7, [(5.25, 7.75), (5.25, 15), (10.75, 15), (10.75, 7.75)]),
        *plates(1, disc(6.25, 5.25, .75), disc(9.75, 5.25, .75)), pivots=[(8, 15), (8, 8)],
        solid=(*plates(1, cut(cap, *spots)), *plates(0, stalk)))


def food(add):
    # No saucer: it took the height the cup needs, and its line stood a slit below the cup.
    mug = box(1.5, 6.5, 11.5, 15, [.5, .5, 3.5, 3.5])
    vapour = steam(4.75), steam(8.25, 2)
    grip = bend([(10.75, 8.25), (14.25, 8.25), (14.25, 12), (10.75, 12)], [0, 1.75, 1.75, 0])
    add('coffee', 'square', *shell(0, mug), grip, *vapour, pivots=[(6.75, 10), (4.7, 7), (8.2, 7)],
        solid=(*plates(0, mug), grip, *vapour))
    lid, straw = pen((2.75, 5), (13.25, 5)), bend([(8, 5), (8.5, 1.75), (11.25, 1.75)], .75, 1)
    cup = bend([(4, 5), (5, 14.25), (11, 14.25), (12, 5)], [0, 1.25, 1.25, 0])
    add('drink', 'upright', lid, cup, straw, pivots=[(8, 10), (8, 5)],
        solid=(lid, *plates(0, cut(poly([(3.4, 6.75), (12.6, 6.75), (11.75, 15), (4.25, 15)], [.25, .25, 2, 2]), disc(8, 10.75, 1.5))), straw))
    goblet = box(3.5, 1, 12.5, 9.5, [.5, .5, 4.25, 4.25])
    foot = [('L', 0, 0, [(8, 9.5), (8, 14.25)]), ('L', 0, 0, [(5, 14.25), (11, 14.25)])]
    # What is over the level is cut out of the solid, and is the part that stays level.
    air = plates(0, cut(goblet, box(5, 2.5, 11, 4.75, .25)))
    add('wine', 'upright', *shell(0, goblet), *plates(1, bar((4.25, 5), (11.75, 5))), *foot,
        pivots=[(8, 11), (8, 5)], solid=(air[0], ('P', 1, *air[1][2:]), *foot))
    # The glass is the line itself, straight down to the stem. As a closed body its foot filled up to a dark wedge.
    glass = [(1.9, 1.75), (14.1, 1.75), (8, 9)]
    foot = [pen((8, 9), (8, 14.25)), foot[1]]
    add('cocktail', 'upright', curve(0, fillet_chain(glass, .25, True)), *foot, *plates(1, disc(8, 4.5, 1)), pivots=[(8, 14), (8, 14)],
        solid=(*plates(0, cut(ease(grow(poly(glass, [.25, .25, 0]), .75), .5), disc(8, 4.5, 1.25))), *plates(1), *foot))
    # The foam stands over the glass like a lid, and the glass is a line that hangs from it.
    puffs = (3.25, 4, 2.25), (6.5, 3.75, 2.75), (9.75, 4, 2.25)
    nicks = [(*valley(p[:2], p[2], q[:2], q[2], .5, -1), -.5) for p, q in zip(puffs, puffs[1:])]
    froth = round_(puffs[0], nicks[0], puffs[1], nicks[1], puffs[2], (11.25, 6.75, .75), (1.75, 6.75, .75))
    pint = bend([(2.5, 6.75), (2.5, 14.25), (10.5, 14.25), (10.5, 6.75)], [0, 1.25, 1.25, 0])
    hold = bend([(10.5, 10), (14.25, 10), (14.25, 13.25), (10.5, 13.25)], [0, 1.5, 1.5, 0])
    add('beer', 'square', *shell(0, froth), pint, hold, pivots=[(6.5, 14)],
        solid=(*plates(0, froth, box(1.75, 8.5, 11.25, 15, [.25, .25, 2, 2])), hold))
    bun = poly([(1.25, 1.25), (14.75, 1.25), (14.75, 7.25), (1.25, 7.25)], [5, 5, .75, .75])
    salad, heel = curve(0, ripple(2, 14, 9.5, 3, 4, False)), bend([(2, 12.5), (2, 14.25), (14, 14.25), (14, 12.5)], [0, 1.75, 1.75, 0])
    add('burger', 'square', *shell(1, bun), salad, heel, pivots=[(8, 11), (8, 6)],
        solid=(*plates(1, bun), salad, *plates(0, box(1.25, 11.75, 14.75, 15, [.5, .5, 2, 2]))), soft=True)
    # Two shoulders, two feet, and one large circle down each side.
    up, low, side = (5.25, 8, 3.75), (6.5, 12, 3), 8
    over = lambda w: (16-w[0], *w[1:])
    cleft, dent = valley(up[:2], up[2], over(up)[:2], up[2], .75, -1), valley(over(low)[:2], low[2], low[:2], low[2], 1, -1)
    x, y = min(circle_circle_intersect(over(up)[:2], side-up[2], over(low)[:2], side-low[2], s)[0] for s in (1, -1))
    fruit = round_(up, (*cleft, -.75), over(up), (x, y, side), over(low), (*dent, -1), low, (16-x, y, side))
    frond = ease(almond(9.75, 2.2, 1.75, 2, -45), .5)
    add('apple', 'upright', *shell(0, fruit), *steady(1, frond), pivots=[(8.25, 3.5)], solid=(*plates(0, fruit), *plates(1, frond)))
    drips = (11, 6.25, 2.25), (8, 6.5, 2.25), (5, 6.25, 2.25)
    nicks = [(*valley(p[:2], p[2], q[:2], q[2], .5, -1), -.5) for p, q in zip(drips, drips[1:])]
    ball = round_((8, 5.75, 4.75), drips[0], nicks[0], drips[1], nicks[1], drips[2])
    horn = [(4.5, 7.75), (8, 14.25), (11.5, 7.75)]
    cone = ease(cut(grow(poly(horn[::-1], [0, .5, 0]), .75), grow(ball), box(0, 0, 16, 7.75, 0)), .25)
    add('ice-cream', 'upright', *shell(1, ball), bend(horn, [0, .5, 0]), pivots=[(8, 10), (8, 7)],
        solid=(*plates(1, ball), *plates(0, cone)))
    # The icing hangs down in the same three drips in both faces.
    cake, icing = box(2, 6.75, 14, 15, [1.25, 1.25, 1, 1]), fringe(2, 14, 6.75, 9.25, 3, 1.25)
    tier = ease(cut(box(2, 8, 14, 15, [0, 0, 1, 1]), grow(icing)))
    candle, light = ('L', 0, 0, [(8, 5.25), (8, 7)]), plates(1, drop(8, 2.75, 1, 1, .5))
    sag = degrees(asin(2/2.5))
    drips = [run for x in (4, 8, 12) for run in trim(circle_arc(x, 8.75, 2.5, 90+sag, 90-sag), cut(box(-20, -20, 40, 40, 0), box(3, 0, 13, 16, 0)))]
    add('cake', 'square', *shell(0, cake), *rails(0, drips), candle, *light, pivots=[(8, 11), (8, 3.75)], solid=(*plates(0, icing, tier), candle, *light))
    chips = [disc(5.25, 6.25, 1), disc(9.75, 9.25, 1), disc(6, 11, .75)]
    add('cookie', 'disc', *shell(0, BISCUIT), *plates(1, *chips), solid=(*plates(0, cut(BISCUIT, *chips)), *plates(1)))
    # Both are drawn with the pen. The tines stand twice the pen apart, so there is white between them at every weight.
    fork = [curve(0, fillet_chain([(1.75, 1.75), (1.75, 7), (7.75, 7), (7.75, 1.75)], [0, 3, 3, 0])), pen((4.75, 1.75), (4.75, 14.25))]
    knife = curve(1, fillet_chain([(14.25, 14.25), (14.25, 1.75), (11, 1.75), (11, 9.25), (14.25, 9.25)], [0, .25, 2.75, .5, 0]))
    add('utensils', 'square', *fork, knife, pivots=[(4.75, 14), (14.25, 14)],
        solid=(*fork, *plates(1, poly([(10.25, 1), (15, 1), (15, 15), (13.5, 15), (13.5, 10), (10.25, 10)], [3.5, .75, .75, .75, .25, 1]))), soft=True)
    dish = box(1, 6.25, 15, 13.5, [.75, .75, 6.25, 6.25])
    add('soup', 'square', *shell(0, dish), steam(6), steam(10, 2), pivots=[(8, 10), (5.95, 7), (9.95, 7)],
        solid=(pen((1.75, 7), (14.25, 7)), *plates(0, ease(common(dish, box(0, 8.75, 16, 16, 0)), .5)), steam(6), steam(10, 2)))
    waist = 5+sqrt(5**2-3.25**2)  # where the hollow of 1.5 below the crust touches it
    toast = round_((4.5, 5, 3.5), (11.5, 5, 3.5), (14.75, waist, -1.5), (11.5, 13.25, 1.75), (4.5, 13.25, 1.75), (1.25, waist, -1.5))
    add('bread', 'square', *shell(0, toast), solid=plates(0, toast), soft=True)
    cheese = poly([(1, 7), (10, 1), (15, 7), (15, 14), (1, 14)], [.5, 1.5, .75, 1.5, 1.5])
    slab = [bar((0, 7.25), (16, 7.25), AIR, False), disc(5.5, 10.75, 1.25), disc(10.75, 10.25, 1), disc(9.75, 14, 1.25)]
    add('cheese', 'square', *shell(0, cheese), pen((2, 7.25), (14, 7.25)), *plates(1, disc(5.75, 10.25, 1), disc(10.25, 10.25, .75)),
        pivots=[(8, 8), (8, 10.25)], solid=(*plates(0, ease(cut(cheese, *slab))), *plates(1)))
    add('cherry', 'square', *[('C', 0, 0, [c, (3.25, 0)]) for c in ((4.25, 11.75), (11.75, 11.75))],
        ('U', 1, 0, circle_arc(11.25, 8.75, 7, 180, 245)), ('L', 1, 0, [polar(11.25, 8.75, 7, 245), (11.75, 8.75)]),
        *plates(1, ease(almond(11.5, 3, 2.5, 2.75, -20))), pivots=[(8.5, 2.5)] * 2)
    pop = box(4, 1, 12, 11, [4, 4, 1, 1])
    add('popsicle', 'upright', *shell(0, pop), ('L', 0, 0, [(8, 10.5), (8, 14.25)]), *plates(1, bar((8, 4.25), (8, 7.75))),
        solid=(*plates(0, cut(pop, bar((6.5, 4.25), (6.5, 8.25)), bar((9.5, 4.25), (9.5, 8.25)))), ('L', 0, 0, [(8, 11), (8, 14.25)]), *plates(1)))
    white = round_((8, 9.5, 5.5), (8, 4.5, 3.5))
    add('egg', 'upright', *shell(0, white), *plates(0, arc(8, 9.5, 2.25, 80, 180)), pivots=[(8, 15)], solid=plates(0, cut(white, arc(8, 9.5, 3, 85, 175))))
    flask = poly([(6, 1), (10, 1), (10, 5), (12, 7.5), (12, 15), (4, 15), (4, 7.5), (6, 5)], [.25, .25, 1, 1.75, 1.75, 1.75, 1.75, 1])
    add('bottle', 'upright', *shell(0, poly([(5.75, 1), (10.25, 1), (10.25, 5), (12.25, 7.75), (12.25, 15), (3.75, 15), (3.75, 7.75), (5.75, 5)], [.75, .75, 1, 1.75, 1.75, 1.75, 1.75, 1])),
        *plates(1, bar((4.25, 10), (11.75, 10))), pivots=[(8, 8), (8, 10)],
        solid=plates(0, *apart(ease(cut(flask, bar((3, 3.75), (13, 3.75), AIR, False), bar((0, 10), (16, 10), AIR, False))))))


def draw(add):
    commerce(add)
    weather(add)
    nature(add)
    food(add)
