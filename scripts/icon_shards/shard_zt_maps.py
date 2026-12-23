"""Pins, maps, globes and signs on the way."""
from math import asin, atan2, degrees, hypot, radians, sqrt

from icon_bodies import CORNER, Body, bang, cross, dot, little_heart, loupe, minus, open_frame, plus, seat, tick
from icon_cut import AIR, HALO, PEN, SLASH, apart, box, common, cut, disc, ease, grow, oval, pen, plates, poly, rails, shell, solid, trim, turn
from icon_geom import arrowhead, belt, chain, circle_arc, line, polar
from icon_parts import bend, clear_of, curve, dome, ring_, star


# The body of `map-pin` and `map-pin-plus`. Its white is that of its head.
PIN = Body('upright', belt((8, 6.75, 5.75), (8, 15.5-8.75/5.75, 1)), (8, 6.75))


def pin(x, y, r, foot, tip=1):
    """A smaller pin, that stands beside or before something else: its head about (x, y), its foot at the height `foot`."""
    return solid(belt((x, y, r), (x, foot-tip, tip)))


def heads(add):
    # The long arm of a tick reaches further than the short one: in the middle of the head it would nearly touch the wall under the bold pen.
    PIN.holds(add, 'map-pin-check', *tick(8, 7.5), turn=(8, 7.5))
    PIN.holds(add, 'map-pin-minus', *minus(8, 6.75))
    PIN.holds(add, 'map-pin-x', *cross(8, 6.75))
    PIN.holds(add, 'map-pin-heart', *plates(1, little_heart(8, 6, 1.5, 6.75)))
    # The star is that of `file-star`. The person has the eye of the pin for a head.
    PIN.holds(add, 'map-pin-star', *plates(1, star(8, 7, 3.75, .5)), turn=(8, 7))
    PIN.holds(add, 'map-pin-user', *plates(1, disc(8, 5, 1.5), dome(8, 9.75, 2.25)))
    # Without its door it is an arrow that points up. It stands so high that its roof and the corners at its foot are as far from the wall.
    walls, door = poly([(8, 3.5), (10.5, 5.75), (10.5, 9), (5.5, 9), (5.5, 5.75)], [.5, .75, .5, .5, .75]), box(7.25, 7, 8.75, 12, [.5, .5, 0, 0])
    PIN.holds(add, 'map-pin-house', *plates(1, ease(cut(walls, door), .25)))


# Where the handle of a glass over the corner is held, as in `image-search`.
GRIP = 14.25, 14.25


def sheet(a, b):
    """The corners of `map`, folded at a and b."""
    return [(1, 3.75), (a, 1.5), (b, 3.75), (15, 1.5), (15, 12.25), (b, 14.5), (a, 12.25), (1, 14.5)]


def map_with(add, name, mark, at, room, short=False):
    """The sheet of `map` with a mark over its lower right. The mark takes the second fold, of which it left a stump. In the solid that fold
    parts the plates, and there it stays. What is `short` turns up into the first fold: past it there was a stump of the lower wall as well. It
    is that way for a glass, which swings, so the wall keeps a little more air, and the plate between the fold and the glass a little more ink."""
    a, b, foot = 5.75, 10.25, 11.25
    walls = open_frame(sheet(a, b), 5, grow(room, .25*short))
    if short:
        slope, foot = degrees(atan2(-2.25, a-1)), 12.25-PEN/2*hypot(2.25, a-1)/(a-1)
        (kind, part, side, (_, _, *rest)), = walls
        walls = [(kind, part, side, [polar(a, foot, PEN/2, slope+90), *rest])]
        foot -= .25  # a bolder wall lies further in, and the fold may not look out under it
    crease = 'G', 0, 0, [(a, 3), (a, foot)]
    a, b = 5.5-.25*short, 10.5
    plate = poly(sheet(a, b), [1.25, 0, 0, 1.25]*2)
    add(name, 'square', *walls, crease, *mark, pivots=[(8, 8), at],
        solid=(*plates(0, *apart(ease(cut(plate, grow(room), *[box(x-AIR/2, -2, x+AIR/2, 18, 0) for x in (a, b)])))), *mark),
        body=clear_of(poly(sheet(5.75, 10.25), [1.25, .25, .25, 1.25]*2), grow(room, .25*short)))


