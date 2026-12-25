"""Additional automotive, seat, fluid, emission, audio, fan and garage icons."""
from icon_bodies import TYRE, bang, carved
from icon_cut import apart, bar, box, cut, disc, ease, grow, join, pen, plates, poly, rails, round_, shell, shift, turn
from icon_geom import arrowhead, circle_arc, fillet_chain, line, polar, spin
from icon_parts import bend, cloud, curve, moored, ring_, spokes, wisp
from icon_shards.shard_z_traffic import car_seat


def _flip_shape(shape, cx=8.0):
    return [[(cx * 2 - x, y) for x, y in loop] for loop in shape]


def _gear_ring(cx=8.0, cy=8.0, outer=6.75, inner=4.75, teeth=8):
    """8-tooth transmission gear ring with roomy interior for a mark or wave."""
    pts = []
    step = 360.0 / teeth
    for i in range(teeth):
        a = i * step - 90
        pts.append(polar(cx, cy, outer, a - step * 0.18))
        pts.append(polar(cx, cy, outer, a + step * 0.18))
        pts.append(polar(cx, cy, inner + 0.5, a + step * 0.36))
        pts.append(polar(cx, cy, inner + 0.5, a + step * 0.64))
    return ease(poly(pts, 0.25), 0.25)


def _wave_pts(cx=8.0, y=8.5, half=3.25, amp=0.75):
    return [
        (cx - half, y),
        (cx - half * 0.5, y - amp),
        (cx, y),
        (cx + half * 0.5, y + amp),
        (cx + half, y),
    ]


def _wave_line(cx=8.0, y=8.5, half=3.25, amp=0.75, part=0):
    return curve(part, fillet_chain(_wave_pts(cx, y, half, amp), [0, 0.75, 0.75, 0.75, 0]))


def _seat_unified(dx=0.0, dy=0.0):
    """Unified large seat matching car_seat proportions (backrest 4.25 wide, cushion 4.25 tall, ~9.0x11.0)."""
    tilt = lambda pts: spin(pts, -11.5, (dx + 2.0, dy + 11.25))
    a, b, c = tilt([(dx + 2.0, dy + 3.0), (dx + 6.25, dy + 3.0), (dx + 6.25, dy + 10.5)])
    lap = b[0] + (dy + 7.0 - b[1]) / (c[1] - b[1]) * (c[0] - b[0]), dy + 7.0
    body = poly([a, b, lap, (dx + 11.0, dy + 7.0), (dx + 11.0, dy + 11.25), (dx + 2.0, dy + 11.25)],
                [1.25, 1.25, 0.5, 1.5, 1.5, 1.5])
    head = poly(tilt([(dx + 2.0, dy + 0.25), (dx + 6.25, dy + 0.25), (dx + 6.25, dy + 2.25), (dx + 2.0, dy + 2.25)]), 1.0)
    return body, head


def seats_and_cars(add):
    s_body, s_head, _ = car_seat()

    # seat-massage: lumbar massage wave beside the backrest.
    m_wave = curve(1, fillet_chain([(10.75, 2.5), (9.75, 4.75), (11.75, 7.0), (10.75, 9.0)], [0, 1.0, 1.0, 0]))
    add('seat-massage', 'square', *shell(0, s_body), *plates(0, s_head), m_wave,
        pivots=[(8, 8), (10.75, 5.75)], solid=(*plates(0, s_body, s_head), m_wave))

    # The arrow says which way the back goes. It stands still: only the back would go, and it is one piece with the seat.
    back = pen((14.5, 5.25), (10.5, 5.25)), ('S', 0, 0, arrowhead((9.75, 5.25), 180, 2.25))
    add('seat-recline', 'square', *back, *shell(0, s_body), *plates(0, s_head), pivots=[(8, 8)],
        solid=(*back, *plates(0, s_body, s_head)))

    # seat-slide: standard car_seat sliding horizontally (part 1) beside fixed left/right chevrons (part 0).
    ch_l = bend([(10.75, 3.0), (9.0, 4.75), (10.75, 6.5)], [0, 0.5, 0], 0)
    ch_r = bend([(13.0, 3.0), (14.75, 4.75), (13.0, 6.5)], [0, 0.5, 0], 0)
    add('seat-slide', 'square', ch_l, ch_r, *shell(1, s_body), *plates(1, s_head),
        pivots=[(11.875, 4.75), (8, 8)], solid=(ch_l, ch_r, *plates(1, s_body, s_head)))

    # seat-height: standard car_seat with small chevrons-up-down in the seat-fan pocket.
    ch_up = bend([(10.5, 4.0), (12.25, 2.25), (14.0, 4.0)], [0, 0.5, 0], 1)
    ch_dn = bend([(10.5, 6.25), (12.25, 8.0), (14.0, 6.25)], [0, 0.5, 0], 1)
    add('seat-height', 'square', *shell(0, s_body), *plates(0, s_head), ch_up, ch_dn,
        pivots=[(8, 8), (12.25, 5.125)], solid=(*plates(0, s_body, s_head), ch_up, ch_dn))


