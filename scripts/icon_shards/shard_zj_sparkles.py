"""What a model makes, works on or works in: a known thing with a sparkle."""
from functools import partial
from math import asin, degrees, sqrt

from icon_bodies import Body, FRAME, LAPTOP, LEAF, PHONE, RAISED, before, carved, dot, open_frame, person, phone_line, shield_line, sparkle
from icon_cut import (
    AIR, HALO, apart, bar, box, common, cut, disc, ease, fold, grow, mirror, oval, pen, plates, poly, rails, ribbon, shell, shift, solid, trim, turn)
from icon_geom import arrowhead, belt, circle_arc, clockwise_shell, fillet_chain, gear_from_circles, line, polar, stadium
from icon_parts import CORNER_MARKS, bead, bend, cloud, curve, spark, steady, yielding
from icon_shards.shard_o_dates_talk import letter
from icon_shards.shard_q_struck_marked import WINDOW, near_hill
from icon_shards.shard_zd_folders_editing import eraser, lead
from icon_shards.shard_zm_dates_clocks import LEFT, gives_way


def small_picture(x, y):
    """The picture of `text-wrap-image`, with its upper left corner at x, y: too small for a sun and for a hill of the pen, so the hill is a
    mass. Returned are its outline and its solid."""
    frame, corners = box(x, y, x+8.5, y+8, 2), [(x, y), (x+8.5, y), (x+8.5, y+8), (x, y+8)]
    peak = poly([(x-5.75, y+11.25), (x+3.25, y+3.25), (x+12.25, y+8.75)], [0, .75, 0])
    hill = lambda inset: ease(common(peak, grow(frame, -inset)), .25)
    return (('B', 0, 8, corners), *steady(0, hill(.75))), plates(0, cut(frame, hill(1.5)))


def elbows(x=6.5, y=9.5, half=2.75, reach=4.75):
    """The two brackets of `crop` as they stand in `crop-rotate`, where the upper right is left to something else."""
    return [bend([(x-half*s, y-reach*s), (x-half*s, y+half*s), (x+reach*s, y+half*s)], [0, 1.5, 0]) for s in (1, -1)]


def lens(x, y, half=6.5, r=7.5, tip=.75):
    """The lens of `eye` about x, y, a unit less wide."""
    drop = sqrt((r-tip)**2-(half-tip)**2)
    return belt((x, y+drop, r), (x+half-tip, y, tip), (x, y-drop, r), (x-half+tip, y, tip))


def helped(add):
    """The sparkle stands beside a thing that is whole. A pointer, an eye and two brackets are known by their ends, and those are what it
    would have taken off them."""
    def beside(name, *body, star=STAR, solid=None):
        gem = plates(1, sparkle(*star))
        add(name, 'square', *body, *gem, pivots=[(8, 8), star], **({'solid': (*solid, *gem)} if solid else {}))

    beside('text-sparkle', *[pen((1.75, y), (x, y)) for x, y in ((7.25, 3.75), (14.25, 8.75), (9.25, 13.75))])
    # A word that dies away: each bar is shorter than the one before it, and so the sparkle has its place.
    beside('waveform-sparkle', *[pen((x, 9.75-h), (x, 9.75+h)) for x, h in ((1.75, 1.5), (4.875, 4.5), (8, 3), (11.125, 1.5), (14.25, .75))])
    # The pointer of `mouse-pointer`, by four fifths.
    beside('cursor-sparkle', ('B', 0, 4, [(1+.8*x, 4.25+.8*y) for x, y in ((0, 0), (13.25, 5), (7.25, 7.25), (5, 13.25))]))
    beside('crop-sparkle', *elbows())
    beside('eye-sparkle', ('V', 0, 0, lens(7.5, 10.5)), *dot(7.5, 10.5, 1.5, 0))
    # In the frame, as everything is that `scan` finds. Over a corner it took that corner's place, and three corners are no frame.
    beside('scan-sparkle', *CORNER_MARKS, star=(8, 8))
    # Over the long side, as with `pencil-sparkle`: at the end of the block it was a spark that flew off it. A frame is stretched to its box and
    # a plate is not, so the block of the solid is drawn larger by what its corners lose. Its slit is cut here, or it would run on into the star.
    near, far, lost = (4.5, 1.5), (15, 12), 1.5*(sqrt(2)-1)
    (block, band), (edge, (p, q)) = eraser((*near, *far)), eraser((*[v-lost for v in near], *[v+lost for v in far]))
    slit = bar(*[(a[0]+2*(a[0]-b[0]), a[1]+2*(a[1]-b[1])) for a, b in ((p, q), (q, p))], AIR, False)
    # The stroke begins where the block has passed. As long as that of `eraser` it ran under the lower corner, and the two met under the bold pen.
    line_ = pen((9.25, 14.25), (14.25, 14.25))
    beside('eraser-sparkle', ('B', 0, 6, block), ('G', 0, 0, band), line_, star=(3.75, 3.75),
           solid=(*plates(0, *apart(ease(cut(poly(edge, 1.5), slit), .25))), line_))


