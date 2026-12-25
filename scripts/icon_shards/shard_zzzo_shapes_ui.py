"""Additional circle variants, drops, checks, badges, mail, media, cursor and dock icons."""
from icon_bodies import BUBBLE_SHELL, MONITOR, RING, bang, little_spanner, query, tick
from icon_cut import box, common, cut, disc, ease, grow, pen, plates, poly, rails, shell, shift
from icon_geom import arrowhead, circle_arc, fillet_chain, polar, round_arrow
from icon_parts import behind, bend, curve, drop, moored, ring_, yielding
from icon_shards.shard_zq_money import card_with
from icon_shards.shard_zr_shopping_parcels import RUN


def _gear_ring(cx=8.0, cy=8.0, outer=6.75, inner=4.75, teeth=8):
    pts = []
    step = 360.0 / teeth
    for i in range(teeth):
        a = i * step - 90
        pts.append(polar(cx, cy, outer, a - step * 0.2))
        pts.append(polar(cx, cy, outer, a + step * 0.2))
        pts.append(polar(cx, cy, inner + 0.5, a + step * 0.34))
        pts.append(polar(cx, cy, inner + 0.5, a + step * 0.66))
    return ease(poly(pts, 0.25), 0.35)


def shapes_and_drops(add):
    # circle-half-striped: 3 crisp horizontal bars on left half inside ring (solid cuts 2 dividers).
    s_bars = [
        pen((2.25, 6.0), (7.75, 6.0)),
        pen((2.25, 10.0), (7.75, 10.0)),
    ]
    s_mid = pen((8.0, 1.75), (8.0, 14.25))
    add('circle-half-striped', 'disc', RING, s_mid, *s_bars,
        solid=(*plates(0, cut(disc(8, 8, 7),
                               ease(common(disc(8, 8, 5.5), box(8, 0, 16, 16, 0)), 0.25))),
               ('G', 0, 0, [(0.75, 6.0), (7.5, 6.0)]),
               ('G', 0, 0, [(0.75, 10.0), (7.5, 10.0)])))

    # circle-third-bottom: lower third filled in both outline and solid.
    chord_y = 10.25
    bot_fill = ease(common(disc(8, 8, 6.75), box(0, chord_y, 16, 16, 0)), 0.25)
    add('circle-third-bottom', 'disc', RING, *plates(0, bot_fill),
        solid=(*plates(0, disc(8, 8, 7)), ('G', 0, 0, [(2.25, chord_y), (13.75, chord_y)])))

    # circles-two: two overlapping equal circles side by side.
    c_l = disc(5.75, 8.0, 4.5)
    c_r = disc(10.25, 8.0, 4.5)
    add('circles-two', 'tray', *shell(0, c_l), *rails(1, moored(c_r, c_l)),
        pivots=[(8, 8), (10.25, 8.0)],
        solid=(*plates(0, c_l), *plates(1, *behind(c_r, c_l))))

    # circle-grid-two: two side-by-side equal circles clearly apart.
    add('circle-grid-two', 'strip', ring_(4.25, 8.0, 3.0), ring_(11.75, 8.0, 3.0),
        solid=plates(0, disc(4.25, 8.0, 3.0), disc(11.75, 8.0, 3.0)))

    # drop-temperature: droplet slightly left-shifted with bold degree ring in upper right.
    d_body = shift(drop(8, 9.75, 5.0, 1, 0.75), -1.5, 0.0)
    deg = curve(0, circle_arc(13.25, 3.5, 1.5, -90, 270))
    add('drop-temperature', 'square', *shell(0, d_body), deg,
        solid=(*plates(0, d_body), deg))

    # drop-warning: triangle frame holding a solid droplet inside.
    tri = poly([(8, 1), (15, 14.5), (1, 14.5)], 1.25)
    d_in = drop(8, 10.5, 1.5, 6.25, 0.5)
    add('drop-warning', 'triangle', ('B', 0, 6, [(8, 1), (15, 14.5), (1, 14.5)]), *plates(1, d_in),
        pivots=[(8, 8), (8, 10.0)], solid=plates(0, cut(tri, d_in)))


