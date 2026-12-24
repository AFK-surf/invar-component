"""Known things with a mark on them: struck off, added to, checked, starred. The body is that of the icon they come from."""
from math import atan2, cos, radians, sin, tan

from icon_bodies import BESIDE, Body, CORNER, FRAME, arrow, bang, carved, cross, dot, five_star, open_frame, pencil, plus, seat, shield_line, sparkle
from icon_cut import HALO, PEN, SLASH, apart, box, cut, disc, ease, grow, join, pen, plates, poly, rail, rails, ribbon, shell, solid, trim
from icon_geom import belt, circle_arc, clockwise_shell, fillet_chain, line, polar
from icon_parts import CORNER_MARKS, bend, curve, steady

# The frame of `image`. What is done with a picture takes the place of its sun.
PICTURE = [(1, 1.5), (15, 1.5), (15, 14.5), (1, 14.5)]
SHEET = poly(PICTURE, 3.25)


def near_hill(x, y, far):
    """The near hill of `image` by itself, by its peak. A picture with something on it has no room for two: the second was a ripple at
    12 px, and it met the wall where that begins. The far slope goes `far` units to the right, to the floor or to what stands before it."""
    return fillet_chain([(2, x+y-2), (x, y), (x+far, y+far)], [0, 1.25, 0])


def pictured(add, name, mark, room, at, bay=None):
    """A picture that is open in its upper right corner, with a mark there. `bay` is what a round mark takes out of the solid."""
    # It ends as deep in the wall as the hill of `image`, on the axis of the boldest: any deeper and it looks out on the other side.
    hill = near_hill(4.5, 8, 5.5)
    add(name, 'square', *open_frame(PICTURE, 13, grow(room, .5)), ('U', 0, 0, hill), *mark, pivots=[(8, 8), at],
        solid=(*plates(0, ease(cut(SHEET, bay or grow(room)), .5)), ('Q', 0, 0, hill), *mark))


def small_bolt(k):
    """The bolt of `zap`, smaller and in the upper left, with room for a sign beside its foot."""
    run = fillet_chain([(1.5+k*(x-2.5), 1.5+k*(y-1.375)) for x, y in ((9.75, 1.375), (2.5, 9.25), (6.25, 9.25), (6.25, 14.625), (13.5, 6.75), (9.75, 6.75))], .25, True)
    return ('U', 0, 0, run), plates(0, ease(grow(solid(run), PEN/2)))