def globe_with(add, name, mark, at, room, *bay):
    """The globe of `globe-clock` with a smaller mark. As there the left meridian turns into the equator where the two meet. In the solid the
    upper half of the ball stays whole, for no mark reaches over the equator. Of the lower half the quarter on the right is the mark's, and
    the middle ends at `bay`, one unit short of it: cut without the meridian that half was a block."""
    bow = 9.75
    hub, pole = sqrt(bow**2-6.25**2), degrees(asin(6.25/bow))
    knee, off = 8+hub-sqrt((bow+.5)**2-.25), degrees(asin(.5/(bow+.5)))
    left = chain(line((2.5, 8), (knee, 8)), circle_arc(knee, 7.5, .5, 90, off), circle_arc(8+hub, 8, bow, 180+off, 180+pole))
    # (at the pole the two are each a line of its own: as one they were a thorn on the rim where corners are not round)
    lines = circle_arc(8, 8, 6.25, 0, 360), circle_arc(8.04-hub, 8, bow, -pole, 0), left
    ball, far = disc(8, 8, 7), turn(oval(8, 8, 7, 9.5, 1.5), 90)
    sides, middle, north = cut(ball, grow(far, .5)), grow(far, -.5), box(0, 0, 16, 7.5, 0)
    parts = common(sides, north), common(middle, north), common(sides, box(0, 8.5, 8, 16, 0)), cut(middle, box(0, 0, 16, 8.5, 0), *bay)
    add(name, 'disc', *rails(0, [run for way in lines for run in trim(way, grow(room, HALO))]), *mark, pivots=[(8, 8), at],
        solid=(*plates(0, *[ease(part, .5) for part in parts]), *mark), body=clear_of(ball, room))


def meridians(bow, high, *sides):
    """Meridians on this side (1 is right) from one height to another, -1 and 1 the poles. Each is an arc of one circle, so it meets the rim
    at an angle: half an ellipse runs along it there and is a knot."""
    hub, pole = sqrt(bow**2-high**2), degrees(asin(high/bow))
    return [('Q', 0, 0, circle_arc(8-side*hub, 8, bow, 90-90*side+a*pole, 90-90*side+b*pole)) for side, a, b in sides]


def maps(add):
    map_with(add, 'map-search', loupe(11.25, 11.25, 2.25), GRIP, disc(11.25, 11.25, 3), short=True)
    map_with(add, 'map-plus', plus(*CORNER), CORNER, seat(plus(*CORNER)))
    # Struck, its two folds and the strike were a letter N. So it carries the cross, as `flag-off` and `map-pin-off` do.
    map_with(add, 'map-off', cross(*CORNER), CORNER, seat(cross(*CORNER)))


