"""Nature, food, travel, health and play: the living half of the third round.

Same pen, same fine line and same halo as `shard_g_tools`. Animals are heads
or whole bodies cut from circles; food and vehicles show one side only.
"""
from math import asin, cos, degrees, radians, sin, sqrt

from icon_cut import (AIR, PEN, apart, arc, bar, box, common, cut, disc, ease, grow, join, mirror, pen, plates, poly, rails, ribbon, round_,
                      shell, shift, turn)
from icon_geom import circle_arc, fillet_chain, polar, spin

from .shard_e_world import bend, bowl, dome, ring
from .shard_f_things import yielding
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
    globe, wide, long = disc(8, 8, 5), 17, 6.75
    rise, span = sqrt(wide*wide-long*long), degrees(asin(long/wide))
    front, back = spin(circle_arc(8, 8-rise, wide, 90+span, 90-span), -25), spin(circle_arc(8, 8+rise, wide, -90-span, -90+span), -25)
    hoop, behind = ribbon(front, PEN), apart(ease(cut(ribbon(back, PEN), grow(globe))))
    add('planet', 'square', *rails(0, yielding(globe, hoop)), ('U', 1, 0, front), *plates(1, *behind), pivots=[(8, 8), (8, 8)],
        solid=(*plates(0, *apart(ease(cut(globe, grow(hoop))))), ('U', 1, 0, front), *plates(1, *behind)))
    hill = poly([(4.75, 6.5), (6.5, 6.5), (8, 8), (9.5, 6.5), (11.25, 6.5), (15, 15), (1, 15)], [.75, .5, .5, .5, .75, 1.25, 1.25])
    puffs = [('L', 1, 0, [(8, 1.75), (8, 4.5)]), ('L', 1, 0, [(4, 2.25), (5, 4)]), ('L', 1, 0, [(12, 2.25), (11, 4)])]
    add('volcano', 'square', *shell(0, hill), *puffs, pivots=[(8, 15), (8, 5)], solid=(*plates(0, hill), *puffs))
    body = bar((8, 3.5), (8, 13.5), PEN)
    wing = shift(ease(join(round_((4, 4, 2.5), (6.5, 7, .5)), round_((4.75, 12, 2.25), (6.5, 8.75, .5)))), -.5)
    add('butterfly', 'square', *shell(0, wing), *shell(0, mirror(wing)), *plates(1, body), pivots=[(8, 8), (8, 8)], solid=(*plates(0, wing, mirror(wing)), *plates(1, body)))
    ear = turn(box(4.5, 1, 7.5, 9, 1.5), -4, (6, 9))
    marked(add, 'rabbit', 'upright', ease(join(disc(8, 10, 5), ear, mirror(ear)), .5), disc(6.25, 9.75, .75), disc(9.75, 9.75, .75))
    head = ease(join(disc(8, 9, 6), disc(3.25, 4, 2.25), disc(12.75, 4, 2.25)), .5)
    marked(add, 'bear', 'square', head, disc(5.5, 8, .75), disc(10.5, 8, .75), round_((7.5, 11, 1), (8.5, 11, 1)))
    back = dome(6.75, 12, 5.75, .5)
    toes = [('L', 0, 0, [(x, 11.5), (x, 13.75)]) for x in (4, 9.5)]
    nape = ('L', 0, 0, [(11.5, 11.25), (13.25, 8)])
    add('turtle', 'strip', *shell(0, back), nape, *plates(0, disc(13.25, 6.75, 1.75)), *toes, solid=(*plates(0, back, disc(13.25, 6.75, 1.75)), nape, *toes))
    coil, foot = disc(6.5, 8, 4.75), bend([(1.75, 13.25), (13, 13.25), (13, 5.5)], [0, 2, 0])
    horns = [('L', 0, 0, [(13, 5.5), (x, 3.5)]) for x in (11.75, 14.25)]
    add('snail', 'square', *shell(1, coil), *plates(1, disc(6.5, 8, 1.25)), foot, *horns, pivots=[(8, 14), (6.5, 12)],
        solid=(*plates(1, cut(coil, arc(6.5, 8, 2.25, 180, 400))), foot, *horns))
    fronds = [(5, 5.25, 3, 360, 232), (5.6, 7.05, 3, 323.13, 215), (11, 5.25, 3, 180, 308), (10.4, 7.05, 3, 216.87, 325)]
    add('palm-tree', 'square', *[('U', 1, 0, circle_arc(*f)) for f in fronds], ('U', 0, 0, circle_arc(16.34, 9.25, 9.25, 205.62, 147.3)),
        ('L', 0, 0, [(4.5, 14.25), (12.5, 14.25)]), pivots=[(8, 14), (8, 5.25)])
    blade = lens(8, 1, 9, 5)
    side = ease(cut(turn(lens(8, 2, 9.25, 4.75), 60, (8, 9.5)), grow(blade)))
    leaves = [ease(blade), side, mirror(side)]
    tub = poly([(3.75, 10.5), (12.25, 10.5), (11.25, 15), (4.75, 15)], [.5, .5, 1, 1])
    add('potted-plant', 'upright', *shell(0, tub), *plates(1, *leaves), pivots=[(8, 15), (8, 10)], solid=(*plates(0, tub), *plates(1, *leaves)))
    grain = ease(lens(8, 0, 4.25, 2.5))
    pairs = [shift(turn(grain, 40, (8, 4.25)), 1.75, y) for y in (3, 6.75)]
    add('wheat', 'upright', *plates(0, shift(grain, 0, .75), *pairs, *[mirror(p) for p in pairs]), ('L', 0, 0, [(8, 7), (8, 14.25)]))
    fan = ease(join(common(disc(8, 7.75, 6.75), poly([(8, 16), (-2, 4), (-2, 0), (18, 0), (18, 4)], 0)), box(5.5, 12, 10.5, 15, 0)), .75)
    marked(add, 'seashell', 'square', fan, bar((8, 4), (8, 10)), bar((4.75, 5.25), (6.25, 9.5)), bar((11.25, 5.25), (9.75, 9.5)))



