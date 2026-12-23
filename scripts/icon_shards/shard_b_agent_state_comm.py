"""Agent, State, Communication drawings on the 16-unit grid.

Each rail is (kind, part, side or clearance, points). See KINDS in the compiler.
Arc angles are radians. Filled names reuse their base outline.

Shared skeletons are built once below and reused, so every bubble, ring,
slash and badge in this shard has the same bones.
"""
import icon_geom as geo
from math import asin, atan2, cos, degrees, pi, radians, sin, sqrt

from icon_bodies import BUBBLE_SHELL, CHAT, RING, bang, envelope, lock_bow, person, shield_line
from icon_cut import SLASH, apart, bar, box, common, cut, disc, ease, grow, plates, poly, rails, ribbon, solid
from icon_parts import bowl, yielding
from icon_quality import HEAVIEST, HOLDS, PEN

# Interior symbols share one tick, one cross and one mark.
TICK = [(5.375, 8.125), (7.25, 9.875), (10.375, 6.375)]


def _cross(c=8, h=2.25):
    return (('G', 1, 0, [(c - h, c - h), (c + h, c + h)]),
            ('G', 1, 0, [(c - h, c + h), (c + h, c - h)]))


def _chat_round():
    """The tail of `chat` on a disc: its left side runs straight down to the tip on a tangent, and the foot comes back
    through one hollow. Two hollows made a dent on either side of the tail."""
    return geo.belt((8, 7.75, 6.75), (*geo.polar(8, 7.75, 8, 116), -1.25), (2, 14.25, 0.75))


def _archive():
    """A lid that sits on the box: its lower edge is the box's upper edge,
    a little wider at both ends. The box has no upper wall of its own, or a thin
    pen would show two lines there. Its walls end inside the lid, or the round corner
    of that leaves a nick beside them. One handle slot in the box."""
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


def _bust(x, y, r, foot):
    """The filled shoulders of a person: half a disc on straight sides."""
    return solid(geo.chain(geo.circle_arc(x, y, r, 180, 360), geo.line((x + r, y), (x + r, foot)), geo.line((x + r, foot), (x - r, foot)),
                           geo.line((x - r, foot), (x - r, y)), closed=True))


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
    """Question hook: one circle, and a second one that touches it and brings
    the line down to the vertical at cx."""
    y2 = cy + sqrt((r + r2) ** 2 - r2 * r2)
    a = degrees(atan2(y2 - cy, r2))
    return geo.chain(geo.circle_arc(cx, cy, r, -160, a), geo.circle_arc(cx + r2, y2, r2, a - 180, -180))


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


def _lens(R=7.75, f=1, half=7):
    """Two equal circles meeting in a lens, its corners eased by one circle."""
    drop = sqrt((R - f) ** 2 - (half - f) ** 2)
    return geo.belt((8, 8 + drop, R), (8 + half - f, 8, f), (8, 8 - drop, R), (8 - half + f, 8, f))


def bell(r, low, flare, half, lip=.75):
    """A dome of radius `r` whose walls run into the flare in one S: straight down to `low`, out on a circle of `flare`, then
    on its tangent to a small lip, `half` from the middle. The base lies on 12."""
    right = [(8, 1 + r, r), (8 + r + flare, low, -flare), (8 + half - lip, 12 - lip, lip)]
    return geo.belt(*right, *[(16 - x, y, w) for x, y, w in reversed(right[1:])])


BELL = 'V', 0, 0, bell(4.75, 5.5, 9, 6.5)
# Half a disc under it, a mass that has one size at every pen: slimmed for a thin one it was a crumb with two points.
CLAPPER = tuple((kind, 1, HOLDS, pts) for kind, _, _, pts in plates(1, bowl(8, 13, 2)))


def _joined(c, r, lip, soft, neck):
    """The hollow that carries the lip of a receiver into its grip, one circle that touches both."""
    return (*geo.circle_circle_intersect(c, r - neck, lip, soft + neck, -1)[0], -neck)


