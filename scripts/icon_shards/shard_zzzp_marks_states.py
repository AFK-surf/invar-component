"""Marks and states on existing bodies: homes, files, clouds, mail, chats, locks, phones, images, bulbs, mics, laptops, timers and play."""
from dataclasses import replace

from icon_bodies import (
    BESIDE, CHAT, CORNER, LEAF, RING, arrow, bang, before, bow, carved, cross, dot, eye_line, hours, lock_bow, loupe, low_bang, open_frame, padlock, plus,
    query, seat, small_link, tick)
from icon_cut import HALO, PEN, SLASH, apart, bar, box, common, cut, disc, ease, grow, join, pen, plates, poly, rail, rails, shell, solid, trim
from icon_geom import arrowhead, belt, chain, circle_arc, fillet_chain, line, polar
from icon_parts import bead, bend, curve, steady, yielding
from icon_shards.shard_n_files_stores import SKY
from icon_shards.shard_o_dates_talk import handset, letter
from icon_shards.shard_q_struck_marked import PICTURE, SHEET, near_hill, pictured
from icon_shards.shard_za_phones_screens import LAPTOP
from icon_shards.shard_zy_shields_locks import LOCK
from icon_shards.shard_zzzc_people_homes import HOME


def homes(add):
    # Alert and off follow the `home-*` siblings in `shard_zzzc_people_homes.py`.
    HOME.holds(add, 'home-alert', *low_bang(8, 9.25, 2.75))
    # Disabled house: whole house with diagonal strike through roof and walls.
    strike = ('X', 0, SLASH[2], [(2, 2), (14, 14)])
    roof = bend([(3.5, 4.75), (8, 1.5), (14.25, 6), (14.25, 11)], [0, 1.5, 1.5, 0])
    base = bend([(1.75, 6.25), (1.75, 14.25), (11, 14.25)], [0, 2, 0])
    add('home-off', 'square', roof, base, strike, solid=(HOME.wall(), strike))
    # House with a flag planted on its right side (`home-flag`).
    h_body = poly([(1, 7.25), (5.75, 2.5), (10.5, 7.25), (10.5, 14.25), (1, 14.25)], [.5, 1, .5, 1.5, 1.5])
    h_door = box(4.25, 10.25, 7.25, 16, [.75, .75, 0, 0])
    pole = pen((12.5, 2), (12.5, 14.25), part=0)
    cloth = ease(poly([(12.5, 2), (15.5, 3.5), (12.5, 5.25)], .25), .25)
    add('home-flag', 'square', *shell(0, h_body), pole, *plates(1, cloth), pivots=[(5.75, 9), (12.5, 3.5)],
        solid=(*plates(0, ease(cut(h_body, h_door), .25)), pole, *plates(1, cloth)))


def files_and_clouds(add):
    # Info mark inside the folded page body: `whole=True` prevents `carved` from running the stem to the bottom edge.
    info_mark = (*dot(8, 5.25, 1), pen((8, 8.75), (8, 11.75), part=1))
    add('file-info', LEAF.family, LEAF.wall(), *LEAF.rest, *carved(info_mark, whole=True), pivots=[LEAF.pivot, (8, 9)])
    # Dashed cloud outline built from 5 exact circular arcs on the 0.25 ladder + flat base.
    dashes = [
        ('U', 0, 0, circle_arc(4.5, 9.75, 2.75, 100, 165)),
        ('U', 0, 0, circle_arc(4.5, 9.75, 2.75, 220, 270)),
        ('U', 0, 0, circle_arc(8.25, 6.75, 3.75, 200, 265)),
        ('U', 0, 0, circle_arc(8.25, 6.75, 3.75, 305, 360)),
        ('U', 0, 0, circle_arc(11.5, 9.75, 2.75, 0, 80)),
        pen((6.25, 12.5), (9.75, 12.5)),
    ]
    add('cloud-dashed', 'tray', *dashes, pivots=[(8, 8)])
    # Cloud carrying a small vertical key inside its white (`cloud-key`).
    c_key = carved([*dot(8, 6.5, 1.5, 1),
                    pen((8, 8), (8, 12), part=1),
                    pen((8, 10.75), (10, 10.75), part=1)], whole=True)
    add('cloud-key', SKY.family, SKY.wall(), *c_key, pivots=[SKY.pivot, (8.5, 8.5)],
        solid=(*plates(0, SKY.shape()), *c_key))
    # Cloud yielding lower right to the shared `small_link` badge from `file-link`.
    x, y = 10.5, 11.25
    lnk, _ = small_link(x, y)
    room = box(5.0, 7.0, 20, 20, 4.0)
    add('cloud-link', SKY.family, *rails(0, yielding(SKY.shape(), room)), *lnk, pivots=[SKY.pivot, (x, y)],
        solid=(*plates(0, ease(cut(SKY.shape(), room), .5)), *lnk))


