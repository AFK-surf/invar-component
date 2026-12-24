"""Files and folders with a mark, and what is moved into them and out of them."""
from math import sqrt

from icon_bodies import (
    BESIDE, CORNER, DIRECTORY, FILE, LEAF, RAISED, arrow, bang, before, carved, crest, cross, dot, little_heart, loupe, low_bang, note, open_frame,
    percent, phone_line, play_mark, seat, small_link, tick)
from icon_cut import HALO, PEN, SLASH, apart, box, cut, disc, ease, grow, join, pen, plates, poly, rail, round_, shell
from icon_geom import arrowhead, circle_arc, fillet_chain, polar, round_arrow
from icon_parts import CORNER_MARKS, bead, bend, curve, dome, engraved
from icon_shards.shard_o_dates_talk import letter
from icon_shards.shard_q_struck_marked import pictured
from icon_shards.shard_zd_folders_editing import lead


def upright_key(x, y, part=1):
    """A key that stands, 5.5 x 8.75, for a body that is higher than wide. `y` is the middle of its ring, an open line, so that it stays a ring in
    the solid. A ring of 1.75 had a pinhole for a white under the heavy pen. Its one tooth is its foot and ends under the edge of the ring: with a
    second there is no white between the two."""
    return [curve(part, circle_arc(x, y, 2, 90, 449)), ('L', part, 0, [(x, y+2), (x, y+5.25), (x+2, y+5.25)])]


def small_eye(x, y, part=1):
    """`eye` at half its size, 7 across: two equal circles that meet in a lens, solid as the small padlock is, with a hole for the pupil. With a
    white round the pupil as in the large one there were three greys at 12 px."""
    half, r, tip = 3.5, 4, .75
    drop = sqrt((r-tip)**2-(half-tip)**2)
    return plates(part, cut(round_((x, y+drop, r), (x+half-tip, y, tip), (x, y-drop, r), (x-half+tip, y, tip)), disc(x, y, 1)))


def rosette(x, y, part=1):
    """The seal of `certificate` as a mark on a page: larger, and with a hole, or it is a dark tie at 16 px. And what a body keeps clear of."""
    body = ease(join(disc(x, y, 3), poly([(x-2, y-.75), (x+2, y-.75), (x+2, y+5.5), (x, y+4.25), (x-2, y+5.5)], 0)), .25)
    return plates(part, cut(body, disc(x, y, 1.25))), join(disc(x, y, 3), box(x-2, y, x+2, 20, 0))


def held(add):
    """What has its room in the white of the page."""
    FILE.holds(add, 'file-x', *cross(8, 8.25))
    FILE.holds(add, 'file-alert', *bang(4.75, 8, 10.75, 1))
    # As wide as the star of `file-star`. At seven units it was the darkest thing in a row of pages.
    FILE.holds(add, 'file-heart', *plates(1, little_heart(8, 7.25, 1.5, 6.75)), turn=(8, 8.25))
    # Half a unit lower than the others: its line points at the cut corner. So does the bar of the T.
    FILE.holds(add, 'file-percent', *percent(8, 8.75))
    # Without the feet of `doc-type`: at this size they are drops that hang from the bar. Any wider and the bar meets the cut corner.
    FILE.holds(add, 'file-type', pen((5.75, 6.25), (10.25, 6.25), part=1), pen((8, 6.25), (8, 11), part=1))
    # The person of `calendar-user` and of `id-card`, larger. On the floor of the page as in `folder-user` it left the upper half bare.
    FILE.holds(add, 'file-user', *plates(1, disc(8, 6.25, 1.5), dome(8, 11.5, 2.75)))
    # Leaning, as `key` does, it would run into both walls. A quarter off the middle, away from the cut corner, which its ring comes near.
    FILE.holds(add, 'file-key', *upright_key(7.75, 6.5))
    FILE.holds(add, 'file-eye', *small_eye(8, 8.25))


