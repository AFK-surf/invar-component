"""Nature, the street, health and play: the last third of the fourth round."""
from math import cos, radians, sin

from icon_cut import (AIR, PEN, arc, bar, box, common, cut, disc, ease, grow, join, mirror, plates, poly, rails, ribbon,
                      round_, shell, shift, turn)
from icon_geom import circle_arc, fillet_chain, polar

from .shard_e_world import bend, bowl, dome, ring
from .shard_f_things import yielding
from .shard_g_tools import marked
from .shard_h_life import apart, half, lean, lens
from .shard_i_signs import pen
from .shard_j_goods import half_down


def nature(add):
    trunk = ease(join(disc(10.25, 5.25, 3.75), poly([(.75, 12.75), (7, 4), (14, 5.25), (13, 10.5), (8.5, 13)], [.5, 0, 0, 4, 3]), poly([(12.5, 3.25), (15.75, 5.25), (12.5, 7)], [0, .5, 0])), .5)
    legs = [pen((x, 12), (x, 14.25)) for x in (6.75, 9.75)]
    add('bird', 'square', *shell(0, trunk), *plates(1, disc(10.75, 5, .75)), *legs, pivots=[(8, 14), (10, 5)], solid=(*plates(0, cut(trunk, disc(10.75, 5, .75))), *plates(1), *legs))
    body = ease(join(disc(10.25, 4.75, 3.75), box(1.5, 7.5, 14, 14, [.5, 2, 3.25, 5]), poly([(12.5, 4), (15.5, 5.25), (12.5, 6.5)], 0)), .75)
    marked(add, 'duck', 'square', body, disc(10.75, 4.75, .75), arc(6.5, 9, 2, 50, 150))
    owl = ease(join(box(2, 2.75, 14, 15, [5, 5, 5.5, 5.5]), *[poly([(8+s*5.75, 8), (8+s*5.75, .75), (8+s*1.5, 3.25)], [0, .75, 0]) for s in (1, -1)]), .75)
    marked(add, 'owl', 'upright', owl, *[cut(disc(x, 7.5, 1.75), disc(x, 7.5, .75)) for x in (5.75, 10.25)], poly([(6.75, 10), (9.25, 10), (8, 12.25)], .25))
    dome_ = box(2.75, 1, 13.25, 10.5, [5, 5, 1, 1])
    legs = [('U', 0, 0, fillet_chain(p, [0, 1.25, 0])) for p in ([(4.5, 9.75), (4.5, 13.25), (1.75, 13.25)], [(11.5, 9.75), (11.5, 13.25), (14.25, 13.25)])]
    marked_ = [disc(6, 6.25, .75), disc(10, 6.25, .75)]
    mid = pen((8, 10), (8, 14.25))
    add('octopus', 'square', *shell(0, dome_), *legs, mid, *plates(1, *marked_), pivots=[(8, 8), (8, 6.25)], solid=(*plates(0, cut(dome_, *marked_)), *plates(1), *legs, mid))
    shell_ = ease(common(disc(8, 8.5, 5), box(0, 6.25, 16, 13, 0)), 1)
    claws = [ease(cut(disc(x, 3.5, 2.5), poly([(x, 3.5), (x-1, 0), (x+1, 0)], 0)), .25) for x in (3.5, 12.5)]
    limbs = [bar(p, q, PEN) for s in (1, -1) for p, q in (((8-s*4.75, 4.5), (8-s*2, 9)), ((8-s*3, 9.5), (8-s*7, 14)))]
    add('crab', 'square', *plates(0, cut(ease(join(shell_, *claws, *limbs), .25), disc(6.25, 9, .75), disc(9.75, 9, .75))))
    whale = poly([(1, 6), (10, 6), (11.25, 9.75), (12, 9), (12, 5.5), (9.5, 3.25), (10.25, 2), (12.75, 3), (15, 2), (15.25, 3.25), (13.75, 5.5), (13.75, 13.75), (1, 13.75)],
                 [3.75, 3, .5, .5, .5, .5, .5, 1, .5, .5, .5, 4.25, 3.75])
    marked(add, 'whale', 'square', whale, disc(4.5, 9.25, .75))
    bug = box(1, 7.25, 15, 14.75, [3.75, 3.75, 3.75, 3.75])
    wings = [ease(turn(lens(8, .5, 6.75, 3.5), a, (8, 7)), .5) for a in (-40, 40)]
    wings = [shift(w, k, -.75) for w, k in zip(wings, (-.5, .5))]
    add('bee', 'square', *shell(0, bug), *plates(0, bar((6.25, 7.5), (6.25, 13.25)), bar((9.75, 7.5), (9.75, 13.25))), *plates(1, *wings), pivots=[(8, 8), (7.5, 5.75)], solid=(*plates(0, *apart(ease(cut(bug, bar((6.25, 0), (6.25, 16)), bar((9.75, 0), (9.75, 16)))))), *plates(1, *wings)))
    back = disc(8, 9.25, 5.75)
    head = ease(cut(disc(8, 3.75, 2.75), grow(back)), .25)
    spots = [disc(x, y, .75) for x, y in ((5.5, 7.75), (10.5, 7.75), (5.5, 10.75), (10.5, 10.75))]
    add('ladybug', 'upright', *shell(0, back), *plates(0, head, bar((8, 4), (8, 14.5)), *spots), solid=plates(0, head, *apart(ease(cut(back, bar((8, 0), (8, 16)), *spots)))))
    snout = cut(box(4.75, 8, 11.25, 12, 2), disc(6.75, 10, .75), disc(9.25, 10, .75))
    face = ease(join(disc(8, 8.75, 6.25), *[poly([(8+s*7.25, 1.5), (8+s*2, 3.5), (8+s*6, 8)], [1, 0, 0]) for s in (1, -1)]), .5)
    marked(add, 'pig', 'square', face, snout, disc(5.75, 6, .75), disc(10.25, 6, .75))
    legs = [bend([(8+s*2, y), (8+s*4, y+k), (8+s*6.25, y+k+e)], [0, .5, 0]) for s in (-1, 1) for y, k, e in ((7, -1.75, -2.5), (9, 0, 0), (10.75, 1.5, 2))]
    add('spider', 'square', *plates(0, round_((8, 5.75, 1.75), (8, 10.5, 3))), *legs)
    log, ends = box(1, 4.5, 15, 11.5, 3.5), disc(11.5, 8, 3.5)
    add('log', 'strip', *shell(0, log), *plates(0, arc(11.5, 8, 3, 100, 260), disc(11.5, 8, 1)), solid=plates(0, ease(cut(log, disc(11.5, 8, 4.5))), cut(disc(11.5, 8, 3.5), ring(11.5, 8, 2.25))))
    sun_, moon_ = disc(6.75, 9.25, 5.75), disc(11, 5, 4)
    add('eclipse', 'square', *rails(0, yielding(sun_, moon_)), *plates(1, moon_), pivots=[(6.75, 9.25), (11, 5)], solid=(*plates(0, ease(cut(sun_, grow(moon_)))), *plates(1, moon_)))
    rock = disc(5.25, 10.75, 4.25)
    tails = [pen((9.25, 6.75), (14.25, 1.75), part=1), pen((6.5, 4.5), (9.25, 1.75), part=1), pen((11.5, 9.5), (14.25, 6.75), part=1)]
    add('comet', 'diagonal', *shell(0, rock), *tails, pivots=[(8, 8), (8, 8)], solid=(*plates(0, rock), *tails))



