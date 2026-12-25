"""Regions, flow containers, sizing guides, constraints, clipping and corners."""
from icon_cut import PEN, apart, bar, box, common, cut, disc, ease, grow, pen, plates, poly, shell
from icon_geom import arrowhead, circle_arc
from icon_parts import bend, curve, steady


def dashed_box(x0, y0, x1, y1, r=2.0, arm=1.25, part=0):
    """Four corner L-arcs forming a dashed rounded square."""
    cx0, cy0, cx1, cy1 = x0 + PEN / 2, y0 + PEN / 2, x1 - PEN / 2, y1 - PEN / 2
    corners = [
        [(cx0, cy0 + r + arm), (cx0, cy0), (cx0 + r + arm, cy0)],
        [(cx1 - r - arm, cy0), (cx1, cy0), (cx1, cy0 + r + arm)],
        [(cx1, cy1 - r - arm), (cx1, cy1), (cx1 - r - arm, cy1)],
        [(cx0 + r + arm, cy1), (cx0, cy1), (cx0, cy1 - r - arm)],
    ]
    return [bend(pts, [0, r, 0], part) for pts in corners]


def regions(add):
    # A flat canvas region topped by a floating label pill at its top-left corner.
    sec_tab = box(1.5, 1.0, 7.0, 3.75, 1.0)
    sec_body = box(1.5, 5.25, 14.5, 14.5, 2.0)
    add('section', 'tray', *plates(0, sec_tab), *shell(0, sec_body),
        solid=(*plates(0, sec_tab), *plates(0, sec_body)))

    # A square frame clipping a solid quarter-disc cleanly inside its bottom-right inner wall.
    cl_frame = box(1.5, 1.5, 14.5, 14.5, 2.75)
    cl_blob = ease(common(disc(12.0, 12.0, 6.25), box(3.75, 3.75, 12.0, 12.0, 0.5)), 0.5)
    add('clip-content', 'square', *shell(0, cl_frame), *steady(1, cl_blob),
        pivots=[(8, 8), (9.5, 9.5)],
        solid=(*plates(0, cut(cl_frame, box(3.25, 3.25, 12.75, 12.75, 1.25))), *steady(1, cl_blob)))

    # Outer container frame with an inset centered content box showing uniform padding.
    p_outer = box(1.5, 1.5, 14.5, 14.5, 2.75)
    p_inner = box(5.5, 5.5, 10.5, 10.5, 1.25)
    add('padding-all', 'square', *shell(0, p_outer), *shell(1, p_inner),
        pivots=[(8, 8), (8, 8)],
        solid=(*plates(0, cut(p_outer, grow(p_inner, 1.25))), *plates(1, p_inner)))

    # Outer container frame with a centered box tethered by four edge anchor ticks.
    c_frame = box(1.5, 1.5, 14.5, 14.5, 2.75)
    c_inner = box(5.75, 5.75, 10.25, 10.25, 1.0)
    ticks = [
        pen((8.0, 2.0), (8.0, 4.25), part=0),
        pen((8.0, 11.75), (8.0, 14.0), part=0),
        pen((2.0, 8.0), (4.25, 8.0), part=0),
        pen((11.75, 8.0), (14.0, 8.0), part=0),
    ]
    c_solid_ticks = [
        box(7.25, 2.0, 8.75, 4.75, 0.5),
        box(7.25, 11.25, 8.75, 14.0, 0.5),
        box(2.0, 7.25, 4.75, 8.75, 0.5),
        box(11.25, 7.25, 14.0, 8.75, 0.5),
    ]
    c_inner_moat = cut(box(3.5, 3.5, 12.5, 12.5, 1.5), *c_solid_ticks)
    add('constraints', 'square', *shell(0, c_frame), *plates(1, c_inner), *ticks,
        pivots=[(8, 8), (8, 8)],
        solid=(*plates(0, ease(cut(c_frame, c_inner_moat), 0.25)), *plates(1, c_inner)))


