"""Shapes, textures, easing curves, files, folders and sign glyphs."""

from math import radians

from icon_bodies import (
    LEAF, RAISED, RING, before, carved, cross, dot, lightning, minus, open_frame, plus, sparkle,
)
from icon_cut import (
    AIR, PEN, apart, bar, box, common, cut, disc, ease, grow, join, pen, plates, poly,
    rail, rails, round_, shell, trim,
)
from icon_geom import chain, circle_arc, concentric_clip, fillet_chain, line, polar, valley
from icon_parts import bead, curve, ring_, star, steady
from icon_quality import HEAVIEST
from icon_shards.shard_zc_text_math import SQUARE


def _shapes_and_textures(add):
    hexa = poly([polar(8, 8, 7.375, -90 + 60 * i) for i in range(6)], 1.5)
    add('hexagon-dot', 'disc', *shell(0, hexa), *dot(8, 8, 2.0), pivots=[(8, 8)] * 2, seated=False)

    clean_waves = [
        ('Q', 0, 0, fillet_chain([(2.25, cy + 1.5), (6.0, cy - 1.5), (10.0, cy + 1.5), (13.75, cy - 1.5)],
                                 [0, 2.0, 2.0, 0]))
        for cy in (5.75, 10.25)
    ]
    add('shader', 'square', SQUARE, *clean_waves, pivots=[(8, 8)], seated=False)

    hatch_lines = [
        ('G', 0, 0, [(2.5, 8.0), (8.0, 2.5)]),
        ('G', 0, 0, [(3.0, 13.0), (13.0, 3.0)]),
        ('G', 0, 0, [(8.0, 13.5), (13.5, 8.0)]),
    ]
    add('hatch', 'square', SQUARE, *hatch_lines, pivots=[(8, 8)], seated=False)

    # Radial 3x3 halftone screen: centre r=2.0, edge midpoints r=1.25, corners r=0.75.
    dots = [bead(8, 8, 2.0)]
    dots += [bead(x, y, 1.25) for x, y in ((8, 2.75), (8, 13.25), (2.75, 8), (13.25, 8))]
    dots += [bead(x, y, 0.75) for x, y in ((3.0, 3.0), (13.0, 3.0), (3.0, 13.0), (13.0, 13.0))]
    add('halftone', 'square', *dots, pivots=[(8, 8)], seated=False)

    c1, c2 = (4.5, 8.0), (11.5, 8.0)
    r1, r2, neck = 3.5, 3.5, 2.25
    v_top = valley(c1, r1, c2, r2, neck, -1)
    v_bot = valley(c2, r2, c1, r1, neck, -1)
    blob = round_((*c1, r1), (*v_top, -neck), (*c2, r2), (*v_bot, -neck))
    add('gooey', 'strip', *shell(0, blob), solid=plates(0, blob), pivots=[(8, 8)], seated=False)

    s1 = box(1.0, 1.0, 10.5, 10.5, 2.25)
    s2 = box(5.5, 5.5, 15.0, 15.0, 2.25)
    back_trim = rails(0, trim(rail(s1[0], True), grow(s2, 1.75)))
    ov_line = pen((8.5, 10.75), (10.75, 8.5))
    add('glass-overlap', 'square', *back_trim, *shell(1, s2), ov_line, pivots=[(6, 6), (10, 10)],
        solid=(*plates(0, *apart(ease(cut(s1, grow(s2)), .25))),
               *plates(1, cut(s2, bar((8.5, 10.75), (10.75, 8.5), AIR)))),
        seated=False)

    cx, cy, r = 6.0, 8.0, 4.75
    night = ease(common(disc(cx, cy, r - .5), box(0, 0, cx, 16, 0)), .25)
    day = ease(common(disc(cx, cy, r - 1.25), box(cx, 0, 16, 16, 0)), .25)
    rays = [pen(polar(cx, cy, 7.25, a), polar(cx, cy, 8.25, a)) for a in (-50, 0, 50)]
    add('hdr', 'square', ring_(cx, cy, r), *steady(0, night), *rays, pivots=[(cx, cy)],
        solid=(*plates(0, cut(disc(cx, cy, r + .75), day)), *rays), seated=False)

    d1 = poly([(5.75, 3.0), (10.75, 8.0), (5.75, 13.0), (0.75, 8.0)], 1.0)
    d2 = poly([(10.25, 3.0), (15.25, 8.0), (10.25, 13.0), (5.25, 8.0)], 1.0)
    add('diamonds-overlap', 'strip', *shell(0, d1), *shell(1, d2), pivots=[(5.75, 8), (10.25, 8)],
        solid=(*plates(0, *apart(ease(cut(d1, grow(d2)), .25))), *plates(1, d2)), seated=False)

    kl = box(1.0, 5.5, 5.5, 10.5, .75)
    kr = box(10.5, 5.5, 15.0, 10.5, .75)
    c_line = pen((5.5, 8.0), (10.5, 8.0))
    trim_room = join(grow(kl, .5), grow(kr, .5))
    ring_segs = rails(0, trim(circle_arc(8, 8, 5.0, 0, 360), trim_room))
    add('vector-circle', 'square', *shell(0, kl), *shell(0, kr), *ring_segs, c_line, pivots=[(8, 8)],
        solid=(*plates(0, kl, kr), *ring_segs, c_line), seated=False)