def mail_and_chat(add):
    # Envelope yielding its lower right corner to the shared loupe mark.
    flat = (1, 1, 14.5, 11.5), (3.25, 5.5), (3.25, 4.75)
    hold = 14.25, 14.25
    letter(add, 'mail-search', *flat, loupe(10.75, 10.75, 2.5, hold), disc(10.75, 10.75, 3.75), turn=hold)
    # Chat bubble with an unread dot in its upper right corner, matching `bell-dot`.
    spot = 13.25, 2.75
    room = disc(*spot, 2.5)
    add('chat-dot', CHAT.family, *rails(0, yielding(CHAT.shape(), room)), *dot(*spot, 1.75), pivots=[CHAT.pivot, spot],
        solid=(*plates(0, ease(cut(CHAT.shape(), grow(room)), .5)), *dot(*spot, 1.75)))


def locks(add):
    # Small clock in the lower right corner beside a slightly narrowed lock body so the dial clears the bow cleanly.
    at = 11.25, 11.25
    room = disc(*at, 4.25)
    body = box(1, 5.75, 10.25, 14.75, 2)
    bow_left = curve(0, line((3, 5.75), (3, 4.25)), circle_arc(5.5, 4.25, 2.5, 180, 360), line((8, 4.25), (8, 5.75)))
    add('lock-clock', 'upright', *rails(0, yielding(body, grow(room, .25))), bow_left, *hours(*at), pivots=[(5.5, 10), at],
        solid=(*plates(0, ease(cut(body, grow(room)), .75)), bow_left, *hours(*at)))
    # Disabled padlock: whole lock with a clean diagonal strike, distinct from `unlock`.
    strike = ('X', 0, SLASH[2], [(2, 2), (14, 14)])
    add('lock-off', 'upright', LOCK.wall(), lock_bow(0), strike, pivots=[(8, 8)])
    # Unlocked padlock with bare alert mark beside it, matching `clock-alert` / `user-alert` / `package-alert`.
    u_body = box(1, 6.25, 10.25, 14.5, 2)
    u_bow = curve(0, line((3.25, 6.25), (3.25, 4.25)), circle_arc(5.5, 4.25, 2.25, 180, 325))
    add('unlock-alert', 'upright', *shell(0, u_body), u_bow, *bang(7.5, 11.0, 14, 1, 13.5),
        pivots=[(5.5, 10), (13.5, 10.75)],
        solid=(*plates(0, u_body), u_bow, *bang(7.5, 11.0, 14, 1, 13.5)))


def phones(add):
    # Handset matching `phone-call`, `phone-incoming`, `phone-outgoing`, `phone-missed`.
    receiver, at = ('V', 0, 0, handset()), (12, 4)
    add('phone-plus', 'square', receiver, *plus(*at, 2), pivots=[(8, 8), at])
    add('phone-check', 'square', receiver, *tick(11.875, 4.25), pivots=[(8, 8), (11.875, 4.25)])
    # The receiver of `phone-plus`, whole, and the clock of `hours` a size smaller in the crook of it.
    dial = 11.5, 4.5
    face = ('C', 0, 0, [dial, (4, 0)]), ('G', 0, 0, [dial, polar(*dial, 1, 30)]), ('G', 1, 0, [dial, (11.5, 3.5)])
    add('phone-clock', 'square', *rails(0, yielding(solid(handset()), disc(*dial, 4))), *face, pivots=[(8, 8), dial],
        solid=(*plates(0, ease(cut(solid(handset()), grow(disc(*dial, 4), .5)), .5)), *face))
    add('phone-pause', 'square', receiver, pen((10.5, 2.25), (10.5, 5.75), part=1), pen((13.5, 2.25), (13.5, 5.75), part=1),
        pivots=[(8, 8), (12, 4)])
    # Handset with three vertical voice waveform bars (`phone-voice`), each its own part for `Sound`.
    wave_bars = [pen((x, 4.25-h), (x, 4.25+h), part=i) for i, (x, h) in enumerate(((9.75, 1.25), (12.25, 2.25), (14.75, 1.5)), 1)]
    add('phone-voice', 'square', receiver, *wave_bars, pivots=[(8, 8), *[(x, 4.25) for x in (9.75, 12.25, 14.75)]])
    # Speech bubble carrying a small handset (`chat-phone`).
    sm_phone = bend([(5.75, 5), (5.75, 7.25), (8, 9), (10, 9)], [0, 2, .5, 0], part=1)
    CHAT.holds(add, 'chat-phone', sm_phone, turn=(8, 6.75))


