"""Commerce, Weather, Nature and Food drawings on the 16-unit grid.

Same rails as the other shards. Every object is one silhouette and one idea:
a plate, at most one mark that explains it, and radii on the quarter ladder.
"""
from math import cos, pi, radians, sin

from icon_geom import (belt, chain, circle_arc, clockwise_shell, fillet_chain, line, polar, valley)

TAU = 2 * pi


def _box(x0, y0, x1, y1):
    return [(x0, y0), (x1, y0), (x1, y1), (x0, y1)]


def _solid(pts, r):
    return clockwise_shell(fillet_chain(pts, r, True))


def _bar(x0, y0, x1, y1, r=.5):
    return _solid(_box(x0, y0, x1, y1), r)


def _dome(cx, base, r, ease=.75):
    """Half a disc on a flat base, both feet eased by one small circle."""
    span = ((r - ease) ** 2 - ease ** 2) ** .5
    return clockwise_shell(belt((cx, base, r), (cx + span, base - ease, ease), (cx - span, base - ease, ease))
                           if ease == 0 else
                           _half(cx, base, r, ease, span))


def _half(cx, base, r, ease, span):
    from icon_geom import bearing
    a = bearing((cx, base), (cx + span, base - ease))
    right, left = (cx + span, base - ease), (cx - span, base - ease)
    top = circle_arc(cx, base, r, -180 - a, a)
    foot = circle_arc(*right, ease, a, 90)
    heel = circle_arc(*left, ease, 90, 180 - a)
    foot[0], heel[-1] = top[-1], top[0]
    return chain(top, foot, line(foot[-1], heel[0]), heel, closed=True)


def _bowl(cx, brim, r, ease=.75):
    """The same half disc turned over."""
    return clockwise_shell([(x, 2 * brim - y) for x, y in _half(cx, brim, r, ease, ((r - ease) ** 2 - ease ** 2) ** .5)])


def _sky(dy=0):
    """The weather cloud: three circles on one base, 14 wide and 8.75 tall."""
    lobes = ((4, 6.75 + dy, 3), (8.25, 5 + dy, 4), (12, 6.75 + dy, 3))
    out = []
    for a, b in zip(lobes, lobes[1:]):
        out += [a, (*valley(a[:2], a[2], b[:2], b[2], .75, -1), -.75)]
    return clockwise_shell(belt(*out, lobes[-1]))


def _teardrop(cx, cy, r, tip, ease=1):
    return clockwise_shell(belt((cx, tip + ease, ease), (cx, cy, r)))


def _wave(y, x0=1.75, step=3.125, rise=1.75):
    """A calm line of water: equal slopes joined by equal circles."""
    pts = [(x0 + i * step, y + (rise if i % 2 else 0)) for i in range(5)]
    return fillet_chain(pts, [0, 1.75, 1.75, 1.75, 0])


def _leaf(x0, y0, x1, y1, round_, tip):
    """A box with two opposite corners full and two pointed."""
    return _solid(_box(x0, y0, x1, y1), [round_, tip, round_, tip])


def _petals(n, reach, r, cleft):
    out = []
    for i in range(n):
        a, b = (polar(8, 8, reach, -90 + 360 / n * k) for k in (i, i + 1))
        out += [(*a, r), (*valley(a, r, b, r, cleft, -1), -cleft)]
    return clockwise_shell(belt(*out))


def _dollar(cx=8, cy=8, r=1.5):
    top = circle_arc(cx, cy - r, r, -25, -270)
    low = circle_arc(cx, cy + r, r, -90, 155)
    low[0] = top[-1]
    return chain(top, low)