def struck(add):
    # ------------------------------------------------------------ Pictures
    # Lower than `image`, and the strike a little longer than elsewhere, so that both of its ends stand clear of the frame: on the full one it
    # ran from bend to bend, and that is a box cut in two. It has the sun and no hill: what the strike left of one was a hook.
    frame, across = ('B', 0, 11, [(1, 2.5), (15, 2.5), (15, 13.5), (1, 13.5)]), (*SLASH[:3], [(2, 2), (14, 14)])
    sun = lambda x, y: ('K', 0, 0, [(x, y), (1.25, 0)])
    add('image-off', 'square', bend([(1.75, 5.25), (1.75, 12.75), (9.25, 12.75)], 2.25), bend([(3.25, 3.25), (14.25, 3.25), (14.25, 10.75)], 2.25), sun(11, 6.5), across,
        solid=(frame, sun(11.5, 5.75), across))
    pictured(add, 'image-plus', plus(*BESIDE), seat(plus(*BESIDE)), BESIDE)
    # A round bay that ends in the frame on a curve leaves a horn there, so it runs out straight.
    star = 12, 4.5
    pictured(add, 'image-sparkle', steady(1, sparkle(*star)), disc(*star, 2.75), star, box(8.25, -4, 20, 8.25, 3.75))
    # The glass stands over the lower right, where its handle points. Its ring is an open line that begins and ends under the handle, so it is a
    # ring in the solid too. It leaves of the hill no more than a stub, so the picture is told by its sun. The glass swings about the end of
    # its handle, so there is a quarter of a unit more air round it than round a mark that stands still.
    c, grip = 10.75, (14.25, 14.25)
    glass = curve(1, circle_arc(c, c, 2.75, 45, 404)), ('S', 1, 0, [polar(c, c, 2.75, 45), grip])
    sun = dot(5.25, 5.5, 1.25, 0)
    add('image-search', 'square', *open_frame(PICTURE, 13, disc(c, c, 3.75)), *sun, *glass,
        pivots=[(8, 8), grip], solid=(*plates(0, ease(cut(SHEET, disc(c, c, 4.75), box(c, c-4.75, 20, 20, 0), box(c-4.75, c, 20, 20, 0)), .75)), *sun, *glass))
    # A pile seen from the front, as in `collection`: beside a sheet that looks out at the corner the picture was too small for a hill and a sun.
    front, back = ('B', 0, 11, [(1, 4), (15, 4), (15, 14.5), (1, 14.5)]), pen((4.25, 1.75), (11.75, 1.75), part=1)
    # A slope that ends in a wall at a slant leaves a nick there under a thin pen and looks out behind a bold one. A `T` draws its ends in as
    # the pen grows and out as it thins, so it does neither. Its handles stay by the crest, for only the ends are to move.
    hill, sun = fillet_chain([(1.9, 10.85), (4.5, 8.25), (9.85, 13.6)], [0, 1.25, 0]), lambda y: ('K', 0, 0, [(10.75, y), (1.25, 0)])
    hill[1:3], hill[-3:-1] = [(3.55, 9.2)]*2, [(5.5, 9.25)]*2
    # In the solid every end of the slit is round: a slit alone leaves two points at the wall.
    halves = apart(ease(cut(poly(front[3], 2.75), ribbon(fillet_chain([(-1, 13.75), (4.5, 8.25), (14.5, 18.25)], [0, 1.25, 0]))), .5))
    add('images', 'square', front, ('T', 0, 0, hill), sun(8), back, pivots=[(8, 8)]*2, solid=(*plates(0, *halves), sun(7.75), back))

    # ------------------------------------------------------------ Off
    # A pin is known by its eye, and that lies on the strike: without it this was a balloon, or the bulb below. So the pin stays whole, a little
    # smaller, and carries a cross, as `pin-off` does.
    head = 5.75, 5.75
    add('map-pin-off', 'square', ('V', 0, 0, belt((*head, 4.75), (head[0], 12.25, 1))), *dot(*head, 1.5, 0), *cross(*CORNER), pivots=[(8, 8), CORNER])
    pin, eye = ('V', 0, 0, belt((8, 6.75, 5.75), (8, 15.5-8.75/5.75, 1))), (8, 6.75)
    add('map-pin-plus', 'upright', pin, *carved(plus(*eye)), pivots=[(8, 8), eye])
    # The steps of a bolt lie on both sides of a strike, as near to it as its air, and what was left of them was crumbs: a cross again. Its
    # partner in the camera has a letter in the same place. That has a round head, legs that spread and a low bar, or its white is a pinhole.
    bolt, body = small_bolt(.84)
    sign = cross(12.5, 12.5)
    add('zap-off', 'square', bolt, *sign, pivots=[(8, 8), (12.5, 12.5)], solid=(*body, *sign))
    bolt, body = small_bolt(.75)
    letter = [('U', 1, 0, belt((9, 14.25, 0), (11.625, 10, 1.25), (14.25, 14.25, 0), closed=False)), ('S', 1, 0, [(9.5, 12.75), (13.75, 12.75)])]
    add('zap-auto', 'square', bolt, *letter, pivots=[(8, 8), (11.75, 11.5)], solid=(*body, *letter))
    add('shield-off', 'upright', ('V', 0, 0, shield_line()), SLASH)
    # Without its band: between that and the strike there is no white. The strike runs half a unit nearer to that end than the
    # diagonal, so that both halves have straight sides.
    add('pencil-off', 'square', ('B', 0, 5, pencil(half=3.1)[0]), (*SLASH[:3], [(3.75, 1.75), (14.25, 12.25)]))
    bulb, socket = belt((8, 6.25, 5.25), (9.75, 11.25, .75), (6.25, 11.25, .75)), ('L', 0, 0, [(6.75, 14), (9.25, 14)])
    add('light-bulb-off', 'upright', ('V', 0, 0, bulb), socket, SLASH)
    # An ear is known by its fold and by its open side, and a strike goes through both: what was left was a pin. So it stays whole, a little
    # smaller, and carries the cross. There is no room for the whole fold of `ear`: it is the hook of `hearing`.
    rim, fold = belt((1.75, 5.75, 0), (5.75, 5.75, 4), (5.5, 10.25, 2), (2.75, 11, 0), closed=False), circle_arc(5.75, 7.25, 1.5, 180, 300)
    add('ear-off', 'square', ('U', 0, 0, rim), ('U', 0, 0, fold), *cross(*CORNER), pivots=[(8, 8), CORNER])

    # ------------------------------------------------------------ Calls and signals
    # `wifi` whole and on its own line, narrower, and beside it the mark, whose dot is the size of theirs and level with it. Under
    # the waves the mark was a stem with the dot they come from.
    spring = 6.25, 11.75
    waves = [('U', 0, 0, circle_arc(*spring, r, 234.5, 305.5)) for r in (7.75, 4.25)]
    add('wifi-alert', 'square', *waves, *dot(*spring, 1.25, 0), bang(5, 8.75, 11.75, 1, 13.75)[0], *dot(13.75, 11.75, 1.25, 1), pivots=[(8, 8)]*2)
    # The monitor of the set, one unit higher, so that a mark has white all round. A strike left crumbs of arrow, screen and foot: a cross takes
    # the place of the arrow.
    screen = ('B', 0, 10, [(1, 1), (15, 1), (15, 11.5), (1, 11.5)]), ('L', 0, 0, [(8, 11), (8, 14.25)]), ('L', 0, 0, [(5.25, 14.25), (10.75, 14.25)])
    for name, mark in (('screen-share', arrow(8, 6.25, -90, 2, 2.25)), ('screen-share-off', cross(8, 6.25))):
        add(name, 'square', *screen, *carved(mark), pivots=[(8, 8), (8, 6.25)])
    # A wider body than that of `video`, or the plus would touch its walls, and a plus a little smaller.
    body, middle = [(1, 3), (11, 3), (11, 13), (1, 13)], (6, 8)
    lens = fillet_chain([(10.5, 6.75), (14.25, 4), (14.25, 12), (10.5, 9.25)], [0, .75, .75, 0])
    mass = clockwise_shell(fillet_chain([(11.75, 5.625), (15, 2.875), (15, 13.125), (11.75, 10.375)], [.5, 1, 1, .5], True))
    add('video-plus', 'strip', ('B', 0, 10, body), ('U', 0, 0, lens), *carved(plus(*middle, 1.5)), pivots=[(8, 8), middle],
        solid=(('B', 0, 10, body), ('P', 0, 0, mass), *carved(plus(*middle, 1.5))))