def media(add):
    # Alert badge in the picture frame's upper right corner, matching `image-x` / `image-check`.
    mark = low_bang(12.25, 4.25, 2.75)
    pictured(add, 'image-alert', mark, box(9.75, -1, 18, 7.75, .75), (12.25, 4.25))
    # Light bulb with alert mark beside it, keeping the bulb silhouette whole.
    bulb = belt((6.25, 6.25, 4.5), (7.75, 11, .75), (4.75, 11, .75))
    socket = pen((5.25, 14), (7.25, 14))
    add('light-bulb-alert', 'square', ('V', 0, 0, bulb), socket, *bang(3.25, 7, 10, 1, 13.75), pivots=[(6.25, 8), (13.75, 7)])
    # Microphone capsule matching `mic` shifted left so corner badges have full breathing room.
    from icon_geom import clockwise_shell, stadium
    mic_head = ('V', 0, 0, clockwise_shell(stadium((5.25, 3.75), (5.25, 6), 2.25)))
    cradle = ('E', 0, 0, [(5.25, 6.25), (4.5, 4.5), (0, 3.141592653589793)])
    stem = pen((5.25, 11), (5.25, 14.25))
    foot = pen((3.25, 14.25), (7.25, 14.25))
    for name, mark in (('plus', plus(13, 3.5, 1.75)), ('x', cross(13, 3.5, 1.75))):
        add('mic-'+name, 'square', mic_head, cradle, stem, foot, *mark, pivots=[(5.25, 8), (13, 3.5)])
    # Microphone shifted left with 3 short vertical bars of different heights on the right (`mic-level`), each its own part for `Sound`.
    m_head = ('V', 0, 0, clockwise_shell(stadium((4.5, 3.75), (4.5, 6), 1.75)))
    m_cradle = ('E', 0, 0, [(4.5, 6.25), (4.0, 4.0), (0, 3.141592653589793)])
    m_stem = pen((4.5, 10.25), (4.5, 14.25))
    bars = [pen((x, 8-h), (x, 8+h), part=i) for i, (x, h) in enumerate(((10.5, 1.5), (12.75, 3.5), (15.0, 2.25)), 1)]
    add('mic-level', 'square', m_head, m_cradle, m_stem, *bars, pivots=[(4.5, 8), *[(x, 8) for x in (10.5, 12.75, 15.0)]])
    # Play triangle with a clean diagonal strike through it.
    tri = ('B', 0, 5, [(3.5, 2.5), (13.5, 8), (3.5, 13.5)])
    strike = ('X', 0, SLASH[2], [(2, 2), (14, 14)])
    add('play-off', 'square', tri, strike, pivots=[(8, 8)])