def commerce(add):
    bag = [(2.5, 1), (13.5, 1), (14.5, 15), (1.5, 15)]
    add('shopping-bag', 'square',
        ('B', 0, (12, .5), bag),
        ('Q', 1, 0, circle_arc(8, 5, 2.5, 180, 0)),
        pivots=[(8, 8), (8, 5)],
    )
    add('shopping-cart', 'square',
        ('B', 0, 7, [(3.5, 3.75), (15, 3.75), (13.5, 11), (5, 11)]),
        ('L', 0, 0, [(1.75, 1.75), (3.25, 1.75), (4.5, 5)]),
        ('K', 0, 0, [(6.25, 13.75), (1.25, 0)]),
        ('K', 0, 0, [(12.25, 13.75), (1.25, 0)]),
    )
    add('basket', 'tray',
        ('B', 0, (10, .5), [(1, 6), (15, 6), (13.25, 14.5), (2.75, 14.5)]),
        ('L', 1, 0, [(4, 6.75), (6.25, 2.25)]),
        ('L', 1, 0, [(12, 6.75), (9.75, 2.25)]),
        ('G', 0, 0, [(6.25, 9), (6.25, 11.5)]),
        ('G', 0, 0, [(9.75, 9), (9.75, 11.5)]),
        pivots=[(8, 10), (8, 6.75)],
    )
    add('receipt', 'upright',
        ('B', 0, 6, [(2.5, 1), (13.5, 1), (13.5, 15), (10.75, 13.25), (8, 15), (5.25, 13.25), (2.5, 15)]),
        ('G', 1, 0, [(5.75, 5), (10.25, 5)]),
        ('G', 2, 0, [(5.75, 8.25), (8.75, 8.25)]),
        pivots=[(8, 8), (8, 5), (8, 8.25)],
    )
    add('wallet', 'tray',
        ('B', 0, 11, _box(1, 3.75, 15, 14.5)),
        ('L', 0, 0, [(3.5, 1.75), (11.75, 1.75)]),
        ('K', 1, 0, [(11.25, 9.125), (1.25, 0)]),
        pivots=[(8, 9), (11.25, 9.125)],
    )
    add('banknote', 'strip',
        ('B', 0, 11, _box(1, 3, 15, 13)),
        ('K', 1, 0, [(8, 8), (2, 0)]),
        ('K', 0, 0, [(4.25, 8), (.75, 0)]),
        ('K', 0, 0, [(11.75, 8), (.75, 0)]),
    )
    add('coin', 'disc',
        ('C', 0, 0, [(8, 8), (7, 0)]),
        ('Q', 0, 0, _dollar()),
        ('G', 0, 0, [(8, 4), (8, 5)]),
        ('G', 0, 0, [(8, 11), (8, 12)]),
    )
    add('coins', 'square',
        ('C', 0, 0, [(6, 6), (5, 0)]),
        ('U', 1, 0, circle_arc(9.75, 9.75, 4.5, -45, 135)),
        ('G', 0, 0, [(6, 4.75), (6, 7.25)]),
        pivots=[(6, 6), (9.75, 9.75)],
    )
    add('percent', 'square',
        ('C', 0, 0, [(4, 4), (3, 0)]),
        ('L', 0, 0, [(13, 3), (3, 13)]),
        ('C', 1, 0, [(12, 12), (3, 0)]),
    )
    add('gift', 'square',
        ('B', 1, 8, _box(1, 4.5, 15, 8.75)),
        ('A', 0, 10, [(2.5, 8), (2.5, 15), (13.5, 15), (13.5, 8)]),
        ('S', 0, 0, [(8, 5.25), (8, 14.25)]),
        ('E', 1, 0, [(5.75, 3.25), (2.25, 2.25), (0, TAU)]),
        ('E', 1, 0, [(10.25, 3.25), (2.25, 2.25), (0, TAU)]),
        pivots=[(8, 12), (8, 8.75)],
        solid=(('B', 1, 6, _box(1, 4.75, 7.5, 8.5)), ('B', 1, 6, _box(8.5, 4.75, 15, 8.5)),
               ('P', 0, 0, _solid(_box(2, 9.5, 7.5, 15), [.25, .25, .25, 2.5])),
               ('P', 0, 0, _solid(_box(8.5, 9.5, 14, 15), [.25, .25, 2.5, .25])),
               ('K', 1, 0, [(5.75, 2.5), (1.5, 0)]), ('K', 1, 0, [(10.25, 2.5), (1.5, 0)])),
    )
    awning = _solid([(3, 1), (13, 1), (15, 6.75), (1, 6.75)], [1, 1, 1.25, 1.25])
    add('store', 'square',
        ('P', 1, 0, awning),
        ('A', 0, 8, [(2.25, 6), (2.25, 15), (13.75, 15), (13.75, 6)]),
        ('A', 0, 5, [(5.5, 14.25), (5.5, 9.5), (10.5, 9.5), (10.5, 14.25)]),
        pivots=[(8, 11), (8, 1)],
        solid=(('P', 1, 0, awning),
               ('P', 0, 0, _solid([(2.25, 7.75), (13.75, 7.75), (13.75, 15), (10, 15), (10, 10.25), (6, 10.25), (6, 15), (2.25, 15)],
                                  [.25, .25, 1.5, .25, 1, 1, .25, 1.5]))),
    )
    add('barcode', 'tray',
        ('L', 0, 0, [(1.75, 3), (1.75, 13)]),
        ('P', 0, 0, _bar(4, 2.25, 7, 13.75, .75)),
        ('L', 0, 0, [(9.25, 3), (9.25, 13)]),
        ('L', 0, 0, [(11.75, 3), (11.75, 13)]),
        ('L', 0, 0, [(14.25, 3), (14.25, 13)]),
    )
    finder = [_box(1, 1, 7, 7), _box(9, 1, 15, 7), _box(1, 9, 7, 15)]
    bits = [('K', 1, 0, [p, (1, 0)]) for p in ((10, 10), (14, 10), (12, 12), (10, 14), (14, 14))]
    add('qr-code', 'square',
        *[('B', 0, 7, b) for b in finder], *bits,
        pivots=[(8, 8), (12, 12)],
        solid=tuple([('B', 0, 7, b) for b in finder] + [('K', 0, 0, [p, (1, 0)]) for p in ((4, 4), (12, 4), (4, 12))] + bits),
    )
    add('crown', 'tray',
        ('V', 0, 0, _solid([(1, 3.75), (4.75, 7), (8, 1.5), (11.25, 7), (15, 3.75), (13.75, 14), (2.25, 14)], [.75, .5, 1, .5, .75, 2, 2])),
    )


