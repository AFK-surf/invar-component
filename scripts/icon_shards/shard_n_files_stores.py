"""What is kept, and what is done with it: the pages of a file, then folders, clouds, drives, bins, boxes and parcels."""
from icon_bodies import (CLOUD_BODY, CORNER, DIRECTORY, FILE, FOLDER, PEN, arrow, bang, carved, cloud_line, cross, dot, loupe, minus, note,
                         padlock, play_mark, plus, tick)
from icon_cut import SLASH, apart, bar, box, cut, disc, ease, plates, poly, rails, shell
from icon_geom import arrowhead, chain, circle_arc, line, polar, round_arrow
from icon_parts import bend, cloud, dome, yielding


def files(add):
    FILE.holds(add, 'file-minus', *minus(8, 8.25))
    # As much white between the two as over and under them, or they are one plus-minus sign.
    FILE.holds(add, 'file-diff', *plus(8, 6.5, 1.75), *minus(8, 11.25, 1.75))
    FILE.holds(add, 'file-check', *tick(8, 8.25))
    for name, way in (('file-up', -90), ('file-down', 90)):
        FILE.holds(add, name, *arrow(8, 8.25, way))
    FILE.holds(add, 'file-lock', *padlock(8, 8))
    # The glass turns about the end of its handle, as that of `search` does.
    glass = 7.75, 7.75
    hold = polar(*glass, 4.25, 45)
    FILE.holds(add, 'file-search', *loupe(*glass, 2.25, hold), turn=hold)
    # One hill, as in `images`. Ground that rises again behind it is the curve of a chart.
    FILE.holds(add, 'file-image', bend([(2.5, 12), (5.75, 8.75), (11, 14)], [0, 1.25, 0]), *dot(9.75, 7, 1.25))
    FILE.holds(add, 'file-audio', *note(8, 10.25))
    FILE.holds(add, 'file-video', *plates(1, play_mark(5.75, 8.25, 4.75, 5.5)))
    # As far from each other as from the wall. The highest is in the middle, as in `chart-bar`: three that rise are the strength of a signal.
    bars = [(5.375, 8.5), (8, 5.25), (10.625, 7)]
    add('file-chart', FILE.family, FILE.wall(), *[('G', i, 0, [(x, 11), (x, y)]) for i, (x, y) in enumerate(bars, 1)],
        pivots=[FILE.pivot, *[(x, 11) for x, _ in bars]])
    # The head and the first column, as in `table`, and one row more: three fields alone are the plan of a page, or a window. The
    # head ends under the cut corner, where the wall runs straight again.
    FILE.holds(add, 'file-table', *[('L', 1, 0, [(3, y), (13, y)]) for y in (7.75, 10.75)], ('L', 1, 0, [(6.25, 7.75), (6.25, 14)]))
    # The zip runs out of the page's upper edge into its pull. Teeth beside it are loose crumbs at 12 px. The slot is as large
    # as the pull allows, or that is a lock. The line ends in the head of the pull, and is still in it when that has run up a little.
    pull = cut(box(5.25, 5.25, 10.75, 12.25, 1.75), box(6.75, 7.25, 9.25, 10.75, 1.25))
    FILE.holds(add, 'file-zip', ('L', 0, 0, [(8, 2), (8, 5.75)]), *plates(1, pull))


def unit(y):
    """A flat drive: one of the two that `server` is made of, its lamp at the right as on `hard-drive`."""
    return ('B', 0, 8, [(1, y), (15, y), (15, y+6), (1, y+6)]), ('K', 0, 0, [(11.5, y+3), (.75, 0)])


