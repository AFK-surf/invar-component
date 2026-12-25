"""Objects, creatures, games, parcels and hands."""
from math import cos, radians, sin

from icon_bodies import carved, heart_line
from icon_cut import (
    AIR, PEN, apart, bar, box, common, cut, disc, ease, grow, join, mirror,
    pen, plates, poly, rail, rails, ribbon, round_, shell, solid, turn,
)
from icon_geom import circle_arc, circle_circle_intersect, fillet_chain, line, polar, valley
from icon_parts import bead, behind, bend, curve, lean, leaned, moored, ring_, spark, spokes, wisp, yielding


def draw(add):
    # whale-tail: wide sweeping outer fluke contour with crisp central V-notch and slender stock above water
    water = ('U', 0, 0, fillet_chain(
        [(1.75, 12.75), (4.875, 14.25), (8, 12.75), (11.125, 14.25), (14.25, 12.75)],
        [0, 1.75, 1.75, 1.75, 0]))
    fluke = poly(
        [(8.0, 5.25), (11.0, 2.5), (15.0, 5.0), (11.75, 7.25), (9.0, 8.75),
         (8.75, 11.25), (7.25, 11.25), (7.0, 8.75), (4.25, 7.25), (1.0, 5.0), (5.0, 2.5)],
        [.25, 1.5, .5, 1.5, 1.25, .25, .25, 1.25, 1.5, .5, 1.5])
    add('whale-tail', 'square', water, *shell(1, fluke),
        pivots=[(8, 12.75), (8, 11.25)],
        solid=(water, *plates(1, fluke)), soft=(1,))

    # bug-spray: upright cylinder spray can, tapered shoulder, nozzle on top, carved X, mist bursting from nozzle
    can_body = poly(
        [(1.0, 6.75), (3.0, 4.0), (8.0, 4.0), (10.0, 6.75), (10.0, 14.75), (1.0, 14.75)],
        [.75, .75, .75, .75, 1.25, 1.25])
    nozzle = box(4.25, 1.25, 6.75, 4.0, [.75, .75, .25, .25])
    bx0, bx1, by0, by1 = 3.75, 7.25, 9.0, 12.5
    x1 = pen((bx0, by0), (bx1, by1), part=0)
    x2 = pen((bx0, by1), (bx1, by0), part=0)
    x_cut = ease(join(bar((bx0, by0), (bx1, by1), AIR), bar((bx0, by1), (bx1, by0), AIR)), .25)
    mist = [bead(x, y, .75, i) for i, (x, y) in enumerate(((11.5, 2.25), (14.0, 4.0)), 1)]
    add('bug-spray', 'square', *shell(0, can_body), *plates(0, nozzle), x1, x2, *mist,
        pivots=[(5.5, 10), (7.0, 2.75), (7.0, 2.75)],
        solid=(*plates(0, cut(can_body, x_cut), nozzle), *mist))

    # sandbox: wide tray with enlarged sand mound arc and shovel planted in sand
    tray = box(1, 9.75, 15, 14.5, [.5, .5, 1.5, 1.5])
    mound_arc = curve(0, circle_arc(6.5, 12.25, 5.5, 207, 333))
    shovel_s = pen((12.75, 2.25), (10.0, 9.25), part=1)
    shovel_h = pen((11.0, 1.5), (14.5, 3.0), part=1)
    add('sandbox', 'square', *shell(0, tray), mound_arc, shovel_s, shovel_h,
        pivots=[(8, 12.25), (11.5, 5.75)],
        solid=(*plates(0, tray), mound_arc, shovel_s, shovel_h))

    # rocking-horse: wooden horse on a curved rocker (r=12.75 -> Carry dx=1.34 at 4 deg)
    rocker = curve(0, circle_arc(8, 1.5, 12.75, 62, 118))
    leg_l = pen((5.5, 8.5), (4.5, 13.5))
    leg_r = pen((10.5, 8.5), (11.5, 13.5))
    torso = box(3.75, 6, 11.75, 9.5, 1.75)
    neck = poly([(8.75, 7), (10.75, 2.25), (12.75, 3), (11.5, 7.75)], [.5, 1, .75, .5])
    snout = poly([(11, 2.25), (14.5, 3.75), (13.75, 5.75), (10.5, 4.75)], [.5, .75, .75, .5])
    horse = ease(join(torso, neck, snout), .5)
    tail_ = bend([(4.25, 6.75), (2, 7.75), (2, 10.5)], [0, 1.5, 0])
    add('rocking-horse', 'square', rocker, leg_l, leg_r, *shell(0, horse), tail_,
        pivots=[(8, 14.25)],
        solid=(rocker, leg_l, leg_r, *plates(0, horse), tail_), soft=True)

    # floor-sign: A-frame caution sign with exclamation mark
    front = poly([(5.5, 1.5), (10.5, 1.5), (13.25, 14.5), (2.75, 14.5)], [1, 1, 1, 1])
    rear_leg = pen((12.25, 12.25), (14.25, 14.25))
    stem = ('G', 1, 0, [(8, 5.25), (8, 8.5)])
    dot_ = ('K', 1, 0, [(8, 11.25), (1, 0)])
    add('floor-sign', 'square', *shell(0, front),
        pen((1.75, 14.25), (3.5, 12.25)), rear_leg, stem, dot_,
        pivots=[(8, 14), (8, 8.5)],
        solid=(*plates(0, cut(front, bar((8, 4.75), (8, 9), AIR), disc(8, 11.25, 1))),
               pen((1.75, 14.25), (3.5, 12.25)), rear_leg))

    # blueprint: horizontally rolled drawing (scroll rotated 90 deg)
    half_s = [(1.75, 14.25), (1.75, 3.75), (10.75, 3.75), (10.75, 1.75)]
    sheet_b = fillet_chain([*half_s, *[(16 - x, 16 - y) for x, y in half_s]], [1.75, 1.75, .25, 1.75] * 2, True)
    plan_bars = [bar((5.75, y), (10.25, y)) for y in (6.5, 9.5)]
    add('blueprint', 'tray', ('U', 0, 0, sheet_b), *plates(1, *plan_bars),
        pivots=[(8, 8), (8, 8)],
        solid=plates(0, cut(ease(grow(solid(sheet_b), .75)), *plan_bars)))

    # steam-bowl: deep bowl on foot (part 0) with three rising steam wisps (parts 1-3)
    dish = box(1.5, 7, 14.5, 13.5, [.75, .75, 5.5, 5.5])
    foot = pen((5.25, 14.25), (10.75, 14.25))
    steam3 = [wisp(x, 3.5, i, r=1.5, a=38) for i, x in ((1, 4.25), (2, 8), (3, 11.75))]
    add('steam-bowl', 'square', *shell(0, dish), foot, *steam3,
        pivots=[(8, 13), (4.25, 6.5), (8, 6.5), (11.75, 6.5)],
        solid=(pen((2.25, 7.75), (13.75, 7.75)),
               *plates(0, ease(common(dish, box(0, 9.25, 16, 16, 0)), .5)), foot, *steam3))

    # cooking: side-view pot with one full-width horizontal rim matching pot/frying-pan and wooden spoon
    pot_body = box(2.75, 7.25, 13.25, 14.25, [.25, .25, 3.25, 3.25])
    rim_line = pen((1.75, 7.25), (14.25, 7.25))
    spoon_s = pen((8.0, 7.0), (12.0, 2.0), part=1)
    spoon_h = turn(box(11.25, 1.5, 13.0, 3.5, .75), 38, (12.125, 2.5))
    add('cooking', 'square',
        bend([(2.75, 7.25), (2.75, 13.5), (13.25, 13.5), (13.25, 7.25)], [0, 3.0, 3.0, 0]),
        rim_line, spoon_s, *plates(1, spoon_h),
        pivots=[(8, 13.5), (8, 7.25)],
        solid=(*plates(0, pot_body), rim_line, spoon_s, *plates(1, spoon_h)))

    # apple-book: exact apple silhouette from shard_e_world.py scaled onto a closed horizontal book
    q = lambda v: round(v * 4) / 4
    s_a = 0.58
    sc = lambda x, y, r: (8 + (x - 8) * s_a, 9.0 + (y - 15) * s_a, q(r * s_a))
    up_s = sc(5.25, 8, 3.75)
    low_s = sc(6.5, 12, 3)
    side_s = q(8 * s_a)
    over_s = lambda w: (16 - w[0], *w[1:])
    cleft_s = valley(up_s[:2], up_s[2], over_s(up_s)[:2], up_s[2], .5, -1)
    dent_s = valley(over_s(low_s)[:2], low_s[2], low_s[:2], low_s[2], .5, -1)
    xa, ya = min(circle_circle_intersect(over_s(up_s)[:2], side_s - up_s[2], over_s(low_s)[:2], side_s - low_s[2], s)[0] for s in (1, -1))
    apple_body = round_(up_s, (*cleft_s, -.5), over_s(up_s), (xa, ya, side_s), over_s(low_s), (*dent_s, -.5), low_s, (16 - xa, ya, side_s))
    cover = bend([(13.25, 10.5), (2.75, 10.5), (2.75, 14.25), (13.25, 14.25)], [0, 1.75, 1.75, 0])
    spine_plate = ease(cut(box(1.75, 9.75, 14.25, 15, [2.25, .75, .75, 2.25]), box(4, 11.25, 16, 13.5, .5)), .5)
    stem = pen((8, 1.25), (8, 3.0), part=1)
    add('apple-book', 'square', cover, *shell(0, apple_body), stem,
        pivots=[(8, 12.5), (8, 3.0)],
        solid=(*plates(0, spine_plate, apple_body), stem), soft=(0,))

    # amphora: two-handled cracked vessel (distinct from smooth handleless vase)
    x, y = max(valley((10.5, 1.75), .75, (8, 8.5), 4.5, 2.25, s) for s in (1, -1))
    jar = round_((10.5, 1.75, .75), (x, y, -2.25), (8, 8.5, 4.5), (9.75, 13.75, 1.25),
                 (6.25, 13.75, 1.25), (8, 8.5, 4.5), (16 - x, y, -2.25), (5.5, 1.75, .75))
    ear_l = bend([(5.75, 2.75), (1.5, 2.75), (1.5, 8), (4.25, 8)], [0, 2, 2, 0])
    ear_r = bend([(10.25, 2.75), (14.5, 2.75), (14.5, 8), (11.75, 8)], [0, 2, 2, 0])
    crack = ('G', 0, 0, [(8, 6.5), (6.75, 8.25), (8.5, 9.75), (7.5, 11.75)])
    add('amphora', 'upright', *shell(0, jar), ear_l, ear_r, crack,
        solid=(*plates(0, jar), ear_l, ear_r, crack))

    # 15-17. medal-1, medal-2, medal-3: same silhouette as medal with digits 1, 2, 3
    tails_raw = [poly([(8 + s * 5.75, 1), (8 + s * 2.25, 1), (8 + s * .5, 4), (8 + s * 3.75, 5.25)], .25) for s in (-1, 1)]
    coin = disc(8, 10.25, 4.75)
    tails = [ease(cut(t, grow(coin))) for t in tails_raw]
    d1 = [pen((7.25, 8.75), (8.25, 7.75), part=1), pen((8.25, 7.75), (8.25, 12.75), part=1)]
    d2 = [curve(1, circle_arc(8, 8.5, 1.25, 180, 395)), pen((9, 9.25), (6.75, 12), part=1), pen((6.75, 12), (9.5, 12), part=1)]
    d3 = [curve(1, circle_arc(8, 9, 1.25, 200, 445)), curve(1, circle_arc(8, 11.5, 1.25, -85, 155))]
    for n, dmarks in ((1, d1), (2, d2), (3, d3)):
        add(f'medal-{n}', 'upright', *plates(0, *tails), *shell(1, coin), *dmarks,
            pivots=[(8, 1), (8, 10.25)],
            solid=(*plates(0, *tails), *plates(1, coin), *carved(dmarks, True)))

    # delivery-bike: step-through moped with rear cargo box (spokes hidden for Ride)
    spots = (3.5, 12.5), (12.5, 12.5)
    tyres = [disc(*p, 2.25) for p in spots]
    cargo = box(1, 3.25, 6.25, 8, .75)
    frame = bend([(1.75, 8.75), (6.75, 8.75), (7.75, 12.5), (10.5, 12.5)], [0, 1, 1, 0])
    column = bend([(9.25, 2.75), (10.75, 2.75), polar(*spots[1], 1.75, -100)], [0, .75, 0])
    axles = [(*p, 2.25) for p in spots]
    add('delivery-bike', 'square', *shell(0, cargo), frame, column,
        *[ring_(*a) for a in axles], *spokes(*axles), hidden=(1, 2),
        pivots=[(8, 8), *spots],
        solid=(*plates(0, cargo), frame, column, *plates(0, *tyres), *spokes(*axles, full=True)))

    # package-fast: parcel with open left side + 3 speed lines (matching mail-fast)
    wall = bend([(6, 14), (14.25, 14), (14.25, 5.5), (11.75, 1.75), (6, 1.75)], [0, 1.75, .75, 1, 0])
    seam = pen((6, 6), (14, 6))
    tape = pen((10, 2.25), (10, 6))
    lines = [pen((1.5, y), (3.5, y), part=1) for y in (5.5, 8.5, 11.5)]
    solid_body = cut(poly([(6, 1.5), (12, 1.5), (14.75, 5.5), (14.75, 14.25), (6, 14.25)], [0, 1, 0, 1.75, 0]),
                     bar((5, 6), (15.5, 6), AIR, False), bar((10, 0), (10, 6), AIR, False))
    add('package-fast', 'square', wall, seam, tape, *lines,
        pivots=[(8, 8), (2.5, 8.5)],
        solid=(*plates(0, *apart(ease(solid_body, .25))), *lines))

    # package-block: parcel with ban badge matching folder-block
    bx, by, br = 11.25, 11.25, 3.75
    ban_out = [
        ring_(bx, by, br, part=1),
        ('S', 1, 0, [polar(bx, by, br - 1.0, 225), polar(bx, by, br - 1.0, 45)]),
    ]
    ban_sol = plates(1, *apart(ease(cut(disc(bx, by, br + .75), bar((bx - br, by - br), (bx + br, by + br), PEN)), .5)))
    p_shape = poly([(4, 1), (12, 1), (15, 5.5), (15, 14.5), (1, 14.5), (1, 5.5)], [1, 1, .75, 2, 2, .75])
    lid = apart(ease(cut(poly([(4, 1), (12, 1), (15, 5), (1, 5)], [1, 1, .5, .5]), bar((8, 0), (8, 9)))))
    front = ease(apart(cut(box(1, 6, 15, 14.5, [.5, .5, 2, 2]), grow(disc(bx, by, br + .75))))[0], .5)
    add('package-block', 'square', *rails(0, yielding(p_shape, disc(bx, by, br))),
        ('G', 0, 0, [(2, 6.25), (8.0, 6.25)]), ('G', 0, 0, [(8, 2), (8, 6.25)]),
        *ban_out, pivots=[(8, 8), (bx, by)],
        solid=(*plates(0, *lid, front), *ban_sol))

    # payment-flow: exact equilateral ring of 3 dots connected by 3 arcs (for Spin 120)
    ox, oy, ring_r = 8, 8.75, 5.5
    nodes = [(ox + ring_r * cos(radians(a)), oy + ring_r * sin(radians(a))) for a in (-90, 30, 150)]
    dots = [bead(x, y, 1.75, 0) for x, y in nodes]
    arcs = [('U', 0, 0, circle_arc(ox, oy, ring_r, a0, a1)) for a0, a1 in ((-52, -8), (68, 112), (188, 232))]
    add('payment-flow', 'square', *dots, *arcs,
        pivots=[(ox, oy)])

    # heart-dollar: heart holding a carved dollar sign
    h_out = heart_line()
    dollar = [curve(1, line((9.25, 5.25), (7.5, 5.25)), circle_arc(7.5, 6.25, 1, -90, -270),
                    line((7.5, 7.25), (8.5, 7.25)), circle_arc(8.5, 8.25, 1, -90, 90),
                    line((8.5, 9.25), (6.75, 9.25))),
              ('S', 1, 0, [(8, 4.25), (8, 10.25)])]
    add('heart-dollar', 'square', ('V', 0, 0, h_out), *carved(dollar, True),
        pivots=[(8, 8), (8, 7.25)])

    # thumbs-up-down: one thumb up (left) and one thumb down (right)
    tu_body = poly([(1.5, 5.5), (3.5, 5.5), (4.5, 2), (6.5, 2), (6.25, 5.25), (7.5, 5.25), (7.25, 9.75), (1.5, 9.75)],
                   [.5, .25, .75, .75, .25, .75, 1, .5])
    td_body = poly([(14.5, 10.5), (12.5, 10.5), (11.5, 14), (9.5, 14), (9.75, 10.75), (8.5, 10.75), (8.75, 6.25), (14.5, 6.25)],
                   [.5, .25, .75, .75, .25, .75, 1, .5])
    add('thumbs-up-down', 'square', *shell(0, tu_body), *shell(1, td_body),
        pivots=[(1.5, 7.5), (14.5, 8.5)],
        solid=(*plates(0, tu_body), *plates(1, td_body)), soft=True)

    # face-retouch: left face profile (part 0) with sparkle on right (part 1 for Twinkle)
    brow_cheek = curve(0, circle_arc(8, 8, 6.25, 110, 250))
    eye_l = bead(5.5, 7, 1, 0)
    smile_l = curve(0, circle_arc(7.5, 9, 2.5, 105, 155))
    gem = plates(1, spark(11.75, 5.25, 2.5))
    add('face-retouch', 'square', brow_cheek, eye_l, smile_l, *gem,
        pivots=[(8, 8), (11.75, 5.25)], soft=(0,))
