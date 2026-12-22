"""Things of the house, clothes and food: the second third of the fourth round."""
from math import cos, radians, sin, sqrt

from icon_cut import (AIR, PEN, apart, arc, bar, box, common, cut, disc, ease, grow, join, mirror, plates, poly, rails, ribbon, sill,
                      round_, shell, shift, turn)
from icon_geom import circle_arc, fillet_chain, polar

from .shard_e_world import bend, bowl, dome, ring
from .shard_f_things import yielding
from .shard_g_tools import marked
from .shard_h_life import half, lean, lens
from .shard_i_signs import pen


def house(add):
    feet = [pen((x, 12), (x, 14.25)) for x in (3.25, 12.75)]
    seat = poly([(1, 6.25), (5, 6.25), (5, 8.75), (11, 8.75), (11, 6.25), (15, 6.25), (15, 12.75), (1, 12.75)], [1.25, 1, 0, 0, 1, 1.25, 1.25, 1.25])
    back = bend([(3, 7), (3, 3), (13, 3), (13, 7)], [0, 2, 2, 0], 1)
    add('sofa', 'square', back, *plates(1, bar((8, 3.25), (8, 9.25))), *shell(0, ease(seat, .25)), *feet, pivots=[(8, 14), (8, 9)], solid=(*plates(1, *apart(ease(cut(box(2.25, 2.25, 13.75, 10, [2, 2, 0, 0]), grow(seat), bar((8, 0), (8, 16)))))), *plates(0, ease(seat, .25)), *feet))
    glass = disc(8, 6.5, 5.5)
    add('mirror', 'upright', *shell(0, glass), *plates(1, arc(8, 6.5, 2.75, 190, 260)), pen((8, 12), (8, 14.25)), pen((4.5, 14.25), (11.5, 14.25)), pivots=[(8, 14), (8, 6.5)],
        solid=(*plates(0, cut(glass, arc(8, 6.5, 3, 190, 260))), pen((8, 12), (8, 14.25)), pen((4.5, 14.25), (11.5, 14.25))))

    basin = ease(common(half_down(8, 7.75, 7), box(0, 7, 16, 13, 0)), .5)
    tap = bend([(8, 7.5), (8, 1.75), (11.25, 1.75), (11.25, 4)], [0, 1.5, 1.5, 0])
    add('sink', 'square', *shell(0, basin), tap, pen((8, 12.5), (8, 14.25)), pen((4.25, 5), (5.5, 5)), solid=(*plates(0, basin), tap, pen((8, 12.5), (8, 14.25)), pen((4.25, 5), (5.5, 5))))
    tank = box(2, 1, 6.5, 8, [1, 1, .25, .25])
    pan = ease(join(common(disc(8, 7.5, 6), box(2, 7.5, 16, 12, 0)), box(5, 11, 11, 15, 0)), .5)
    add('toilet', 'square', *shell(0, tank), *shell(0, pan), solid=(*plates(0, box(2, 1, 6.5, 6.5, [1, 1, .25, .25])), *plates(0, pan)))
    body = poly([(1, 3), (9.25, 3), (10.75, 12.25), (2.75, 12.25), (3.5, 6.5)], [.5, .5, .5, .5, 1.5])
    grip = bend([(9.75, 4.25), (14.25, 4.25), (14.25, 10), (10.5, 10)], [0, 2, 2, 0])
    add('kettle', 'square', *shell(0, body), grip, pen((2, 14.25), (11.5, 14.25)), solid=(*plates(0, body), grip, pen((2, 14.25), (11.5, 14.25))))
    dish, haft = box(1, 8, 10.75, 13.5, [.25, .25, 3, 3]), pen((10.5, 8.75), (14.25, 8.75))
    heat = [('U', 1, 0, circle_arc(x-1.5, 4.5, 1.5, -60, 0)+circle_arc(x+1.5, 4.5, 1.5, 180, 120)[1:]) for x in (3.75, 8)]
    add('frying-pan', 'square', *shell(0, dish), haft, *heat, pivots=[(8, 13), (6, 7)], solid=(*plates(0, dish), haft, *heat))
    wire = lean(round_((8, 3.25, 3.25), (8, 9.75, .75)))
    add('whisk', 'diagonal', *shell(1, wire), *plates(1, lean(bar((8, .75), (8, 9.75)))), *plates(0, lean(box(6.75, 11.25, 9.25, 17, 1.25))), pivots=[(3, 13), (3, 13)],
        solid=(*plates(1, ease(cut(wire, lean(bar((8, 1.75), (8, 7.5)))), .25)), *plates(0, lean(box(6.75, 11.25, 9.25, 17, 1.25)))))

    blade, haft = lean(poly([(6.25, -1.5), (10.5, 3.5), (10.5, 9), (6.25, 9)], [.5, 4, .25, .25])), lean(box(6.25, 10, 9.25, 17.25, [.25, .25, 1.25, 1.25]))
    add('knife', 'diagonal', *shell(0, blade), *plates(1, haft), pivots=[(4, 12), (4, 12)], solid=(*plates(0, blade), *plates(1, haft)))
    press, hold = poly([(1.25, 11.75), (3.75, 6), (15, 6), (15, 11.75)], [.75, 3, 1, .75]), bend([(6, 6.75), (6, 2.5), (14.25, 2.5), (14.25, 6.5)], [0, 1.5, 1.5, 0])
    add('iron', 'square', *shell(0, press), hold, pen((1.75, 13.75), (14.25, 13.75), part=1), pivots=[(8, 13), (8, 13)], solid=(*plates(0, press), hold, pen((1.75, 13.75), (14.25, 13.75), part=1)))
    drum = ease(join(disc(6.75, 5.75, 4.5), poly([(6.75, 2.5), (15, 3.25), (15, 8.25), (6.75, 9)], [0, .5, .5, 0])), .5)
    add('hair-dryer', 'square', *shell(0, drum), *plates(1, disc(6.75, 5.75, 1.5)), bend([(5.5, 10), (7, 14.25), (9.25, 14.25)], [0, .75, 0]), pivots=[(6, 14), (6, 14)], solid=(*plates(0, cut(drum, disc(6.75, 5.75, 1.5))), *plates(1), bend([(5.5, 10), (7, 14.25), (9.25, 14.25)], [0, .75, 0])))
    fine = [pen((x, 7), (x, 12.25)) for x in (1.75, 4.875, 8, 11.125, 14.25)]
    grip = box(1, 3, 15, 7.25, [1.75, 1.75, .5, .5])
    add('comb', 'strip', *shell(0, grip), *fine, solid=(*plates(0, grip), *fine))
    flask = box(2, 6, 11.5, 15, [2.5, 2.5, 1.5, 1.5])
    pump = [pen((6.75, 1.75), (6.75, 6)), bend([(4.25, 1.75), (11, 1.75), (11, 3.75)], [0, 1, 0])]
    add('soap', 'upright', *shell(0, flask), *[(k, 1, s, p) for k, _, s, p in pump], *plates(2, round_((13.75, 5.25, .25), (13.75, 7.25, 1))), pivots=[(7, 15), (7, 7), (14, 7)], solid=(*plates(0, cut(flask, bar((4.5, 10.5), (9, 10.5)))), *[(k, 1, s, p) for k, _, s, p in pump], *plates(2, round_((13.75, 5.25, .25), (13.75, 7.25, 1)))))
    core, tail = lens_box(4.25, 1, 3.25, 10), rails(0, [fillet_chain([(4.25, 1.75), (14.25, 1.75), (14.25, 14.25), (8.5, 14.25), (8.5, 10.25), (4.25, 10.25)], [0, 4, .5, .5, .5, 0])])
    add('toilet-paper', 'square', *shell(0, core), *plates(0, bar((4.25, 5), (4.25, 7))), *tail, solid=(*plates(0, cut(core, disc(4.25, 6, 1))), *tail))
    brush_ = shift(lean(box(5.75, .5, 7.75, 16.75, [.5, .5, 1, 1])), 0, .25)
    hairs = [shift(lean(box(8.75, y, 11, y+1.25, .25)), 0, .25) for y in (.5, 2.5, 4.5)]
    add('toothbrush', 'diagonal', *plates(0, brush_), *plates(1, *hairs), pivots=[(3, 13), (11, 5)])
    blades, haft = box(1.75, 1, 14.25, 6.5, [1.5, 1.5, .5, .5]), ease(join(poly([(5.5, 7.5), (10.5, 7.5), (9, 10), (7, 10)], 0), box(6.75, 8, 9.25, 15, [0, 0, 1.25, 1.25])))
    add('razor', 'upright', *shell(1, blades), *plates(1, bar((4, 3.75), (12, 3.75))), *plates(0, haft), pivots=[(8, 15), (8, 4)], solid=(*plates(1, cut(blades, bar((4, 3.75), (12, 3.75)))), *plates(0, haft)))
    case = ease(join(box(4.75, 2, 14.25, 7.5, [1.25, 1.25, .5, 1]), poly([(8.5, 6), (13, 6), (14.25, 15), (9.25, 15)], [0, 0, 1, 1])), .5)
    add('drill', 'square', *shell(0, case), pen((1.75, 4.75), (5, 4.75), part=1), pivots=[(11, 14), (3, 4.75)], solid=(*plates(0, cut(case, bar((7.25, 4.75), (11.25, 4.75)))), pen((1.75, 4.75), (5, 4.75), part=1)))
    pick = ease(cut(disc(8, 11, 11), disc(8, 14, 11.5)), .25)
    pick = ease(common(pick, box(1, -1, 15, 8, 0)), .25)
    add('pickaxe', 'diagonal', *plates(0, shift(lean(ease(join(pick, box(7.25, 2, 8.75, 15.5, [0, 0, .75, .75])), .25)), -1, 1)))
    chest, clasp = box(1, 5, 15, 14, 1.5), box(6.75, 7.75, 9.25, 11.25, .5)
    handle = bend([(5, 5.5), (5, 2.25), (11, 2.25), (11, 5.5)], [0, 1.25, 1.25, 0])
    seam = ease(join(bar((1.5, 9.5), (14.5, 9.5), AIR, False), clasp), .25)
    add('toolbox', 'square', *shell(0, chest), handle, *plates(0, seam), solid=(*plates(0, *apart(ease(cut(chest, bar((0, 9.5), (6.5, 9.5), AIR, False), bar((9.5, 9.5), (16, 9.5), AIR, False), box(5.75, 6.75, 10.25, 12.25, .5))))), *plates(0, clasp), handle))

    vase = ease(join(disc(8, 9.75, 5), box(5.5, 1.5, 10.5, 7, 0), box(5, 13, 11, 15, 0)), .75)
    add('vase', 'upright', *shell(0, vase), pen((4.5, 1.75), (11.5, 1.75)), *plates(0, bar((4.25, 9.75), (11.75, 9.75))), solid=(*plates(0, *apart(ease(cut(vase, bar((0, 9.75), (16, 9.75)))))), pen((4.5, 1.75), (11.5, 1.75))))
    cup = poly([(3.5, 1), (12.5, 1), (11, 10), (5, 10)], [.75, .75, .5, .5])
    add('blender', 'upright', *shell(0, cup), *plates(0, bar((8.75, 4), (11.5, 4)), bar((8.5, 6.75), (11, 6.75)), box(3.5, 11, 12.5, 15, [.75, .75, 1, 1])), solid=plates(0, cut(cup, bar((7.75, 4), (10, 4)), bar((7.75, 6.75), (9.5, 6.75))), cut(box(3.5, 11, 12.5, 15, [.75, .75, 1, 1]), disc(8, 13, .75))))

    add('vacuum', 'square', *shell(0, ease(half(5.75, 13.5, 4.75), .75)), *plates(1, disc(5.75, 11.25, 1)), bend([(5.75, 9), (5.75, 2.25), (10.5, 2.25), (13, 13.25)], [0, 2.5, 2, 0]), pen((11.25, 14.25), (14.25, 14.25)), pivots=[(8, 14), (5.75, 11.25)],
        solid=(*plates(0, cut(ease(half(5.75, 13.5, 4.75), .75), disc(5.75, 11.25, 1))), *plates(1), bend([(5.75, 9), (5.75, 2.25), (10.5, 2.25), (13, 13.25)], [0, 2.5, 2, 0]), pen((11.25, 14.25), (14.25, 14.25))))
    stove, door = box(1.5, 1, 14.5, 15, 2), box(4, 7.25, 12, 12.5, .75)
    dials = [disc(x, 4.25, .75) for x in (4.75, 8, 11.25)]
    add('oven', 'square', *shell(0, stove), *plates(1, sill(door), *dials), solid=(*plates(0, cut(stove, door, *dials)), *plates(1)))
    bottle = box(3.75, 7.5, 12.25, 15, [1, 1, 2, 2])
    teat = ease(join(disc(8, 2.25, 1.25), round_((8, 2.5, .75), (8, 4.5, 1.75)), box(4, 4.75, 12, 6.5, .5)), .25)
    add('baby-bottle', 'upright', *plates(1, teat), *shell(0, bottle), *plates(0, bar((8.25, 10), (11.75, 10)), bar((8.25, 12.25), (11.75, 12.25))), pivots=[(8, 15), (8, 15)], solid=(*plates(1, teat), *plates(0, cut(bottle, bar((8, 10), (10.5, 10)), bar((8, 12.25), (10.5, 12.25))))))
    nest = ease(cut(disc(9, 6.5, 5.5), box(0, 0, 9, 6.5, 0)), .5)
    add('stroller', 'square', *shell(0, nest), bend([(1.75, 3), (2.75, 3), (4, 7.5)], [0, .75, 0]), *plates(1, disc(6, 13.75, 1.25), disc(12, 13.75, 1.25)), pivots=[(8, 14), (9, 13.75)], solid=(*plates(0, nest), bend([(1.75, 3), (2.75, 3), (4, 7.5)], [0, .75, 0]), *plates(1, disc(6, 13.75, 1.25), disc(12, 13.75, 1.25))))
    slats = [pen((3.5, y), (12.5, y)) for y in (5.25, 8.25, 11.25)]
    add('blinds', 'square', pen((1.75, 2.25), (14.25, 2.25)), *slats, pen((10.75, 11.25), (10.75, 14.25)), pivots=[(8, 2)])
    reel = box(1, 2.5, 11.5, 13, 3)
    add('tape-measure', 'square', *shell(0, reel), *plates(1, disc(6.25, 7.75, 1.75)), pen((9, 12.25), (14.25, 12.25)), pen((14.25, 12.25), (14.25, 14.25)), pivots=[(8, 8), (6.25, 7.75)], solid=(*plates(0, cut(reel, disc(6.25, 7.75, 1.75))), *plates(1), pen((9, 12.25), (14.25, 12.25)), pen((14.25, 12.25), (14.25, 14.25))))