def bins(add):
    """The bin of `trash`, and what is done with it."""
    lid = ('L', 0, 0, [(1.75, 3.75), (14.25, 3.75)]), *plates(0, box(5.75, 1, 10.25, 4, [1.25, 1.25, .25, .25]))
    pail = poly([(2.75, 5.5), (13.25, 5.5), (12.25, 15), (3.75, 15)], [.25, .25, 2.75, 2.75])
    add('trash-x', 'square', ('A', 0, 11, [(2.8, 4.25), (3.75, 15), (12.25, 15), (13.2, 4.25)]), *lid, *carved(cross(8, 9)),
        pivots=[(8, 8), (8, 9)], solid=(*plates(0, pail), *lid, *carved(cross(8, 10))))
    # The pail is too narrow for the head of an arrow, so the arrow stands where its right wall was, nearly as tall. Over the
    # corner it left a stump of that wall. In the solid, where a cut takes less room than a line, it is in the pail.
    x, tip = 11.75, 7
    add('trash-restore', 'square', bend([(3.6, 4.25), (4.4, 14.25), (8.25, 14.25)], [0, 2, 0]), *lid,
        ('L', 1, 0, [(x, 14.25), (x, tip+.85)]), ('L', 1, 0, arrowhead((x, tip), -90, 2.5)), pivots=[(8, 8), (x, 11)],
        solid=(*plates(0, pail), *lid, *carved(arrow(8, 10.25, -90, 2.25, 2.25))))


def parcel(add, name, mark):
    """The parcel of `package`. Its tape ends at the seam: the front is taken by the mark."""
    whole = poly([(4, 1.5), (12, 1.5), (15, 6), (15, 14.5), (1, 14.5), (1, 6)], [1, 1, .75, 2, 2, .75])
    left = min(p[0] for _, _, _, pts in mark for p in pts)-PEN/2-.25  # a quarter more than air: an arrow goes that way
    top = cut(poly([(4, 1.5), (12, 1.5), (15, 6.25), (1, 6.25)], [1, 1, .5, .5]), bar((8, 0), (8, 9)))
    add(name, 'square', *rails(0, yielding(whole, box(left, 8.5, 17, 17, .75))), ('G', 0, 0, [(2, 6.75), (14, 6.75)]),
        ('G', 0, 0, [(8, 2.5), (8, 6.75)]), *mark, pivots=[(8, 8), CORNER],
        solid=(*plates(0, *apart(ease(top)), box(1, 7.25, left-1, 14.5, [.25, .25, .5, 2])), *mark))


