"""Agent, State, Communication drawings on the 16-unit grid.

Each rail is (kind, part, side or clearance, points). See KINDS in the compiler.
Arc angles are radians. Filled names reuse their base outline.

Shared skeletons are built once below and reused, so every bubble, ring,
slash and badge in this shard has the same bones.
"""
from math import asin, atan2, cos, degrees, sin, sqrt, pi, radians, tan

import icon_geom as geo
from icon_cut import SLASH, box, common, disc, ease, plates
from icon_quality import HEAVIEST, HOLDS, PEN

# The ring every status sits in. Its outside is the 14-unit keyline.
RING = ('C', 0, 0, [(8, 8), (7, 0)])
# The one slash every "-off" shares, with its clearance.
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


def _person(cx, head, left, right, base=14.25, legs=0, nod=0):
    """A solid head over open shoulders, one stroke of air between them. The
    head is the one mass of the drawing. Filled, the shoulders close. `nod` is
    the part of the head, where the head nods over still shoulders."""
    r = (right - left) / 2
    top = base - legs
    arch = geo.circle_arc((left + right) / 2, top, r, 180, 360)
    if legs:
        arch = geo.chain(geo.line((left, base), (left, top)), arch, geo.line((right, top), (right, base)))
    return (('K', nod, 0, [(cx, top - r - 2.25 - head), (head, 0)]), ('F', 0, 0, arch))


def _bell():
    """A dome with vertical sides, a concave flare and a rolled lip, every
    round a true circle and every joint a tangent."""
    right = [(8, 5.5, 4.5), (15, 7.5, -2.5), (12.9, 10.65, 1.25)]
    left = [(16 - x, y, r) for x, y, r in reversed(right[1:])]
    return ('V', 0, 0, geo.belt(*right, *left))


BELL = _bell()
# A flat arc: a deep one turns its ends up into the lip.
CLAPPER = ('E', 1, 0, [(8, 11.25), (3.75, 3.75), (radians(59), radians(62))])


def _bang(top, bottom, dot, part=0):
    """An exclamation mark: one tall stroke and a dot, with air between them.
    The stroke is as thick as the pen, so it gets shorter as the pen grows."""
    tight = [(8, top + 0.5), (8, bottom - 0.375)]
    return (('I', part, HEAVIEST, [(8, top), (8, bottom), (8, top), (8, bottom)] + tight),
            ('K', part, 0, [(8, dot), (1, 0)]))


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
    """A round bowl and a small round tip, joined through two hollows."""
    bowl = (8.25, 7.75)
    hollow = [(*geo.polar(*bowl, 6.75 + 1.5, a), -1.5) for a in (163, 107)]
    return geo.belt((2, 14, 0.75), hollow[0], (*bowl, 6.75), hollow[1])


def _archive():
    """A lid that sits on the box: its lower edge is the box's upper edge,
    a little wider at both ends. The box has no upper wall of its own, or a thin
    pen would show two lines there. One handle slot in the box."""
    return (('B', 1, 6, [(1, 1.5), (15, 1.5), (15, 7), (1, 7)]),
            ('A', 0, 13, [(14, 6.5), (14, 14.5), (2, 14.5), (2, 6.5)]),
            ('G', 0, 0, [(6.75, 9.75), (9.25, 9.75)]))


def _archive_solid():
    """Solid, the lid is a slab of its own and the box hangs under it with air between."""
    return (('B', 1, 6, [(1, 1.5), (15, 1.5), (15, 5.5), (1, 5.5)]),
            ('B', 0, (13, 0), [(2, 6.5), (14, 6.5), (14, 14.5), (2, 14.5)]))


