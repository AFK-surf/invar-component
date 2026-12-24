"""Nature, food, travel, health and play: the living half of the third round.

Same pen, same air and same halo as `shard_g_tools`. Animals are heads
or whole bodies cut from circles; food and vehicles show one side only.
"""
from math import sqrt

from icon_cut import (AIR, PEN, apart, arc, bar, box, common, cut, disc, ease, grow, join, mirror, pen, plates, poly, round_, shell,
                      shift, turn)
from icon_geom import circle_arc, circle_circle_intersect, fillet_chain, line, polar, spin, valley
from icon_parts import along, bead, bend, curve, lean, marked, steady


def lens(x, top, bottom, r):
    """A leaf: two circles of radius r over each other, tip above tip."""
    h, y = (bottom-top)/2, (top+bottom)/2
    d = sqrt(r*r-h*h)
    return common(disc(x+d, y, r), disc(x-d, y, r))


def nature(add):
    hill = poly([(4.75, 6.5), (6.5, 6.5), (8, 8), (9.5, 6.5), (11.25, 6.5), (15, 15), (1, 15)], [.75, .5, .5, .5, .75, 1.25, 1.25])
    # Written from the crater out: each flies on along its own line.
    puffs = [('L', i, 0, [(8+a, y), (8+b, z)]) for i, (a, y, b, z) in enumerate(((0, 4.5, 0, 1.75), (-3, 4, -4, 2.25), (3, 4, 4, 2.25)), 1)]
    add('volcano', 'square', *shell(0, hill), *puffs, pivots=[(8, 15), (8, 8.55), (7.55, 8.45), (8.45, 8.45)], solid=(*plates(0, hill), *puffs))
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
    # Two arcs a side leave the crown well apart, so the white between them stays open. The ground is a `U` like the trunk: an `L`
    # moves as the pen changes, and the trunk's end looked out over it or under it.
    fronds = [(11.24, 5.56, 3.25, -174.55, -39.31), (9.4, 8.73, 3.75, -112, -15), (4.76, 5.56, 3.25, -5.45, -140.69), (6.6, 8.73, 3.75, -68, -165)]
    add('palm-tree', 'square', *[('U', 1, 0, circle_arc(*f)) for f in fronds], ('U', 1, 0, circle_arc(16.34, 9.25, 9.25, 205.62, 148)),
        bend([(4.5, 14.25), (12.5, 14.25)], [0, 0]), pivots=[(8, 14), (8.56, 14.25)])
    # The stem runs up into the top grain, and the others stand clear of it: loose at the top it was a drop, and joined at every foot, a weed.
    grain = ease(lens(8, 5.5, 10.5, 3), .5)
    pairs = [shift(turn(grain, 34, (8, 8)), 3.5, y) for y in (-1.5, 3)]
    add('wheat', 'upright', *steady(0, shift(grain, 0, -4.5), *pairs, *map(mirror, pairs)), pen((8, 5), (8, 14.25)), pivots=[(8, 14.25)])
    # The scallops of the edge say shell, and the hinge it stands on. A rib runs up into each notch between them.
    lobes = [(*polar(8, 13, 7.75, a), 2.5) for a in (-126, -90, -54)]
    nicks = [(*valley(p[:2], 2.5, q[:2], 2.5, .5, -1), -.5) for p, q in zip(lobes, lobes[1:])]
    fan, hinge = round_(lobes[0], nicks[0], lobes[1], nicks[1], lobes[2], (9, 13.25, .75), (7, 13.25, .75)), pen((5.75, 13.75), (10.25, 13.75))
    ribs = [(polar(8, 14, 9, a), polar(8, 14, 4.75, a)) for a in (-107, -73)]
    add('seashell', 'square', *shell(0, fan), hinge, *[pen(*r, part=1) for r in ribs], solid=(*plates(0, cut(fan, *[bar(*r) for r in ribs])), hinge, *plates(1)))


