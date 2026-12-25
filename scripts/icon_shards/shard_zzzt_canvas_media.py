"""Canvas, layout, editing, typography and media tools."""
from icon_bodies import CORNER, carved, play_mark, sparkle
from icon_cut import (
    AIR, SLASH, box, cut, disc, ease, grow,
    pen, plates, poly, rails, shell,
)
from icon_geom import arrowhead, circle_arc, fillet_chain
from icon_parts import bend, curve, steady, yielding
from icon_shards.shard_s_signs_letters import capital_t
from icon_shards.shard_zd_folders_editing import lead


STAR = (12.25, 3.75)
GEM = plates(1, sparkle(*STAR))
BAY = box(8.25, -4, 20, 7.75, [0, 0, 0, 3.75])


def layers_and_marks(add):
    # Sibling of layers-plus / layers-off: the sparkle replaces the badge at CORNER.
    add('layers-sparkle', 'tray',
        ('B', 0, 4, [(1, 5), (8, 1), (15, 5), (8, 9)]),
        pen((1.75, 9.625), (7, 12.25)),
        *plates(1, sparkle(*CORNER)),
        pivots=[(8, 8), CORNER])

    # Curved path with two anchor boxes, opening upper right for the sparkle.
    knots = [box(1, 10, 5.5, 14.5, 1), box(9.5, 10, 14, 14.5, 1)]
    arc_path = curve(0, circle_arc(7.5, 11.25, 4.75, 195, 290))
    add('vector-sparkle', 'square',
        arc_path, *shell(0, knots[0]), *shell(0, knots[1]), *GEM,
        pivots=[(8, 8), STAR],
        solid=(arc_path, *plates(0, *knots), *GEM))

    # T in rounded square yielding bottom-right to sparkle (sibling of image-sparkle / video-sparkle).
    star_br = (12.25, 12.25)
    t_box = box(1.25, 1.5, 14.25, 13.5, 2.5)
    bay_br = box(8.25, 8.25, 20, 20, [3.75, 0, 0, 0])
    t_runs = [('G', 0, 0, run) for *_, run in capital_t(6.75, 5.0, 10.0, 2.0)]
    add('font-sparkle', 'square',
        *rails(0, yielding(t_box, disc(*star_br, 3.0))),
        *t_runs,
        *plates(1, sparkle(*star_br)),
        pivots=[(7.75, 7.5), star_br],
        solid=(*plates(0, ease(cut(t_box, bay_br), .5)), *t_runs, *plates(1, sparkle(*star_br))))

    # T in rounded square yielding bottom-right to a diagonal pencil badge.
    body, edge, mass, slit = lead()
    pencil_ = [('B', 1, 5, body)]
    p_filled = plates(1, ease(cut(mass, slit), .25))
    tip, left = edge[:2]
    way = poly([tip, left, (left[0] + 20, left[1] - 20), (30, 30), (tip[0], 30)], [1, 1, 0, 0, 0])
    e_box = box(1.0, 1.75, 13.5, 14.25, 2.5)
    t_runs_e = [('G', 0, 0, run) for *_, run in capital_t(6.25, 5.25, 9.75, 1.875)]
    add('text-box-pen', 'square',
        *rails(0, yielding(e_box, grow(way, 0.25))),
        *t_runs_e,
        *pencil_,
        pivots=[(7.25, 8), (10.25, 11.5)],
        solid=(*plates(0, ease(cut(e_box, grow(way)), .5)), *t_runs_e, *p_filled))

    # Struck captions card; two even bars avoid leaving a tiny dot crumb beside SLASH at heavy pens.
    card = box(1, 2, 15, 14, 2.5)
    sub_off_bars = [('G', 0, 0, [(4.25, 9.75), (6.75, 9.75)]), ('G', 0, 0, [(9.25, 9.75), (11.75, 9.75)])]
    add('subtitles-off', 'square',
        *shell(0, card), *sub_off_bars, SLASH,
        pivots=[(8, 8)],
        solid=(*plates(0, card), *sub_off_bars, SLASH))

    # Captions card yielding upper right to the sparkle.
    sub_box = box(1, 2.5, 15, 14.5, 2.5)
    sub_bars = [('G', 0, 0, [(4.5, 10.25), (5.75, 10.25)]), ('G', 0, 0, [(8.5, 10.25), (11.5, 10.25)])]
    add('subtitles-sparkle', 'square',
        *rails(0, yielding(sub_box, disc(*STAR, 3))),
        *sub_bars, *GEM,
        pivots=[(8, 8), STAR],
        solid=(*plates(0, ease(cut(sub_box, BAY), .5)), *sub_bars, *GEM))


