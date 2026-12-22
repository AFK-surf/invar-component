"""Agent, State, Communication drawings on the 16-unit grid.

Each rail is (kind, part, side or clearance, points). See KINDS in the compiler.
Arc angles are radians. Filled names reuse their base outline.

Shared skeletons are built once below and reused, so every bubble, ring,
slash and badge in this shard has the same bones.
"""
from math import atan2, cos, degrees, dist, sin, sqrt, pi, radians, tan

import icon_geom as geo

# The ring every status sits in. Its outside is the 14-unit keyline.
RING = ('C', 0, 0, [(8, 8), (7, 0)])
# The one slash every "-off" shares, with its clearance.
SLASH = ('X', 0, 1.25, [(2.375, 2.375), (13.625, 13.625)])
# The speech bubble: a 14 x 11.5 body with 3.25-unit corners; its lower left
# corner is drawn out into a tail by two straight sides meeting at a small
# round tip, the foot entering the tail through a concave fillet.
BUBBLE_OUTLINE = geo.fillet_chain([(1, 1), (15, 1), (15, 12.5), (5, 12.5), (1, 15)],
                                  [3.25, 3.25, 3.25, 1, 0.75], closed=True)
BUBBLE_SHELL = ('V', 0, 0, BUBBLE_OUTLINE)
# Interior symbols share one tick, one cross and one mark.
TICK = [(5.375, 8.125), (7.25, 9.875), (10.375, 6.375)]


def _seg(a, b):
    """A straight cubic segment, for outlines that mix lines and curves."""
    return [(a[0] + (b[0] - a[0]) / 3, a[1] + (b[1] - a[1]) / 3),
            (a[0] + 2 * (b[0] - a[0]) / 3, a[1] + 2 * (b[1] - a[1]) / 3), b]


def _arc(cx, cy, r, a0, a1, parts=1):
    """Cubic segments of a circular arc from a0 to a1 degrees (y points down)."""
    out = []
    step = (a1 - a0) / parts
    k = 4 / 3 * tan(radians(step) / 4)
    for i in range(parts):
        u, v = radians(a0 + i * step), radians(a0 + (i + 1) * step)
        p, q = (cx + r * cos(u), cy + r * sin(u)), (cx + r * cos(v), cy + r * sin(v))
        out += [(p[0] - k * r * sin(u), p[1] + k * r * cos(u)),
                (q[0] + k * r * sin(v), q[1] - k * r * cos(v)), q]
    return out


def _cross(c=8, h=2.0):
    return (('G', 1, 0, [(c - h, c - h), (c + h, c + h)]),
            ('G', 1, 0, [(c - h, c + h), (c + h, c - h)]))


def _spin(start, end, reach=2.875, spread=46, lead=0.25):
    """An open ring travelling clockwise from start to end degrees, finished
    by a chevron whose point runs a little past the end along the tangent."""
    rc = 6.25
    a = radians(end)
    ex, ey = 8 + rc * cos(a), 8 + rc * sin(a)
    tx, ty = -sin(a), cos(a)
    nx, ny = cos(a), sin(a)
    px, py = ex + tx * lead, ey + ty * lead
    s = radians(spread)
    arms = [(px - reach * (tx * cos(s) + nx * sin(s) * k), py - reach * (ty * cos(s) + ny * sin(s) * k))
            for k in (1, -1)]
    return (('E', 0, 0, [(8, 8), (7, 7), (radians(start), radians(end - start))]),
            ('L', 0, 0, [arms[0], (px, py), arms[1]]))


def _person(cx, head, left, right, base=14.25, hy=None):
    """A ring for the head over shoulders that are one exact half circle, open below.
    A filled drawing closes the half circle into a solid bust."""
    r = (right - left) / 2
    return (('C', 0, 0, [(cx, hy if hy else 1 + head), (head, 0)]),
            ('F', 0, 0, geo.circle_arc((left + right) / 2, base, r, 180, 360)))


