"""Things of the house, clothes and food: the second third of the fourth round."""
from math import atan2, degrees, sqrt

from icon_cut import AIR, PEN, apart, arc, bar, box, common, cut, disc, ease, grow, join, pen, plates, poly, rail, round_, shell, shift, solid
from icon_geom import chain, circle_arc, circle_line_tangent, fillet_chain, line, valley
from icon_parts import behind, bend, curve, drop, lean, marked, steady, wall, wisp


def house(add):
    # An upright glass with two straight glints: a round one with a curved glint is a crystal ball.
    glass, stand = box(3, 1, 13, 12.5, 5), [pen((8, 12), (8, 14.25)), pen((4.5, 14.25), (11.5, 14.25))]
    add('mirror', 'upright', *shell(1, glass), pen((6.5, 6.75), (8.5, 4.75), part=1), pen((8.25, 8.625), (9.625, 7.25), part=1), *stand, pivots=[(8, 14), (8, 6.75)],
        solid=(*plates(1, cut(glass, bar((5.75, 7.25), (8.5, 4.5)), bar((7.75, 9.25), (10.25, 6.75)))), *stand))

    # The rim runs on as the handle, one line at one height, and the pan hangs under it.
    rim, dish = bend([(1.75, 9.75), (14.25, 9.75)], [0, 0]), bend([(1.75, 9.75), (1.75, 13.25), (9.75, 13.25), (9.75, 9.75)], [0, 2.75, 2.75, 0])
    heat = [wisp(x, 4.75, i, a=40) for i, x in ((1, 3.75), (2, 7.75))]
    add('frying-pan', 'square', dish, rim, *heat, pivots=[(8, 13), (3.75, 9), (7.75, 9)], solid=(*plates(0, box(1, 9.75, 10.5, 14, [.25, .25, 3.5, 3.5])), rim, *heat))

    # A straight back, and one circle for the edge, from the heel to the tip.
    edge = circle_arc(-4.75, 8.75, 15, -42.8, 0)
    back = edge[0][0]
    blade = lean(ease(solid(chain(edge, line(edge[-1], (back, 8.75)), line((back, 8.75), edge[0]), closed=True)), .5))
    haft = lean(box(back, 9.75, back+2.75, 17, [.75, .75, 1.25, 1.25]))
    add('knife', 'diagonal', *shell(0, blade), *plates(0, haft), pivots=[(4, 12)], solid=plates(0, blade, haft))
    # Both are lines about their middle, so the wall at the back is one from the grip down to the sole.
    press = fillet_chain([(1.75, 11), (4.25, 6), (14.25, 6), (14.25, 11)], [.5, 3.5, .25, .5], True)
    hold, board = bend([(6.5, 6), (6.5, 1.75), (14.25, 1.75), (14.25, 6)], [0, 1.75, 1.75, 0], 1), bend([(1.75, 14.25), (14.25, 14.25)], [0, 0])
    whole = poly([(5.75, 1), (15, 1), (15, 11.75), (.54, 11.75), (3.79, 5.25), (5.75, 5.25)], [2.5, 2.5, 1.25, 1.25, 2.5, .25])
    add('iron', 'square', board, ('U', 1, 0, press), hold, pivots=[(8, 13), (8, 13)], solid=(board, *plates(1, cut(whole, box(7.25, 2.5, 13.5, 5.25, [1, 1, .25, .25])))))
    # The nozzle leaves the round of the fan on its tangents. The air says what it is: with a mark in the round it is the head of a bird. The
    # grip stands under the middle of the barrel, so that the round looks out behind it: right under the round it was the neck of a light bulb.
    barrel, grip = round_((4.75, 4.75, 3.75), (10, 2.75, .75), (10, 6.75, .75)), poly([(4, 6), (8.5, 6), (9.25, 15), (4.75, 15)], [0, 0, 1, 1])
    dryer, blown = ease(join(barrel, grip), .75), [bend([(12.5, y), (14.25, y)], [0, 0], 1) for y in (2.75, 6.75)]
    add('hair-dryer', 'square', *shell(0, dryer), *blown, pivots=[(6, 14), (11.5, 4.75)], solid=(*plates(0, dryer), *blown))
    flask = box(1.5, 6, 10.5, 15, [2.5, 2.5, 1.5, 1.5])
    pump = [bend([(6, 1.75), (6, 6.5)], [0, 0]), bend([(3.5, 1.75), (13.25, 1.75), (13.25, 4)], [0, 1.25, 0])]
    bead = steady(1, drop(13.25, 9.25, 1.25, 7))  # it falls from the spout
    add('soap', 'upright', *shell(0, flask), *pump, *bead, pivots=[(6, 15), (13.25, 5)], solid=(*plates(0, flask), *pump, *bead))
    # The sheet leaves the round of the roll on its tangent at the top and falls in front of it; its near edge is the side of the roll, run on
    # downwards. All of it is lines about their middle, so none of them looks out from under another.
    face, core = lens_box(4.5, 1, 3.5, 9.5), box(3.75, 4.25, 5.25, 7.25, .75)
    sheet = 'U', 0, 0, fillet_chain([(4.5, 1.75), (14.25, 1.75), (14.25, 14.25), (7.25, 14.25), (7.25, 7)], [0, 3, .5, .5, 0])
    fall = poly([(4.5, 1), (15, 1), (15, 15), (6.5, 15), (6.5, 6)], [0, 3.75, 1.25, 1.25, 0])
    add('toilet-paper', 'square', wall(0, face), *steady(0, core), sheet, solid=plates(0, cut(face, grow(core, .25)), *behind(fall, face)))
    case = poly([(4.75, 2), (14.25, 2), (15, 15), (10.25, 15), (9, 7.5), (4.75, 7.5)], [1.25, 1.25, 1, 1, .5, 1])
    add('drill', 'square', *shell(0, case), pen((1.75, 4.75), (5, 4.75)), pivots=[(11, 14)], solid=(*plates(0, cut(case, bar((7.5, 4.75), (11.5, 4.75)))), pen((1.75, 4.75), (5, 4.75))))
    # One circle over the head and a flatter one under it, so that it is widest on the haft and runs out into two round ends.
    left, right = [(x, 11-sqrt(10.25**2-5.75**2)) for x in (2.25, 13.75)]
    pick = round_((*left, .75), (8, 11, 11), (*right, .75), (*valley(left, .75, right, .75, 21.25), -21.25))
    tool = ease(join(pick, box(7.25, 2, 8.75, 15, [0, 0, .75, .75])), .5)
    add('pickaxe', 'diagonal', *plates(0, shift(lean(tool), -1.75, 1.75)), pivots=[(2.5, 13.5)])
    chest, clasp = box(1, 5, 15, 14, 1.5), box(6.75, 7.75, 9.25, 11.25, .5)
    handle = bend([(5, 5.5), (5, 2.25), (11, 2.25), (11, 5.5)], [0, 1.25, 1.25, 0])
    add('toolbox', 'square', *shell(0, chest), handle, pen((2, 9.5), (14, 9.5)), *plates(0, clasp), solid=(*plates(0, *apart(ease(cut(chest, bar((0, 9.5), (6.5, 9.5), AIR, False), bar((9.5, 9.5), (16, 9.5), AIR, False), box(5.75, 6.75, 10.25, 12.25, .5))))), *plates(0, clasp), handle), pivots=[(8, 2.25)])

    # One circle, a hollow on each side that carries it up into the lip, and straight sides down to a foot: standing flat it is a sack.
    x, y = max(valley((10.75, 1.75), .75, (8, 8.5), 5, 2.5, s) for s in (1, -1))
    vase = round_((10.75, 1.75, .75), (x, y, -2.5), (8, 8.5, 5), (10, 13.75, 1.25), (6, 13.75, 1.25), (8, 8.5, 5), (16-x, y, -2.5), (5.25, 1.75, .75))
    add('vase', 'upright', *shell(0, vase), solid=plates(0, vase))

    # The handle runs into the circle on its tangent, and the hood is a quarter of the same circle.
    hub, bend_ = (9.25, 6.5), (3.5, 2.75)
    low = max((circle_line_tangent(hub, 4.75, bend_, s) for s in (1, -1)), key=lambda p: p[1])
    push, wheels = fillet_chain([(1.75, 2.75), bend_, low], [0, 1, 0]), plates(1, disc(6.25, 13.75, 1.25), disc(12.25, 13.75, 1.25))
    round_side = circle_arc(*hub, 4.75, degrees(atan2(low[1]-6.5, low[0]-9.25)), -90)
    add('stroller', 'square', ('U', 0, 0, push), ('U', 0, 0, round_side), bend([(9.25, 1.875), hub, (3.75+3.75*(low[0]-3.5)/(low[1]-2.75), 6.5)], [0, .75, 0]), *wheels, pivots=[(8, 14), (9.25, 13.75)],
        solid=(('U', 0, 0, push), *plates(0, ease(cut(disc(*hub, 5.5), box(0, 0, 8.5, 5.75, 0)), .5)), *wheels))
    # The case is a line about its middle, as the tape is, so the two are one at the foot at every pen.
    reel, tape = box(1, 2.5, 11.5, 13, 3), [(7.75, 12.25), (14.25, 12.25), (14.25, 14.25)]
    case = 'U', 0, 0, rail(grow(reel, -PEN/2)[0], True)
    add('tape-measure', 'square', case, *plates(0, disc(6.25, 7.75, 1.75)), bend(tape, [0, .25, 0], 1), pivots=[(8, 8), (8, 12.25)], solid=(case, *plates(0, cut(grow(reel, -PEN/2), disc(6.25, 7.75, 1.75))), bend(tape, [0, .25, 0], 1)))


