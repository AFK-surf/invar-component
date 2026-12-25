"""Reusable component forms, vector tools, stroke alignment, wiring, annotations, typography and gradients."""
from icon_cut import PEN, apart, bar, box, common, cut, disc, ease, grow, pen, plates, poly, shell
from icon_geom import arrowhead, circle_arc, polar, round_arrow
from icon_parts import bead, bend, curve, steady


def dashed_box(x0, y0, x1, y1, r=2.5, part=0):
    cx0, cy0, cx1, cy1 = x0 + PEN / 2, y0 + PEN / 2, x1 - PEN / 2, y1 - PEN / 2
    arm = 2.0
    corners = [
        [(cx0, cy0 + r + arm), (cx0, cy0), (cx0 + r + arm, cy0)],
        [(cx1 - r - arm, cy0), (cx1, cy0), (cx1, cy0 + r + arm)],
        [(cx1, cy1 - r - arm), (cx1, cy1), (cx1 - r - arm, cy1)],
        [(cx0 + r + arm, cy1), (cx0, cy1), (cx0, cy1 - r - arm)],
    ]
    return [bend(pts, [0, r, 0], part) for pts in corners]


def gem(cx, cy, r, corner=0.5):
    return poly([(cx, cy - r), (cx + r, cy), (cx, cy + r), (cx - r, cy)], corner)


def components(add):
    # Dashed container holding two separated solid diamonds representing a set of variants.
    ds = dashed_box(1.0, 1.0, 15.0, 15.0, r=2.5, part=0)
    d1 = gem(5.25, 8.0, 2.0, 0.5)
    d2 = gem(10.75, 8.0, 2.0, 0.5)
    add('component-set', 'square', *ds, *plates(1, d1), *plates(2, d2),
        pivots=[(8, 8), (5.25, 8.0), (10.75, 8.0)])

    # Dashed container holding one open diamond representing a replaceable content slot.
    sl_d = gem(8.0, 8.0, 3.6, 0.5)
    add('component-slot', 'square', *dashed_box(1.0, 1.0, 15.0, 15.0, r=2.5, part=0),
        *shell(1, sl_d), pivots=[(8, 8), (8, 8)],
        solid=(*dashed_box(1.0, 1.0, 15.0, 15.0, r=2.5, part=0), *plates(1, sl_d)))

    # A diamond split cleanly down the vertical midline into two separated halves.
    left_half = poly([(6.25, 1.75), (6.25, 14.25), (1.25, 8.0)], [0.5, 0.5, 1.0])
    right_half = poly([(9.75, 1.75), (14.75, 8.0), (9.75, 14.25)], [0.5, 1.0, 0.5])
    add('component-detach', 'square', *shell(0, left_half), *shell(1, right_half),
        pivots=[(4.0, 8.0), (12.0, 8.0)],
        solid=(*plates(0, left_half), *plates(1, right_half)))

    # Solid diamond top-left (matching component-reset size) and optically matched open diamond
    # bottom-right linked by two opposing refresh-style arcs on the same r=6.25 circle.
    sw1 = gem(4.0, 4.0, 2.25, 0.5)
    sw2_out = gem(12.0, 12.0, 2.75, 0.5)
    sw2_sol = gem(12.0, 12.0, 2.25, 0.5)
    r_run, r_head = round_arrow(r=6.25, start=276, tip=14.0, arm=3.5)
    r_run2 = [(16.0 - x, 16.0 - y) for x, y in r_run]
    r_head2 = [(16.0 - x, 16.0 - y) for x, y in r_head]
    swap_arrows = [('U', 1, 0, r_run), ('S', 1, 0, r_head), ('U', 2, 0, r_run2), ('S', 2, 0, r_head2)]
    add('component-swap', 'square', *plates(0, sw1), *shell(0, sw2_out), *swap_arrows,
        pivots=[(8.0, 8.0), (8.0, 8.0), (8.0, 8.0)],
        solid=(*plates(0, sw1), *plates(0, sw2_sol), *swap_arrows))

    # Small central diamond surrounded by a counterclockwise circular reset arrow.
    rd = gem(8.0, 8.0, 2.25, 0.5)
    rr_run, rr_head = round_arrow(r=5.75, start=36, tip=13.25, arm=3.25, left=True)
    add('component-reset', 'disc', *plates(0, rd), ('U', 1, 0, rr_run), ('L', 1, 0, rr_head),
        pivots=[(8.0, 8.0), (8.0, 8.0)])

    # Diamond frame with an upward arrow rising into it (push changes to main component).
    pd = poly([(8.0, 1.25), (14.75, 8.0), (8.0, 14.75), (1.25, 8.0)], 1.0)
    add('component-push', 'square', *shell(0, pd),
        pen((8.0, 11.75), (8.0, 6.25), part=1),
        ('L', 1, 0, arrowhead((8.0, 5.25), -90, 2.25)),
        pivots=[(8.0, 8.0), (8.0, 8.5)],
        solid=plates(0, *apart(ease(cut(pd,
                                        bar((8.0, 12.25), (8.0, 5.75), 1.0),
                                        bar((8.0, 5.5), (5.75, 7.75), 1.0),
                                        bar((8.0, 5.5), (10.25, 7.75), 1.0)), 0.25))))