def pictures(add):
    # A small picture in the corner of the size it grows to. The head of the arrow is the third corner of that. Alone, the arrow sent the picture
    # away, as in `external-link`. The corners are half a unit shorter than those of `scan`, so all three stand as far from the picture.
    picture, filled = small_picture(1, 7)
    larger = [('A', 0, 11, c) for c in ([(1, 4.5), (1, 1), (4.5, 1)], [(15, 11.5), (15, 15), (11.5, 15)])]
    way = pen((10.25, 5.75), polar(14.25, 1.75, .9, 135), part=1), ('L', 1, 0, arrowhead((14.25, 1.75), -45, 3))
    add('image-upscale', 'square', *picture, *larger, *way, pivots=[(8, 8), STAR], solid=(*filled, *larger, *way))
    # The picture is as it was, and there is more of it on one side. In the middle of four corners it was a picture that is scanned. The sun
    # stands well to the right of the crest, as in `file-image`: over it the two were the head and the shoulders of `portrait`.
    frame, hill, sun = ('B', 0, 11, [(1, 1.5), (10, 1.5), (10, 14.5), (1, 14.5)]), near_hill(4, 8.25, 5), dot(6.25, 5.25, 1.25, 0)
    more = [('A', 1, 10, [(11.5, y), (15, y), (15, y+down)]) for y, down in ((1.5, 4.25), (14.5, -4.25))]
    add('image-expand', 'square', frame, ('U', 0, 0, hill), *sun, *more, pivots=[(8, 8)]*2, solid=(frame, ('Q', 0, 0, hill), *sun, *more))

    # The pencil of `file-pen`. A picture is known by all four of its corners, so the one over the pencil stays, and the wall ends level with the
    # pencil's end. Of the hill there is the crest, as in `image-search`. Its line in the solid is cut here, or it would run on through the pencil.
    body, edge, mass, slit = lead()
    (x, y), left, top = edge[0], edge[1], 6.75
    room = poly([(x, y), left, (sum(left)-top, top), (30, top), (30, 30), (x, 30)], [1, 1, 1, 0, 0, 0])
    sheet = Body('square', [(1, 1), (14, 1), (14, 13.5), (1, 13.5)], side=12)
    walls = [(kind, part, sheet.side, pts) for kind, part, _, pts in open_frame(sheet.outline, sheet.side/2, room)]
    crest = trim(near_hill(5, 6.5, 6), grow(mass, HALO))[0]
    seam = ribbon(fillet_chain([(-2, 13.5), (5, 6.5), (14, 15.5)], [0, 1.25, 0]), AIR)
    add('image-pencil', 'square', *walls, ('U', 0, 0, crest), *dot(9.75, 4.75, part=0), ('B', 1, 5, body), pivots=[(8, 8), (10.25, 11.5)],
        solid=(*plates(0, *apart(ease(cut(sheet.shape(), grow(room), seam, disc(9.25, 4.25, 1)), .25))),
               *plates(1, *apart(ease(cut(mass, slit), .25)))))


