"""Clothes, jewels and care."""
from math import sqrt

from icon_bodies import dot
from icon_cut import apart, box, cut, ease, grow, pen, plates, poly, rails, ribbon, round_, shell, solid, turn
from icon_geom import belt, chain, circle_arc, circle_circle_intersect, line, polar, spin, valley
from icon_parts import behind, bend, curve, drop, engraved, moored, wall


def both(half):
    """The left half of a garment, from its neck to its hem, and its mirror after it."""
    return [*half, *[(16-x, y) for x, y in reversed(half)]]


def slit(*pts):
    """A line in the outline that is a gap in the solid."""
    return 'G', 0, 0, list(pts)


def upper(add):
    # A sleeve ends on the line that is the side of the trunk, and that line runs on up between arm and body: so arm, cuff and hem join at every pen.
    # In the solid it is the gap, and the hem begins under it, where the round of its inner corner is no hook on the sleeve.
    trunk = bend([(4.75, 10.75), (4.75, 14.25), (11.25, 14.25), (11.25, 10.75)], [0, .75, .75, 0])
    arms, hem = [slit((x, 10.75), (x, 12.5)) for x in (4.75, 11.25)], [(1, 13), (5, 13), (5, 15)]

    def coat(half, radii):
        run = [*half, (1.75, 12.25), (4.75, 12.25)]
        return *[bend(side, [0, *radii, .75, 0]) for side in (run, [(16-x, y) for x, y in run])], trunk
    # What says that it is knitted is the one line across the chest.
    neck, row = circle_arc(8, 1, 3, 165.5, 14.5), slit((2.5, 8.25), (5, 6.75), (8, 8.75), (11, 6.75), (13.5, 8.25))
    add('sweater', 'square', *coat([neck[0], (2.5, 2.75)], [1.25]), curve(0, neck), row,
        solid=(('B', 0, 4, both([(4.75, 1), (1.9, 2.25), *hem])), ('Q', 0, 0, circle_arc(8, 1, 2.25, 0, 360)), row, *arms))
    # The hood is an arch that comes to a V under the chin; as a ring it was a diver's helmet. The pocket is that of `apron`, shorter, for it
    # stands between two arms.
    hood, pouch = curve(0, belt((8, 3.25, 1.5), (9.5, 5, 2), (8, 7.5, 1), (6.5, 5, 2))), slit((7.25, 11.25), (8.75, 11.25))
    add('hoodie', 'square', hood, *coat([(4.5, 5.25), (2.6, 5.75)], [1.25]), pouch,
        solid=(hood, ('B', 0, 4, [(8, 8.5), *both([(5.1, 6.4), (4.5, 5), (2.1, 5.25), *hem])]), *arms, pouch))
    # The lapels are its upper edge, so the tie hangs in open white. With a line from shoulder to shoulder over it, it was an envelope.
    tie = lambda foot: plates(0, round_((8, 1.75, .75), (8, foot-1, 1)))
    front = [(7.5, 15), (7.5, 9.5), (4.5, 1.25), (3, 1.25), (1.5, 3.25), *hem]
    add('suit', 'square', *coat([(8, 10.75), (4, 1.75), (2.25, 3.5)], [.75, 1.5]), slit((8, 10.75), (8, 14.25)), *tie(5.5),
        solid=(*[('B', 0, 4, half) for half in (front, [(16-x, y) for x, y in front])], *arms, *tie(6.5)))


def lower(add):
    flare = ease(solid(chain(line((4, 1), polar(8, -1, 16, 116)), circle_arc(8, -1, 16, 116, 64), line(polar(8, -1, 16, 64), (12, 1)), line((12, 1), (4, 1)), closed=True)), 1)
    lines = slit((4, 4.75), (12, 4.75)), slit((6.5, 8.5), (5.5, 14)), slit((9.5, 8.5), (10.5, 14))
    add('skirt', 'square', wall(0, flare), *lines, solid=(*plates(0, flare), *lines))
    legs = both([(4.25, 4), (4, 7.75), (2.25, 8.5), (1.75, 15), (7, 15), (7.5, 11.25)])
    add('overalls', 'upright', ('B', 0, 4, legs), pen((5.75, 4.5), (5, 1.75)), pen((10.25, 4.5), (11, 1.75)))
    # The straps are its sides run on, as those of `dress` are, and the neck ends in the middle of them.
    half, neck = [(5.5, 8.5), (3.9, 11.6), (7, 14.25)], curve(0, circle_arc(8, 2, 4.5, 44, 136))
    side = bend(both([(4.75, 1.75), (4.75, 5.5), *half]), [0, 2, 2, .75, .75, .75, .75, 2, 2, 0])
    add('swimsuit', 'upright', side, neck, solid=(side, neck, ('B', 0, 0, both([(4.75, 6), *half]))))


def feet(add):
    # A pair from above, and one of the other kind: two of those close under a bold pen. Wide at the toes and narrow at the heel: as wide all
    # the way, they were two capsules.
    pair = [m for x in (4.25, 11.75) for m in shell(0, round_((x, 4.25, 3.25), (x, 12.75, 2.25)))]
    add('sandal', 'square', *pair, *plates(0, *[box(x-2.5, 4.75, x+2.5, 8.25, .25) for x in (4.25, 11.75)]),
        solid=(*pair, *[slit((x-3, y), (x+3, y)) for x in (4.25, 11.75) for y in (4.25, 8.75)]))
    sole = round_((8, 5.25, 4.25), (8, 12, 3))
    add('flip-flop', 'narrow', wall(0, sole), bend([(5.1, 8.5), (8, 4.75), (10.9, 8.5)], [0, .5, 0]), solid=plates(0, *engraved(sole, bend([(2, 12.5), (8, 4.75), (14, 12.5)], [0, .5, 0]))),
        soft=True)