def _bell():
    """A dome concentric with its sound arcs, vertical tangent sides, a
    45-degree concave flare and a rolled lip, mirrored about the centre."""
    dome = geo.circle_arc(8, 5.65, 4.65, -90, 0)
    flare = geo.circle_arc(15.15, 7.55, 2.5, 180, 135)
    lip = geo.circle_arc(12.85, 7.55 + 3.8 * sqrt(2) - 2.3, 1.3, -45, 90)
    right = geo.chain(dome, geo.line(dome[-1], flare[0]), flare, geo.line(flare[-1], lip[0]), lip)
    left = [(16 - x, y) for x, y in reversed(right)]
    return ('V', 0, 0, geo.chain(right, geo.line(right[-1], left[0]), left, closed=True))


BELL = _bell()
CLAPPER = ('E', 1, 0, [(8, 12.25), (2.75, 2.75), (radians(40), radians(100))])


def _bang(top, bottom, dot, part=0):
    """An exclamation mark: one tall stroke and a dot, with air between them.
    At the heaviest weight the stroke keeps its own, shorter, slimmer form."""
    tight = [(8, top + 0.5), (8, bottom - 0.375)]
    return (('I', part, 1.5, [(8, top), (8, bottom), (8, top), (8, bottom)] + tight),
            ('K', part, 0, [(8, dot), (0.9, 0)]))


def _rounded(x0, y0, x1, y1, r):
    """A rounded rectangle traced as one closed curve."""
    k = r * 0.5523
    return [(x0 + r, y0)] + _seg((x0 + r, y0), (x1 - r, y0)) + \
        [(x1 - r + k, y0), (x1, y0 + r - k), (x1, y0 + r)] + _seg((x1, y0 + r), (x1, y1 - r)) + \
        [(x1, y1 - r + k), (x1 - r + k, y1), (x1 - r, y1)] + _seg((x1 - r, y1), (x0 + r, y1)) + \
        [(x0 + r - k, y1), (x0, y1 - r + k), (x0, y1 - r)] + _seg((x0, y1 - r), (x0, y0 + r)) + \
        [(x0, y0 + r - k), (x0 + r - k, y0), (x0 + r, y0)]


def _envelope(top=2.5, bottom=13.5):
    return ('B', 0, 12, [(1, top), (15, top), (15, bottom), (1, bottom)])


def _chat_round():
    """A round bowl and a small circular tip, joined by the two straight
    tangent runs of the tail."""
    bowl = geo.circle_arc(8.25, 7.75, 6.95, 154, 476)
    tip = geo.circle_arc(2.05, 14.0, 0.875, 65, 205)
    return geo.chain(bowl, geo.line(bowl[-1], tip[0]), tip, geo.line(tip[-1], bowl[0]), closed=True)


def _archive():
    """A lid that sits on the box: its lower edge is the box's upper edge,
    a little wider at both ends. One handle slot in the box."""
    return (('B', 1, 6, [(1, 1.25), (15, 1.25), (15, 6), (1, 6)]),
            ('B', 0, (13, 0), [(2, 4.5), (14, 4.5), (14, 14.75), (2, 14.75)]),
            ('G', 0, 0, [(6.75, 9.25), (9.25, 9.25)]))


def _archive_solid():
    """Solid, the lid is a slab of its own and the box hangs under it with air between."""
    return (('B', 1, 6, [(1, 1.25), (15, 1.25), (15, 5.25), (1, 5.25)]),
            ('B', 0, (13, 0), [(2, 6.25), (14, 6.25), (14, 14.75), (2, 14.75)]))


def _bust_hole(r=4.25, y=14.25, rim=5.625):
    """Shoulders cut from a disc: a circle, closed below by an arc that keeps
    the disc's edge."""
    d = y - 8
    drop = (rim * rim - r * r + d * d) / (2 * d)
    half = sqrt(rim * rim - drop * drop)
    a = degrees(atan2(8 + drop - y, half))
    b = degrees(atan2(drop, half))
    return geo.chain(geo.circle_arc(8, y, r, 180 - a, 360 + a), geo.circle_arc(8, 8, rim, b, 180 - b), closed=True)


