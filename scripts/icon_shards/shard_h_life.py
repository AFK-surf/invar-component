"""Nature, food, travel, health and play: the living half of the third round.

Same pen, same air and same halo as `shard_g_tools`. Animals are heads
or whole bodies cut from circles; food and vehicles show one side only.
"""
from math import sqrt

from icon_cut import (AIR, PEN, apart, arc, bar, box, common, cut, disc, ease, grow, join, mirror, pen, plates, poly, round_, shell,
                      shift, turn)
from icon_geom import circle_arc, fillet_chain, polar, spin

from .shard_e_world import bend, dome
from .shard_g_tools import along, marked


def lens(x, top, bottom, r):
    """A leaf: two circles of radius r over each other, tip above tip."""
    h, y = (bottom-top)/2, (top+bottom)/2
    d = sqrt(r*r-h*h)
    return common(disc(x+d, y, r), disc(x-d, y, r))


def half(x, base, r):
    """The upper half of a circle, its two corners left hard."""
    return common(disc(x, base, r), box(x-r-1, base-r-1, x+r+1, base, 0))


def lean(shape):
    return turn(shape, 45)


def nature(add):
    hill = poly([(4.75, 6.5), (6.5, 6.5), (8, 8), (9.5, 6.5), (11.25, 6.5), (15, 15), (1, 15)], [.75, .5, .5, .5, .75, 1.25, 1.25])
    # Written from the crater out: each flies on along its own line.
    puffs = [('L', i, 0, [(8+a, y), (8+b, z)]) for i, (a, y, b, z) in enumerate(((0, 4.5, 0, 1.75), (-3, 4, -4, 2.25), (3, 4, 4, 2.25)), 1)]
    add('volcano', 'square', *shell(0, hill), *puffs, pivots=[(8, 15), *[(8, 5)]*3], solid=(*plates(0, hill), *puffs))
    # An ear has no room for a white between two walls: it is solid and stands on the head.
    skull, look = disc(8, 10.5, 4.5), [disc(6.5, 10.25, .75), disc(9.5, 10.25, .75)]
    ears = [f(turn(poly([(4.75, 1), (7.25, 1), (7.25, 7.25), (4.75, 8.5)], [1.25, 1.25, .25, .25]), -4, (6, 8))) for f in (list, mirror)]
    add('rabbit', 'upright', *shell(0, skull), *plates(0, *ears, *look),
        solid=plates(0, cut(ease(join(skull, *ears), .5), *look)))
    head = ease(join(disc(8, 9, 6), disc(3.25, 4, 2.25), disc(12.75, 4, 2.25)), .5)
    look, nose = [disc(5.5, 7.5, .75), disc(10.5, 7.5, .75)], round_((7.5, 10.5, 1), (8.5, 10.5, 1))
    add('bear', 'square', *shell(0, head), *plates(0, nose), *plates(1, *look), pivots=[(8, 14), (8, 7.5)], solid=(*plates(0, cut(head, *look, nose)), *plates(1)))
    # The coil sinks a full pen into the foot.
    coil, foot = disc(6.5, 8.5, 4.75), bend([(1.75, 12.5), (13, 12.5), (13, 7.25)], [0, 2, 0])
    # The feelers bring the upper end of the neck with them, so it can be drawn in and nothing stands in their fork.
    horns = [bend([(13, 5.75), (13, 6.875), (13, 8)], 0, 2), *[('L', 2, 0, [(13, 5.75), (x, 3.75)]) for x in (11.75, 14.25)]]
    add('snail', 'square', *shell(1, coil), *plates(1, disc(6.5, 8.5, 1.25)), foot, *horns, pivots=[(8, 14), (6.5, 12.5), (13, 5.75)],
        solid=(*plates(1, cut(coil, arc(6.5, 8.5, 2.25, 180, 400))), foot, *horns))
    # Two arcs a side leave the crown well apart, so the white between them stays open.
    fronds = [(11.24, 5.56, 3.25, -174.55, -39.31), (9.76, 7.98, 3.25, -122.75, -4.12), (4.76, 5.56, 3.25, -5.45, -140.69), (6.24, 7.98, 3.25, -57.25, -175.88)]
    add('palm-tree', 'square', *[('U', 1, 0, circle_arc(*f)) for f in fronds], ('U', 1, 0, circle_arc(16.34, 9.25, 9.25, 205.62, 147.3)),
        ('L', 0, 0, [(4.5, 14.25), (12.5, 14.25)]), pivots=[(8, 14), (8.56, 14.25)])
    grain = ease(lens(8, 0, 4.25, 2.5))
    pairs = [shift(turn(grain, 40, (8, 4.25)), 1.75, y) for y in (3, 6.75)]
    add('wheat', 'upright', *plates(0, shift(grain, 0, .75), *pairs, *[mirror(p) for p in pairs]), ('L', 0, 0, [(8, 7), (8, 14.25)]), pivots=[(8, 14.25)])
    fan = ease(join(common(disc(8, 7.75, 6.75), poly([(8, 16), (-2, 4), (-2, 0), (18, 0), (18, 4)], 0)), box(5.5, 12, 10.5, 15, 0)), .75)
    # Both ribs share the white evenly. In the solid they stop a full pen below the rim.
    ribs = lambda y: [bar((5.5, y), (6.25, 9)), bar((10.5, y), (9.75, 9))]
    add('seashell', 'square', *shell(0, fan), *plates(1, *ribs(1.75)), solid=(*plates(0, cut(fan, *ribs(2.75))), *plates(1)))