def half_down(x, brim, r):
    """The lower half of a circle, its two corners left hard."""
    return common(disc(x, brim, r), box(x-r-1, brim, x+r+1, brim+r+1, 0))


def lens_box(x, top, half_width, height):
    """A capsule on end: the near face of a roll."""
    return box(x-half_width, top, x+half_width, top+height, half_width)


def clothes(add):
    trunks = poly([(2.25, 2), (13.75, 2), (15.25, 13.5), (9.5, 13.5), (8, 8.5), (6.5, 13.5), (.75, 13.5)], [.75, .75, .75, .75, .5, .75, .75])
    add('shorts', 'square', *shell(0, trunks), *plates(0, bar((2.5, 5), (13.5, 5))), solid=plates(0, *apart(ease(cut(trunks, bar((0, 5.25), (16, 5.25)))))))
    buckle, ends = box(4.75, 3.5, 11.25, 12.5, 1.5), [box(1, 5.5, 3.75, 10.5, [1, .25, .25, 1]), box(12.25, 5.5, 15, 10.5, [.25, 1, 1, .25])]
    add('belt', 'strip', *plates(0, *ends), *shell(1, buckle), pen((8, 8), (10.5, 8), part=1), pivots=[(8, 8), (8, 8)],
        solid=(*plates(0, *ends), *plates(1, cut(buckle, box(7, 6, 9, 10, .5)))))
    heel = poly([(1, 2), (4.5, 2), (9, 9.25), (13.75, 10.25), (15.25, 13.75), (9, 13.75), (3.75, 8.5), (3.25, 14.25), (1.5, 14.25)], [.75, .75, 2.5, 1.5, .75, 1.5, .75, .5, .5])
    shoe = poly([(1, 2), (4.5, 2), (8.5, 7.75), (13.5, 9), (15.25, 13.75), (9.5, 13.75), (4.25, 9), (1, 7)], [.75, .75, 2.5, 1.5, .75, 1.5, 1.5, .25])
    add('high-heel', 'square', *shell(0, shoe), pen((1.75, 5), (1.75, 13)), solid=plates(0, heel))
    boot = poly([(3.5, 1), (10, 1), (10, 7.5), (15, 9.5), (15, 14.5), (2.5, 14.5), (3.5, 8)], [.75, .75, 1.5, 2, 1, 1, 1])
    add('boot', 'square', *shell(0, boot), *plates(0, bar((3, 11.75), (14.5, 11.75))), solid=plates(0, *apart(ease(cut(boot, bar((0, 11.75), (16, 11.75)))))))
    add('sunglasses', 'strip', *plates(0, poly([(1, 5), (15, 5), (15, 11), (8.75, 11), (8.75, 6.75), (7.25, 6.75), (7.25, 11), (1, 11)], [.75, .75, 2.75, 2.75, .5, .5, 2.75, 2.75])))

    add('cowboy-hat', 'square', *shell(1, poly([(4.25, 10), (5, 2.5), (8, 3.75), (11, 2.5), (11.75, 10)], [.5, 1.5, 1.5, 1.5, .5])), bend([(1.75, 8.75), (4, 12.75), (12, 12.75), (14.25, 8.75)], [0, 2.5, 2.5, 0]), pivots=[(8, 13), (8, 12)], solid=(*plates(1, poly([(4.25, 10), (5, 2.5), (8, 3.75), (11, 2.5), (11.75, 10)], [.5, 1.5, 1.5, 1.5, .5])), bend([(1.75, 8.75), (4, 12.75), (12, 12.75), (14.25, 8.75)], [0, 2.5, 2.5, 0])))

    add('necklace', 'square', ('U', 0, 0, circle_arc(8, 2.25, 6.25, -4, 184)), *plates(1, poly([(8, 7), (11, 11), (8, 15), (5, 11)], [.5, .5, .75, .5])), pivots=[(8, 2), (8, 2)])
    mitt = ease(join(box(4.5, 1, 14, 11, [4, 4, 1.5, 1.5]), disc(4.5, 7.25, 2.5)), .5)
    add('boxing-glove', 'upright', *shell(1, mitt), *plates(0, box(5.25, 12, 13, 15, .75)), pivots=[(9, 15), (9, 11.5)], solid=(*plates(1, mitt), *plates(0, box(5.25, 12, 13, 15, .75))))
    bib = ease(cut(box(2, 4.25, 14, 15, [0, 0, 1.75, 1.75]), disc(1, 4, 4), disc(15, 4, 4)), .5)
    pocket, loop = box(5.5, 9, 10.5, 12, [.25, .25, 1.25, 1.25]), bend([(5.75, 5), (5.75, 1.75), (10.25, 1.75), (10.25, 5)], [0, 1.75, 1.75, 0])
    add('apron', 'upright', *shell(0, bib), *plates(1, pocket), loop, pivots=[(8, 2), (8, 2)], solid=(*plates(0, cut(bib, pocket)), *plates(1), loop))


