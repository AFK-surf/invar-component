"""Known things with a mark on them: struck off, added to, checked, starred. The body is that of the icon they come from."""
from math import atan2, cos, radians, sin

from icon_bodies import (BESIDE, BOOKMARK, CORNER, FRAME, arrow, bang, Body, carved, cross, dot, five_star, open_frame, pencil,
                         plus, seat, shield_line, sparkle)
from icon_cut import HALO, PEN, SLASH, bar, box, common, cut, disc, ease, grow, inked, join, pen, plates, poly, rail, rails, shell, trim
from icon_geom import belt, chain, circle_arc, clockwise_shell, fillet_chain, line, polar
from icon_parts import CORNER_MARKS, bend, curve, steady, yielding


# The frame of `image`. What is done with a picture takes the place of its sun.
PICTURE = [(1, 1.5), (15, 1.5), (15, 14.5), (1, 14.5)]
SHEET = poly(PICTURE, 3.25)


def near_hill(x, y, far):
    """The near hill of `image` by itself, by its peak. A picture with something on it has no room for two: the second was a ripple at
    12 px, and it met the wall where that begins. The far slope goes `far` units to the right, to the floor or to what stands before it."""
    return fillet_chain([(2, x+y-2), (x, y), (x+far, y+far)], [0, 1.25, 0])


def pictured(add, name, mark, room, at, bay=None):
    """A picture that is open in its upper right corner, with a mark there. `bay` is what a round mark takes out of the solid."""
    hill = near_hill(4.5, 8, 5.7)
    # Its two feet are straight lines of their own: such an end goes with the axis of the wall, whatever the pen.
    slopes = ('L', 0, 0, [(1.75, 10.75), hill[3]]), ('U', 0, 0, hill[3:-3]), ('L', 0, 0, [hill[-4], hill[-1]])
    add(name, 'square', *open_frame(PICTURE, 13, grow(room, .5)), *slopes, *mark, pivots=[(8, 8), at],
        solid=(*plates(0, ease(cut(SHEET, bay or grow(room)), .5)), ('Q', 0, 0, hill), *mark))


def small_bolt(k):
    """The bolt of `zap`, smaller and in the upper left, with room for a sign beside its foot."""
    return 'B', 0, 3, [(1+k*(x-2), 1+k*(y-1)) for x, y in ((10, 1), (2, 9.5), (6.5, 9.5), (6, 15), (14, 6.5), (9.5, 6.5))]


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
    hill, sun = near_hill(4.75, 8, 5.75), lambda y: ('K', 0, 0, [(10.75, y), (1.25, 0)])
    add('images', 'square', front, ('U', 0, 0, hill), sun(8), back, pivots=[(8, 8)]*2, solid=(front, ('Q', 0, 0, hill), sun(7.75), back))

    # ------------------------------------------------------------ Off
    # A pin is known by its eye, and that lies on the strike: without it this was a balloon, or the bulb below. So the pin stays whole, a little
    # smaller, and carries a cross, as `pin-off` does.
    head = 5.75, 5.75
    add('map-pin-off', 'square', ('V', 0, 0, belt((*head, 4.75), (head[0], 12.25, 1))), *dot(*head, 1.5, 0), *cross(*CORNER), pivots=[(8, 8), CORNER])
    pin, eye = ('V', 0, 0, belt((8, 6.75, 5.75), (8, 15.5-8.75/5.75, 1))), (8, 6.75)
    add('map-pin-plus', 'upright', pin, *carved(plus(*eye)), pivots=[(8, 8), eye])
    # The steps of a bolt lie on both sides of a strike, as near to it as its air, and what was left of them was crumbs: a cross again. Its
    # partner in the camera has a letter in the same place, and that is larger. Any narrower, and the white in it is gone at 12 px.
    add('zap-off', 'square', small_bolt(.85), *cross(*CORNER), pivots=[(8, 8), CORNER])
    letter = [('L', 1, 0, [(8.25, 14.25), (11.25, 8.25), (14.25, 14.25)]), ('L', 1, 0, [(9, 12.75), (13.5, 12.75)])]
    add('zap-auto', 'square', small_bolt(.8), *letter, pivots=[(8, 8), (11.25, 11.5)])
    add('shield-off', 'upright', ('V', 0, 0, shield_line()), SLASH)
    # Without its band: between that and the strike there is no white.
    add('pencil-off', 'square', ('B', 0, 5, pencil()[0]), SLASH)
    bulb, socket = belt((8, 6.25, 5.25), (9.75, 11.25, .75), (6.25, 11.25, .75)), ('L', 0, 0, [(6.75, 14), (9.25, 14)])
    add('light-bulb-off', 'upright', ('V', 0, 0, bulb), socket, SLASH)
    # An ear is known by its fold and by its open side, and a strike goes through both: what was left was a pin. So it stays whole, a little
    # smaller, and carries the cross. The fold is more open than in `ear` at both ends: rolled up it was a dark curl at this size.
    rim = belt((1.75, 6, 0), (5.75, 5.75, 4), (5.5, 10.5, 2), (2.75, 11.25, 0), closed=False)
    x = 5.625
    fold = chain(circle_arc(x, 6, 1.5, 195, 360), line((x+1.5, 6), (x+1.5, 6.25)), circle_arc(x, 6.25, 1.5, 0, 60))
    add('ear-off', 'square', ('U', 0, 0, rim), ('U', 0, 0, fold), *cross(*CORNER), pivots=[(8, 8), CORNER])

    # ------------------------------------------------------------ Calls and signals
    # `wifi` whole, a little smaller, and the mark beside it. Under the waves the mark was a stem with the dot they come from.
    spring, beside = (7, 11.5), box(12, 5.25, 20, 20, .5)
    waves = [run for r in (7.25, 3.75) for run in trim(circle_arc(*spring, r, 224, 316), grow(beside, PEN/2))]
    add('wifi-alert', 'square', *[('U', 0, 0, run) for run in waves], *dot(*spring, 1.25, 0), *bang(7, 10.5, 13.5, 1, 13.75), pivots=[(8, 8)]*2)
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