def handset():
    """A receiver about the far corner of its box. Back and grip are two circles there, so both ends are cut square to the
    back and lie on the box. Each is a block with round corners, and one hollow carries it into the grip."""
    c = 15, 1
    at = lambda r, off: geo.polar(*c, r, 180 - degrees(asin(off / r)))
    lip = at(10, 2.75)
    ear = [(*at(12.5, 1.5), 1.5), (*at(10, 1.25), 1.25), (*lip, 1.25), _joined(c, 10.5, lip, 1.25, 1.75)]
    return geo.belt((*c, 14), *ear, (*c, -10.5), *[(16 - y, 16 - x, w) for x, y, w in reversed(ear)])


def _phone_down(grip, inner, a, b, neck):
    """The receiver hung up: a long shallow back, and an ear at either end that drops to 11.5 and leaves a wide opening from
    `inner` on. The ends of `phone` itself lean in at this length, and with them it was a pair of goggles."""
    c, x, lip = (8, 18), 15 - a, (inner + b, 11.5 - b)
    ear = [(x, c[1] - sqrt((14 - a) ** 2 - (x - 8) ** 2), a), (14.75 - b, 11.5 - b, b), (*lip, b), _joined(c, 14 - grip, lip, b, neck)]
    return geo.belt((*c, 14), *ear, (*c, grip - 14), *[(16 - x, y, r) for x, y, r in reversed(ear)])


