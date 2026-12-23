"""People with a mark, faces, and what hands do."""
from math import asin, degrees, sqrt
from icon_bodies import arrow, bang, BESIDE, calendar, hours, minus, padlock, person, plus, query, small_cog
from icon_cut import apart, box, cut, disc, ease, grow, HALO, pen, plates, poly, rails, ribbon, round_, SLASH, solid, trim
from icon_geom import belt, chain, circle_arc, circle_circle_intersect, fillet_chain, line, spin, valley
from icon_parts import bead, curve, dome, drop



def small_key(x, y, part=1):
    """`key` as a mark: ring, shaft and one tooth, on the same diagonal. `x`, `y` is the middle of its ring, which is an open line that
    begins under the shaft, so that it stays a ring in the solid."""
    down = lambda d, side=0: (x+(side-d)*sqrt(.5), y+(side+d)*sqrt(.5))
    return [curve(part, circle_arc(x, y, 1.75, 135, 494)), pen(down(1.75), down(7), part=part), pen(down(5), down(5, 2.25), part=part)]


def small_card(x0, y0, x1, y1, part=1):
    """A bank card as a mark: a plate with the slit of `credit-card`. Drawn as a frame it was a window. The slit is a quarter wider than
    the air of the set and lies where it fills one row of pixels at 12 and at 16 px: a unit of it was grey, and the card a dark block."""
    return plates(part, box(x0, y0, x1, y0+1.75, [1.25, 1.25, .25, .25]), box(x0, y0+3, x1, y1, [.25, .25, 1.25, 1.25]))


def shoulders(x, top, r, foot):
    return chain(line((x-r, foot), (x-r, top+r)), circle_arc(x, top+r, r, 180, 360), line((x+r, top+r), (x+r, foot)))


CROWN, REACH = disc(6, 4, 2.5), shoulders(6, 8.75, 4.25, 14.25)
TORSO = solid(chain(shoulders(6, 8, 5, 15), line((11, 15), (1, 15)), closed=True))


def before(add, name, mark, seat, turn, plate=None):
    """The figure of `user-shield` with a sign that has a body of its own. The sign stands so far out that the shoulders come over their
    crown. `seat` is what they stand clear of, `plate` the same for the solid, where a hollow under the shoulder would end in a point."""
    add(name, 'square', *plates(0, CROWN), *rails(0, trim(REACH, grow(seat, HALO))[:1]), *mark, pivots=[(8, 8), turn],
        solid=(*plates(0, CROWN, *apart(ease(cut(TORSO, grow(plate or seat)), .5))[:1]), *mark))


def bust(floor):
    """The person of `square-user` on a lower card, whose lower wall begins at `floor`: a head and shoulders that end in the wall, and the
    holes for the solid, where the shoulders have no line round them and so are smaller."""
    head, low = (8, floor-5.25), degrees(asin(.75/3.25))
    return [bead(*head, 1.5), ('U', 0, 0, circle_arc(8, floor+1.25, 3.25, 180+low, 360-low))], [disc(8, head[1]-.25, 1.5), dome(8, floor, 3)]


def little_heart(x, y, r=2, side=9, tip=.75):
    """`heart` at a little over half its size: its lobes at height y, each side one large circle that runs into the tip."""
    left, right, foot = (x-r, y, r), (x+r, y, r), (x, y+2.5*r-tip, tip)
    flank, _ = min((circle_circle_intersect(right[:2], side-r, foot[:2], side-tip, s) for s in (1, -1)), key=lambda p: p[0][0])
    return solid(belt(left, (*valley(left[:2], r, right[:2], r, .5, -1), -.5), right, (*flank, side), foot, (2*x-flank[0], flank[1], side)))


def way(points, *radii, part=0):
    """An open line of the pen, every bend a circle of its own."""
    return 'U', part, 0, fillet_chain(points, [0, *radii, 0])


def lay(parts, angle, dx=0, dy=0):
    """Parts leant about the middle of the square, then moved."""
    return [(kind, part, side, [(x+dx, y+dy) for x, y in spin(run, angle)]) for kind, part, side, run in parts]


def palm(tops, x0, step, seam, thumb, at, foot, ball, part=0, ends=None):
    """An open hand of four lines. A finger is one stroke of the pen: with a wall on either side four of them were five walls, and grey
    at 12 px. The little finger runs on round the ball of the hand into the thumb, the other three stand free in the palm."""
    *xs, last = [x0+i*step for i in range(len(tops))]
    rim = way([thumb, (at, foot), (last, foot), (last, tops[-1])], step, ball, part=part)
    return [rim, *[pen((x, y), (x, end), part=part) for x, y, end in zip(xs, tops, ends or [seam]*3)]]