def emissions_and_fluids(add):
    # exhaust-warning: emission airflow waves beside an exclamation mark.
    ex_bang = bang(3.0, 8.75, 12.75, part=0, x=3.25)
    ex_waves = [curve(1, fillet_chain([(7.25, y), (9.5, y - 1.0), (12.0, y + 1.0), (14.5, y)], [0, 1.0, 1.0, 0]))
                for y in (4.0, 8.0, 12.0)]
    add('exhaust-warning', 'square', *ex_bang, *ex_waves, pivots=[(8, 8), (11, 8)])

    # transmission-warning: 8-tooth gear ring with exclamation mark.
    gear = _gear_ring(8.0, 8.0, 6.75, 4.75, 8)
    g_bang = bang(5.5, 7.75, 10.25, part=1, x=8.0)
    g_bar = bar((8.0, 5.5), (8.0, 7.75), 1.0)
    g_dot = disc(8.0, 10.25, 0.75)
    add('transmission-warning', 'disc', *shell(0, gear), *g_bang,
        pivots=[(8, 8), (8, 8)], solid=plates(0, ease(cut(gear, g_bar, g_dot), 0.25)))

    # fluid-coolant: reservoir tank with liquid wave inside.
    tank = poly([(1.75, 4.75), (5.5, 4.75), (5.5, 2.25), (10.5, 2.25), (10.5, 4.75),
                 (14.25, 4.75), (14.25, 13.5), (1.75, 13.5)],
                [1.5, 0.5, 0.75, 0.75, 0.5, 1.5, 2.0, 2.0])
    c_wave = _wave_line(8.0, 9.75, 3.25, 0.75, part=1)
    add('fluid-coolant', 'square', *shell(0, tank), c_wave,
        pivots=[(8, 8), (8, 9.75)], solid=(*plates(0, tank), ('Q', 1, 0, c_wave[3])))

    # fluid-battery: battery block with two top terminals and liquid wave inside.
    batt_full = poly([
        (1.75, 4.75), (3.75, 4.75), (3.75, 2.5), (6.25, 2.5), (6.25, 4.75),
        (9.75, 4.75), (9.75, 2.5), (12.25, 2.5), (12.25, 4.75), (14.25, 4.75),
        (14.25, 13.75), (1.75, 13.75),
    ], [1.25, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 1.25, 1.75, 1.75])
    batt_out = box(1.75, 4.75, 14.25, 13.75, 1.75)
    t1, t2 = box(3.75, 2.5, 6.25, 5.25, 0.5), box(9.75, 2.5, 12.25, 5.25, 0.5)
    b_wave = _wave_line(8.0, 9.5, 3.25, 0.75, part=1)
    add('fluid-battery', 'square', *shell(0, batt_out), *plates(0, t1, t2), b_wave,
        pivots=[(8, 8), (8, 9.5)], solid=(*plates(0, batt_full), ('Q', 1, 0, b_wave[3])))

    # fluid-transmission: gear ring with liquid wave inside.
    ft_wave = _wave_line(8.0, 8.25, 2.5, 0.75, part=1)
    add('fluid-transmission', 'disc', *shell(0, gear), ft_wave,
        pivots=[(8, 8), (8, 8.25)], solid=(*plates(0, gear), ('Q', 1, 0, ft_wave[3])))

    # fluid-brake: exact `fluid-transmission` wave using `carved(..., whole=True)` so solid keeps smooth ends.
    fb_wave = _wave_line(8.0, 8.25, 2.5, 0.75, part=1)
    add('fluid-brake', 'disc',
        ('C', 0, 0, [(8, 8), (4.25, 0)]),
        fb_wave,
        curve(0, circle_arc(8, 8, 6.5, 135, 225)),
        curve(0, circle_arc(8, 8, 6.5, -45, 45)),
        pivots=[(8, 8), (8, 8.25)],
        solid=(*plates(0, disc(8, 8, 4.25)),
               *carved([fb_wave], True),
               curve(0, circle_arc(8, 8, 6.5, 135, 225)),
               curve(0, circle_arc(8, 8, 6.5, -45, 45))))

    # glow-plug: twin-loop diesel preheat coil.
    loop_l = curve(0, line((1.75, 11.0), (5.5, 11.0)), circle_arc(5.5, 8.0, 3.0, 90, -240))
    loop_r = curve(0, line((14.25, 11.0), (10.5, 11.0)), circle_arc(10.5, 8.0, 3.0, 90, 420))
    add('glow-plug', 'tray', loop_l, loop_r, soft=True, pivots=[(8, 8)])

    # fuel-filter-water: filter canister with flange, drain foot and water droplet inside.
    can = box(3.5, 3.5, 12.5, 13.0, 2.0)
    flange = pen((1.75, 5.25), (14.25, 5.25))
    neck_t = pen((6.25, 1.5), (9.75, 1.5))
    drain_b = pen((8.0, 13.0), (8.0, 14.75))
    drop_in = poly([(8.0, 7.5), (9.5, 9.75), (8.0, 11.0), (6.5, 9.75)], [0.25, 1.0, 1.25, 1.0])
    add('fuel-filter-water', 'square', *shell(0, can), flange, neck_t, drain_b, *plates(0, drop_in),
        pivots=[(8, 8)], solid=(*plates(0, cut(can, drop_in)), flange, neck_t, drain_b))

    # headlight-daytime: lamp housing with 5 symmetric staggered DRL dots (6 marks total).
    lamp = poly([(8, 2.5), (15, 2.5), (15, 13.5), (8, 13.5)], [1, 5.5, 5.5, 1])
    drl_dots = [disc(5.0, y, 0.75) for y in (4.0, 8.0, 12.0)] + [disc(2.0, y, 0.75) for y in (6.0, 10.0)]
    add('headlight-daytime', 'tray', *shell(0, lamp), *plates(1, *drl_dots),
        pivots=[(8, 8), (4, 8)], solid=(*plates(0, lamp), *plates(1, *drl_dots)))