WINDOW = Body('tray', FRAME, (8, 9.25), 12, steady(0, *[disc(x, 5.5, .75) for x in (4.5, 7, 9.5)]))
SQUARE = 'B', 0, 13, [(1.5, 1.5), (14.5, 1.5), (14.5, 14.5), (1.5, 14.5)]


def clipboard(x0, x1, foot, clip):
    """The board of a filled clipboard, with the slit its clip stands in. Its shoulders are tighter than its feet: as round as
    those they would run into the slit and end in two horns."""
    board = poly([(x0, 2), (x1, 2), (x1, foot), (x0, foot)], [1.5, 1.5, 2.5, 2.5])
    return cut(board, grow(clip))


# The body of `bookmark`.
RIBBON = Body('upright', rail(poly([(3, 1), (13, 1), (13, 15+2**.5), (8, 10+2**.5), (3, 15+2**.5)], [2, 2, 1, 1, 1])[0], True), (8, 6))


def star_within(d, r=.75):
    """The corners of the star of the set with every edge moved in by d. The points `five_star` gives are not those of the wall that
    is drawn, so they are worked out here from its two measures: 14 wide, and rounded by r."""
    _, middle = five_star(side=4*r)
    half = atan2(.5*sin(radians(36)), 1-.5*cos(radians(36)))
    far = (7-r)/cos(radians(18))+(r-d)/sin(half)
    return [polar(*middle, far*(.5 if i % 2 else 1), 36*i-90) for i in range(10)]


