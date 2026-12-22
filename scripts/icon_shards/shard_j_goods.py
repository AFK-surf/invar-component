"""Things of the house, clothes and food: the second third of the fourth round."""
from math import sqrt

from icon_cut import AIR, apart, arc, bar, box, common, cut, disc, ease, grow, join, pen, plates, poly, rail, rails, round_, shell, shift, trim
from icon_geom import chain, circle_arc, fillet_chain

from .shard_e_world import bend
from .shard_g_tools import marked
from .shard_h_life import lean


def house(add):
    glass = disc(8, 6.5, 5.5)
    add('mirror', 'upright', *shell(0, glass), *plates(1, arc(8, 6.5, 2.25, 180, 270)), pen((8, 12), (8, 14.25)), pen((4.5, 14.25), (11.5, 14.25)), pivots=[(8, 14), (8, 6.5)],
        solid=(*plates(0, cut(glass, arc(8, 6.5, 3, 190, 260))), pen((8, 12), (8, 14.25)), pen((4.5, 14.25), (11.5, 14.25))))

    dish, haft = box(1, 8, 10.75, 13.5, [.25, .25, 3, 3]), pen((10.5, 8.75), (14.25, 8.75))
    heat = [('U', 1, 0, circle_arc(x-1.5, 4.5, 1.5, -60, 0)+circle_arc(x+1.5, 4.5, 1.5, 180, 120)[1:]) for x in (3.75, 8)]
    add('frying-pan', 'square', *shell(0, dish), haft, *heat, pivots=[(8, 13), (6, 7)], solid=(*plates(0, dish), haft, *heat))

    blade, haft = lean(poly([(6.25, -1.5), (10.5, 3.5), (10.5, 9), (6.25, 9)], [.5, 4, .25, .25])), lean(box(6.25, 10, 9.25, 17.25, [.25, .25, 1.25, 1.25]))
    add('knife', 'diagonal', *shell(0, blade), *plates(1, haft), pivots=[(4, 12), (4, 12)], solid=(*plates(0, blade), *plates(1, haft)))
    press, hold = poly([(1.25, 11.75), (3.75, 6), (15, 6), (15, 11.75)], [.75, 3, .25, .75]), bend([(6, 6.75), (6, 2.5), (14.25, 2.5), (14.25, 6.5)], [0, 1.5, 1.5, 0])
    add('iron', 'square', *shell(0, press), hold, pen((1.75, 13.75), (14.25, 13.75), part=1), pivots=[(8, 13), (8, 13)], solid=(*plates(0, press), hold, pen((1.75, 13.75), (14.25, 13.75), part=1)))
    dryer = ease(join(disc(5.75, 5.75, 4.75), poly([(5.75, 2), (15, 3), (15, 8.5), (5.75, 9.5)], [0, .75, .75, 0]), poly([(4, 8), (8.75, 8), (9.25, 15), (4.75, 15)], [0, 0, 1, 1])), .75)
    add('hair-dryer', 'square', *shell(0, dryer), *plates(0, disc(5.75, 5.75, 1.25)), solid=plates(0, cut(dryer, disc(5.75, 5.75, 1.5))))
    flask = box(1.5, 6, 10.5, 15, [2.5, 2.5, 1.5, 1.5])
    pump = [pen((6, 1.75), (6, 6)), bend([(3.5, 1.75), (13.25, 1.75), (13.25, 4)], [0, 1, 0])]
    bead = plates(2, round_((13.25, 7, .5), (13.25, 9.25, 1.25)))  # it falls from the spout
    add('soap', 'upright', *shell(0, flask), *[(k, 1, s, p) for k, _, s, p in pump], *bead, pivots=[(6, 15), (6, 7), (13.25, 9)], solid=(*plates(0, cut(flask, bar((3.75, 10.5), (8.25, 10.5)))), *[(k, 1, s, p) for k, _, s, p in pump], *bead))
    # The sheet leaves the roll on its tangent: both ends run on inside the round wall.
    sheet = fillet_chain([(4.25, 1.75), (14.25, 1.75), (14.25, 14.25), (8.5, 14.25), (8.5, 10.25), (4.25, 10.25)], [0, 4, .5, .5, .5, 0])
    core, tail = lens_box(4.25, 1, 3.25, 10), rails(0, [chain(circle_arc(4.25, 4.25, 2.5, 225, 270), sheet, circle_arc(4.25, 7.75, 2.5, 90, 135))])
    add('toilet-paper', 'square', *shell(0, core), *plates(0, disc(4.25, 6, .75)), *tail, solid=(*plates(0, cut(core, disc(4.25, 6, 1))), *tail))
    case = poly([(4.75, 2), (14.25, 2), (15, 15), (10.25, 15), (9, 7.5), (4.75, 7.5)], [1.25, 1.25, 1, 1, .5, 1])
    add('drill', 'square', *shell(0, case), pen((1.75, 4.75), (5, 4.75), part=1), pivots=[(11, 14), (3, 4.75)], solid=(*plates(0, cut(case, bar((7.5, 4.75), (11.5, 4.75)))), pen((1.75, 4.75), (5, 4.75), part=1)))
    pick = ease(cut(disc(8, 11, 11), disc(8, 14, 11.5)), .25)
    pick = ease(common(pick, box(1, -1, 15, 8, 0)), .25)
    add('pickaxe', 'diagonal', *plates(0, shift(lean(ease(join(pick, box(7.25, 2, 8.75, 15.5, [0, 0, .75, .75])), .25)), -1, 1)))
    chest, clasp = box(1, 5, 15, 14, 1.5), box(6.75, 7.75, 9.25, 11.25, .5)
    handle = bend([(5, 5.5), (5, 2.25), (11, 2.25), (11, 5.5)], [0, 1.25, 1.25, 0])
    add('toolbox', 'square', *shell(0, chest), handle, pen((2, 9.5), (14, 9.5)), *plates(0, clasp), solid=(*plates(0, *apart(ease(cut(chest, bar((0, 9.5), (6.5, 9.5), AIR, False), bar((9.5, 9.5), (16, 9.5), AIR, False), box(5.75, 6.75, 10.25, 12.25, .5))))), *plates(0, clasp), handle))

    pot = ease(join(disc(8, 9.75, 5), box(5.5, 0, 10.5, 7, 1), box(5, 13, 11, 15, [0, 0, 1, 1])), .75)
    vase = ease(cut(pot, box(0, -1, 16, 1.5, 0)), .25)
    # The neck is open towards the lip: its wall ends inside that line and adds nothing under it.
    wall = rails(0, trim(rail(grow(pot, -.75)[0], True), box(0, -1, 16, 2, 0)))
    add('vase', 'upright', *wall, pen((4.5, 1.75), (11.5, 1.75)), pen((4, 9.75), (12, 9.75)), solid=(*plates(0, *apart(ease(cut(vase, bar((0, 9.75), (16, 9.75)))))), pen((4.5, 1.75), (11.5, 1.75))))

    nest = ease(cut(disc(9, 6.5, 5.5), box(0, 0, 9, 6.5, 0)), .5)
    push = bend([(1.75, 3), (3, 3), (4.25, 6.75)], [0, .75, 0])
    add('stroller', 'square', *shell(0, nest), push, *plates(1, disc(6, 13.75, 1.25), disc(12, 13.75, 1.25)), pivots=[(8, 14), (9, 13.75)], solid=(*plates(0, nest), push, *plates(1, disc(6, 13.75, 1.25), disc(12, 13.75, 1.25))))
    reel = box(1, 2.5, 11.5, 13, 3)
    add('tape-measure', 'square', *shell(0, reel), *plates(1, disc(6.25, 7.75, 1.75)), pen((7.75, 12.25), (14.25, 12.25)), pen((14.25, 12.25), (14.25, 14.25)), pivots=[(8, 8), (6.25, 7.75)], solid=(*plates(0, cut(reel, disc(6.25, 7.75, 1.75))), *plates(1), pen((8.25, 12.25), (14.25, 12.25)), pen((14.25, 12.25), (14.25, 14.25))))