def fronted(add):
    """What has a body of its own and stands before the lower right of the page."""
    x, y = 11.25, 10.75
    before(add, 'file-shield', LEAF, shell(1, crest(x, 7.25, 14.75)), round_((x-2, y-2, 1.75), (20, y-2, 1.75), (20, 20, 1), (x-2, 20, 1.75)), (x, y))
    x, y = 11.25, 9.5
    before(add, 'file-badge', LEAF, *rosette(x, y), (x, y))
    # Its three rows stand on the rows of pixels at 12 px.
    x, y = 10.5, 11.25
    before(add, 'file-link', LEAF, *small_link(x, y), (x, y))


def done(add):
    """What is done with the whole page, and what became of it."""
    # The crack of `heart-broken`, from the edge inwards. Torn right through, each half with a wall of its own, it was a grey band at 12 px. In the
    # solid it is a line of the pen too and leaves the page the way it comes. It begins well outside: a line that ends near an edge is taken for a
    # slit, which is thinner and has no round end.
    run = [(7, 1.75), (5.5, 5.5), (9.5, 7.5), (8, 11.25)]
    add('file-broken', 'upright', FILE.wall(), ('U', 0, 0, fillet_chain(run, [0, .5, .5, 0])), pivots=[(8, 8)],
        solid=(FILE.wall(), ('Q', 0, 0, fillet_chain([(8.3, -1.5), *run[1:]], [0, .75, .75, 0]))))
    # As large as the other pages. Inside the arrow it was a letter in a ring. In the solid the cut corner ends blunt over the ring.
    before(add, 'file-sync', LEAF, *coming_round(), plate=ease(cut(LEAF.shape(), grow(coming_round()[1]), box(11.5, -4, 20, 20)), .75))
    # In the corners of `scan`, where `scan-text` has its rows. A line across a page as large as the others was the lid of a pot.
    sheet = poly([(4.5, 3.75), (8.75, 3.75), (11.5, 6.5), (11.5, 12.25), (4.5, 12.25)], [1.25, .5, .5, 1.25, 1.25])
    add('file-scan', 'square', *CORNER_MARKS, *shell(1, sheet), pivots=[(8, 8)]*2, solid=(*CORNER_MARKS, *plates(1, sheet)))
    # The page behind looks out at the upper right, where its corner is cut too. That tells the pair from the two squares of `copy`. It is the last
    # part: a hand pulls it up a little, as the one in `images`.
    front, back = [(1.5, 4), (7.25, 4), (10.5, 7.25), (10.5, 15), (1.5, 15)], [(5.5, 1), (11.25, 1), (14.5, 4.25), (14.5, 12), (5.5, 12)]
    leaf, next_ = (poly(points, [2, .75, .75, 2, 2]) for points in (front, back))
    add('files', 'square', ('B', 0, 8, front), *open_frame(back, 8, leaf, part=1), pivots=[(8, 8)]*2,
        solid=(('B', 0, 8, front), *plates(1, ease(cut(next_, grow(leaf)), .5))))
    # Narrower than the full page, on which the strike ran from bend to bend: here it goes through the straight of both walls, as in
    # `smartphone-off`, and the corner above it stays whole. It is a little longer, as that of `image-off`.
    add('file-off', 'upright', ('B', 0, 10, [(3, 1), (9.5, 1), (13.5, 5), (13.5, 15), (3, 15)]), (*SLASH[:3], [(2, 2), (14, 14)]))


def coming_round():
    """The arrow of `cloud-sync` where it stands there, before the lower right of a body, what the body keeps clear of, and its middle."""
    at, r = (10.5, 10.75), 3.75
    return [(kind, 1, 0, [(x+at[0]-8, y+at[1]-8) for x, y in run]) for kind, run in zip('US', round_arrow(r, 36, 12, 3.25))], disc(*at, r+PEN/2), at


def little_folder(x, y, wide, high, tab, step, corner=1):
    """The silhouette of `folder` small enough to be a part: its tab is as wide and as high as a pixel needs."""
    return poly([(x, y), (x+tab, y), (x+tab+step, y+step), (x+wide, y+step), (x+wide, y+high), (x, y+high)],
                [corner, .75, .75, corner, corner, corner])