def food(add):
    marked(add, 'watermelon', 'square', bowl(8, 4.75, 7, .5), *[round_((x, y, .5), (x, y+.5, .5)) for x, y in ((5.5, 7.5), (8, 8.5), (10.5, 7.5))])
    berry = round_((8, 13, 2), (5.25, 6.5, 3.75), (10.75, 6.5, 3.75))
    leaf = poly([(3.25, .75), (8, 2.25), (12.75, .75), (8, 6)], [.5, .75, .5, .75])
    pips = [disc(6, 8.5, .75), disc(10, 8.5, .75), disc(8, 11, .75)]
    add('strawberry', 'upright', *rails(0, yielding(berry, leaf)), *plates(1, leaf), *plates(0, *pips), pivots=[(8, 15), (8, 4)],
        solid=(*plates(0, ease(cut(berry, grow(leaf), *pips))), *plates(1, leaf)))
    beads = [(4, 6.5), (8, 6.5), (12, 6.5), (6, 10), (10, 10), (8, 13.5)]
    add('grapes', 'upright', *plates(0, *[disc(x, y, 1.5) for x, y in beads]), ('U', 1, 0, circle_arc(11, 3.75, 3, 188, 240)), pivots=[(8, 3), (8, 4)])
    marked(add, 'avocado', 'upright', round_((8, 4.25, 3.25), (8, 9.75, 5.25)), disc(8, 9.75, 2.25))
    pace = 4*sin(radians(50))
    sway = [circle_arc(8+side*2*cos(radians(50)), 8+k*pace, 2, *ends) for k, side, ends in ((-1, -1, (-50, 50)), (0, 1, (230, 130)), (1, -1, (-50, 50)))]
    sauce = ribbon(sway[0]+sway[1][1:]+sway[2][1:])
    link = lean(cut(box(5.5, -.75, 10.5, 16.75, 2.5), sauce))
    bun = lean(ease(cut(box(2, 1.75, 14, 14.25, 5), box(4.5, -1, 11.5, 17, 0)), .5))
    loaf, meat = lean(box(2, 1.75, 14, 14.25, 5)), lean(box(5.5, -.75, 10.5, 16.75, 2.5))
    add('hot-dog', 'diagonal', *rails(0, yielding(loaf, meat)), *plates(1, link), pivots=[(8, 8), (8, 8)], solid=(*plates(0, *apart(bun)), *plates(1, link)))
    pail, chips = poly([(2.5, 7), (13.5, 7), (12, 15), (4, 15)], [.5, .5, 1, 1]), [box(x, y, x+1.5, 6, .25) for x, y in ((3.5, 2.5), (6, 1), (8.5, 1.75), (11, 3))]
    add('fries', 'upright', *shell(0, pail), *plates(1, *chips), pivots=[(8, 15), (8, 7)], solid=(*plates(0, pail), *plates(1, *chips)))
    husk = dome(8, 13.5, 5.25, .5)
    greens = apart(ease(cut(join(*[disc(*polar(8, 13.25, 5.5, a), 2) for a in (205, 237, 270, 303, 335)]), grow(husk))))
    add('taco', 'square', *shell(0, husk), *plates(1, *greens), pivots=[(8, 13), (8, 8)], solid=(*plates(0, husk), *plates(1, *greens)))
    dish, base = bowl(8, 7.75, 6.5, .5), box(5, 13.25, 11, 15, .5)
    strands = [('L', 1, 0, [(4.25, 5.75), (4.25, 2)]), ('L', 1, 0, [(7.25, 5.75), (7.25, 2)]), ('L', 1, 0, [(2, 3.25), (14, 1.75)])]
    add('noodles', 'square', *shell(0, dish), *plates(0, base), *strands, pivots=[(8, 15), (8, 7)], solid=(*plates(0, ease(join(dish, box(5, 12, 11, 15, .5)))), *strands))
    leg = lean(round_((8, 3.75, 4.25), (8, 9.25, 1.75)))
    knuckle = lean(ease(join(box(7.25, 11.75, 8.75, 15, 0), disc(7, 15, 1.25), disc(9, 15, 1.25)), .25))
    add('drumstick', 'diagonal', *shell(0, leg), *plates(0, knuckle), solid=plates(0, cut(leg, lean(arc(8, 3.75, 2.5, 190, 280))), knuckle))
    sweet, twist = disc(8, 8, 3.75), poly([(.75, 4.75), (3.5, 7), (3.5, 9), (.75, 11.25)], [.75, .5, .5, .75])
    twists = [turn(twist, -45), turn(mirror(twist), -45)]
    add('candy', 'diagonal', *shell(0, sweet), *plates(1, *twists), pivots=[(8, 8), (8, 8)], solid=(*plates(0, cut(sweet, turn(arc(8, 11.5, 3.5, 225, 315), -45))), *plates(1, *twists)))
    pop, stick = disc(8, 6, 5), ('L', 0, 0, [(8, 11), (8, 14.25)])
    add('lollipop', 'upright', *shell(1, pop), ('Q', 1, 0, circle_arc(8, 6, 2, 180, 400)), stick, pivots=[(8, 15), (8, 6)], solid=(*plates(1, cut(pop, arc(8, 6, 2.25, 180, 400))), stick))
    cream = ease(join(box(1.75, 5, 14.25, 9.75, 2.25), disc(8, 5, 4)), .75)
    pleats = [bar((6.25, 10.5), (6.5, 14)), bar((9.75, 10.5), (9.5, 14))]
    add('cupcake', 'upright', *shell(1, cream), bend([(3.75, 9), (4.75, 14.25), (11.25, 14.25), (12.25, 9)], [0, 1, 1, 0]), *plates(0, *pleats), pivots=[(8, 15), (8, 9)],
        solid=(*plates(1, cream), *plates(0, *apart(ease(cut(poly([(3.25, 10.75), (12.75, 10.75), (11.75, 15), (4.25, 15)], [.25, .25, 1, 1]), bar((6.5, 9), (6.75, 16)), bar((9.5, 9), (9.25, 16))))))))
    hood = ease(join(disc(4.25, 5.25, 3.25), disc(11.75, 5.25, 3.25), disc(8, 4.5, 3.5), box(3.5, 5, 12.5, 15, [0, 0, .75, .75])), .5)
    add('chef-hat', 'square', *shell(0, hood), *plates(0, bar((4.25, 11.25), (11.75, 11.25))), solid=plates(0, *apart(ease(cut(hood, bar((0, 11.25), (16, 11.25)))))))
    vat = box(2.5, 6.25, 13.5, 14, [.25, .25, 2.5, 2.5])
    lid = [('L', 1, 0, [(2, 4), (14, 4)]), ('L', 1, 0, [(8, 2), (8, 3.5)])]
    grips = [('L', 0, 0, [(1.75, 8.25), (3, 8.25)]), ('L', 0, 0, [(13, 8.25), (14.25, 8.25)])]
    add('pot', 'square', *shell(0, vat), *lid, *grips, pivots=[(8, 14), (3, 4)], solid=(*plates(0, vat), *lid, *grips))
    belly = ease(common(disc(8.75, 9.25, 5), box(4.5, 5, 16, 14, 0)), .5)
    limbs = [pen((12.25, 10.75), (14.25, 6.75)), ('U', 0, 0, circle_arc(4, 9, 2.25, 90, 270))]
    knob = [pen((6.75, 3.5), (10.75, 3.5), part=1), pen((8.75, 1.75), (8.75, 2.75), part=1)]
    add('teapot', 'square', *shell(0, belly), *limbs, *knob, pivots=[(8, 14), (8, 5)], solid=(*plates(0, belly), *limbs, *knob))
    carton = poly([(5, 1), (11, 1), (11, 3.5), (13, 7), (13, 15), (3, 15), (3, 7), (5, 3.5)], [.5, .5, .75, 1, 1.5, 1.5, 1, .75])
    add('milk', 'upright', *shell(0, carton), *plates(0, bar((3.75, 7), (12.25, 7))), solid=plates(0, *apart(ease(cut(carton, bar((0, 7), (16, 7)))))))