def food(add):
    beads = [(4, 6.5), (8, 6.5), (12, 6.5), (6, 10), (10, 10), (8, 13.5)]
    add('grapes', 'upright', ('U', 0, 0, circle_arc(11, 3.75, 3, 188, 240)), *plates(1, *[disc(x, y, 1.5) for x, y in beads]), pivots=[(9.5, 1.25)])
    marked(add, 'avocado', 'upright', round_((8, 4.25, 3.25), (8, 9.75, 5.25)), disc(8, 9.75, 2.25))
    # It leans, and what is in it looks out along its crown alone: upright, with the filling down to both feet, it was a rainbow.
    husk = box(1.75, 5.75, 14.25, 13, [6.25, 6.25, 1, 1])
    greens = [turn(p, -18) for p in apart(ease(cut(join(*[disc(*polar(8, 12, 6.75, a), 2.5) for a in (232, 260, 288, 316)]), grow(husk)), .75))]
    husk = turn(husk, -18)
    add('taco', 'square', *shell(0, husk), *plates(1, *greens), pivots=[(8, 13), (8, 8)], solid=(*plates(0, husk), *plates(1, *greens)))
    leg = lean(round_((8, 3.75, 4.25), (8, 9.25, 1.75)))
    knuckle = lean(ease(join(box(7.25, 11.75, 8.75, 15, 0), disc(7, 15, 1.25), disc(9, 15, 1.25)), .25))
    add('drumstick', 'diagonal', *shell(0, leg), *plates(0, knuckle), solid=plates(0, cut(leg, lean(arc(8, 3.75, 2.5, 190, 280))), knuckle), soft=True)
    cream = ease(join(box(1.75, 5, 14.25, 9.75, 2.25), disc(8, 5, 4)), .75)
    pleats = [bar((8, 8.5), (8, 14.75))]
    add('cupcake', 'upright', *shell(1, cream), bend([(3.75, 9), (4.75, 14.25), (11.25, 14.25), (12.25, 9)], [0, 1, 1, 0]), *plates(0, *pleats), pivots=[(8, 15), (8, 9)],
        solid=(*plates(1, cream), *plates(0, *apart(ease(cut(poly([(3.25, 10.75), (12.75, 10.75), (11.75, 15), (4.25, 15)], [.25, .25, 1, 1]), bar((6.5, 9), (6.75, 16)), bar((9.5, 9), (9.25, 16))))))))
    hood = ease(join(disc(4.25, 5.25, 3.25), disc(11.75, 5.25, 3.25), disc(8, 4.5, 3.5), box(3.5, 5, 12.5, 15, [0, 0, .75, .75])), .5)
    add('chef-hat', 'square', *shell(0, hood), *plates(0, bar((4.25, 11.25), (11.75, 11.25))), solid=plates(0, *apart(ease(cut(hood, bar((0, 11.25), (16, 11.25)))))))


def travel(add):
    add('scooter', 'square', bend([(9.75, 2.5), (11.5, 2.5), (13, 12.75)], [0, .75, 0]), bend([(3, 12.75), (7.5, 12.75), (12.5, 9.25)], [0, 2.5, 0]), bead(3, 12.75, 1.75), bead(13, 12.75, 1.75))
    # The propeller keeps a full pen of white from the hull, or its shaft is a stub between two walls.
    boat, ports = ease(join(box(4, 6.75, 15, 13.5, 3.25), box(7.25, 4.5, 11.75, 10, [1, 1, 0, 0])), .5), [disc(x, 10.125, 1) for x in (7.75, 11.25)]
    rig, scope = [curve(0, line((1.75, 7.75), (1.75, 12.5))), curve(0, line((1.75, 10.125), (4.5, 10.125)))], lambda foot: bend([(9.5, foot), (9.5, 2.25), (11.75, 2.25)], [0, .75, 0], 1)
    add('submarine', 'square', *shell(0, boat), *steady(0, *ports), *rig, scope(5.25), solid=(*plates(0, cut(boat, *ports)), *rig, scope(7)))
    gondola = box(2.5, 6.5, 13.5, 15, 2)
    hang = [('L', 1, 0, [(8, 3), (8, 7)]), ('L', 0, 0, [(1.75, 4), (14.25, 1.75)])]
    add('cable-car', 'square', *shell(1, gondola), pen((8, 7), (8, 14), part=1), *hang, pivots=[(8, 3), (8, 3)], solid=(*plates(1, cut(gondola, box(4, 8.25, 7.5, 11.25, .5), box(8.5, 8.25, 12, 11.25, .5))), *hang))
    marked(add, 'passport', 'upright', box(2, 1, 14, 15, 2), cut(disc(8, 6.5, 2.75), disc(8, 6.5, 1.25)), bar((5.5, 11.5), (10.5, 11.5)))
    # The tip leans, and the side under it is hollow: upright and even, it was a drop of water.
    x, y = circle_circle_intersect((9, 1.5), 6.5, (8, 6.5), 3.75, -1)[0]
    fire, heart = round_((9, 1.5, .5), (12.25, 2, -2.5), (8, 6.5, 3.25), (x, y, 7)), round_((8.25, 5.25, .5), (8, 7, 1.25))
    logs = [curve(0, line((8-s*5.25, 11), (8+s*5.25, 14.25))) for s in (1, -1)]
    add('campfire', 'square', *shell(1, fire), *logs, pivots=[(8, 14), (8, 10)], solid=(*plates(1, cut(fire, heart)), *logs),
        turned=[(8, 6.5)])


