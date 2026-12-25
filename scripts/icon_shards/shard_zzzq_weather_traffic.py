"""Weather, traffic, things of the home, windows and devices."""
from math import sqrt

from icon_bodies import RING
from icon_cut import apart, bar, box, cut, disc, ease, join, pen, plates, poly, round_, shell
from icon_geom import arrowhead, circle_arc, line, polar
from icon_parts import CORNER_MARKS, bead, bend, curve, ring_, wall, wave
from icon_shards.shard_c_files_ui_media_type import _speaker
from icon_shards.shard_o_dates_talk import zed


def _thermometer_glass():
    neck = 10.75 - sqrt(19)
    return round_((8, 3.25, 2.25), (11.75, neck, -1.5), (8, 10.75, 4.25), (4.25, neck, -1.5))


def weather(add):
    # Rising half-sun over two dust beads (6 marks total, crisp at 12 px).
    arc_ = curve(0, circle_arc(8, 8.75, 3.5, 180, 360))
    rays_ = [pen(polar(8, 8.75, 6.0, a), polar(8, 8.75, 7.0, a), part=0) for a in (-135, -90, -45)]
    add('sun-dust', 'square', arc_, *rays_, bead(4.5, 12.75, 1.0, 1), bead(11.5, 12.75, 1.0, 1),
        pivots=[(8, 8.75), (8, 12.75)],
        solid=(*plates(0, ease(cut(disc(8, 8.75, 4.0), box(0, 8.75, 16, 16, 0)), .5)),
               *rays_, bead(4.5, 12.75, 1.0, 1), bead(11.5, 12.75, 1.0, 1)))

    # Medium thermometer level sharing the thermometer-high glass silhouette.
    glass = _thermometer_glass()
    bulb = disc(8, 10.75, 1.75)
    add('thermometer-medium', 'square', wall(0, glass), pen((8, 6.5), (8, 10.5), part=1), *plates(1, disc(8, 10.75, 1.25)),
        pivots=[(8, 8), (8, 10.75)],
        solid=(*plates(0, cut(glass, ease(join(bulb, bar((8, 7.0), (8, 10.75)))))), *plates(1)))

    # Upright thermometer above a single water wave.
    t_neck = 8.25 - sqrt(max(0.1, (3.75 + 1.25) ** 2 - (2.25 + 1.25) ** 2))
    t_top = round_((8, 3.0, 2.25), (11.5, t_neck, -1.25), (8, 8.25, 3.75), (4.5, t_neck, -1.25))
    w1 = ('U', 1, 0, wave(14.0, 3.125, 0.75))
    add('thermometer-water', 'square', wall(0, t_top), *plates(1, disc(8, 8.25, 1.0)), w1,
        pivots=[(8, 5.75), (8, 14.0)],
        solid=(*plates(0, cut(t_top, ease(join(disc(8, 8.25, 1.25), bar((8, 4.0), (8, 8.25)))))), *plates(1), w1))


def traffic(add):
    # Wheel ring with white-haloed snowflake badge in upper right.
    sf_c = (12.0, 4.0)
    wheel = disc(6.5, 9.25, 5.25)
    wheel_cut = ease(cut(wheel, disc(*sf_c, 4.5)), .5)
    hole = disc(6.5, 9.25, 2.25)
    flakes = [pen(polar(*sf_c, 2.25, a), polar(*sf_c, 2.25, a + 180), part=1) for a in (0, 60, 120)]
    add('tire-snow', 'square', *shell(0, wheel_cut), *shell(0, hole), *flakes,
        pivots=[(6.5, 9.25), sf_c],
        solid=(*plates(0, cut(wheel_cut, hole)), *flakes))

    # Do Not Enter ring framing solid horizontal bar in outline (wider than minus-circle).
    bar_o = box(3.5, 6.25, 12.5, 9.75, .75)
    add('no-entry', 'disc', RING, *plates(0, bar_o),
        pivots=[(8, 8)],
        solid=plates(0, cut(disc(8, 8, 7.0), box(3.25, 6.25, 12.75, 9.75, .75))))


def home(add):
    # Upright double-hung window with upper and lower sash.
    frame = box(2.5, 1.25, 13.5, 14.75, 1.75)
    bar_m = ('G', 0, 0, [(2.75, 8.0), (13.25, 8.0)])
    bar_t = ('G', 0, 0, [(2.75, 4.75), (13.25, 4.75)])
    pane_l = box(4.25, 8.75, 11.75, 13.0, .5)
    add('window-sash', 'upright', *shell(0, frame), bar_t, bar_m,
        pivots=[(8, 8)],
        solid=plates(0, cut(frame, box(4.25, 3.0, 11.75, 4.25, .25), box(4.25, 5.5, 11.75, 7.25, .25), pane_l)))