def open_right(add, name, mark, left, room, turn, end=13.75):
    """The folder of `folder-question`: its upper wall runs straight on to `end` over a mark that is taller than the white. Bent down beside a
    thin mark it was a second one. `left` is where the mark begins, `room` what the solid gives up for it."""
    add(name, 'tray', ('A', 0, 11, [(left-HALO, 13), (1, 13), *RAISED.outline[:3], (end, 3)]), *mark, pivots=[(8, 8), turn],
        solid=(*plates(0, ease(cut(RAISED.shape(), grow(room)), .5)), *mark))


def in_the_white(add):
    x, y = DIRECTORY.middle
    DIRECTORY.holds(add, 'folder-check', *tick(x, y))
    DIRECTORY.holds(add, 'folder-x', *cross(x, y))
    # The sign of `calendar-alert`. That of `cloud-alert` is higher than there is room for here: it had half a unit to the floor. Its middle is a
    # quarter lower than that of the others, for the shoulder of the folder comes down beside its stem. Over the corner it stood where the wall would
    # be, and the folder was broken.
    DIRECTORY.holds(add, 'folder-alert', *low_bang(x, 9), turn=(x, 9))
    # The arrow of `folder-up`, turned about where it stands. A quarter higher, in the middle of the others, it is a plus at 12 px.
    DIRECTORY.holds(add, 'folder-down', *arrow(x, 9, 90, 2, 2.25))
    # The brackets of `file-code`, further apart: here is the room for it, and at 12 px the two are not an eye. They stand a quarter lower
    # than the middle of the others, as the arrow does: under the slope of the tab, so that the white over them is the white under them.
    DIRECTORY.holds(add, 'folder-code', *[pen((x+s*1.75, 7.25), (x+s*3.25, 9), (x+s*1.75, 10.75), part=1) for s in (-1, 1)])
    DIRECTORY.holds(add, 'folder-video', *plates(1, play_mark(x-1.75, y)))
    DIRECTORY.holds(add, 'folder-heart', *plates(1, little_heart(x, 7.875, 1.5, 6.75)))
    # One hill and a sun, as in `file-image`. A lower hill shut to a speck of white under the bold pen.
    DIRECTORY.holds(add, 'folder-image', bend([(2, 11.75), (5.75, 8), (10.75, 13)], [0, 1.25, 0]), *dot(10.75, 7.75, 1.25))
    # The white is wide and low, so the key lies in it. Its tooth is its end: with a tip behind it there were three ends in three pixels.
    DIRECTORY.holds(add, 'folder-key', curve(1, circle_arc(6.25, y, 1.75, 0, 359)), pen((8, y), (11.5, y), (11.5, y+2), part=1))


def over_the_corner(add):
    # Both walls end before the head of the arrow: one that came down on the right ran into it.
    arrow_, ring, at = coming_round()
    open_right(add, 'folder-sync', arrow_, 6, join(ring, box(13.75, -4, 20, 20)), at, 12)
    x, foot = 12, 12.75
    open_right(add, 'folder-music', note(x, foot), x-3.25, box(x-3.25, foot-6.25, 20, 20, [3.5, 0, 0, 0]), (x, foot))
    # The bay of a round mark runs out straight, or it leaves a horn at the edge.
    hub, hold = 10.75, (14.25, 14.25)
    before(add, 'folder-search', RAISED, loupe(hub, hub, hold=hold), disc(hub, hub, 3.5), hold,
           plate=ease(cut(RAISED.shape(), box(6.25, 6.25, 20, 20, 4.5)), .5))
    # Its three rows stand on the rows of pixels at 12 px, as in `file-link`.
    x, y = 10.5, 11.25
    before(add, 'folder-link', RAISED, *small_link(x, y), (x, y))
    # The pencil of `file-pen`, before the folder as it is before the board of `clipboard-pen`. The wall stops a quarter of a unit sooner than the
    # plate does, or the bold pen joins its end to that of the pencil.
    body, _, mass, slit = lead()
    corner = join(mass, box(11.5, 11.5, 30, 30))
    before(add, 'folder-pen', RAISED, [('B', 1, 5, body)], grow(corner, .25), (10.25, 11.5), plates(1, *apart(ease(cut(mass, slit), .25))),
           ease(cut(RAISED.shape(), grow(corner)), .5))
    before(add, 'folder-shield', RAISED, shell(1, crest()), box(8.75, 7.75, 20, 20, 1), (12, 11.5))


