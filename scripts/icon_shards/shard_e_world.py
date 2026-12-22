"""Commerce, Weather, Nature and Food drawings on the 16-unit grid.

Three measures carry the whole file. The pen is 1.5 and draws the object. A
fine line is 1 and draws what is on it. Two plates stand 1 apart. Everything is
cut from circles and straight lines by `icon_cut`, so those measures are exact.
"""
from math import acos, asin, degrees, pi, sin, sqrt

from icon_cut import (AIR, HALO, PEN, arc, bar, box, common, cut, disc, ease, grow, join, mirror, plates, poly, rail, rails,
                      ribbon, sill, round_, shell, solid, trim, turn)
from icon_geom import chain, circle_arc, fillet_chain, line, polar, valley

TAU = 2*pi


def bend(pts, r, part=0):
    """A pen line through points, every bend a circle."""
    return ("U", part, 0, fillet_chain(pts, r))


def ring(cx, cy, r, w=AIR):
    """A fine ring, r to its outside."""
    return cut(disc(cx, cy, r), disc(cx, cy, r-w))


def lens(cx, cy, half, r, angle=0):
    """What two circles of radius r share: a pointed almond, `half` long each way."""
    d = sqrt(r*r-half*half)
    return turn(common(disc(cx, cy-d, r), disc(cx, cy+d, r)), angle, (cx, cy))


def dome(cx, base, r, corner=.5):
    """Half a disc on a flat base."""
    return ease(common(disc(cx, base, r), box(cx-r-2, base-r-2, cx+r+2, base, 0)), corner)


def bowl(cx, brim, r, corner=.5):
    return ease(common(disc(cx, brim, r), box(cx-r-2, brim, cx+r+2, brim+r+2, 0)), corner)


def drop(cx, cy, r, tip, point=.5):
    return round_((cx, tip+point, point), (cx, cy, r))


def fringe(x0, x1, top, y, n, corner, inset=0., nick=.25):
    """A cloth edge: a straight top and n equal half circles hanging below y."""
    r = (x1-x0)/n/2
    lobes = [(x1-r-2*r*i, y, r) for i in range(n)]
    wheels = [(x0+inset+corner, top+corner, corner), (x1-inset-corner, top+corner, corner)]
    for i, a in enumerate(lobes):
        wheels.append(a)
        if i < n-1:
            b = lobes[i+1]
            wheels.append((*valley(a[:2], r, b[:2], r, nick, -1), -nick))
    return round_(*wheels)


def cloud(*lobes, nick=.75):
    out = []
    for a, b in zip(lobes, lobes[1:]):
        out += [a, (*valley(a[:2], a[2], b[:2], b[2], nick, -1), -nick)]
    return round_(*out, lobes[-1])


def star(cx, cy, r, inner=.5, n=5, corner=.25):
    return poly([polar(cx, cy, r if i % 2 == 0 else r*inner, -90+180/n*i) for i in range(2*n)], corner)


def steam(x, y0=1, w=AIR):
    """One lazy S, 3 tall, of four equal arcs."""
    r = 1.
    h = sqrt(r*r-(r-.375)**2)
    a = degrees(asin(h/r))
    up = circle_arc(x+r-.375, y0+2*h, r, 180-a, 180+a)
    low = circle_arc(x-r+.375, y0+4*h, r, -a, a)
    p = up[0]
    q = low[0]
    dx, dy = q[0]-p[0], q[1]-p[1]
    low = [(u-dx, v-dy) for u, v in low]
    return ribbon(chain(list(reversed(up)), low), w)