def checks_and_badges(add):
    # check-diamond: rounded diamond with crisp centered tick.
    dia = ('B', 0, 6, [(8, 1), (15, 8), (8, 15), (1, 8)])
    tk = tick(8, 8.25, 0.9, 1)
    add('check-diamond', 'square', dia, *tk, pivots=[(8, 8), (8, 8)],
        solid=(dia, ('G', 1, 0, tk[0][3])))

    # check-circle-refresh: clockwise open circular arrow wrapping a centered checkmark.
    c_arc = round_arrow(r=6.25, start=36, tip=14, arm=3.5)
    add('check-circle-refresh', 'disc', ('U', 0, 0, c_arc[0]), ('L', 0, 0, c_arc[1]), *tick(7.75, 8.75, 0.75, 1),
        pivots=[(8, 8), (8, 8)])

    # shopping-cart-question: cart matching `shopping-cart-clock` with `?` badge in basket.
    wheels = plates(0, disc(5.75, 14, 1), disc(12.25, 14, 1))
    basket_out = bend(RUN, [0, 0.75, 0.75, 0])
    q_mark = query(9.5, 3.25, 1.5, part=1)
    add('shopping-cart-question', 'square', basket_out, *wheels, *q_mark,
        pivots=[(8, 8), (9.5, 3.75)], solid=(basket_out, *wheels, *q_mark))

    # clock-dot: clock with notification dot in upper right.
    dot_c = disc(12.5, 3.5, 1.5)
    c_ring = curve(0, circle_arc(8, 8, 6.25, -18, 288))
    c_hands = [pen((8, 8), (8, 5.0), part=1), pen((8, 8), (10.25, 9.25), part=1)]
    c_full = ease(cut(disc(8, 8, 6.25), grow(dot_c, 0.75)), 0.25)
    add('clock-dot', 'disc', c_ring, *c_hands, *plates(0, dot_c),
        pivots=[(8, 8), (8, 8)],
        solid=(*plates(0, c_full, dot_c), ('G', 1, 0, [(8, 8), (8, 5.0)]), ('G', 1, 0, [(8, 8), (10.25, 9.25)])))

    # credit-card-rewards: credit card with 5-point star in lower right.
    star_pts = []
    for i in range(10):
        ang = -90 + i * 36
        rad = 2.5 if i % 2 == 0 else 1.0
        star_pts.append(polar(11.75, 11.25, rad, ang))
    star_shape = ease(poly(star_pts, 0.25), 0.25)
    card_with(add, 'credit-card-rewards', plates(1, star_shape), box(9.0, 8.0, 20, 20, 1), (11.75, 11.25))