def lens_box(x, top, half_width, height):
    """A capsule on end: the near face of a roll."""
    return box(x-half_width, top, x+half_width, top+height, half_width)


def clothes(add):
    trunks = poly([(2.25, 2), (13.75, 2), (15.25, 14), (9.5, 14), (8.5, 9.5), (7.5, 9.5), (6.5, 14), (.75, 14)], [1, 1, 1, 1, .5, .5, 1, 1])
    add('shorts', 'square', wall(0, trunks), curve(0, line((2.75, 5.5), (13.25, 5.5))), solid=plates(0, *apart(ease(cut(trunks, bar((0, 5.25), (16, 5.25)))))))
    # Light runs over the one glass and then over the other.
    glints = [('G', i, 0, [(x, 9.25), (x+2.25, 6.75)]) for i, x in ((1, 2.75), (2, 11))]
    add('sunglasses', 'strip', *plates(0, poly([(1, 5), (15, 5), (15, 11), (8.75, 11), (8.75, 6.75), (7.25, 6.75), (7.25, 11), (1, 11)], [.75, .75, 2.75, 2.75, .5, .5, 2.75, 2.75])),
        *glints, hidden=(1, 2), pivots=[(8, 8)]*3, dark=True)


def food(add):
    lemon = lean(ease(join(disc(8, 8, 6.5), round_((8, 0, 1), (8, 6, 4.5)), round_((8, 16, 1), (8, 10, 4.5))), .75))
    marked(add, 'lemon', 'diagonal', lemon, arc(8, 8, 3.25, 180, 270))
    # Rows of kernels in a husk that comes up both sides to a point.
    def husk(y, r, foot, bow):
        rise = foot-5
        off = sqrt(bow*bow-rise*rise)
        return ease(cut(disc(8, y, r), common(disc(8-off, 5, bow), disc(8+off, 5, bow))), .25)

    def kernels(leaf):
        rows = join(bar((8, 0), (8, 16), AIR, False), join(bar((0, 4.5), (16, 4.5), AIR, False), bar((0, 7.5), (16, 7.5), AIR, False)))
        return apart(ease(cut(box(4.5, 1, 11.5, 14, 3.5), rows, grow(leaf)), .25))
    # Three circles and a wide hollow between each two. Tight ones were dents.
    lobes = (6.25, 6, 5), (11.25, 9.25, 3.75), (5.75, 11.25, 3.75)
    white = round_(*[w for a, b in zip(lobes, lobes[1:]+lobes[:1]) for w in (a, (*valley(a[:2], a[2], b[:2], b[2], 3, -1), -3))])
    marked(add, 'fried-egg', 'square', white, disc(7.5, 8, 2.25))
    onigiri, nori = poly([(8, -1.75), (17.75, 14.5), (-1.75, 14.5)], 3.5), box(5.75, 9, 10.25, 14.25, [.5, .5, .25, .25])
    band = cut(box(4.75, 8, 11.25, 18, 0), box(5.75, 9, 10.25, 19, 0))
    add('onigiri', 'square', *shell(0, onigiri), *plates(0, nori), solid=plates(0, *apart(ease(cut(onigiri, band)))), soft=True)


def draw(add):
    house(add)
    clothes(add)
    food(add)