def commerce(add):
    bag = poly([(2.75, 4.5), (13.25, 4.5), (14.5, 15), (1.5, 15)], [1, 1, 2, 2])
    strap = chain(line((5.5, 7), (5.5, 4.25)), circle_arc(8, 4.25, 2.5, 180, 360), line((10.5, 4.25), (10.5, 7)))
    add('shopping-bag', 'square', *shell(0, bag), ('U', 1, 0, strap), pivots=[(8, 8), (8, 5)],
        solid=(*plates(0, cut(bag, disc(5.5, 7.5, .75), disc(10.5, 7.5, .75))),
               ('U', 1, 0, chain(line((5.5, 5.25), (5.5, 4.25)), circle_arc(8, 4.25, 2.5, 180, 360), line((10.5, 4.25), (10.5, 5.25))))))
    frame = bend([(1.75, 1.75), (3.25, 1.75), (4.75, 11.25), (13.25, 11.25)], [0, .75, .75, 0])
    wheels = plates(0, disc(5.75, 14, 1), disc(12.25, 14, 1))
    add('shopping-cart', 'square', frame, bend([(3.75, 4.5), (14.25, 4.5), (13.25, 11.25)], [0, .75, 0]), *wheels,
        solid=(frame, *plates(0, poly([(5.25, 4), (15, 4), (14, 9.5), (6.25, 9.5)], [.25, .75, .75, .25])), *wheels))
    tub = poly([(1, 6), (15, 6), (13.75, 15), (2.25, 15)], [.75, .75, 1.75, 1.75])
    slats = [bar((x, 8.75), (x, 12.25)) for x in (5.25, 8, 10.75)]
    grips = [('L', 1, 0, [(8+s*3.75, 6.5), (8+s*1.75, 1.75)]) for s in (-1, 1)]
    add('basket', 'tray', *shell(0, tub), *grips, *plates(0, *slats), pivots=[(8, 10), (8, 6.75)],
        solid=(*plates(0, cut(tub, *slats)), *grips))
    slip = poly([(2.5, 1), (13.5, 1), (13.5, 15), (11.667, 13.5), (9.833, 15), (8, 13.5), (6.167, 15), (4.333, 13.5), (2.5, 15)],
                [1.5, 1.5, .25, .25, .25, .25, .25, .25, .25])
    rows = [bar((5.25, 4.75), (10.75, 4.75)), bar((5.25, 7.25), (10.75, 7.25)), bar((5.25, 9.75), (8, 9.75))]
    add('receipt', 'upright', *shell(0, slip), *plates(1, *rows[:2]), *plates(2, rows[2]), pivots=[(8, 8), (8, 6), (6.5, 9.75)],
        solid=(*plates(0, cut(slip, *rows)), *plates(1), *plates(2)))
    purse, clasp = box(1, 4.5, 15, 14.5, 2.25), box(10.5, 7.75, 15, 11.25, [1.5, .25, .25, 1.5])
    note = box(2.5, 1.5, 12, 3.5, [1, .5, .25, .25])
    add('wallet', 'tray', *shell(0, purse), bend([(14.25, 7.25), (10.5, 7.25), (10.5, 11.75), (14.25, 11.75)], [0, 1.75, 1.75, 0], 1),
        *plates(0, note), pivots=[(8, 9), (12.5, 9.5)],
        solid=(*plates(0, ease(cut(purse, grow(box(10.5, 7.75, 17, 11.25, [1.5, 0, 0, 1.5])))), note), *plates(1, clasp)))
    bill = box(1, 3, 15, 13, 2)
    add('banknote', 'strip', *shell(0, bill), *plates(1, ring(8, 8, 2.5)), *plates(0, disc(4, 8, .75), disc(12, 8, .75)),
        solid=(*plates(0, cut(bill, ring(8, 8, 3.25), disc(3.25, 8, .75), disc(12.75, 8, .75))), *plates(1)))
    top = circle_arc(8, 6.5, 1.5, -20, -270)
    low = circle_arc(8, 9.5, 1.5, -90, 160)
    low[0] = top[-1]
    dollar = [('Q', 0, 0, chain(top, low)), ('G', 0, 0, [(8, 4), (8, 5)]), ('G', 0, 0, [(8, 11), (8, 12)])]
    add('coin', 'disc', ('C', 0, 0, [(8, 8), (7, 0)]), *dollar)
    near, far = disc(6, 10, 5), disc(10.5, 5.5, 4.5)
    add('coins', 'square', ('C', 0, 0, [(6, 10), (5, 0)]), *rails(1, trim(circle_arc(10.5, 5.5, 3.75, 0, 360), grow(near, HALO))),
        *plates(0, bar((6, 8), (6, 12), AIR)), pivots=[(6, 10), (10.5, 5.5)],
        solid=(*plates(0, cut(near, bar((6, 7.75), (6, 12.25), AIR))), *plates(1, ease(cut(far, grow(near))))))
    add('percent', 'square', ('E', 0, 0, [(4, 4), (2.25, 2.25), (0, TAU)]), ('L', 0, 0, [(13, 3), (3, 13)]),
        ('E', 1, 0, [(12, 12), (2.25, 2.25), (0, TAU)]))
    lid, wrap = box(1, 5.75, 7.5, 9, [1, .25, .25, .5]), box(2, 10, 7.5, 15, [.25, .25, .25, 2])
    loop = [(8, 5), (3.75, 5), (3.75, 1.75), (6.5, 1.75), (8, 5)]
    bows = [('U', 1, 0, fillet_chain([(8+s*(x-8), y) for x, y in loop], [0, 1.5, 1.5, 1.25, 0])) for s in (1, -1)]
    add('gift', 'square', ('B', 1, 4, [(1, 5), (15, 5), (15, 9), (1, 9)]), ('A', 0, 8, [(2.25, 8.25), (2.25, 15), (13.75, 15), (13.75, 8.25)]),
        *plates(0, bar((8, 7.75), (8, 14.75))), *bows, pivots=[(8, 12), (8, 8.75)],
        solid=(*plates(1, lid, mirror(lid)), *plates(0, wrap, mirror(wrap)), *bows))
    awning = fringe(1, 15, 1, 5.5, 4, 1, 1.25)
    door = box(6.25, 10.25, 9.75, 17, .75)
    add('store', 'square', *shell(1, awning), ('A', 0, 6, [(2.25, 6), (2.25, 15), (13.75, 15), (13.75, 6)]),
        ('A', 0, 3, [(5.5, 14.25), (5.5, 9.5), (10.5, 9.5), (10.5, 14.25)]), pivots=[(8, 11), (8, 1)],
        solid=(*plates(1, awning), *plates(0, ease(cut(box(2.25, 4, 13.75, 15, [0, 0, 1.25, 1.25]), grow(awning), door)))))
    stripes = [box(x, 2.5, x+w, 13.5, .25) for x, w in ((1, 1), (3, 2), (6, 1), (8, 1), (10, 2), (13, 2))]
    add('barcode', 'tray', *plates(0, *stripes))
    finder = [(1, 1), (9, 1), (1, 9)]
    bits = plates(1, *[box(x, y, x+1.5, y+1.5, .25) for x, y in ((9, 9), (13.5, 9), (11.25, 11.25), (9, 13.5), (13.5, 13.5))])
    add('qr-code', 'square', *[r for x, y in finder for r in shell(0, box(x, y, x+6, y+6, 1.25))],
        *plates(0, *[box(x+2.5, y+2.5, x+3.5, y+3.5, .25) for x, y in finder]), *bits, pivots=[(8, 8), (12, 12)],
        solid=(*plates(0, *[cut(box(x, y, x+6, y+6, 1.25), box(x+2, y+2, x+4, y+4, .5)) for x, y in finder]), *bits))
    tines = poly([(1, 2.5), (5, 6.75), (8, 1.25), (11, 6.75), (15, 2.5), (13.5, 11.5), (2.5, 11.5)], [.75, .5, .75, .5, .75, .75, .75])
    band = bar((2.5, 14.25), (13.5, 14.25), PEN)
    add('crown', 'tray', *shell(0, tines), *plates(0, band), solid=plates(0, tines, band))
    tag = poly([(1, 1), (8, 1), (15, 8), (8, 15), (1, 8)], [2, 1.25, 1.5, 1.5, 1.25])
    add('discount', 'square', *shell(0, tag), *plates(0, disc(4.75, 4.75, 1)), *plates(1, bar((9.5, 6.75), (6.75, 9.5))),
        pivots=[(4.75, 4.75), (8, 8)], solid=(*plates(0, cut(tag, disc(4.75, 4.75, 1), bar((10, 7), (7, 10)))), *plates(1)))
    chart = fillet_chain([(1.75, 1.75), (1.75, 14.25), (14.25, 14.25)], [0, 1.5, 0])
    add('stocks', 'square', ('U', 0, 0, chart), bend([(5, 9.75), (7.75, 7), (9.25, 8.5), (14.25, 3.5)], .25, 1),
        ('L', 1, 0, [(10.75, 3.5), (14.25, 3.5), (14.25, 7)]))


