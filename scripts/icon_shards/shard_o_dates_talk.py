"""What reaches one and what one answers: calendars, letters, bells and clocks with their marks, then bubbles, calls and replies."""
from math import asin, degrees, radians

from icon_bodies import (BUBBLE_SHELL, CHAT, CLAPPER, CORNER, arrow, bang, calendar, cross, dot, hours, minus, open_frame,
                         phone_line, plus, seat, sparkle, tick)
from icon_cut import PEN, apart, bar, box, cut, disc, ease, grow, join, plates, poly, rail, rails, ribbon, round_, shell, solid
from icon_geom import arrowhead, belt, chain, circle_arc, fillet_chain, line, polar, valley
from icon_parts import star, yielding
from icon_quality import HOLDS


# The bell as it is seen. The wall of `bell` is a closed line that is fitted into its box, which makes its lip fuller than its
# record says. A wall that opens is not fitted, so it is drawn from the lip that is seen, or a dot would make it another bell.
_right = [(14.25, 7.4, -1.5), (12.4, 10.15, 1.75)]
OPEN_BELL = belt((8, 5.75, 4.75), *_right, *[(16-x, y, r) for x, y, r in reversed(_right)])


BOW = degrees(asin(1.25/3.25))     # where shoulders of three units a side end on their circle


def zed(kind, part, x, y, w, h):
    """The sleeper's letter, `w` and `h` from its middle to the axis of its strokes."""
    return kind, part, 0, fillet_chain([(x-w, y-h), (x+w, y-h), (x-w, y+h), (x+w, y+h)], .25)


def letter(add, name, frame, crease, slit, mark, *room, turn=CORNER, side=11, corners=(1.25, 1.25, .25, 2.75)):
    """An envelope with a mark over one corner. `crease` is how high the flap begins at the wall and how low it hangs. Filled,
    that is the slit between two plates, which has heights of its own, so that no plate gets thin beside the mark."""
    left, up, right, base = frame
    tools = room or [seat(mark)]

    def fold(rim, low, out):
        rim -= (out-1)*(low-rim)/((right-left)/2-1)
        return fillet_chain([(left+2-out, rim), ((left+right)/2, low), (right-2+out, rim)], [0, 1.5, 0])
    # An axis from wall to wall, as the lip of `inbox` is. So no mark moves the seat, and the letter stands where its sisters stand.
    plate = cut(box(left, up, right, base, list(corners)), *[grow(t) for t in tools], ribbon(fold(*slit, 3)))
    add(name, 'tray', *open_frame([(left, up), (right, up), (right, base), (left, base)], side, *tools), ('T', 0, 0, fold(*crease, 1)), *mark,
        pivots=[(8, 8), turn], solid=(*plates(0, *apart(ease(plate, .5))), *mark))