def flow(add):
    # Two uneven side-by-side bars above a rightward flow arrow.
    b1 = box(2.0, 1.5, 6.25, 9.0, 1.25)
    b2 = box(9.75, 1.5, 14.0, 6.75, 1.25)
    arrow_h = [pen((2.75, 12.25), (12.0, 12.25), part=2), ('L', 2, 0, arrowhead((12.75, 12.25), 0, 2.5))]
    add('auto-layout-horizontal', 'square', *plates(0, b1), *plates(1, b2), *arrow_h,
        pivots=[(8, 8), (8, 8), (8, 12.25)])

    # Rotated sibling: two uneven stacked bars beside a downward flow arrow.
    bv1 = box(7.0, 2.0, 14.5, 6.25, 1.25)
    bv2 = box(9.25, 9.75, 14.5, 14.0, 1.25)
    arrow_v = [pen((3.75, 2.75), (3.75, 12.0), part=2), ('L', 2, 0, arrowhead((3.75, 12.75), 90, 2.5))]
    add('auto-layout-vertical', 'square', *plates(0, bv1), *plates(1, bv2), *arrow_v,
        pivots=[(8, 8), (8, 8), (3.75, 8)])

    # Two tiles on the top row, one on the bottom-left, connected by a curved wrap return arrow.
    t1 = box(1.5, 1.75, 6.5, 6.0, 1.25)
    t2 = box(9.5, 1.75, 14.5, 6.0, 1.25)
    t3 = box(1.5, 10.0, 6.5, 14.25, 1.25)
    wrap_path = bend([(14.0, 8.25), (14.0, 12.125), (9.65, 12.125)], [0, 2.0, 0], 1)
    wrap_head = ('L', 1, 0, arrowhead((9.0, 12.125), 180, 2.25))
    add('auto-layout-wrap', 'square', *plates(0, t1, t2, t3), wrap_path, wrap_head,
        pivots=[(8, 8), (11.5, 10.25)])


