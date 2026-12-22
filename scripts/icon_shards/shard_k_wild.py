"""Nature, the street, health and play: the last third of the fourth round."""
from icon_cut import (AIR, PEN, almond, apart, arc, bar, box, common, cut, disc, ease, grow, join, mirror, pen, plates, poly, rails, round_,
                      shell, shift, sill, turn)
from icon_geom import circle_arc, fillet_chain, polar, spin

from .shard_e_world import bend, dome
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
    owl = ease(join(box(1.75, 2.75, 14.25, 15, [5, 5, 5.5, 5.5]), *[poly([(8+s*6, 8), (8+s*6, .75), (8+s*1.5, 3.25)], [0, .75, 0]) for s in (1, -1)]), .75)
    marked(add, 'owl', 'upright', owl, *[cut(disc(x, 7.5, 1.75), disc(x, 7.5, .75)) for x in (5.75, 10.25)], poly([(6.5, 10), (9.5, 10), (8, 12.75)], .5))
    dome_, eyes = box(3.25, 1, 12.75, 10, [4.75, 4.75, 1.5, 1.5]), [disc(6.25, 6, .75), disc(9.75, 6, .75)]
    arms = [('U', 0, 0, fillet_chain([(8-s*a, 9), (8-s*a, y), (8-s*b, y)], [0, 1.25, 0])) for s in (1, -1) for a, y, b in ((3.75, 12, 6.25), (1.25, 14.25, 3.5))]
    add('octopus', 'square', *shell(0, dome_), *arms, *plates(1, *eyes), pivots=[(8, 8), (8, 6.25)], solid=(*plates(0, cut(dome_, *eyes)), *plates(1), *arms))
    back, claws = box(3, 7, 13, 13, [3, 3, 3, 3]), [('U', 0, 0, circle_arc(x, 3.75, 2, a, a+270)) for x, a in ((3.75, -15), (12.25, -75))]
    toes = [pen((8-s*3.5, 12), (8-s*5.25, 14.25)) for s in (1, -1)]
    eyes = [disc(x, 10, .75) for x in (6.25, 9.75)]
    add('crab', 'square', *shell(0, back), *claws, *[pen((8-s*4.25, 5.75), (8-s*3.75, 8)) for s in (1, -1)], *toes, *plates(1, *eyes), pivots=[(8, 8), (8, 9.75)],
        solid=(*plates(0, cut(back, *eyes)), *claws, *[pen((8-s*4.25, 5.75), (8-s*3.75, 8)) for s in (1, -1)], *toes, *plates(1)))
    hull_, look = poly([(1, 5.75), (9.5, 5.75), (13.25, 9.5), (13.25, 14), (1, 14)], [4, 1.5, .75, 3.75, 4]), disc(4.5, 9.25, .75)
    fluke = ease(join(almond(11.25, 2.75, 2, 2.75, 35), almond(13.75, 2.75, 2, 2.75, -35)), .5)
    tail = pen((12.5, 10.5), (12.5, 4), part=1)
    add('whale', 'square', *shell(0, hull_), *plates(0, look), tail, *plates(1, fluke), pivots=[(8, 14), (12.5, 10)], solid=(*plates(0, cut(hull_, look)), tail, *plates(1, fluke)))
    bug, wings = box(4.75, 3.5, 11.25, 15, 3.25), [round_((8-s*5.5, 5.75, 1.5), (8-s*4.75, 9.25, .5)) for s in (1, -1)]
    feel = [pen((8-s*1.25, 4), (8-s*2, 1.75)) for s in (1, -1)]
    add('bee', 'square', *shell(0, bug), *plates(0, *[bar((5.25, y), (10.75, y), PEN) for y in (7.75, 10.75)]), *feel, *plates(1, *wings), pivots=[(8, 8), (8, 6)],
        solid=(*plates(0, *apart(ease(cut(bug, *[bar((0, y), (16, y), AIR, False) for y in (7.25, 10.5)])))), *feel, *plates(1, *wings)))
    back = disc(8, 9.25, 5.75)
    head = ease(cut(disc(8, 3.75, 2.75), grow(back)), .25)
    spots = [disc(x, y, .75) for x, y in ((5.75, 7.75), (10.25, 7.75), (5.75, 10.75), (10.25, 10.75))]
    add('ladybug', 'upright', *shell(0, back), *plates(0, head, bar((8, 4), (8, 14.5)), *spots), solid=plates(0, head, *apart(ease(cut(back, bar((8, 0), (8, 16)), *spots)))))
    snout = cut(box(4.75, 8, 11.25, 12, 2), disc(6.75, 10, .75), disc(9.25, 10, .75))
    face = ease(join(disc(8, 8.75, 6.25), *[poly([(8+s*7.25, 1.5), (8+s*2, 3.5), (8+s*6, 8)], [1, 0, 0]) for s in (1, -1)]), .5)
    marked(add, 'pig', 'square', face, snout, disc(6, 6.25, .75), disc(10, 6.25, .75))
    legs = [bend([(8+s*2, y), (8+s*4, y+k), (8+s*6.25, y+k+e)], [0, .5, 0]) for s in (-1, 1) for y, k, e in ((8.5, -1.75, -2.5), (10, 0, 0), (11.5, 1.25, 1.5))]
    add('spider', 'square', *plates(0, disc(8, 10, 2.75), disc(8, 4.5, 1.75)), *legs)
    log, cap_ = box(1, 5.5, 15, 13, 3.75), disc(11.25, 9.25, 3.75)
    add('log', 'strip', *shell(0, log), *plates(0, arc(11.25, 9.25, 3.25, 95, 265), disc(11.25, 9.25, 1)), pen((5.75, 6), (4.25, 3.25)),
        solid=(*plates(0, ease(cut(log, disc(11.25, 9.25, 4.75))), cut(cap_, disc(11.25, 9.25, 1.25))), pen((5.75, 6.5), (4.25, 3.25))))
    sun_, moon_ = disc(6.75, 9.25, 5.75), disc(11, 5, 4)
    add('eclipse', 'square', *rails(0, yielding(sun_, moon_)), *plates(1, moon_), pivots=[(6.75, 9.25), (11, 5)], solid=(*plates(0, ease(cut(sun_, grow(moon_)))), *plates(1, moon_)))
    rock = disc(5.25, 10.75, 4.25)
    tails = [pen((9.5, 6.5), (14.25, 1.75), part=1), pen((6.5, 4.5), (9.25, 1.75), part=1), pen((11.5, 9.5), (14.25, 6.75), part=1)]
    add('comet', 'diagonal', *shell(0, rock), *tails, pivots=[(8, 8), (8, 8)], solid=(*plates(0, rock), *tails))



