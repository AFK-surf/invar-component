"""Folders, clipboards and tables, and what is done to a drawing."""
from math import sqrt
from icon_bodies import (
    Body, BOOKMARK, carved, CLIPBOARD, CORNER, cross, DIRECTORY, dot, FILE, five_star, FOLDER, heart_line, hours, minus, open_frame,
    padlock, pencil, query, small_cog, sparkle, tick)
from icon_cut import AIR, apart, bar, box, cut, disc, ease, grow, HALO, join, oval, pen, plates, poly, rails, round_, shell, solid, turn
from icon_geom import arrowhead, circle_arc, fillet_chain, fit_box, line, polar, rising
from icon_parts import bend, curve, moored, star, yielding

# Bodies that stand further to the upper left than those of the set, as `mail-clock` does, so that a mark over their corner stays on the
# square: a folder a unit higher, which keeps its flap and the bend beside it, the board of `clipboard-paste`, and a page of half a unit
# less all round.
RAISED = Body('tray', [(x, y-1) for x, y in FOLDER], side=11)
PAD = Body('square', [(1, 2.5), (12.5, 2.5), (12.5, 14), (1, 14)], side=10, rest=tuple(plates(0, box(4, 1, 9.5, 4.5, 1.25))))
LEAF = Body('upright', [(1.5, 1), (8.75, 1), (13, 5.25), (13, 14), (1.5, 14)], side=10)


def beat(y, left=4.75):
    """The line of `activity`, once. In the outline it runs from wall to wall. In the solid it stands free, and so it is cut as wide as the
    pen: a slit from edge to edge was grey at 12 px, and the plate fell in two."""
    return [('U', 1, 0, fillet_chain([(left, y), (5.375, y), (6.75, y-3), (9.25, y+3), (10.625, y), (16-left, y)], [0, .5, .5, .5, .5, 0]))]


def lead(x=6.75, y=15., size=8.25):
    """A small pencil whose point is at x, y. Its line, the corners of the plate that is as large, that plate, and the band across it, which
    only the solid has, as in `edit`. A frame is stretched to its box and a plate is not, so the plate is drawn a little larger: more so at
    its end, where it loses more to its corners."""
    drawn = lambda near, far: pencil(4.75, -4.75, 2.25, 3.25, 2.25, (x-near, y-size-far, x+size+far, y+near))
    (body, _), (edge, (a, b)) = drawn(0, 0), drawn(.25, .5)
    out = lambda p, q: (2*p[0]-q[0], 2*p[1]-q[1])
    return body, edge, poly(edge, 1.25), bar(out(a, b), out(b, a), AIR, False)


def before(add, name, body, mark, room, turn, filled=None, plate=None):
    """A mark with a body of its own over the lower right of another. The wall may end where its bend does, which `open_frame` takes for a
    stump and draws back to the corner before, so it is asked for half the corner and draws the whole. `plate` is the body of the solid where it is
    more than the same body cut out."""
    walls = [(kind, part, body.side, pts) for kind, part, _, pts in open_frame(body.outline, body.side/2, room)]
    add(name, body.family, *walls, *body.rest, *mark, pivots=[(8, 8), turn],
        solid=(*plates(0, plate or ease(cut(body.shape(), grow(room)), .5)), *body.rest, *(filled or mark)))


def folders(add):
    DIRECTORY.holds(add, 'folder-minus', *minus(8, 8.75))
    # What is higher than the white of a folder stands before its corner: a lock, a question mark, a gear. And the star, which is that of
    # `message-star`: small enough for the inside it lost its points at 16 px.
    x, y = 12, 11
    before(add, 'folder-lock', RAISED, padlock(x, y), round_((x, y-1, 3), (20, 20, .5), (x-2.5, 20, .5)), (x, y))
    # Its upper wall runs straight on over the question mark. Bent down beside the hook it was a second one.
    x, y = 11.75, 9
    sign, room = query(x, y), join(disc(x, y, 2.75), box(x-2.75, y, 20, 20))
    add('folder-question', 'tray', ('A', 0, 11, [(x-2.75-HALO, 13), (1, 13), *RAISED.outline[:3], (13.75, 3)]), *sign, pivots=[(8, 8), (x, y+2)],
        solid=(*plates(0, ease(cut(RAISED.shape(), grow(room)), .5)), *sign))
    before(add, 'folder-settings', RAISED, small_cog(11, 11), disc(11, 11, 4), (11, 11))
    before(add, 'folder-star', RAISED, plates(1, star(11.5, 12.25, 3.75, .5)), disc(11.5, 12, 3.5), (11.5, 12.25))