def audio_fans_garage(add):
    # fan-oscillate: fan head over a crisp horizontal left-right oscillation arrow.
    hub_o = (8, 5.25)
    vanes_o = ease(join(disc(*hub_o, 0.75), *[turn(round_((8, 4.0, 0.5), (*hub_o, 0.5)), a, hub_o) for a in (15, 135, 255)]), 0.25)
    stand_o = pen((8, 9.25), (8, 10.75))
    h_osc = [pen((4.5, 13.0), (11.5, 13.0)),
             ('L', 0, 0, arrowhead((3.25, 13.0), 180, 2.25)),
             ('L', 0, 0, arrowhead((12.75, 13.0), 0, 2.25))]
    add('fan-oscillate', 'square', ('C', 0, 0, [hub_o, (4.0, 0)]), *plates(1, vanes_o), stand_o, *h_osc,
        pivots=[(8, 8), hub_o], solid=(*plates(0, cut(disc(*hub_o, 4.0), vanes_o)), *plates(1), stand_o, *h_osc))

    # A fan as wide as the three breaths over it.
    hub = 8, 10.75
    vanes = ease(join(disc(*hub, .75), *[turn(round_((8, 7.5, 1), (*hub, .5)), a, hub) for a in (0, 120, 240)]), .25)
    add('heat-fan', 'square', *plates(1, vanes), *[wisp(x, 2.75, 0, 1.75, 38.5) for x in (3.5, 8, 12.5)], pivots=[(8, 8), hub])

    # ceiling-fan-light: ceiling fan with a hanging lamp globe underneath.
    ceil_bar = pen((5.0, 1.75), (11.0, 1.75))
    rod_l = pen((8, 2.0), (8, 7.25))
    blade_l = round_((2.75, 8.5, 1.5), (7.0, 7.75, 0.75))
    blade_r = round_((13.25, 8.5, 1.5), (9.0, 7.75, 0.75))
    blades_c = ease(join(disc(8, 7.75, 1.5), blade_l, blade_r), 0.25)
    globe = disc(8, 12.0, 2.0)
    add('ceiling-fan-light', 'square', ceil_bar, rod_l, *plates(1, blades_c), *shell(0, globe),
        pivots=[(8, 1.75), (8, 7.75)], solid=(ceil_bar, rod_l, *plates(1, blades_c), *plates(0, globe)))

    # garage-double: gable house roof housing two side-by-side slatted bays.
    g_walls = [(1, 14.25), (1, 5.25), (8, 1.5), (15, 5.25), (15, 14.25)]
    g_roof = ('A', 0, 4, g_walls)
    slats = [pen((3.5, y), (6.75, y), part=1) for y in (9.25, 12.75)] + [pen((9.25, y), (12.5, y), part=1) for y in (9.25, 12.75)]
    gable = poly([(8, 1.5), (15, 5.25), (15, 15), (1, 15), (1, 5.25)], [0.75, 1, 0.75, 0.75, 1])
    bays = [box(3.25, 7.0, 7.0, 17, [0.5, 0.5, 0, 0]), box(9.0, 7.0, 12.75, 17, [0.5, 0.5, 0, 0])]
    s_bars = [bar((4.0, y), (6.25, y)) for y in (9.25, 12.75)] + [bar((9.75, y), (12.0, y)) for y in (9.25, 12.75)]
    add('garage-double', 'square', g_roof, *slats,
        pivots=[(8, 8), (8, 11.0)], solid=(*plates(0, ease(cut(gable, *bays))), *plates(1, *s_bars)))

    # garage-double-open: double gable roof with both bays rolled up.
    top_slats = [pen((3.5, 8.75), (6.75, 8.75), part=1), pen((9.25, 8.75), (12.5, 8.75), part=1)]
    top_bars = [bar((4.0, 8.75), (6.25, 8.75)), bar((9.75, 8.75), (12.0, 8.75))]
    add('garage-double-open', 'square', g_roof, *top_slats,
        pivots=[(8, 8), (8, 8.75)], solid=(*plates(0, ease(cut(gable, *bays))), *plates(1, *top_bars)))


def draw(add):
    seats_and_cars(add)
    emissions_and_fluids(add)
    audio_fans_garage(add)