def street(add):
    van = poly([(1, 4), (10, 4), (10, 6), (12.75, 6), (15, 8.75), (15, 12.25), (1, 12.25)], [1.5, .75, .25, 1, 1, 1, 1])
    tyres = [disc(4.75, 12.25, 1.75), disc(11.75, 12.25, 1.75)]
    plus_ = ease(join(bar((3.5, 7.25), (7.5, 7.25)), bar((5.5, 5.25), (5.5, 9.25))), .25)
    light = pen((4, 1.75), (7, 1.75), part=1)
    add('ambulance', 'square', *plates(0, ease(cut(van, *[grow(t) for t in tyres], plus_), .25)), *plates(1, *tyres), light, pivots=[(8, 8), (4.75, 12.25)])
    home_ = box(1, 3, 12.5, 12, [3, 1.5, .5, 1.5])
    add('caravan', 'square', *plates(0, ease(cut(home_, grow(disc(6.5, 12.25, 1.75)), box(3.25, 5.5, 6.75, 8.5, .5), box(8.75, 5.5, 10.5, 12.5, 0)), .25)), pen((12, 11.25), (14.25, 11.25)), *plates(1, disc(6.5, 12.25, 1.75)), pivots=[(8, 8), (6.5, 12.25)])
    wheels = [disc(3.5, 11, 2.5), disc(12.5, 11, 2.5)]
    tank = ease(poly([(3, 5.25), (6.5, 6), (9.75, 4.25), (11.25, 6.5), (9.25, 10.25), (6.5, 10.25), (5.5, 7.75), (3, 7)], [.75, 1, 1, 1, 1, 1, 1, .75]))
    add('motorbike', 'square', *shell(1, wheels[0]), *shell(1, wheels[1]), *plates(0, tank), pen((9, 2.75), (10.75, 2.75), (12.5, 11)), pivots=[(8, 8), (3.5, 11)])
    saucer = ease(common(disc(8, 17.25, 11.25), disc(8, -.75, 11)), .75)
    add('ufo', 'square', *plates(0, saucer), ('U', 0, 0, circle_arc(8, 6.5, 3.75, 180, 360)), *[pen((x, 12), (y, 14.25), part=1) for x, y in ((8, 8), (4.25, 3.25), (11.75, 12.75))], pivots=[(8, 7), (8, 11)])
    rim = disc(8, 8, 7)
    spokes = ease(join(bar((1.5, 8), (14.5, 8), PEN), bar((8, 8), (8, 14.5), PEN), disc(8, 8, 2)), .5)
    add('steering-wheel', 'disc', *shell(0, rim), *plates(0, spokes), solid=plates(0, cut(rim, *apart(ease(cut(disc(8, 8, 5), grow(spokes, .25)), .5)))))
    add('fire-hydrant', 'upright', *plates(0, ease(join(half(8, 5.5, 4), box(7, .75, 9, 3, [.5, .5, 0, 0])), .25), cut(ease(join(box(4.75, 6.5, 11.25, 12.5, 0), box(2, 7.75, 14, 10.75, .75)), .25), disc(8, 9.25, 1.25)), box(3, 13.5, 13, 15, .5)))
    lamp = box(4, 5.25, 12, 12, [4, 4, .25, .25])
    rays = [pen(polar(8, 9, 6.25, a), polar(8, 9, 7.25, a), part=1) for a in (-90, -45, -135)]
    add('siren', 'square', *shell(0, lamp), pen((2.25, 14.25), (13.75, 14.25)), *rays, *plates(0, bar((8, 7.5), (8, 9.75))), pivots=[(8, 14), (8, 9)], solid=(*plates(0, cut(lamp, bar((8, 7.5), (8, 9.75)))), pen((2.25, 14.25), (13.75, 14.25)), *rays))
    mill = poly([(8, 4), (13, 15), (3, 15)], [0, .75, .75])
    sails = [bar(polar(8, 6, 6.75, a), polar(8, 6, 6.75, a+180), PEN) for a in (45, 135)]
    add('windmill', 'square', *[pen(polar(8, 6, 6, a), polar(8, 6, 6, a+180), part=1) for a in (45, 135)], *plates(0, ease(cut(mill, *[grow(s) for s in sails], box(0, 0, 16, 7, 0)), .25)), pivots=[(8, 14), (8, 6)])
    seats = [pen((1.75, y), (14.25, y)) for y in (3.5, 6.5, 10)]
    add('bench', 'square', *seats, pen((3.75, 3.5), (3.75, 14)), pen((12.25, 3.5), (12.25, 14)))
    lane = poly([(4.5, 1.5), (11.5, 1.5), (15.5, 14.5), (.5, 14.5)], [1, 1, 1.25, 1.25])
    marked(add, 'road', 'square', lane, bar((8, 4), (8, 6)), bar((8, 7.25), (8, 9)), bar((8, 10.25), (8, 12.25)))
    add('street-lamp', 'square', pen((3.25, 14.25), (8.25, 14.25)), bend([(5.75, 14.25), (5.75, 1.75), (11, 1.75), (11, 4)], [0, 2.5, 1.5, 0]), *plates(0, dome(11, 7.25, 3.5, .5)), *plates(1, ease(half_down(11, 8.25, 1.75), .25)), pivots=[(6, 14), (11, 8)])
    nest = poly([(8, 1), (14, 6.5), (13, 14.5), (3, 14.5), (2, 6.5)], [.75, 1, 1, 1, 1])
    marked(add, 'birdhouse', 'upright', nest, disc(8, 7.75, 1.75), bar((6.75, 11.5), (9.25, 11.5)))
    cart = bend([(1.75, 1.75), (4, 1.75), (6.5, 11)], [0, 1, 0])
    add('hand-truck', 'square', cart, *plates(0, turn(box(6.5, 3.25, 12.5, 9, .75), -15, (9.5, 6))), *plates(1, disc(6.5, 12.75, 1.75)), pen((9.25, 12), (14.25, 10.75)), pivots=[(6.5, 12.75), (6.5, 12.75)])
    fork = [pen((10.5, 1.75), (10.5, 12)), pen((10.5, 11.75), (14.25, 11.75))]
    tyres = [disc(3, 13.25, 1.75), disc(7.5, 13.25, 1.75)]
    add('forklift', 'square', *[(k, 2, s, p) for k, _, s, p in fork], *plates(0, ease(cut(box(1, 7.25, 9, 13, [1, 1, 0, 0]), *[grow(t) for t in tyres]), .25)), bend([(2.5, 7.5), (2.5, 2.5), (6, 2.5), (7.75, 7.5)], [0, 1, 1, 0]), *plates(1, *tyres), pivots=[(8, 8), (3, 13.25), (10.5, 12)])
    jet = [('U', 1, 0, circle_arc(8+s*2.5, 5.25, 2.5, 180 if s > 0 else 360, 360 if s > 0 else 180)) for s in (-1, 1)]
    basin = ease(common(half_down(8, 9, 7), box(0, 8, 16, 13, 0)), .5)
    add('fountain', 'square', *jet, pen((8, 5.25), (8, 9.5)), *shell(0, basin), pen((5, 14.25), (11, 14.25)), pivots=[(8, 14), (8, 8)], solid=(*jet, pen((8, 5.25), (8, 9.5)), *plates(0, basin), pen((5, 14.25), (11, 14.25))))


