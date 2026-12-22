"""Nature, the street, health and play: the last third of the fourth round."""
from icon_cut import (AIR, PEN, almond, apart, arc, bar, box, common, cut, disc, ease, grow, join, mirror, pen, plates, poly, rails, shell,
                      shift, turn)
from icon_geom import circle_arc, fillet_chain, polar

from .shard_e_world import bend
from .shard_f_things import yielding
from .shard_g_tools import marked
from .shard_h_life import lean
from .shard_j_goods import half_down


def nature(add):
    trunk = ease(join(disc(10.25, 5.25, 3.75), poly([(.75, 12.75), (7, 4), (14, 5.25), (13, 10.5), (8.5, 13)], [.5, 0, 0, 4, 3]), poly([(12.5, 3.25), (15.75, 5.25), (12.5, 7)], [0, .5, 0])), .5)
    legs = [pen((x, 12), (x, 14.25)) for x in (6.75, 9.75)]
    add('bird', 'square', *shell(0, trunk), *plates(1, disc(10.75, 5, .75)), *legs, pivots=[(8, 14), (10, 5)], solid=(*plates(0, cut(trunk, disc(10.75, 5, .75))), *plates(1), *legs))
    body = ease(join(disc(10.25, 4.75, 3.75), box(1.5, 7.5, 14, 14, [.5, 2, 3.25, 5]), poly([(12.5, 4), (15.5, 5.25), (12.5, 6.5)], 0)), .75)
    marked(add, 'duck', 'square', body, disc(10.75, 4.75, .75), arc(6.5, 9.25, 2, 50, 150))
    dome_, eyes = box(3.25, 1, 12.75, 10, [4.75, 4.75, 1.5, 1.5]), [disc(6.25, 6, .75), disc(9.75, 6, .75)]
    arms = [('U', 0, 0, fillet_chain([(8-s*a, 9), (8-s*a, y), (8-s*b, y)], [0, 1.25, 0])) for s in (1, -1) for a, y, b in ((3.75, 12, 6.25), (1.25, 14.25, 3.5))]
    add('octopus', 'square', *shell(0, dome_), *arms, *plates(1, *eyes), pivots=[(8, 8), (8, 6.25)], solid=(*plates(0, cut(dome_, *eyes)), *plates(1), *arms))
    hull_, look = poly([(1, 5.75), (9.5, 5.75), (13.25, 9.5), (13.25, 14), (1, 14)], [4, 1.5, .75, 3.75, 4]), disc(4.5, 9.25, .75)
    fluke = ease(join(almond(11.25, 2.75, 2, 2.75, 35), almond(13.75, 2.75, 2, 2.75, -35)), .5)
    tail = pen((12.5, 10.5), (12.5, 4), part=1)
    add('whale', 'square', *shell(0, hull_), *plates(0, look), tail, *plates(1, fluke), pivots=[(8, 14)], solid=(*plates(0, cut(hull_, look)), tail, *plates(1, fluke)))
    snout = cut(box(4.75, 8, 11.25, 12, 2), disc(6.75, 10, .75), disc(9.25, 10, .75))
    face = ease(join(disc(8, 8.75, 6.25), *[poly([(8+s*7.25, 1.5), (8+s*2, 3.5), (8+s*6, 8)], [1, 0, 0]) for s in (1, -1)]), .5)
    marked(add, 'pig', 'square', face, snout, disc(6, 6.25, .75), disc(10, 6.25, .75))
    rock = disc(5.25, 10.75, 4.25)
    tails = [pen((9.5, 6.5), (14.25, 1.75), part=1), pen((6.5, 4.5), (9.25, 1.75), part=1), pen((11.5, 9.5), (14.25, 6.75), part=1)]
    add('comet', 'diagonal', *shell(0, rock), *tails, pivots=[(8, 8), (8, 8)], solid=(*plates(0, rock), *tails))