def weather(add):
    sky = ('V', 0, 0, _sky(-.25))
    add('cloud-rain', 'square', sky,
        *[('L', i, 0, [(x + .5, 11.75), (x - .5, 14.25)]) for i, x in ((1, 4.5), (2, 8), (3, 11.5))])
    add('cloud-snow', 'square', sky,
        *[('K', i, 0, [(x, y), (1, 0)]) for i, x, y in ((1, 4.5, 11.75), (2, 8, 14), (3, 11.5, 11.75))])
    add('cloud-lightning', 'square', sky,
        ('P', 1, 0, _solid([(9, 9.75), (5.5, 12.75), (7.75, 12.75), (7, 15), (10.5, 12), (8.25, 12)], .25)),
        pivots=[(8, 5), (8, 12.75)])
    add('cloud-fog', 'square', sky,
        ('L', 1, 0, [(2.75, 11.5), (13.25, 11.5)]), ('L', 2, 0, [(5, 14.25), (11, 14.25)]))
    lobe = ((3.75, 11.5, 2.75), (7.5, 10.25, 3.25), (11, 11.5, 2.75))
    low = []
    for a, b in zip(lobe, lobe[1:]):
        low += [a, (*valley(a[:2], a[2], b[:2], b[2], .75, -1), -.75)]
    # The whole sun stands clear of the cloud. A cut disc would leave a sliver.
    add('cloud-sun', 'square',
        ('V', 0, 0, clockwise_shell(belt(*low, lobe[-1]))),
        ('K', 1, 0, [(11.25, 5.25), (2, 0)]),
        *[('K', 1, 0, [polar(11.25, 5.25, 3.5, a), (.75, 0)]) for a in (-150, -90, -30, 30)],
        pivots=[(8, 11), (11.25, 5.25)],
    )

    def gust(x0, y, x1, r, up):
        s = -1 if up else 1
        arc = circle_arc(x1, y + s * r, r, -s * 90, s * 135)
        head = line((x0, y), (x1, y))
        arc[0] = head[-1]
        return chain(head, arc)
    add('wind', 'tray',
        ('T', 0, 0, gust(1.75, 6.25, 7.5, 2, True)),
        ('T', 1, 0, gust(1.75, 8.75, 11.75, 2.5, True)),
        ('T', 2, 0, gust(3.75, 11.25, 9.25, 1.75, False)),
    )
    add('droplet', 'upright', ('V', 0, 0, _teardrop(8, 9.5, 5.5, 1)))
    dome = _half(8, 8.5, 7, .75, (6.25 ** 2 - .75 ** 2) ** .5)
    hook = fillet_chain([(8, 8), (8, 14.25), (11.5, 14.25), (11.5, 12.25)], [0, 1.75, 1.75, 0])
    add('umbrella', 'square',
        ('V', 0, 0, clockwise_shell([(x, y + .25) for x, y in dome])),
        ('T', 1, 0, hook),
        pivots=[(8, 8), (8, 8)],
        solid=(('V', 0, 0, clockwise_shell([(x, y) for x, y in dome])), ('T', 1, 0, fillet_chain([(8, 9.25), (8, 14.25), (11.5, 14.25), (11.5, 12.25)], [0, 1.75, 1.75, 0]))),
    )
    dy = (4.5 ** 2 - 3 ** 2) ** .5
    add('thermometer', 'upright',
        ('V', 0, 0, clockwise_shell(belt((8, 3.25, 2.25), (11, 11.25 - dy, -.75), (8, 11.25, 3.75), (5, 11.25 - dy, -.75)))),
        ('K', 1, 0, [(8, 11.25), (1.25, 0)]),
        pivots=[(8, 8), (8, 11.25)],
        solid=(('V', 0, 0, clockwise_shell(belt((8, 3.25, 2.25), (11, 11.25 - dy, -.75), (8, 11.25, 3.75), (5, 11.25 - dy, -.75)))),
               ('G', 0, 0, [(8, 5), (8, 9)]), ('K', 1, 0, [(8, 11.25), (1.25, 0)])),
    )
    arms = []
    for i in range(3):
        a = 30 + 60 * i
        arms.append(('L', 0, 0, [polar(8, 8, 6.25, a), polar(8, 8, 6.25, a + 180)]))
    for i in range(6):
        a = 30 + 60 * i
        root = polar(8, 8, 3.75, a)
        arms.append(('L', 0, 0, [polar(*root, 2, a - 50), root, polar(*root, 2, a + 50)]))
    add('snowflake', 'disc', *arms)
    rays = [('L', 1, 0, [polar(8, 11, 5.75, a), polar(8, 11, 6.5, a)]) for a in (-150, -90, -30)]
    add('sunrise', 'tray',
        ('U', 0, 0, circle_arc(8, 11, 3.25, 180, 360)), *rays,
        ('L', 0, 0, [(1.75, 13.75), (14.25, 13.75)]),
        pivots=[(8, 11), (8, 11)],
        solid=(('P', 0, 0, _half(8, 11.75, 4, .5, (3.5 ** 2 - .5 ** 2) ** .5)), *rays, ('L', 0, 0, [(1.75, 13.75), (14.25, 13.75)])),
    )
    add('rainbow', 'strip',
        *[('U', i, 0, chain(line((8 - r, 12.25), (8 - r, 10)), circle_arc(8, 10, r, 180, 360), line((8 + r, 10), (8 + r, 12.25))))
          for i, r in enumerate((6.25, 3.75, 1.25))])