def health(add):
    lobe = poly([(6.25, 4), (6.25, 14), (1, 15), (.5, 10), (3.5, 4)], [1, 1.75, 1.75, 4, 1.25])
    add('lungs', 'square', *shell(0, lobe), *shell(0, mirror(lobe)), pen((8, 1.75), (8, 7)), solid=(*plates(0, lobe, mirror(lobe)), pen((8, 1.75), (8, 7))))
    body = box(1, 1, 15, 15, 3)
    marked(add, 'weight-scale', 'square', body, ease(cut(half(8, 8.5, 5), bar((8, 10), (9.5, 5.5))), .25))
    pouch = box(3, 1, 13, 11.5, [2, 2, 3, 3])
    fall = round_((8, 4, .25), (8, 6.75, 1.5))
    add('blood-bag', 'upright', *shell(0, pouch), *plates(0, fall), pen((8, 11), (8, 14.25)), solid=(*plates(0, cut(pouch, fall)), pen((8, 11), (8, 14.25))))


def play(add):
    ball = disc(8, 8, 7)
    add('baseball', 'disc', *shell(0, ball), *[('Q', 0, 0, circle_arc(x, 8, 5, a, b)) for x, a, b in ((-.25, -49, 49), (16.25, 131, 229))], solid=plates(0, *apart(ease(cut(ball, *[arc(x, 8, 5, a, b, AIR, False) for x, a, b in ((-.25, -70, 70), (16.25, 110, 250))])))))
    eight = cut(disc(8, 8, 4), disc(8, 6.25, 1), disc(8, 9.75, 1.25))
    marked(add, 'billiard-ball', 'disc', ball, eight)
    add('shuttlecock', 'diagonal', *plates(1, *[shift(lean(p), -1.5, 1.5) for p in apart(ease(cut(poly([(5.5, 10.5), (2.25, 1.5), (13.75, 1.5), (10.5, 10.5)], 0), bar((7, 12), (5.75, 0)), bar((9, 12), (10.25, 0))), .25))]), *plates(0, shift(lean(ease(half_down(8, 11.5, 2.75), .5)), -1.5, 1.5)), pivots=[(8, 8), (5, 11)])
    stick = bend([(1.75, 12.25), (6.25, 12.25), (13.25, 1.75)], [0, 1.5, 0])
    add('hockey', 'square', stick, *plates(1, box(9.5, 11, 15, 13.75, .75)), pivots=[(8, 8), (12, 12.5)])
    bell = ease(common(disc(8, 9.5, 5.75), box(0, 0, 16, 14.5, 0)), .75)
    add('kettlebell', 'upright', *shell(0, bell), bend([(5.25, 5.25), (4.5, 1.75), (11.5, 1.75), (10.75, 5.25)], [0, 1.25, 1.25, 0]), solid=(*plates(0, bell), bend([(5.25, 5.25), (4.5, 1.75), (11.5, 1.75), (10.75, 5.25)], [0, 1.25, 1.25, 0])))
    add('bow-and-arrow', 'diagonal', ('U', 0, 0, circle_arc(3.5, 12.5, 9, -84, -6)), *plates(0, bar((4.25, 3.25), (12.75, 11.75))), pen((1.75, 14.25), (14.25, 1.75), part=1), pen((10.75, 1.75), (14.25, 1.75), (14.25, 5.25), part=1), pivots=[(8, 8), (8, 8)])
    tile = box(3.5, 1, 12.5, 15, 2)
    pips = [disc(x, y, .75) for x, y in ((6.5, 3.75), (9.5, 5.75), (8, 11.25))]
    add('domino', 'upright', *shell(0, tile), *plates(0, bar((4.25, 8), (11.75, 8)), *pips), solid=plates(0, *apart(ease(cut(tile, bar((0, 8), (16, 8)), *pips)))))
    top = poly([(1.5, 5.5), (14.5, 5.5), (8.5, 14.5), (7.5, 14.5)], [1.5, 1.5, .5, .5])
    add('spinning-top', 'square', *shell(0, top), pen((8, 1.75), (8, 5.75)), pen((5.75, 1.75), (10.25, 1.75)), *plates(0, bar((3.5, 8.75), (12.5, 8.75))), solid=(*plates(0, *apart(ease(cut(top, bar((0, 8.75), (16, 8.75)))))), pen((8, 1.75), (8, 5.75)), pen((5.75, 1.75), (10.25, 1.75))), pivots=[(8, 14.5)])
    add('trumpet', 'square', pen((1.75, 7), (11, 7)), *plates(1, poly([(10, 5.75), (15, 2.5), (15, 11.5), (10, 8.25)], [.5, .75, .75, .5])), bend([(3.25, 7), (3.25, 12.25), (9.5, 12.25), (9.5, 7)], [0, 2, 2, 0]), *[pen((x, 4), (x, 7)) for x in (4.75, 7.75)], pivots=[(8, 8), (8, 8)])
    leaves = [ease(shift(turn(lens(8, 5.75, 10.25, 2.5), t), x-8, y-8), .25) for (x, y), t in ((polar(8, 7.75, 6, 216), 12), (polar(8, 7.75, 6, 167), -25), (polar(8, 7.75, 6, 118), -66))]
    add('laurel', 'square', *plates(0, *leaves, *[mirror(l) for l in leaves]))
    sack = box(4, 5.5, 12, 15, [1.5, 1.5, 2.5, 2.5])
    add('punching-bag', 'upright', *shell(1, sack), *plates(1, bar((4.75, 8.75), (11.25, 8.75))), pen((5.5, 6), (8, 2.75), (10.5, 6), part=1), pen((5, 1.75), (11, 1.75)), pivots=[(8, 2), (8, 2)], solid=(*plates(1, *apart(ease(cut(sack, bar((0, 8.75), (16, 8.75)))))), pen((5.5, 6), (8, 2.75), (10.5, 6), part=1), pen((5, 1.75), (11, 1.75))))
    box_, needle = poly([(5, 1), (11, 1), (13.75, 15), (2.25, 15)], [1.25, 1.25, 1, 1]), turn(ease(join(bar((8, 9.75), (8, 3.75)), box(7, 5, 9, 7, 0)), .25), 7, (8, 11))
    add('metronome', 'upright', *shell(0, box_), *plates(0, bar((3.75, 11.75), (12.25, 11.75))), *plates(1, needle), pivots=[(8, 15), (8, 15)], solid=(*plates(0, *apart(ease(cut(box_, bar((0, 11.75), (16, 11.75)))))[1:], *[cut(p, needle) for p in apart(ease(cut(box_, bar((0, 11.75), (16, 11.75)))))[:1]]), *plates(1)))
    blocks = [box(x, y, x+4, y+4, .5) for x, y in ((1, 9), (6, 9), (11, 9), (6, 4))]
    add('tetromino', 'strip', *[r for i, b in enumerate(blocks) for r in plates(1 if i == 3 else 0, b)], pivots=[(8, 13), (8, 8)])
    skate = poly([(2.5, 1.5), (8, 1.5), (8.5, 5.5), (13.5, 7), (13.5, 10.5), (2.5, 10.5)], [.75, .75, 1.5, 1.5, .5, 1])
    add('ice-skate', 'square', *shell(0, skate), pen((4.75, 10), (4.75, 13.5)), pen((11.25, 10), (11.25, 13.5)), bend([(1.75, 13.75), (13, 13.75), (14.25, 12)], [0, 1, 0]), solid=(*plates(0, skate), pen((4.75, 10), (4.75, 13.5)), pen((11.25, 10), (11.25, 13.5)), bend([(1.75, 13.75), (13, 13.75), (14.25, 12)], [0, 1, 0])))
    cuffs = [('U', i, 0, circle_arc(x, 11, 2.5, -90, 270)) for i, x in enumerate((4.25, 11.75))]
    add('handcuffs', 'square', *cuffs, ('U', 0, 0, fillet_chain([(4.25, 8.5), (4.25, 2.75), (11.75, 2.75), (11.75, 8.5)], [0, 3, 3, 0])), pivots=[(5, 7), (11, 7)])
    add('yo-yo', 'square', *shell(1, disc(6.75, 9.25, 5.75)), *plates(1, disc(6.75, 9.25, 1.5)), pen((11.75, 9.25), (11.75, 1.75)), pen((10, 1.75), (13.5, 1.75)), pivots=[(12, 2), (6.75, 9.25)], solid=(*plates(1, cut(disc(6.75, 9.25, 5.75), disc(6.75, 9.25, 1.5))), *plates(1), pen((11.75, 9.25), (11.75, 1.75)), pen((10, 1.75), (13.5, 1.75))))


def draw(add):
    nature(add)
    street(add)
    health(add)
    play(add)