def laptop_and_timers(add):
    # Laptop with downward transfer arrow inside its screen, matching `hard-drive-down`.
    LAPTOP.holds(add, 'laptop-down', *arrow(8, 6.5, 90, 2, 2.25))
    # Hourglass siblings scaled slightly left to carry a corner badge cleanly.
    walls = [bend([(x, 1.75), (x, 4), (neck, 7), (x, 10), (x, 12.25)], [0, .75, 1, .75, 0]) for x, neck in ((1.75, 3.25), (6.5, 5))]
    caps = [pen((1.25, y), (7, y)) for y in (1.75, 12.25)]
    sand = poly([(1.25, 3.5), (7, 3.5), (7, 4), (5, 7), (7, 10), (7, 10.5), (1.25, 10.5), (1.25, 10), (3.25, 7), (1.25, 4)],
                [.25, .25, .5, .25, .5, .25, .25, .5, .25, .5])
    add('hourglass-plus', 'square', *walls, *caps, *plus(12.5, 11.75, 1.75), pivots=[(8, 8), (12.5, 11.75)],
        solid=(*plates(0, sand), *caps, *plus(12.5, 11.75, 1.75)))
    add('hourglass-lock', 'square', *walls, *caps, *padlock(12.25, 11), pivots=[(8, 8), (12.25, 11)], solid=(*plates(0, sand), *caps, *padlock(12.25, 11)))
    # Hourglass carrying a small eye badge in lower right (`hourglass-eye`), 6 marks total.
    eye_caps = [pen((1.25, y), (6.5, y)) for y in (1.75, 12.25)]
    eye_outline = ('V', 1, 0, eye_line(12, 11.75, 3.0))
    add('hourglass-eye', 'square', *walls, *eye_caps, eye_outline, *dot(12, 11.75, .75, 1), pivots=[(8, 8), (12, 11.75)],
        solid=(*plates(0, sand), *eye_caps, eye_outline, *dot(12, 11.75, .75, 1)))
    # Laptop beside a smaller tablet (`laptop-tablet`), mirroring `laptop-phone`.
    lap_scr = box(1, 2.25, 11.25, 10.25, 1.75)
    lap_base = pen((1, 12.25), (9.5, 12.25))
    tab = box(9.5, 6.5, 15, 14, 1.25)
    add('laptop-tablet', 'square', *rails(0, yielding(lap_scr, grow(tab, .5))), lap_base, *shell(1, tab),
        pivots=[(6, 7), (12.25, 10)],
        solid=(*plates(0, ease(cut(lap_scr, grow(tab, .75)), .5)), lap_base, *plates(1, tab)))
    # Generic tablet family completions (`tablet-check`, `tablet-alert`, `tablet-landscape`).
    t_body = box(2, 1, 14, 15, 2.5)
    t_bar = ('G', 0, 0, [(6.5, 11.75), (9.5, 11.75)])
    t_chk = carved(tick(8, 5.75, 1), whole=True)
    t_bang = carved(low_bang(8, 5.75, 2.5), whole=True)
    add('tablet-check', 'upright', *shell(0, t_body), t_bar, *t_chk, pivots=[(8, 8), (8, 5.75)],
        solid=(*plates(0, t_body), t_bar, *t_chk))
    add('tablet-alert', 'upright', *shell(0, t_body), t_bar, *t_bang, pivots=[(8, 8), (8, 5.75)],
        solid=(*plates(0, t_body), t_bar, *t_bang))
    tl_body = box(1, 2, 15, 14, 2.5)
    add('tablet-landscape', 'strip', *shell(0, tl_body), ('G', 0, 0, [(6.5, 10.5), (9.5, 10.5)]), pivots=[(8, 8)],
        solid=(*plates(0, tl_body), ('G', 0, 0, [(6.5, 10.5), (9.5, 10.5)])))
    # Disabled car battery (`car-battery-off`).
    cb_case = box(1, 4.25, 15, 14.75, 1.75)
    cb_poles = [box(x, 2.25, x+2.5, 5, [.75, .75, .25, .25]) for x in (3.25, 10.25)]
    cb_strike = ('X', 0, SLASH[2], [(2, 1.75), (14, 14.25)])
    add('car-battery-off', 'square', *shell(0, cb_case), *steady(0, *cb_poles), cb_strike, pivots=[(8, 8)],
        solid=(*plates(0, ease(join(cb_case, *cb_poles), .25)), cb_strike))
    # Stacked windows (`window-stack`).
    from icon_parts import behind, moored
    w_front = box(1, 4.75, 12.75, 14.25, 2)
    w_back = box(3.25, 1.75, 15, 11.25, 2)
    add('window-stack', 'square', *rails(1, moored(w_back, w_front)), *shell(0, w_front),
        pen((1.75, 7.75), (12, 7.75)), pivots=[(8, 8), (9, 5)],
        solid=(*plates(1, *behind(w_back, w_front)), *plates(0, ease(cut(w_front, bar((0, 7.75), (14, 7.75))), .25))))


def draw(add):
    for fn in (homes, files_and_clouds, mail_and_chat, locks, phones, media, laptop_and_timers):
        fn(add)
