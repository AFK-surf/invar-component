"""What reaches one and what one answers: calendars, letters, bells and clocks with their marks, then bubbles, calls and replies."""
from math import asin, degrees, radians, sqrt

from icon_bodies import (BUBBLE_SHELL, CHAT, CORNER, arrow, bang, calendar, cross, dot, hours, minus, open_frame, plus, seat,
                         sparkle, tick)
from icon_cut import (PEN, apart, area, bar, box, cut, disc, ease, grow, join, pen, plates, poly, rail, rails, ribbon, round_,
                      shell, solid)
from icon_geom import arrowhead, belt, chain, circle_arc, fillet_chain, line, polar, valley
from icon_parts import star, steady, yielding
from icon_quality import HOLDS
from icon_shards.shard_b_agent_state_comm import CLAPPER, handset


# The bell as it is seen. The wall of `bell` is a closed line that is fitted into its box, which makes its lip fuller than its
# record says. A wall that opens is not fitted, so it is drawn from the lip that is seen, or a dot would make it another bell.
_right = [(19, 6, -6), (13, 10.5, 1.5)]
OPEN_BELL = belt((8, 6, 5), *_right, *[(16-x, y, r) for x, y, r in reversed(_right)])


BOW = degrees(asin(1.25/3.25))     # where shoulders of three units a side end on their circle


def zed(kind, part, x, y, w, h):
    """The sleeper's letter, `w` and `h` from its middle to the axis of its strokes. A round corner draws in, a round end does not,
    so the ends stop short, and both strokes stand on one line at either side."""
    return kind, part, 0, fillet_chain([(x-w+.3, y-h), (x+w, y-h), (x-w, y+h), (x+w-.3, y+h)], .25)


def letter(add, name, frame, crease, slit, mark, *room, turn=CORNER, side=11, corners=(1.25, 1.25, .25, 2.75), into=1):
    """An envelope with a mark over one corner. `crease` is how high the flap begins at the wall and how low it hangs. Filled,
    that is the slit between two plates, which has heights of its own, so that no plate gets thin beside the mark. `into` is how far into the
    right wall the flap runs: to its axis where that wall ends there too."""
    left, up, right, base = frame
    tools = room or [seat(mark)]

    def fold(rim, low, near, far):
        a, b = (rim-(out-1)*(low-rim)/((right-left)/2-1) for out in (near, far))
        return fillet_chain([(left+2-near, a), ((left+right)/2, low), (right-2+far, b)], [0, 1.5, 0])
    # An axis from wall to wall, as the lip of `inbox` is. So no mark moves the seat, and the letter stands where its sisters stand.
    plate = cut(box(left, up, right, base, list(corners)), *[grow(t) for t in tools], ribbon(fold(*slit, 3, 3)))
    add(name, 'tray', *open_frame([(left, up), (right, up), (right, base), (left, base)], side, *tools), ('T', 0, 0, fold(*crease, 1, into)), *mark,
        pivots=[(8, 8), turn], solid=(*plates(0, *apart(ease(plate, .5))), *mark))