def nature(add):
    add('leaf', 'square',
        ('V', 0, 0, _leaf(3.25, 1, 15, 12.75, 8, 1)),
        ('L', 1, 0, [(1.75, 14.25), (9.5, 6.5)]),
        pivots=[(3, 13), (3, 13)],
        solid=(('V', 0, 0, _leaf(3.25, 1, 15, 12.75, 8, 1)), ('L', 1, 0, [(1.75, 14.25), (3.75, 12.25)]),
               ('G', 0, 0, [(6.5, 9.5), (10, 6)])),
    )
    add('sprout', 'square',
        ('V', 0, 0, _leaf(8, 1, 15, 7.5, 4, .75)),
        ('V', 1, 0, _solid(_box(1, 3.75, 8, 9.75), [.75, 3.5, .75, 3.5])),
        ('L', 0, 0, [(8, 7), (8, 14.25)]),
        pivots=[(8, 14), (8, 14)],
        solid=(('V', 0, 0, _leaf(8.5, 1, 15, 7.25, 4, .75)), ('V', 1, 0, _solid(_box(1, 3.75, 7.5, 9.5), [.75, 3.5, .75, 3.5])),
               ('L', 0, 0, [(8, 10.75), (8, 14.25)])),
    )
    add('tree', 'upright',
        ('C', 0, 0, [(8, 6.25), (5.25, 0)]),
        ('L', 0, 0, [(8, 6.5), (8, 14.25)]),
        ('L', 0, 0, [(8, 9), (10, 7)]),
        pivots=[(8, 14)],
        solid=(('C', 0, 0, [(8, 6.25), (5.25, 0)]), ('L', 0, 0, [(8, 11), (8, 14.25)])),
    )
    fir = _solid([(8, 1), (12.75, 6.75), (11, 6.75), (14.25, 12), (1.75, 12), (5, 6.75), (3.25, 6.75)], [1, .5, .25, 1, 1, .25, .5])
    add('pine', 'upright',
        ('V', 0, 0, fir),
        ('L', 0, 0, [(8, 11.5), (8, 14.25)]),
        pivots=[(8, 14)],
        solid=(('P', 0, 0, fir), ('L', 0, 0, [(8, 11.5), (8, 14.25)])),
    )
    add('flower', 'disc',
        ('V', 0, 0, _petals(5, 4, 3, .75)),
        ('K', 1, 0, [(8, 8), (1.5, 0)]),
    )
    flame = [(8.75, 1.75, .75), (8, 9.5, 5.5), (3.75, 5.25, .75), (6.25, 5.5, -.75)]
    core = _teardrop(8, 11, 1.75, 7, .5)
    add('flame', 'upright',
        ('V', 0, 0, clockwise_shell(belt(*flame))),
        ('P', 1, 0, core),
        pivots=[(8, 15), (8, 12.75)],
    )
    add('mountain', 'tray',
        ('B', 0, 5, [(6, 2.5), (9, 7.5), (10.5, 5.5), (15, 13.5), (1, 13.5)]),
        ('K', 1, 0, [(13, 3.5), (1.25, 0)]),
        pivots=[(8, 8), (13, 3.5)],
    )
    add('waves', 'tray', *[('T', i, 0, _wave(y)) for i, y in enumerate((2.75, 7.25, 11.75))])
    add('paw', 'square',
        ('P', 0, 0, clockwise_shell(belt((8, 9.75, 2.5), (11, 12.75, 2), (5, 12.75, 2)))),
        *[('K', i, 0, [p, (1.75, 0)]) for i, p in ((1, (2.75, 7.75)), (2, (5.75, 3.5)), (3, (10.25, 3.5)), (4, (13.25, 7.75)))],
    )
    cat = _solid([(2, 1.5), (6, 4), (10, 4), (14, 1.5), (14, 14.5), (2, 14.5)], [.75, 1, 1, .75, 5.5, 5.5])
    add('cat', 'square',
        ('V', 0, 0, cat),
        ('K', 1, 0, [(5.5, 8.75), (1, 0)]), ('K', 2, 0, [(10.5, 8.75), (1, 0)]),
        ('G', 0, 0, [(7.5, 11.5), (8.5, 11.5)]),
        pivots=[(8, 8), (5.5, 8.75), (10.5, 8.75)],
    )
    fish = _solid([(1, 8), (6, 2.5), (11.5, 7), (15, 3.75), (15, 12.25), (11.5, 9), (6, 13.5)], [1, 4, .5, .75, .75, .5, 4])
    add('fish', 'strip', ('V', 0, 0, fish), ('K', 1, 0, [(5.5, 7.5), (.75, 0)]))