WINDOW = Body('tray', FRAME, (8, 9.25), 12, tuple(dot(x, 5.25, .75, 0)[0] for x in (4.25, 6.5, 8.75)))
SQUARE = 'B', 0, 13, [(1.5, 1.5), (14.5, 1.5), (14.5, 14.5), (1.5, 14.5)]


def clipboard(x0, x1, foot, clip):
    """The board of a filled clipboard, with the slit its clip stands in. Its shoulders are tighter than its feet: as round as
    those they would run into the slit and end in two horns."""
    board = poly([(x0, 2.5), (x1, 2.5), (x1, foot), (x0, foot)], [1.5, 1.5, 2.5, 2.5])
    return cut(board, grow(clip))


def star_within(d):
    """The corners of the star of the set with every edge moved in by d. The points `five_star` gives are not those of the wall that
    is drawn, so they are worked out here from its two measures: 14 wide, and rounded by one."""
    _, middle = five_star()
    half = atan2(.5*sin(radians(36)), 1-.5*cos(radians(36)))
    far = 6/cos(radians(18))+(1-d)/sin(half)
    return [polar(*middle, far*(.5 if i % 2 else 1), 36*i-90) for i in range(10)]


def marked(add):
    # In a body whose white is seven wide a plus of 5.5 would leave under a unit beside it.
    BOOKMARK.holds(add, 'bookmark-plus', *plus(*BOOKMARK.middle, 1.75))
    front, back = box(5, 5, 15, 15, 2.25), box(1, 1, 11, 11, 2.25)
    add('copy-plus', 'square', *rails(0, trim(rail(grow(back, -PEN/2)[0], True), grow(front, HALO))), *shell(0, front),
        *carved(plus(10, 10, 1.75)), pivots=[(8, 8), (10, 10)],
        solid=(*plates(0, ease(cut(back, grow(front)), .5)), *shell(0, front), *carved(plus(10, 10, 1.75))))
    # The rows of the list without their dots: three of those, and the plus is the seventh mark. It stands on the last row, as the
    # item that comes next, and the row above ends before it does.
    add('list-plus', 'square', *[pen((1.75, y), (x, y)) for x, y in ((14.25, 2.75), (10, 7.25), (7.25, 11.75))], *plus(12.25, 11.75),
        pivots=[(8, 8), (12.25, 11.75)])

    # In the glass a sparkle is the plus of `zoom-in` at 12 pixels, so it stands outside. The glass is smaller and lies lower, to be whole
    # beside it: opened for the sparkle the ring was a broken one, with a stump on the grip. Filled, a disc with a spark over it is a bomb,
    # so the ring stays a ring.
    glass, tail = (5.75, 8.75), pen((8.75, 11.75), (11.25, 14.25))
    gem = plates(1, sparkle(12.25, 3.75))
    add('search-sparkle', 'square', *shell(0, disc(*glass, 4.75)), tail, *gem, pivots=[(8, 8), (12.25, 3.75)],
        solid=(curve(0, circle_arc(*glass, 4, 45, 404)), tail, *gem))
    lens, grip = disc(6.75, 6.75, 5.75), pen((10.25, 10.25), (14.25, 14.25))
    add('search-x', 'disc', *shell(0, lens), grip, *carved(cross(6.75, 6.75)), pivots=[(8, 8), (6.75, 6.75)])
    # The star stands as far in as beside the glass, and the pencil is a unit shorter and goes down and to the right to keep clear of it.
    body, band = pencil(box=(2.25, 2.25, 15.25, 15.25))
    add('pencil-sparkle', 'square', ('B', 0, 5, body), ('G', 0, 0, band), *plates(1, sparkle(3.75, 3.75)), pivots=[(8, 8), (3.75, 3.75)])
    # The rows of `filter`, a little closer. What they narrow down to is taken away: the last one is the cross. It carries the whole foot of
    # the drawing, so it is as large as the one in `x-square`, and it clears the row above as it turns.
    add('filter-x', 'square', pen((1.75, 2.75), (14.25, 2.75)), pen((4.25, 6.75), (11.75, 6.75)), *cross(8, 12, 2), pivots=[(8, 8), (8, 12)])

    clip = box(5, 1, 11, 5, 1.25)
    lines = lambda y: [('G', i, 0, [(5.5, y+3*(i-1)), (x, y+3*(i-1))]) for i, x in ((1, 10.5), (2, 8.5))]
    add('clipboard-list', 'upright', ('A', 0, 10, [(5.5, 2.5), (2, 2.5), (2, 15), (14, 15), (14, 2.5), (10.5, 2.5)]), *plates(0, clip), *lines(7.75),
        pivots=[(8, 8), (5.5, 7.75), (5.5, 10.75)], solid=(*plates(0, ease(clipboard(2, 14, 15, clip), .25), clip), *lines(8.75)))
    # The sister of `copy`: what was on the board is the page in front, and it is taller than wide as `file` is. In the solid it begins half
    # a unit lower: the slit round it and the one under the clip would pinch off the shoulder between them.
    clip, sheet, low = box(4, 1, 9.5, 4.5, 1.25), box(8, 7, 15, 15, 1.75), box(8, 7.5, 15, 15, 1.75)
    add('clipboard-paste', 'square', *rails(0, yielding(box(1, 2.5, 12.5, 14, 2.5), sheet)), *plates(0, clip), *shell(1, sheet),
        pivots=[(8, 8), (11.5, 11)], solid=(*plates(0, ease(cut(clipboard(1, 12.5, 14, clip), grow(low)), .5), clip), *plates(1, low)))

    WINDOW.yields(add, 'window-plus', *plus(*CORNER))
    # Both tiles are one part: whatever is not part 0 turns with the plus.
    add('tiles-plus', 'square', ('B', 0, 7, [(1.5, 1.5), (7, 1.5), (7, 14.5), (1.5, 14.5)]), ('B', 0, 7, [(9, 1.5), (14.5, 1.5), (14.5, 7), (9, 7)]),
        *plus(11.75, 11.75), pivots=[(8, 8), (11.75, 11.75)])
    # The basket has no rim: what is added comes in from above. Over the cart a plus takes half of the basket away.
    run, wheels = [(1.75, 1.75), (3.25, 1.75), (4.75, 11.25), (13.25, 11.25)], plates(0, disc(5.75, 14, 1), disc(12.25, 14, 1))
    goods = ease(join(*[inked(bar((10.1-a, 6.1-b), (10.1+a, 6.1+b))) for a, b in ((2.25, 0), (0, 2.25))]), .25)
    basket = poly([(5, 2.75), (15, 2.75), (14, 9.5), (6.25, 9.5)], [.25, .75, .75, .25])
    add('shopping-cart-plus', 'square', bend([*run, (14.25, 4.5)], [0, .75, .75, .75, 0]), *wheels, *plus(9.25, 6.25), pivots=[(8, 8), (9.25, 6.25)],
        solid=(bend(run, [0, .75, .75, 0]), *wheels, *plates(0, cut(basket, goods))))

    # The cross of `x-circle` in the box of `check-square`.
    add('x-square', 'square', SQUARE, *carved(cross(8, 8, 2)), pivots=[(8, 8), (8, 8)])
    add('square-slash', 'square', SQUARE, ('G', 1, 0, [(9.5, 5), (6.5, 11)]), pivots=[(8, 8), (8, 8)])
    # One picture in both fills: in a row of filled stars the open half has to stay open.
    star, middle = five_star()
    lit = ease(common(poly(star_within(.5), [.5, 1.5]*5), box(0, 2.4, 8, 16, 0)), .25)
    dark = poly(star_within(PEN)[:6], [.25, 2.5, .25, 2.5, .25, .25])
    add('star-half', 'disc', star, *steady(0, lit), pivots=[middle],
        solid=(star, ('Q', 0, 0, rail(dark[0], True))))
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