def files(add):
    FILE.holds(add, 'file-question', *query(8, 6.375, 1.75))
    FILE.holds(add, 'file-star', *plates(1, star(8, 8.5, 3.75, .5)), turn=(8, 8.5))
    add('file-pulse', FILE.family, FILE.wall(), *beat(8.5, 2.75), pivots=[FILE.pivot, FILE.middle], solid=(FILE.wall(), *carved(beat(8.5))))
    before(add, 'file-settings', LEAF, small_cog(11, 10.75), disc(11, 10.75, 4), (11, 10.75))
    before(add, 'file-clock', LEAF, hours(10.75, 10.75), disc(10.75, 10.75, 4.25), (10.75, 10.75))


def pad(room):
    """The board of a solid `PAD`, less the slit of its clip and what stands before it."""
    return ease(cut(poly(PAD.outline, [1.5, 1.5, 2.5, 2.5]), grow(solid(PAD.rest[0][3])), grow(room)), .5)


def pens(add):
    body, edge, mass, slit = lead()
    pencil_, filled = [('B', 1, 5, body)], plates(1, *apart(ease(cut(mass, slit), .25)))
    grip = 10.25, 11.5
    # The turned corner of the page is cut square by the way the pencil comes, so it has no fin beside the pencil's end.
    tip, left = edge[:2]
    way = poly([tip, left, (left[0]+20, left[1]-20), (30, 30), (tip[0], 30)], [1, 1, 0, 0, 0])
    sheet = poly(LEAF.outline, [2.5, 2.5, 0, 0, 2.5])
    before(add, 'file-pen', LEAF, pencil_, way, grip, filled, ease(cut(sheet, grow(way)), .5))
    # What the pencil does not hide of the lower right corner of the board would be two crumbs.
    corner = join(mass, box(11.5, 11.5, 30, 30))
    before(add, 'clipboard-pen', PAD, pencil_, corner, grip, filled, pad(corner))


def boards(add):
    # The board of the solid gives way to its clip, so its white is about a unit lower than that of the outline.
    wall, clip = CLIPBOARD
    board = ease(cut(poly([(2, 2.5), (14, 2.5), (14, 15), (2, 15)], [1.5, 1.5, 2.5, 2.5]), grow(solid(clip[3]))), .25)

    def holds(name, mark, low, pivots=((8, 9.5),)):
        add('clipboard-'+name, 'upright', wall, clip, *carved(mark), pivots=[(8, 8), *pivots], solid=(*plates(0, board), clip, *carved(low)))

    holds('check', tick(8, 9.25), tick(8, 10.5))
    holds('pulse', beat(9.25, 3), beat(10.5))
    # The bars of `file-chart`. Those of the solid are shorter: nearer to the slit of the clip they would run into it. All stand on one line in
    # both, or they would leave their foot in the solid as they grow.
    places = 5.5, 8, 10.5
    bars = lambda foot, *tops: [('G', i, 0, [(x, foot), (x, y)]) for i, (x, y) in enumerate(zip(places, tops), 1)]
    holds('chart', bars(11.5, 9.25, 7, 8.25), bars(11.5, 10.25, 8.75, 9.5), [(x, 11.5) for x in places])
    # Outside, as with every other thing a model works on. On the board it was the plus of a first-aid kit at 16 px.
    x, y = 12, 12
    room = box(x-3, y-3, 30, 30, [3, 0, 0, 0])
    before(add, 'clipboard-sparkle', PAD, plates(1, sparkle(x, y)), room, (x, y), None, pad(room))


