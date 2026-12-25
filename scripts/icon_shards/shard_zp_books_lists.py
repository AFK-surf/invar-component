"""Archives, disks, boards, books and notes, and lists, filters and searches."""
from icon_bodies import (
    CLIPBOARD, CLOUD_BODY, CORNER, arrow, bang, carved, cloud_line, cross, little_heart, little_spanner, loupe, minus, padlock, play_mark, plus, small_cog, tick)
from icon_cut import SLASH, apart, bar, box, cut, disc, ease, fold, grow, join, mirror, pen, plates, poly, rails, round_, shell, shift, solid, turn
from icon_geom import arrowhead, circle_arc, fillet_chain
from icon_parts import bead, bend, curve, engraved, numeral, star, steady, yielding

# As long as that of `image-off` and a quarter of a unit more at either end: here the strike begins on a corner, and its ends have to stand clear.
ACROSS = *SLASH[:3], [(1.75, 1.75), (14.25, 14.25)]


def crates(add):
    # The box of `archive`, half a unit higher and half a unit deeper: that is the air a mark has under the lid and over the floor.
    lid, front = lambda low: ('B', 0, 6, [(1, 1), (15, 1), (15, low), (1, low)]), [(2, 6), (14, 6), (14, 15), (2, 15)]
    for name, mark, y in (('archive-x', cross, 10), ('archive-check', tick, 9.875)):
        add(name, 'tray', lid(6.5), ('A', 0, 13, [*front[1:], front[0]]), *carved(mark(8, y)), pivots=[(8, 8), (8, y)],
            solid=(lid(5), ('B', 0, (13, 0), front), *carved(mark(8, y+.5))))
    # Of the lid the strike leaves a crumb at the left, and that is left out: its line begins and ends on the axis of the strike, or its round
    # ends look out over it.
    lid = 'A', 0, 6, [(2.5, 1.5), (15, 1.5), (15, 7), (6.5, 7)]
    add('archive-off', 'tray', lid, ('A', 0, 13, [(14, 6.5), (14, 14.5), (2, 14.5), (2, 7)]), ACROSS,
        solid=(*shell(0, ease(cut(box(1, 1.5, 15, 5.5, 1.5), poly([(-2, -3), (18, 17), (-2, 17)])), .5)),
               ('B', 0, (13, 0), [(2, 6.5), (14, 6.5), (14, 14.5), (2, 14.5)]), ACROSS))


def floppy(x, y, side, cut_):
    """The corners of the disk of `save`."""
    return [(x, y), (x+side-cut_, y), (x+side, y+cut_), (x+side, y+side), (x, y+side)]


def disks(add):
    # The disk in front is a unit larger than the sheet of `copy`, for it has something on it: the label and the shutter of `save`, the shutter as
    # wide inside as two lines are thick, or it is a hole. In the solid it keeps its foot, as there, or it is the letter A.
    back, front = floppy(1, 1, 11, 3), floppy(4, 4, 11, 3)
    label = lambda y: ('G', 1, 0, [(8.25, y), (10.25, y)])
    add('save-all', 'square', ('A', 0, 8, [(1, 9.25), (1, 1), (9.25, 1)]), ('B', 1, 8, front), label(7.25),
        ('Q', 1, 0, fillet_chain([(7.25, 14), (7.25, 10.5), (11.75, 10.5), (11.75, 14)], [0, 1, 1, 0])), pivots=[(8, 8), (9.5, 9.5)],
        solid=(*plates(0, ease(cut(poly(back, 2), grow(poly(front, 2))), .5)),
               *plates(1, cut(poly(front, 2), box(6.75, 9.75, 12.25, 13, 1))), label(6.75)))
    # Label and shutter both lie on the strike. The label stands in what is over it, and the shutter is left out: one side of it was a stray letter.
    # The wall ends free over the foot of the strike, as that of `image-off`.
    disk, label = floppy(1.5, 1.5, 13, 3.75), lambda x, y: ('G', 0, 0, [(x, y), (x+1.5, y)])
    add('save-off', 'square', ('A', 0, 9, [(10.25, 14.5), (1.5, 14.5), (1.5, 5.75)]), ('A', 0, 9, [(2.25, 1.5), *disk[1:3], (14.5, 10.25)]),
        label(8.75, 5.5), ACROSS,
        solid=(('B', 0, 9, disk), label(9.75, 5.25), ACROSS))