def dates(add):
    cross = join(bar((5.72, 7.47), (10.28, 12.03), PEN), bar((5.72, 12.03), (10.28, 7.47), PEN))
    calendar(add, 'calendar-x', ease(cross))
    # A span that runs into the next week.
    calendar(add, 'calendar-range', join(bar((6.5, 8.25), (11.5, 8.25), PEN), bar((4.5, 11.25), (9.5, 11.25), PEN)))
    clock = disc(10.75, 10.75, 4.25)
    page, band = [(1.5, 2.5), (14.5, 2.5), (14.5, 15), (1.5, 15)], box(1.5, 2.5, 14.5, 5.5, [2.75, 2.75, .25, .25])
    # Both pegs are one line, which runs from the one to the other inside the band. No wall stands beside the band on the right,
    # so it keeps its size under a thin pen, or the end of the upper wall would look out over it.
    pegs = 'L', 0, 0, [(5.25, 1.75), (5.25, 3.75), (10.75, 3.75), (10.75, 1.75)]
    head, sheet = box(1.5, 2.5, 14.5, 5.25, [2.25, 2.25, .25, .25]), cut(box(1.5, 6.25, 11, 15, [.25, .25, .25, 2.75]), grow(clock))
    add('calendar-clock', 'square', *open_frame(page, 11, clock), ('P', 0, HOLDS, rail(band[0], True)), pegs, *hours(10.75, 10.75),
        pivots=[(8, 8), (10.75, 10.75)],
        solid=(*plates(0, head, ease(sheet, .5)), pegs, *hours(10.75, 10.75)))

    small, crease, slit = (1, 1.5, 14.5, 12), (4.25, 7.5), (4, 7)
    letter(add, 'mail-plus', small, crease, slit, plus(*CORNER))
    letter(add, 'mail-check', small, crease, slit, tick(*CORNER))
    # The bar stands on the foot of its sisters' marks, a whole line under the letter. At their height it was the foot of the letter, broken off.
    letter(add, 'mail-minus', small, crease, slit, minus(12.25, 13.75), box(9.25, 11, 18, 20), turn=(12.25, 13.75))
    # The flap is flatter and the letter higher, so that the flap stays whole over the clock.
    letter(add, 'mail-clock', (1, 1, 14.5, 11.5), (3.25, 5.5), (3.25, 4.75), hours(10.75, 10.75), clock, turn=(10.75, 10.75))
    # The letter is `mail` itself, a unit lower: so the flap reaches the wall under the dot, and the two close the pocket. Cropped before the
    # dot it was a loose end. The slit is a little lower, so that the dot bites the flap and not the pocket.
    letter(add, 'mail-dot', (1, 3.5, 15, 14.5), (6.25, 9.75), (7.5, 10.5), dot(13.25, 2.75, 1.75), turn=(13.25, 2.75),
           side=12, corners=(2.75, 2.75, 3, 3))

    # A round bite for both: what is left of the right wall is long enough to be the side of a bell. The box of a plus took all but a hook.
    # The dot is pinned to the bell and swings with it, so the air between them stays as it is.
    for name, x, tongue, sign, bite, hinge in (('bell-dot', 8, 1, dot(12.5, 2.75, 1.75, 0), disc(12.5, 2.75, 1.75), (8, 1.75)),
                                               ('bell-plus', 7, 0, plus(12.75, 3.25), disc(12.75, 3.25, 2.75), (12.75, 3.25))):
        dome, tongue = solid([(u+x-8, v) for u, v in OPEN_BELL]), ('E', tongue, 0, [(x, 11.25), *CLAPPER[3][1:]])
        add(name, 'upright', *rails(0, yielding(dome, bite)), tongue, *sign, pivots=[(x, 1.75), hinge],
            solid=(*plates(0, ease(cut(dome, grow(bite)), .5)), tongue, *sign))

    # The hour hand points away from the mark, or the two would part the solid between them. The tick stands over the lower right. A mark as
    # narrow as the pen was a crumb of the ring there: it stands beside the clock at its full height, and the ring is open for it.
    face, slow = disc(8, 8, 7), [('G', 0, 0, [(8, 8), (6.05, 9.125)]), ('G', 0, 0, [(8, 8), (8, 4.5)])]
    hands = join(bar((8, 3.75), (8, 8.75), PEN), bar((8.65, 7.625), (5.4, 9.5), PEN))
    for name, mark, hinge, room, start, end in (('clock-check', tick(11.875, 12.25), CORNER, disc(12.25, 12.5, 3.5), 97, 357),
                                                ('clock-alert', bang(4, 9.25, 12.25, 1, 14.25), (14.25, 8), box(13.25, -2, 18, 18, 0), 55, 305)):
        add(name, 'disc', ('E', 0, 0, [(8, 8), (7, 7), (radians(start), radians(end-start))]), *slow, *mark, pivots=[(8, 8), hinge],
            solid=(*plates(0, cut(ease(cut(face, grow(room)), .5), ease(hands))), *mark))

    # The body of `alarm-clock` with the letter of `sleep` in the place of its hands: a ring alone would be a letter in a circle.
    dial, lugs = disc(8, 8.75, 6.25), [('L', 0, 0, [(1.75, 4), (4, 1.75)]), ('L', 0, 0, [(14.25, 4), (12, 1.75)])]
    add('snooze', 'square', *shell(0, dial), zed('Q', 1, 8, 8.75, 1.75, 2), *lugs, pivots=[(8, 8.75), (8, 8.75)])
    # The moon of the set as it is. Its hollow has the room.
    moon = 'M', 0, 0, [(8.5, 7.5), (6.75, 6.75), (0.2617993877991494, 4.1887902047863905),
                      (13.273, 2.727), (6.75, 6.75), (3.4033920413889427, -2.0943951023931953)]
    add('sleep', 'disc', moon, zed('U', 1, 12, 4, 1.75, 2), pivots=[(8, 8), (12, 4)])

    # The tray of `inbox` with two lips in it: a second tray behind the first was the lid of a pot.
    tray = 'B', 0, (14, .5), [(3.25, 1.5), (12.75, 1.5), (15, 14.5), (1, 14.5)]
    lips = [fillet_chain([(x, y), (5.125, y), (6.375, y+1.25), (9.625, y+1.25), (10.875, y), (16-x, y)], [0, 1.5, 1.25, 1.25, 1.5, 0])
            for x, y in ((3.25, 5.75), (2.5, 9.75))]
    add('inboxes', 'square', tray, *[('T', 0, 0, lip) for lip in lips], solid=(tray, *[('Q', 0, 0, lip) for lip in lips]))

    # A cleft and not a lobe at each of the four sides, where a ring is straight, and as deep as the pen allows: so it is no `check-circle`
    # at 12 px.
    lobes = [(*polar(8, 8, 5.25, a-22.5), 2) for a in range(-90, 270, 45)]
    clefts = [(*valley(a[:2], 2, b[:2], 2, 1.25, -1), -1.25) for a, b in zip(lobes, lobes[1:]+lobes[:1])]
    add('badge-check', 'disc', ('V', 0, 0, belt(*[wheel for pair in zip(lobes, clefts) for wheel in pair])),
        ('G', 1, 0, [(5.25, 8.125), (7.25, 10), (10.625, 6.25)]))