def _eases(add):
    start, stop = (2.5, 12.75), (13.5, 7.75)
    s_ring = curve(0, circle_arc(*start, 1.5, 0, 360))
    e_dot = bead(*stop, 1.5)
    keep = lambda run: rails(1, trim(run, disc(*start, 1.5)))
    piv = [(8, 8), start]

    spring = fillet_chain([start, (6.0, 1.75), (9.25, 11.25), (11.75, 5.0), stop], [0, 1.25, 1.25, 1.0, 0])
    add('ease-spring', 'square', s_ring, e_dot, *keep(spring), pivots=piv, seated=False)

    over = fillet_chain([start, (8.25, 1.75), stop], [0, 2.75, 0])
    add('ease-overshoot', 'square', s_ring, e_dot, *keep(over), pivots=piv, seated=False)

    anti_start, anti_stop = (3.5, 12.5), (13.0, 3.0)
    anti = fillet_chain([anti_start, (6.5, 14.25), (10.5, 6.25), anti_stop], [0, 1.75, 2.0, 0])
    add('ease-anticipate', 'square',
        curve(0, circle_arc(*anti_start, 1.75, 0, 360)), bead(*anti_stop, 2.0),
        *rails(1, trim(anti, disc(*anti_start, 1.75))), pivots=[(8, 8), anti_start], seated=False)


def _files_and_folders(add):
    j = ('U', 0, 0, fillet_chain([(4.0, 4.5), (4.0, 11.5), (1.75, 11.5), (1.75, 9.75)], [0, 1.0, 1.0, 0]))
    p_l = [
        ('S', 0, 0, [(6.5, 11.5), (6.5, 4.5)]),
        ('U', 0, 0, chain(line((6.5, 4.5), (7.5, 4.5)), circle_arc(7.5, 6.25, 1.75, -90, 90),
                          line((7.5, 8.0), (6.5, 8.0)))),
    ]
    g_l = ('U', 0, 0, fillet_chain([(14.25, 4.5), (11.75, 4.5), (11.75, 11.5), (14.25, 11.5), (14.25, 8.0)],
                                   [0, 1.25, 1.25, .5, 0]))
    add('file-jpg', 'strip', j, *p_l, g_l, seated=False)

    p_f = [
        ('S', 0, 0, [(1.75, 11.5), (1.75, 4.5)]),
        ('U', 0, 0, chain(line((1.75, 4.5), (2.75, 4.5)), circle_arc(2.75, 6.25, 1.75, -90, 90),
                          line((2.75, 8.0), (1.75, 8.0)))),
    ]
    n_m = ('S', 0, 0, [(6.75, 11.5), (6.75, 4.5), (9.75, 11.5), (9.75, 4.5)])
    g_r = ('U', 0, 0, fillet_chain([(14.25, 4.5), (12.0, 4.5), (12.0, 11.5), (14.25, 11.5), (14.25, 8.0)],
                                   [0, 1.25, 1.25, .5, 0]))
    add('file-png', 'strip', *p_f, n_m, g_r, seated=False)

    # Follow `file-link`: intact `LEAF` page with compact paperclip badge in the lower-right corner.
    cx, cy = 11.25, 11.0
    clip_path = concentric_clip(cx, cy, 2.0, 2.25, angle=-45, inner_end=1.5, tail=-2.25)
    clip_room = round_((cx - 2.0, cy - 2.5, 1.75), (20, cy - 2.5, 1.75), (20, 20, 1), (cx - 2.0, 20, 1.75))
    before(add, 'file-attachment', LEAF, [('U', 1, 0, clip_path)], clip_room, (cx, cy))

    bx, by, br = 11.25, 11.25, 3.75
    ban_out = [
        ring_(bx, by, br, part=1),
        ('S', 1, 0, [polar(bx, by, br - 1.0, 225), polar(bx, by, br - 1.0, 45)]),
    ]
    ban_sol = plates(1, *apart(ease(cut(disc(bx, by, br + .75), bar((bx - br, by - br), (bx + br, by + br), PEN)), .5)))
    room_out = disc(bx, by, br)
    room_sol = disc(bx, by, br + .5)
    walls = open_frame(RAISED.outline, RAISED.side, room_out)
    add('folder-block', 'tray', *walls, *ban_out, pivots=[(8, 8), (bx, by)],
        solid=(*plates(0, ease(cut(RAISED.shape(), grow(room_sol)), .5)), *ban_sol), seated=False)