def draw(add):
    # Agent. A round bubble for the two that ask: the low one of `chat` left so little white that the mark filled it.
    asks = 'V', 0, 0, geo.belt((8, 7.75, 6.75), (*geo.polar(8, 7.75, 8, 116), -1.25), (2, 14.25, 0.75))
    # The dot keeps its size under a heavy pen, or it comes down on the floor.
    asked = lambda y: ('O', 1, 0, [(8, y), (1, 0)] * 2)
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
    add('status-waiting', 'disc', *_waiting(8, 30), ('K', 1, 0, [(8, 8), (1.5, 0)]))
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
    spun = geo.round_arrow(4.75, 28, 12.98, 3.25)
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
        asks,
        ('Q', 1, 0, _hook(8, 5.875, 1.75, 0.75)),
        asked(11.125),
    )
    add('status-archive', 'tray',
        *_archive()[:2],
        ('G', 2, 0, [(5.75, 8.75), (8, 11), (10.25, 8.75)]),
        solid=(*_archive_solid(), ('G', 2, 0, [(5.75, 9.25), (8, 11.5), (10.25, 9.25)])),
    )
    # State
    # The bar ends on the line of the ring at the heaviest pen, so its round ends never look out. In the solid it is as
    # wide as the pen and goes from edge to edge: stopped short of the rim it is a minus that leans.
    add('ban', 'disc', RING, ('S', 0, 0, [geo.polar(8, 8, 6, a) for a in (225, 45)]),
        solid=plates(0, *apart(ease(cut(disc(8, 8, 7), bar((0, 0), (16, 16), PEN)), .5))))
    add('loader', 'disc',
        # The spokes follow each other with the clock: each is lit after the one before it.
        *(('L', i, 0, [geo.polar(8, 8, 3.5, a), geo.polar(8, 8, 6.25, a)]) for i, a in enumerate(range(-60, 300, 60))),
    )
    add('info', 'disc', RING,
        ('K', 1, 0, [(8, 5), (1, 0)]),
        ('I', 1, HEAVIEST, [(8, 7.75), (8, 11.25), (8, 7.75), (8, 11.25), (8, 8.125), (8, 11)]),
    )
    # Under the heavy pen the dot grows as that of `info` does, and moves up, so that it stays clear of the ring.
    add('alert-circle', 'disc', RING,
        ('I', 1, HEAVIEST, [(8, 4.5), (8, 8.5), (8, 4.5), (8, 8.5), (8, 4.75), (8, 7.875)]),
        ('O', 1, 0, [(8, 11.25), (1, 0), (8, 11), (1.25, 0)]),
    )
    add('alert-triangle', 'triangle',
        ('B', 0, 8, [(8, 1), (15, 14), (1, 14)]),
        # Under the peak there is room for the usual pen and no more: a heavy one leaves the mark as it is, a little shorter.
        ('I', 1, PEN, [(8, 5.25), (8, 7.75), (8, 5.75), (8, 7.75), (8, 6), (8, 7.625)]),
        ('O', 1, 0, [(8, 10.5), (1, 0), (8, 10.25), (1, 0)]),
        pivots=[(8, 8.25), (8, 8)],
    )
    add('help-circle', 'disc', RING,
        ('Q', 1, 0, _hook(8, 6.125, 1.75, 1)),
        ('O', 1, 0, [(8, 11.375), (1, 0), (8, 11.25), (1, 0)]),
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
    add('stop', 'square', ('P', 0, HOLDS, geo.fillet_chain([(2.5, 2.5), (13.5, 2.5), (13.5, 13.5), (2.5, 13.5)], 2.5, closed=True)))
    add('shield', 'upright', ('V', 0, 0, shield_line()))
    add('shield-check', 'upright', ('V', 0, 0, shield_line()),
        ('G', 1, 0, [(5.625, 7.5), (7.25, 9.125), (10.25, 6.125)]))
    # A slot in the body reads at 16 pt, where a keyhole fills in. The bow is one line, and open it is the same line cut short well
    # above the body: any lower and it is shut at 12 px. Turned about its foot it left a nick there and hung over.
    for name, end in (('lock', 360), ('unlock', 325)):
        add(name, 'upright', ('B', 0, 10, [(2, 6), (14, 6), (14, 15), (2, 15)]), ('G', 0, 0, [(8, 9.5), (8, 11.5)]),
            lock_bow(1, end), pivots=[(8, 10.5), (6.5, 6)])
    # Ring, shaft and two teeth, as far apart as the pen is wide twice over, or they close up into a comb at 16 pt. With one
    # it is a magnifier or a fork. The solid keeps the hole: without it, it is a paddle.
    blade = ('L', 0, 0, [(8.7, 7.3), (1.75, 14.25)]), *[('S', 0, 0, [(x, 16-x), (x+1.75, 17.75-x)]) for x in (3.5, 5.75)]
    add('key', 'square', ('C', 0, 0, [(11, 5), (4, 0)]), *blade, pivots=[(11, 5)],
        solid=(*plates(0, cut(disc(11, 5, 4), disc(11, 5, 1.5))), *blade), body=())
    add('eye', 'strip', ('V', 0, 0, _lens()), ('K', 0, 0, [(8, 8), (1.75, 0)]))
    # A shut eye has no pupil. The strike goes through its middle: half of it would hang on the strike as a dark lump.
    add('eye-off', 'strip', ('V', 0, 0, _lens()), ('X', 2, *SLASH[2:]))
    # One line, bent as tightly in its two steps as at its tips. The wall of a body swings round a step in a wide arc, and the white
    # in this was a star.
    bolt = geo.fillet_chain([(9.75, 1.375), (2.5, 9.25), (6.25, 9.25), (6.25, 14.625), (13.5, 6.75), (9.75, 6.75)], .25, True)
    add('zap', 'upright', ('U', 0, 0, bolt), solid=plates(0, ease(grow(solid(bolt), PEN/2))))
    # A second one, taller for its width: three circles of one size, the same three turned by half a turn, and the lines that touch them.
    # Its slants stand at 57 degrees, where those of the first are at 47, and the inner edges of both risers are on the middle.
    half = [(8.25, 2.25, .5), (9.25, 5.5, -.5), (12.5, 6.5, .5)]
    bolt = geo.belt(*half, *[(16-x, 16-y, r) for x, y, r in half])
    add('bolt', 'upright', ('U', 0, 0, bolt), solid=plates(0, ease(grow(solid(bolt), PEN/2))))
    add('gauge', 'tray',
        ('E', 0, 0, [(8, 9), (7, 7), (radians(135), radians(270))]),
        # Out of a larger hub a needle that has to stay a unit off the ring comes hardly further than it is wide, and the two are a drop.
        ('L', 1, 0, [(8, 9), (10.4, 6.6)]),
        ('K', 1, 0, [(8, 9), (1.25, 0)]),
        pivots=[(8, 9), (8, 9)],
    )
    add('activity', 'tray',
        ('L', 0, 0, [(1.75, 8), (4, 8), (6, 2.25), (10, 13.75), (12, 8), (14.25, 8)]),
    )
    # The day grid hangs from one solid band; two rings never fit above a rule
    # at 16 pt. Filled, band and page are two plates with round corners, as in every calendar with a mark.
    add('calendar', 'square',
        ('B', 0, 11, [(1.5, 3), (14.5, 3), (14.5, 15), (1.5, 15)]),
        ('L', 0, 0, [(5.25, 1.75), (5.25, 4)]),
        ('L', 0, 0, [(10.75, 1.75), (10.75, 4)]),
        ('P', 0, 0, geo.fillet_chain([(1.5, 3), (14.5, 3), (14.5, 6), (1.5, 6)], [2.75, 2.75, 0, 0], closed=True)),
        ('K', 1, 0, [(8, 9.75), (1.25, 0)]),
        pivots=[(8, 8), (8, 9.75)],
        solid=(*plates(0, box(1.5, 3, 14.5, 5.75, [2.25, 2.25, .25, .25]), cut(box(1.5, 6.75, 14.5, 15, [.25, .25, 2.75, 2.75]), disc(8, 10.5, 1.25))),
               ('L', 0, 0, [(5.25, 1.75), (5.25, 4)]),
               ('L', 0, 0, [(10.75, 1.75), (10.75, 4)])),
    )
    add('clock', 'disc', RING,
        ('G', 1, 0, [(8, 8), (9.95, 9.125)]),
        ('G', 2, 0, [(8, 8), (8, 4.5)]),
        # Under a bold pen both hands draw in, from the middle too. This stays there and keeps their elbow round.
        ('G', 0, 0, [(8, 8), (8, 7.95)]),
    )
    add('timer', 'upright',
        ('C', 0, 0, [(8, 9.5), (5.5, 0)]),
        ('L', 0, 0, [(7, 1.75), (9, 1.75)]),
        ('L', 0, 0, [(8, 1.75), (8, 4.75)]),
        ('G', 1, 0, [(8, 9.5), (9.625, 7.875)]),
        pivots=[(8, 9.5), (8, 9.5)],
    )
    # The lower arm and the long hand point at each other, so both are a little shorter than in `rotate-ccw` and `clock`.
    back = geo.round_arrow(arm=3.25, left=True)
    add('history', 'disc',
        # Time is turned back about hands that stand.
        ('U', 1, 0, back[0]),
        ('S', 1, 0, back[1]),
        ('L', 0, 0, [(8, 8), (9.95, 9.125)]),
        ('L', 0, 0, [(8, 8), (8, 5.25)]),
        pivots=[(8, 8), (8, 8)],
    )
    add('alert-octagon', 'disc',
        ('B', 0, 6, [(15, 10.899494936611665), (10.899494936611665, 15), (5.100505063388335, 15), (1, 10.899494936611667), (1, 5.1005050633883355), (5.100505063388331, 1), (10.899494936611667, 1), (15, 5.10050506338833)]),
        *bang(4.5, 8.5, 11.25, 1),
    )
    add('shield-alert', 'upright', ('V', 0, 0, shield_line()), *bang(4.75, 7.75, 10.5, 1))
    add('status-online', 'disc',
        ('E', 0, 0, [(8, 8), (7, 7), (-pi / 2, 2 * pi)]),
        ('K', 1, 0, [(8, 8), (3.5, 0)]),
    )
    add('status-offline', 'disc', RING, SLASH)
    # Communication
    # People: a solid head over open shoulders. A ring for a head is a second
    # circle at the size of the stroke.
    add('user', 'upright', *person(8, 2.75, 2.75, 13.25, nod=1))
    add('user-plus', 'upright',
        *person(5.75, 2.25, 1.75, 9.75, base=13.75, legs=1),
        ('L', 1, 0, [(10.25, 4.25), (14.25, 4.25)]),
        ('L', 1, 0, [(12.25, 2.25), (12.25, 6.25)]),
        pivots=[(8, 8), (12.25, 4.25)],
    )
    add('users', 'upright',
        *person(5.75, 2.25, 1.75, 9.75, base=13.5, legs=1, nod=1),
        ('K', 2, 0, [(11.5, 4.25), (1.75, 0)]),
        ('T', 0, 0, geo.chain(geo.circle_arc(10.5, 12, 3.75, -72, 0), geo.line((14.25, 12), (14.25, 13.5)))),
        solid=(*person(5.75, 2.25, 1.75, 9.75, base=13.5, legs=1, nod=1), ('K', 2, 0, [(11.5, 4.25), (1.75, 0)]),
               *plates(0, ease(cut(_bust(10.5, 12, 4.5, 14.25), grow(_bust(5.75, 12.5, 4.75, 18))), .75))), soft=True)
    # The letter is a bowl and a straight stem on its side. The stem turns in a half circle and runs on as the ring round it.
    add('at-sign', 'disc',
        ('U', 0, 0, geo.circle_arc(8, 8, 3, 0, 360)),
        ('U', 0, 0, geo.chain(geo.line((11, 5), (11, 8.75)), geo.circle_arc(12.75, 8.75, 1.75, 180, 0), geo.line((14.5, 8.75), (14.5, 8)),
                              geo.circle_arc(8, 8, 6.5, 0, -304))), soft=True)
    add('chat', 'tray', BUBBLE_SHELL, pivots=[(1.6, 14.4)])
    add('message-square', 'tray',
        # Two equal flanks at 45 degrees: a tail nearer to the corner left a hump between the two.
        ('V', 0, 0, geo.fillet_chain([(1, 1), (15, 1), (15, 12.5), (10.5, 12.5), (8, 15), (5.5, 12.5), (1, 12.5)],
                                     [3, 3, 3, 1.25, 0.75, 1.25, 3], closed=True)), pivots=[(8, 14.25)])
    # The flap runs from wall to wall. Solid, it is a plate of its own.
    add('mail', 'tray',
        envelope(),
        ('Q', 1, 0, geo.fillet_chain([(2, 5.25), (8, 8.75), (14, 5.25)], [0, 1.5, 0])),
        pivots=[(8, 8), (8, 5.25)],
    )
    # A letter tray seen from the front: it leans in towards the top, its base is
    # full, and the lip runs into both walls as one soft wave.
    # The tray of the reference: tight shoulders, walls that open downwards into
    # a full base, and a lip that crosses from wall to wall in one soft wave.
    # In the outline the lip is an axis, so it reaches the leaning walls at every pen.
    tray = ('B', 0, (11, .5), [(3.25, 1.5), (12.75, 1.5), (15, 14.5), (1, 14.5)])
    lip, seam = (geo.fillet_chain([(x, 8.25), (5, 8.25), (6.375, 9.875), (9.625, 9.875), (11, 8.25), (16-x, 8.25)],
                                  [0, 1.75, 1.5, 1.5, 1.75, 0]) for x in (2.5, 2.75))
    letter = ('S', 1, 0, [(5.75, 5.25), (10.25, 5.25)])
    add('inbox', 'square', tray, ('T', 0, 0, lip), letter, hidden=(1,),
        solid=(tray, ('Q', 0, 0, seam), ('G', 1, 0, letter[3])))
    add('archive', 'tray', *_archive(), solid=(*_archive_solid(), ('G', 0, 0, [(6.75, 10.5), (9.25, 10.5)])))
    add('bell', 'upright', BELL, *CLAPPER, pivots=[(8, 1.75)] * 2)
    # The bell itself, with the strike over it. Its right foot runs into the strike and closes a small corner there. Open
    # lines that end free of it are airier, and were another bell: the foot was seen to change as the strike was drawn.
    add('bell-off', 'upright', BELL, *CLAPPER, ('X', 2, *SLASH[2:]),
        pivots=[(8, 1.75), (8, 12.5), (8, 8)])
    # It turns in the hand, about the middle of its grip.
    add('phone', 'square', ('V', 0, 0, handset()), pivots=[(7, 9)])
    # The solid has no white to keep in its grip, so that is thinner there and its ears are broader.
    add('phone-down', 'strip', ('V', 0, 0, _phone_down(4, 11.5, 1.75, 1.25, 2)), pivots=[(8, 6)],
        solid=(('P', 0, 0, _phone_down(3.75, 10.75, 2.25, 1.75, 1.75)),))
    # The outline of the camera itself goes round and comes back to where it began, with the lens inside.
    head, eye = ('S', 0, 0, geo.arrowhead((2.25, 11.75), 180, 2.25)), ('K', 1, 0, [(8.25, 7.25), (1.75, 0)])
    body = poly([(1, 2.75), (4.75, 2.75), (6.25, 1.25), (9.75, 1.25), (11.25, 2.75), (15, 2.75), (15, 12.5), (1, 12.5)], [2.25, 1.25, 1.25, 1.25, 1.25, 2.25, 2.25, 0])
    # The floor runs out of the body as the shaft of the arrow, with a round where they meet.
    body = ease(cut(body, box(-4, 7.75, 6.25, 11, [0, 2, .75, 0]), box(-5, 9, 3.15, 20, 0)), .5)
    add('camera-switch', 'square',
        # The floor is the arrow. It starts at the edge, so the head has long arms and the lens has air all round.
        ('U', 0, 0, geo.fillet_chain([(1.75, 6.75), (1.75, 3.375), (5, 3.375), (6.375, 2), (9.625, 2), (11, 3.375), (14.25, 3.375), (14.25, 11.75), (3.15, 11.75)],
                                     [0, 2, 1.25, 1.25, 1.25, 1.25, 2, 2, 0])),
        head, eye,
        pivots=[(8, 8), (8.25, 7.25)],
        solid=(*plates(0, cut(body, disc(8.25, 7.25, 1.5))), *plates(1), head),
    )
    add('video', 'strip',
        # The lens is a wedge, clearly lower than the body and narrow where it leaves it: as high as the body it was a second box, with level sides a slab.
        ('B', 0, 9, [(1, 3.5), (10, 3.5), (10, 12.5), (1, 12.5)]),
        ('U', 1, 0, geo.fillet_chain([(9.5, 6.75), (14.25, 4.75), (14.25, 11.25), (9.5, 9.25)], [0, 0.75, 0.75, 0])),
        pivots=[(5.5, 8), (9.5, 8)],
        solid=(('B', 0, 9, [(1, 3.5), (10, 3.5), (10, 12.5), (1, 12.5)]),
               ('P', 1, 0, geo.clockwise_shell(geo.fillet_chain([(11, 6.25), (15, 4), (15, 12), (11, 9.75)], [0.5, 1, 1, 0.5], True)))),
    )
    # A narrower bell, so that each mark is a real arc about its dome and has a unit of air on it at the heavy pen too.
    add('bell-ring', 'upright', ('V', 0, 0, bell(4, 5.5, 7.5, 6)), *CLAPPER,
        ('E', 2, 0, [(8, 5.25), (7, 7), (radians(184), radians(30))]),
        ('E', 3, 0, [(8, 5.25), (7, 7), (radians(-34), radians(30))]),
        pivots=[(8, 1.75)] * 4,
    )
    add('mail-open', 'tray',
        ('B', 0, 8, [(1, 6), (8, 1), (15, 6), (15, 14.5), (1, 14.5)]),
        ('Q', 1, 0, geo.fillet_chain([(2.3, 8), (8, 10.75), (13.7, 8)], [0, 1.5, 0])),
    )
    add('chat-plus', 'tray',
        BUBBLE_SHELL,
        ('G', 1, 0, [(6, 6.875), (10, 6.875)]),
        ('G', 1, 0, [(8, 4.875), (8, 8.875)]),
        pivots=[(8, 8), (8, 6.875)],
    )
    # The strike runs from corner to corner of the bubble. Joined to it there it closed the upper half to a D, so here the lines stop short
    # of it on both sides, and the right wall ends straight. It is a little longer than elsewhere, to stand clear at both ends.
    across, far_half = ('X', 0, SLASH[2], [(1.75, 1.75), (14.25, 14.25)]), poly([(0, 0), (16, 0), (16, 16)], 0)
    add('chat-off', 'tray', *rails(0, yielding(CHAT.shape(), far_half)), ('U', 0, 0, geo.fillet_chain([(5.5, 1.75), (14.25, 1.75), (14.25, 10.5)], 2.5)), across,
        solid=(BUBBLE_SHELL, across))
    add('message-circle', 'disc', ('V', 0, 0, _chat_round()), pivots=[(2, 14)])
    add('message-dots', 'tray',
        BUBBLE_SHELL,
        # They keep their size at every pen: grown with a heavy one they ran into each other and into the wall.
        *[(kind, i, HOLDS, pts) for i, x in ((1, 4.75), (2, 8), (3, 11.25)) for kind, _, _, pts in plates(i, disc(x, 6.875, 1))],
    )
    # A portrait: the same bust held inside a frame, its shoulders ending in the wall.
    add('circle-user', 'disc', RING,
        ('K', 1, 0, [(8, 6), (2.25, 0)]),
        ('U', 0, 0, geo.circle_arc(8, 15, 4.5, 212, 328)),
        pivots=[(8, 8), (8, 6)],
        solid=(RING, ('K', 1, 0, [(8, 5.5), (2.25, 0)]), ('Q', 0, 0, _bust_hole())), turned=[(8, 13)])
    # The shoulders come down upright, well inside the round corners: with an arc that ran out in them there was a wedge on each side.
    add('square-user', 'square',
        ('B', 0, 13, [(1.5, 1.5), (14.5, 1.5), (14.5, 14.5), (1.5, 14.5)]),
        ('K', 1, 0, [(8, 6.25), (2, 0)]),
        ('U', 0, 0, geo.chain(geo.line((5.25, 13.75), (5.25, 13)), geo.circle_arc(8, 13, 2.75, 180, 360), geo.line((10.75, 13), (10.75, 13.75)))),
        pivots=[(8, 8), (8, 6.25)],
        solid=(('B', 0, 13, [(1.5, 1.5), (14.5, 1.5), (14.5, 14.5), (1.5, 14.5)]),
               ('K', 1, 0, [(8, 6), (2, 0)]),
               ('Q', 0, 0, geo.chain(geo.circle_arc(8, 13, 3.75, 180, 360), geo.line((11.75, 13), (4.25, 13)), closed=True))), turned=[(8, 12.5)])
    # The ring opens where the plus stands, as the square does for its own. The eyes are lower and nearer to each other than those of `smile`,
    # so that the face stays in the middle and the plus has air.
    eyes, grin, more = [(6.25, 7), (9.75, 7)], geo.circle_arc(8, 8.5, 2.5, 35, 145), [('L', 1, 0, [(11.25, 3.25), (14.25, 3.25)]), ('L', 1, 0, [(12.75, 1.75), (12.75, 4.75)])]
    face = ease(cut(disc(8, 8, 7), disc(12.75, 3.25, 3)), .5)
    add('smile-plus', 'disc',
        ('E', 0, 0, [(8, 8), (7, 7), (radians(8), radians(254))]),
        *[('K', 0, 0, [eye, (1, 0)]) for eye in eyes],
        ('U', 0, 0, grin),
        *more,
        pivots=[(8, 8), (12.75, 3.25)],
        solid=(*plates(0, cut(face, *[disc(*eye, 1) for eye in eyes], ribbon(grin, PEN))), *more),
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
