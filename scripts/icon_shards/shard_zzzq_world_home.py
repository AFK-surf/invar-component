"""Vehicles, travel, shades, spring, haze, tents and thermometer-high."""
from math import radians, sqrt

from icon_bodies import TYRE
from icon_cut import apart, bar, box, common, cut, disc, ease, join, pen, plates, poly, rails, round_, shell, shift
from icon_geom import circle_arc, fillet_chain, line, polar
from icon_parts import bend, behind, curve, moored, ring_, spokes, steady, wall, wisp
from icon_shards.shard_z_traffic import SPOTS, TYRES, WHEELS, side_view


def g(*pts, part=0):
    return 'S', part, 0, list(pts)


def vial(add):
    # Upright flat-bottomed specimen vial with wide stopper cap and fill line (hollow upper chamber kept in solid).
    body = poly([(4.25, 4.75), (11.75, 4.75), (11.75, 14.25), (4.25, 14.25)], [.5, .5, 1.75, 1.75])
    cap = box(3.25, 1.5, 12.75, 4, [.75, .75, .5, .5])
    fill = pen((5.25, 9.75), (10.75, 9.75), part=1)
    add('vial', 'narrow', *shell(0, body), *plates(0, cap), fill,
        pivots=[(8, 8), (8, 9.75)],
        solid=plates(0, cap, cut(body, box(5.5, 6.0, 10.5, 9.25, .25))))


def suv(add):
    # Boxy SUV side profile reusing the traffic family's wheel base and side_view.
    body = poly([(1, 12.5), (1, 5.75), (2.5, 2.5), (9.75, 2.5), (12, 6.25), (15, 6.75), (15, 12.5)],
                [1, 1, 1.5, 1.75, .5, 1.5, 1])
    side_view(add, 'suv', body)


def train_car(add):
    # Side-profile streamlined passenger rail car with two windows running on a fixed rail line.
    car = poly([(1, 3), (11.5, 3), (15, 7.25), (15, 11.75), (1, 11.75)], [1.5, 2.25, 1.5, 1, 1])
    w1 = box(3.5, 5.75, 6, 8.25, .5)
    w2 = box(8, 5.75, 10.5, 8.25, .5)
    rail_ = pen((1.75, 14.25), (14.25, 14.25), part=0)
    add('train-car', 'tray', rail_, *shell(1, car), *plates(1, w1, w2),
        pivots=[(8, 14.25), (8, 8)],
        solid=(rail_, *plates(1, cut(car, w1, w2))))


def luggage_cart(add):
    # Bellhop/airport flatbed trolley carrying an upright suitcase, rolling on spoked wheels.
    case = box(1.25, 1.75, 9.5, 7.75, 1.25)
    handle = bend([(11.5, 9.75), (11.5, 2.5), (14.25, 2.5)], [0, 1.25, 0], 0)
    deck = pen((1.75, 9.75), (12.25, 9.75), part=0)
    spots = (4, 12.75), (10, 12.75)
    casters = [disc(*p, 2.25) for p in spots]
    axles = [(*p, 2.25) for p in spots]
    add('luggage-cart', 'square', *shell(0, case), handle, deck, *[ring_(*a) for a in axles], *spokes(*axles),
        hidden=(1, 2), pivots=[(8, 8), *spots],
        solid=(*plates(0, case, *casters), handle, deck, *spokes(*axles, full=True)))


def roman_shade(add):
    # Top header bar with soft folded horizontal fabric tiers and pull bead.
    header = box(1, 1.5, 15, 3.75, .75)
    tiers = [
        curve(0, line((2, 6.25), (14, 6.25))),
        curve(0, line((2, 9.25), (14, 9.25))),
        bend([(2, 3.5), (2, 12), (14, 12), (14, 3.5)], [0, 1.25, 1.25, 0], 0),
    ]
    pull = ('L', 1, 0, [(8, 12), (8, 14.25)])
    add('roman-shade', 'square', *plates(0, header), *tiers, pull,
        pivots=[(8, 2.5), (8, 12)],
        solid=(*plates(0, header, box(2, 4.75, 14, 12.5, [.25, .25, 1.25, 1.25])),
               ('G', 0, 0, [(1, 7.25), (15, 7.25)]), ('G', 0, 0, [(1, 10), (15, 10)]), pull))