def boards(add):
    wall, clip = CLIPBOARD
    board = lambda low: ease(cut(poly([(2, 2.5), (14, 2.5), (14, 15), (2, 15)], [1.5, 1.5, 2.5, 2.5]), box(4, -2, 12, low, 2.25)), .25)
    add('clipboard-minus', 'upright', wall, clip, *carved(minus(8, 9.25)), pivots=[(8, 8), (8, 9.25)],
        solid=(*plates(0, board(6)), clip, *carved(minus(8, 10.25))))
    # What `clipboard-paste` takes from the board goes onto it here. The board stands to the left, open where the arrow comes in. In the solid the
    # arrow would part it, so there it is inside, as in `install`. An arm that ends within 2.25 of an edge is taken for a seam and runs on through
    # it, so the slit of the clip is a hair less deep, and the board keeps its size under a thin pen. The wall runs on under the clip, which gives
    # way to a thin pen.
    y = 9.25
    add('clipboard-copy', 'square', ('A', 0, 10, [(4.5, 2.5), (1, 2.5), (1, 15), (12.5, 15), (12.5, y+2.5)]),
        ('A', 0, 10, [(9, 2.5), (12.5, 2.5), (12.5, y-2.5)]), *plates(0, box(4, 1, 9.5, 4.5, 1.25)), *arrow(9.75, y, 180, 4.5),
        pivots=[(8, 8), (9.75, y)],
        solid=(*steady(0, board(5.9), solid(clip[3])), *carved(arrow(8, 10.45, 180, 2.75, 2.25))), body=shell(0, box(1, 2.5, 12.5, 15, 2.5)))


# The cover of `book` and the leaves at its foot. The same a little smaller and further to the upper left, for what stands before its corner.
COVER, LEAVES = [box(2.25, y, 13.75, 15, [2.25, .75, .75, 2.25]) for y in (1, 10.5)]
LESS, UNDER = [box(1.5, y, 13, 14.5, [2.25, .75, .75, 2.25]) for y in (1, 10)]


def volume(add, name, mark, turn=(8, 6.25)):
    """The book of `dictionary` with a mark on its cover. `mark` is made for its height: a quarter over the middle of the white, where a level line
    is sharp at 12 px, and half a unit more in the solid, where the white is another one. The slit leaves the back as thick as it is before a
    corner mark: any thinner, and it is cut through under a thin pen."""
    add(name, 'upright', *shell(0, COVER), *shell(0, LEAVES), *carved(mark(6.25)), pivots=[(8, 8), turn],
        solid=(*plates(0, *engraved(COVER, pen((4, 11.5), (15, 11.5)))), *carved(mark(5.75))))


def behind_a_mark(add, name, mark, room, turn):
    add(name, 'square', *[p for s in (LESS, UNDER) for p in rails(0, yielding(s, room))], *mark, pivots=[(8, 8), turn],
        solid=(*plates(0, *apart(ease(cut(LESS, grow(room), bar((2.75, 11), (15, 11))), .25))), *mark))


def books(add):
    for name, mark in (('plus', plus), ('check', tick), ('x', cross)):
        volume(add, 'book-'+name, lambda y: mark(8, y))
    volume(add, 'book-heart', lambda y: plates(1, little_heart(8, y-.875, 1.5, 6.75)))
    volume(add, 'book-wrench', lambda y: little_spanner(8, y)[0], little_spanner(8, 6.25)[1])
    # On the cover the glass was a letter and the headphones a horseshoe at 12 px. The glass has the air of that of `image-search`, for it swings.
    hub, hold = 10.75, (14.25, 14.25)
    behind_a_mark(add, 'book-search', loupe(hub, hub, hold=hold), join(disc(hub, hub, 3.5), box(hub, hub, 20, 20)), hold)
    # Those of `headphones`, smaller, and drawn as they are: the bow comes straight down, is the outer wall of a cup and turns round it. A cup is
    # nearly twice as thick as the bow, or the two are a horseshoe. The book gives it a quarter more air, for the ends of its leaves point at it.
    x, y, r, out = 11.25, 10.75, 3, 4
    left = fillet_chain([(x-r, 12), (x-r+1.25, 12), (x-r+1.25, 14.25), (x-r, 14.25), (x-r, y)], [0, .5, .5, .5, 0])
    phones = [curve(1, left, circle_arc(x, y, r, 180, 360), [(2*x-u, v) for u, v in reversed(left)]),
              *[pen((x+s*(r-.625), 12.5), (x+s*(r-.625), 13.75), part=1) for s in (-1, 1)]]
    behind_a_mark(add, 'book-headphones', phones, join(disc(x, y, out), box(x-out, y, 20, 20, 0)), (x, y))

    # Two that lie on each other, the lower one longer. They are known by their leaves, which stand back a little between the covers: any deeper
    # and the covers were the legs of an A. Their backs are on opposite sides, or the pile is a B. In the solid what is enclosed is full, and the
    # covers still stand out over it.
    def lying(left, right, top, over):
        low, r = top+4.5, 2.25
        parts = bend([(right-.75, top), (left+.75, top), (left+.75, low), (right-.75, low)], [0, r, r, 0]), pen((right-2.75, top), (right-2.75, low))
        plate = ease(cut(box(left, top-.75, right, low+.75, [3, .75, .75, 3]), box(right-2, top+.75, 20, low-.75, .5)), .5)
        return ([(k, p, s, [(left+right-u, v) for u, v in pts]) for k, p, s, pts in parts], mirror(plate, (left+right)/2)) if over else (parts, plate)

    upper, lower = lying(2, 13.5, 1.75, True), lying(1, 15, 9.75, False)
    add('books', 'square', *upper[0], *lower[0], solid=plates(0, upper[1], lower[1]))
    # Books are solid here: as frames they are `library` with a line under it. The last one leans, and stands on its corner.
    row, foot, corner = [box(x, y, x+2.75, 11, .75) for x, y in ((2, 2.5), (5.75, 1))], 11, 11.5
    add('bookshelf', 'square', *plates(0, *row), *[pen((a, 12.75), b) for a, b in ((1.75, (14.25, 12.75)), (4, (4, 14.25)), (12, (12, 14.25)))],
        *plates(1, turn(box(corner, 2.75, corner+2.75, foot, .75), -14, (corner, foot))), pivots=[(8, 8), (corner, foot)])