WAYS = ('up', -90), ('down', 90)


def level(x, tip, y, reach=2.25):
    """An arrow along a row, from `x` to its tip, as that of `folder-move`."""
    way = 0 if tip > x else 180
    return [('L', 1, 0, [(x, y), polar(tip, y, -.75, way)]), ('L', 1, 0, arrowhead((tip, y), way, reach))]


def passing(add):
    """A page an arrow comes into, and one that it leaves. Both keep the cut corner, by which they are pages and not the doors of `log-in` and
    `log-out`. The one stands as far to the right as the other does to the left, and the arrow is in the same row of both: under the cut
    corner, and where a level line is sharp at 12 px."""
    y, cut_, bay = 8.75, 4.25, 4
    into, out = level(1.75, 9.25, y), level(6.5, 14.25, y)
    a, b = 3.5, 15
    # The wall opens round the shaft alone, as that of `folder-move` does. In the solid there is a little more than air before the tip: it goes
    # that way.
    add('file-import', 'square', ('A', 0, 10, [(a, y-3.25), (a, 1), (b-cut_, 1), (b, 1+cut_), (b, 15), (a, 15), (a, y+3.25)]), *into,
        pivots=[(8, 8), (9.25, y)],
        solid=(*plates(0, poly([(a, 1), (b-cut_, 1), (b, 1+cut_), (b, 15), (a, 15), (a, y+bay), (11.25, y+bay), (11.25, y-bay), (a, y-bay)],
                               [2.5, 1, 1, 2.5, 1, .25, .5, .5, .5])), *into))
    # Here the head stands where the wall was, and the cut stops short of it. In the solid both ends are blunt and stand over each other: run
    # out to the arrow, the cut was a horn.
    a, b, end = 1, 12.5, 10.75
    add('file-export', 'square', ('A', 0, 10, [(b-cut_+2.75, 3.75), (b-cut_, 1), (a, 1), (a, 15), (10.5, 15)]), *out,
        pivots=[(8, 8), (14.25, y)],
        solid=(*plates(0, poly([(a, 1), (b-cut_, 1), (end, 1+end-b+cut_), (end, y-bay), (4.75, y-bay), (4.75, y+bay), (end, y+bay), (end, 15),
                                (a, 15)], [2.5, 1, .5, .25, .5, .5, .25, .75, 2.5])), *out))


def marked(add):
    # In the hollow, where `phone-outgoing` has its arrow, and as far to the right. A longer one ran into the ear under the bold pen.
    add('phone-forward', 'square', ('V', 0, 0, phone_line()), *arrow(12, 4.25, 0), pivots=[(8, 8), (12, 4.25)])
    for name, way in WAYS:
        beside, over = arrow(*BESIDE, way), arrow(*CORNER, way)
        pictured(add, 'image-'+name, beside, seat(beside), BESIDE)
        letter(add, 'mail-'+name, (1, 1.5, 14.5, 12), (4.25, 7.5), (4, 7), over)
    # `book` without its ribbon. The arrow stands in the white over the pages, and in the solid in what is left over the slit.
    cover, pages = box(2.25, 1, 13.75, 15, [2.25, .75, .75, 2.25]), box(2.25, 10.5, 13.75, 15, [2.25, .75, .75, 2.25])
    down = lambda y: arrow(8, y, 90, 2, 2.25)
    add('book-down', 'upright', *shell(0, cover), *shell(0, pages), *down(6.5), pivots=[(8, 8), (8, 6.5)],
        solid=(*plates(0, *engraved(cover, pen((3.5, 11.5), (15, 11.5)))), *carved(down(6))))


