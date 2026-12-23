"""Nature, the street, health and play: the last third of the fourth round."""
from icon_cut import (PEN, almond, apart, arc, bar, box, common, cut, disc, ease, grow, join, mirror, pen, plates, poly, rails, shell,
                      shift, turn)
from icon_geom import chain, circle_arc, fillet_chain, line, polar

from .shard_e_world import bend
from .shard_f_things import yielding
from .shard_g_tools import marked
from .shard_h_life import lean
from .shard_j_goods import half_down


def nature(add):
    # A beak is a solid of its own, so the white of the head keeps an even edge.
    trunk = ease(join(disc(10.25, 5.25, 3.75), poly([(.75, 12.75), (7, 4), (14, 5.25), (13, 10.5), (8.5, 13)], [.5, 0, 0, 4, 3])), .5)
    beak = poly([(13, 3.75), (15.75, 5.25), (13, 6.75)], [.25, .5, .25])
    legs = [pen((x, 12), (x, 14.25)) for x in (6.75, 9.75)]
    add('bird', 'square', *shell(0, trunk), *plates(0, beak), *plates(0, disc(10.75, 5, .75)), *legs, pivots=[(8, 14)], solid=(*plates(0, cut(ease(join(trunk, beak), .5), disc(10.75, 5, .75))), *legs))
    body = ease(join(disc(10.25, 4.75, 3.75), box(1.5, 7.5, 14, 14, [.5, 2, 3.25, 5])), .75)
    bill, marks = poly([(13, 3.75), (15.75, 5), (13, 6.25)], [.25, .5, .25]), [disc(10.75, 4.75, .75), arc(7, 8.5, 2.5, 55, 125)]
    add('duck', 'square', *shell(0, body), *plates(0, bill, *marks), pivots=[(8, 13)], solid=plates(0, cut(ease(join(body, bill), .5), *marks)))
    # The outer arms run on from the sides of the head.
    dome_, eyes = box(3.25, 1, 12.75, 10, [4.75, 4.75, .25, .25]), [disc(6.5, 6, .75), disc(9.5, 6, .75)]
    arms = [('U', 0, 0, fillet_chain([(8-s*a, 9.75), (8-s*a, y), (8-s*b, y)], [0, 1.25, 0])) for s in (1, -1) for a, y, b in ((4, 11.75, 6.25), (1.25, 14.25, 3.5))]
    add('octopus', 'square', *shell(0, dome_), *arms, *plates(0, *eyes), solid=(*plates(0, cut(dome_, *eyes)), *arms))
    hull_, look = poly([(1, 5.75), (9.5, 5.75), (13.25, 9.5), (13.25, 14), (1, 14)], [4, 1.5, .25, 3.75, 4]), disc(4.5, 9.25, .75)
    fluke = ease(join(almond(11.25, 2.75, 2, 2.75, 35), almond(13.75, 2.75, 2, 2.75, -35)), .5)
    tail = pen((12.5, 9.75), (12.5, 3.75), part=1)
    add('whale', 'square', *shell(0, hull_), *plates(0, look), tail, *plates(1, fluke), pivots=[(8, 14), (12.5, 9.75)], solid=(*plates(0, cut(hull_, look)), tail, *plates(1, fluke)))
    snout = cut(box(4.5, 8, 11.5, 12, 2), disc(6.5, 10, .75), disc(9.5, 10, .75))
    face = ease(join(disc(8, 8.75, 6.25), *[poly([(8+s*7.25, 1.5), (8+s*2, 3.5), (8+s*6, 8)], [1, 0, 0]) for s in (1, -1)]), .5)
    look = [disc(6, 6.25, .75), disc(10, 6.25, .75)]
    add('pig', 'square', *shell(0, face), *plates(0, snout), *plates(1, *look), pivots=[(8, 14), (8, 6.25)], solid=(*plates(0, cut(face, snout, *look)), *plates(1)))
    rock = disc(5.25, 10.75, 4.25)
    tails = [pen((9.5, 6.5), (14.25, 1.75), part=1), pen((6.5, 4.5), (9.25, 1.75), part=1), pen((11.5, 9.5), (14.25, 6.75), part=1)]
    add('comet', 'diagonal', *shell(0, rock), *tails, pivots=[(8, 8), (8, 8)], solid=(*plates(0, rock), *tails))