def street(add):
    home_ = box(1, 3, 12.5, 12, [3, 1.5, 1, 1.5])
    wheel_, tow = disc(6.5, 12.25, 1.75), pen((11.5, 11.25), (14.25, 11.25))
    add('caravan', 'square', *rails(0, yielding(home_, wheel_)), *plates(0, box(4, 6, 9.5, 8.25, .5)), tow, *plates(1, wheel_), pivots=[(8, 8), (6.5, 12.25)],
        solid=(*plates(0, ease(cut(home_, grow(wheel_), box(3.25, 5.5, 6.75, 8.5, .5), box(8.75, 5.5, 10.5, 12.5, 0)), .25)), tow, *plates(1, wheel_)))
    saucer = ease(common(disc(8, 17.25, 11.25), disc(8, -.75, 11)), .75)
    beams = [pen((x, 12), (y, 14.25), part=1) for x, y in ((8, 8), (4.25, 3.25), (11.75, 12.75))]
    pod = 'U', 0, 0, circle_arc(8, 6.5, 3.75, 180, 360)
    add('ufo', 'square', *shell(0, saucer), pod, *beams, pivots=[(8, 7), (8, 11)], solid=(*plates(0, saucer), pod, *beams))
    rim = disc(8, 8, 7)
    spokes = ease(join(bar((1.5, 8), (14.5, 8), PEN), bar((8, 8), (8, 14.5), PEN), disc(8, 8, 2)), .5)
    add('steering-wheel', 'disc', *shell(0, rim), *plates(0, spokes), solid=plates(0, cut(rim, *apart(ease(cut(disc(8, 8, 5), grow(spokes, .25)), .5)))))
    lamp = box(4, 5.25, 12, 12, [4, 4, .25, .25])
    rays = [pen(polar(8, 9, 6.25, a), polar(8, 9, 7.25, a), part=1) for a in (-90, -45, -135)]
    add('siren', 'square', *shell(0, lamp), pen((2.25, 14.25), (13.75, 14.25)), *rays, *plates(0, bar((8, 7.5), (8, 9.75))), pivots=[(8, 14), (8, 9)], solid=(*plates(0, cut(lamp, bar((8, 7.5), (8, 9.75)))), pen((2.25, 14.25), (13.75, 14.25)), *rays))
    hub, tower = (8, 5.75), poly([(6, 7.5), (10, 7.5), (12, 15), (4, 15)], [.5, .5, .75, .75])
    sails = [pen(*q, part=1) for q in (((4, 9.75), (12, 1.75)), ((12, 9.75), (4, 1.75)))]
    hold = join(turn(bar((1.5, 5.75), (14.5, 5.75), PEN), 45, hub), turn(bar((1.5, 5.75), (14.5, 5.75), PEN), 135, hub))
    add('windmill', 'square', *plates(0, *apart(ease(cut(tower, grow(hold)), .25))), *sails, pivots=[(8, 14), hub])
    nest = poly([(8, 1), (14, 6.5), (13, 14.5), (3, 14.5), (2, 6.5)], [.75, 1, 1, 1, 1])
    marked(add, 'birdhouse', 'upright', nest, disc(8, 7.75, 1.75), bar((6.75, 11.5), (9.25, 11.5)))
    cart = bend([(1.75, 1.75), (4, 1.75), (6.5, 11)], [0, 1, 0])
    crate, roller, lip = turn(box(7, 3.25, 13, 9, .75), -15, (10, 6)), disc(6.5, 12.75, 1.75), pen((9.75, 11.875), (14.25, 10.75))
    add('hand-truck', 'square', cart, *shell(0, crate), *plates(1, roller), lip, pivots=[(6.5, 12.75), (6.5, 12.75)], solid=(cart, *plates(0, crate), *plates(1, roller), lip))