def food(add):
    beads = [(4, 6.5), (8, 6.5), (12, 6.5), (6, 10), (10, 10), (8, 13.5)]
    add('grapes', 'upright', ('U', 0, 0, circle_arc(11, 3.75, 3, 188, 240)), *plates(1, *[disc(x, y, 1.5) for x, y in beads]), pivots=[(9.5, 1.25)])
    marked(add, 'avocado', 'upright', round_((8, 4.25, 3.25), (8, 9.75, 5.25)), disc(8, 9.75, 2.25))
    husk = dome(8, 13.5, 5.25, .5)
    greens = apart(ease(cut(join(*[disc(*polar(8, 13.25, 5.5, a), 2.5) for a in (210, 240, 270, 300, 330)]), grow(husk))))
    add('taco', 'square', *shell(0, husk), *plates(1, *greens), pivots=[(8, 13), (8, 8)], solid=(*plates(0, husk), *plates(1, *greens)))
    leg = lean(round_((8, 3.75, 4.25), (8, 9.25, 1.75)))
    knuckle = lean(ease(join(box(7.25, 11.75, 8.75, 15, 0), disc(7, 15, 1.25), disc(9, 15, 1.25)), .25))
    add('drumstick', 'diagonal', *shell(0, leg), *plates(0, knuckle), solid=plates(0, cut(leg, lean(arc(8, 3.75, 2.5, 190, 280))), knuckle))
    cream = ease(join(box(1.75, 5, 14.25, 9.75, 2.25), disc(8, 5, 4)), .75)
    pleats = [bar((8, 8.5), (8, 14.75))]
    add('cupcake', 'upright', *shell(1, cream), bend([(3.75, 9), (4.75, 14.25), (11.25, 14.25), (12.25, 9)], [0, 1, 1, 0]), *plates(0, *pleats), pivots=[(8, 15), (8, 9)],
        solid=(*plates(1, cream), *plates(0, *apart(ease(cut(poly([(3.25, 10.75), (12.75, 10.75), (11.75, 15), (4.25, 15)], [.25, .25, 1, 1]), bar((6.5, 9), (6.75, 16)), bar((9.5, 9), (9.25, 16))))))))
    hood = ease(join(disc(4.25, 5.25, 3.25), disc(11.75, 5.25, 3.25), disc(8, 4.5, 3.5), box(3.5, 5, 12.5, 15, [0, 0, .75, .75])), .5)
    add('chef-hat', 'square', *shell(0, hood), *plates(0, bar((4.25, 11.25), (11.75, 11.25))), solid=plates(0, *apart(ease(cut(hood, bar((0, 11.25), (16, 11.25)))))))