def inboxes(add):
    """The tray of `inbox` with something on its way into it, out of it, or in it. `case` is that tray as wide as it is seen: a frame is
    stretched to its box and a plate is not."""
    case = lambda top, r: poly([(2.75-.1875*(top-1.5), top), (13.25+.1875*(top-1.5), top), (15.75, 14.5), (.25, 14.5)], [r, r, 3.5, 3.5])
    # The lip lies half a unit lower and is flatter: an arrow over the usual one stood in its hollow. The way in and out is open as far down
    # as the head of an arrow is wide. In the solid the front of the tray is the plate, and the arrow keeps its ink and its size: cut into a
    # closed tray, up and down were the same blot at 12 px.
    dip = lambda x, y: [(x, y), (5.125, y), (6.375, y+1.25), (9.625, y+1.25), (10.875, y), (16-x, y)]
    lip = 'U', 0, 0, fillet_chain(dip(2.75, 9.5), [0, 1.5, 1.25, 1.25, 1.5, 0])
    air = solid(fillet_chain([*dip(-4, 8.75), (20, -4), (-4, -4)], [0, 1.5, 1.25, 1.25, 1.5, 0, 0, 0], True))
    walls, front = ('A', 0, 14, [(1.75, 7), (.25, 14.5), (15.75, 14.5), (14.25, 7)]), plates(0, ease(cut(case(7, 0), air), .75))
    for name, tail, tip, way in (('inbox-down', 1.75, 7.25, 90), ('inbox-up', 7.25, 1.75, -90)):
        shaft = ('L', 1, 0, [(8, tail), polar(8, tip, -.75, way)]), ('L', 1, 0, arrowhead((8, tip), way, 2.5))
        add(name, 'square', walls, lip, *shaft, pivots=[(8, 8), (8, 4.5)], solid=(*front, *shaft))
    # The dot of `mail-dot` says that something is in it. A row in the tray was a minus, and a sheet that stood in it was a helmet at 16 px.
    spot, r = (13.25, 2.75), 1.75
    well = lambda x: fillet_chain([(x, 9), (5, 9), (6.375, 10.625), (9.625, 10.625), (11, 9), (16-x, 9)], [0, 1.75, 1.5, 1.5, 1.75, 0])
    whole = case(1.5, 1.75)
    add('inbox-full', 'square', *rails(0, yielding(whole, disc(*spot, r))), ('U', 0, 0, well(2.5)), *dot(*spot, r), pivots=[(8, 8), spot],
        solid=(*plates(0, ease(cut(whole, grow(disc(*spot, r))), .5)), ('Q', 0, 0, well(2.75)), *dot(*spot, r)))


def eraser(box):
    """The block of `eraser` and its band, in the way of `pencil`: fitted into a box."""
    (block,), (band,) = fit_box([rising([(-5.5, -3.15), (5.5, -3.15), (5.5, 3.15), (-5.5, 3.15)])], [rising([(-.9, -1.9), (-.9, 1.9)])], box)
    return block, band


def tools(add):
    # The tool stands over the whole width of what it works on: over a short bar at its side it is `edit` and `eraser`. The wave is low under
    # the point and high under the barrel, so the pencil is hardly smaller than there. It turns where the fingers hold it.
    (body, band), wave = pencil(box=(2.75, 1, 13.5, 11.75)), fillet_chain([(1.75, 13), (5.25, 14.65), (10.5, 11.5), (14.25, 13.75)], [0, 2, 2.5, 0])
    add('pencil-scribble', 'square', ('U', 0, 0, wave), ('B', 1, 5, body), pivots=[(8, 8), (7.25, 7.25)],
        solid=(('U', 0, 0, wave), ('B', 1, 5, body), ('G', 1, 0, band)))
    # The stroke as it was, and behind the eraser what is left of it.
    (block, band), strokes = eraser((2.5, 1, 13.75, 12.25)), ((1.75, 5.75), (8.75, 10), (13, 14.25))
    add('eraser-line', 'square', *[pen((a, 14.25), (b, 14.25)) for a, b in strokes], ('B', 1, 6, block), ('G', 1, 0, band), pivots=[(8, 8), (8, 8)])
    # The lasso leaves its lower right free, and there the sparkle stands: over the loop it took the end off it, and in it the two were an eye.
    # The loose end swings both ways, as that of `lasso`, and hangs as deep as the sparkle: bent one way only it was the tail of a speech bubble.
    tied, star, rope = (3.5, 8.75), (12.25, 12), turn(oval(8, 5.25, 6.75, 9, 3), -14, (8, 5.25))
    r, sway = 2.75, (6.25, 8.75)
    add('lasso-sparkle', 'square', curve(0, circle_arc(*sway, r, 180, 110), circle_arc(*polar(*sway, 2*r, 110), r, -70, 0)),
        *rails(0, moored(rope, disc(*tied, 1))), *plates(1, sparkle(*star)), pivots=[tied, star])