def street(add):
    van = poly([(1, 4), (10, 4), (10, 6), (12.75, 6), (15, 8.75), (15, 12.25), (1, 12.25)], [1.5, .75, .25, 1, 1, 1, 1])
    tyres = [disc(4.75, 12.25, 1.75), disc(11.75, 12.25, 1.75)]
    plus_ = ease(join(bar((3.75, 7), (7.25, 7)), bar((5.5, 5.25), (5.5, 8.75))), .25)
    light = pen((4, 1.75), (7, 1.75), part=1)
    add('ambulance', 'square', *rails(0, yielding(van, *tyres)), *plates(0, plus_), *plates(1, *tyres), light, pivots=[(8, 8), (4.75, 12.25)],
        solid=(*plates(0, ease(cut(van, box(0, 11.25, 16, 16, 0), *[grow(t) for t in tyres], plus_), .25)), *plates(1, *tyres), light))
    home_ = box(1, 3, 12.5, 12, [3, 1.5, 1, 1.5])
    wheel_, tow = disc(6.5, 12.25, 1.75), pen((11.5, 11.25), (14.25, 11.25))
    add('caravan', 'square', *rails(0, yielding(home_, wheel_)), *plates(0, sill(box(3.75, 5.75, 9.75, 8.75, .5))), tow, *plates(1, wheel_), pivots=[(8, 8), (6.5, 12.25)],
        solid=(*plates(0, ease(cut(home_, grow(wheel_), box(3.25, 5.5, 6.75, 8.5, .5), box(8.75, 5.5, 10.5, 12.5, 0)), .25)), tow, *plates(1, wheel_)))
    wheels = [disc(4, 11.25, 3), disc(12, 11.25, 3)]
    tank = ease(poly([(2.25, 4.75), (6, 5.75), (8.5, 4.25), (11, 4.25), (11.5, 6.75), (9, 8.75), (7.25, 8.75), (6, 7.25), (2.25, 6.5)], [.75, 1, 1, .5, .5, 1, 1, 1, .75]))
    bars = pen((8.75, 2.25), (10.5, 2.25), (11.75, 8.75))
    add('motorbike', 'square', *shell(1, wheels[0]), *shell(1, wheels[1]), *plates(0, tank), bars, pivots=[(8, 8), (4, 11.25)])
    saucer = ease(common(disc(8, 17.25, 11.25), disc(8, -.75, 11)), .75)
    beams = [pen((x, 12), (y, 14.25), part=1) for x, y in ((8, 8), (4.25, 3.25), (11.75, 12.75))]
    pod = 'U', 0, 0, circle_arc(8, 6.5, 3.75, 180, 360)
    add('ufo', 'square', *shell(0, saucer), pod, *beams, pivots=[(8, 7), (8, 11)], solid=(*plates(0, saucer), pod, *beams))
    rim = disc(8, 8, 7)
    spokes = ease(join(bar((1.5, 8), (14.5, 8), PEN), bar((8, 8), (8, 14.5), PEN), disc(8, 8, 2)), .5)
    add('steering-wheel', 'disc', *shell(0, rim), *plates(0, spokes), solid=plates(0, cut(rim, *apart(ease(cut(disc(8, 8, 5), grow(spokes, .25)), .5)))))
    lid, plug_ = ('U', 0, 0, circle_arc(8, 6, 3.25, 180, 360)), disc(8, 10, 1.25)
    rims = [pen((8, 1.75), (8, 2.75)), pen((3.25, 6), (12.75, 6)), pen((2.75, 14.25), (13.25, 14.25)), *[pen((8-s*5.75, 8.75), (8-s*5.75, 11.25)) for s in (1, -1)]]
    arms_ = [pen((8-s*5.75, 10), (8-s*3, 10)) for s in (1, -1)]
    add('fire-hydrant', 'upright', lid, *rims, *[pen((8-s*3, 6), (8-s*3, 14)) for s in (1, -1)], *arms_, *plates(0, plug_),
        solid=(*rims, *arms_, *plates(0, cut(box(4, 2, 12, 14.25, [4, 4, .25, .25]), plug_))))
    lamp = box(4, 5.25, 12, 12, [4, 4, .25, .25])
    rays = [pen(polar(8, 9, 6.25, a), polar(8, 9, 7.25, a), part=1) for a in (-90, -45, -135)]
    add('siren', 'square', *shell(0, lamp), pen((2.25, 14.25), (13.75, 14.25)), *rays, *plates(0, bar((8, 7.5), (8, 9.75))), pivots=[(8, 14), (8, 9)], solid=(*plates(0, cut(lamp, bar((8, 7.5), (8, 9.75)))), pen((2.25, 14.25), (13.75, 14.25)), *rays))
    axis = (8, 5.75)
    sails = [turn(box(9.25, 5.25, 13, 8, .5), a, axis) for a in (45, 135, 225, 315)]
    add('windmill', 'square', *plates(1, *sails), *plates(0, poly([(7.25, 10.75), (8.75, 10.75), (10.5, 15), (5.5, 15)], [.5, .5, .75, .75])), pivots=[(8, 14), axis])
    seats = [pen((1.75, y), (14.25, y)) for y in (3.5, 6.5, 10)]
    add('bench', 'square', *seats, pen((3.75, 3.5), (3.75, 14)), pen((12.25, 3.5), (12.25, 14)))
    lane = poly([(4.5, 1.5), (11.5, 1.5), (15.5, 14.5), (.5, 14.5)], [1, 1, 1.25, 1.25])
    marked(add, 'road', 'square', lane, bar((8, 4), (8, 6)), bar((8, 7.25), (8, 9)), bar((8, 10.25), (8, 12.25)))
    add('street-lamp', 'square', pen((3.25, 14.25), (8.25, 14.25)), bend([(5.75, 14.25), (5.75, 1.75), (11, 1.75), (11, 4)], [0, 2.5, 1.5, 0]), *plates(0, dome(11, 7.25, 3.5, .5)), *plates(1, ease(half_down(11, 8.25, 1.75), .25)), pivots=[(6, 14), (11, 8)])
    nest = poly([(8, 1), (14, 6.5), (13, 14.5), (3, 14.5), (2, 6.5)], [.75, 1, 1, 1, 1])
    marked(add, 'birdhouse', 'upright', nest, disc(8, 7.75, 1.75), bar((6.75, 11.5), (9.25, 11.5)))
    cart = bend([(1.75, 1.75), (4, 1.75), (6.5, 11)], [0, 1, 0])
    crate, roller, lip = turn(box(7, 3.25, 13, 9, .75), -15, (10, 6)), disc(6.5, 12.75, 1.75), pen((9.75, 11.875), (14.25, 10.75))
    add('hand-truck', 'square', cart, *shell(0, crate), *plates(1, roller), lip, pivots=[(6.5, 12.75), (6.5, 12.75)], solid=(cart, *plates(0, crate), *plates(1, roller), lip))
    fork = [pen((10.5, 1.75), (10.5, 12)), pen((10.5, 11.75), (14.25, 11.75))]
    tyres = [disc(3, 13.25, 1.75), disc(7.5, 13.25, 1.75)]
    hull_, cabin = box(1, 7.25, 9, 13, [1, 1, 0, 0]), bend([(2.5, 7.5), (2.5, 2.5), (6, 2.5), (7.75, 7.5)], [0, 1, 1, 0])
    lift = [(k, 2, s, p) for k, _, s, p in fork]
    add('forklift', 'square', *lift, *rails(0, yielding(hull_, *tyres)), cabin, *plates(1, *tyres), pivots=[(8, 8), (3, 13.25), (10.5, 12)],
        solid=(*lift, *plates(0, ease(cut(hull_, *[grow(t) for t in tyres]), .25)), cabin, *plates(1, *tyres)))
    jet = [('U', 1, 0, circle_arc(8+s*2.5, 5.25, 2.5, 180 if s > 0 else 360, 360 if s > 0 else 180)) for s in (-1, 1)]
    basin = ease(common(half_down(8, 9, 7), box(0, 8, 16, 12.75, 0)), .5)
    add('fountain', 'square', *jet, pen((8, 5.25), (8, 9.5)), *shell(0, basin), pen((5, 14.25), (11, 14.25)), pivots=[(8, 14), (8, 8)], solid=(*jet, pen((8, 5.25), (8, 9.5)), *plates(0, basin), pen((5, 14.25), (11, 14.25))))