def weather(add):
    sky = cloud((4, 6.5, 3), (8.25, 5, 4), (12, 6.5, 3))
    over = shell(0, sky)
    add('cloud-rain', 'square', *over,
        *[('L', i, 0, [(x+.5, 11.75), (x-.5, 14.25)]) for i, x in ((1, 4.5), (2, 8), (3, 11.5))])
    add('cloud-snow', 'square', *over, *[r for i, x, y in ((1, 4.5, 11.75), (2, 8, 14), (3, 11.5, 11.75)) for r in plates(i, disc(x, y, 1))])
    bolt = poly([(9.25, 6.25), (5.25, 11), (7.75, 11), (6.75, 15.25), (10.75, 9.75), (8.25, 9.75)], .25)
    sky2 = cloud((4, 7.5, 3), (8.25, 5.5, 4.5), (12, 7.5, 3))
    axis = rail(grow(sky2, -.75)[0], True)
    add('cloud-lightning', 'square', *rails(0, trim(axis, grow(bolt, HALO))), *plates(1, bolt), pivots=[(8, 5), (8, 11)],
        solid=(*plates(0, ease(cut(sky2, grow(bolt)))), *plates(1, bolt)))
    add('cloud-fog', 'square', *over, ('L', 1, 0, [(2.75, 11.5), (13.25, 11.5)]), ('L', 2, 0, [(5, 14.25), (11, 14.25)]))
    low = cloud((3.75, 11.75, 2.75), (7.5, 10, 3.75), (11, 11.75, 2.75))
    sun = ease(cut(disc(10.5, 5.5, 2.5), grow(low)))
    rays = [bar(polar(10.5, 5.5, 3.5, a), polar(10.5, 5.5, 4.5, a)) for a in (-160, -115, -70, -25, 20)]
    add('cloud-sun', 'square', *shell(0, low), *plates(1, sun, *rays), pivots=[(8, 11), (10.5, 5.5)],
        solid=(*plates(0, low), *plates(1, sun, *rays)))
    moon = ease(cut(disc(10.75, 5.25, 4.25), disc(8.75, 2.75, 3.5), grow(low)))
    add('cloud-moon', 'square', *shell(0, low), *plates(1, moon), pivots=[(8, 11), (11, 5)],
        solid=(*plates(0, low), *plates(1, moon)))

    def gust(x0, y, x1, r, up):
        s = -1 if up else 1
        sweep = circle_arc(x1, y+s*r, r, -s*90, s*135)
        head = line((x0, y), (x1, y))
        sweep[0] = head[-1]
        return chain(head, sweep)
    add('wind', 'tray', ('T', 0, 0, gust(1.75, 6.25, 7.5, 2, True)), ('T', 1, 0, gust(1.75, 8.75, 11.75, 2.5, True)),
        ('T', 2, 0, gust(3.75, 11.25, 9.25, 1.75, False)))
    add('tornado', 'square', *[('L', i, 0, [(a, y), (b, y)]) for i, (a, b, y) in
                               enumerate(((1.75, 14.25, 1.75), (3, 13, 4.875), (5, 12.25, 8), (6, 10, 11.125), (7, 8, 14.25)))])
    tear = drop(8, 9.5, 5.5, 1)
    add('droplet', 'upright', *shell(0, tear), solid=plates(0, cut(tear, arc(8, 9.5, 3, 95, 175))))
    add('droplets', 'square', *shell(0, drop(5.5, 10.25, 4.5, 2.5)), *plates(1, drop(12.75, 5.25, 2, 1)),
        pivots=[(5.5, 10), (12.75, 5)])
    # Three equal hollows under the cloth, cut from one circle.
    r, half = 2.5, 7/3
    a = degrees(acos(half/r))
    h = r*sin(a*pi/180)
    top = circle_arc(8, 9, 7, 180, 360)
    hollows = []
    for i in range(3):
        run = circle_arc(15-half-2*half*i, 9+h, r, -a, -180+a)
        hollows.append(run)
    run = [top]
    for k in hollows:
        k[0] = run[-1][-1]
        run.append(k)
    run[-1][-1] = run[0][0]
    cloth = ease(solid(chain(*run, closed=True)))
    stick = ('U', 1, 0, fillet_chain([(8, 6.75), (8, 14.25), (11.5, 14.25), (11.5, 12.25)], [0, 1.75, 1.75, 0]))
    nib = bar((8, 1), (8, 3))
    add('umbrella', 'square', *shell(0, cloth), *plates(0, nib), stick, pivots=[(8, 8), (8, 8)],
        solid=(*plates(0, ease(join(cloth, nib))), stick))
    dy = sqrt(4.5**2-3**2)
    tube = round_((8, 3.25, 2.25), (11, 11.25-dy, -.75), (8, 11.25, 3.75), (5, 11.25-dy, -.75))
    add('thermometer', 'upright', *shell(0, tube), *plates(1, disc(8, 11.25, 1.25)), pivots=[(8, 8), (8, 11.25)],
        solid=(*plates(0, cut(tube, ease(join(disc(8, 11.25, 1.75), bar((8, 4), (8, 11)))))), *plates(1)))
    arms = [('L', 0, 0, [polar(8, 8, 6.25, 30+60*i), polar(8, 8, 6.25, 210+60*i)]) for i in range(3)]
    barb = ribbon(fillet_chain([polar(8, 4.25, 2, -140), (8, 4.25), polar(8, 4.25, 2, -40)], .75))
    twigs = [turn(barb, 60*i) for i in range(6)]
    add('snowflake', 'disc', *arms, *plates(0, *twigs))
    beams = [('L', 1, 0, [polar(8, 11, 5.75, a), polar(8, 11, 6.75, a)]) for a in (-150, -90, -30)]
    ground = ('L', 0, 0, [(1.75, 13.75), (14.25, 13.75)])
    add('sunrise', 'tray', ('U', 0, 0, circle_arc(8, 11, 3.25, 180, 360)), *beams, ground, pivots=[(8, 11), (8, 11)],
        solid=(*plates(0, dome(8, 12, 4, .25)), *beams, ground))
    add('rainbow', 'strip',
        *[('U', i, 0, chain(line((8-r, 12.25), (8-r, 10)), circle_arc(8, 10, r, 180, 360), line((8+r, 10), (8+r, 12.25))))
          for i, r in enumerate((6.25, 3.75, 1.25))])