def vector_tools(add):
    # Smooth curved arch pulled up by a solid handle dot with horizontal tangent handles.
    v_arch = curve(0, circle_arc(8.0, 17.5, 9.75, -126, -54))
    h_l = pen((2.5, 6.5), (5.6, 6.5), part=0)
    h_r = pen((10.4, 6.5), (13.5, 6.5), part=0)
    add('vector-bend', 'square', v_arch, bead(8.0, 6.5, 1.5, 0), h_l, h_r,
        bead(*polar(8.0, 17.5, 9.75, -126), 1.0, 0), bead(*polar(8.0, 17.5, 9.75, -54), 1.0, 0))

    # Curved vector path anchored by solid square knots, severed cleanly by a vertical cut stroke.
    c_l = curve(0, circle_arc(8.0, 14.5, 8.5, -122, -106))
    c_r = curve(0, circle_arc(8.0, 14.5, 8.5, -74, -58))
    kl = box(1.25, 9.25, 4.75, 12.75, 0.75)
    kr = box(11.25, 9.25, 14.75, 12.75, 0.75)
    add('vector-cut', 'square', c_l, c_r, *plates(0, kl), *plates(0, kr),
        pen((8.0, 2.25), (8.0, 8.25), part=1),
        pivots=[(8.0, 8.0), (8.0, 5.25)])


def strokes(add):
    # Reference L-corner with solid stroke band strictly inside it.
    guide_in = bend([(2.0, 14.0), (2.0, 2.0), (14.0, 2.0)], [0, 1.75, 0], 0)
    band_in = poly([(4.75, 14.0), (4.75, 4.75), (14.0, 4.75), (14.0, 8.0), (8.0, 8.0), (8.0, 14.0)],
                   [0.5, 0.75, 0.5, 0.5, 0.5, 0.5])
    add('stroke-inside', 'square', guide_in, *plates(1, band_in), pivots=[(8, 8), (8, 8)])

    # Reference L-axis carved cleanly down the middle of a wide corner stroke band.
    band_ct = poly([(2.0, 15.0), (2.0, 2.0), (15.0, 2.0), (15.0, 7.5), (7.5, 7.5), (7.5, 15.0)],
                   [0.5, 2.0, 0.5, 0.5, 0.5, 0.5])
    slot_ct = poly([(4.25, 16.0), (4.25, 4.25), (16.0, 4.25), (16.0, 5.25), (5.25, 5.25), (5.25, 16.0)],
                   [0.25, 0.5, 0.25, 0.25, 0.25, 0.25])
    carved_ct = plates(0, ease(cut(band_ct, slot_ct), 0.25))
    add('stroke-center', 'square', *carved_ct, solid=carved_ct)

    # Thin inner L-corner with solid stroke band strictly outside it.
    guide_out = bend([(6.75, 14.0), (6.75, 6.75), (14.0, 6.75)], [0, 0.75, 0], 0)
    band_out = poly([(1.25, 14.0), (1.25, 1.25), (14.0, 1.25), (14.0, 4.25), (4.25, 4.25), (4.25, 14.0)],
                    [0.5, 2.25, 0.5, 0.5, 0.75, 0.5])
    add('stroke-outside', 'square', guide_out, *plates(1, band_out), pivots=[(8, 8), (8, 8)])

    # True circular annular arc segment with flat radial cuts (no needle or center dot).
    arc_p = ease(cut(disc(8.0, 8.0, 6.75), disc(8.0, 8.0, 3.25), box(8.0, 0.0, 16.0, 8.0, 0)), 0.25)
    add('arc-shape', 'disc', *shell(0, arc_p), solid=plates(0, arc_p))