def half_down(x, brim, r):
    """The lower half of a circle, its two corners left hard."""
    return common(disc(x, brim, r), box(x-r-1, brim, x+r+1, brim+r+1, 0))


def lens_box(x, top, half_width, height):
    """A capsule on end: the near face of a roll."""
    return box(x-half_width, top, x+half_width, top+height, half_width)


def clothes(add):
    trunks = poly([(2.25, 2), (13.75, 2), (15.25, 13.5), (9.5, 13.5), (8, 8.5), (6.5, 13.5), (.75, 13.5)], [.75, .75, .75, .75, .5, .75, .75])
    add('shorts', 'square', *shell(0, trunks), *plates(0, ease(common(trunks, box(0, 0, 16, 4.75, 0)))), solid=plates(0, *apart(ease(cut(trunks, bar((0, 5.25), (16, 5.25)))))))
    add('sunglasses', 'strip', *plates(0, poly([(1, 5), (15, 5), (15, 11), (8.75, 11), (8.75, 6.75), (7.25, 6.75), (7.25, 11), (1, 11)], [.75, .75, 2.75, 2.75, .5, .5, 2.75, 2.75])))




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
    white = ease(join(disc(6.5, 6.25, 5.25), disc(10.5, 9.5, 4.5), disc(5.5, 11, 3)), 1)
    marked(add, 'fried-egg', 'square', white, disc(7.75, 7.75, 2.25))
    onigiri, nori = poly([(8, -1.75), (17.75, 14.5), (-1.75, 14.5)], 3.5), box(5.75, 9, 10.25, 14.25, [.5, .5, .25, .25])
    band = cut(box(4.75, 8, 11.25, 18, 0), box(5.75, 9, 10.25, 19, 0))
    add('onigiri', 'square', *shell(0, onigiri), *plates(0, nori), solid=plates(0, *apart(ease(cut(onigiri, band)))))


def draw(add):
    house(add)
    clothes(add)
    food(add)