def notes(add):
    # The fold is what names it, so it stays, a little smaller, and the mark stands in the white over it. It begins a unit and a half before the cut
    # and not a unit and a quarter as in `sticky-note`, or a fold as small as this is a dark lump under the bold pen.
    note = poly([(1.5, 1.5), (14.5, 1.5), (14.5, 10.75), (10.75, 14.5), (1.5, 14.5)], [2.25, 2.25, 1, 1, 2.25])
    # The tick is wider than the plus and has its foot over the fold: it stands a little further to the right and
    # higher, about as far from the walls as from the fold.
    for name, mark, at in (('note-plus', plus, (6.75, 6.75)), ('note-check', tick, (7, 6.25))):
        add(name, 'square', *shell(0, note), fold(0, 9.25, 9.25, 13.75, 13.75), *carved(mark(*at)), pivots=[(8, 8), at])
    # Three rings, for two are those of `calendar`: as far apart as the corners let them, and they end in the edge as those do. Carried on into the
    # sheet they were a comb over its text. The rows are those of `clipboard-list`, in the middle of the white.
    add('notepad', 'upright', *shell(0, box(2, 2.5, 14, 15, 2.5)), *[('S', 0, 0, [(x, 1.75), (x, 3)]) for x in (4.75, 8, 11.25)],
        *[('G', i, 0, [(5.5, y), (x, y)]) for i, x, y in ((1, 10.5, 7.25), (2, 8.5, 10.25))], pivots=[(8, 8), (5.5, 7.25), (5.5, 10.25)])


def clouds(add):
    # Not in the middle of the cloud but between its two clefts, as far from the one as from the other and from the base: two arms point at them.
    # On the base line of `cloud`, for the one takes the place of the other.
    CLOUD_BODY.holds(add, 'cloud-x', *cross(8.6875, 8.5625), turn=(8.6875, 8.5625), seated=False)
    # Higher than `cloud`, as the folder behind a lock is. The right lobe goes with the corner.
    high = shift(solid(cloud_line()), 0, -1.5)
    x, y, hub = 12, 11, 11
    for name, mark, at, room in (('lock', padlock(x, y), (x, y), round_((x, y-1, 3), (20, 20, .5), (x-2.5, 20, .5))),
                                 ('settings', small_cog(hub, hub), (hub, hub), round_((hub, hub, 4), (20, 8.5, .5), (20, 20, .5)))):
        add('cloud-'+name, 'square', *rails(0, yielding(high, room)), *mark, pivots=[(8, 8), at],
            solid=(*plates(0, ease(cut(high, grow(room)), .5)), *mark))


def footnotes(add):
    # A line of text with a number at its end, the rule, and the note under it. The number stands higher than the line does: on one foot with it, it
    # was the number of the row.
    rows = [pen((1.75, y), (x, y)) for x, y in ((10.25, 7.25), (14.25, 10.75), (7.75, 14.25))]
    add('footnote', 'square', *rows, *numeral(1, 11, 6.25, 3, 4.5, 0))