def media(add):
    # Video frame anchored on the left with a clean extending arrow on the right.
    vframe = box(1, 2.5, 9.75, 13.5, 2.25)
    tri = ease(poly([(3.75, 6.0), (7.25, 8.0), (3.75, 10.0)], .5), .25)
    ext_arrow = pen((11.5, 8.0), (13.6, 8.0), part=1), ('L', 1, 0, arrowhead((14.5, 8.0), 0, 2.5))
    add('video-extend', 'square',
        *shell(0, vframe), *plates(0, tri), *ext_arrow,
        pivots=[(5.375, 8), (12.75, 8)],
        solid=(*plates(0, cut(vframe, tri)), *ext_arrow))

    # Video frame yielding upper right to a captured still image (mountain + sun).
    # Intact play triangle stays bottom-left; carved(..., True) keeps the ridge inside sf in solid.
    main_f = box(1.0, 5.25, 10.0, 14.75, 2.0)
    inner_f = box(5.75, 1.0, 15.0, 9.75, 1.75)
    hole_m = grow(inner_f, AIR)
    ptri = ease(poly([(3.5, 9.0), (6.0, 10.625), (3.5, 12.25)], .5), .25)
    ridge = fillet_chain([(6.5, 7.25), (9.0, 5.0), (11.5, 7.25), (14.25, 7.25)], [0, 1.0, 1.0, 0])
    sun = disc(12.0, 4.25, .75)
    add('frame-capture', 'square',
        *rails(0, yielding(main_f, hole_m)),
        *plates(0, ptri),
        *shell(1, inner_f),
        ('U', 1, 0, ridge),
        *plates(1, sun),
        pivots=[(5.5, 10.0), (10.375, 5.375)],
        solid=(*plates(0, ease(cut(main_f, hole_m, ptri), .5)),
               *plates(1, cut(inner_f, sun)),
               *carved([('U', 1, 0, ridge)], True)))

    # Wide primary shot frame above two smaller sequence frames.
    top_shot = box(1, 1.5, 15, 7.75, 1.75)
    bot_l = box(1, 9.75, 7, 14.5, 1.5)
    bot_r = box(9, 9.75, 15, 14.5, 1.5)
    play_t = play_mark(6.5, 4.625, 2.75, 3.25)
    add('storyboard', 'square',
        *shell(0, top_shot), *plates(0, play_t), *shell(1, bot_l), *shell(2, bot_r),
        pivots=[(8, 4.625), (4, 12.125), (12, 12.125)],
        solid=(*plates(0, cut(top_shot, play_t)), *plates(1, bot_l), *plates(2, bot_r)))

    # Two open clip ends framing a bowtie transition bridge.
    clip_l = bend([(3.75, 2.75), (1.75, 2.75), (1.75, 13.25), (3.75, 13.25)], [0, 1.25, 1.25, 0])
    clip_r = bend([(12.25, 2.75), (14.25, 2.75), (14.25, 13.25), (12.25, 13.25)], [0, 1.25, 1.25, 0])
    bowtie = ease(poly([(5.25, 3.5), (8, 7.5), (10.75, 3.5), (10.75, 12.5), (8, 8.5), (5.25, 12.5)], .5), .5)
    add('transition', 'tray',
        clip_l, clip_r, *plates(1, bowtie),
        pivots=[(8, 8), (8, 8)],
        solid=(clip_l, clip_r, *plates(1, bowtie)))

    # Two separated audio lanes parted by a horizontal divider line (6 marks total).
    top_bars = [pen((x, 3.75 - h), (x, 3.75 + h), part=0) for x, h in ((3.75, 1.0), (8, 1.5), (12.25, 0.75))]
    bot_bars = [pen((x, 12.25 - h), (x, 12.25 + h), part=1) for x, h in ((5.75, 1.5), (10.25, 1.0))]
    sep = pen((1.75, 8.0), (14.25, 8.0), part=2)
    add('audio-separate', 'square',
        *top_bars, *bot_bars, sep,
        pivots=[(8, 3.75), (8, 12.25), (8, 8.0)])