def health(add):
    # The arm comes down steeply on its base. Both keep their middle at every pen, so its end stays covered.
    add('microscope', 'square', ('U', 0, 0, circle_arc(7.25, 10.5, 6, -85, 39)), pen((3.25, 11.25), (8.25, 11.25)), ('U', 0, 0, line((2.25, 14.25), (13.75, 14.25))), *plates(1, box(5, 1, 8.5, 8.5, [1, 1, .75, .75])), pivots=[(8, 14), (7, 8)])
    # The lip is the top edge: nothing of the tube looks out over it.
    vial, lip = lean(box(5.25, 2, 10.75, 16.5, [.25, .25, 2.75, 2.75])), ('L', 0, 0, [(9.75, 1.75), (14.25, 6.25)])
    add('test-tube', 'diagonal', *shell(0, vial), lip, solid=(*plates(0, cut(vial, lean(bar((8, 5.75), (8, 12.75))))), lip))
    # Knobs at the ends of its spikes, and nothing in the middle: without them it was the wheel of a ship.
    germ = disc(8, 8, 4)
    knobs = [x for a in range(30, 390, 60) for x in (('L', 0, 0, [polar(8, 8, 3.5, a), polar(8, 8, 5.75, a)]), ('K', 0, 0, [polar(8, 8, 6, a), (1.25, 0)]))]
    add('virus', 'disc', *shell(0, germ), *knobs, solid=(*plates(0, germ), *knobs))


def play(add):
    corners = [(8, -1.5), (13.25, 4.5), (8, 10.5), (2.75, 4.5)]
    sail = lean(poly(corners, .75))
    # The lower half stays whole, so the tail has something to hang from.
    panes = apart(ease(cut(lean(poly(corners, 0)), lean(bar((8, -3), (8, 4.75))), lean(bar((0, 4.5), (16, 4.5)))), .25))
    tail = ('U', 1, 0, fillet_chain(spin([(8, 9.25), (8, 11.25), (10, 12.75), (6, 15.25), (8, 17.25)], 45), [0, 1, 1, 1, 0]))
    add('kite', 'diagonal', *shell(0, sail), *plates(0, lean(bar((8, -.5), (8, 9.5)))), tail, pivots=[(10.75, 5.25), spin([(8, 9.25)], 45)[0]], solid=(*plates(0, *panes), tail))
    body = ease(join(disc(8, 13, 3.75), disc(8, 8.5, 2.75), box(7.25, 0, 8.75, 7, 0), box(6.5, -.75, 9.5, 1.5, [.5, .5, 0, 0])))
    bout = lean(ease(join(disc(8, 12.75, 4), disc(8, 8.25, 3)), .75))
    add('guitar', 'diagonal', *shell(0, bout), ('L', 0, 0, [along(-7), along(-2)]), *plates(0, lean(box(6.25, -1, 9.75, 1.75, .5)), lean(disc(8, 12.25, 1))),
        solid=plates(0, lean(cut(body, disc(8, 10.75, 1.25)))))
    keys = box(1, 2, 15, 14, 2)
    # The gaps between the keys are lines of the pen in the outline and air in the solid.
    marks = lambda w, *at: [join(box(x, 0, x+2.5, 8.75, 0), bar((x+1.25, 8), (x+1.25, 16), w, False)) for x in at]
    add('piano', 'square', *shell(0, keys), *plates(0, *[ease(common(m, grow(keys, -.25))) for m in marks(PEN, 4.5, 9)]), solid=plates(0, *apart(ease(cut(keys, *marks(AIR, 4.25, 9.25))))))
    add('skateboard', 'strip', bend([(1.75, 5.25), (3.5, 7.25), (12.5, 7.25), (14.25, 5.25)], [0, 1.5, 1.5, 0]), *plates(0, disc(4.75, 10.5, 1.5), disc(11.25, 10.5, 1.5)), pivots=[(8, 8)])
    marked(add, 'whistle', 'square', ease(join(disc(5.75, 9.25, 4.75), poly([(5.75, 4.5), (15, 4.5), (15, 8.75), (9.5, 8.75), (8, 9.25)], [0, .5, .5, 0, 0])), .75), disc(5.75, 9.25, 1.75))
    stem = poly([(7.25, 6), (8.75, 6), (10.75, 15), (5.25, 15)], 0)
    leaf_, foot = round_((8, 1.5, .5), (11.25, 8.5, 3), (4.75, 8.5, 3)), poly([(7.25, 10.75), (8.75, 10.75), (10.75, 15), (5.25, 15)], .25)
    add('spade', 'upright', *shell(0, leaf_), *plates(0, foot), solid=plates(0, ease(join(leaf_, stem), .5)), soft=True)
    bag, knot, string = round_((8, 5.75, 4.75), (8, 7.25, 4.25)), poly([(7.25, 10.75), (8.75, 10.75), (10, 13.25), (6, 13.25)], [.25, .25, .5, .5]), pen((8, 12.5), (8, 14.25), part=1)
    add('balloon', 'upright', *shell(0, bag), *plates(0, knot, arc(8, 5.75, 1.5, 180, 270)), string, pivots=[(8, 14.25)], solid=(*plates(0, ease(join(cut(bag, arc(8, 5.75, 2.5, 190, 265)), knot), .25)), string))


def draw(add):
    nature(add)
    food(add)
    travel(add)
    health(add)
    play(add)