def frames(add):
    # `crop`, smaller, and the arrow comes round the corner that is free. Its head stands on the grid, as that of every round arrow.
    x, y = 6.5, 9.5
    elbows = [bend([(x-2.75*s, y-4.75*s), (x-2.75*s, y+2.75*s), (x+4.75*s, y+2.75*s)], [0, 1.5, 0]) for s in (1, -1)]
    tip, r = (14.25, 4.75), 5.5
    hub = tip[0]-tip[1]-r*sqrt(2)+1.75+r, 1.75+r
    way, end = circle_arc(*hub, r, 240, 315), polar(*tip, -.9, 45)
    add('crop-rotate', 'square', *elbows, curve(1, way, line(way[-1], end)), ('L', 1, 0, arrowhead(tip, 45, 2.5)), pivots=[(8, 8), hub])
    # The frame and the grips of `bounding-box`, and the grips are pulled: two towards each other, or two the same way.
    for name, corners in (('perspective', [(5, 2.75), (11, 2.75), (13.5, 13.25), (2.5, 13.25)]),
                          ('skew', [(5.75, 2.75), (13.5, 2.75), (10.25, 13.25), (2.5, 13.25)])):
        add(name, 'square', ('U', 0, 0, fillet_chain(corners, .5, True)), *plates(1, *[box(x-1.5, y-1.5, x+1.5, y+1.5, 1) for x, y in corners]),
            pivots=[(8, 8), (8, 8)])
    # The sister of `inspect`: the same pointer in the same place, and it holds the corner that is drawn out. Only two sides are seen whole: what
    # looked out of the other two beside the pointer were crumbs.
    a, b, arm, pointer = 1, 13, 2.5, poly([(6, 6), (15, 9.25), (11.25, 11.25), (9.25, 15)], [.75, .5, .5, .5])
    dashes = [('A', 0, 10, c) for c in ([(a, a+arm), (a, a), (a+arm, a)], [(b-arm, a), (b, a), (b, a+arm)], [(a+arm, b), (a, b), (a, b-arm)])]
    dashes += [pen((6.25, 1.75), (7.75, 1.75)), pen((1.75, 6.25), (1.75, 7.75))]
    add('marquee', 'square', *dashes, *shell(1, pointer), pivots=[(8, 8), (6, 6)], solid=(*dashes, *plates(1, pointer)))


def taken_off(add):
    # What was given to a thing is taken off it again, and all five say so with the cross. A strike says it of the heart alone: at 12 px the star
    # is a knot, the bookmark loses its notch and is `smartphone-off`, the flag loses its cloth and the tag its hole. So the drawing stays whole,
    # smaller where it has to be, as the pin is in `pin-off`, and at least one unit clear of its cross.
    def beside(name, *body, **more):
        add(name, 'square', *body, *cross(*CORNER), pivots=[(8, 8), CORNER], **more)
    # The star is the smallest and stands a little further out: it points at the cross with a foot.
    beside('star-off', ('B', 0, 3, [(.75+.7*(x-1), .75+.7*(y-1.25)) for x, y in five_star()[0][3]]))
    beside('heart-off', ('V', 0, 0, [(1+.8*(x-1), 1+.8*(y-2)) for x, y in heart_line(cleft=.625)]))
    beside('tag-off', ('B', 0, 6, [(1+.74*x, 1+.74*y) for x, y in ((0, 0), (7, 0), (14, 7), (7, 14), (0, 7))]), *dot(4.75, 4.75, part=0))
    # The pole is that of `flag`, the cloth half a unit less high, and under it is the place for the cross.
    pole, cloth = pen((2.75, 2.75), (2.75, 14.25)), [(2, 1), (14, 1), (11.5, 4.75), (14, 8.5)]
    beside('flag-off', pole, ('A', 0, 6, [(2, 7.75), *cloth, (3.25, 8.5)]), solid=(pole, ('B', 0, 6, [*cloth, (2, 8.5)]), *cross(*CORNER)))
    # The bookmark has the room inside, where `bookmark-plus` holds its plus.
    BOOKMARK.holds(add, 'bookmark-off', *cross(*BOOKMARK.middle))


def draw_folders_and_boards(add):
    def kept(name, *parts, **more):
        """In the box of the file, the folder and the tray they stand beside, wherever their mark draws the middle to."""
        add(name, *parts, seated=False, **more)

    for part in (folders, files, pens, boards, inboxes):
        part(kept)


def draw_editing_marks(add):
    tools(add)
    frames(add)
    taken_off(add)


def draw(add):
    draw_folders_and_boards(add)
    draw_editing_marks(add)