def canvas_tools(add):
    # Dashed target slot behind top-right with object box in front bottom-left.
    front = box(1.25, 6.25, 9.75, 14.75, 2.0)
    c_tl = bend([(6.0, 4.25), (6.0, 1.75), (8.75, 1.75)], [0, 1.25, 0], part=0)
    c_tr = bend([(11.5, 1.75), (14.25, 1.75), (14.25, 4.5)], [0, 1.25, 0], part=0)
    c_br = bend([(14.25, 7.25), (14.25, 10.0), (11.75, 10.0)], [0, 1.25, 0], part=0)
    add('move-object', 'square',
        c_tl, c_tr, c_br,
        *shell(1, front),
        pivots=[(10.25, 5.75), (5.5, 10.5)],
        solid=(c_tl, c_tr, c_br, *plates(1, front)))

    # Image frame (mountain + sun) above a horizontal slider rail with knob.
    img_f = box(1.5, 1.0, 14.5, 10.0, 2.0)
    ridge_i = fillet_chain([(2.25, 7.25), (5.5, 4.5), (8.75, 7.25), (13.75, 7.25)], [0, 1.0, 1.0, 0])
    sun_i = disc(11.0, 4.25, .75)
    rail_i = pen((1.75, 13.0), (14.25, 13.0), part=0)
    knob_i = steady(1, disc(5.75, 13.0, 1.75))
    add('image-adjust', 'square',
        *shell(0, img_f), ('T', 0, 0, ridge_i), *plates(0, sun_i),
        rail_i, *knob_i,
        pivots=[(8, 5.5), (5.75, 13.0)],
        solid=(*plates(0, cut(img_f, sun_i)), ('Q', 0, 0, ridge_i), rail_i, *knob_i))

    # Overview canvas frame with two small content dots and an outlined viewport box.
    mf = box(1, 2, 15, 14, 2.5)
    vp = box(7.0, 6.25, 12.75, 11.75, 1.25)
    d1 = disc(4.0, 5.25, .75)
    d2 = disc(4.0, 10.0, .75)
    add('minimap', 'tray',
        *shell(0, mf),
        *plates(0, d1), *plates(0, d2),
        *shell(1, vp),
        pivots=[(8, 8), (9.875, 9.0)],
        solid=(*plates(0, cut(mf, d1, d2, grow(vp, AIR))), *plates(1, vp)))

    # Two-column bento layout: tall left panel beside two stacked right panels.
    lp = box(1.25, 1.5, 6.75, 14.5, 1.5)
    rp_t = box(8.75, 1.5, 14.75, 7.0, 1.5)
    rp_b = box(8.75, 9.0, 14.75, 14.5, 1.5)
    add('auto-layout', 'square',
        *shell(0, lp), *shell(1, rp_t), *shell(2, rp_b),
        pivots=[(4.0, 8), (11.75, 4.25), (11.75, 11.75)],
        solid=(*plates(0, lp), *plates(1, rp_t), *plates(2, rp_b)))

    # Siblings of aspect-ratio-1-1 / 3-4 for widescreen and vertical frames.
    def ar_frame(name, w, h, family, dx, dy, arm=2):
        c = [(8 - w/2, 8 - h/2), (8 + w/2, 8 - h/2), (8 + w/2, 8 + h/2), (8 - w/2, 8 + h/2)]
        elbows = [('Q', i, 0, fillet_chain([(8 - s*dx, 8 - s*(dy - arm)), (8 - s*dx, 8 - s*dy), (8 - s*(dx - arm), 8 - s*dy)], [0, .5, 0])) for i, s in ((1, 1), (2, -1))]
        add('aspect-ratio-' + name, family, ('B', 0, 11, c), *elbows, pivots=[(8, 8), (8 - dx, 8 - dy), (8 + dx, 8 + dy)])
    ar_frame('16-9', 14.5, 9.5, 'tray', 3.5, 1.5, 1.75)
    ar_frame('9-16', 9.5, 14.5, 'upright', 1.5, 3.5, 1.75)


def draw(add):
    layers_and_marks(add)
    media(add)
    canvas_tools(add)