def stores(add):
    # ------------------------------------------------------------ folders
    DIRECTORY.holds(add, 'folder-up', *arrow(8, 9, -90, 2, 2.25))
    # The head stands under the tab, where the folder is higher, and leaves the way before it free. The wall stops where its
    # corners do: a straight piece more is a stump beside the shaft. Solid, the arrow is free like that of `folder-up`: a shaft
    # that opens the wall is a hairline under a bold head.
    y, tip = 8, 7.25
    into = lambda x: [('L', 1, 0, [(x, y), (tip-.6, y)]), ('L', 1, 0, arrowhead((tip, y), 0, 2.25))]
    add('folder-move', 'tray', ('A', 0, 11, [(1, 4.75), *FOLDER, (1, 11.25)]), *into(1.75), pivots=[(8, 8), (tip, y)],
        solid=(('B', 0, 11, FOLDER), *carved(arrow(8, 8.75, 0, 2.5, 2.25))))
    # The person of `square-user`: its shoulders stand on the floor. Over the corner of the folder it was a dot and a loose arc.
    DIRECTORY.holds(add, 'folder-user', ('K', 1, 0, [(8, 7.5), (1.25, 0)]), ('U', 1, 0, circle_arc(8, 13.75, 3.25, 195, 345)),
                    solid=plates(0, cut(DIRECTORY.shape(), disc(8, 7.25, 1.5), dome(8, 12.5, 3))))
    # `git-branch` with one bend: the branch leaves the trunk at its foot, or the three knots and the bend are one lump. A commit
    # on its line is a ring in the middle of a band, and that is a clasp.
    head, foot, tip = (4.75, 5.75), (4.75, 10.5), (10.75, 7.5)
    DIRECTORY.holds(add, 'folder-git', *[('K', 1, 0, [p, (1.25, 0)]) for p in (head, foot, tip)], ('L', 1, 0, [head, foot]),
                    bend([tip, (tip[0], foot[1]), foot], [0, 2, 0], 1))

    # ------------------------------------------------------------ clouds
    CLOUD_BODY.holds(add, 'cloud-check', *tick(8.25, 8))
    # Under the middle of the crown, where the cloud is highest, with as much air over it as under it.
    CLOUD_BODY.holds(add, 'cloud-alert', *bang(5.5, 7.75, 10.25, 1, 8.75))
    left, right = lambda a: (*polar(4.5, 10, 2.75, a), 0), lambda a: (*polar(12, 10.5, 2.25, a), 0)
    # The partner of `cloud-upload`. Its head is in the mouth, so the mouth is wider. It comes out of the cloud and does not
    # stand in it: with a shaft up to the crown the cloud was the top of a tree.
    over = [(x, y-1.25) for x, y in cloud_line(PEN/2, (left(125), right(60)))]
    add('cloud-download', 'tray', ('T', 0, 0, over), ('L', 1, 0, [(8, 8), (8, 13.35)]), ('L', 1, 0, arrowhead((8, 14.25), 90, 2.5)),
        pivots=[(8, 8), (8, 11)],
        solid=(('V', 0, 0, cloud_line()), ('G', 1, 0, [(8, 5.75), (8, 10.25)]), ('G', 1, 0, arrowhead((8, 11), 90, 2.5))))
    # The arrow of `rotate-cw` about a cloud that stands. In or under the large cloud a round arrow is so small that its head
    # fills it, and two heads leave no room for the flat foot of the cloud. The crown keeps clear of the head. The cloud is
    # drawn as the others are: solid, it was a lump in a ring.
    small, (run, head) = cloud((5.75, 9.25, 1.75), (7.75, 8, 2.5), (10, 9.25, 1.75), nick=.5), round_arrow()
    turn = ('U', 1, 0, run), ('S', 1, 0, head)
    add('cloud-sync', 'disc', *shell(0, small), *turn, pivots=[(8, 8), (8, 8)], solid=(*plates(0, small), *turn))
    add('cloud-off', 'tray', ('V', 0, 0, cloud_line()), SLASH)

    # ------------------------------------------------------------ drives
    # The arc runs straight before its head begins. While it still bends there, it fills the side of the head it bends to. It is
    # as wide as the drive has room for, and its tail ends higher than its head.
    x, y, r = 9.25, 5, 3.25
    add('backup', 'square', *unit(9), ('U', 1, 0, chain(line((x-r, y+1.1), (x-r, y)), circle_arc(x, y, r, 180, 360), line((x+r, y), (x+r, y+.75)))),
        ('L', 1, 0, arrowhead((x-r, y+2), 90, 2.5)), pivots=[(8, 8), (x, y)])
    # The knot on the line is that of `git-commit`. A solid one was the heaviest spot, and at the very bottom.
    y, r = 12.25, 2.5
    add('network-drive', 'square', *unit(1), ('L', 0, 0, [(8, 6.5), (8, y-r+.75)]), ('C', 0, 0, [(8, y), (r, 0)]),
        *[('L', 0, 0, [(8+s*6.25, y), (8+s*(r-.75), y)]) for s in (-1, 1)])

    # ------------------------------------------------------------ boxes and bins
    # Under the lid there are six units: an arrow that stands free in them is a mushroom. It stands on the floor of the box.
    add('archive-restore', 'tray', ('B', 1, 6, [(1, 1.5), (15, 1.5), (15, 7), (1, 7)]), ('A', 0, 13, [(14, 6.5), (14, 14.5), (2, 14.5), (2, 6.5)]),
        ('G', 0, 0, [(8, 13.5), (8, 9.65)]), ('G', 0, 0, arrowhead((8, 8.75), -90, 2.25)), pivots=[(8, 8), (8, 7)],
        solid=(('B', 1, 6, [(1, 1.5), (15, 1.5), (15, 5.5), (1, 5.5)]), ('B', 0, (13, 0), [(2, 6.5), (14, 6.5), (14, 14.5), (2, 14.5)]),
               *carved(arrow(8, 10.5, -90, 1.75, 2.25, 0))))
    bins(add)
    # Half a unit nearer than `CORNER`: its long arm ends where the box does.
    parcel(add, 'package-check', tick(11.75, CORNER[1]))
    back = chain(line((9.4, 11.5), (11.5, 11.5)), circle_arc(11.5, 14.25, 2.75, -90, 0))
    parcel(add, 'package-return', [('L', 1, 0, arrowhead((8.5, 11.5), 180, 2.25)), ('U', 1, 0, back)])


def draw(add):
    files(add)
    stores(add)
