"""Nature, the street, health and play: the last third of the fourth round."""
from math import sqrt

from icon_cut import almond, apart, bar, box, cut, disc, ease, join, mirror, oval, pen, plates, poly, round_, shell, shift, turn
from icon_geom import belt, chain, circle_arc, circle_circle_intersect, fillet_chain, line, polar, valley
from icon_parts import bend, curve, half, half_down, lean, steady


def nature(add):
    # A beak is a solid of its own, so the white of the head keeps an even edge.
    trunk = round_((10.25, 4.75, 3.75), (9, 8, 5), (1.75, 12.25, .75))
    beak, eye = poly([(13, 3.25), (15.75, 4.75), (13, 6.25)], [.25, .5, .25]), disc(10.25, 4.75, .75)
    legs = [pen((x, 12.25), (x, 14.25)) for x in (6.5, 9.5)]
    add('bird', 'square', *shell(0, trunk), *plates(0, beak), *plates(0, eye), *legs, pivots=[(8, 14)], solid=(*plates(0, cut(ease(join(trunk, beak), .5), eye)), *legs))
    # A throat, a full breast and a tail that is turned up. The bill stands over the throat and clear of it.
    head, breast = (9.75, 4.25, 3.25), (9.25, 9.25, 4.75)
    body = round_(head, (*valley(head[:2], head[2], breast[:2], breast[2], 1.75, -1), -1.75), breast, (6.25, 9.25, 4.75), (1.75, 7, .75), (5, 5, -1.5))
    bill, look = poly([(12, 2.6), (15.5, 3.9), (12, 5.2)], [.25, .5, .25]), disc(9.75, 4.25, .75)
    add('duck', 'square', *shell(0, body), *plates(0, bill, look), pivots=[(8, 13)], solid=plates(0, cut(ease(join(body, bill), .5), look)))
    # The head and the two outer arms are one line, so no wall ends where an arm begins.
    hood, eyes = curve(0, fillet_chain([(1.75, 12), (4, 12), (4, 1.75), (12, 1.75), (12, 12), (14.25, 12)], [0, 1.75, 4, 4, 1.75, 0])), [disc(6.5, 6, .75), disc(9.5, 6, .75)]
    arms = [curve(1, fillet_chain([(8-s*1.25, 9.25), (8-s*1.25, 14.25), (8-s*3.75, 14.25)], [0, 1.75, 0])) for s in (1, -1)]
    add('octopus', 'square', hood, pen((4, 9.25), (12, 9.25)), *arms, *plates(0, *eyes), pivots=[(8, 8), (8, 9.25)],
        solid=(hood, *arms, *plates(0, cut(box(4, 1.75, 12, 10, [4, 4, .25, .25]), *eyes))))
    # One line all round: it comes down from the fluke, goes along the belly and the back, and ends in itself at the root of the tail.
    way = (7.25, 8, 5.25), (5.75, 9.25, 4), (10, 3.25, -3), (12.5, 3.25+sqrt(3**2-2.5**2), 0)
    fluke, look = ease(join(*[almond(12.5+s*1.3, 2.5, 1.9, 2.25, -s*30) for s in (-1, 1)]), .5), disc(4.75, 9, .75)
    # Filled, the root of the tail is a round as wide as the pen, and the tail stands on its middle.
    mass = round_((5.75, 9.25, 4.75), (10, 3.25, -2.25), (12.5, 5.5, .75), (7.25, 8, 6))
    add('whale', 'square', curve(0, belt((12.5, 3.25, 0), *way, closed=False)), *plates(0, look), *steady(1, fluke), pivots=[(8, 14), (12.5, 4)],
        solid=(*plates(0, cut(mass, look)), pen((12.5, 5.5), (12.5, 3.25)), *plates(1, fluke)))
    snout = cut(box(4.75, 7.75, 11.25, 11.5, 1.75), disc(6.75, 9.625, .75), disc(9.25, 9.625, .75))
    face = ease(join(disc(8, 8.75, 6.25), *[poly([(8+s*7, 1.5), (8+s*2, 3.5), (8+s*6, 8)], [1, 0, 0]) for s in (1, -1)]), 1)
    look = [disc(6, 6, .75), disc(10, 6, .75)]
    add('pig', 'square', *shell(0, face), *plates(0, snout), *plates(1, *look), pivots=[(8, 14), (8, 6.25)], solid=(*plates(0, cut(face, snout, *look)), *plates(1)))
    rock = disc(5.25, 10.75, 4.25)
    tails = [pen((9.5, 6.5), (14.25, 1.75), part=1), pen((6.5, 4.5), (9.25, 1.75), part=2), pen((11.5, 9.5), (14.25, 6.75), part=3)]
    add('comet', 'diagonal', *shell(0, rock), *tails, pivots=[(8, 8), (7.72, 8.28), (2.75, 8.25), (7.75, 13.25)], solid=(*plates(0, rock), *tails))