def _bust_hole(r=4.25, y=13.75, rim=5.5):
    """Shoulders cut from a disc: a circle, closed below by an arc that keeps
    the disc's edge."""
    d = y - 8
    drop = (rim * rim - r * r + d * d) / (2 * d)
    half = sqrt(rim * rim - drop * drop)
    a = degrees(atan2(8 + drop - y, half))
    b = degrees(atan2(drop, half))
    return geo.chain(geo.circle_arc(8, y, r, 180 - a, 360 + a), geo.circle_arc(8, 8, rim, b, 180 - b), closed=True)


def _pie(part, r=3.75, soft=.5):
    """The right half of a disc: work under way. It is a state, so it has one size beside every pen.

    Its two corners are as soft as those of a slice in `chart-pie`: hard ones were the only points among the states. Its
    straight side stands on the middle, so the air between it and the ring is the same all round: moved back by half a
    unit for the sake of its weight, it was seen to be off in every row. The list's own mark has the same measures
    (`status_linear_pie_soft`).
    """
    half = ease(common(disc(8, 8, r), box(8, 0, 16, 16, 0)), soft)
    return tuple((kind, part, HOLDS, pts) for kind, part, _, pts in plates(part, half))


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


def _low_hook(cx, cy, r, a=60):
    """The question hook for the low white of a bubble: its tangent ends on
    the axis, without the turn into a stem."""
    hook = geo.circle_arc(cx, cy, r, -155, a)
    return geo.chain(hook, geo.line(hook[-1], (cx, cy + r / sin(radians(a)))))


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


def _lens(R=8, f=0.75, half=7):
    """Two equal circles meeting in a lens, its corners eased by one circle."""
    drop = sqrt((R - f) ** 2 - (half - f) ** 2)
    return geo.belt((8, 8 + drop, R), (8 + half - f, 8, f), (8, 8 - drop, R), (8 - half + f, 8, f))


def _shield_outline(R=8, shoulder=1.5, tip=1, crest=2, drop=1.75):
    """A crest in the middle, two straight slopes down to round shoulders, then two equal circles that leave the
    sides on a tangent and close in a round point."""
    side = 15 - tip - sqrt((R - tip) ** 2 - (R - 6) ** 2)
    top = 1 + drop + shoulder
    return geo.belt((2 + shoulder, top, shoulder), (8, 1 + crest, crest), (14 - shoulder, top, shoulder),
                    (14 - R, side, R), (8, 15 - tip, tip), (2 + R, side, R))


def _phone_outline(bump=1, hollow=1):
    """A handset about one centre in the far corner: its back and its grip are
    two circles there, and small rounds carry them into ear and mouth."""
    c = (13, 3)
    def half(a, r, R):
        return geo.polar(*c, R - r, a)
    turned = lambda w: (16 - w[1], 16 - w[0], w[2])
    ear = [(*half(183, 1.25, 12), 1.25), (4.75, 2, 1), (5.5, 4.25, 1), (*half(150, hollow, 8), -hollow)]
    return geo.belt((*c, 12), *ear, (*c, -8), *[turned(w) for w in reversed(ear)])


def _phone_down():
    """The same receiver hung up, on its ear and its mouth. Back and grip are the two circles of `_phone_outline`, now
    about a centre right under it, and so are all the small rounds."""
    c = (8, 15.75)
    def on(r, x):
        return 8 + x, c[1] - sqrt(r * r - x * x)
    ear = [(*on(10.75, 6), 1.25), (13.25, 11.25, 1), (11.25, 11.25, 1), (*on(7, 1.5), -1)]
    return geo.belt((*c, 12), *ear, (*c, -8), *[(16 - x, y, r) for x, y, r in reversed(ear)])


def _keyhole():
    """A round keyhole whose slot leaves the circle on its own chord."""
    c, r, bottom = (8, 9.75), 1, 12
    a = 60  # the slot is one radius wide, so it leaves the circle at 60 degrees
    head = geo.circle_arc(*c, r, 180 - a, 360 + a)
    p, q = head[-1], head[0]
    return geo.chain(head, geo.line(p, (p[0], bottom)), geo.line((p[0], bottom), (q[0], bottom)),
                     geo.line((q[0], bottom), q), closed=True)