def street(add):
    home_ = box(1, 3, 12.5, 12, [3, 1.5, 1, 1.5])
    wheel_, tow = disc(6.5, 12.25, 1.75), pen((11.5, 11.25), (14.25, 11.25))
    add('caravan', 'square', *rails(0, yielding(home_, wheel_)), *plates(0, box(4, 6, 9.5, 8.25, .5)), tow, *plates(1, wheel_), pivots=[(8, 8), (6.5, 12.25)],
        solid=(*plates(0, ease(cut(home_, grow(wheel_), box(3.25, 5.5, 6.75, 8.5, .5), box(9, 5.5, 10.75, 9.5, 0)), .25)), tow, *plates(1, wheel_)))
    saucer = ease(common(disc(8, 17.25, 11.25), disc(8, -.75, 11)), .75)
    beams = [pen((x, 12), (y, 14.25), part=1) for x, y in ((8, 8), (4.25, 3.25), (11.75, 12.75))]
    arch = circle_arc(8, 6.5, 3.75, 180, 360)  # with two short legs: a round end on the saucer leaves a nick
    pod = 'U', 0, 0, chain(line((4.25, 7.25), arch[0]), arch, line(arch[-1], (11.75, 7.25)), closed=False)
    add('ufo', 'square', *shell(0, saucer), pod, *beams, pivots=[(8, 7), (8, 7)], solid=(*plates(0, saucer), pod, *beams))
    rim = disc(8, 8, 7)
    spokes = ease(join(bar((1.5, 8), (14.5, 8), PEN), bar((8, 8), (8, 14.5), PEN), disc(8, 8, 2)), .5)
    add('steering-wheel', 'disc', *shell(0, rim), *plates(0, spokes), solid=plates(0, cut(rim, *apart(ease(cut(disc(8, 8, 5), grow(spokes, .25)), .5)))))
    lamp, bulb = box(3.25, 4.75, 12.75, 12.5, [4.75, 4.75, .25, .25]), bar((8, 7.5), (8, 9.75))
    rays = [pen(polar(8, 9.5, 7, a), polar(8, 9.5, 7.75, a), part=1) for a in (-90, -42, -138)]
    add('siren', 'square', *shell(0, lamp), pen((2.25, 14.25), (13.75, 14.25)), *rays, *plates(0, bulb), pivots=[(8, 14), (8, 9)], solid=(*plates(0, cut(lamp, bulb)), pen((2.25, 14.25), (13.75, 14.25)), *rays))
    nest = poly([(8, 1), (14, 6.5), (13, 14.5), (3, 14.5), (2, 6.5)], [.75, 1, 1, 1, 1])
    marked(add, 'birdhouse', 'upright', nest, disc(8, 7.5, 1.75), bar((6.75, 11.25), (9.25, 11.25)))
    # The pole ends in the middle of its wheel, and the crate stands evenly off pole and lip.
    cart = bend([(1.75, 1.75), (3.75, 1.75), (6.75, 12.75)], [0, 1, 0])
    crate, roller, lip = turn(box(7, 3.25, 13, 9.75, .75), -15, (10, 6)), disc(6.75, 12.75, 1.75), pen((10, 12), (14.25, 10.875))
    add('hand-truck', 'square', cart, *shell(0, crate), *plates(1, roller), lip, pivots=[(6.75, 12.75), (6.75, 12.75)], solid=(cart, *plates(0, crate), *plates(1, roller), lip))


def health(add):
    lobe = poly([(6.25, 3.75), (6.25, 14), (1.25, 15), (.75, 10), (2.5, 3.75)], [1, 1.75, 1.75, 4, 1.5])
    add('lungs', 'square', *shell(1, lobe), *shell(1, mirror(lobe)), pen((8, 1.75), (8, 7)), pivots=[(8, 7), (8, 9)], solid=(*plates(1, lobe, mirror(lobe)), pen((8, 1.75), (8, 7))))
    body, dial = box(1.5, 1.5, 14.5, 14.5, 3), [arc(8, 9.25, 3.25, 195, 345), bar((7.75, 10.75), (9, 8.25))]
    add('weight-scale', 'square', *shell(0, body), *plates(0, dial[0]), *plates(1, dial[1]), pivots=[(8, 8), (7.75, 10.75)], solid=(*plates(0, cut(body, *dial)), *plates(1)))


def play(add):
    add('shuttlecock', 'diagonal', *plates(0, *[shift(lean(p), -1.5, 1.5) for p in apart(ease(cut(poly([(5.5, 10.5), (2.25, 1.5), (13.75, 1.5), (10.5, 10.5)], 0), bar((7, 12), (5.75, 0)), bar((9, 12), (10.25, 0))), .25))]), *plates(0, shift(lean(ease(half_down(8, 11.5, 2.75), .5)), -1.5, 1.5)))
    bow = circle_arc(4.75, 11.25, 8, -103, 13)
    add('bow-and-arrow', 'square', ('U', 0, 0, bow), pen(bow[0], bow[-1]), pen((1.75, 14.25), (14.25, 1.75), part=1), bend([(10.75, 1.75), (14.25, 1.75), (14.25, 5.25)], [0, .25, 0], 1), pivots=[(8, 8), (8, 8)])


def draw(add):
    nature(add)
    street(add)
    health(add)
    play(add)