def sizing(add):
    # Central vertical bar pinched inward by opposing horizontal arrowheads.
    bar_h = box(6.75, 2.25, 9.25, 13.75, 1.25)
    in_l = [pen((1.75, 8.0), (3.85, 8.0), part=1), ('L', 1, 0, arrowhead((4.75, 8.0), 0, 2.25))]
    in_r = [pen((14.25, 8.0), (12.15, 8.0), part=2), ('L', 2, 0, arrowhead((11.25, 8.0), 180, 2.25))]
    add('hug-horizontal', 'square', *plates(0, bar_h), *in_l, *in_r,
        pivots=[(8, 8), (3.25, 8.0), (12.75, 8.0)])

    # Central horizontal bar pinched inward by opposing vertical arrowheads.
    bar_v = box(2.25, 6.75, 13.75, 9.25, 1.25)
    in_t = [pen((8.0, 1.75), (8.0, 3.85), part=1), ('L', 1, 0, arrowhead((8.0, 4.75), 90, 2.25))]
    in_b = [pen((8.0, 14.25), (8.0, 12.15), part=2), ('L', 2, 0, arrowhead((8.0, 11.25), -90, 2.25))]
    add('hug-vertical', 'square', *plates(0, bar_v), *in_t, *in_b,
        pivots=[(8, 8), (8.0, 3.25), (8.0, 12.75)])

    # Outer vertical rails framing a split outward horizontal double arrow.
    wl = pen((1.75, 2.25), (1.75, 13.75), part=0)
    wr = pen((14.25, 2.25), (14.25, 13.75), part=0)
    out_l = [pen((5.15, 8.0), (6.6, 8.0), part=1), ('L', 1, 0, arrowhead((4.25, 8.0), 180, 2.25))]
    out_r = [pen((9.4, 8.0), (10.85, 8.0), part=2), ('L', 2, 0, arrowhead((11.75, 8.0), 0, 2.25))]
    add('fill-container-horizontal', 'square', wl, wr, *out_l, *out_r,
        pivots=[(8, 8), (5.5, 8.0), (10.5, 8.0)])

    # Outer horizontal rails framing a split outward vertical double arrow.
    wt = pen((2.25, 1.75), (13.75, 1.75), part=0)
    wb = pen((2.25, 14.25), (13.75, 14.25), part=0)
    out_t = [pen((8.0, 5.15), (8.0, 6.6), part=1), ('L', 1, 0, arrowhead((8.0, 4.25), -90, 2.25))]
    out_b = [pen((8.0, 9.4), (8.0, 10.85), part=2), ('L', 2, 0, arrowhead((8.0, 11.75), 90, 2.25))]
    add('fill-container-vertical', 'square', wt, wb, *out_t, *out_b,
        pivots=[(8, 8), (8.0, 5.5), (8.0, 10.5)])

    # Two vertical bars flanking a centered gap divider line.
    add('gap-spacing', 'square',
        pen((8.0, 1.75), (8.0, 14.25), part=0),
        *plates(1, box(1.5, 3.0, 5.0, 13.0, 1.25)),
        *plates(2, box(11.0, 3.0, 14.5, 13.0, 1.25)),
        pivots=[(8.0, 8.0), (3.25, 8.0), (12.75, 8.0)])

    # Double smooth nested corner arcs representing continuous corner smoothing.
    add('corner-smoothing', 'square',
        bend([(2.0, 14.0), (2.0, 2.0), (14.0, 2.0)], [0, 9.5, 0], 0),
        curve(0, circle_arc(11.5, 11.5, 7.25, 180, 270)),
        soft=True)

    # Dashed corner frame enclosing two identical solid squares representing matching layers.
    add('select-matching-layers', 'square',
        bend([(1.75, 5.0), (1.75, 1.75), (5.0, 1.75)], [0, 1.25, 0], 0),
        bend([(11.0, 1.75), (14.25, 1.75), (14.25, 5.0)], [0, 1.25, 0], 0),
        bend([(14.25, 11.0), (14.25, 14.25), (11.0, 14.25)], [0, 1.25, 0], 0),
        bend([(5.0, 14.25), (1.75, 14.25), (1.75, 11.0)], [0, 1.25, 0], 0),
        *plates(1, box(4.25, 4.25, 7.5, 7.5, 0.75)),
        *plates(2, box(8.5, 8.5, 11.75, 11.75, 0.75)),
        pivots=[(8.0, 8.0), (5.875, 5.875), (10.125, 10.125)])

    # Rounded frame with a solid pinned top header strip and scroll thumb below.
    sf_frame = box(1.5, 1.5, 14.5, 14.5, 2.75)
    sticky_bar = box(4.0, 3.75, 12.0, 6.25, 1.0)
    add('scroll-sticky', 'square', *shell(0, sf_frame), *plates(0, sticky_bar),
        pen((11.25, 8.75), (11.25, 11.5), part=1),
        pivots=[(8.0, 8.0), (11.25, 10.125)],
        solid=plates(0, cut(sf_frame, box(3.75, 3.75, 12.25, 6.25, 1.0), bar((11.25, 8.75), (11.25, 11.5), 1.5))))

    # Rounded frame with a solid fixed bottom footer strip and scroll thumb above.
    fixed_bar = box(4.0, 9.75, 12.0, 12.25, 1.0)
    add('scroll-fixed', 'square', *shell(0, sf_frame), *plates(0, fixed_bar),
        pen((11.25, 4.5), (11.25, 7.25), part=1),
        pivots=[(8.0, 8.0), (11.25, 5.875)],
        solid=plates(0, cut(sf_frame, box(3.75, 9.75, 12.25, 12.25, 1.0), bar((11.25, 4.5), (11.25, 7.25), 1.5))))


def draw(add):
    regions(add)
    flow(add)
    sizing(add)