def fingers(tops, x0, step, seam, r):
    """The upper edge of the same hand as a plate: round tips, and a unit of air between them."""
    return [w for i, y in enumerate(tops) for w in ((x0+i*step, y-.75+r, r), (x0+(i+.5)*step, seam, -.5))][:-1]


def pointing(x, top, lip, thumb, deep, ball):
    """A fist with one finger up: the finger is a strip that stands in the palm as those of the open hand do, and the fist a line from the
    thumb round to its side. And its plate, where the finger is parted from the fist: without the slit the two were a thumb that says yes."""
    edge, foot, side = 13.75, 14.25, x+3
    finger = way([(x, deep), (x, top), (side, top), (side, deep)], 1.5, 1.5)
    fist = way([(x-3, thumb), (x+1, foot), (edge, foot), (edge, lip), (side, lip)], 3, ball, 2)
    body = round_((x+1.5, top+1.5, 2.25), (side+1.25, deep, -.5), (side+2.75, lip+.25, 1), (edge-2, lip+2, 2.75), (edge-ball, foot-ball, ball+.75),
                  (x+2.25, foot-3, 3.75), (x-3, thumb, .75), (x-1.25, deep, -.5))
    return [finger, fist], plates(0, body)


def draw_people(add):
    # ------------------------------------------------------------ one person and a sign
    figure = person(5.75, 2.25, 1.75, 9.75, base=14, legs=1)
    add('user-question', 'upright', *figure, *query(12.25, 3.75), pivots=[(8, 8), BESIDE])
    add('user-alert', 'upright', *figure, *bang(1.75, 5.5, 8.25, 1, 12.25), pivots=[(8, 8), BESIDE])
    dial = axle = 11.5, 11.5
    before(add, 'user-clock', hours(*dial), disc(*dial, 4.25), dial)
    before(add, 'user-lock', padlock(12, 11), box(9, 7, 20, 20, .75), (12, 11))
    # Leaning, as `key` does. Upright it was a small `passkey`.
    before(add, 'user-key', small_key(12.75, 9), round_((12.75, 9, 2.5), (20, 20, 1), (7.75, 20, .75), (7.75, 14, .75)), (12.75, 9))
    before(add, 'user-card', small_card(7.5, 9.5, 15.5, 15.25), box(7.5, 9.5, 20, 20, 1.25), (11.5, 12.25), box(7.5, 5, 20, 20, 1.25))
    before(add, 'user-settings', small_cog(*axle), disc(*axle, 4), axle)
    # Under the wide shoulders of `user` the strike runs along the right one for its whole length and was a swelling of it. A figure a
    # little narrower and to the right is struck through its breast: the head is clear of the strike, and the left arm still bends in
    # under it, so there are two shoulders to see. In the solid it is a plate in two with air on either side of the strike, and the upper
    # one stops before it is a point.
    x, r, low, k = 9.125, 4.5, 11.25, 1.75*sqrt(2)   # the right wall and the strike end in one point
    build = chain(line((x-r, 14.25), (x-r, low)), circle_arc(x, low, r, 180, 360), line((x+r, low), SLASH[3][1]))
    whole = solid(chain(shoulders(x, low-r-.75, r+.75, 15), line((x+r+.75, 15), (x-r-.75, 15)), closed=True))
    parted = apart(ease(cut(whole, poly([(-9, -9-k), (-9, k-9), (25, 25+k), (25, 25-k)], 0), box(12, 11, 20, 14, 0)), .5))
    add('user-off', 'square', bead(x, 2.75, 2.25), ('U', 0, 0, build), SLASH, solid=(bead(x, 2.75, 2.25), *plates(0, *parted), SLASH))

    # ------------------------------------------------------------ two people
    # `team` without its third: the sign stands where that was, as high as in `user-plus`. The arm behind bends in a little less than
    # there, or the bold pen would join it to the one in front.
    behind = chain(line((1.5, 14.25), (1.5, 11.75)), circle_arc(3.5, 11.75, 2, 180, 220))
    pair = bead(7, 4.5, 2), ('F', 0, 0, shoulders(7, 8.75, 2.75, 14.25)), bead(2.5, 6.75, 1.5), ('T', 0, 0, behind)
    for name, mark in (('users-plus', plus), ('users-minus', minus)):
        add(name, 'square', *pair, *mark(12.75, 4.25), pivots=[(8, 8), (12.75, 4.25)])
    # The way from one to the other, in two steps.
    add('users-link', 'square', *[p for x in (3.5, 12.5) for p in (bead(x, 4.75, 1.5), ('F', 0, 0, shoulders(x, 8.5, 2, 13)))],
        *[bead(x, 4.75, .75, 1) for x in (6.75, 9.25)], pivots=[(8, 8)]*2)

    # ------------------------------------------------------------ in and on something
    calendar(add, 'calendar-user', [*disc(8, 8.25, 1.25), *dome(8, 12.75, 2.25)])
    # A pile as in `images`, with a person on its first card.
    person_, holes = bust(13.5)
    frame, next_ = ('B', 0, 12, [(1.5, 4), (14.5, 4), (14.5, 15), (1.5, 15)]), pen((4.5, 1.75), (11.5, 1.75), part=1)
    add('user-stack', 'square', frame, *person_, next_, pivots=[(8, 8)]*2, solid=(*plates(0, cut(box(1.5, 4, 14.5, 15, 3), *holes)), next_))
    # Its cord says picture. A nail in the bend was a black knob, and left no white under it. In a second frame inside the first the person
    # had no room. The frame is as wide as that of `user-stack` and stands out beyond its cord on both sides: under a cord nearly as wide it
    # was a small house.
    person_, holes = bust(14)
    cord = 'U', 0, 0, fillet_chain([(4.5, 5.25), (8, 1.5), (11.5, 5.25)], 1)
    add('portrait', 'square', ('B', 0, 11, [(1.5, 4.75), (14.5, 4.75), (14.5, 15.5), (1.5, 15.5)]), *person_, cord, pivots=[(8, 1.75)],
        solid=(*plates(0, cut(box(1.5, 4.75, 14.5, 15.5, 2.75), *holes)), cord))
    # The sound is all round the one who hears it. The waves near the head are the shorter ones and end above the shoulders.
    ear = 8, 6
    add('spatial-audio', 'square', *person(8, 1.75, 4.5, 11.5, legs=.75),
        *[('U', i, 0, circle_arc(*ear, r, a-half, a+half)) for i, r, half in ((1, 3.75, 28), (2, 6.5, 36)) for a in (0, 180)], pivots=[ear]*3)