def health(add):
    lobe = poly([(6.25, 4), (6.25, 14), (1.25, 15), (.75, 10), (3.5, 4)], [1, 1.75, 1.75, 4, 1.25])
    add('lungs', 'square', *shell(0, lobe), *shell(0, mirror(lobe)), pen((8, 1.75), (8, 7)), solid=(*plates(0, lobe, mirror(lobe)), pen((8, 1.75), (8, 7))))
    body, dial = box(1.5, 1.5, 14.5, 14.5, 3), [arc(8, 9, 3.75, 195, 345), bar((8, 9.5), (9, 6.75))]
    add('weight-scale', 'square', *shell(0, body), *plates(1, *dial), solid=(*plates(0, cut(body, *dial)), *plates(1)))
    pouch = box(3, 1, 13, 11.5, [2, 2, 3, 3])
    fall = round_((8, 4.25, .5), (8, 7, 1.5))
    add('blood-bag', 'upright', *shell(0, pouch), *plates(0, fall), pen((8, 11), (8, 14.25)), solid=(*plates(0, cut(pouch, fall)), pen((8, 11), (8, 14.25))))


def play(add):
    ball = disc(8, 8, 7)
    add('baseball', 'disc', *shell(0, ball), *[('Q', 0, 0, circle_arc(x, 8, 5, a, b)) for x, a, b in ((-.25, -49, 49), (16.25, 131, 229))], solid=plates(0, *apart(ease(cut(ball, *[arc(x, 8, 5, a, b, AIR, False) for x, a, b in ((-.25, -70, 70), (16.25, 110, 250))])))))
    eight, eyes_ = ease(join(disc(8, 5.75, 2), disc(8, 9.75, 2.5)), .25), [disc(8, 5.75, 1), disc(8, 9.75, 1.5)]
    add('billiard-ball', 'disc', *shell(0, ball), *plates(1, cut(eight, *eyes_)), pivots=[(8, 8), (8, 8)], solid=(*plates(0, cut(ball, eight)), *plates(1, *eyes_)))
    add('shuttlecock', 'diagonal', *plates(1, *[shift(lean(p), -1.5, 1.5) for p in apart(ease(cut(poly([(5.5, 10.5), (2.25, 1.5), (13.75, 1.5), (10.5, 10.5)], 0), bar((7, 12), (5.75, 0)), bar((9, 12), (10.25, 0))), .25))]), *plates(0, shift(lean(ease(half_down(8, 11.5, 2.75), .5)), -1.5, 1.5)), pivots=[(8, 8), (5, 11)])
    stick = bend([(1.75, 12.25), (6.25, 12.25), (13.25, 1.75)], [0, 1.5, 0])
    add('hockey', 'square', stick, *plates(1, box(9.5, 11, 15, 13.75, .75)), pivots=[(8, 8), (12, 12.5)])
    bell = ease(common(disc(8, 9.5, 5.75), box(0, 0, 16, 14.5, 0)), .75)
    add('kettlebell', 'upright', *shell(0, bell), bend([(5.25, 5.25), (4.5, 1.75), (11.5, 1.75), (10.75, 5.25)], [0, 1.25, 1.25, 0]), solid=(*plates(0, bell), bend([(5.25, 5.25), (4.5, 1.75), (11.5, 1.75), (10.75, 5.25)], [0, 1.25, 1.25, 0])))
    bow = circle_arc(4.75, 11.25, 8, -103, 13)
    add('bow-and-arrow', 'diagonal', ('U', 0, 0, bow), *plates(0, bar(bow[0], bow[-1])), pen((1.75, 14.25), (13, 3), part=1), *plates(1, poly([(15, 1), (15, 5.5), (10.5, 1)], .75)), pivots=[(8, 8), (8, 8)])
    tile = box(3.5, 1, 12.5, 15, 2)
    pips = [disc(x, y, .75) for x, y in ((6.5, 4), (9.5, 6), (8, 11.25))]
    add('domino', 'upright', *shell(0, tile), *plates(0, bar((4.25, 8), (11.75, 8)), *pips), solid=plates(0, *apart(ease(cut(tile, bar((0, 8), (16, 8)), *pips)))))
    top = poly([(1.5, 5.5), (14.5, 5.5), (8.5, 14.5), (7.5, 14.5)], [1.5, 1.5, .5, .5])
    add('spinning-top', 'square', *shell(0, top), pen((8, 1.75), (8, 5.75)), pen((5.75, 1.75), (10.25, 1.75)), *plates(0, bar((3.5, 8.75), (12.5, 8.75))), solid=(*plates(0, *apart(ease(cut(top, bar((0, 8.75), (16, 8.75)))))), pen((8, 1.75), (8, 5.75)), pen((5.75, 1.75), (10.25, 1.75))), pivots=[(8, 14.5)])
    flare = ease(cut(box(9.5, 3, 15, 13, 0), disc(9.5, .25, 7), disc(9.5, 15.75, 7)), .5)
    pipes = [pen((1.75, 8), (10.5, 8)), bend([(3.5, 8), (3.5, 12.25), (9.5, 12.25), (9.5, 8)], [0, 2, 2, 0]), *[pen((x, 4.25), (x, 8)) for x in (4, 6.5, 9)]]
    add('trumpet', 'square', *pipes, *plates(1, flare), pivots=[(8, 8), (8, 8)])
    leaves = [ease(almond(*polar(8, 7.5, 5.5, a), 2, 2.25, a+60), .5) for a in (-58, -14, 30)]
    add('laurel', 'square', *plates(0, *leaves, *map(mirror, leaves)), ('U', 0, 0, circle_arc(8, 6.25, 8, 65, 115)))
    hang = (8, 1.75)
    sack, rope = turn(box(4.75, 5.5, 11.25, 15, [2, 2, 3, 3]), 12, hang), ('L', 1, 0, spin([hang, (8, 6)], 12, hang))
    add('punching-bag', 'upright', *shell(1, sack), rope, pen((3, 1.75), (13, 1.75)), *plates(1, turn(bar((5.5, 9.25), (10.5, 9.25)), 12, hang)), pivots=[hang, hang],
        solid=(*plates(1, *apart(ease(cut(sack, turn(bar((0, 9), (16, 9)), 12, hang))))), rope, pen((3, 1.75), (13, 1.75))))
    case, arm_ = poly([(5, 1), (11, 1), (13.75, 15), (2.25, 15)], [1.25, 1.25, 1, 1]), turn(ease(join(bar((8, 13), (8, 5.5)), disc(8, 5.75, .75)), .25), 7, (8, 11.25))
    add('metronome', 'upright', *shell(0, case), *plates(0, bar((3.75, 11.75), (12.25, 11.75))), ('G', 1, 0, [(8, 11.5), (8.75, 5.75)]), *plates(1, disc(8.75, 5.75, .75)), pivots=[(8, 15), (8, 11.5)],
        solid=(*plates(0, *[p if i else ease(cut(p, arm_), .25) for i, p in enumerate(apart(ease(cut(case, bar((0, 11.75), (16, 11.75))))))]), *plates(1)))
    blocks = [box(x, y, x+4, y+4, .5) for x, y in ((1, 9), (6, 9), (11, 9), (6, 4))]
    cells = [box(x, y, x+5.5, y+5.5, .75) for x, y in ((1.25, 7.25), (5.25, 7.25), (9.25, 7.25), (5.25, 3.25))]
    add('tetromino', 'strip', *[r for c in cells for r in shell(0, c)], solid=plates(0, *blocks))
    skate = poly([(2.5, 1.5), (8, 1.5), (8.5, 5.5), (13.5, 7), (13.5, 10.5), (2.5, 10.5)], [.75, .75, 1.5, 1.5, .5, 1])
    add('ice-skate', 'square', *shell(0, skate), pen((4.75, 10), (4.75, 13.5)), pen((11.25, 10), (11.25, 13.5)), bend([(1.75, 13.75), (13, 13.75), (14.25, 12)], [0, 1, 0]), solid=(*plates(0, skate), pen((4.75, 10), (4.75, 13.5)), pen((11.25, 10), (11.25, 13.5)), bend([(1.75, 13.75), (13, 13.75), (14.25, 12)], [0, 1, 0])))
    cuffs = [r for i, x in enumerate((4.5, 11.5)) for r in (('U', i, 0, circle_arc(x, 10.75, 2.75, -90, 270)), *plates(i, box(x-1.5, 5, x+1.5, 8.5, .5)))]
    add('handcuffs', 'square', *cuffs, ('U', 0, 0, circle_arc(8, 5.25, 3.5, -135, -45)), pivots=[(5, 7), (11, 7)])
    spool_, axle = disc(6.5, 9.25, 5.5), disc(6.5, 9.25, 1.5)
    cord = [pen((11.25, 9.25), (11.25, 4.25)), ('U', 0, 0, circle_arc(11.25, 3, 1.25, 90, 450))]
    add('yo-yo', 'square', *shell(1, spool_), *plates(1, axle), *cord, pivots=[(11.25, 3), (6.5, 9.25)], solid=(*plates(1, cut(spool_, axle)), *cord))


def draw(add):
    nature(add)
    street(add)
    health(add)
    play(add)