def dates(add):
    cross = join(bar((5.6, 7.35), (10.4, 12.15), PEN), bar((5.6, 12.15), (10.4, 7.35), PEN))
    calendar(add, 'calendar-x', ease(cross))
    # A span that runs into the next week.
    calendar(add, 'calendar-range', join(bar((6.5, 8.25), (11.5, 8.25), PEN), bar((4.5, 11.25), (9.5, 11.25), PEN)))
    clock = disc(10.75, 10.75, 4.25)
    # The band is that of the others and makes way for the dial from below: ended above it, it was the peak of a cap. The dial is half a unit
    # wider than `hours` has, and its ring an open line, which grows to both sides: a bold pen left no white round the hands.
    x = y = 10.75
    dial, hands = disc(x, y, 4.5), hours(x, y)[1:]

    def band(foot, r):
        tip, root = (13.75, y-sqrt(6.25**2-(13.75-x)**2), .75), (x-sqrt(6**2-(y-foot+.5)**2), foot-.5, .5)
        return round_((1.5+r, 3+r, r), (12.25, 5.25, 2.25), tip, (x, y, -5.5), root, (1.75, foot-.25, .25))
    # Both pegs are one line, which runs from the one to the other inside the band. It keeps its size under a thin pen, for no wall
    # stands beside it on the right.
    pegs = 'L', 0, 0, [(5.25, 1.75), (5.25, 4), (10.75, 4), (10.75, 1.75)]
    sheet = ease(cut(box(1.5, 6.75, 11, 15, [.25, .25, .25, 2.75]), grow(dial)), .75)
    add('calendar-clock', 'square', *open_frame([(1.5, 3), (14.5, 3), (14.5, 15), (1.5, 15)], 11, grow(dial, .125)), ('P', 0, HOLDS, rail(band(6, 2.75)[0], True)), pegs,
        ('U', 0, 0, circle_arc(x, y, 3.75, -90, 270)), *hands, pivots=[(8, 8), (x, y)],
        solid=(*plates(0, band(5.75, 2.25), sheet), pegs, ('C', 0, 0, [(x, y), (4.5, 0)]), *hands))

    small, crease, slit = (1, 1.5, 14.5, 12), (4.25, 7.5), (4, 7)
    # A round bite that runs out level to the right: round there too, it left a spur on the wall.
    level = lambda x, y, r: round_((x, y, r), (20, y, r))
    letter(add, 'mail-plus', small, crease, slit, plus(*CORNER), level(*CORNER, 2.75))
    letter(add, 'mail-check', small, crease, slit, tick(11.875, 12.25), level(11.5, 12.25, 2.75))
    # The bar lies half a unit under the letter. At the height of the plus it was the foot of the letter, broken off.
    letter(add, 'mail-minus', small, crease, slit, minus(12.25, 13.25), level(12, 12.75, 2.5), turn=(12.25, 13.25))
    # The flap is flatter and the letter higher, so that the flap stays whole over the clock.
    letter(add, 'mail-clock', (1, 1, 14.5, 11.5), (3.25, 5.5), (3.25, 4.75), hours(10.75, 10.75), clock, turn=(10.75, 10.75))
    # The letter is `mail` itself, lower down: so the wall under the dot ends where the flap does, and the two close the pocket in one corner.
    # The slit is a little lower, so that the dot bites the flap and not the pocket. The bite runs out level: round, it left a horn.
    letter(add, 'mail-dot', (1, 4, 15, 15), (6.25, 9.75), (7.75, 10.75), dot(13.25, 2.75, 1.75), level(13.25, 2.75, 1.75), turn=(13.25, 2.75),
           side=12, corners=(2.75, 2.75, 3, 3), into=1.25)

    # A round bite for both: what is left of the right wall is long enough to be the side of a bell. The box of a plus took all but a hook.
    # The plus is a small one, or it takes the shoulder. The lines stop a quarter further off, so that a heavy pen has a unit of air too.
    # The dot is pinned to the bell and swings with it, so the air between them stays as it is.
    dome = solid(OPEN_BELL)
    for name, tongue, sign, bite, hinge in (('bell-dot', 1, dot(12.5, 2.75, 1.75, 0), disc(12.5, 2.75, 1.75), (8, 1.75)),
                                            ('bell-plus', 0, plus(12.75, 3.25, 1.5), disc(12.75, 3.25, 2.25), (12.75, 3.25))):
        clapper = [(kind, tongue, *rest) for kind, _, *rest in CLAPPER]
        add(name, 'upright', *rails(0, yielding(dome, grow(bite, .25))), *clapper, *sign, pivots=[(8, 1.75), hinge],
            solid=(*plates(0, ease(cut(dome, grow(bite)), .75)), *clapper, *sign))

    # The hour hand points away from the mark, or the two would part the solid between them. The tick stands over the lower right, and what
    # it takes out of the solid is round.
    face, slow = disc(8, 8, 7), [('G', 0, 0, [(8, 8), (6.05, 9.125)]), ('G', 0, 0, [(8, 8), (8, 4.5)])]
    hands = join(bar((8, 3.75), (8, 8.75), PEN), bar((8.65, 7.625), (5.4, 9.5), PEN))
    mark = tick(12.25, 12.5)
    add('clock-check', 'disc', ('E', 0, 0, [(8, 8), (7, 7), (radians(94), radians(263))]), *slow, *mark, pivots=[(8, 8), CORNER],
        solid=(*plates(0, cut(ease(cut(face, grow(disc(12.625, 12.75, 3.5))), .75), ease(hands))), *mark))
    # A mark as narrow as the pen was a crumb in that corner, and a clock with its side cut off for it no clock. It stands beside a whole
    # one, as high as that is.
    hub = 6.75, 8
    add('clock-alert', 'disc', ('C', 0, 0, [hub, (5.75, 0)]), ('G', 0, 0, [hub, polar(*hub, 2, 150)]), ('G', 0, 0, [hub, (6.75, 5.5)]),
        ('G', 0, 0, [hub, (6.75, 7.95)]), *bang(3, 9.5, 12.75, 1, 14.25), pivots=[hub, (14.25, 8)])

    # The body of `alarm-clock` with the letter of `sleep` in the place of its hands: a ring alone would be a letter in a circle.
    dial, lugs = disc(8, 9, 6), [('L', 0, 0, [(1.75, 4), (4, 1.75)]), ('L', 0, 0, [(14.25, 4), (12, 1.75)])]
    add('snooze', 'square', *shell(0, dial), zed('Q', 1, 8, 9, 1.75, 2), *lugs, pivots=[(8, 9), (8, 9)])
    # The moon of the set as it is. Its hollow has the room.
    moon = 'M', 0, 0, [(8.5, 7.5), (6.75, 6.75), (0.2617993877991494, 4.1887902047863905),
                      (13.273, 2.727), (6.75, 6.75), (3.4033920413889427, -2.0943951023931953)]
    add('sleep', 'disc', moon, zed('U', 1, 12.5, 3.75, 1.75, 2), pivots=[(8, 8), (12.5, 3.75)])

    # The tray of `inbox`, and of the one behind it only the edge that is seen: a whole second tray was the lid of a pot, two lips in one a
    # chest of drawers.
    tray, behind = ('B', 0, (11, .5), [(2.75, 4), (13.25, 4), (15, 14.5), (1, 14.5)]), pen((4.25, 1.75), (11.75, 1.75))
    lip = fillet_chain([(2.5, 9.25), (5, 9.25), (6.25, 10.75), (9.75, 10.75), (11, 9.25), (13.5, 9.25)], [0, 1.5, 1.25, 1.25, 1.5, 0])
    add('inboxes', 'square', tray, ('T', 0, 0, lip), behind, solid=(tray, ('Q', 0, 0, lip), behind))

    # A cleft and not a lobe at each of the four sides, where a ring is straight, and as deep as the pen allows: so it is no `check-circle`
    # at 12 px.
    lobes = [(*polar(8, 8, 5.5, a-22.5), 1.75) for a in range(-90, 270, 45)]
    clefts = [(*valley(a[:2], 1.75, b[:2], 1.75, 2.5, -1), -2.5) for a, b in zip(lobes, lobes[1:]+lobes[:1])]
    add('badge-check', 'disc', ('V', 0, 0, belt(*[wheel for pair in zip(lobes, clefts) for wheel in pair])),
        ('G', 1, 0, [(5.375, 8.125), (7.25, 9.875), (10.375, 6.375)]))