def food(add):
    peel = ease(common(cut(disc(4.5, 4.5, 10.5), disc(2.25, 2.25, 9.25)), poly([(4.5, 4.5), (17, 1), (17, 17), (1, 17)], 0)), .75)
    add('banana', 'square', *shell(0, peel), solid=plates(0, peel))
    lemon = lean(ease(join(disc(8, 8, 6.5), round_((8, 0, 1), (8, 6, 4.5)), round_((8, 16, 1), (8, 10, 4.5))), .75))
    marked(add, 'lemon', 'diagonal', lemon, arc(8, 8, 3.75, 190, 260))
    cob, blade = box(4, 1, 12, 15, 4), turn(lens(8, 5.75, 15.75, 7), 34, (8, 15.75))
    husk = shift(ease(join(blade, mirror(blade)), .5), 0, -.5)
    # Rows of kernels in a husk that comes up both sides to a point.
    def husk(y, r, foot, bow):
        rise = foot-5
        off = sqrt(bow*bow-rise*rise)
        return ease(cut(disc(8, y, r), common(disc(8-off, 5, bow), disc(8+off, 5, bow))), .25)

    def kernels(leaf):
        rows = join(bar((8, 0), (8, 16), AIR, False), join(bar((0, 4.5), (16, 4.5), AIR, False), bar((0, 7.5), (16, 7.5), AIR, False)))
        return apart(ease(cut(box(4.5, 1, 11.5, 14, 3.5), rows, grow(leaf)), .25))
    thin, full = husk(8.5, 6.5, 13.5, 9.25), husk(8.25, 6.75, 13.25, 9.5)
    add('corn', 'upright', *plates(1, *kernels(thin)), *plates(0, thin), pivots=[(8, 15), (8, 12)], solid=(*plates(1, *kernels(full)), *plates(0, full)))
    lobe = round_((5.5, 7.5, 4), (6.5, 12, 2.75))
    pepper = ease(join(lobe, mirror(lobe)), .75)
    add('pepper', 'upright', *shell(0, pepper), bend([(8, 4.5), (8, 1.75), (10.5, 1.75)], [0, 1.25, 0]), *plates(0, bar((8, 7), (8, 12))), solid=(*plates(0, cut(pepper, bar((6, 7.5), (6, 11.5)))), bend([(8, 4.5), (8, 1.75), (10.5, 1.75)], [0, 1.25, 0])))
    head = ease(join(disc(4.25, 6.5, 3.25), disc(11.75, 6.5, 3.25), disc(8, 4.5, 3.5), box(4.25, 6, 11.75, 9.75, 0)), .25)
    stalk = ease(cut(poly([(3.5, 8), (12.5, 8), (10, 12), (10, 15), (6, 15), (6, 12)], [0, 0, 2, .75, .75, 2]), grow(head)), .25)
    add('broccoli', 'square', *shell(1, head), *plates(0, stalk), pivots=[(8, 15), (8, 11)], solid=(*plates(1, head), *plates(0, stalk)))
    gourd = ease(join(disc(5.5, 9.5, 4.5), disc(10.5, 9.5, 4.5), disc(8, 9.25, 5.25)), .5)
    ribs = [arc(13.5, 9.5, 7, 164, 196), arc(2.5, 9.5, 7, -16, 16)]
    add('pumpkin', 'square', *shell(0, gourd), *plates(0, *ribs), bend([(8, 4.5), (8, 1.75), (10.25, 1.75)], [0, 1, 0]), solid=(*plates(0, cut(gourd, *ribs)), bend([(8, 4.5), (8, 1.75), (10.25, 1.75)], [0, 1, 0])))
    bulb = ease(join(disc(8, 9.25, 5.75), poly([(6.75, 5), (7.25, 1), (8.75, 1), (9.25, 5)], [0, .5, .5, 0])), 1.5)
    rings_ = [arc(15.25, 9.25, 8.75, 164, 196), arc(.75, 9.25, 8.75, -16, 16)]
    marked(add, 'onion', 'upright', bulb, *rings_)
    rice, fish = box(2, 8, 14, 13.5, 2), ease(common(disc(8, 14, 11), box(1.5, 0, 14.5, 9.5, 0)), 1)
    topping = ease(cut(fish, grow(rice)), .5)
    bands = [poly([(x, 0), (x+1, 0), (x-1, 12), (x-2, 12)], 0) for x in (6.75, 10.75)]
    add('sushi', 'square', *shell(0, rice), *plates(1, *apart(ease(cut(topping, *bands)))), pivots=[(8, 14), (8, 8)], solid=(*plates(0, rice), *plates(1, *apart(ease(cut(topping, *bands))))))
    moon = ease(cut(disc(8, 9.5, 7), disc(8, 14.5, 5.5)), 1)
    cuts = [bar(polar(8, 12, 3, a), polar(8, 10, 9, a)) for a in (-145, -110, -70, -35)]
    add('croissant', 'square', *plates(0, *apart(ease(cut(moon, *cuts), .25))))
    half_ = round_((5, 6.25, 4), (7, 9.75, 4.25))
    knot = ease(join(half_, mirror(half_)), .5)
    strands = [bar((8-s*.5, 3.5), (8+s*3.25, 12.75), PEN) for s in (1, -1)]
    gaps = apart(ease(cut(grow(knot, -2.25), *[grow(s, .5) for s in strands]), .5))
    add('pretzel', 'square', *shell(0, knot), pen((7.75, 4.25), (11, 12)), pen((8.25, 4.25), (5, 12)), solid=plates(0, cut(knot, *gaps)))
    meat = round_((10, 6, 5), (4.5, 10.75, 3.5))
    marked(add, 'steak', 'square', meat, disc(10.25, 6, 1.75), bar((5, 10.75), (7, 9.25)))
    lid = box(3.25, 1, 12.75, 4, .75)
    pot, tag = box(2.25, 4.75, 13.75, 15, [2.5, 2.5, 2, 2]), box(4.75, 8, 11.25, 12, .5)
    cap_ = pen((4, 1.75), (12, 1.75), part=1)
    add('jar', 'upright', *shell(0, pot), cap_, *plates(0, bar((6, 9), (10, 9)), bar((6, 11.25), (10, 11.25))), pivots=[(8, 15), (8, 4)], solid=(*plates(0, cut(pot, tag)), *plates(1, lid)))
    bar_ = box(3, 1, 13, 15, 1.5)
    add('chocolate', 'upright', *shell(0, bar_), *plates(0, ease(join(bar((8, 1.5), (8, 14.5), AIR, False), bar((3.5, 5.5), (12.5, 5.5), AIR, False), bar((3.5, 10.5), (12.5, 10.5), AIR, False)))), solid=plates(0, *apart(ease(cut(bar_, bar((8, 0), (8, 16)), bar((0, 5.5), (16, 5.5)), bar((0, 10.5), (16, 10.5)))))))
    tub = poly([(2.75, 7.5), (13.25, 7.5), (11.75, 15), (4.25, 15)], [.5, .5, 1, 1])
    corns = ease(common(join(disc(4.5, 4.75, 2.25), disc(8, 3.5, 2.5), disc(11.5, 4.75, 2.25), box(4.5, 4.5, 11.5, 7.5, 0)), box(0, 0, 16, 6.5, 0)), .25)
    stripes = apart(ease(cut(tub, bar((6.25, 6), (6.5, 16)), bar((9.75, 6), (9.5, 16)))))
    add('popcorn', 'upright', *shell(1, corns), *shell(0, tub), *plates(0, bar((6.4, 8), (6.65, 14.5)), bar((9.6, 8), (9.35, 14.5))), pivots=[(8, 15), (8, 7)], solid=(*plates(1, corns), *plates(0, *stripes)))
    can = poly([(4.5, 1), (11.5, 1), (12.75, 3.75), (12.75, 12.25), (11.5, 15), (4.5, 15), (3.25, 12.25), (3.25, 3.75)], .5)
    add('soda-can', 'upright', *shell(0, can), *plates(0, bar((3.75, 5), (12.25, 5)), bar((3.75, 11), (12.25, 11))), solid=plates(0, *apart(ease(cut(can, bar((0, 5), (16, 5)), bar((0, 11), (16, 11)))))))
    pine = box(3.5, 5.75, 12.5, 15, [3.5, 3.5, 3.75, 3.75])
    crown_ = poly([(8, 4.75), (5, 4.5), (3.75, 1), (6.5, 2.5), (8, .5), (9.5, 2.5), (12.25, 1), (11, 4.5)], [.5, .75, .5, .5, .5, .5, .5, .75])
    net = [ribbon(fillet_chain(pts, [0, 1, 0])) for pts in ([(6.375, 9), (8, 10), (9.625, 9)], [(6.375, 11.25), (8, 12.25), (9.625, 11.25)])]
    add('pineapple', 'upright', *plates(1, crown_), *shell(0, pine), *plates(0, *net), pivots=[(8, 15), (8, 6)], solid=(*plates(1, crown_), *plates(0, cut(pine, *net))))
    white = ease(join(disc(6.5, 6.25, 5.25), disc(10.5, 9.5, 4.5), disc(5.5, 11, 3)), 1)
    marked(add, 'fried-egg', 'square', white, disc(7.75, 7.75, 2.25))
    onigiri, nori = poly([(8, -1.75), (17.75, 14.5), (-1.75, 14.5)], 3.5), box(5.75, 9, 10.25, 14.25, [.5, .5, .25, .25])
    band = cut(box(4.75, 8, 11.25, 18, 0), box(5.75, 9, 10.25, 19, 0))
    add('onigiri', 'square', *shell(0, onigiri), *plates(0, nori), solid=plates(0, *apart(ease(cut(onigiri, band)))))


def draw(add):
    house(add)
    clothes(add)
    food(add)