def ui_devices(add):
    # Two rounded rectangles with clean horizontal swap arrows matching coins-swap.
    r1 = box(1.25, 1.75, 6.5, 6.75, 1.25)
    r2 = box(9.5, 9.25, 14.75, 14.25, 1.25)
    a1 = ('L', 1, 0, [(8.75, 4.25), (13.75, 4.25)])
    h1 = ('L', 1, 0, arrowhead((14.5, 4.25), 0, 2.5))
    a2 = ('L', 2, 0, [(7.25, 11.75), (2.25, 11.75)])
    h2 = ('L', 2, 0, arrowhead((1.5, 11.75), 180, 2.5))
    add('rectangle-swap', 'square', *shell(0, r1), *shell(0, r2), a1, h1, a2, h2,
        pivots=[(8, 8), (11.5, 4.25), (4.5, 11.75)],
        solid=(*plates(0, r1, r2), a1, h1, a2, h2))

    # Monitor connected vertically to a horizontal base line below.
    mon = box(2.0, 1.5, 14.0, 9.75, 1.75)
    stem = pen((8.0, 9.75), (8.0, 14.0))
    base = pen((1.75, 14.0), (14.25, 14.0))
    add('screen-connected', 'square', *shell(0, mon), stem, base,
        pivots=[(8, 5.5)],
        solid=(*plates(0, mon), stem, base))

    # Stacked dual toggle pills with opposing knobs proportional to toggle (pure white circles in solid).
    t_top = box(1.0, 0.75, 15.0, 7.25, 3.25)
    t_bot = box(1.0, 8.75, 15.0, 15.25, 3.25)
    k_top = bead(11.5, 4.0, 1.0, 1)
    k_bot = bead(4.5, 12.0, 1.0, 2)
    add('toggle-switches', 'square', *shell(0, t_top), *shell(0, t_bot), k_top, k_bot,
        pivots=[(8, 8), (11.5, 4.0), (4.5, 12.0)],
        solid=(*plates(0, t_top, t_bot), *plates(1, disc(11.5, 4.0, 1.75)), *plates(2, disc(4.5, 12.0, 1.75))))

    # Upright pass/ticket card with header band and stripe.
    card = box(2.5, 1.0, 13.5, 15.0, 2.0)
    band = ('G', 0, 0, [(3.0, 5.0), (13.0, 5.0)])
    code = ('G', 0, 0, [(5.75, 10.5), (10.25, 10.5)])
    add('wallet-pass', 'upright', *shell(0, card), band, code,
        pivots=[(8, 8)],
        solid=plates(0, *apart(ease(cut(card, bar((2.0, 5.0), (14.0, 5.0)), bar((5.75, 10.5), (10.25, 10.5))), .25))))

    # Speaker from `volume` paired with the `z` from `sleep`.
    sp = _speaker()
    z = zed('U', 1, 12.25, 4.25, 1.75, 2)
    add('speaker-sleep', 'square', sp, z,
        pivots=[(5, 8), (12.25, 4.25)], solid=(sp, z))

    # Large preview rectangle above three small thumbnail tiles.
    top = box(1.0, 1.5, 15.0, 9.5, 1.75)
    t = [box(x, 11.75, x + 3.5, 14.5, .5) for x in (1.0, 6.25, 11.5)]
    add('squares-gallery', 'square', *shell(0, top), *plates(1, *t),
        pivots=[(8, 5.5), (8, 13.125)],
        solid=plates(0, top) + plates(1, *t))

    # IEC power-on circle with vertical bar inside.
    add('toggle-power', 'disc', RING, pen((8, 4.5), (8, 11.5), part=1),
        pivots=[(8, 8), (8, 8)],
        solid=(*plates(0, cut(disc(8, 8, 7.0), box(7.125, 4.25, 8.875, 11.75, .75))),))

    # Square divided diagonally inside its rounded frame walls.
    sq = box(1.5, 1.5, 14.5, 14.5, 2.0)
    diag = ('G', 0, 0, [(2.65, 13.35), (13.35, 2.65)])
    add('square-split-diagonal', 'square', *shell(0, sq), diag,
        pivots=[(8, 8)],
        solid=plates(0, *apart(ease(cut(sq, bar((1.0, 15.0), (15.0, 1.0))), .25))))

    # Hexagon frame with mountain peaks inside.
    hex_ = poly([polar(8, 8, 7.0, 60 * i - 90) for i in range(6)], 1.25)
    mtn = bend([(4.0, 10.5), (6.75, 6.5), (8.75, 9.25), (10.5, 7.25), (12.0, 10.5)], [0, .5, .5, .5, 0], 1)
    add('spatial-capture', 'disc', *shell(0, hex_), mtn,
        pivots=[(8, 8), (8, 8.5)],
        solid=(*plates(0, cut(hex_, poly([(3.5, 11.25), (6.75, 6.0), (8.75, 8.75), (10.5, 6.75), (12.5, 11.25)], .5))),))


def draw(add):
    for part in (weather, traffic, home, ui_devices):
        part(add)