def globes(add):
    # The glass is that of `map-search`. It swings, so there is a quarter more air round it. Beside it and the tick the middle ends blunt,
    # before it runs out in a needle.
    globe_with(add, 'globe-search', loupe(11.25, 11.25, 2.25), GRIP, disc(11.25, 11.25, 3.25), disc(11.25, 11.25, 4.25), box(0, 13, 16, 16, 0))
    globe_with(add, 'globe-check', tick(11.875, 12.25), CORNER, disc(12.25, 12.5, 3.5), box(7.75, 8, 16, 16, 0), box(0, 13.25, 16, 16, 0))
    globe_with(add, 'globe-x', cross(*CORNER), CORNER, disc(12.25, 12.25, 3.25), box(8.25, 8, 16, 16, 0))
    # The strike goes through the middle, where all lines meet, and left six crumbs. The equator stays, and of the meridians the quarter that
    # lies clear of it. As in the globes with a mark there is no line in the lower left.
    ball = 'C', 0, 0, [(8, 8), (7, 0)]
    add('globe-off', 'disc', ball, ('G', 0, 0, [(2.5, 8), (13.5, 8)]), *meridians(9.75, 6.25, (1, -1, 0)), SLASH,
        solid=(ball, ('G', 0, 0, [(1, 8), (15, 8)]), *meridians(9.5, 7, (1, -1, 0)), SLASH))
    add('latitude', 'disc', ball, *[('G', 0, 0, [(8-x, y), (8+x, y)]) for y, x in ((4.75, 5), (8, 5.75), (11.25, 5))])
    # Two meridians. With one in the middle the pole was filled, and the ball was the darkest of its row. They come to the rim side by side, so near
    # to the pole that the eye brings them together. In the solid they are the flatter bows of `globe`, or what is between them ends in needles.
    def pair(wide, bow):
        half = degrees(asin(6/bow))
        return [('Q', 0, 0, circle_arc(8+s*(wide-bow), 8, bow, 90-s*90-half, 90-s*90+half)) for s in (-1, 1)]
    add('longitude', 'disc', ball, *pair(2.75, 10), solid=(ball, *pair(3, 12.75)))


def ways(add):
    # The cross takes the place of the goal, as in `git-pull-request-closed`. A strike goes through all three rows of the way.
    goal = 12.25, 3.75
    way = chain(line((5.5, 12.5), (12, 12.5)), circle_arc(12, 10.25, 2.25, 90, -90), line((12, 8), (4, 8)), circle_arc(4, 5.75, 2.25, 90, 270),
                line((4, 3.5), (8, 3.5)))
    add('route-off', 'square', ('C', 0, 0, [(3.5, 12.5), (2.5, 0)]), ('U', 0, 0, way), *cross(*goal), pivots=[(8, 8), goal])
    # The zone from above, and its fence is dashes, for nobody sees it. An arrow over the ring of `geofence` was `download`. The fence is open
    # where the arrow goes through, wide enough for its head to stand there.
    for name, open_, tail, tip in (('geofence-enter', 180, 1.75, 9.5), ('geofence-leave', 0, 6.25, 14.25)):
        fence = [('E', 0, 0, [(8, 8), (6.25, 6.25), (radians((open_+a)%360), radians(40))]) for a in (58, 126, 194, 262)]
        add(name, 'square', *fence, pen((tail, 8), (tip-.75, 8), part=1), pen(*arrowhead((tip, 8), 0, 2.5), part=1), pivots=[(8, 8)]*2)


def roadside(add):
    # One board, larger than the two of `signpost`, and the post runs on over it.
    post = pen((8, 1.75), (8, 3)), pen((8, 9), (8, 14.25))
    for name, s in (('direction-left', 1), ('direction-right', -1)):
        board = poly([(8+s*(x-8), y) for x, y in ((13.75, 2.75), (4.5, 2.75), (1.25, 6), (4.5, 9.25), (13.75, 9.25))][::s], [1, .75, .75, .75, 1])
        add(name, 'square', *post, *shell(0, board), solid=(*post, *plates(0, board)))
    # The line in the middle of the road is the mark.
    add('road-alert', 'square', pen((4.75, 1.75), (1.75, 14.25)), pen((11.25, 1.75), (14.25, 14.25)), *bang(3.5, 9, 12.25))
    # The strike went through the letter and at 12 px the two and the frame were an A. The letter is that of `parking`, a little smaller, and stands
    # to the upper left, clear of the cross. In the solid it is a unit further that way: the plate between it and the cross was a hair there.
    frame, room = [(1.5, 1.5), (14.5, 1.5), (14.5, 14.5), (1.5, 14.5)], seat(cross(*CORNER))
    x, y, r = 5.75, 5.25, 1.75
    letter = pen((x, y+5.5), (x, y)), curve(0, line((x, y), (x+r, y)), circle_arc(x+r, y+r, r, -90, 90), line((x+r, y+2*r), (x, y+2*r)))
    x, y = 4.25, 4
    hole = cut(poly([(x, y), (x+5, y), (x+5, y+5), (x+1.75, y+5), (x+1.75, y+7.25), (x, y+7.25)], [.5, 2.5, 2.5, .25, .75, .75]),
               box(x+1.75, y+1.75, x+3.5, y+3.25, [.25, .75, .75, .25]))
    add('parking-off', 'square', *open_frame(frame, 13, grow(room, .5)), *letter, *cross(*CORNER), pivots=[(8, 8), CORNER],
        solid=(*plates(0, cut(ease(cut(poly(frame, 3.25), grow(room)), .5), hole)), *cross(*CORNER)))
    # The pole of `flag`, and the cloth runs out in one round tip. It is a line of the pen and not an open frame: with square corners the tip of
    # a frame would run off the canvas. Its lower edge ends inside the pole, also a bold one.
    pole, (tip, y), foot = pen((2.75, 5), (2.75, 14.25)), (17, 6), 9.25
    slope = (foot-y)/(tip-2.75)
    add('pennant', 'square', pole, bend([(2.75, 5), (2.75, 2*y-foot), (tip, y), (3.5, foot-.75*slope)], 1.25, 1), pivots=[(2.75, 14.25), (2.75, y)],
        solid=(pole, ('B', 1, 5, [(2, 1.75), (14.5, y), (2, 10.25)])))