def street(add):
    # A lens deep enough for its white and round at the ends, half as wide again as the glass on it.
    saucer = oval(8, 7.75, 7, 18, 2)
    beams = [pen((x, 12.5), (y, 14.25), part=1) for x, y in ((8, 8), (4.25, 3.25), (11.75, 12.75))]
    arch = circle_arc(8, 5.25, 3.5, 180, 360)  # with two short legs: a round end on the saucer leaves a nick
    pod = 'U', 0, 0, chain(line((4.5, 6.5), arch[0]), arch, line(arch[-1], (11.5, 6.5)), closed=False)
    add('ufo', 'square', *shell(0, saucer), pod, *beams, pivots=[(8, 7), (8, 10.3)], solid=(*plates(0, saucer), pod, *beams))
    rim = disc(8, 8, 7)
    # The spokes are lines, so they have the rim's pen at every weight. They end where both the lightest and the boldest rim cover them.
    spokes = ('S', 0, 0, [(2.1, 8), (13.9, 8)]), ('S', 0, 0, [(8, 8), (8, 13.9)])
    panes = cut(disc(8, 8, 5), join(box(0, 7, 16, 9, 0), box(7, 8, 9, 16, 0), disc(8, 8, 2.5)))
    add('steering-wheel', 'disc', *shell(0, rim), *spokes, *plates(0, disc(8, 8, 2)), pivots=[(8, 8)], solid=plates(0, cut(rim, *apart(ease(panes)))), body=())
    # The base is a plate: on a line, the dome with its rays was a sun that rises.
    lamp = curve(0, line((4.25, 13), (4.25, 9.25)), circle_arc(8, 9.25, 3.75, 180, 360), line((11.75, 9.25), (11.75, 13)))
    base, rays = box(2, 12, 14, 15, 1), [pen(polar(8, 9.25, 6.5, a), polar(8, 9.25, 7.5, a), part=1) for a in (-90, -42, -138)]
    add('siren', 'square', lamp, *plates(0, base), *rays, pivots=[(8, 14), (8, 9.25)], solid=(*plates(0, ease(join(box(3.5, 4.75, 12.5, 13, [4.5, 4.5, 0, 0]), base), .25)), *rays))
    # The roof stands out over the walls, or it is the sign for home. A perch under the hole made a face of the two. The walls end on the
    # middle line of the roof: a hair under it, the thin pen showed their round ends.
    eave, hole = 7-1.75*5.25/6, disc(8, 8.75, 1.5)
    roof, walls = bend([(2, 7), (8, 1.75), (14, 7)], [0, .25, 0]), bend([(3.75, eave), (3.75, 14.25), (12.25, 14.25), (12.25, eave)], [0, 1, 1, 0])
    add('birdhouse', 'upright', roof, walls, *plates(0, hole), solid=(roof, *plates(0, cut(poly([(8, 1.5), (13, 6), (13, 15), (3, 15), (3, 6)], [.5, .5, 1.75, 1.75, .5]), hole))))
    # Handle, pole and lip are one line with the wheel at its corner, and the crate stands evenly off pole and lip.
    axle = 6, 12.5
    cart = bend([(1.15, 1.875), (3.15, 1.875), axle, (13.25, 10.56)], [0, 1, .25, 0])
    crate, roller = turn(box(8, 4.25, 14, 10.5, 1), -15, axle), disc(*axle, 1.75)
    add('hand-truck', 'square', cart, *shell(0, crate), *plates(1, roller), pivots=[axle, axle], solid=(cart, *plates(0, crate), *plates(1, roller)))


def health(add):
    # A lobe is straight beside the windpipe and one large circle on its outer side, that holds the rounds of its top and of its foot.
    # It hangs lowest there.
    top, foot = (4.5, 5.25, 1.75), (3.1, 12.75, 2)
    side = max(circle_circle_intersect(top[:2], 9-top[2], foot[:2], 9-foot[2], s)[0] for s in (1, -1))
    lobe = round_(top, (4.75, 12.5, 1.5), foot, (*side, 9))
    pipe = ('U', 0, 0, chain(line((8, 1.75), (8, 5.75)), circle_arc(5.5, 5.75, 2.5, 0, 90))), ('U', 0, 0, circle_arc(10.5, 5.75, 2.5, 180, 90))
    add('lungs', 'square', *shell(1, lobe), *shell(1, mirror(lobe)), *pipe, pivots=[(8, 7), (8, 3.75)], solid=(*plates(1, lobe, mirror(lobe)), *pipe))
    # A window over the plate one stands on, and a needle that stands on its sill: with a scale round the needle it was a gauge.
    body, hub = box(1.5, 1.5, 14.5, 14.5, 3), (8, 9.25)
    window, needle = ease(half(8, 9.5, 4.75), .5), lambda k: pen(hub, polar(*hub, k, -60), part=1)
    add('weight-scale', 'square', *shell(0, body), pen((2.25, 9.25), (13.75, 9.25)), needle(3.25), pivots=[(8, 8), hub], solid=(*plates(0, cut(body, window)), needle(3)))


def play(add):
    add('shuttlecock', 'diagonal', *plates(0, *[shift(lean(p), -1.5, 1.5) for p in apart(ease(cut(poly([(5.5, 10.5), (2.25, 1.5), (13.75, 1.5), (10.5, 10.5)], 0), bar((7, 12), (5.75, 0)), bar((9, 12), (10.25, 0))), .25))]), *plates(0, shift(lean(ease(half_down(8, 11.5, 2.75), .5)), -1.5, 1.5)))
    bow = circle_arc(4.75, 11.25, 8, -103, 13)
    add('bow-and-arrow', 'square', ('U', 0, 0, bow), pen(bow[0], bow[-1]), pen((1.75, 14.25), (14.25, 1.75), part=1), bend([(10.75, 1.75), (14.25, 1.75), (14.25, 5.25)], [0, .25, 0], 1), pivots=[(8, 8), (8, 8)])


def draw(add):
    nature(add)
    street(add)
    health(add)
    play(add)