# The sparkle has one size and two places. It stands free in the upper right. What is known by its upper edge (the turned corner of a page,
# the tab of a folder, the flap of a letter, the band of a calendar, the head of a table, the lights of a window) keeps that whole, and has it
# over the lower right as `clipboard-sparkle` does, where its sisters have their marks too.
# To each belongs what a line keeps clear of, and the bay it takes out of a plate: a round one that ends in the edge on a curve leaves a horn
# there, so it runs out straight.
STAR, FOOT = (12.25, 3.75), (12, 12)
GEM, LOW_GEM = [plates(1, sparkle(*at)) for at in (STAR, FOOT)]
ROOM, BAY = disc(*STAR, 2.75), box(8.25, -4, 20, 7.75, [0, 0, 0, 3.75])
NOOK = box(9, 9, 30, 30, [3, 0, 0, 0])


def lit(add, name, walls, plate, *rest, cuts=None):
    """A body with the sparkle in its upper right. `rest` is what else is seen of it: ink in the outline, a cut in the solid, or there `cuts`."""
    add(name, 'square', *walls, *rest, *GEM, pivots=[(8, 8), STAR],
        solid=(*plates(0, *apart(ease(cut(plate, BAY), .5))), *carved(rest if cuts is None else cuts), *GEM))


def beside(add, name, *body, full=()):
    """A body that leaves the upper right free by itself. `full` is the filled one, where it is drawn another way."""
    add(name, 'square', *body, *GEM, pivots=[(8, 8), STAR], solid=(*full, *GEM) if full else ())


def opened(add, name, walls, plate, *rest, holes=()):
    """A body that gives way to the sparkle. `rest` is what else is drawn on it, `holes` what that is in the solid."""
    beside(add, name, *walls, *rest, full=plates(0, cut(ease(cut(plate, BAY), .5), *holes)))


def draw_made_better(add):
    helped(add)
    pictures(add)


def draw_made_by_a_model(add):
    # `terminal`, half a unit lower, so that the sparkle looks out over it as over `smart-display`.
    screen = [(1, 2.5), (15, 2.5), (15, 14.5), (1, 14.5)]
    lit(add, 'terminal-sparkle', open_frame(screen, 11, ROOM), poly(screen, 2.75), pen((5, 7.5), (6.5, 9), (5, 10.5)), pen((9, 10.5), (11, 10.5)))
    # The body of `book`. Its ribbon hangs where the sparkle stands, and the sparkle takes its place.
    book = box(1.5, 1, 13, 15, [2.25, .75, .75, 2.25])
    lit(add, 'book-sparkle', rails(0, yielding(book, ROOM)), cut(book, bar((2.25, 11.5), (20, 11.5))), *rails(0, [bend([(12.25, 11.25), (2.25, 11.25), (2.25, 12.75)], [0, 1.5, 0])[3]]), cuts=[])
    # The corner that is turned down is that of `note-plus`, on the side where every note has it, and the sparkle stands across from it, as it does
    # beside `pencil-sparkle`. Right over the fold it left a stump of the wall between the two, and in the solid a thin arm.
    note, at = poly([(1.75, 2.25), (14.75, 2.25), (14.75, 10.75), (10.25, 15.25), (1.75, 15.25)], [2.25, 2.25, 1, 1, 2.25]), (3.75, 3.75)
    ear, gem = fold(0, 9.5, 10, 14, 14.5), plates(1, sparkle(*at))
    add('note-sparkle', 'square', *rails(0, yielding(note, mirror(ROOM))), ear, *gem, pivots=[(8, 8), at],
        solid=(*plates(0, *apart(ease(cut(note, mirror(BAY)), .5))), ear, *gem))
    # The sparkle has a quarter of the ball to itself: only the rim runs into it, and every other line ends on the next one. Cut off one unit short
    # of it, the meridian on the right was a stub. In the solid the ends of the middle are blunt, as in `globe-clock`, and its pieces keep their size
    # under a thin pen, as those of `globe` do, or they are splinters.
    x, y, r, bow = 6.75, 9.25, 5.5, 7.75
    hub, pole = sqrt(bow**2-r**2), degrees(asin(r/bow))
    ball, far = disc(x, y, r+.75), turn(oval(x, y, r+.75, 8.25, 1.5), 90, (x, y))
    halves, quarter = bar((-2, y), (18, y)), box(8.25, -4, 20, y, 0)
    add('globe-sparkle', 'square', *rails(0, trim(circle_arc(x, y, r, -45, 315), grow(ROOM, HALO))), curve(0, line((x-r, y), (x+r, y))),
        curve(0, circle_arc(x+hub, y, bow, 180+pole, 180-pole)), curve(0, circle_arc(x-hub, y, bow, 0, pole)), *GEM, pivots=[(8, 8), STAR],
        solid=(*steady(0, *[p for body in (cut(ball, grow(far, .5)), grow(far, -.5)) for p in apart(ease(cut(body, halves, quarter), .25))]), *GEM))
    # Between the brackets, where `code-xml` has its stroke: over one of them it stood on its end, and the two were a scribble at 12 px. They stand
    # half a unit further apart than those of `code`.
    add('code-sparkle', 'square', pen((4.75, 4.25), (1.5, 8), (4.75, 11.75)), pen((11.25, 4.25), (14.5, 8), (11.25, 11.75)),
        *plates(1, sparkle(8, 8)), pivots=[(8, 8), (8, 8)])

    before(add, 'file-sparkle', LEAF, LOW_GEM, NOOK, FOOT)
    before(add, 'folder-sparkle', RAISED, LOW_GEM, NOOK, FOOT)
    # The window of `window-plus` and the frame of `table`, which stand where those do: for the sparkle the seat would lift both by half a unit.
    still = partial(add, seated=False)
    before(still, 'window-sparkle', WINDOW, LOW_GEM, NOOK, FOOT)
    # The head of `table` is whole, and the wall on the right ends in its corner. In the solid the second column is a plate beside the sparkle: with
    # a bay in it, it was an arm and a leg.
    table = Body('tray', FRAME, side=12, rest=(('G', 0, 0, [(2, 6.25), (14.125, 6.25)]), ('G', 0, 0, [(5.25, 6.25), (5.25, 13)])))
    before(still, 'table-sparkle', table, LOW_GEM, box(9, 8, 30, 30, [3, 0, 0, 0]), FOOT, plate=ease(cut(table.shape(), box(8, 6.25, 30, 30, 0)), .5))
    letter(add, 'mail-sparkle', (1, 1.5, 14.5, 12), (4.25, 7.5), (4, 7), LOW_GEM, NOOK, turn=FOOT)
    # As a lock is on `calendar-lock`: no wall comes down to the sparkle from the band.
    gives_way(add, 'calendar-sparkle', LOW_GEM, FOOT, box(9, 6.75, 20, 20, 3), sheet=LEFT)


