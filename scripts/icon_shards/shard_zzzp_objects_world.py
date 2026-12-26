"""Everyday objects and world icons: horn blast, hourglass halves, cabin, spirit level, LED bulb/strip, new moon, mail stack, music library/sheet, power meter, parking light."""
from math import pi, radians

from icon_bodies import HOUSE, RING, carved, crest, dot, note
from icon_cut import HALO, apart, bar, box, cut, disc, ease, grow, join, pen, plates, poly, rail, rails, round_, shell, solid
from icon_geom import belt, chain, circle_arc, ellipse_arc, fillet_chain, line, polar
from icon_parts import bead, behind, bend, curve, dome, steady, wisp
from icon_shards.shard_zf_sky_garden import BALL


def horn_and_timers(add):
    # Hourglass halves: same glass shell and caps as `hourglass`, sand settled inside one bulb with clean air.
    caps = [pen((3.75, y), (12.25, y)) for y in (1.75, 14.25)]
    glass = poly([(3.75, 1), (12.25, 1), (12.25, 4.5), (9.25, 8), (12.25, 11.5), (12.25, 15), (3.75, 15), (3.75, 11.5), (6.75, 8), (3.75, 4.5)],
                 [.25, .25, 1.5, .5, 1.5, .25, .25, 1.5, .5, 1.5])
    top_sand = poly([(6.25, 1.75), (9.75, 1.75), (8, 5.25)], .5)
    hg_sand = poly([(4, 3.5), (12, 3.5), (12, 4.5), (9.25, 8), (12, 11.5), (12, 12.5),
                    (4, 12.5), (4, 11.5), (6.75, 8), (4, 4.5)],
                   [.25, .25, 1, .25, 1, .25, .25, 1, .25, 1])
    bot_void = poly([(6.0, 11.25), (10.0, 11.25), (8.0, 9.0)], .25)
    add('hourglass-top', 'upright', *shell(0, glass), *caps, *plates(1, top_sand), pivots=[(8, 8)],
        solid=(*plates(0, ease(cut(hg_sand, bot_void), .25)), *caps))


def buildings_and_tools(add):
    # Carpenter's spirit level: horizontal body with balanced end caps and central vial window.
    bar_box = box(1, 4, 15, 12, 2.25)
    vial = box(4.75, 5.25, 11.25, 10.75, 1.5)
    add('spirit-level', 'strip', *shell(0, bar_box), *plates(1, disc(8, 8, 1)),
        pen((4.75, 5.25), (4.75, 10.75)), pen((11.25, 5.25), (11.25, 10.75)),
        pivots=[(8, 8), (8, 8)], solid=(*plates(0, cut(bar_box, vial)), *plates(1, disc(8, 8, 1))))


def lighting(add):
    # LED bulb: rounded dome over a tapered heat-sink neck and screw base.
    head = ease(join(box(3.25, 1, 12.75, 7.25, [4.25, 4.25, 1, 1]), poly([(3.75, 6.5), (12.25, 6.5), (10.75, 10), (5.25, 10)], [.5, .5, .75, .75])), .5)
    add('led-bulb', 'upright', *shell(0, head),
        pen((5.25, 11.75), (10.75, 11.75)),
        pen((6.25, 14.25), (9.75, 14.25)),
        pivots=[(8, 8)], solid=(*plates(0, head), pen((5.25, 11.75), (10.75, 11.75)), pen((6.25, 14.25), (9.75, 14.25))))
    # Diagonal LED light ribbon/strip with 3 evenly spaced emitter dots chasing along it.
    from icon_cut import turn
    strip = turn(box(.75, 5.25, 15.25, 10.75, 1.75), -40)
    spots = [polar(8, 8, d, -40) for d in (-3.5, 0, 3.5)]
    emitters = [d for i, (sx, sy) in enumerate(spots, 1) for d in dot(sx, sy, .75, i)]
    add('led-strip', 'square', *shell(0, strip), *emitters, pivots=[(8, 8), *spots],
        solid=(*plates(0, cut(strip, *[disc(sx, sy, 1) for sx, sy in spots])),))