def nature(add):
    leaf = poly([(3, 1), (15, 1), (15, 13), (3, 13)], [8, .75, 8, .75])
    stem = ('L', 1, 0, [(1.75, 14.25), (3.75, 12.25)])
    add('leaf', 'square', *shell(0, leaf), ('L', 1, 0, [(1.75, 14.25), (10, 6)]), pivots=[(3, 13), (3, 13)],
        solid=(*plates(0, cut(leaf, bar((5, 11), (11.25, 4.75)))), stem))
    right, left = poly([(8.5, 1), (15, 1), (15, 7), (8.5, 7)], [4, .5, 4, .5]), poly([(1, 4), (7.5, 4), (7.5, 9.5), (1, 9.5)], [.5, 3.5, .5, 3.5])
    add('sprout', 'square', *shell(0, poly([(7.25, 1), (15, 1), (15, 8), (7.25, 8)], [4.5, .75, 4.5, .75])),
        *shell(1, poly([(1, 3.75), (7.5, 3.75), (7.5, 9.5), (1, 9.5)], [.75, 3.5, .5, 3.5])),
        ('L', 0, 0, [(8, 7), (8, 14.25)]),
        pivots=[(8, 14), (8, 14)],
        solid=(*plates(0, right), *plates(1, left), ('L', 0, 0, [(8, 11), (8, 14.25)])))
    crown = cloud((4.25, 7.25, 3.25), (8, 4.75, 3.75), (11.75, 7.25, 3.25), nick=.5)
    trunk = poly([(7.25, 7.5), (8.75, 7.5), (9.75, 15), (6.25, 15)], [.5, .5, .25, .25])
    add('tree', 'upright', *shell(0, crown), ('L', 0, 0, [(8, 7), (8, 14.25)]), pivots=[(8, 14)],
        solid=plates(0, ease(cut(crown, grow(trunk))), trunk))
    fir = poly([(8, 1), (12.75, 7), (11, 7), (14.25, 12.5), (1.75, 12.5), (5, 7), (3.25, 7)], [.75, .25, .25, .5, .5, .25, .25])
    add('pine', 'upright', *shell(0, fir), ('L', 0, 0, [(8, 12), (8, 14.25)]), pivots=[(8, 14)],
        solid=plates(0, fir, box(7, 13.5, 9, 15, .25)))
    wheels = []
    for i in range(5):
        a, b = (polar(8, 8, 4.25, -90+72*k) for k in (i, i+1))
        wheels += [(*a, 2.75), (*valley(a, 2.75, b, 2.75, .5, -1), -.5)]
    bloom = round_(*wheels)
    add('flower', 'disc', *shell(0, bloom), *plates(1, disc(8, 8, 1.25)),
        solid=(*plates(0, cut(bloom, disc(8, 8, 2.25))), *plates(1, disc(8, 8, 1.25))))
    tulip = poly([(4, 1.5), (6.25, 3.5), (8, 1), (9.75, 3.5), (12, 1.5), (12, 9), (4, 9)], [.5, .25, .5, .25, .5, 3.75, 3.75])
    add('tulip', 'upright', *shell(0, tulip), ('L', 0, 0, [(8, 8.5), (8, 14.25)]),
        ('U', 1, 0, circle_arc(8, 9.25, 5, 90, 160)), pivots=[(8, 14), (8, 14)],
        solid=(*plates(0, tulip), ('L', 0, 0, [(8, 9), (8, 14.25)]), ('U', 1, 0, circle_arc(8, 9.25, 5, 90, 160))))
    # A tall tongue and a short one, each an easing between circles.
    fire = round_((8.75, 1.5, .5), (8, 9.5, 5.5), (3.5, 5, .5), (6.25, 5.5, -.75))
    core = drop(8.25, 11.25, 1.75, 6.75, .25)
    add('flame', 'upright', *shell(0, fire), *plates(1, drop(8, 11.25, 1.25, 8, .25)), pivots=[(8, 15), (8, 12.75)],
        solid=(*plates(0, cut(fire, core)), *plates(1)))
    peak = poly([(6, 2), (11.25, 14), (.75, 14)], [.75, .75, .75])
    side = ease(cut(poly([(11.25, 6.25), (15.5, 14), (7, 14)], [.75, .75, .25]), grow(peak)))
    snow = ribbon(fillet_chain([(0, 8), (4.5, 8), (6, 6.5), (7.5, 8), (12, 8)], [0, .75, .75, .75, 0]))
    add('mountain', 'tray', *shell(0, peak), bend([(10, 7.5), (11, 5.25), (14.25, 13.25)], [0, .25, 0], 1), solid=(*plates(0, ease(cut(peak, snow))), *plates(1, side)), pivots=[(6, 14), (12, 14)])

    def wave(y, step=3.125, rise=1.75):
        return fillet_chain([(1.75+i*step, y+(rise if i % 2 else 0)) for i in range(5)], [0, 1.75, 1.75, 1.75, 0])
    add('waves', 'tray', *[('T', i, 0, wave(y)) for i, y in enumerate((2.75, 7.25, 11.75))])
    heel = round_((8, 9.75, 2.25), (11.25, 12.75, 1.75), (8, 12.75+sqrt(5.75**2-3.25**2), -4), (4.75, 12.75, 1.75))

    def toe(x, y, tilt):
        return turn(bar((x, y-1.75), (x, y+1.75), 2.5), tilt, (x, y))
    add('paw', 'square', *shell(0, heel), *[r for i, t in enumerate(((2.5, 8.25, -20), (5.75, 3.5, -8), (10.25, 3.5, 8), (13.5, 8.25, 20)), 1)
                                            for r in plates(i, toe(*t))],
        solid=(*plates(0, heel), *[r for i, t in enumerate(((2.5, 8.25, -20), (5.75, 3.5, -8), (10.25, 3.5, 8), (13.5, 8.25, 20)), 1) for r in plates(i, toe(*t))]))
    head = poly([(1.25, 1.25), (5.5, 4), (10.5, 4), (14.75, 1.25), (14.75, 14.75), (1.25, 14.75)], [.5, 1, 1, .5, 5.5, 5.5])
    eyes = [bar((5.25, 7.5), (5.25, 9.25), PEN), bar((10.75, 7.5), (10.75, 9.25), PEN)]
    nose = poly([(6.9, 10.75), (9.1, 10.75), (8, 12)], .25)
    add('cat', 'square', *shell(0, head), *plates(1, eyes[0]), *plates(2, eyes[1]), *plates(0, nose),
        pivots=[(8, 8), (5.25, 8.5), (10.75, 8.5)], solid=(*plates(0, cut(head, *eyes, nose)), *plates(1), *plates(2)))
    face = common(poly([(3.5, 0), (12.5, 0), (13.5, 14.5), (2.5, 14.5)], [0, 0, 4.75, 4.75]), disc(8, 9.25, 7.75))
    ear = poly([(1.25, 2.5), (3.75, 1.75), (3.75, 9.25), (1, 9.25)], [1, .5, 1.25, 1.25])
    muzzle = poly([(6.5, 9.5), (9.5, 9.5), (8, 11.25)], .5)
    ears = [ear, mirror(ear)]
    looks = [disc(6.25, 6.75, .75), disc(9.75, 6.75, .75)]
    add('dog', 'square', *rails(0, [r for r in trim(rail(grow(face, -.75)[0], True),
                                                     grow(ears[0], .5)+grow(ears[1], .5))]), *plates(0, *ears, muzzle), *plates(1, *looks), pivots=[(8, 8), (8, 7)],
        solid=(*plates(0, ease(cut(face, grow(ears[0]), grow(ears[1]), muzzle, *looks)), *ears), *plates(1)))
    trout = lens(6.5, 8, 5.75, 6.25)
    tail = poly([(10.5, 8), (15, 4.25), (15, 11.75)], [.25, .75, .75])
    body = ease(join(trout, tail), .5)
    add('fish', 'strip', *shell(0, body), *plates(1, disc(5.25, 7.75, .75)),
        solid=(*plates(0, cut(body, disc(4.25, 7.25, .75), arc(4, 8, 3.5, -38, 38))), *plates(1)))
    shaft = bar((3, 13), (13, 3), 2.5, False)
    knobs = [disc(3, 11, 2), disc(5, 13, 2), disc(11, 3, 2), disc(13, 5, 2)]
    ossa = ease(join(shaft, *knobs), .5)
    add('bone', 'square', *shell(0, ossa), solid=plates(0, ossa))
    cap = dome(8, 8.5, 7, .75)
    stalk = poly([(5.75, 9.5), (10.25, 9.5), (11, 15), (5, 15)], [.25, .25, 1.75, 1.75])
    spots = [disc(5.25, 5.5, 1), disc(10.25, 4.75, 1.25)]
    add('mushroom', 'square', *shell(1, cap), ('A', 0, 7, [(5.25, 7.75), (5.25, 15), (10.75, 15), (10.75, 7.75)]),
        *plates(1, disc(6.25, 5.25, .75), disc(9.75, 5.25, .75)), pivots=[(8, 15), (8, 8)],
        solid=(*plates(1, cut(cap, *spots)), *plates(0, stalk)))
    column = poly([(6, 1), (10, 1), (10, 15), (6, 15)], [2, 2, .25, .25])
    arm = ribbon(fillet_chain([(2.25, 5), (2.25, 9.5), (7, 9.5)], [0, 1.75, 0]), 2.5)
    limb = ribbon(fillet_chain([(13.75, 3.5), (13.75, 7), (9, 7)], [0, 1.75, 0]), 2.5)
    plant = ease(join(column, arm, limb), .5)
    add('cactus', 'upright', *shell(0, ease(join(poly([(5.75, 1), (10.25, 1), (10.25, 15), (5.75, 15)], [2.25, 2.25, .25, .25]),
                                                  ), .25)), bend([(1.75, 5.25), (1.75, 9.75), (6, 9.75)], [0, 1.75, 0]),
        bend([(14.25, 3.75), (14.25, 7.5), (10, 7.5)], [0, 1.75, 0]), solid=plates(0, plant))