def bubble(x0, y0, x1, y1, tail, r):
    """The speech bubble at another size, its tail as steep as on the large one."""
    return solid(fillet_chain([(x0, y0), (x1, y0), (x1, y1), (x0+1.6*(tail-y1), y1), (x0, tail)], [r, r, r, 1, .75], closed=True))


def talk(add):
    speech = CHAT.shape()
    CHAT.holds(add, 'chat-check', *tick(*CHAT.middle))
    # Over the corner and not in the middle, where it would be the star of a review.
    add('chat-sparkle', 'tray', *rails(0, yielding(speech, disc(12.25, 3.75, 2.5))), *plates(1, sparkle()), pivots=[(2, 14), (12.25, 3.75)],
        solid=(*plates(0, ease(cut(speech, box(8.25, -2, 18, 7.75, [0, 0, 0, 3.75])), .75)), *plates(1, sparkle())))
    # A mass on the bubble like the dots of `message-dots`: solid, it is a hole that keeps its size at every pen.
    add('message-star', 'tray', BUBBLE_SHELL, *plates(1, star(8, 7.125, 3.75, .5)), pivots=[(2, 14), (8, 7.125)])
    said = [('G', i, 0, [(x, 6.875-h), (x, 6.875+h)]) for i, x, h in ((1, 4.875, 1), (2, 8, 2.25), (3, 11.125, 1.5))]
    add('message-voice', 'tray', BUBBLE_SHELL, *said)
    # A message hung from another by an elbow is `workflow`, and with a tail to it a paint roller. Two rows in the bubble are neither.
    # They are a little nearer to each other than to the wall, so they are one text, and both lie on whole rows of pixels.
    add('thread', 'tray', BUBBLE_SHELL, ('G', 1, 0, [(4.75, 5.25), (11.25, 5.25)]), ('G', 2, 0, [(4.75, 8.25), (8.25, 8.25)]))
    # Only the front one has a tail: a second one is a crumb beside the first.
    front, back = bubble(1, 5.25, 11, 12.75, 15, 2.5), box(4.5, 1, 15, 10.5, 2.5)
    add('chats', 'square', *rails(0, yielding(back, front)), *shell(0, front), seated=True, solid=plates(0, ease(cut(back, grow(front)), .5), front))

    # A round label with one side come off its backing. No face: with one it is a smile that lost a cheek.
    label = cut(disc(8, 8, 7), poly([(17, 7.5), (17, 17), (7.5, 17)], 0))
    peel = lambda end: fillet_chain([(8.5, end), (8.5, 8.5), (end, 8.5)], [2.5])
    add('sticker', 'disc', *shell(0, ease(label, 1)), ('Q', 0, 0, peel(14)), solid=plates(0, *apart(ease(cut(label, ribbon(peel(18))), .5))))

    # What a call does stands in the far corner of the hollow: nearer to the ear it is one grey patch with it at 12 px.
    handset, call, ear = ('V', 0, 0, phone_line()), (12.25, 3.75), (9.25, 6.75)
    add('phone-call', 'square', handset, *[('U', i, 0, circle_arc(*ear, r, -90, 0)) for i, r in ((1, 2.25), (2, 5.25))],
        pivots=[(8, 8), ear, ear])
    for name, way in (('phone-incoming', 135), ('phone-outgoing', -45)):
        add(name, 'square', handset, *arrow(*call, way, 2.25*2**.5, 2.75), pivots=[(8, 8), call])
    add('phone-missed', 'square', handset, *cross(*call), pivots=[(8, 8), call])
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
    room = box(x, 7.75, 18, 18, 0), box(7.5, 10.5, 18, 18, 1.5)
    # Solid, the slide passes head and shoulder in one straight line and ends over them. Cut along the figure it had a thorn at the
    # neck and a splinter beside the head.
    add('presenter-view', 'tray', *rails(0, yielding(slides, head, *room)), *speaker, pivots=[(8, 8), (x, 14)],
        solid=(*plates(0, ease(cut(slides, round_((x, 7.75, 2.75), (x, 14, 4.75)), box(x, 5, 18, 18, 0)), .75)), *speaker))


def draw(add):
    dates(add)
    talk(add)
