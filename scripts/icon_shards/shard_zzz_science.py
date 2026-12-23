"""The laboratory, the bench and the warnings on their doors.

The trefoil is not here: it is `nuclear-power`. A dish of cultures is a moon or a biscuit at 16 px, and a pair of coins with its lid beside it.
A multimeter with its leads on one side is a pump with its hose, and with one on either side a robot.
"""
from icon_bodies import carved
from icon_cut import PEN, box, cut, disc, ease, grow, pen, plates, rails, round_, shell, trim
from icon_geom import circle_arc, circle_circle_intersect, fillet_chain, polar
from icon_parts import bead, bend, lean, leaned, ring_, steady, wall, wisp
from icon_shards.shard_b_agent_state_comm import BELL, CLAPPER


def laboratory(add):
    # Straight and open, with a lip on both sides, where `flask` is a cone with a rim. The level lies between the two marks of the scale and
    # is a part of its own, for it stays level while the glass is swung.
    left, right, level = 3.5, 12.5, 7.75
    glass = bend([(1.75, 1.75), (left, 1.75), (left, 14.25), (right, 14.25), (right, 1.75), (14.25, 1.75)], [0, .75, 2, 2, .75, 0])
    over, under = [('G', 0, 0, [(9.5, y), (right, y)]) for y in (4.75, 10.75)]
    # Filled, it is still a glass: open over the level and full under it, where it was a black block. What is in it ends on the middle of the wall,
    # so no edge stands out at any pen, and its surface is a line of its own.
    add('beaker', 'square', glass, over, under, ('G', 1, 0, [(left, level), (right, level)]), pivots=[(8, 1.75), (8, level)],
        solid=(glass, *plates(0, box(left, level, right, 14.25, [.25, .25, 2, 2])), pen((9.5, 4.75), (right-.25, 4.75)), pen((left+.25, level), (right-.25, level), part=1),
               *carved([pen((9.5, 10.75), (10.75, 10.75))], True)))

    # The flame is wider than what it burns on, and leans as that of `campfire` does: a small one made a candle of it. The hose runs down to the
    # bench, for one that turns up is the handle of a candlestick.
    x, y, r, tip, side, hollow = 6.5, 4.75, 2.5, (7.75, 1.5, .5), 5.25, 4
    flank = *circle_circle_intersect(tip[:2], side-tip[2], (x, y), side-r, -1)[0], side
    bay = *circle_circle_intersect(tip[:2], hollow+tip[2]+.01, (x, y), hollow+r+.01, -1)[0], -hollow
    fire, bench = steady(1, round_(tip, bay, (x, y, r), flank)), bend([(2.75, 14.25), (10.25, 14.25)], [])
    hose = bend([(x+1.5, 11.25), (13.75, 11.25), (13.75, 14.25)], [0, 2, 0])
    pipe = 'F', 0, 0, fillet_chain([(x-1.5, 14.25), (x-1.5, 9), (x+1.5, 9), (x+1.5, 14.25)], [0, .5, .5, 0])
    add('bunsen-burner', 'square', *fire, pipe, hose, bench, pivots=[(8, 14), (x, 7.25)])

    # No two of its atoms are alike and none stands across from another: three equal ones about a middle are `virus` or a toy that spins.
    core, wide = (7.25, 8.5), 3.25
    add('molecule', 'square', ring_(*core, wide), *[p for a, reach, r in ((-45, 7, 2), (90, 6, 1.5), (195, 6, 1.5)) for p in (
        pen(polar(*core, wide-.5, a), polar(*core, reach, a)), bead(*polar(*core, reach, a), r))])