def weather_and_media(add):
    # Music library: a cover with one more behind it, and the note stands over its corner as in `folder-music`. Inside the cover it had a quarter of a
    # unit to the floor and was a blot at 16 px. The upper wall runs straight on over the note, whose head is that of `music`.
    x, foot, r = 11.75, 13, 1.5
    tune = [curve(0, fillet_chain([(x+2.5, foot-3.25), (x, foot-5), (x, foot)], [0, .5, 0]), circle_arc(x-r, foot, r, 0, 359)), *dot(x-r, foot, r, 0)]
    cover, room, back = box(1, 4, 15, 15, 2.75), box(8, 7.25, 20, 20, [2, 0, 0, 0]), pen((4.25, 1.75), (11.75, 1.75), part=1)
    add('music-library', 'square', ('A', 0, 11, [(8-HALO, 15), (1, 15), (1, 4), (13.25, 4)]), back, *tune, pivots=[(8, 9), (8, 1.75)],
        solid=(*plates(0, ease(cut(cover, grow(room)), .5)), back, *tune))
    # Sheet music: upright page with two upper staff bars and a clean eighth note well inside the page.
    page = box(2, 1, 14, 15, 2.25)
    staff = [pen((5, y), (11, y)) for y in (4, 6.25)]
    page_note = carved(note(8.5, 10.75, 2.5, 1.25, part=0), whole=True)
    add('sheet-music', 'upright', *shell(0, page), *staff, *page_note, pivots=[(8, 8)],
        solid=(*plates(0, cut(page, bar((5, 4), (11, 4)), bar((5, 6.25), (11, 6.25)))), *page_note))
    # Three melody notes (`music-notes`): beamed pair as one continuous chain matching `music`, plus solo eighth note.
    pair = [
        ('K', 0, 0, [(2.5, 11.75), (1.25, 0)]),
        ('K', 0, 0, [(6.5, 8.25), (1.25, 0)]),
        ('U', 0, 0, chain(circle_arc(2.5, 11.75, 1.25, 359, 0),
                          fillet_chain([(3.75, 11.75), (3.75, 3.75), (7.75, 2.5), (7.75, 8.25)], .5),
                          circle_arc(6.5, 8.25, 1.25, 0, 359))),
    ]
    solo = note(12.0, 12, 6, 1.5, part=1)
    add('music-notes', 'square', *pair, *solo, pivots=[(8, 8), (12.0, 12)])
    # Crescent moon over horizon line and stippled dust grains (`moon-dust`).
    from icon_shards.shard_zf_sky_garden import sickle
    moon_c = sickle(8, 4.5, 4, 3.5, 3.5)
    dust_line = pen((2.5, 11), (13.5, 11), part=0)
    grains = (4, 13.75), (8, 13.75), (12, 13.75)
    dust_dots = [bead(x, y, .75, i) for i, (x, y) in enumerate(grains, 1)]
    add('moon-dust', 'square', *shell(0, moon_c), dust_line, *dust_dots,
        pivots=[(8, 4.5), *[(x-3.75, y) for x, y in grains]],
        solid=(*plates(0, moon_c), dust_line, *dust_dots))