def food(add):
    mug = box(1.5, 6.25, 11.5, 13, [.5, .5, 3, 3])
    vapour = plates(1, steam(5), steam(8))
    dish = ('L', 0, 0, [(1.75, 14.5), (13.25, 14.5)])
    grip = bend([(10.75, 7.5), (14.25, 7.5), (14.25, 11), (10.75, 11)], [0, 1.75, 1.75, 0])
    add('coffee', 'square', *shell(0, mug), grip, dish, *vapour, pivots=[(6.5, 10), (6.5, 3)],
        solid=(*plates(0, mug), grip, dish, *vapour))
    lid = box(2.25, 3.75, 13.75, 5.75, .5)
    straw = bend([(8, 4.5), (8.5, 1.75), (11.25, 1.75)], .75, 1)
    add('drink', 'upright', *plates(0, lid), *shell(0, poly([(3.25, 4.5), (12.75, 4.5), (11.75, 15), (4.25, 15)], [.25, .25, 1.75, 1.75])),
        straw, pivots=[(8, 10), (8, 5)],
        solid=(*plates(0, lid, cut(poly([(3.5, 6.75), (12.5, 6.75), (11.75, 15), (4.25, 15)], [.25, .25, 1.75, 1.75]), disc(8, 10.75, 1.5))), straw))
    goblet = box(3.5, 1, 12.5, 9.5, [.5, .5, 4.25, 4.25])
    foot = [('L', 0, 0, [(8, 9.5), (8, 14.25)]), ('L', 0, 0, [(5, 14.25), (11, 14.25)])]
    add('wine', 'upright', *shell(0, goblet), *plates(1, bar((4.25, 5), (11.75, 5))), *foot,
        pivots=[(8, 14), (8, 14)], solid=(*plates(0, cut(goblet, box(4.5, 2, 11.5, 4.5, .25))), *plates(1), *foot))
    glass = poly([(1, 1), (15, 1), (8, 9.75)], .75)
    add('cocktail', 'upright', *shell(0, glass), *foot, *plates(1, disc(8, 4.25, .75)), pivots=[(8, 14), (8, 14)],
        solid=(*plates(0, ease(cut(glass, bar((0, 3.75), (16, 3.75), AIR, False)))), *plates(1), *foot))
    hold = bend([(10, 8), (14.25, 8), (14.25, 12.25), (10, 12.25)], [0, 1.75, 1.75, 0])
    cuts = [bar((x, 8.75), (x, 12)) for x in (4.75, 7.75)]
    froth = fringe(1, 11.5, 1, 4.75, 3, 1.5)
    pint = ease(cut(box(1.75, 3, 10.75, 15, [0, 0, 1.75, 1.75]), grow(froth)))
    add('beer', 'square', *shell(1, froth), ('A', 0, 7, [(1.75, 6), (1.75, 15), (10.75, 15), (10.75, 6)]), hold, *plates(0, *cuts),
        pivots=[(6.5, 14), (6.5, 7)],
        solid=(*plates(1, froth), *plates(0, cut(pint, *[bar((x, 9.5), (x, 12.5)) for x in (4.75, 7.75)])), hold))
    bun = poly([(1.25, 1.5), (14.75, 1.5), (14.75, 6.25), (1.25, 6.25)], [4, 4, .5, .5])
    salad = ('T', 0, 0, fillet_chain([(1.75, 8), (4.875, 9.25), (8, 8), (11.125, 9.25), (14.25, 8)], [0, 1.5, 1.5, 1.5, 0]))
    add('burger', 'square', *shell(1, bun), salad, ('A', 0, 7, [(1.25, 11.25), (1.25, 14.75), (14.75, 14.75), (14.75, 11.25)]), pivots=[(8, 11), (8, 6)],
        solid=(*plates(1, bun), salad, *plates(0, box(1.25, 11, 14.75, 14.75, [.5, .5, 2, 2]))))
    # Crust and slice are cut about the slice's own tip.
    span = 30
    wedge = ease(solid(chain(line((8, 15), polar(8, 15, 11, -90-span)), circle_arc(8, 15, 11, -90-span, -90+span),
                              line(polar(8, 15, 11, -90+span), (8, 15)), closed=True)), .75)
    crust = ('U', 0, 0, circle_arc(8, 15, 12.75, -90-span, -90+span))
    top = [disc(6.25, 7, 1), disc(9.75, 7.5, 1), disc(7.75, 10.5, 1)]
    add('pizza', 'square', *shell(0, wedge), crust, *plates(1, disc(6.875, 7.125, .75), disc(9.125, 7.125, .75)),
        solid=(*plates(0, cut(wedge, *top)), crust, *plates(1)))
    lobe = ((5.25, 8.5, 4.25), (10.75, 8.5, 4.25))
    cleft = valley(lobe[0][:2], 4.25, lobe[1][:2], 4.25, .75, -1)
    fruit = round_(lobe[0], (*cleft, -.75), lobe[1], (9.75, 11.75, 3.25), (8, 11.75+sqrt(3.75**2-1.75**2), -.5), (6.25, 11.75, 3.25))
    frond = lens(9.75, 2.25, 2, 2.25, -40)
    add('apple', 'upright', *shell(0, fruit), *plates(1, ease(frond)), pivots=[(8, 15), (8, 3.5)],
        solid=(*plates(0, cut(fruit, arc(5.5, 8.5, 2.25, 180, 255))), *plates(1, ease(frond))))
    ball = fringe(2.75, 13.25, 1, 6, 3, 5)
    cone = ease(cut(poly([(3.25, 4), (12.75, 4), (8, 15.5)], [0, 0, .75]), grow(ball)))
    add('ice-cream', 'upright', *shell(1, ball), ('A', 0, 2, [(3.75, 6.5), (8, 15), (12.25, 6.5)]), pivots=[(8, 10), (8, 7)],
        solid=(*plates(1, ball), *plates(0, cone)))
    icing = fringe(2, 14, 6, 9.25, 4, 1.25)
    tier = ease(cut(box(2, 8, 14, 15, [0, 0, .25, .25]), grow(icing)))
    candle = plates(0, bar((8, 4), (8, 6.5), PEN, False)), plates(1, drop(8, 2.25, .75, .75, .25))
    add('cake', 'square', *shell(0, icing), ('A', 0, 3, [(2, 8), (2, 14.75), (14, 14.75), (14, 8)]), ('L', 0, 0, [(8, 4.5), (8, 6.25)]), *candle[1],
        pivots=[(8, 11), (8, 2)], solid=(*plates(0, icing, tier), ('L', 0, 0, [(8, 4.5), (8, 6.25)]), *candle[1]))
    biscuit = ease(cut(disc(8, 8, 7), join(disc(12.75, 1.75, 3.25), disc(15.75, 5.5, 2.5))), .25)
    chips = [disc(5, 5.75, 1), disc(9, 8.25, 1), disc(5.25, 10.5, 1), disc(10.75, 12, 1)]
    add('cookie', 'disc', *shell(0, biscuit), *plates(1, disc(5.75, 6, .75), disc(8.75, 8.25, 1), disc(6, 10.75, .75)),
        solid=(*plates(0, cut(biscuit, *chips)), *plates(1)))
    fork = ease(cut(poly([(1.5, 1), (6.5, 1), (6.5, 7.5), (1.5, 7.5)], [.25, .25, 2.5, 2.5]), box(2.5, 0, 3.5, 4.75, [0, 0, .5, .5]), box(4.5, 0, 5.5, 4.75, [0, 0, .5, .5])))
    blade = poly([(13.5, 1), (13.5, 9.5), (10, 9.5), (10, 5)], [.5, .25, .5, 3])
    set_ = (*plates(0, fork), ('L', 0, 0, [(4, 7), (4, 14.25)]), *plates(1, blade), ('L', 1, 0, [(12.75, 9), (12.75, 14.25)]))
    add('utensils', 'square', *set_, pivots=[(4, 14), (12.75, 14)], solid=set_)
    rim, deep = box(1, 6.25, 15, 8.25, 1), ease(common(bowl(8, 9.25, 6.25, .25), box(1, 8, 15, 15, 0)), .5)
    add('soup', 'square', *shell(0, bowl(8, 6.75, 7, .75)),
        ('L', 0, 0, [(5.25, 14.25), (10.75, 14.25)]), *plates(1, steam(6.5), steam(9.5)), pivots=[(8, 10), (8, 3)],
        solid=(*plates(0, rim, deep), *plates(1, steam(6.5), steam(9.5))))
    ways = ((225, 30), (290, 100), (0, 20), (70, 150), (145, 60))
    glaze = lambda r, w: [bar(polar(*polar(8, 8, r, a), w/2, t), polar(*polar(8, 8, r, a), w/2, t+180)) for a, t in ways]
    add('donut', 'disc', ('C', 0, 0, [(8, 8), (7, 0)]), *plates(0, ring(8, 8, 2.5)), *plates(1, *glaze(4, 1.25)),
        solid=(*plates(0, cut(disc(8, 8, 7), disc(8, 8, 2.25), *glaze(4.75, 2))), *plates(1)))
    toast = ease(join(box(1, 1.5, 15, 7.5, 3), box(2.5, 4, 13.5, 15, [0, 0, 1.75, 1.75])), .5)
    add('bread', 'square', *shell(0, toast), solid=plates(0, cut(toast, *[bar((x, 5.25), (x-1.25, 7.75)) for x in (6, 8.75, 11.5)])))
    cheese = poly([(1, 7.5), (10.5, 2), (15, 7.5), (15, 14), (1, 14)], [.5, 1.5, .75, 1.5, 1.5])
    slab = [bar((0, 7.5), (16, 7.5), AIR, False), disc(5.5, 11, 1.25), disc(10.75, 10.25, 1), disc(9.75, 14, 1.25)]
    add('cheese', 'square', *shell(0, cheese), *plates(0, bar((1.75, 7.75), (14.25, 7.75))), *plates(1, disc(5.75, 10.75, 1), disc(10.25, 10.75, .75)),
        pivots=[(8, 8), (8, 10.75)], solid=(*plates(0, ease(cut(cheese, *slab))), *plates(1)))
    add('cherry', 'square', *[('C', 0, 0, [c, (3.25, 0)]) for c in ((4.25, 11.75), (11.75, 11.75))],
        ('U', 1, 0, circle_arc(11.25, 8.75, 7, 180, 245)), ('L', 1, 0, [polar(11.25, 8.75, 7, 245), (11.75, 8.75)]),
        *plates(1, ease(lens(11.75, 2.5, 2.75, 3))), pivots=[(8, 11), (8.5, 2.5)])
    root = poly([(4.75, 3.5), (12.5, 11.25), (1, 15)], [2.25, 2.25, .5])
    tops = [ease(join(*[lens(*polar(10.25, 5.75, 2.25, a), 2.25, 2.5, a) for a in (-80, -10)]))]
    add('carrot', 'square', *shell(0, root), *plates(1, *tops), *plates(0, bar((3.5, 8), (6, 10.5))),
        pivots=[(3, 13), (9, 7)], solid=(*plates(0, ease(cut(root, bar((1.5, 6), (6, 10.5)), bar((8.25, 15.25), (4.75, 11.75))), .25)), *plates(1, *tops)))
    pop = box(4, 1, 12, 11, [4, 4, 1, 1])
    add('popsicle', 'upright', *shell(0, pop), ('L', 0, 0, [(8, 10.5), (8, 14.25)]), *plates(1, bar((8, 4.25), (8, 7.75))),
        solid=(*plates(0, cut(pop, bar((6.5, 4.25), (6.5, 8.25)), bar((9.5, 4.25), (9.5, 8.25)))), ('L', 0, 0, [(8, 11), (8, 14.25)]), *plates(1)))
    white = cloud((4.75, 9.5, 3.75), (6.5, 5.25, 4.25), (11.5, 7, 3.5), (9.75, 11.5, 3.5), nick=2)
    add('egg', 'square', *shell(0, white), *plates(1, disc(7.75, 8, 2.25)), pivots=[(8, 8), (7.75, 8)],
        solid=(*plates(0, cut(white, disc(7.75, 8, 3.25))), *plates(1, disc(7.75, 8, 2.25))))
    flask = poly([(6, 1), (10, 1), (10, 5), (12, 7.5), (12, 15), (4, 15), (4, 7.5), (6, 5)], [.25, .25, 1, 1.75, 1.75, 1.75, 1.75, 1])
    add('bottle', 'upright', *shell(0, poly([(5.75, 1), (10.25, 1), (10.25, 5), (12.25, 7.75), (12.25, 15), (3.75, 15), (3.75, 7.75), (5.75, 5)], [.75, .75, 1, 1.75, 1.75, 1.75, 1.75, 1])),
        *plates(0, bar((4.25, 10), (11.75, 10))),
        solid=plates(0, ease(cut(flask, bar((3, 3.75), (13, 3.75), AIR, False), box(6.25, 9, 13, 12.25, .5)))))


def draw(add):
    commerce(add)
    weather(add)
    nature(add)
    food(add)