def bench(add):
    # Two leads that come in from two sides, each to its own pad. Both from one side are a letter, two straight ones are `sliders`.
    board = 'B', 0, 11, [(1.5, 1.5), (14.5, 1.5), (14.5, 14.5), (1.5, 14.5)]
    leads = [('Q', 0, 0, fillet_chain(*run)) for run in (
        ([(5.25, 2.25), (5.25, 5.25), (7.25, 7.25), (7.25, 10)], [0, 1, 1, 0]), ([(13.75, 9.25), (10.5, 9.25), (10.5, 6)], [0, 1, 0]))]
    add('circuit-board', 'square', board, *leads, bead(7.25, 10.25, 1.5), bead(10.5, 5.5, 1.5))

    # The tip is a cone, thickest where it leaves the shaft, and smokes. A guard before the grip made `pipette` of it.
    grip, tip = lean(box(5.5, -2, 10.5, 5.5, [2.5, 2.5, 1, 1])), lean(round_((8, 10.75, 1.25), (8, 14.75, .75)))
    add('soldering-iron', 'square', *shell(0, grip), leaned(0, (8, 5), (8, 11)), *plates(0, tip), wisp(3.25, 5.75, 1), pivots=[(8, 8), (3.25, 11.5)])

    # One wide window and not two eyes, for with them it was a skull. The filters are masses in both looks and stand before the cheeks: only touching
    # its wall, they left the mask a pin on a map. The chin comes down between them, filled cut off level, or it had horns.
    mask, window, cans = round_((8, 7, 6), (8, 11, 3.75)), box(4.5, 4.75, 11.5, 8, 1.5), [(x, 12.25, 2.75) for x in (3.5, 12.5)]
    filters = [bead(*can) for can in cans]
    add('gas-mask', 'square', wall(0, mask), *plates(0, window), *filters, pivots=[(8, 8)],
        solid=(*plates(0, cut(ease(cut(mask, box(0, 13.5, 16, 20, 0), *[grow(disc(*can)) for can in cans]), .5), window)), *filters))

    # Two arms that turn in behind it say that it is worn, the light on it that one sees through: without them it is `vr-headset`. A strap that
    # goes over it from side to side was the roof of `car`. An arm ends on the middle of the rim.
    glass = round_((4, 8.5, 3), (12, 8.5, 3), (12, 11, 3), (8, 14, -2), (4, 11, 3))
    arms = [run for side in (0, 16) for run in rails(0, trim(
        fillet_chain([(abs(side-x), y) for x, y in ((5.5, 2.25), (3, 2.25), (3, 8))], [0, 1.5, 0]), grow(glass, -PEN/2)))]
    gleam = 'G', 0, 0, [(4.5, 10), (5.75, 8.75)]
    add('safety-goggles', 'square', wall(0, glass), *arms, gleam, solid=(*plates(0, glass), *arms, gleam))


def warnings(add):
    # Three open rings round a small one, and each touches it. Without the white in the middle they were three hooks. A sign, so it is the same in
    # both looks.
    y, small, large = 8.5, 2, 2.5
    add('biohazard', 'square', *[('U', 0, 0, circle_arc(*polar(8, y, small+large, a), large, a+45, a+315)) for a in (-90, 30, 150)],
        wall(0, disc(8, y, small+PEN/2)), pivots=[(8, y)])
    # The frame of `alert-triangle`. The bolt is as high as the mark there, so it is steeper than that of `hydro-power`: the
    # peak leaves it no room to the right.
    bolt = pen(*[(8+x, 8.25+y) for x, y in ((.375, -2.5), (-1.25, 0), (1.25, 0), (-.375, 2.5))], part=1)
    add('high-voltage', 'triangle', ('B', 0, 8, [(8, 1), (15, 14), (1, 14)]), *carved([bolt]), pivots=[(8, 8.25)]*2)
    # `bell` itself and `flame` on it at less than half its size, which swings with the bell. On a box beside a handle it was a card with a face.
    y, k = 7.25, .41
    fire = round_((8+.75*k, y-8.5*k+.5, .5), (8, y, 5.5*k), (8-4.5*k, y-5*k+.5, .5), (8-1.75*k, y-4*k, -.5))
    add('fire-alarm', 'upright', BELL, *CLAPPER, *steady(0, fire), pivots=[(8, 1.75)]*2)


def draw(add):
    laboratory(add)
    bench(add)
    warnings(add)