def travel(add):
    add('scooter', 'square', bend([(9.75, 2.5), (11.5, 2.5), (13, 12)], [0, .75, 0]), bend([(5, 12.75), (8.25, 12.75), (12.25, 7.75)], [0, 1.5, 0]), *plates(0, disc(3.25, 12.75, 2), disc(13, 12.75, 2)))
    # The propeller keeps a full pen of white from the hull, or its shaft is a stub between two walls.
    boat, ports = box(4, 6.5, 15, 13.5, 3.5), [disc(x, 10, 1) for x in (7.75, 11.25)]
    rig = [bend([(9.5, 7), (9.5, 2.5), (11.75, 2.5)], [0, .75, 0], 1), ('L', 0, 0, [(1.75, 7.75), (1.75, 12.25)]), ('L', 0, 0, [(1.75, 10), (4.5, 10)])]
    add('submarine', 'square', *shell(0, boat), *plates(0, *ports), *rig, solid=(*plates(0, cut(boat, *ports)), bend([(9.5, 8), (9.5, 2.5), (11.75, 2.5)], [0, .75, 0], 1), *rig[1:]))
    gondola = box(2.5, 6.5, 13.5, 15, 2)
    hang = [('L', 1, 0, [(8, 3), (8, 7)]), ('L', 0, 0, [(1.75, 4), (14.25, 1.75)])]
    add('cable-car', 'square', *shell(1, gondola), pen((8, 7), (8, 14), part=1), *hang, pivots=[(8, 3), (8, 3)], solid=(*plates(1, cut(gondola, box(4, 8.25, 7.5, 11.25, .5), box(8.5, 8.25, 12, 11.25, .5))), *hang))
    marked(add, 'passport', 'upright', box(2, 1, 14, 15, 2), cut(disc(8, 6.5, 2.75), disc(8, 6.5, 1.25)), bar((5.5, 11.5), (10.5, 11.5)))
    fire, heart = round_((8, 6.75, 3), (8, 1.75, .75)), round_((8, 7.25, 1.25), (8, 5.25, .5))
    logs = [('L', 0, 0, [(3, 10.25), (13, 14.25)]), ('L', 0, 0, [(13, 10.25), (3, 14.25)])]
    add('campfire', 'square', *shell(1, fire), *logs, pivots=[(8, 14), (8, 10)], solid=(*plates(1, cut(fire, heart)), *logs))


def health(add):
    add('microscope', 'square', ('U', 0, 0, circle_arc(7.25, 8.5, 5.75, -80, 90)), pen((3.25, 11.25), (8.75, 11.25)), pen((2.25, 14.25), (13.75, 14.25)), *plates(1, box(5, 1, 8.5, 8.5, [1, 1, .75, .75])), pivots=[(8, 14), (7, 8)])
    # The lip is the top edge: nothing of the tube looks out over it.
    vial, lip = lean(box(5.25, 2, 10.75, 16.5, [.25, .25, 2.75, 2.75])), ('L', 0, 0, [(9.75, 1.75), (14.25, 6.25)])
    add('test-tube', 'diagonal', *shell(0, vial), lip, solid=(*plates(0, cut(vial, lean(bar((8, 5.75), (8, 12.75))))), lip))
    germ, spots = disc(8, 8, 4.5), [disc(7.25, 7, .75), disc(8.75, 9, .75)]
    knobs = [('L', 0, 0, [polar(8, 8, 4, a), polar(8, 8, 6.25, a)]) for a in range(30, 390, 60)]
    add('virus', 'disc', *shell(0, germ), *plates(0, *spots), *knobs, solid=(*plates(0, cut(germ, *spots)), *knobs))