def food(add):
    steam = [('L', 1, 0, [(x, 1.75), (x, 3)]) for x in (4.75, 8.25)]
    add('coffee', 'square',
        ('B', 0, (12, .5), _box(1.5, 5, 11.5, 14.75)),
        ('A', 0, 9, [(11, 6.75), (15, 6.75), (15, 11.75), (11, 11.75)]), *steam,
        pivots=[(6.5, 10), (6.5, 3)],
    )
    add('drink', 'upright',
        ('B', 0, (9, .5), [(3.25, 4.5), (12.75, 4.5), (11.5, 15), (4.5, 15)]),
        ('L', 0, 0, [(2.75, 5.25), (13.25, 5.25)]),
        ('L', 1, 0, [(8, 5), (8.75, 1.75), (11.25, 1.75)]),
        pivots=[(8, 10), (8, 5)],
        solid=(('B', 0, (9, .5), [(3.5, 7), (12.5, 7), (11.5, 15), (4.5, 15)]), ('L', 0, 0, [(2.75, 5.25), (13.25, 5.25)]),
               ('L', 1, 0, [(8, 5), (8.75, 1.75), (11.25, 1.75)])),
    )
    add('wine', 'upright',
        ('V', 0, 0, _solid(_box(3.5, 1, 12.5, 9.75), [.75, .75, 4.25, 4.25])),
        ('G', 1, 0, [(4.25, 5.25), (11.75, 5.25)]),
        ('L', 0, 0, [(8, 9.5), (8, 14.25)]), ('L', 0, 0, [(5, 14.25), (11, 14.25)]),
        pivots=[(8, 14), (8, 14)],
    )
    top = _solid(_box(1.25, 1.25, 14.75, 6.75), [4.25, 4.25, 1, 1])
    add('burger', 'square',
        ('V', 1, 0, top),
        ('L', 0, 0, [(1.75, 8.75), (14.25, 8.75)]),
        ('A', 0, 9, [(1.25, 11.25), (1.25, 14.75), (14.75, 14.75), (14.75, 11.25)]),
        pivots=[(8, 11), (8, 6)],
        solid=(('V', 1, 0, top), ('L', 0, 0, [(1.75, 8.75), (14.25, 8.75)]),
               ('P', 0, 0, _solid(_box(1.25, 10.75, 14.75, 14.75), [.75, .75, 2.25, 2.25]))),
    )
    slice_ = _solid([(1.25, 4.25), (14.75, 4.25), (8, 15)], [1, 1, 1])
    add('pizza', 'square',
        ('V', 0, 0, slice_),
        ('L', 0, 0, [(2.25, 1.75), (13.75, 1.75)]),
        ('K', 1, 0, [(6.25, 7), (.75, 0)]), ('K', 1, 0, [(9.5, 7.25), (.75, 0)]), ('K', 1, 0, [(7.875, 10), (.75, 0)]),
    )
    lobe = ((5.25, 8.5, 4.25), (10.75, 8.5, 4.25))
    cleft = valley(lobe[0][:2], 4.25, lobe[1][:2], 4.25, .75, -1)
    apple = clockwise_shell(belt(lobe[0], (*cleft, -.75), lobe[1], (10, 11, 4), (6, 11, 4)))
    add('apple', 'upright', ('V', 0, 0, apple), ('L', 1, 0, [(8, 3.25), (9.25, 1.25)]), pivots=[(8, 15), (8, 3.5)])
    scoop = _half(8, 7, 5, .75, (4.25 ** 2 - .75 ** 2) ** .5)
    add('ice-cream', 'upright',
        ('V', 1, 0, scoop),
        ('B', 0, 4, [(3.75, 6.25), (12.25, 6.25), (8, 15.25)]),
        pivots=[(8, 10), (8, 7)],
        solid=(('V', 1, 0, _half(8, 6.5, 5, .75, (4.25 ** 2 - .75 ** 2) ** .5)), ('B', 0, 4, [(3.75, 7.5), (12.25, 7.5), (8, 15.25)])),
    )
    icing = fillet_chain([(2, 9.25), (5, 11), (8, 9.25), (11, 11), (14, 9.25)], [0, 1.5, 1.5, 1.5, 0])
    add('cake', 'square',
        ('B', 0, 9, _box(1.25, 6.5, 14.75, 14.75)),
        ('Q', 0, 0, icing),
        ('L', 0, 0, [(8, 4.25), (8, 7)]),
        ('K', 1, 0, [(8, 1.75), (.75, 0)]),
        pivots=[(8, 11), (8, 2)],
    )
    add('cookie', 'disc',
        ('C', 0, 0, [(8, 8), (7, 0)]),
        *[('K', 1, 0, [p, (r, 0)]) for p, r in (((5.75, 5.75), 1), ((10.5, 6.75), 1.25), ((6, 10.5), 1.25), ((10.25, 11), .75))],
    )
    knife = fillet_chain([(12.75, 14.25), (12.75, 1.75), (9.75, 4), (9.75, 9.75), (12.75, 9.75)], [0, .5, 1.5, 1, 0])
    add('utensils', 'square',
        ('T', 0, 0, fillet_chain([(1.75, 1.75), (1.75, 7), (6.25, 7), (6.25, 1.75)], [0, 2.25, 2.25, 0])),
        ('L', 0, 0, [(4, 1.75), (4, 14.25)]),
        ('T', 1, 0, knife),
        pivots=[(4, 14), (12.75, 14)],
        solid=(('T', 0, 0, fillet_chain([(1.75, 1.75), (1.75, 7), (6.25, 7), (6.25, 1.75)], [0, 2.25, 2.25, 0])),
               ('L', 0, 0, [(4, 1.75), (4, 14.25)]), ('L', 1, 0, [(12.75, 9), (12.75, 14.25)]),
               ('P', 1, 0, _solid([(13.5, 1), (9, 4), (9, 10.5), (13.5, 10.5)], [.5, 1.5, 1, .5]))),
    )
    add('soup', 'square',
        ('V', 0, 0, _bowl(8, 6.5, 7)),
        ('L', 0, 0, [(5.75, 13.75), (10.25, 13.75)]),
        *[('L', 1, 0, [(x, 1.75), (x, 3.75)]) for x in (5.5, 8, 10.5)],
        pivots=[(8, 10), (8, 3)],
    )


def draw(add):
    commerce(add)
    weather(add)
    nature(add)
    food(add)