def draw_works_with_a_model(add):
    # ------------------------------------------------------------ whole beside it
    # The figure of `user-plus`.
    beside(add, 'user-sparkle', *person(5.75, 2.25, 1.75, 9.75, base=14, legs=1))
    beside(add, 'phone-sparkle', ('V', 0, 0, phone_line()))
    # A little slimmer than `mic` and moved to the left. The cradle hangs a quarter lower, so that its end stands in the hollow of the sparkle
    # with a unit of air all round, and both its arms are of one length.
    x, r = 5.75, 4.25
    beside(add, 'mic-sparkle', ('V', 0, 0, clockwise_shell(stadium((x, 3.5), (x, 6.25), 2.5))),
           curve(0, circle_arc(x, 6.5, r, 180, 0)), pen((x, 6.5+r), (x, 14.25)), pen((x-2, 14.25), (x+2, 14.25)))
    # The pair of `music`, smaller, under a beam that rises to the sparkle. A single note had its flag there, and the two were an N at 12 px.
    beside(add, 'music-sparkle', bead(3, 13, 2), bead(8.5, 12, 2), pen((4.25, 13), (4.25, 7.75), (9.75, 6.75), (9.75, 12)))
    # Whole and lower, with a lens that opens less than that of `video`. In the body, where `video-plus` has its mark, the sparkle was a plus.
    beside(add, 'video-sparkle', ('B', 0, 8, [(1, 5.5), (9.5, 5.5), (9.5, 15), (1, 15)]),
           ('U', 0, 0, fillet_chain([(9, 9.25), (14.25, 8), (14.25, 13.25), (9, 12)], [0, .75, .75, 0])),
           full=(('B', 0, 10, [(1, 5.5), (9.5, 5.5), (9.5, 15), (1, 15)]),
                  *plates(0, poly([(10.5, 9.25), (15, 7.75), (15, 13.5), (10.5, 12)], [.5, 1, 1, .5]))))
    # The wheel of `settings-check`. The gear of `settings` itself, opened for the sparkle, was a broken ring with a hook at its end.
    wheel, axle = solid(gear_from_circles(6.25, 9.75, 6, 5.25, 4.1, .5, 1.25)), (6.25, 9.75)
    beside(add, 'settings-sparkle', *plates(0, cut(wheel, disc(*axle, 2.25))), full=plates(0, cut(wheel, disc(*axle, 1.75))))
    # `flask`, slimmer, for the lip has to end before the sparkle. In the glass there is no room for it: its points all but touched the walls.
    x = 5.75
    jar = poly([(x-2, 1), (x+2, 1), (x+2, 4.75), (x+5.75, 15), (x-5.75, 15), (x-2, 4.75)], [.25, .25, .5, 1.5, 1.5, .5])
    lip, level = pen((x-2.5, 1.75), (x+2.5, 1.75)), pen((x-2.75, 9.75), (x+2.75, 9.75))
    beside(add, 'flask-sparkle', *shell(0, jar), lip, level,
           full=(*plates(0, ease(cut(jar, box(0, -2, 16, 3.5, 0), disc(x, 11, .75), disc(x-2.25, 12, .75)))), lip))

    # ------------------------------------------------------------ opened for it
    # The hump of the camera is further to the left than on `camera`: its first slope is seen, and the sparkle stands where the other was. The
    # lens goes with it, and in the solid it is smaller, or there is no wall between it and the bay.
    case = solid(fillet_chain([(1, 4.5), (3.75, 4.5), (4.75, 3), (10, 3), (11, 4.5), (15, 4.5), (15, 15), (1, 15)],
                              [2.25, .5, .75, .75, .5, 2.5, 2.5, 2.5], True))
    lens = 7.25, 9.25
    opened(add, 'camera-sparkle', rails(0, yielding(case, ROOM)), case, ('C', 0, 0, [lens, (3.25, 0)]), holes=[disc(*lens, 2.5)])
    # Not in the middle, where `shield-check` has its tick: there it was the cross of a first-aid kit at 12 px.
    crest = shift(solid(shield_line()), -1.5)
    opened(add, 'shield-sparkle', rails(0, yielding(crest, ROOM)), crest)
    # The phone of `smartphone-check`.
    aside = [(x-1, y) for x, y in PHONE.outline]
    opened(add, 'smartphone-sparkle', open_frame(aside, PHONE.side, ROOM), poly(aside, PHONE.side/4), ('G', 0, 0, [(6, 11), (8, 11)]),
        holes=[box(5.25, 10.25, 8.75, 11.75, .75)])

    # ------------------------------------------------------------ in it
    # What stands over a cloud is weather, what stands in it is what the service does. The crown and the right lobe are a quarter larger than
    # those of `cloud`, or the points of the sparkle would run into the clefts. The sparkle is a tenth smaller than where it stands free: so there is a
    # unit of white before each of its points.
    puff, at = cloud((4.5, 10, 3.5), (8.75, 7, 4.75), (11.75, 10.25, 3.25)), (8.5, 8.125)
    add('cloud-sparkle', 'tray', *shell(0, puff), *plates(1, spark(*at, 2.25)), pivots=[(8, 8), at])
    LAPTOP.holds(add, 'laptop-sparkle', *plates(1, sparkle(*LAPTOP.middle)))
    # `cpu`, its frame half a unit wider on every side, so that the sparkle has a unit of air where the core was. Its pins are
    # a set of equal things, so it is listed beside `cpu` in MANY.
    legs = [pen(*run) for q in (6, 10) for run in ([(q, 1.75), (q, 3)], [(q, 14.25), (q, 13)], [(1.75, q), (3, q)], [(14.25, q), (13, q)])]
    add('cpu-sparkle', 'square', ('B', 0, 10, [(2.5, 2.5), (13.5, 2.5), (13.5, 13.5), (2.5, 13.5)]), *plates(1, sparkle(8, 8)), *legs,
        pivots=[(8, 8), (8, 8)])


def draw(add):
    draw_made_better(add)
    draw_made_by_a_model(add)
    draw_works_with_a_model(add)