def play(add):
    corners = [(8, -1.5), (13.25, 4.5), (8, 10.5), (2.75, 4.5)]
    sail = lean(poly(corners, .75))
    # The lower half stays whole, so the tail has something to hang from.
    panes = apart(ease(cut(lean(poly(corners, 0)), lean(bar((8, -3), (8, 4.75))), lean(bar((0, 4.5), (16, 4.5)))), .25))
    tail = ('U', 1, 0, fillet_chain(spin([(8, 9.25), (8, 11.25), (10, 12.75), (6, 15.25), (8, 17.25)], 45), [0, 1, 1, 1, 0]))
    add('kite', 'diagonal', *shell(0, sail), *plates(0, lean(bar((8, -.5), (8, 9.5)))), tail, pivots=[(8, 8), (7.25, 8.75)], solid=(*plates(0, *panes), tail))
    body = ease(join(disc(8, 13, 3.75), disc(8, 8.5, 2.75), box(7.25, 0, 8.75, 7, 0), box(6.5, -.75, 9.5, 1.5, [.5, .5, 0, 0])))
    bout = lean(ease(join(disc(8, 12.75, 4), disc(8, 8.25, 3)), .75))
    add('guitar', 'diagonal', *shell(0, bout), ('L', 0, 0, [along(-7), along(-2)]), *plates(0, lean(box(6.25, -1, 9.75, 1.75, .5)), lean(disc(8, 12.25, 1))),
        solid=plates(0, lean(cut(body, disc(8, 10.75, 1.25)))))
    keys = box(1, 2, 15, 14, 2)
    # The gaps between the keys are lines of the pen in the outline and air in the solid.
    marks = lambda w, *at: [join(box(x, 0, x+2.5, 8.75, 0), bar((x+1.25, 8), (x+1.25, 16), w, False)) for x in at]
    add('piano', 'square', *shell(0, keys), *plates(0, *[ease(common(m, grow(keys, -.25))) for m in marks(PEN, 4.5, 9)]), solid=plates(0, *apart(ease(cut(keys, *marks(AIR, 4.25, 9.25))))))
    add('skateboard', 'strip', bend([(1.75, 5.25), (3.5, 7.25), (12.5, 7.25), (14.25, 5.25)], [0, 1.5, 1.5, 0]), *plates(1, disc(4.75, 10.5, 1.5), disc(11.25, 10.5, 1.5)), pivots=[(8, 8), (8, 10.5)])
    marked(add, 'whistle', 'square', ease(join(disc(5.75, 9.25, 4.75), poly([(5.75, 4.5), (15, 4.5), (15, 8.75), (9.5, 8.75), (8, 9.25)], [0, .5, .5, 0, 0])), .75), disc(5.75, 9.25, 1.75))
    stem = poly([(7.25, 6), (8.75, 6), (10.75, 15), (5.25, 15)], 0)
    leaf_, foot = round_((8, 1.5, .5), (11.25, 8.5, 3), (4.75, 8.5, 3)), poly([(7.25, 10.75), (8.75, 10.75), (10.75, 15), (5.25, 15)], .25)
    add('spade', 'upright', *shell(0, leaf_), *plates(0, foot), solid=plates(0, ease(join(leaf_, stem), .5)))
    bag, knot, string = round_((8, 5.75, 4.75), (8, 7.25, 4.25)), poly([(7.25, 10.75), (8.75, 10.75), (10, 13.25), (6, 13.25)], [.25, .25, .5, .5]), pen((8, 12.5), (8, 14.25), part=1)
    add('balloon', 'upright', *shell(0, bag), *plates(0, knot, arc(8, 5.75, 1.5, 180, 270)), string, pivots=[(8, 7), (8, 12)], solid=(*plates(0, ease(join(cut(bag, arc(8, 5.75, 2.5, 190, 265)), knot), .25)), string))


def draw(add):
    nature(add)
    food(add)
    travel(add)
    health(add)
    play(add)