def mail_media_and_ui(add):
    # braces-ellipsis: `{ ... }`.
    def brace_half(x_dir, x_base):
        pts = [
            (x_base + x_dir * 2.0, 2.25),
            (x_base + x_dir * 0.5, 2.25),
            (x_base + x_dir * 0.5, 6.5),
            (x_base - x_dir * 0.75, 8.0),
            (x_base + x_dir * 0.5, 9.5),
            (x_base + x_dir * 0.5, 13.75),
            (x_base + x_dir * 2.0, 13.75),
        ]
        return curve(0, fillet_chain(pts, [0, 1.0, 0.75, 0.5, 0.75, 1.0, 0]))
    dots_br = [disc(x, 8.0, 0.75) for x in (5.25, 8.0, 10.75)]
    add('braces-ellipsis', 'tray', brace_half(1, 2.25), brace_half(-1, 13.75), *plates(1, *dots_br),
        pivots=[(8, 8), (8, 8)])

    # chat-more-vertical: speech bubble holding vertical ellipsis dots.
    vd = [disc(8.0, y, 0.75) for y in (4.0, 6.75, 9.5)]
    add('chat-more-vertical', 'square', BUBBLE_SHELL, *plates(1, *vd),
        pivots=[(8, 8), (8, 6.75)],
        solid=plates(0, cut(poly([(1, 1), (15, 1), (15, 12.5), (5, 12.5), (1, 15)], [3.25, 3.25, 3.25, 1, 0.75]), *vd)))

    # field-of-view-ultrawide: upward-facing closed 120° sector (no origin dot), paired with wide (70°).
    fov_uw_pts = [(8.0, 11.75)] + [polar(8.0, 11.75, 7.75, -150 + (120.0 * i / 16)) for i in range(17)]
    fov_uw = ease(poly(fov_uw_pts, [1.0] + [0.0] * 17), 0.5)
    add('field-of-view-ultrawide', 'tray', *shell(0, fov_uw), soft=True, solid=plates(0, fov_uw))

    # film-stack: single film frame in front with two offset top bars indicating a stack.
    f_front = box(1.5, 6.0, 14.5, 14.75, 2.0)
    f_rails = [pen((5.0, 6.75), (5.0, 14.0)), pen((11.0, 6.75), (11.0, 14.0))]
    f_back1 = pen((3.25, 3.5), (12.75, 3.5))
    f_back2 = pen((5.0, 1.0), (11.0, 1.0))
    add('film-stack', 'square', *shell(0, f_front), *f_rails, f_back1, f_back2,
        solid=(*plates(0, cut(f_front, *[box(x, y, x + 1.5, y + 2.25, 0.25) for x in (2.75, 11.75) for y in (7.25, 11.0)])),
               f_back1, f_back2))

    # exclamation-question: crisp `!` and `?` side by side (renamed from interrobang).
    ib_bang = bang(2.5, 8.75, 13.0, part=0, x=3.5)
    ib_q = query(10.75, 5.75, 2.25, part=0)
    add('exclamation-question', 'square', *ib_bang, *ib_q, pivots=[(8, 8)])

    # The spanner turns about its head, as `wrench` does.
    key, turn = little_spanner(*MONITOR.middle)
    MONITOR.holds(add, 'monitor-wrench', *key, turn=turn)

    # cursor-motion: mouse pointer with 3 horizontal trailing motion lines on left.
    ptr = poly([(6.75, 2.25), (14.75, 8.25), (10.75, 9.25), (9.25, 13.5)], 0.5)
    trails = [pen((1.75, y), (4.75 if i == 1 else 4.0, y), part=1) for i, y in enumerate((5.25, 8.25, 11.25))]
    add('cursor-motion', 'square', *shell(0, ptr), *trails, pivots=[(8, 8), (4.0, 8.25)],
        solid=(*plates(0, ptr), *trails))

    # cursor-double-click: pointer tip framed by two concentric click arcs.
    ptr2 = poly([(6.0, 6.0), (14.5, 9.25), (10.5, 10.5), (9.25, 14.5)], [0.5, 0.5, 0.5, 0.5])
    arc1 = curve(1, circle_arc(6.0, 6.0, 2.5, 170, 280))
    arc2 = curve(1, circle_arc(6.0, 6.0, 5.0, 170, 280))
    add('cursor-double-click', 'square', *shell(0, ptr2), arc1, arc2,
        pivots=[(8, 8), (6.0, 6.0)], solid=(*plates(0, ptr2), arc1, arc2))

    # dock-open: window frame with bottom dock bar and upward arrow above it.
    d_frame = box(1.25, 1.75, 14.75, 14.25, 2.0)
    d_bar = pen((4.5, 11.25), (11.5, 11.25))
    up_stem = pen((8.0, 8.75), (8.0, 4.75), part=1)
    up_head = ('L', 1, 0, arrowhead((8.0, 4.0), -90, 2.5))
    add('dock-open', 'tray', *shell(0, d_frame), d_bar, up_stem, up_head, pivots=[(8, 8), (8, 6.5)],
        solid=(*plates(0, d_frame), ('G', 0, 0, [(4.5, 11.25), (11.5, 11.25)]),
               ('G', 1, 0, [(8.0, 8.75), (8.0, 4.75)]), ('G', 1, 0, up_head[3])))

    # dock-hide: window frame with bottom dock bar and downward arrow above it.
    dn_stem = pen((8.0, 4.75), (8.0, 8.0), part=1)
    dn_head = ('L', 1, 0, arrowhead((8.0, 8.75), 90, 2.5))
    add('dock-hide', 'tray', *shell(0, d_frame), d_bar, dn_stem, dn_head, pivots=[(8, 8), (8, 6.75)],
        solid=(*plates(0, d_frame), ('G', 0, 0, [(4.5, 11.25), (11.5, 11.25)]),
               ('G', 1, 0, [(8.0, 4.75), (8.0, 8.0)]), ('G', 1, 0, dn_head[3])))

    # skip-forward-alt: hollow double triangles matching skip-forward / fast-forward height plus end bar.
    t1 = poly([(1.0, 2.75), (6.0, 8.0), (1.0, 13.25)], 0.75)
    t2 = poly([(6.75, 2.75), (11.75, 8.0), (6.75, 13.25)], 0.75)
    ebar = pen((14.25, 2.75), (14.25, 13.25))
    add('skip-forward-alt', 'tray', ebar, *shell(1, t1), *shell(1, t2), pivots=[(8, 8), (6.25, 8.0)],
        solid=(ebar, *plates(1, t1, t2)))


def draw(add):
    shapes_and_drops(add)
    checks_and_badges(add)
    mail_media_and_ui(add)