def flows_and_handoff(add):
    # Vertical screen frame with a play-triangle flow marker beside its left edge.
    f_box = box(6.5, 1.5, 14.5, 14.5, 2.25)
    f_flag = poly([(1.25, 3.75), (4.5, 6.0), (1.25, 8.25)], 0.5)
    add('flow-start', 'square', *shell(0, f_box), *plates(1, f_flag),
        pivots=[(8, 8), (2.75, 6.0)],
        solid=(*plates(0, f_box), *plates(1, f_flag)))

    # Wider back page frame cleanly broken behind a centered protruding modal dialog card.
    om_back = box(1.0, 1.5, 15.0, 11.75, 2.0)
    om_front = box(3.75, 6.25, 12.25, 14.5, 1.75)
    om_u = bend([(1.75, 10.5), (1.75, 2.25), (14.25, 2.25), (14.25, 10.5)], [0, 1.75, 1.75, 0], 0)
    add('overlay-modal', 'square', om_u, *shell(1, om_front),
        pivots=[(8, 8), (8, 10.375)],
        solid=(*plates(0, *apart(ease(cut(om_back, grow(om_front, 1.0)), 0.25))),
               *plates(1, om_front)))

    # Rounded frame with a slim floating vertical scrollbar thumb inside its right edge.
    sc_frame = box(1.5, 1.5, 14.5, 14.5, 2.75)
    thumb_v = pen((11.25, 4.5), (11.25, 9.0), part=1)
    add('scroll-vertical', 'square', *shell(0, sc_frame), thumb_v,
        pivots=[(8, 8), (11.25, 6.75)],
        solid=plates(0, cut(sc_frame, bar((11.25, 4.25), (11.25, 9.25), 1.5))))

    # Rotated sibling: horizontal scrollbar thumb inside the bottom edge.
    thumb_h = pen((4.5, 11.25), (9.0, 11.25), part=1)
    add('scroll-horizontal', 'square', *shell(0, sc_frame), thumb_h,
        pivots=[(8, 8), (6.75, 11.25)],
        solid=plates(0, cut(sc_frame, bar((4.25, 11.25), (9.25, 11.25), 1.5))))

    # Anchor dot at bottom-left wired by a leader line to a rounded callout pill top-right.
    pill = box(6.0, 1.5, 14.75, 7.5, 2.25)
    lead = pen((3.75, 12.25), (7.25, 7.75), part=0)
    add('annotation', 'square', *shell(1, pill), lead, bead(2.75, 13.25, 1.75, 0),
        pivots=[(2.75, 13.25), (10.375, 4.5)],
        solid=(*plates(1, pill), lead, bead(2.75, 13.25, 1.75, 0)))

    # An object bar along the bottom with a horizontal dimension arrow spanning its width above.
    add('measure', 'square',
        *plates(0, box(1.5, 10.25, 14.5, 14.25, 1.25)),
        pen((1.75, 2.75), (1.75, 7.75), part=0),
        pen((14.25, 2.75), (14.25, 7.75), part=0),
        pen((5.15, 5.25), (10.85, 5.25), part=1),
        ('L', 1, 0, arrowhead((4.25, 5.25), 180, 2.5)),
        ('L', 1, 0, arrowhead((11.75, 5.25), 0, 2.5)),
        pivots=[(8, 8), (8, 5.25)])

    # Start dot upper-left connected by a rounded 90-degree elbow to an arrowhead lower-right.
    elbow = bend([(4.25, 2.75), (8.0, 2.75), (8.0, 12.25), (12.6, 12.25)], [0, 1.75, 1.75, 0], 1)
    add('connector-elbow', 'square',
        bead(2.75, 2.75, 1.5, 0),
        elbow,
        ('L', 0, 0, arrowhead((13.75, 12.25), 0, 2.5)),
        pivots=[(2.75, 2.75), (2.75, 2.75)])