def _chevron_at(a, rc, sign, reach=2.375, spread=45, lead=0.25):
    """A chevron at angle a on a ring of centreline radius rc, pointing along
    the tangent (sign 1 clockwise, -1 counter-clockwise)."""
    t = radians(a)
    ex, ey = 8 + rc * cos(t), 8 + rc * sin(t)
    tx, ty = -sin(t) * sign, cos(t) * sign
    nx, ny = cos(t), sin(t)
    px, py = ex + tx * lead, ey + ty * lead
    s_ = radians(spread)
    return [(px - reach * (tx * cos(s_) + nx * sin(s_) * k), py - reach * (ty * cos(s_) + ny * sin(s_) * k))
            for k in (1,)] + [(px, py)] + [(px - reach * (tx * cos(s_) - nx * sin(s_)), py - reach * (ty * cos(s_) - ny * sin(s_)))]


def _pie(part, r=3.75):
    """The right half of a disc: work under way."""
    return ('P', part, 0, [(8, 8 - r)] + _arc(8, 8, r, -90, 90, 2) + _seg((8, 8 + r), (8, 8 - r)))


def _waiting(count=8, gap=32, phase=0):
    """Long dashes, generous air: a ring that has not closed yet. Dashes sit
    on the four extremes so the ring keeps its full keyline."""
    pitch = 360 / count
    dash = pitch - gap
    return tuple(('E', 0, 0, [(8, 8), (7, 7), (radians(-90 - dash / 2 + phase + i * pitch), radians(dash))])
                 for i in range(count))


def _hook(cx, cy, r, r2):
    """Question hook: a circular arc from 205 to 45 degrees, a 45-degree
    tangent run, and a small arc that turns it into a vertical stem at cx."""
    hook = geo.circle_arc(cx, cy, r, -155, 45)
    end = hook[-1]
    c2 = (cx + r2, end[1] + end[0] - (cx + r2) + r2 * sqrt(2))
    tail = geo.circle_arc(*c2, r2, -135, -180)
    return geo.chain(hook, geo.line(end, tail[0]), tail)


def _cross_cut(h=2.75, w=0.75):
    """A cross one stroke wide with round ends, traced as a single outline:
    straight sides, semicircular caps, sharp inner corners."""
    parts = []
    for i in range(4):
        f = 45 + 90 * i
        ax, ay = cos(radians(f)), sin(radians(f))
        px, py = -ay, ax
        e = (8 + h * sqrt(2) * ax, 8 + h * sqrt(2) * ay)
        start = geo.polar(8, 8, w * sqrt(2), f - 45)
        end = geo.polar(8, 8, w * sqrt(2), f + 45)
        a = (e[0] - w * px, e[1] - w * py)
        cap = geo.circle_arc(*e, w, f - 90, f + 90)
        parts += [geo.line(parts[-1][-1] if parts else start, a), cap, geo.line(cap[-1], end)]
    return geo.chain(*parts, closed=True)


def _lens(h=4.25, f=0.75, half=7):
    """Two equal circles meeting in a lens, its corners eased by one fillet."""
    d = ((half - f) ** 2 - (h - f) ** 2) / (2 * (h - f))
    r = d + h
    up, down = (8, 8 + d), (8, 8 - d)
    fr, fl = (8 + half - f, 8), (8 - half + f, 8)
    a = geo.bearing(up, fr)
    b = geo.bearing(down, fr)
    return geo.chain(geo.circle_arc(*up, r, -180 - a, a), geo.circle_arc(*fr, f, a, b),
                     geo.circle_arc(*down, r, b, 180 - b), geo.circle_arc(*fl, f, 180 - b, 180 - a),
                     closed=True)


def _shield_outline(top=1, side=7, f_shoulder=2.5, f_tip=0.75):
    """Flat top, round shoulders, vertical sides, then two equal arcs tangent
    to the sides meeting in a round point on the bottom keyline."""
    k = 15 - side - f_tip
    # The tip fillet sits on the axis: (R - f)^2 = (R - 6)^2 + k^2.
    R = (k * k + 36 - f_tip * f_tip) / (2 * (6 - f_tip))
    cr, cl = (14 - R, side), (2 + R, side)
    tip = (8, 15 - f_tip)
    a = geo.bearing(cr, tip)
    return geo.chain(
        geo.circle_arc(2 + f_shoulder, top + f_shoulder, f_shoulder, 180, 270),
        geo.line((2 + f_shoulder, top), (14 - f_shoulder, top)),
        geo.circle_arc(14 - f_shoulder, top + f_shoulder, f_shoulder, -90, 0),
        geo.line((14, top + f_shoulder), (14, side)),
        geo.circle_arc(*cr, R, 0, a),
        geo.circle_arc(*tip, f_tip, a, 180 - a),
        geo.circle_arc(*cl, R, 180 - a, 180),
        geo.line((2, side), (2, top + f_shoulder)),
        closed=True)