def _table_and_signs(add):
    # Exact `languages` 文 strokes with the standard sparkle bottom-right (5 marks).
    add('languages-sparkle', 'square',
        ('S', 0, 0, [(4.75, 2.25), (4.75, 3.75)]),
        ('S', 0, 0, [(1.75, 3.75), (7.75, 3.75)]),
        *[('U', 0, 0, fillet_chain([(4.75 - 1.875 * s, 3.75), (4.75 - 1.875 * s, 5.625),
                                    (4.75 + 2.625 * s, 10.125)], 3)) for s in (1, -1)],
        *plates(1, sparkle(11.75, 11.5)),
        pivots=[(4.75, 6.5), (11.75, 11.5)], seated=False)

    row, line_, spot = [(1, 1), (15, 1), (15, 8), (1, 8)], [(8, 2), (8, 7)], (8, 12.25)
    for name, way in (('row-x', 1), ('column-x', -1)):
        frame, seam, (at,) = [[p[::way] for p in run] for run in (row[::way], line_, [spot])]
        add(name, 'square', ('B', 0, 8, frame), ('G', 0, 0, seam), *cross(*at), pivots=[(8, 8), at], seated=False)

    add('info-mark', 'square',
        ('K', 0, 0, [(8, 3.0), (1, 0)]),
        ('I', 0, HEAVIEST, [(8, 6.25), (8, 13.25), (8, 6.25), (8, 13.25), (8, 6.75), (8, 12.875)]),
        seated=False)

    add('square-star', 'square', SQUARE, *plates(1, star(8, 8, 3.75, corner=.5)), pivots=[(8, 8)] * 2, seated=False)
    add('square-zap', 'square', SQUARE, *carved(lightning(8, 8, .75), True), pivots=[(8, 8)] * 2, seated=False)

    add('math-operations', 'square',
        *plus(4.25, 4.25, 2.0, part=0),
        *minus(11.75, 4.25, 2.0, part=0),
        *cross(4.25, 11.75, 1.75, part=0),
        *minus(11.75, 11.75, 2.0, part=0),
        *dot(11.75, 9.25, .75, part=0),
        *dot(11.75, 14.25, .75, part=0),
        pivots=[(8, 8)], seated=False)

    dashes = [('E', 0, 0, [(8, 8), (7, 7), (radians(a - 24), radians(48))]) for a in (-45, 45, 135, 225)]
    hands = [pen((8, 8), (9.95, 9.125), part=1), pen((8, 8), (8, 4.5), part=2)]
    add('clock-dashed', 'disc', *dashes, *hands, pivots=[(8, 8)] * 3, seated=False)


def draw(add):
    _shapes_and_textures(add)
    _eases(add)
    _files_and_folders(add)
    _table_and_signs(add)