def filters(add):
    # `funnel`, in the same rows and with the same shoulders and foot, but slimmer and further to the left, so that it stays whole beside its mark.
    # Its white takes none, and a mark over its corner would take half of the spout, by which it is known.
    body = poly([(0, 2.25), (11.75, 2.25), (8, 9), (8, 14.75), (3.75, 14.75), (3.75, 9)], [1.25, 1.25, 1.5, 1.25, 1.25, 1.5])
    for name, mark in (('funnel-plus', plus(*CORNER)), ('funnel-x', cross(*CORNER))):
        add(name, 'square', *shell(0, body), *mark, pivots=[(8, 8), CORNER], solid=(*plates(0, body), *mark), seated=False)
    # The rows and the place of `filter-x`. A tick is lower than that cross, so it has its usual size.
    add('filter-check', 'square', pen((1.75, 2.75), (14.25, 2.75)), pen((4.25, 6.75), (11.75, 6.75)), *tick(8, 12), pivots=[(8, 8), (8, 12)])


def lists(add):
    # The rows of `list-plus`, and the mark on the last of them. A minus there is one more row, so that one has no icon. The tick is the
    # widest of them: it ends where the first row does, and the last row leaves it the air the others have.
    right, y = 12.25, 11.75
    for name, x, mark, end in (('list-check', 11.875, tick(11.875, y), 6.75), ('list-x', right, cross(right, y), 7.25),
                               ('list-video', right, plates(1, play_mark(10.5, y)), 7.25)):
        add(name, 'square', *[pen((1.75, row), (to, row)) for to, row in ((14.25, 2.75), (10, 7.25), (end, y))], *mark, pivots=[(8, 8), (x, y)])
    # From the last row back to the first. The head brings a piece of the line along, as that of `text-wrap` does. A round arrow of this size
    # has its own head in its white. The line is straight for a unit and more behind the barbs before it bends down, and its foot
    # stops well before the last row, or the two are one broken line.
    add('list-restart', 'square', *[pen((1.75, y), (4.75, y)) for y in (3.75, 8.25, 12.75)],
        bend([(8.75, 12.75), (14.25, 12.75), (14.25, 3.75), (11.25, 3.75)], [0, 2.5, 2.5, 0]), pen((11.5, 3.75), (8.9, 3.75), part=1),
        ('L', 1, 0, arrowhead((8, 3.75), 180, 2.5)), pivots=[(8, 8), (8, 8)])


def glasses(add):
    # The glass of `search-x`. The tick stands where its three ends are about equally far from the ring: with its middle on that of the glass
    # it touched the ring under the bold pen. So did a taller bang; this one has the size of that of `settings-alert`.
    glass, at = (*shell(0, disc(6.75, 6.75, 5.75)), pen((10.25, 10.25), (14.25, 14.25))), (6.625, 7.125)
    add('search-check', 'disc', *glass, *carved(tick(*at)), pivots=[(8, 8), at])
    add('search-alert', 'disc', *glass, *bang(4.25, 6, 8.75, 1, 6.75), pivots=[(8, 8), (6.75, 6.75)])


def order(add):
    # The exact mirror of `toggle`. A hollow knob of this size has a pinhole.
    track = box(1, 3.5, 15, 12.5, 4.5)
    add('toggle-off', 'strip', *shell(0, track), bead(5.5, 8, 2, 1), pivots=[(8, 8), (5.5, 8)], solid=(*plates(0, cut(track, disc(5.5, 8, 2.25))), *plates(1)))
    # The steps of `podium` as three blocks under the star of the set. As one line under it they were the shoulders of a figure, and walled
    # in as `podium` is they close at 12 px.
    add('ranking', 'square', *plates(0, box(1, 10.75, 5, 15, .75), box(6, 8.5, 10, 15, .75), box(11, 12, 15, 15, .75)),
        *plates(1, star(8, 4, 3.75, corner=.5)), pivots=[(8, 8), (8, 4)])
    # The rows are read the way the arrow goes, so it points down in both and only they change. By itself `sort-asc` is the same order of no
    # matter what.
    for name, ends in (('sort-amount-asc', (10.75, 12.5, 14.25)), ('sort-amount-desc', (14.25, 12.5, 10.75))):
        add(name, 'square', *[pen((9.25, y), (x, y)) for y, x in zip((3.75, 8.25, 12.75), ends)],
            pen((4.25, 1.75), (4.25, 13.35), part=1), ('L', 1, 0, arrowhead((4.25, 14.25), 90, 2.5)), pivots=[(8, 8), (4.25, 8)], seated=False)


def draw_shelves(add):
    crates(add)
    disks(add)
    boards(add)
    books(add)
    notes(add)
    clouds(add)
    footnotes(add)


def draw_lists_and_filters(add):
    filters(add)
    lists(add)
    glasses(add)
    order(add)


def draw(add):
    draw_shelves(add)
    draw_lists_and_filters(add)