def figures(add):
    # A nought is a counter first: it stays open in the solid. It is a little larger than that of `binary`, and there is about as much air between two
    # as over the head of the arrow. Where there is only one, the figure stands over the middle of its arrow.
    nought = lambda x: ('U', 0, 0, rail(box(x, 1.75, x+3.25, 6.75, 1.5)[0], True))
    for name, point, noughts, tail, tip in (('decimal-increase', 2, (4.75, 11), 1.75, 14.25), ('decimal-decrease', 5, (7.75,), 14.25, 1.75)):
        add(name, 'square', bead(point, 6.5, 1), *[nought(x) for x in noughts], *level(tail, tip, 12.25), pivots=[(8, 8), (tip, 12.25)])


def lists(add):
    # Beside rows the signs of `chevrons-down-up` were a cross at 12 px. Further apart they are two again, each beside a row of its own.
    add('list-collapse', 'square', *[pen((1.75, y), (6, y)) for y in (3.75, 8.25, 12.75)],
        pen((9.25, 3), (11.75, 5.5), (14.25, 3), part=1), pen((9.25, 13.5), (11.75, 11), (14.25, 13.5), part=2),
        pivots=[(8, 8), (11.75, 4.25), (11.75, 12.25)])


def draw_files(add):
    held(add)
    fronted(add)
    done(add)


def draw_folders(add):
    def kept(name, *parts, **more):
        """In the box of the folders they stand beside, wherever their mark draws the middle to."""
        add(name, *parts, seated=False, **more)

    in_the_white(kept)
    over_the_corner(kept)
    # As `image-off`: on the full strike a frame is a box cut in two, so this one is a little longer and both of its ends stand clear. The step of
    # the tab runs along the strike, so it lies further to the right than in `folder`: there it left a sliver of white between the two.
    wide, across = [(1, 2), (7.5, 2), (9.5, 4), (15, 4), (15, 14), (1, 14)], (*SLASH[:3], [(2, 2), (14, 14)])
    kept('folder-off', 'tray', ('A', 0, 11, [(9.75, 14), (1, 14), (1, 5.25)]), ('A', 0, 11, [(2.75, 2), *wide[1:4], (15, 10.75)]), across,
         solid=(('B', 0, 11, wide), across))
    # Two of them on a trunk, as large as it allows, so that both are drawn as the others are. Three small ones were blots on a branch.
    leaves = [little_folder(5.5, y, 9.5, 6.25, 2.75, 1.5, 1.5) for y in (1, 8.75)]
    trunk = bend([(1.75, 1.75), (1.75, 12.5), (6.25, 12.5)], [0, 2, 0]), pen((2.5, 4.75), (6.25, 4.75))
    add('folder-tree', 'square', *[p for leaf in leaves for p in shell(0, leaf)], *trunk, solid=(*plates(0, *leaves), *trunk))
    # Of the one behind, what looks out over the first and beside it.
    front, back = [(1, 4.5), (5.5, 4.5), (7.5, 6.5), (12.5, 6.5), (12.5, 15), (1, 15)], [(3.75, 2), (8, 2), (10, 4), (15, 4), (15, 12.5)]
    add('folders', 'square', ('B', 0, 10, front), ('A', 1, 10, back), pivots=[(8, 8)]*2,
        solid=(('B', 0, 10, front), *plates(1, ease(cut(poly([*back, (3.75, 12.5)], [1.5, 2.5, 2.5, 2.5, 1, 0]), grow(poly(front, 2.5))), .75))))


def draw_moved(add):
    passing(add)
    marked(add)
    figures(add)
    lists(add)


def draw(add):
    draw_files(add)
    draw_folders(add)
    draw_moved(add)