def power_and_car(add):
    # Electric utility power meter: rounded dial housing with gauge arc, moving needle (part 1), and carved readout bar.
    housing = box(1.5, 1, 14.5, 15, 3)
    dial_arc = curve(0, circle_arc(8, 8.25, 3.5, 205, 335))
    needle = pen((8, 8.5), polar(8, 8.5, 2.75, -50), part=1)
    readout = pen((5.25, 11.75), (10.75, 11.75))
    window = box(4, 3.25, 12, 9.25, 1.5)
    add('power-meter', 'upright', *shell(0, housing), dial_arc, needle, readout, pivots=[(8, 8), (8, 8.5)],
        solid=(*plates(0, cut(housing, window, bar((5.25, 11.75), (10.75, 11.75)))), needle))
    # Car parking / side lamps: two back-to-back D-shaped lamps facing left and right with outward rays.
    left_lamp = ease(box(3.5, 4.0, 7.25, 12.0, [3.0, .5, .5, 3.0]), .25)
    right_lamp = ease(box(8.75, 4.0, 12.5, 12.0, [.5, 3.0, 3.0, .5]), .25)
    left_rays = [pen((2.25, y), (1.5, y2), part=1) for y, y2 in ((5.5, 4.75), (10.5, 11.25))]
    right_rays = [pen((13.75, y), (14.5, y2), part=2) for y, y2 in ((5.5, 4.75), (10.5, 11.25))]
    add('parking-light', 'strip', *shell(0, left_lamp), *shell(0, right_lamp), *left_rays, *right_rays,
        pivots=[(8, 8), (3.5, 8), (12.5, 8)],
        solid=(*plates(0, left_lamp, right_lamp), *left_rays, *right_rays))
    # Dashboard parking brake indicator: ((P)) (`parking-brake`), solid disc with carved P in both outline and solid.
    p_letter = cut(poly([(5.75, 4.75), (10.25, 4.75), (10.25, 9.0), (7.5, 9.0), (7.5, 11.25), (5.75, 11.25)], [.5, 2.0, 2.0, .25, .75, .75]),
                   box(7.5, 6.0, 8.75, 7.75, [.25, .75, .75, .25]))
    p_solid = plates(0, cut(disc(8, 8, 4.75), p_letter))
    p_arcs = [('U', 1, 0, circle_arc(8, 8, 6.5, a-45, a+45)) for a in (180, 0)]
    add('parking-brake', 'disc', *p_solid, *p_arcs, pivots=[(8, 8), (8, 8)])
    # Kaaba sanctuary cube (`kaaba`): isometric 3D cube with horizontal band (`kiswah`).
    cube_hex = ease(poly([(8, 1.5), (14, 4.75), (14, 11.25), (8, 14.5), (2, 11.25), (2, 4.75)], 1), .25)
    k_top = bend([(2.5, 5.25), (8, 8.25), (13.5, 5.25)], [0, .5, 0])
    k_mid = pen((8, 8.25), (8, 14))
    k_band = bend([(2.5, 7.25), (8, 10.25), (13.5, 7.25)], [0, .5, 0])
    add('kaaba', 'square', *shell(0, cube_hex), k_top, k_mid, k_band, pivots=[(8, 8)],
        solid=(*plates(0, cube_hex),
               *carved([k_top, k_mid, k_band], whole=True)))
    # Hard-shell two-latch equipment case (`latch-case`).
    lc_body = box(1, 4.5, 15, 14.25, 2)
    lc_handle = bend([(5.5, 4.5), (5.5, 2), (10.5, 2), (10.5, 4.5)], [0, 1, 1, 0])
    lc_latches = [box(x, 6.75, x+2, 9.75, .5) for x in (3.75, 10.25)]
    add('latch-case', 'tray', *shell(0, lc_body), lc_handle, *steady(0, *lc_latches), pivots=[(8, 2)],
        solid=(*plates(0, cut(lc_body, *lc_latches)), lc_handle))
    # Heated side mirror (`side-mirror-heat`): mirror shell below with 2 rising heat wisps cleanly above.
    mirror_s = ease(poly([(1.25, 10), (4.5, 7.25), (14.75, 7.25), (14.75, 14.25), (3.25, 14.25)], [1.5, 1.75, 1.5, 2.25, 2]), .25)
    m_waves = (wisp(6.25, 3.5, 1, r=1.25), wisp(10.25, 3.5, 2, r=1.25))
    add('side-mirror-heat', 'square', *shell(0, mirror_s), *m_waves,
        pivots=[(8, 10.75), (6.25, 7.25), (10.25, 7.25)],
        solid=(*plates(0, mirror_s), *m_waves))
    # Globe / network yielding lower right to a solid shield badge (`network-shield`), matching `window-shield`.
    sh_seat = crest(12, 7.75, half=2.75)
    g_ring = ('U', 0, 0, circle_arc(7.5, 7.5, 6.25, 105, 335))
    g_eq = pen((1.25, 7.5), (7.0, 7.5))
    g_mer = ('U', 0, 0, circle_arc(11.5, 7.5, 6.75, 130, 230))
    add('network-shield', 'square', g_ring, g_eq, g_mer, *plates(1, sh_seat), pivots=[(7.5, 7.5), (12, 11)],
        solid=(g_ring, g_eq, g_mer, *plates(1, sh_seat)))
    # Crash / sad-face PC monitor (`pc-error`).
    mon = box(1, 1.75, 15, 11.25, 2)
    m_stand = pen((8, 11.25), (8, 14.25))
    m_foot = pen((4.75, 14.25), (11.25, 14.25))
    frown = ('U', 1, 0, circle_arc(8, 10.0, 2.75, 225, 315))
    eyes = [*dot(5.75, 5.25, .75, 1), *dot(10.25, 5.25, .75, 1)]
    add('pc-error', 'square', *shell(0, mon), m_stand, m_foot, *carved([frown, *eyes], whole=True),
        pivots=[(8, 6.5), (8, 6.5)],
        solid=(*plates(0, mon), m_stand, m_foot, *carved([frown, *eyes], whole=True)))
    # Car pedals (`pedal-accelerator`, `pedal-brake`).
    acc = box(4.75, 1.25, 11.25, 14.75, 1.75)
    acc_ribs = [pen((6.75, y), (9.25, y), part=0) for y in (5, 8, 11)]
    add('pedal-accelerator', 'upright', *shell(0, acc), *acc_ribs, pivots=[(8, 8)],
        solid=(*plates(0, cut(acc, *[bar((6.75, y), (9.25, y)) for y in (5, 8, 11)])),))
    brk = ease(poly([(1.25, 2), (14.75, 2), (13.25, 14), (2.75, 14)], 1.75), .25)
    brk_ribs = [pen((5.5, y), (10.5, y), part=0) for y in (6, 10)]
    add('pedal-brake', 'strip', *shell(0, brk), *brk_ribs, pivots=[(8, 8)],
        solid=(*plates(0, cut(brk, *[bar((5.5, y), (10.5, y)) for y in (6, 10)])),))
    # Pedestrian crossing barrier gates (`gate-closed`, `gate-open`).
    g_post_l, g_post_r = pen((2, 2.25), (2, 13.75)), pen((14, 2.25), (14, 13.75))
    slats = [pen((2.25, y), (13.75, y), part=1) for y in (4.25, 8, 11.75)]
    add('gate-closed', 'square', g_post_l, g_post_r, *slats, pivots=[(8, 8), (2, 8)])
    open_l = pen((2, 2.25), (2, 13.75))
    open_r = pen((14, 2.25), (14, 13.75))
    o_slats = [pen((13.75, y), (6.5, y2), part=1) for y, y2 in ((4.25, 3), (8, 8), (11.75, 13))]
    add('gate-open', 'square', open_l, open_r, *o_slats, pivots=[(8, 8), (14, 8)])
    # Thick gallery picture art frame (`art-frame`).
    af_out = box(1, 2.25, 15, 13.75, 1.5)
    af_in = box(3.75, 4.75, 12.25, 11.25, .75)
    af_hill = bend([(4.25, 10.75), (7.25, 7.25), (10.5, 10.75)], [0, .5, 0])
    add('art-frame', 'strip', *shell(0, af_out), *shell(0, af_in), af_hill, pivots=[(8, 8)],
        solid=(*plates(0, cut(af_out, af_in)), af_hill))


def draw(add):
    for fn in (horn_and_timers, buildings_and_tools, lighting, weather_and_media, power_and_car):
        fn(add)