def health(add):
    lobe = poly([(6.25, 4), (6.25, 14), (1.25, 15), (.75, 10), (3.5, 4)], [1, 1.75, 1.75, 4, 1.25])
    add('lungs', 'square', *shell(0, lobe), *shell(0, mirror(lobe)), pen((8, 1.75), (8, 7)), solid=(*plates(0, lobe, mirror(lobe)), pen((8, 1.75), (8, 7))))
    body, dial = box(1.5, 1.5, 14.5, 14.5, 3), [arc(8, 9, 3.75, 195, 345), bar((8, 9.5), (9, 6.75))]
    add('weight-scale', 'square', *shell(0, body), *plates(1, *dial), solid=(*plates(0, cut(body, *dial)), *plates(1)))


def play(add):
    ball = disc(8, 8, 7)
    add('baseball', 'disc', *shell(0, ball), *[('Q', 0, 0, circle_arc(x, 8, 5, a, b)) for x, a, b in ((-.25, -49, 49), (16.25, 131, 229))], solid=plates(0, *apart(ease(cut(ball, *[arc(x, 8, 5, a, b, AIR, False) for x, a, b in ((-.25, -70, 70), (16.25, 110, 250))])))))
    eight, eyes_ = ease(join(disc(8, 5.75, 2), disc(8, 9.75, 2.5)), .25), [disc(8, 5.75, 1), disc(8, 9.75, 1.5)]
    add('billiard-ball', 'disc', *shell(0, ball), *plates(1, cut(eight, *eyes_)), pivots=[(8, 8), (8, 8)], solid=(*plates(0, cut(ball, eight)), *plates(1, *eyes_)))
    add('shuttlecock', 'diagonal', *plates(1, *[shift(lean(p), -1.5, 1.5) for p in apart(ease(cut(poly([(5.5, 10.5), (2.25, 1.5), (13.75, 1.5), (10.5, 10.5)], 0), bar((7, 12), (5.75, 0)), bar((9, 12), (10.25, 0))), .25))]), *plates(0, shift(lean(ease(half_down(8, 11.5, 2.75), .5)), -1.5, 1.5)), pivots=[(8, 8), (5, 11)])
    bow = circle_arc(4.75, 11.25, 8, -103, 13)
    add('bow-and-arrow', 'diagonal', ('U', 0, 0, bow), *plates(0, bar(bow[0], bow[-1])), pen((1.75, 14.25), (13, 3), part=1), *plates(1, poly([(15, 1), (15, 5.5), (10.5, 1)], .75)), pivots=[(8, 8), (8, 8)])
    tile = box(3.5, 1, 12.5, 15, 2)
    pips = [disc(x, y, .75) for x, y in ((6.5, 4), (9.5, 6), (8, 11.25))]
    add('domino', 'upright', *shell(0, tile), *plates(0, bar((4.25, 8), (11.75, 8)), *pips), solid=plates(0, *apart(ease(cut(tile, bar((0, 8), (16, 8)), *pips)))))
    case, arm_ = poly([(5, 1), (11, 1), (13.75, 15), (2.25, 15)], [1.25, 1.25, 1, 1]), turn(ease(join(bar((8, 13), (8, 5.5)), disc(8, 5.75, .75)), .25), 7, (8, 11.25))
    add('metronome', 'upright', *shell(0, case), *plates(0, bar((3.75, 11.75), (12.25, 11.75))), ('G', 1, 0, [(8, 11.5), (8.75, 5.75)]), *plates(1, disc(8.75, 5.75, .75)), pivots=[(8, 15)],
        solid=(*plates(0, *[p if i else ease(cut(p, arm_), .25) for i, p in enumerate(apart(ease(cut(case, bar((0, 11.75), (16, 11.75))))))]), *plates(1)))
    blocks = [box(x, y, x+4, y+4, .5) for x, y in ((1, 9), (6, 9), (11, 9), (6, 4))]
    cells = [box(x, y, x+5.5, y+5.5, .75) for x, y in ((1.25, 7.25), (5.25, 7.25), (9.25, 7.25), (5.25, 3.25))]
    add('tetromino', 'strip', *[r for c in cells for r in shell(0, c)], solid=plates(0, *blocks))


def draw(add):
    nature(add)
    street(add)
    health(add)
    play(add)