def bubble(x0, y0, x1, y1, tail, r):
    """The speech bubble at another size, its tail as steep as on the large one."""
    return solid(fillet_chain([(x0, y0), (x1, y0), (x1, y1), (x0+1.6*(tail-y1), y1), (x0, tail)], [r, r, r, 1, .75], closed=True))


def talk(add):
    speech = CHAT.shape()
    CHAT.holds(add, 'chat-check', *tick(*CHAT.middle))
    # Over the corner and not in the middle, where it would be the star of a review.
    # The walls end beside the arms of the sparkle and not beside a disc round it, and the bite in the solid is round, so most of the bubble is left.
    add('chat-sparkle', 'tray', *rails(0, yielding(speech, grow(sparkle(), .25))), *steady(1, sparkle()), pivots=[(2, 14), (12.25, 3.75)],
        solid=(*plates(0, ease(cut(speech, disc(12.25, 3.75, 3.75)), .75)), *steady(1, sparkle())))
    # A mass on the bubble like the dots of `message-dots`: solid, it is a hole that keeps its size at every pen.
    add('message-star', 'tray', BUBBLE_SHELL, *steady(1, star(8, 7.125, 3.75, .5, corner=.5)), pivots=[(2, 14), (8, 7.125)])
    said = [('G', i, 0, [(x, 6.75-h), (x, 6.75+h)]) for i, x, h in ((1, 4.75, 1), (2, 8, 2.25), (3, 11.25, 1.5))]
    add('message-voice', 'tray', BUBBLE_SHELL, *said)
    # A message hung from another by an elbow is `workflow`, and with a tail to it a paint roller. Two rows in the bubble are neither.
    # They are a little nearer to each other than to the wall, so they are one text, and both lie on whole rows of pixels.
    add('thread', 'tray', BUBBLE_SHELL, ('G', 1, 0, [(4.75, 5.25), (11.25, 5.25)]), ('G', 2, 0, [(4.75, 8.25), (8.25, 8.25)]))
    # Only the front one has a tail: a second one is a crumb beside the first. Both ends of the back one are a whole quarter of a circle.
    front, back = bubble(1, 5.25, 10.75, 12.75, 15, 2.5), box(4.5, 1, 15, 10.5, 2.5)
    add('chats', 'square', *rails(0, yielding(back, front)), *shell(0, front), seated=True, solid=plates(0, ease(cut(back, grow(front)), .5), front))

    # A round label with one side come off its backing. No face: with one it is a smile that lost a cheek.
    # Built about the diagonal, so both ends of the fold are alike. Line and slit lie on rows of pixels.
    label = cut(disc(8, 8, 7), poly([(18.25, 6.25), (18, 18), (6.25, 18.25)], 0))
    peel = lambda at, end: fillet_chain([(at, end), (at, at), (end, at)], [2.5])
    page = max(apart(ease(cut(label, ribbon(peel(8.5, 19))), .5)), key=lambda s: area(s[0]))
    add('sticker', 'disc', *shell(0, ease(label, 3)), ('Q', 0, 0, peel(8.25, 14.25)), solid=plates(0, page, poly([(9, 9), (15.5, 9), (9, 15.5)], [2, .5, .5])))

    # What a call does stands in the far corner of the hollow: nearer to the ear it is one grey patch with it at 12 px.
    receiver, call, ear = ('V', 0, 0, handset()), (12, 4), (9.125, 6.875)
    add('phone-call', 'square', receiver, *[('U', i, 0, circle_arc(*ear, r, -80, -10)) for i, r in ((1, 2.5), (2, 5.25))],
        pivots=[(8, 8), ear, ear])
    for name, way in (('phone-incoming', 135), ('phone-outgoing', -45)):
        add(name, 'square', receiver, *arrow(12.125, 3.875, way, 2.125*2**.5, 2.75), pivots=[(8, 8), (12.125, 3.875)])
    add('phone-missed', 'square', receiver, *cross(*call, 2), pivots=[(8, 8), call])
    add('dial-pad', 'narrow', *[ink for y in (2, 6, 10) for x in (4, 8, 12) for ink in dot(x, y, 1.25, 0)], *dot(8, 14, 1.25, 0))

    # The line of `reply`, with two smaller heads two units apart. It runs straight until it is out of the second one: a bend that
    # begins in the mouth goes along with the lower arm, and the two are a claw.
    add('reply-all', 'tray', *[('S', i, 0, arrowhead((x, 5.75), 180, 3)) for i, x in enumerate((1.75, 6.75))],
        ('U', 1, 0, chain(line((7.65, 5.75), (10, 5.75)), circle_arc(10, 10, 4.25, -90, 0), line((14.25, 10), (14.25, 13.5)))))
    # `reply` in a mirror.
    add('forward', 'tray', ('L', 0, 0, arrowhead((14.25, 5.75), 0, 3.25)),
        ('T', 0, 0, chain(line((13.35, 5.75), (7.25, 5.75)), circle_arc(7.25, 11.25, 5.5, -90, -180), line((1.75, 11.25), (1.75, 13.5)))))

    # A head and open shoulders, as everywhere in the set: with a solid bust it was the one black thing in a thin frame.
    x, slides, head = 11.25, box(1, 2, 15, 14, 2.5), disc(11.25, 7.75, 1.75)
    speaker = *dot(x, 7.75, 1.75), ('F', 1, 0, circle_arc(x, 14.5, 3.25, 180+BOW, 360-BOW))
    room = box(x, 7.75, 18, 18, 0), box(7.25, 10.5, 18, 18, 1.5)
    # Solid, the slide leaves the speaker an arch, straight at the side and round over the head. Cut along the figure it had a thorn
    # at the neck, and along a slanting line it was a torn sail.
    add('presenter-view', 'tray', *rails(0, yielding(slides, head, *room)), *speaker, pivots=[(8, 8), (x, 14)],
        solid=(*plates(0, ease(cut(slides, box(6.5, 5, 20, 20, 3.5)), .75)), *speaker))


def draw(add):
    dates(add)
    talk(add)