def draw(add):
    # Agent
    # It speaks to the reader: its tail points straight down under the mark, so mark and tail stand on one axis. The
    # talk between people (`chat`) has its tail in the corner.
    add('status-wait', 'tray',
        ('V', 0, 0, geo.fillet_chain([(1.5, 1), (14.5, 1), (14.5, 12.5), (10.5, 12.5), (8, 15), (5.5, 12.5), (1.5, 12.5)],
                                     [3, 3, 3, 0.75, 0.75, 0.75, 3], closed=True)),
        ('I', 1, HEAVIEST, [(8, 4.25), (8, 6.5), (8, 4.25), (8, 6.5), (8, 4.75), (8, 6)]),
        ('O', 1, 0, [(8, 9.25), (0.75, 0), (8, 8.875), (1, 0)]),
        # The mark shakes on its dot.
        pivots=[(8, 12), (8, 9.25)],
    )
    add('status-alert', 'disc',
        ('K', 0, 0, [(8, 8), (7, 0)]),
        ('P', 0, 0, _cross_cut()),
    )
    add('status-busy', 'disc',
        RING,
        *_pie(1),
    )
    add('status-waiting', 'disc', *_waiting(), ('K', 1, 0, [(8, 8), (1, 0)]))
    add('status-stalled', 'disc',
        *_waiting(8, 30),
        *_pie(0),
    )
    # To be sorted: it may go either way. An arm a line, on its outer side: two whole heads close the ring.
    add('status-triage', 'disc', RING,
        ('G', 1, 0, [(4.5, 6.5), (11.5, 6.5), (9.25, 4.25)]),
        ('G', 1, 0, [(11.5, 9.5), (4.5, 9.5), (6.75, 11.75)]),
    )
    add('status-done', 'disc', RING, ('G', 1, 0, TICK))
    spun = geo.round_arrow(4.75, 15, 12.98, 3.25)
    add('status-updating', 'disc',
        # It runs round, so the whole of it stays within 8 of the middle, the outer arm of its head too: a ring at the
        # keyline would have its head outside, and that would swing out of the box and make the mark wobble. The ring is
        # as small as that head asks for: one with shorter arms was a solid corner.
        ('U', 0, 0, spun[0]),
        ('S', 0, 0, spun[1]),
        pivots=[(8, 8)],
    )
    add('status-watch', 'disc',
        ('E', 0, 0, [(8, 8), (7, 7), (radians(-38), radians(76))]),
        ('E', 0, 0, [(8, 8), (7, 7), (radians(142), radians(76))]),
        ('K', 1, 0, [(8, 8), (2.75, 0)]),
    )
    add('status-need', 'tray',
        BUBBLE_SHELL,
        ('Q', 1, 0, _low_hook(8, 5.5, 1.5)),
        ('K', 1, 0, [(8, 9.5), (0.75, 0)]),
    )
    add('status-archive', 'tray',
        *_archive()[:2],
        ('G', 2, 0, [(5.5, 8.5), (8, 11), (10.5, 8.5)]),
        solid=(*_archive_solid(), ('G', 2, 0, [(5.75, 9.25), (8, 11.5), (10.25, 9.25)])),
    )
    # State
    add('ban', 'disc', RING, ('S', 0, 0, [(3.6, 3.6), (12.4, 12.4)]), solid=(RING, ('G', 0, 0, [(3.6, 3.6), (12.4, 12.4)])))
    add('loader', 'disc',
        # The spokes follow each other with the clock: each is lit after the one before it.
        *(('L', i, 0, [geo.polar(8, 8, 3.5, a), geo.polar(8, 8, 6.25, a)]) for i, a in enumerate(range(-60, 300, 60))),
    )
    add('info', 'disc', RING,
        ('K', 1, 0, [(8, 5), (1, 0)]),
        ('I', 1, HEAVIEST, [(8, 7.75), (8, 11.25), (8, 7.75), (8, 11.25), (8, 8.125), (8, 11)]),
    )
    add('alert-circle', 'disc', RING, *_bang(4.5, 8.5, 11.25, 1))
    add('alert-triangle', 'triangle',
        ('B', 0, 6, [(8, 1), (15, 14.5), (1, 14.5)]),
        # Under the peak there is room for the usual pen and no more: a heavy one leaves the mark as it is, a little shorter.
        ('I', 1, PEN, [(8, 6.25), (8, 8.5), (8, 6.75), (8, 8.5), (8, 7), (8, 8.5)]),
        ('O', 1, 0, [(8, 11.25), (1, 0), (8, 11), (1, 0)]),
        pivots=[(8, 8.25), (8, 8)],
    )
    add('help-circle', 'disc', RING,
        ('Q', 1, 0, _hook(8, 6.25, 1.75, .75)),
        ('K', 1, 0, [(8, 11.5), (1, 0)]),
    )
    add('check-circle', 'disc', RING, ('G', 1, 0, TICK))
    add('x-circle', 'disc', RING, *_cross())
    add('plus-circle', 'disc', RING,
        ('G', 1, 0, [(5.25, 8), (10.75, 8)]),
        ('G', 1, 0, [(8, 5.25), (8, 10.75)]),
    )
    add('minus-circle', 'disc', RING, ('G', 1, 0, [(5.25, 8), (10.75, 8)]))
    # An update on its way. The tip keeps 1.25 of white to the ring, more than a barb needs beside one.
    # The next arrow (part 2) is not there at rest: it comes up as the first one leaves.
    add('arrow-up-circle', 'disc', RING,
        *[(op, part, 0, pts) for part in (1, 2) for op, pts in (('G', [(8, 11.25), (8, 5.4)]), ('G', geo.arrowhead((8, 4.5), 270)))],
        hidden=(2,),
    )
    add('check-square', 'square',
        ('B', 0, 13, [(1.5, 1.5), (14.5, 1.5), (14.5, 14.5), (1.5, 14.5)]),
        ('G', 1, 0, TICK),
    )
    add('circle', 'disc', RING)
    add('circle-dot', 'disc', RING, ('K', 1, 0, [(8, 8), (2, 0)]))
    # A square reads larger than a circle of the same width: it stands half a
    # unit in on every side, which also keeps its edges on whole pixels at 2x.
    add('square', 'square', ('B', 0, 13, [(1.5, 1.5), (14.5, 1.5), (14.5, 14.5), (1.5, 14.5)]))
    add('stop', 'square', ('P', 0, 0, geo.fillet_chain([(1.5, 1.5), (14.5, 1.5), (14.5, 14.5), (1.5, 14.5)], 3.25, closed=True)))
    add('shield', 'upright', ('V', 0, 0, _shield_outline()))
    add('shield-check', 'upright', ('V', 0, 0, _shield_outline()),
        ('G', 1, 0, [(5.625, 7.5), (7.25, 9.125), (10.25, 6.125)]))
    # A bolt in the body: a slot reads at 16 pt where a keyhole fills in.
    add('lock', 'upright',
        ('B', 0, 10, [(2, 6), (14, 6), (14, 15), (2, 15)]),
        ('G', 0, 0, [(8, 9.5), (8, 11.5)]),
        ('Y', 1, 1, [(5.25, 6), (8, 4.5), (2.75, 2.75), (pi, pi), (10.75, 6)]),
        pivots=[(8, 10.5), (6.5, 6)],
    )
    add('unlock', 'upright',
        ('B', 0, 10, [(2, 6), (14, 6), (14, 15), (2, 15)]),
        ('G', 0, 0, [(8, 9.5), (8, 11.5)]),
        ('Y', 1, 1, [(5.25, 6), (8, 4.5), (2.75, 2.75), (pi, pi), (10.75, 6)]),
        pivots=[(8, 10.5), (6.5, 6)],
        rotation=(0, -0.44),
    )
    # Ring, shaft and one tooth. Two short teeth close up into a comb at 16 pt.
    add('key', 'square',
        ('C', 0, 0, [(11, 5), (4, 0)]),
        ('L', 0, 0, [(8.7, 7.3), (1.75, 14.25)]),
        ('L', 0, 0, [(4, 12), (6.25, 14.25)]),
        pivots=[(11, 5)],
    )
    add('eye', 'strip', ('V', 0, 0, _lens()), ('K', 0, 0, [(8, 8), (1.75, 0)]))
    # A shut eye has no pupil. The strike goes through its middle: half of it would hang on the strike as a dark lump.
    add('eye-off', 'strip', ('V', 0, 0, _lens()), ('X', 2, *SLASH[2:]))
    add('zap', 'upright',
        ('B', 0, 4, [(10, 1), (2, 9.5), (6.5, 9.5), (6, 15), (14, 6.5), (9.5, 6.5)]),
    )
    add('gauge', 'tray',
        ('E', 0, 0, [(8, 9), (7, 7), (radians(135), radians(270))]),
        ('L', 1, 0, [(8, 9), (10.25, 6.75)]),
        ('K', 1, 0, [(8, 9), (1.5, 0)]),
        pivots=[(8, 9), (8, 9)],
    )
    add('activity', 'tray',
        ('L', 0, 0, [(1.75, 8), (4, 8), (6, 2.25), (10, 13.75), (12, 8), (14.25, 8)]),
    )
    # The day grid hangs from one solid band; two rings never fit above a rule
    # at 16 pt. Three rails lap at the thinnest stroke. Filled, only the lowest cuts.
    add('calendar', 'square',
        ('B', 0, 11, [(1.5, 3), (14.5, 3), (14.5, 15), (1.5, 15)]),
        ('L', 0, 0, [(5.25, 1.75), (5.25, 4)]),
        ('L', 0, 0, [(10.75, 1.75), (10.75, 4)]),
        ('P', 0, 0, geo.fillet_chain([(1.5, 3), (14.5, 3), (14.5, 6), (1.5, 6)], [2.75, 2.75, 0, 0], closed=True)),
        ('K', 1, 0, [(8, 9.75), (1, 0)]),
        pivots=[(8, 8), (8, 9.75)],
        solid=(('B', 0, 11, [(1.5, 3), (14.5, 3), (14.5, 15), (1.5, 15)]),
               ('L', 0, 0, [(5.25, 1.75), (5.25, 4)]),
               ('L', 0, 0, [(10.75, 1.75), (10.75, 4)]),
               ('G', 0, 0, [(2.5, 6.25), (13.5, 6.25)]),
               ('K', 1, 0, [(8, 10.5), (1, 0)])),
    )
    add('clock', 'disc', RING,
        ('G', 1, 0, [(8, 8), (9.95, 9.125)]),
        ('G', 2, 0, [(8, 8), (8, 4.5)]),
    )
    add('timer', 'upright',
        ('C', 0, 0, [(8, 9.5), (5.5, 0)]),
        ('L', 0, 0, [(6.5, 1.75), (9.5, 1.75)]),
        ('L', 0, 0, [(8, 1.75), (8, 4.75)]),
        ('G', 1, 0, [(8, 9.5), (9.25, 8.25)]),
        pivots=[(8, 9.5), (8, 9.5)],
    )
    back = geo.round_arrow(left=True)
    add('history', 'disc',
        # Time is turned back about hands that stand.
        ('U', 1, 0, back[0]),
        ('S', 1, 0, back[1]),
        ('L', 0, 0, [(8, 8), (9.95, 9.125)]),
        ('L', 0, 0, [(8, 8), (8, 5)]),
        pivots=[(8, 8), (8, 8)],
    )
    add('alert-octagon', 'disc',
        ('B', 0, 6, [(15, 10.899494936611665), (10.899494936611665, 15), (5.100505063388335, 15), (1, 10.899494936611667), (1, 5.1005050633883355), (5.100505063388331, 1), (10.899494936611667, 1), (15, 5.10050506338833)]),
        *_bang(4.5, 8.5, 11.25, 1),
    )
    add('shield-alert', 'upright', ('V', 0, 0, _shield_outline()), *_bang(4.75, 7.75, 10.5, 1))
    add('status-online', 'disc',
        ('E', 0, 0, [(8, 8), (7, 7), (-pi / 2, 2 * pi)]),
        ('K', 1, 0, [(8, 8), (3.5, 0)]),
    )
    add('status-offline', 'disc', RING, SLASH)
    # Communication
    # People: a solid head over open shoulders. A ring for a head is a second
    # circle at the size of the stroke.
    add('user', 'upright', *_person(8, 2.75, 2.75, 13.25, nod=1))
    add('user-plus', 'upright',
        *_person(5.75, 2.25, 1.75, 9.75, base=14, legs=1),
        ('L', 1, 0, [(10.25, 4.25), (14.25, 4.25)]),
        ('L', 1, 0, [(12.25, 2.25), (12.25, 6.25)]),
        pivots=[(8, 8), (12.25, 4.25)],
    )
    add('users', 'upright',
        *_person(5.75, 2.25, 1.75, 9.75, base=13.5, legs=1, nod=1),
        ('K', 2, 0, [(11.5, 4.25), (1.75, 0)]),
        ('T', 0, 0, geo.chain(geo.circle_arc(10.5, 12, 3.75, -72, 0), geo.line((14.25, 12), (14.25, 13.5)))),
    )
    # One line: the outer arc turns in a half circle and dives into the inner ring.
    add('at-sign', 'disc',
        ('E', 0, 0, [(8, 8), (7, 7), (radians(50), radians(310)), (13, 8), (2, 2), (0, radians(155))]),
        ('C', 0, 0, [(8, 8), (3.5, 0)]),
    )
    add('chat', 'tray', BUBBLE_SHELL, pivots=[(1.6, 14.4)])
    add('message-square', 'tray',
        ('V', 0, 0, geo.fillet_chain([(1, 1), (15, 1), (15, 12.25), (9, 12.25), (5.5, 15.25), (4.75, 12.25), (1, 12.25)],
                                     [3, 3, 3, 1, 0.75, 0.5, 3], closed=True)), pivots=[(5.95, 14.6)])
    # The flap runs from wall to wall. Solid, it is a plate of its own.
    add('mail', 'tray',
        _envelope(),
        ('Q', 1, 0, geo.fillet_chain([(2, 5.25), (8, 8.75), (14, 5.25)], [0, 1.5, 0])),
        pivots=[(8, 8), (8, 5.25)],
    )
    # A letter tray seen from the front: it leans in towards the top, its base is
    # full, and the lip runs into both walls as one soft wave.
    # The tray of the reference: tight shoulders, walls that open downwards into
    # a full base, and a lip that crosses from wall to wall in one soft wave.
    # In the outline the lip is an axis, so it reaches the leaning walls at every pen.
    tray = ('B', 0, (14, .5), [(3.25, 1.5), (12.75, 1.5), (15, 14.5), (1, 14.5)])
    lip, seam = (geo.fillet_chain([(x, 9), (5, 9), (6.375, 10.625), (9.625, 10.625), (11, 9), (16-x, 9)],
                                  [0, 1.75, 1.5, 1.5, 1.75, 0]) for x in (2.5, 2.75))
    letter = ('S', 1, 0, [(5.75, 5.25), (10.25, 5.25)])
    add('inbox', 'square', tray, ('T', 0, 0, lip), letter, hidden=(1,),
        solid=(tray, ('Q', 0, 0, seam), ('G', 1, 0, letter[3])))
    add('archive', 'tray', *_archive(), solid=(*_archive_solid(), ('G', 0, 0, [(6.75, 10.5), (9.25, 10.5)])))
    add('bell', 'upright', BELL, CLAPPER, pivots=[(8, 1.75)] * 2)
    # The bell itself, with the strike over it. Its right foot runs into the strike and closes a small corner there. Open
    # lines that end free of it are airier, and were another bell: the foot was seen to change as the strike was drawn.
    add('bell-off', 'upright', BELL, CLAPPER, ('X', 2, *SLASH[2:]),
        pivots=[(8, 1.75), (8, 12.5), (8, 8)])
    # It turns in the hand, about the middle of its grip.
    add('phone', 'square', ('V', 0, 0, _phone_outline()), pivots=[(7, 9)])
    add('phone-down', 'strip', ('V', 0, 0, _phone_down()), pivots=[(8, 5.75)])
    # The outline of the camera itself goes round and comes back to where it began, with the lens inside.
    add('camera-switch', 'square',
        # The floor is the arrow. It starts at the edge, so the head has long arms and the lens has air all round.
        ('U', 0, 0, geo.fillet_chain([(1.75, 7.75), (1.75, 3.5), (5.2, 3.5), (6.2, 2), (9.8, 2), (10.8, 3.5), (14.25, 3.5), (14.25, 11.75), (3.15, 11.75)],
                                     [0, 2, 0.5, 0.75, 0.75, 0.5, 2, 2, 0])),
        ('L', 0, 0, geo.arrowhead((2.25, 11.75), 180, 2.5)),
        ('K', 1, 0, [(8.25, 7.25), (1.75, 0)]),
        pivots=[(8, 8), (8.25, 7.25)],
    )
    add('video', 'strip',
        ('B', 0, 8, [(1, 3), (9.5, 3), (9.5, 13), (1, 13)]),
        ('U', 1, 0, geo.fillet_chain([(9, 6.25), (14.25, 3.75), (14.25, 12.25), (9, 9.75)], [0, 0.75, 0.75, 0])),
        pivots=[(5.25, 8), (9, 8)],
        solid=(('B', 0, 10, [(1, 3), (9.5, 3), (9.5, 13), (1, 13)]),
               ('P', 1, 0, geo.clockwise_shell(geo.fillet_chain([(10.5, 6.25), (15, 3.25), (15, 12.75), (10.5, 9.75)], [0.5, 1, 1, 0.5], True)))),
    )
    add('bell-ring', 'upright', BELL, CLAPPER,
        ('E', 2, 0, [(8, 5.65), (7.25, 7.25), (radians(194), radians(20))]),
        ('E', 3, 0, [(8, 5.65), (7.25, 7.25), (radians(-34), radians(20))]),
        pivots=[(8, 1.75)] * 4,
    )
    add('mail-open', 'tray',
        ('B', 0, 8, [(1, 6.25), (8, 1.25), (15, 6.25), (15, 14.75), (1, 14.75)]),
        ('Q', 1, 0, geo.fillet_chain([(2.3, 7.75), (8, 10.5), (13.7, 7.75)], [0, 1.5, 0])),
    )
    add('chat-plus', 'tray',
        BUBBLE_SHELL,
        ('G', 1, 0, [(6, 6.875), (10, 6.875)]),
        ('G', 1, 0, [(8, 4.875), (8, 8.875)]),
        pivots=[(8, 8), (8, 6.875)],
    )
    # The slash starts on the line of the corner, so the two run into one.
    add('chat-off', 'tray', BUBBLE_SHELL, ('X', 0, SLASH[2], [(2.625, 2.625), SLASH[3][1]]))
    add('message-circle', 'disc', ('V', 0, 0, _chat_round()), pivots=[(2, 14)])
    add('message-dots', 'tray',
        BUBBLE_SHELL,
        *[('K', i, 0, [(x, 6.875), (1, 0)]) for i, x in ((1, 4.75), (2, 8), (3, 11.25))],
    )
    add('mail-check', 'tray',
        ('A', 0, 11, [(1, 1.75), (14.5, 1.75), (14.5, 12.25), (1, 12.25)]),
        ('Q', 0, 0, geo.fillet_chain([(2, 4.5), (7.75, 7.75), (13.5, 4.5)], [0, 1.5, 0])),
        ('J', 0, 2.5, [(7.75, 13.75), (15, 9.75)]),
        ('L', 1, 0, [(9.25, 12), (11.25, 14), (14.25, 10.25)]),
        pivots=[(8, 8), (11.75, 12.25)],
        # Flap and pocket are two plates, and the pocket is cut back for the tick.
        solid=(('P', 0, 0, geo.clockwise_shell(geo.fillet_chain([(1, 1.75), (14.5, 1.75), (14.5, 3.33), (7.75, 7.15), (1, 3.33)],
                                                                [1.25, 1.25, 0.5, 1, 0.5], True))),
               ('P', 0, 0, geo.clockwise_shell(geo.fillet_chain([(1, 4.53), (7.75, 8.35), (14.5, 4.53), (14.5, 7), (5.5, 12.25), (1, 12.25)],
                                                                [0.5, 2, 0.5, 0.75, 1, 2.5], True))),
               ('L', 1, 0, [(9.25, 12), (11.25, 14), (14.25, 10.25)])),
    )
    add('user-unassigned', 'upright',
        *_person(5.75, 2.5, 1.75, 9.75, legs=1),
        ('L', 1, 0, [(10.75, 4.5), (14.25, 4.5)]),
        pivots=[(8, 8), (12.5, 4.5)],
    )
    # A portrait: the same bust held inside a frame, its shoulders ending in the wall.
    add('circle-user', 'disc', RING,
        ('K', 1, 0, [(8, 6), (2.25, 0)]),
        ('U', 0, 0, geo.circle_arc(8, 15, 4.5, 212, 328)),
        pivots=[(8, 8), (8, 6)],
        solid=(RING, ('K', 1, 0, [(8, 5.5), (2.25, 0)]), ('Q', 0, 0, _bust_hole())),
    )
    foot = degrees(asin(.75/3.5))  # where the shoulders reach the middle of the lower wall
    add('square-user', 'square',
        ('B', 0, 13, [(1.5, 1.5), (14.5, 1.5), (14.5, 14.5), (1.5, 14.5)]),
        ('K', 1, 0, [(8, 6.5), (2.25, 0)]),
        ('U', 0, 0, geo.circle_arc(8, 14.25, 3.5, 180+foot, 360-foot)),
        pivots=[(8, 8), (8, 6.5)],
        solid=(('B', 0, 13, [(1.5, 1.5), (14.5, 1.5), (14.5, 14.5), (1.5, 14.5)]),
               ('K', 1, 0, [(8, 6), (2, 0)]),
               ('Q', 0, 0, geo.chain(geo.circle_arc(8, 13, 3.75, 180, 360), geo.line((11.75, 13), (4.25, 13)), closed=True))),
    )
    # The ring opens where the plus stands, as the square does for its own.
    add('smile-plus', 'disc',
        ('E', 0, 0, [(8, 8), (7, 7), (radians(8), radians(254))]),
        ('K', 0, 0, [(5.75, 6.5), (1, 0)]),
        ('K', 0, 0, [(10.25, 6.5), (1, 0)]),
        ('U', 0, 0, geo.circle_arc(8, 8.25, 2.75, 25, 155)),
        ('L', 1, 0, [(11.25, 3.25), (14.25, 3.25)]),
        ('L', 1, 0, [(12.75, 1.75), (12.75, 4.75)]),
        pivots=[(8, 8), (12.75, 3.25)],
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