def draw_pins(add):
    heads(add)

    # The glass would take the foot off a pin of full size, and without its foot that is a ring. So the pin is smaller and whole, as in `map-pin-off`.
    grip = 14.25, 14.25
    add('map-pin-search', 'square', *shell(0, pin(5.25, 5.25, 4.25, 11.75)), *dot(5.25, 5.25, 1.25, 0), *loupe(11.25, 11.25, 2.25, grip),
        pivots=[(8, 8), grip])

    # The one further off is a mass with a hole for its eye: as an outline of that size it has no room for one. Its wall is as thick as the pen,
    # so it is no darker than the near one. Both are as short and round as `map-pin`.
    near, eye = pin(5.5, 8.5, 4.5, 15), (5.5, 8.5)
    far = cut(pin(12.25, 3.75, 2.75, 8, .75), disc(12.25, 3.75, 1.25))
    add('map-pins', 'square', *shell(0, near), *dot(*eye, 1.25, 0), *plates(1, far), pivots=[(8, 8), (12.25, 8)],
        solid=(*plates(0, cut(near, disc(*eye, 1.5))), *plates(1, far)))

    # `map` laid flat. Its folds are told by the zigzag of its edge alone: a crease on either side of the foot closes up at 12 px.
    sheet = [(1, 8.5), (5.5, 6.5), (10.5, 8.5), (15, 6.5), (15, 13), (10.5, 15), (5.5, 13), (1, 15)]
    stuck, eye = pin(8, 5, 4, 11), (8, 5)
    add('map-pinned', 'square', *open_frame(sheet, 5, stuck), *shell(1, stuck), *dot(*eye, 1.25), pivots=[(8, 8), (8, 10.75)],
        solid=(*plates(0, *apart(ease(cut(poly(sheet, 1.25), grow(stuck)), .5))), *plates(1, cut(stuck, disc(*eye, 1.25)))))

    # The sight of `target` about the needle of `navigation`: where one is, and not what one aims at. The strike would halve the needle.
    sight = ring_(8, 8, 5.5), *[pen(polar(8, 8, 6.25, a), polar(8, 8, 4.75, a)) for a in (0, 90, 180, 270)]
    needle = turn(poly([(8, 4.25), (10.5, 10.25), (8, 9.25), (5.5, 10.25)], [.5, .5, .75, .5]), 45)
    add('gps', 'disc', *sight, *plates(1, needle), pivots=[(8, 8)]*2)
    add('gps-off', 'disc', *sight, SLASH)


def draw_maps_and_signs(add):
    maps(add)
    globes(add)
    ways(add)
    roadside(add)


def draw(add):
    draw_pins(add)
    draw_maps_and_signs(add)