def _phone_outline():
    """Ear and mouth pieces joined by one back arc and one face arc, both
    centred on the far corner of the grid."""
    c = (13, 3)
    a, b = (5.5, 6.25), (9.75, 10.5)
    face = geo.circle_arc(*c, dist(c, a), geo.bearing(c, a), geo.bearing(c, b))
    ear = geo.fillet_chain([(1, 3), (1, 1), (6, 1), (7, 4.5), face[0]], [1, 1, 0.75])
    mouth = geo.fillet_chain([face[-1], (11.5, 9), (15, 10), (15, 15), (13, 15)], [0.75, 1, 1.25])
    back = geo.circle_arc(*c, 12, 90, 180)
    return geo.chain(ear, face, mouth, back, closed=True)


def _keyhole():
    """A round keyhole whose slot leaves the circle on its own chord."""
    c, r, bottom = (8, 9.75), 1, 12
    a = 60  # the slot is one radius wide, so it leaves the circle at 60 degrees
    head = geo.circle_arc(*c, r, 180 - a, 360 + a)
    p, q = head[-1], head[0]
    return geo.chain(head, geo.line(p, (p[0], bottom)), geo.line((p[0], bottom), (q[0], bottom)),
                     geo.line((q[0], bottom), q), closed=True)


def _at_turn():
    """The inner letter's stem falls along the inner ring's tangent and turns
    in a half circle that rises into the start of the outer arc."""
    return geo.chain(geo.line((10.5, 6), (10.5, 8)), geo.circle_arc(12.375, 8, 1.875, 180, 0))