def type_tools(add):
    # Full line above a shortened line ending with three ellipsis dots.
    add('text-truncate', 'square',
        pen((1.75, 4.75), (14.25, 4.75), part=0),
        pen((1.75, 11.25), (5.5, 11.25), part=0),
        bead(8.75, 11.25, 0.75, 0),
        bead(11.5, 11.25, 0.75, 0),
        bead(14.25, 11.25, 0.75, 0))

    # Left boundary rail + capital T + rightward expansion arrow.
    add('text-auto-width', 'square',
        pen((1.75, 2.5), (1.75, 13.5), part=0),
        pen((4.5, 3.5), (10.5, 3.5), part=0),
        pen((7.5, 3.5), (7.5, 11.5), part=0),
        pen((9.75, 12.5), (12.5, 12.5), part=1),
        ('L', 1, 0, arrowhead((13.25, 12.5), 0, 2.25)),
        pivots=[(8, 8), (11.5, 12.5)])

    # Top boundary rail + capital T + downward expansion arrow.
    add('text-auto-height', 'square',
        pen((2.5, 1.75), (13.5, 1.75), part=0),
        pen((3.5, 5.0), (9.5, 5.0), part=0),
        pen((6.5, 5.0), (6.5, 12.5), part=0),
        pen((12.5, 5.75), (12.5, 12.0), part=1),
        ('L', 1, 0, arrowhead((12.5, 12.75), 90, 2.25)),
        pivots=[(8, 8), (12.5, 9.25)])

    # Capital H hugged above and below by two horizontal trim guide lines.
    add('vertical-trim', 'square',
        pen((5.0, 5.25), (5.0, 10.75), part=0),
        pen((11.0, 5.25), (11.0, 10.75), part=0),
        pen((5.0, 8.0), (11.0, 8.0), part=0),
        pen((1.75, 1.75), (14.25, 1.75), part=1),
        pen((1.75, 14.25), (14.25, 14.25), part=2),
        pivots=[(8, 8), (8, 1.75), (8, 14.25)])

    # Two horizontal paragraph lines separated by opposing vertical spacing chevrons.
    add('paragraph-spacing', 'square',
        pen((1.75, 1.75), (14.25, 1.75), part=0),
        pen((1.75, 14.25), (14.25, 14.25), part=0),
        ('L', 1, 0, arrowhead((8.0, 4.25), -90, 2.0)),
        ('L', 2, 0, arrowhead((8.0, 11.75), 90, 2.0)),
        pivots=[(8, 8), (8, 5.25), (8, 10.75)])

    # First row indented rightward with an arrow cue; lower two rows flush left.
    add('paragraph-indent', 'square',
        pen((7.25, 3.5), (14.25, 3.5), part=0),
        pen((1.75, 8.5), (14.25, 8.5), part=0),
        pen((1.75, 13.5), (11.75, 13.5), part=0),
        ('L', 1, 0, arrowhead((4.0, 3.5), 0, 1.75)),
        pivots=[(8, 8), (3.0, 3.5)])


def effects_and_gradients(add):
    # Rounded square frame with an L-shaped shadow band tucked inside its top-left corner.
    # The solid cutout shifts down-right so the directional inner shadow stays visible.
    frame_is = box(1.5, 1.5, 14.5, 14.5, 2.75)
    inner_band = ease(cut(grow(frame_is, -PEN * 0.5), box(5.0, 5.0, 16.0, 16.0, 1.5)), 0.5)
    add('inner-shadow', 'square', *shell(0, frame_is), *steady(1, inner_band),
        pivots=[(8, 8), (6.5, 6.5)],
        solid=plates(0, cut(frame_is, box(6.0, 6.0, 12.75, 12.75, 1.5))))

    # Closed left semicircle softening rightward into graduated halftone dots (layer blur).
    lb_half = ease(common(disc(8.0, 8.0, 6.75), box(0.25, 0.25, 8.0, 15.75, 0)), 0.5)
    lb_dots = [
        bead(11.0, 4.25, 1.0, 0),
        bead(11.0, 8.0, 1.0, 0),
        bead(11.0, 11.75, 1.0, 0),
        bead(14.0, 6.0, 0.75, 0),
        bead(14.0, 10.0, 0.75, 0),
    ]
    add('layer-blur', 'disc', *shell(0, lb_half), *lb_dots,
        solid=(*plates(0, lb_half), *lb_dots))

    # Roomy rounded frame enclosing crisp </> markup marks (handoff / developer mode badge).
    dm_box = box(1.0, 1.5, 15.0, 14.5, 2.75)
    dm_l = bend([(5.5, 6.5), (4.0, 8.0), (5.5, 9.5)], [0, 0.5, 0], 0)
    dm_r = bend([(10.5, 6.5), (12.0, 8.0), (10.5, 9.5)], [0, 0.5, 0], 0)
    dm_s = pen((8.35, 5.25), (7.65, 10.75), part=0)
    add('dev-mode', 'square', *shell(0, dm_box), dm_l, dm_r, dm_s,
        solid=plates(0, *apart(ease(cut(dm_box,
                                        bar((5.5, 6.5), (4.0, 8.0), 1.0), bar((4.0, 8.0), (5.5, 9.5), 1.0),
                                        bar((10.5, 6.5), (12.0, 8.0), 1.0), bar((12.0, 8.0), (10.5, 9.5), 1.0),
                                        bar((8.35, 5.25), (7.65, 10.75), 1.0)), 0.25))))


def draw(add):
    components(add)
    vector_tools(add)
    strokes(add)
    flows_and_handoff(add)
    type_tools(add)
    effects_and_gradients(add)