def travel(add):
    pod = ease(join(round_((5, 8.5, 3.25), (8, 8.5, 3.25)), poly([(8, 6.25), (15, 6.25), (15, 8), (9, 11)], 0)), .5)
    pane = ease(common(disc(5, 8.5, 2), box(0, 5, 4.75, 8.5, 0)))
    gear = [('L', 0, 0, [(3, 14.25), (11, 14.25)]), ('L', 0, 0, [(5, 11), (5, 14)]), ('L', 0, 0, [(8.5, 11), (8.5, 14)]), ('L', 1, 0, [(1.75, 2.5), (12.25, 2.5)]), ('L', 0, 0, [(7, 2.5), (7, 6)])]
    add('helicopter', 'square', *shell(0, pod), *gear, pivots=[(8, 8), (7, 2.5)], solid=(*plates(0, cut(pod, pane)), *gear))
    add('scooter', 'square', bend([(9.75, 2.5), (11.5, 2.5), (13, 12)], [0, .75, 0]), bend([(5, 12.5), (9.5, 12.5), (12, 8)], [0, 2, 0]), *plates(0, disc(3.25, 12.75, 2), disc(13, 12.75, 2)))
    big, small = (5, 10.75), (12.75, 12.75)
    cab = bend([(3.75, 5), (3.75, 1.75), (8.5, 1.75), (9.25, 6.5), (14.25, 6.5), (14.25, 9.5)], [0, .75, .75, .5, 1, 0])
    add('tractor', 'square', cab, *shell(1, disc(*big, 4)), *plates(1, disc(*big, 1)), *plates(2, disc(*small, 2)), pivots=[(8, 8), big, small],
        solid=(cab, *plates(1, cut(disc(*big, 4), disc(*big, 1.75))), *plates(2)))
    hull, deck = poly([(1, 8.5), (15, 8.5), (12.75, 14.5), (3.25, 14.5)], [.75, .75, 1.25, 1.25]), ease(join(box(3.5, 5, 11, 7.5, 0), box(7.5, 1.5, 9.5, 6, 0)))
    add('ship', 'square', *shell(0, hull), *plates(0, deck), solid=plates(0, hull, deck))
    boat, ports = box(3, 6.5, 15, 13.5, 3.5), [disc(x, 10, 1) for x in (6.75, 10.75)]
    rig = [bend([(9, 7), (9, 2.5), (11.25, 2.5)], [0, .75, 0]), ('L', 0, 0, [(1.75, 7.75), (1.75, 12.25)]), ('L', 0, 0, [(1.75, 10), (3.5, 10)])]
    add('submarine', 'square', *shell(0, boat), *plates(0, *ports), *rig, solid=(*plates(0, cut(boat, *ports)), *rig))
    silk = ease(cut(half(8, 8, 7), *[disc(x, 9.5, 2.25) for x in (3.75, 8, 12.25)]), .25)
    cords, crate = [('L', 0, 0, [(8-s*6.25, 7.75), (8-s, 12.75)]) for s in (1, -1)], plates(1, box(5.75, 12, 10.25, 15, .5))
    add('parachute', 'square', *shell(0, silk), *cords, *crate, pivots=[(8, 8), (8, 8)], solid=(*plates(0, silk), *cords, *crate))
    gondola = box(2.5, 6.5, 13.5, 15, 2)
    hang = [('L', 0, 0, [(8, 3), (8, 7)]), ('L', 0, 0, [(1.75, 4), (14.25, 1.75)])]
    add('cable-car', 'square', *shell(0, gondola), *plates(0, bar((3.25, 11.25), (12.75, 11.25))), *hang, solid=(*plates(0, cut(gondola, box(4, 8.25, 7.5, 11.25, .5), box(8.5, 8.25, 12, 11.25, .5))), *hang))
    add('bridge', 'square', *[('L', 0, 0, [(x, 2.75), (x, 13.25)]) for x in (4.25, 11.75)], ('L', 0, 0, [(1.75, 11), (14.25, 11)]),
        *[('U', 0, 0, circle_arc(x, 1.75, 5.5, a, b)) for x, a, b in ((.25, 45, 74), (8, 47, 133), (15.75, 106, 135))])
    tower = poly([(6, 6.5), (10, 6.5), (11.25, 15), (4.75, 15)], [.25, .25, .5, .5])
    lamp = ease(join(half(8, 3.25, 2.25), box(6.75, 3, 9.25, 5, 0), box(5, 4.25, 11, 5.5, 0)), .25)
    beams = [('L', 1, 0, [(13, 3.5), (14.25, 3)]), ('L', 1, 0, [(3, 3.5), (1.75, 3)])]
    add('lighthouse', 'upright', *plates(0, lamp), *shell(0, tower), *beams, pivots=[(8, 15), (8, 4)], solid=(*plates(0, lamp, *apart(ease(cut(tower, bar((0, 10.75), (16, 10.75), PEN))))), *beams))
    axis = (8, 6.75)
    add('ferris-wheel', 'square', *plates(1, ease(join(ring(*axis, 5, PEN), *[disc(*polar(*axis, 4.5, a), 1.25) for a in (30, -30, -90, -150, 150)]), .25)), *plates(0, disc(*axis, 1)),
        *[pen(axis, (x, 14.25)) for x in (4, 12)], pivots=[(8, 14), axis])
    marked(add, 'passport', 'upright', box(2, 1, 14, 15, 2), cut(disc(8, 6.5, 2.75), disc(8, 6.5, 1.25)), bar((5.5, 11.75), (10.5, 11.75)))
    letter = cut(poly([(5.5, 4), (11, 4), (11, 9.25), (7.25, 9.25), (7.25, 12), (5.5, 12)], [.25, 2.5, 2.5, .25, .25, .25]), box(7.25, 5.75, 9.5, 7.5, [.25, .75, .75, .25]))
    marked(add, 'parking', 'square', box(1.5, 1.5, 14.5, 14.5, 3), letter)
    fire, heart = round_((8, 7, 3), (8, 2, .75)), round_((8, 7.5, 1.25), (8, 5.5, .5))
    logs = [('L', 0, 0, [(2.5, 11.75), (13.5, 14.25)]), ('L', 0, 0, [(13.5, 11.75), (2.5, 14.25)])]
    add('campfire', 'square', *shell(1, fire), *logs, pivots=[(8, 14), (8, 10)], solid=(*plates(1, cut(fire, heart)), *logs))
    hub = (8, 6.5)
    add('wind-turbine', 'square', *plates(1, ease(join(disc(*hub, 1.25), *[turn(round_((8, 1.5, .5), (8, 5.5, 1)), a, hub) for a in (0, 120, 240)]))), pen((8, 9.5), (8, 14.25)), pen((5.5, 14.25), (10.5, 14.25)), pivots=[(8, 14), hub])