def draw(add):
    # Agent
    add('status-wait', 'tray',
        BUBBLE_SHELL,
        ('I', 1, 1.5, [(8, 4.25), (8, 6.5), (8, 4.25), (8, 6.5), (8, 4.75), (8, 6.375)]),
        ('K', 1, 0, [(8, 9.25), (0.875, 0)]),
    )
    add('status-alert', 'disc',
        ('K', 0, 0, [(8, 8), (7, 0)]),
        ('P', 0, 0, _cross_cut()),
    )
    add('status-busy', 'disc',
        RING,
        _pie(1),
    )
    add('status-waiting', 'disc', *_waiting(), ('K', 1, 0, [(8, 8), (1, 0)]))
    add('status-stalled', 'disc',
        *_waiting(8, 30),
        _pie(0),
    )
    add('status-done', 'disc', RING, ('G', 1, 0, TICK))
    add('status-updating', 'disc', *_spin(10, 330, reach=2.75))
    add('status-watch', 'disc',
        ('E', 0, 0, [(8, 8), (7, 7), (radians(-38), radians(76))]),
        ('E', 0, 0, [(8, 8), (7, 7), (radians(142), radians(76))]),
        ('K', 1, 0, [(8, 8), (2.75, 0)]),
    )
    add('status-need', 'tray',
        BUBBLE_SHELL,
        ('Q', 1, 0, _hook(8, 5.5, 1.5, 0.9)),
        ('K', 1, 0, [(8, 10.375), (0.75, 0)]),
    )
    add('status-archive', 'tray',
        *_archive()[:2],
        ('G', 2, 0, [(5.5, 8.5), (8, 11), (10.5, 8.5)]),
        solid=(*_archive_solid(), ('G', 2, 0, [(5.75, 9.25), (8, 11.5), (10.25, 9.25)])),
    )
    # State
    add('ban', 'disc', RING, ('G', 0, 0, [(3.6, 3.6), (12.4, 12.4)]))
    add('loader', 'disc',
        *(('L', 0, 0, [geo.polar(8, 8, 3.5, a), geo.polar(8, 8, 6.25, a)]) for a in range(0, 360, 60)),
    )
    add('info', 'disc', RING,
        ('K', 1, 0, [(8, 4.875), (1, 0)]),
        ('I', 1, 1.5, [(8, 7.75), (8, 10.75), (8, 7.75), (8, 10.75), (8, 8.125), (8, 10.5)]),
    )
    add('alert-circle', 'disc', RING,
        ('I', 1, 1.5, [(8, 4.5), (8, 8.75), (8, 4.5), (8, 8.75), (8, 5), (8, 8.5)]),
        ('K', 1, 0, [(8, 11.25), (0.9, 0)]),
    )
    add('alert-triangle', 'triangle',
        ('B', 0, 6.5, [(8, 1), (15, 15), (1, 15)]),
        ('I', 1, 1.25, [(8, 7.25), (8, 9.5), (8, 7.75), (8, 9.5), (8, 8), (8, 9.25)]),
        ('O', 1, 0, [(8, 11.875), (0.8, 0), (8, 11.625), (0.65, 0)]),
        pivots=[(8, 9), (8, 9.5)],
    )
    add('help-circle', 'disc', RING,
        ('Q', 1, 0, _hook(8, 6.25, 1.75, 1.1)),
        ('K', 1, 0, [(8, 11.75), (0.9, 0)]),
    )
    add('check-circle', 'disc', RING, ('G', 1, 0, TICK))
    add('x-circle', 'disc', RING, *_cross())
    add('plus-circle', 'disc', RING,
        ('G', 1, 0, [(5.25, 8), (10.75, 8)]),
        ('G', 1, 0, [(8, 5.25), (8, 10.75)]),
    )
    add('minus-circle', 'disc', RING, ('G', 1, 0, [(5.25, 8), (10.75, 8)]))
    add('check-square', 'square',
        ('B', 0, 13, [(1.5, 1.5), (14.5, 1.5), (14.5, 14.5), (1.5, 14.5)]),
        ('G', 1, 0, TICK),
    )
    add('circle', 'disc', RING)
    add('circle-dot', 'disc', RING, ('K', 1, 0, [(8, 8), (2, 0)]))
    # A square reads larger than a circle of the same width: it stands half a
    # unit in on every side, which also keeps its edges on whole pixels at 2x.
    add('square', 'square', ('B', 0, 13, [(1.5, 1.5), (14.5, 1.5), (14.5, 14.5), (1.5, 14.5)]))
    add('stop', 'square', ('P', 0, 0, _rounded(1.5, 1.5, 14.5, 14.5, 3.125)))
    add('shield', 'upright', ('V', 0, 0, _shield_outline()))
    add('shield-check', 'upright', ('V', 0, 0, _shield_outline()),
        ('G', 1, 0, [(5.75, 7.75), (7.375, 9.375), (10.375, 6.375)]))
    # A bolt in the body: a slot reads at 16 pt where a keyhole fills in.
    add('lock', 'upright',
        ('B', 0, 10.5, [(2, 6), (14, 6), (14, 15), (2, 15)]),
        ('G', 0, 0, [(8, 9.5), (8, 11.5)]),
        ('Y', 1, 1, [(5.25, 6), (8, 4.5), (2.75, 2.75), (pi, pi), (10.75, 6)]),
        pivots=[(8, 10.5), (6.75, 8.5)],
    )
    add('unlock', 'upright',
        ('B', 0, 10.5, [(2, 6), (14, 6), (14, 15), (2, 15)]),
        ('G', 0, 0, [(8, 9.5), (8, 11.5)]),
        ('Y', 1, 1, [(5.25, 6), (8, 4.5), (2.75, 2.75), (pi, pi), (10.75, 6)]),
        pivots=[(8, 10.5), (6.75, 8.5)],
        rotation=(0, -0.52),
    )
    # Ring, shaft and one tooth. Two short teeth close up into a comb at 16 pt.
    add('key', 'square',
        ('C', 0, 0, [(11, 5), (4, 0)]),
        ('L', 0, 0, [(8.7, 7.3), (1.75, 14.25)]),
        ('L', 0, 0, [(4, 12), (6.25, 14.25)]),
        pivots=[(11, 5)],
    )
    add('eye', 'strip', ('V', 0, 0, _lens()), ('K', 0, 0, [(8, 8), (1.875, 0)]))
    add('eye-off', 'strip', ('V', 0, 0, _lens()), ('K', 0, 0, [(8, 8), (1.875, 0)]),
        ('X', 2, 1.5, [(2.375, 2.375), (13.625, 13.625)]))
    add('zap', 'upright',
        ('B', 0, 3, [(10, 1), (2.75, 9), (6.94, 9), (6, 15), (13.25, 7), (9.06, 7)]),
    )
    add('gauge', 'tray',
        ('E', 0, 0, [(8, 9), (7, 7), (radians(135), radians(270))]),
        ('L', 1, 0, [(8, 9), (10.75, 6.25)]),
        ('K', 1, 0, [(8, 9), (1.5, 0)]),
        pivots=[(8, 9), (8, 9)],
    )
    add('activity', 'tray',
        ('L', 0, 0, [(1.75, 8.25), (4.25, 8.25), (6.25, 3.25), (9.75, 12.75), (11.75, 7.75), (14.25, 7.75)]),
    )
    # The day grid hangs from one solid band; two rings never fit above a rule
    # at 16 pt. Three rails lap at the thinnest stroke. Filled, only the lowest cuts.
    add('calendar', 'square',
        ('B', 0, 13, [(1.5, 2.25), (14.5, 2.25), (14.5, 15), (1.5, 15)]),
        ('L', 0, 0, [(5.25, 1.75), (5.25, 3.5)]),
        ('L', 0, 0, [(10.75, 1.75), (10.75, 3.5)]),
        ('G', 0, 0, [(2.5, 6.75), (13.5, 6.75)]),
        ('K', 1, 0, [(10.75, 10.875), (1.125, 0)]),
        pivots=[(8, 8), (10.75, 10.875)],
    )
    add('clock', 'disc', RING,
        ('G', 1, 0, [(8, 4.5), (8, 8), (9.95, 9.125)]),
    )
    add('timer', 'upright',
        ('C', 0, 0, [(8, 9.5), (5.5, 0)]),
        ('L', 0, 0, [(6.5, 1.75), (9.5, 1.75)]),
        ('L', 0, 0, [(8, 1.75), (8, 4.75)]),
        ('G', 1, 0, [(8, 9.5), (9.25, 8.25)]),
        pivots=[(8, 9.5), (8, 9.5)],
    )
    add('history', 'disc',
        ('E', 0, 0, [(8, 8), (7, 7), (radians(150), radians(-300))]),
        ('L', 0, 0, _chevron_at(210, 6.25, -1)),
        ('L', 1, 0, [(8, 4.5), (8, 8), (9.95, 9.125)]),
    )
    add('alert-octagon', 'disc',
        ('B', 0, 6, [(15, 10.899494936611665), (10.899494936611665, 15), (5.100505063388335, 15), (1, 10.899494936611667), (1, 5.1005050633883355), (5.100505063388331, 1), (10.899494936611667, 1), (15, 5.10050506338833)]),
        *_bang(4.75, 8.5, 11.25, 1),
    )
    add('shield-alert', 'upright', ('V', 0, 0, _shield_outline()), *_bang(4.5, 7.5, 10.25, 1))
    add('status-online', 'disc',
        ('E', 0, 0, [(8, 8), (7, 7), (-pi / 2, 2 * pi)]),
        ('K', 1, 0, [(8, 8), (3.5, 0)]),
    )
    add('status-offline', 'disc', RING, ('X', 0, 2, [(2.375, 2.375), (13.625, 13.625)]))
    # Communication
    # People: a solid head over open shoulders. A ring for a head is a second
    # circle at the size of the stroke.
    add('user', 'upright', *_person(8, 2.875, 2.25, 13.75))
    add('user-plus', 'upright',
        *_person(6, 2.625, 1.75, 10.25, hy=4.75),
        ('L', 1, 0, [(10.75, 4.25), (14.25, 4.25)]),
        ('L', 1, 0, [(12.5, 2.5), (12.5, 6)]),
        pivots=[(8, 8), (12.5, 4.25)],
    )
    add('users', 'upright',
        *_person(5.75, 2.75, 1.75, 9.75, hy=4.75),
        ('E', 1, 0, [(10.25, 4.75), (2.25, 2.25), (radians(-90), radians(180))]),
        ('E', 1, 0, [(9.75, 14.25), (4.5, 4.5), (radians(-56), radians(56))]),
    )
    add('at-sign', 'disc',
        ('E', 0, 0, [(8, 8), (7, 7), (0, radians(-310))]),
        ('C', 0, 0, [(8, 8), (3.25, 0)]),
        ('U', 0, 0, _at_turn()),
    )
    add('chat', 'tray', BUBBLE_SHELL)
    add('message-square', 'tray',
        ('B', 0, 12, [(1, 1), (15, 1), (15, 12.25), (8, 12.25), (4.75, 15), (4.75, 12.25), (1, 12.25)]))
    # The flap runs from wall to wall. Solid, it is a plate of its own.
    add('mail', 'tray',
        _envelope(),
        ('Q', 1, 0, geo.fillet_chain([(2, 5.25), (8, 8.75), (14, 5.25)], [0, 1.5, 0])),
        ('S', 2, 0, [(5, 8), (11, 8)]),
        pivots=[(8, 8), (8, 6), (8, 8)],
        hidden=(2,),
    )
    # A letter tray seen from the front: it leans in towards the top, its base is
    # full, and the lip runs into both walls as one soft wave.
    # The tray of the reference: tight shoulders, walls that open downwards into
    # a full base, and a lip that crosses from wall to wall in one soft wave.
    add('inbox', 'square',
        ('B', 0, (14, .5), [(3.25, 1.5), (12.75, 1.5), (15, 14.5), (1, 14.5)]),
        ('Q', 0, 0, geo.fillet_chain([(2.75, 9), (5, 9), (6.375, 11), (9.625, 11), (11, 9), (13.25, 9)],
                                     [0, 1.75, 1.5, 1.5, 1.75, 0])),
        ('S', 1, 0, [(5.75, 5.25), (10.25, 5.25)]),
        hidden=(1,),
    )
    add('archive', 'tray', *_archive(), solid=(*_archive_solid(), ('G', 0, 0, [(6.75, 9.75), (9.25, 9.75)])))
    add('bell', 'upright', BELL, CLAPPER, pivots=[(8, 1.75), (8, 12.5)])
    add('bell-off', 'upright', BELL, CLAPPER, ('X', 2, 1.25, [(2.625, 2.375), (13.875, 13.625)]),
        pivots=[(8, 1.75), (8, 12.5), (8, 8)])
    add('phone', 'square', ('V', 0, 0, _phone_outline()))
    add('video', 'strip',
        ('B', 0, 8, [(1, 3), (9, 3), (9, 13), (1, 13)]),
        ('U', 1, 0, geo.fillet_chain([(8.5, 7), (14.25, 4), (14.25, 12), (8.5, 9)], [0, 0.75, 0.75, 0])),
        ('K', 2, 0, [(6.25, 6), (0.875, 0)]),
        pivots=[(5, 8), (8.5, 8), (6.25, 6)],
        hidden=(2,),
        solid=(('B', 0, 10, [(1, 3), (9.25, 3), (9.25, 13), (1, 13)]),
               ('P', 1, 0, geo.clockwise_shell(geo.fillet_chain([(10.25, 6.25), (15, 3.25), (15, 12.75), (10.25, 9.75)], [0.5, 1, 1, 0.5], True))),
               ('K', 2, 0, [(6.25, 6), (0.875, 0)])),
    )
    add('bell-ring', 'upright', BELL, CLAPPER,
        ('E', 2, 0, [(8, 5.65), (7.25, 7.25), (radians(194), radians(20))]),
        ('E', 2, 0, [(8, 5.65), (7.25, 7.25), (radians(-34), radians(20))]),
        pivots=[(8, 1.75), (8, 12.5), (8, 6.5)],
    )
    add('mail-open', 'tray',
        ('B', 0, 8, [(1, 6.25), (8, 1.25), (15, 6.25), (15, 14.75), (1, 14.75)]),
        ('G', 1, 0, [(2.3, 7.75), (8, 10.5), (13.7, 7.75)]),
        ('S', 2, 0, [(5, 7.75), (11, 7.75)]),
        pivots=[(8, 8), (8, 6), (8, 8)],
        hidden=(2,),
    )
    add('chat-plus', 'tray',
        BUBBLE_SHELL,
        ('G', 1, 0, [(6, 7.125), (10, 7.125)]),
        ('G', 1, 0, [(8, 5.125), (8, 9.125)]),
    )
    add('chat-off', 'tray', BUBBLE_SHELL, SLASH)
    add('message-circle', 'disc', ('V', 0, 0, _chat_round()))
    add('message-dots', 'tray',
        BUBBLE_SHELL,
        *[('K', i, 0, [(x, 7.125), (1, 0)]) for i, x in ((1, 4.75), (2, 8), (3, 11.25))],
    )
    add('mail-check', 'tray',
        ('A', 0, 11, [(1, 1.75), (14.5, 1.75), (14.5, 12.25), (1, 12.25)]),
        ('Q', 0, 0, geo.fillet_chain([(2, 4.5), (7.75, 7.75), (13.5, 4.5)], [0, 1.5, 0])),
        ('J', 0, 2.5, [(7.25, 15.75), (15.75, 7.25)]),
        ('L', 1, 0, [(9.25, 12), (11.25, 14), (14.25, 10.25)]),
        pivots=[(8, 8), (11.75, 12.25)],
        solid=(('B', 0, 11, [(1, 1.75), (14.5, 1.75), (14.5, 12.25), (1, 12.25)]),
               ('Q', 0, 0, geo.fillet_chain([(2, 4.5), (7.75, 7.75), (13.5, 4.5)], [0, 1.5, 0])),
               ('J', 0, 2.5, [(7.25, 15.75), (15.75, 7.25)]),
               ('L', 1, 0, [(9.25, 12), (11.25, 14), (14.25, 10.25)])),
    )
    add('user-unassigned', 'upright',
        *_person(6, 2.625, 1.75, 10.25, hy=4.75),
        ('L', 1, 0, [(10.75, 4.25), (14.25, 4.25)]),
        pivots=[(8, 8), (12.5, 4.25)],
    )
    # A portrait: the same bust held inside a frame, its shoulders ending in the wall.
    add('circle-user', 'disc', RING,
        ('H', 1, 0, [(8, 6.5), (2.5, 0)]),
        ('Q', 0, 0, geo.circle_arc(8, 15.25, 4.5, 215, 325)),
        pivots=[(8, 8), (8, 6.5)],
        solid=(RING, ('K', 1, 0, [(8, 5.875), (2.25, 0)]), ('Q', 0, 0, _bust_hole())),
    )
    add('square-user', 'square',
        ('B', 0, 13, [(1.5, 1.5), (14.5, 1.5), (14.5, 14.5), (1.5, 14.5)]),
        ('H', 1, 0, [(8, 6.5), (2.5, 0)]),
        ('Q', 0, 0, geo.circle_arc(8, 15.25, 4.5, 207, 333)),
        pivots=[(8, 8), (8, 6.5)],
        solid=(('B', 0, 13, [(1.5, 1.5), (14.5, 1.5), (14.5, 14.5), (1.5, 14.5)]),
               ('K', 1, 0, [(8, 6), (2.125, 0)]),
               ('Q', 0, 0, geo.chain(geo.circle_arc(8, 13, 3.875, 180, 360), geo.line((11.875, 13), (4.125, 13)), closed=True))),
    )
    # The ring opens where the plus stands, as the square does for its own.
    add('smile-plus', 'disc',
        ('E', 0, 0, [(8, 8), (7, 7), (radians(8), radians(254))]),
        ('K', 0, 0, [(5.625, 6.75), (1, 0)]),
        ('K', 0, 0, [(9.875, 6.75), (1, 0)]),
        ('U', 0, 0, geo.circle_arc(7.75, 8.5, 2.75, 25, 155)),
        ('L', 1, 0, [(11.25, 3), (14.25, 3)]),
        ('L', 1, 0, [(12.75, 1.5), (12.75, 4.5)]),
        pivots=[(8, 8), (12.75, 3)],
    )
    # How far along: the arc done, and two dots of what is left.
    add('progress-ring', 'disc',
        ('E', 0, 0, [(8, 8), (7, 7), (radians(-90), radians(240))]),
        *[('K', 0, 0, [geo.polar(8, 8, 6.25, a), (0.75, 0)]) for a in (180, 210, 240)],
    )
    add('square-dot', 'square',
        ('B', 0, 13, [(1.5, 1.5), (14.5, 1.5), (14.5, 14.5), (1.5, 14.5)]),
        ('K', 1, 0, [(8, 8), (2, 0)]),
    )