def spring_coil(add):
    # Mechanical coil spring / shock absorber: top cap moves WITH coil (part 1) above fixed bottom cap (part 0).
    top = pen((3.75, 1.75), (12.25, 1.75), part=1)
    bot = pen((3.75, 14.25), (12.25, 14.25), part=0)
    coil = bend([(5, 1.75), (11.5, 4.25), (4.5, 6.75), (11.5, 9.25), (4.5, 11.75), (11, 14.25)],
                [0, .75, .75, .75, .75, 0], 1)
    add('spring-coil', 'upright', bot, top, coil, pivots=[(8, 14.25), (8, 14.25)])


def sun_haze(add):
    # Rising half-sun over two horizontal haze bars drifting independently on air.
    arc_ = curve(0, circle_arc(8, 8.75, 3.5, 180, 360))
    rays_ = [pen(polar(8, 8.75, 6.25, a), polar(8, 8.75, 7, a), part=0) for a in (-135, -90, -45)]
    h1 = pen((2, 11.25), (14, 11.25), part=1)
    h2 = pen((4, 14), (12, 14), part=2)
    add('sun-haze', 'square', arc_, *rays_, h1, h2,
        pivots=[(8, 8.75), (8, 11.25), (8, 14)],
        solid=(*plates(0, ease(cut(disc(8, 8.75, 4), box(0, 8.75, 16, 16, 0)), .5)), *rays_, h1, h2))


def _tent_scaled(cx=8, cy=14, k=1.0, dx=0, dy=0):
    sc = lambda x, y: ((x - cx) * k + cx + dx, (y - cy) * k + cy + dy)
    fly = poly([sc(8, 2), sc(15.25, 14), sc(.75, 14)], [.75, .75, .75])
    flap = poly([sc(8, 7.5), sc(11.75, 13.75), sc(4.25, 13.75)], [.75, .25, .25])
    flap_cut = ease(common(poly([sc(8, 7.5), sc(11.75, 13.75), sc(4.25, 13.75)], [.75, 0, 0]),
                           box(0, 0, 16, sc(0, 12.5)[1], 0)), .5)
    return fly, flap, flap_cut


def tent_camp(add):
    # Two overlapping tents reusing the `tent` geometry.
    fly1, flap1, fcut1 = _tent_scaled(8, 14, 0.82, -1.75, 0)
    fly2, _, _ = _tent_scaled(8, 14, 0.70, 2.5, -1.5)
    add('tent-camp', 'tray', *shell(0, fly1), *steady(0, flap1), *rails(1, moored(fly2, fly1)),
        pivots=[(6.25, 9.0), (10.5, 8.5)],
        solid=(*plates(0, cut(fly1, fcut1)), *plates(1, *behind(fly2, fly1))))


def _thermometer_glass():
    neck = 10.75 - sqrt(19)
    return round_((8, 3.25, 2.25), (11.75, neck, -1.5), (8, 10.75, 4.25), (4.25, neck, -1.5))


def thermometer_high(add):
    # Thermometer with tall mercury column reaching the top of the stem.
    glass = _thermometer_glass()
    bulb = disc(8, 10.75, 1.75)
    stem = pen((8, 4.5), (8, 10.5), part=1)
    bulb_d = disc(8, 10.75, 1.25)
    add('thermometer-high', 'square', wall(0, glass), stem, *plates(1, bulb_d),
        pivots=[(8, 8), (8, 10.75)],
        solid=(*plates(0, cut(glass, ease(join(bulb, bar((8, 3.0), (8, 10.75)))))), *plates(1)))


def draw(add):
    for part in (vial, suv, train_car, luggage_cart, roman_shade, spring_coil, sun_haze, tent_camp, thermometer_high):
        part(add)