def health(add):
    add('microscope', 'square', ('U', 0, 0, circle_arc(7.25, 8.5, 5.75, -80, 90)), pen((3.25, 11.25), (8.75, 11.25)), pen((2.25, 14.25), (13.75, 14.25)), *plates(1, box(5, 1, 8.5, 8.5, [1, 1, .75, .75])), pivots=[(8, 14), (7, 8)])
    vial, lip = lean(box(5.25, .5, 10.75, 16.5, [.25, .25, 2.75, 2.75])), ('L', 0, 0, [(9.75, 1.75), (14.25, 6.25)])
    add('test-tube', 'diagonal', *shell(0, vial), lip, solid=(*plates(0, cut(vial, lean(bar((8, 5), (8, 11))))), lip))
    germ, spots = disc(8, 8, 4.5), [disc(7, 7, .75), disc(9, 9, .75)]
    knobs = [('L', 0, 0, [polar(8, 8, 4, a), polar(8, 8, 6.25, a)]) for a in range(30, 390, 60)]
    add('virus', 'disc', *shell(0, germ), *plates(0, *spots), *knobs, solid=(*plates(0, cut(germ, *spots)), *knobs))


def play(add):
    corners = [(8, -1), (12.75, 4.5), (8, 10), (3.25, 4.5)]
    sail = lean(poly(corners, .75))
    panes = apart(ease(cut(lean(poly(corners, 0)), lean(bar((8, -3), (8, 16))), lean(bar((0, 4.5), (16, 4.5)))), .25))
    tail = ('U', 1, 0, fillet_chain(spin([(8, 8.75), (8, 11), (10, 12.5), (6, 15), (8, 17)], 45), [0, 1, 1, 1, 0]))
    add('kite', 'diagonal', *shell(0, sail), *plates(0, lean(bar((8, 0), (8, 9)))), tail, pivots=[(8, 8), (8, 8)], solid=(*plates(0, *panes), tail))
    body = ease(join(disc(8, 13, 3.75), disc(8, 8.5, 2.75), box(7.25, 0, 8.75, 7, 0), box(6.5, -.75, 9.5, 1.5, [.5, .5, 0, 0])))
    bout = lean(ease(join(disc(8, 12.75, 4), disc(8, 8.25, 3)), .75))
    add('guitar', 'diagonal', *shell(0, bout), ('L', 0, 0, [along(-7), along(-2)]), *plates(0, lean(box(6.25, -1, 9.75, 1.75, .5)), lean(disc(8, 11.5, 1))),
        solid=plates(0, lean(cut(body, disc(8, 10.75, 1.25)))))
    keys = box(1, 2, 15, 14, 2)
    marks = [join(box(x, 0, x+2.5, 8.75, 0), bar((x+1.25, 8), (x+1.25, 16), AIR, False)) for x in (4.25, 9.25)]
    add('piano', 'square', *shell(0, keys), *plates(0, *[ease(common(m, grow(keys, -.75))) for m in marks]), solid=plates(0, *apart(ease(cut(keys, *marks)))))
    skin = box(1.75, 5, 14.25, 14.5, [.5, .5, 2.5, 2.5])
    sticks = [('L', 1, 0, [(2, 1.75), (6.5, 3.25)]), ('L', 1, 0, [(14, 1.75), (9.5, 3.25)])]
    add('drum', 'square', *shell(0, skin), *plates(0, bar((2.5, 8.5), (13.5, 8.5))), *sticks, pivots=[(8, 14), (8, 4)], solid=(*plates(0, *apart(ease(cut(skin, bar((0, 8.5), (16, 8.5)))))), *sticks))
    ball = disc(8, 8, 7)
    add('volleyball', 'disc', *shell(0, ball), *[('Q', 0, 0, circle_arc(*polar(8, 8, 6.5, a), 6.5, a+122.5, a+180)) for a in (30, 150, 270)],
        solid=plates(0, *apart(ease(cut(ball, *[arc(*polar(8, 8, 6.5, a), 6.5, a+80, a+184, AIR, False) for a in (30, 150, 270)])))))
    board, barrel = disc(7, 9, 6), ('L', 1, 0, [(7, 9), (12.25, 3.75)])
    vanes = poly([(10.5, 5.5), (10.5, 3.25), (13.25, .75), (13.25, 2.75), (15.25, 2.75), (12.75, 5.5)], .5)
    add('dart', 'square', *shell(0, board), barrel, *plates(1, vanes), pivots=[(7, 9), (7, 9)], solid=(*plates(0, ease(cut(board, grow(bar((6.5, 9.5), (15, 1), PEN))))), barrel, *plates(1, vanes)))
    add('skateboard', 'strip', bend([(1.75, 5.25), (3.5, 7.25), (12.5, 7.25), (14.25, 5.25)], [0, 1.5, 1.5, 0]), *plates(1, disc(4.75, 10.5, 1.5), disc(11.25, 10.5, 1.5)), pivots=[(8, 8), (8, 10.5)])
    marked(add, 'whistle', 'square', ease(join(disc(5.75, 9.25, 4.75), poly([(5.75, 4.5), (15, 4.5), (15, 8), (9.5, 8), (8, 9)], [0, .5, .5, 0, 0]))), disc(5.75, 9.25, 1.75))
    stem = poly([(7.25, 6), (8.75, 6), (10.75, 15), (5.25, 15)], 0)
    leaf_, foot = round_((8, 1.5, .5), (11.25, 8.5, 3), (4.75, 8.5, 3)), poly([(7.25, 9.75), (8.75, 9.75), (10.75, 15), (5.25, 15)], .25)
    add('spade', 'upright', *shell(0, leaf_), *plates(0, foot), solid=plates(0, ease(join(leaf_, stem), .5)))
    clover = ease(join(disc(8, 4.25, 3.25), disc(4.25, 9, 3.25), disc(11.75, 9, 3.25)), .5)
    add('club', 'upright', *shell(0, clover), *plates(0, foot), solid=plates(0, ease(join(clover, stem), .5)))
    bag, tail_ = round_((8, 6.25, 5.25), (8, 10.75, 1)), fillet_chain([(8, 11.5), (8, 12.75), (9, 13.25), (8.75, 14.5)], [0, .5, .5, 0])
    add('balloon', 'upright', *shell(0, bag), ('Q', 1, 0, tail_), pivots=[(8, 7), (8, 12)], solid=plates(0, ease(join(cut(bag, arc(8, 6.25, 3.25, 190, 260)), ribbon(tail_)), .25)))
    hog, ear = box(1.25, 4.75, 13.25, 12.75, 4), poly([(8.5, 5.5), (12, 2), (12, 6.75), (9.5, 6.25)], .5)
    ends = [box(3.75, 11.5, 6, 14.75, .75), box(8.75, 11.5, 11, 14.75, .75), box(11.5, 7.5, 15, 10.75, 1)]
    add('piggy-bank', 'square', *shell(0, hog), *plates(0, *ends, ear), *plates(1, disc(5, 2.5, 1.5)), pivots=[(8, 14), (5, 2.5)],
        solid=(*plates(0, cut(ease(join(hog, ear, *ends), .5), disc(10, 8.25, .75))), *plates(1, disc(5, 2.25, 1.5))))


def draw(add):
    nature(add)
    food(add)
    travel(add)
    health(add)
    play(add)