def draw_hands(add):
    # ------------------------------------------------------------ The open hand
    tops, seat_ = (2.75, 1.75, 2.25, 4.25), dict(x0=5, step=3, seam=8.5, thumb=(1.75, 8.5), at=5.75, foot=14.25, ball=5)
    full = lambda seam: round_(*fingers(tops, 5, 3, seam, 1), (9.25, 9.25, 5.75), (7, 11.25, 3.75), (2, 8.5, 1), (3.5, 9.375, -.5))
    add('hand', 'square', *palm(tops, **seat_), solid=plates(0, full(8.5)))
    # The strike passes through the feet of two fingers. They end on it: what it left below was a crumb, and in the solid a splinter. The rim is
    # two lines, one that ends on the strike and one that is straight to its end: cut in the bend, its foot curled up.
    _, *shown = palm(tops, **seat_, ends=(5, 8, 7.5))
    heel = way([(1.75, 8.5), (5.75, 14.25), (10.5, 14.25)], 3)
    add('hand-off', 'square', heel, curve(0, line((14, 4.25), (14, 9.25)), circle_arc(9, 9.25, 5, 0, 45)), *shown, SLASH,
        solid=(*plates(0, ease(cut(full(7.5), box(3.25, 5, 5.5, 7.75, 0)), .5)), SLASH))
    # Thumb and forefinger are a ring, which the wrist leaves on a tangent, and the three others stand up as they do in `hand`.
    ring, white = curve(0, circle_arc(4.25, 8, 2.5, 0, 359)), disc(4.25, 8, 1.75)
    rest = [pen((9.25, 1.75), (9.25, 9)), pen((11.75, 2.5), (11.75, 9))]
    fist = round_(*fingers((1.75, 2.5, 4.75), 9.25, 2.5, 8.75, .75), (9.25, 9.25, 5.75), (6.75, 11.25, 3.75), (4.25, 8, 3.25), (8, 8.75, -.5))
    add('hand-ok', 'square', ring, way([(2.25, 9.5), (5.8125, 14.25), (14.25, 14.25), (14.25, 4.75)], 2.75, 5), *rest,
        solid=plates(0, cut(fist, white)))
    # It turns about its wrist. The arcs beside it stand far enough off that it never reaches them.
    tops, lean, about = (3.25, 2.25, 2.75, 5), (-20,), (7.375, 8.25)
    open_ = palm(tops, 4, 2.75, 7, (1.25, 7.5), 4.75, 12, 4.5, 1)
    full = plates(1, round_(*fingers(tops, 4, 2.75, 7, .75), (7.75, 7.5, 5.25), (6, 9.5, 3.25), (1.25, 7.5, .75), (2.75, 7.625, -.5)))
    stir = [curve(0, circle_arc(*about, 8.25, -47, -29)), curve(0, circle_arc(*about, 7.5, 122, 141))]
    add('hand-wave', 'square', *stir, *lay(open_, *lean), pivots=[about, (9.625, 11.625)], solid=(*stir, *lay(full, *lean)))

    # ------------------------------------------------------------ The hand that points
    line_, full = pointing(4.75, 1.75, 7.25, 9.25, 9.25, 4)
    add('hand-pointer', 'square', *line_, pivots=[(8, 14.25)], solid=full)
    line_, full = pointing(4.75, 4.25, 8.5, 10, 10, 3.25)
    tip = 6.25, 5.75
    felt = curve(1, circle_arc(*tip, 4, 190, 350))
    add('hand-tap', 'square', *line_, felt, pivots=[tip]*2, solid=(*full, felt))
    # The fist lies lower than that of its siblings, so that the arrow has the corner to itself.
    line_, full = pointing(4.25, 1.75, 8.75, 10, 10.25, 3)
    there = arrow(12, 4, 0, 2.25)
    add('hand-swipe', 'square', *line_, *there, pivots=[(8, 14.25), (12, 4)], solid=(*full, *there))

    # ------------------------------------------------------------ The hand that offers
    # One line again: the thumb, the wrist, the fingers. What lies over it is a mass, or the two are one tangle at 12 px.
    hold = way([(9.5, 11.25), (7.75, 11.25), (5.5, 9), (1.75, 9), (1.75, 14.25), (10, 14.25), (14.25, 10)], .75, 1, 1, 1, 2)
    under = round_((2.5, 9.75, 1.5), (5.25, 9.25, 1), (8, 10, -.5), (9.5, 11.25, .75), (8.25, 12.5, -.5), (9.75, 12.5, -.5), (14.25, 10, .75),
                   (9.75, 13, 2), (2.5, 13.5, 1.5))
    x, over = 10.25, plates(0, under)
    heart = plates(1, little_heart(x, 2.75))
    add('hand-heart', 'square', hold, *heart, pivots=[(8, 8), (x, 4.25)], solid=(*over, *heart))
    # A drop alone could be cream or blood. Out of a tap it is water, and the hand is washed. It hangs over the hollow of the palm.
    x = 11.25
    tap, bead = way([(1.75, 1.75), (x, 1.75), (x, 3)], 1.25), plates(1, drop(x, 7.75, 1.5, 5.25))
    add('hand-wash', 'square', hold, tap, *bead, pivots=[(8, 8), (x, 3.5)], solid=(*over, tap, *bead))

    # ------------------------------------------------------------ Two hands
    # The thumb of the one goes over the other and is the only line inside. In the solid it is the slit between the two.
    grip = [(4.75, 7.75), (7, 9.75), (9.25, 7.25)]
    over = way([(1.75, 4), (5.25, 3), (8.25, 4.25), (11, 3), (14.25, 4)], 2, 2, 2)
    below = way([(1.75, 10.25), (3.75, 10.25), (8, 14.25), (12.25, 10.25), (14.25, 10.25)], 1, 1.5, 1)
    both = poly([(1, 3.5), (5.25, 2.25), (8.875, 3.5), (11, 2.25), (15, 3.5), (15, 11), (12.5, 11), (8, 15), (3.5, 11), (1, 11)],
                [.5, 2, 0, 2, .5, .5, 0, 1.5, .5, .5])
    slit = ribbon(way([(10.5, 2), *grip, (14.7, 13.5)], 1, 1.25, 1)[3])
    add('handshake', 'square', over, below, way([(8.25, 4.25), *grip, (12.25, 10.25)], 1, 1.25, 1), pivots=[(8, 8)],
        solid=plates(0, *apart(ease(cut(both, slit), .5))))

    # ------------------------------------------------------------ The nose
    # As `ear` is: one line, open where the face begins, that rolls up at the wing.
    add('nose', 'upright', ('U', 0, 0, belt((9.75, 1.75, 0), (-.1, 0, 10), (5, 11.5, -1.75), (10.5, 11.25, -2), (10.25, 9, 0), closed=False)))


def draw(add):
    draw_people(add)
    draw_hands(add)