def marked(add):
    # In a body whose white is seven wide a plus of 5.5 would leave under a unit beside it.
    RIBBON.holds(add, 'bookmark-plus', *plus(*RIBBON.middle, 1.5))
    # The sheets of `copy-check`.
    front, back = box(4.5, 4.5, 15, 15, 2.25), box(1, 1, 11, 11, [2, 1.5, 2, 1.5])
    add('copy-plus', 'square', *rails(0, trim(rail(grow(back, -PEN/2)[0], True), grow(front, HALO+.25))), *shell(0, front),
        *carved(plus(9.75, 9.75, 1.5)), pivots=[(8, 8), (9.75, 9.75)],
        solid=(*plates(0, ease(cut(back, grow(front)), .5)), *shell(0, front), *carved(plus(9.75, 9.75, 1.5))))
    # The rows of the list without their dots: three of those, and the plus is the seventh mark. It stands on the last row, as the
    # item that comes next, and the row above ends before it does.
    add('list-plus', 'square', *[pen((1.75, y), (x, y)) for x, y in ((14.25, 2.75), (10, 7.25), (7.25, 11.75))], *plus(12.25, 11.75),
        pivots=[(8, 8), (12.25, 11.75)])

    # In the glass a sparkle is the plus of `zoom-in` at 12 pixels, so it stands outside. The glass is smaller and lies lower, to be whole
    # beside it: opened for the sparkle the ring was a broken one, with a stump on the grip. Filled, a disc with a spark over it is a bomb,
    # so the ring stays a ring. The grip keeps its place at every pen, or it leaves the radius of the glass, and the sparkle its size, or a
    # thin pen makes four needles of it.
    glass, gem = (5.5, 9), (12, 4)
    marks = ('S', 0, 0, [(8.5, 12), (10.75, 14.25)]), *steady(1, sparkle(*gem))
    add('search-sparkle', 'square', *shell(0, disc(*glass, 4.5)), *marks, pivots=[(8, 8), gem],
        solid=(curve(0, circle_arc(*glass, 3.75, 45, 404)), *marks), turned=[glass])
    lens, grip = disc(6.75, 6.75, 5.75), pen((10.25, 10.25), (14.25, 14.25))
    add('search-x', 'disc', *shell(0, lens), grip, *carved(cross(6.75, 6.75)), pivots=[(8, 8), (6.75, 6.75)])
    # The star stands as far in as beside the glass, and the pencil is shorter and goes down and to the right to keep clear of it. As in
    # `edit` only the solid has a band: with the star that was a third small thing.
    (body, band), gem = pencil(half=3.1, band=2.9, box=(2.75, 2.75, 15, 15)), steady(1, sparkle(4, 4))
    add('pencil-sparkle', 'square', ('B', 0, 5, body), *gem, pivots=[(8, 8), (4, 4)], solid=(('B', 0, 5, body), ('G', 0, 0, band), *gem))
    # The rows of `filter`, a little closer. What they narrow down to is taken away: the last one is the cross. Its lines stay where
    # they are at every pen, or the frame pulls at its lower arms alone.
    add('filter-x', 'square', pen((1.75, 2.75), (14.25, 2.75)), pen((3.75, 6.75), (12.25, 6.75)),
        *[('U', i, side, line(*run)) for _, i, side, run in cross(8, 12)], pivots=[(8, 8), (8, 12)])

    clip = box(5, 1, 11, 5, 1.25)
    lines = lambda y: [('G', i, 0, [(5.75, y+3*(i-1)), (x, y+3*(i-1))]) for i, x in ((1, 10.25), (2, 8.25))]
    add('clipboard-list', 'upright', ('A', 0, 10, [(5.5, 2), (2, 2), (2, 15), (14, 15), (14, 2), (10.5, 2)]), *plates(0, clip), *lines(7.75),
        pivots=[(8, 8), (5.75, 7.75), (5.75, 10.75)], solid=(*plates(0, ease(clipboard(2, 14, 15, clip), .5), clip), *lines(8.75)))
    # The sister of `copy`: what was on the board is the page in front, and it is taller than wide as `file` is. It lies low, so that the board
    # keeps its right shoulder and goes on straight below it. In the solid the clip is shorter, for the same shoulder's sake.
    board, clip, short = [(1, 2), (12, 2), (12, 14), (1, 14)], box(4, 1, 9, 5, 1.25), box(4, 1, 9, 4, [1.25, 1.25, .75, .75])
    sheet = box(8, 7.25, 15, 15, 1.75)
    add('clipboard-paste', 'square', *open_frame(board, 10, sheet), *plates(0, clip), *shell(1, sheet), pivots=[(8, 8), (11.5, 11.25)],
        solid=(*plates(0, ease(cut(poly(board, [1.25, 1.25, 2.5, 2.5]), grow(short), grow(sheet)), .5), short), *plates(1, sheet)))

    WINDOW.yields(add, 'window-plus', *plus(*CORNER))
    # Both tiles are one part: whatever is not part 0 turns with the plus.
    add('tiles-plus', 'square', ('B', 0, 7, [(1.5, 1.5), (7, 1.5), (7, 14.5), (1.5, 14.5)]), ('B', 0, 7, [(9, 1.5), (14.5, 1.5), (14.5, 7), (9, 7)]),
        *plus(11.75, 11.75), pivots=[(8, 8), (11.75, 11.75)])
    # The cross of `x-circle` in the box of `check-square`.
    add('x-square', 'square', SQUARE, *carved(cross(8, 8, 2.25)), pivots=[(8, 8), (8, 8)])
    add('square-slash', 'square', SQUARE, ('G', 1, 0, [(9.5, 5), (6.5, 11)]), pivots=[(8, 8), (8, 8)])
    # One picture in both fills: in a row of filled stars the open half has to stay open. Its white ends below the point of the
    # star in a circle that touches the middle line and the wall of the lightest pen, or it is a needle; bolder walls come over that.
    star, middle = five_star(side=3)
    edge, ((x, y), low) = star_within(.25), star_within(1)[:2]
    way = atan2(low[0]-x, low[1]-y)
    reach = .75/tan(way/2)+.3
    end = x+reach*sin(way), y+reach*cos(way)
    lit = poly([edge[0], (end[0]+.75*cos(way), end[1]-.75*sin(way)), end, (x, y), *edge[5:]], [.5, .25, .25, .75, .25, .5, 1, .5, 1])
    white = ease(cut(solid(fillet_chain(star_within(PEN), [.25, 2.25]*5, True)), lit), .25)
    add('star-half', 'disc', star, *steady(0, lit), pivots=[middle], solid=(star, ('Q', 0, 0, rail(white[0], True))))
    # The dot of `mail-dot`, on the very corner.
    app, count = [(1, 3), (13, 3), (13, 15), (1, 15)], disc(13, 3, 2)
    add('app-badge', 'square', *open_frame(app, 12, count), *plates(1, count), pivots=[(8, 8), (13, 3)],
        solid=(*plates(0, ease(cut(poly(app, 3), grow(count)), .5)), *plates(1, count)))
    # The top is open as wide as the head is, or a bold wall comes near the ends of its arms. In the solid an arrow from outside
    # would part the screen, so there it is inside, in the middle.
    # Its stem begins where the frame does.
    screen, foot, fall = [(1, 1.5), (15, 1.5), (15, 11.5), (1, 11.5)], pen((5.25, 14.25), (10.75, 14.25)), arrow(8, 4.875, 90, 2.625, 2.25)
    add('install', 'square', *open_frame(screen, 10, box(6.25, 1, 9.75, 3, .5)), pen((8, 11), (8, 14.25)), foot, *fall, pivots=[(8, 8), (8, 4.875)],
        solid=(('B', 0, 10, screen), pen((8, 11.5), (8, 14.25)), foot, *carved(arrow(8, 6.5, 90, 2.5, 2.25))))
    # A small camera, a whole unit clear of the corners even when they are bold. Any larger it was a blob at 16 px; a plain disc in
    # its place was a button to record. It keeps its size, or a thin pen takes the hump away.
    lens = disc(8, 8.5, 1.75)
    camera = ease(join(box(4, 5.5, 12, 11.5, 1.5), poly([(5.5, 6.5), (6.5, 4.5), (9.5, 4.5), (10.5, 6.5)], [0, .5, .5, 0])), .5)
    add('screenshot', 'square', *CORNER_MARKS, *steady(1, cut(camera, lens)), pivots=[(8, 8), (8, 8.5)])


def draw(add):
    struck(add)
    marked(add)