def pebble(left, right, top, low):
    """A flat round thing: a circle at either end, and a wide one over and one under them that both run into. And the middle of the one under."""
    up, down = [[circle_circle_intersect(left[:2], r-left[2], right[:2], r-right[2], s)[0] for s in (1, -1)] for r in (top, low)]
    above, below = max(up, key=lambda p: p[1]), min(down, key=lambda p: p[1])
    return round_(left, (*above, top), right, (*below, low)), below


def head(add):
    # Pulled down over one ear. The band is a mass and low: with white in it, the thing was a mushroom. In the solid it is as thick all along and
    # runs beside the edge of the cap: what the gap left of the same band was a splinter.
    (puff, middle), stalk = pebble((4.5, 8.75, 3.5), (11.75, 6.5, 2.75), 7.5, 12), pen((8.55, 3), (8.2, 1.6))
    band = turn(box(5, 6, 12.25, 13.25, [.25, .25, 1, 1]), -10, (8, 9))
    add('beret', 'square', wall(0, puff), *plates(0, *apart(ease(cut(band, grow(puff, -.75))))), stalk,
        solid=(*plates(0, puff, ribbon(circle_arc(*middle, 14, 88, 62), 2)), stalk), body=shell(0, puff))
    add('hair-clip', 'square', *shell(0, round_((5, 11, 4), (13.25, 2.75, 1.75))), slit((5, 11), (9.5, 6.5)))


def jewels(add):
    # A pair as it hangs on its card: seen from one side, so both hooks bend the same way.
    hung = lambda x: [curve(0, line((x, 8), (x, 3.75)), circle_arc(x-2, 3.75, 2, 0, -150)), *shell(0, drop(x, 11.75, 3, 6.5))]
    add('earrings', 'square', *hung(4.75), *hung(11.75))
    # A cord, and five beads on the side that is seen, all alike and as far apart as plates are.
    beads = [polar(8, 8, 5.5, 90+42.5*i) for i in range(-2, 3)]
    add('bracelet', 'disc', curve(0, circle_arc(8, 8, 5.5, 175, 365)), *[m for p in beads for m in dot(*p, 1.5, 0)])


def care(add):
    # All sticks meet on the pin, and the guards run on under it into the hand: without that it was a slice of pizza. An arc between them,
    # where the paper ends, made an eye of it at 16 px.
    pin, R, folds, grip = (8, 11.25), 7, (246, 294), pen((8, 11.25), (8, 14))
    leaf = ease(solid(chain(line(pin, polar(*pin, R, 200)), circle_arc(*pin, R, 200, 340), line(polar(*pin, R, 340), pin), closed=True)), .75)
    add('hand-fan', 'square', wall(0, grow(leaf, .75)), *[pen(pin, polar(*pin, R, a)) for a in folds], grip, pivots=[(8, 14)],
        solid=(*plates(0, grow(leaf, .75)), *[slit(polar(*pin, 2.5, a), polar(*pin, R, a)) for a in folds], grip))
    glass, cap = ('B', 0, 11, [(3, 8), (13, 8), (13, 15), (3, 15)]), poly([(6.25, 1), (9.75, 1), (10.25, 8.5), (5.75, 8.5)], [1, 1, .25, .25])
    add('nail-polish', 'upright', glass, *plates(0, cap), solid=(glass, *plates(0, *behind(cap, box(3, 8, 13, 15, 2.75)))))
    # It widens from the ferrule to its crown: with round flanks and a thin pen it was a magnifying glass.
    rise = 6.25-sqrt(4**2-2.5**2)
    tuft = turn(round_((8, 6.25, 6), (10.5, rise, 2), (9.25, 8, .5), (6.75, 8, .5), (5.5, rise, 2)), 45)
    hold = turn(poly([(6.25, 9.5), (9.75, 9.5), (9, 17.5), (7, 17.5)], [.5, .5, 1, 1]), 45)
    add('makeup-brush', 'square', *shell(1, tuft), *plates(0, hold), pivots=spin([(8, 16.5), (8, 8)], 45), solid=(*plates(1, tuft), *plates(0, hold)))
    # What is in the pot says what it is for: shut, it was a pan. The cream lies low and soft: with a tip it was a pie.
    pot, glass = box(1, 8.5, 15, 15, [.25, .25, 3.25, 3.25]), ('B', 0, (13, 0), [(1, 8.5), (15, 8.5), (15, 15), (1, 15)])
    fold, crown = (4.75, 8, 2.25), (9.75, 5.5, 2.5)
    cream = round_(fold, (*valley(fold[:2], fold[2], crown[:2], crown[2], 2.5, -1), -2.5), crown, (11.25, 7.75, 2.5), (12.75, 10, 1), (3.25, 10, 1))
    add('face-cream', 'square', glass, *rails(0, moored(cream, pot)), solid=(glass, *plates(0, *behind(cream, pot))))


def draw(add):
    upper(add)
    lower(add)
    feet(add)
    head(add)
    jewels(add)
    care(add)
