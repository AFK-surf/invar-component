"""What is kept, and what is done with it: the pages of a file, then folders, clouds, drives, bins, boxes and parcels."""
from icon_bodies import Body, CORNER, DIRECTORY, FILE, FOLDER, arrow, carved, cross, dot, loupe, minus, note, padlock, parcel, play_mark, plus, tick
from icon_cut import PEN, SLASH, box, cut, disc, ease, plates, poly, rail, rails
from icon_geom import arrowhead, chain, circle_arc, fillet_chain, line, polar, round_arrow
from icon_parts import cloud, dome, yielding
from icon_quality import HEAVIEST

# The cloud: a full crown between two equal lobes on a flat base. It opens to both sides at about the same angle. A smaller
# lobe on the right met the crown where that had turned upright, and left a dent there.
SKY = Body('tray', rail(cloud((4.5, 10, 3.5), (8.75, 7, 4.5), (11.5, 10, 3.5))[0], True), (8.5, 8.25))


def files(add):
    FILE.holds(add, 'file-minus', *minus(8, 8.25))
    # As much white between the two as over and under them, or they are one plus-minus sign.
    FILE.holds(add, 'file-diff', *plus(8, 6.5, 1.75), *minus(8, 11.25, 1.75))
    FILE.holds(add, 'file-check', *tick(8, 8.25))
    for name, way in (('file-up', -90), ('file-down', 90)):
        FILE.holds(add, name, *arrow(8, 8.25, way))
    FILE.holds(add, 'file-lock', *padlock(8, 8))
    # The glass turns about the end of its handle, as that of `search` does.
    glass = 7.5, 7.5
    hold = polar(*glass, 4.4, 45)
    FILE.holds(add, 'file-search', *loupe(*glass, 2, hold), turn=hold)
    # One hill, as in `images`. Ground that rises again behind it is the curve of a chart.
    # Its feet go with the pen (`T`), or a thin one leaves their ends in view and a bold one looks out behind the wall. The far one
    # stands on the floor well before the corner.
    hill = lambda *ends: fillet_chain([ends[0], (5.25, 9), ends[1]], [0, 1.25, 0])
    sun = dot(9.75, 7, 1.25)
    FILE.holds(add, 'file-image', ('T', 0, 0, hill((3, 11.25), (10.35, 14.1))), *sun,
               solid=(FILE.wall(), ('Q', 0, 0, hill((2.5, 11.75), (10.25, 14))), *sun))
    FILE.holds(add, 'file-audio', *note(8, 10.25))
    FILE.holds(add, 'file-video', *plates(1, play_mark(5.75, 8.25, 4.75, 5.5)))
    # As far from each other as from the wall. The highest is in the middle, as in `chart-bar`: three that rise are the strength of a signal.
    # Under a bold pen they keep their width and come closer, or there is no white left between them.
    bars = [(5.375, 5.625, 8.5), (8, 8, 5.25), (10.625, 10.375, 7)]
    add('file-chart', FILE.family, FILE.wall(),
        *[('I', i, PEN, [(x, 11), (x, y)]*2+[(near, 11), (near, y)]) for i, (x, near, y) in enumerate(bars, 1)],
        pivots=[FILE.pivot, *[(x, 11) for x, *_ in bars]])
    # The head and the first column, as in `table`, and one row more: three fields alone are the plan of a page, or a window. The
    # head ends where the wall under the cut corner runs straight again, and the first column is three wide: a narrower one was grey specks at
    # 12 px. The lines lie on whole and half units, so all of them are sharp at 16 pt on a fine screen.
    grid = lambda kind, x, y, z: [(kind, 1, 0, run) for run in ([(3, y), (13, y)], [(3, z), (13, z)], [(x, y), (x, 14)])]
    FILE.holds(add, 'file-table', *grid('L', 7.25, 6.75, 10.25), solid=(FILE.wall(), *grid('G', 7.5, 7.5, 11.5)))
    # The zip runs out of the page's upper edge into its pull. Teeth beside it are loose crumbs at 12 px. The slot is as large
    # as the pull allows, or that is a lock. The line ends in the head of the pull, and is still in it when that has run up a little.
    # It leaves the flat of the edge, half a unit from the middle: where the cut corner begins, it left a needle of white.
    pull = cut(box(5.125, 5.75, 9.875, 11.75, 1.75), box(6.625, 7.75, 8.375, 10, .75))
    FILE.holds(add, 'file-zip', ('L', 0, 0, [(7.5, 2), (7.5, 6.25)]), *plates(1, pull))


def unit(y):
    """A flat drive like the two of `server`, its lamp at the right as on `hard-drive`. It is half a unit higher and its lamp is a plate, which
    does not grow with the pen, so that there is white all round the lamp under the boldest too."""
    return ('B', 0, 8, [(1, y), (15, y), (15, y+6.5), (1, y+6.5)]), *plates(0, disc(11.5, y+3.25, .75))


def bins(add):
    """The bin of `trash`, and what is done with it."""
    lid = ('L', 0, 0, [(1.75, 3.75), (14.25, 3.75)]), *plates(0, box(5.75, 1, 10.25, 4, [1.25, 1.25, .25, .25]))
    # The pail of `trash` is too narrow for a mark: the lower arms of a cross ran into its walls, and the head of an arrow had no
    # room at all. With one in it the pail is wider, and it is one pail for both: they stand in the same list.
    pail = 'A', 0, 11, [(2, 4.25), (2.75, 15), (13.25, 15), (14, 4.25)]
    body = 'B', 0, (11, 0), [(2, 5.5), (14, 5.5), (13.25, 15), (2.75, 15)]
    add('trash-x', 'square', pail, *lid, *carved(cross(8, 8.75)), pivots=[(8, 8), (8, 8.75)], solid=(body, *lid, *carved(cross(8, 10))))
    add('trash-restore', 'square', pail, *lid, *carved(arrow(8, 9, -90, 2.5, 2.25)), pivots=[(8, 8), (8, 9)],
        solid=(body, *lid, *carved(arrow(8, 10.25, -90, 2.5, 2.25))))


def stores(add):
    # ------------------------------------------------------------ folders
    DIRECTORY.holds(add, 'folder-up', *arrow(8, 9, -90, 1.875, 2.25))
    # The head stands under the tab, where the folder is higher, as far from the slope as the shaft is from the wall below it. The
    # wall stops where its corners do: a straight piece more is a stump beside the shaft. Solid, the arrow comes in through the
    # wall too. It is a hole of its own shape, as thick in the shaft as in the head: a line that opens a wall is cut thinner.
    y, tip = 8.25, 7.5
    head = arrowhead((tip, y), 0, 2.25)
    into = [('L', 1, 0, [(1.75, y), (tip-.6, y)]), ('L', 1, 0, head)]
    half = [(-.75, -.75), (tip-1.81, -.75), (tip-3.31, -2.25), (tip-2.25, -3.31)]
    hole = poly([(x, y+d) for x, d in half]+[(tip+1.06, y)]+[(x, y-d) for x, d in reversed(half)], [.74, .25, .74, .74, .75, .74, .74, .25, .74])
    add('folder-move', 'tray', ('A', 0, 11, [(1, 4.75), *FOLDER, (1, 11.25)]), *into, pivots=[(8, 8), (tip, y)],
        solid=(('B', 0, 11, FOLDER), ('Q', 1, 0, rail(hole[0], True))))
    # A bust as in `name-badge`, that stands on the floor: with open shoulders it was a tunnel under a dot. Over the corner of the
    # folder it was a dot and a loose arc.
    DIRECTORY.holds(add, 'folder-user', *plates(1, disc(8, 7.5, 1.25), dome(8, 13.5, 3.75)),
                    solid=plates(0, cut(DIRECTORY.shape(), disc(8, 7.25, 1.5), dome(8, 12.5, 3))))
    # The commit of `git-commit`. A branch has no room here: its knots and its bend are one lump. The line stays clear of the walls, or
    # it is a band and the ring its clasp.
    DIRECTORY.holds(add, 'folder-git', *[('L', 1, 0, [(8+s*3.75, 9), (8+s*2, 9)]) for s in (-1, 1)], ('U', 1, 0, circle_arc(8, 9, 1.75, 0, 359)))

    # ------------------------------------------------------------ clouds
    add('cloud', 'tray', SKY.wall())
    # The tick is a sixth smaller than elsewhere, or its short arm lies in the crease of the cloud.
    SKY.holds(add, 'cloud-check', ('L', 1, 0, [(6.125, 8.625), (7.625, 10.125), (10.125, 7.125)]))
    # Under the middle of the crown, where the cloud is highest. Under a bold pen both parts of the mark move up from the base.
    x = 8.75
    SKY.holds(add, 'cloud-alert', ('I', 1, HEAVIEST, [(x, 5.75), (x, 7.375)]*2+[(x, 6.125), (x, 6.75)]),
              ('O', 1, 0, [(x, 10), (1, 0), (x, 9.625), (1.25, 0)]))
    # The arrows are in the whole cloud, in the line as in the solid. With a mouth in its base, for a shaft to go through, it was a tree.
    # The one that points down stands an eighth lower: its arms rise into the creases, and there they have as much white as its tip has over the base.
    for name, way, y in (('cloud-upload', -90, 8.25), ('cloud-download', 90, 8.375)):
        SKY.holds(add, name, *arrow(8.5, y, way, 2, 2.25))
    # The arrow of `status-updating` before the corner of a cloud that is a little higher than `cloud`. In a whole cloud, or round one,
    # there is no room for a head, and a cloud whose own line turned back said return. The lobe behind the arrow stays out of its sight.
    at, r = (10.5, 10.75), 3.75
    spun = [(kind, 1, 0, [(x+at[0]-8, y+at[1]-8) for x, y in run]) for kind, run in zip('US', round_arrow(r, 36, 12, 3.25))]
    sky = cloud((4.5, 9.25, 3.5), (8.5, 5.75, 4.5), (11, 10, 2.5))
    add('cloud-sync', 'square', *rails(0, yielding(sky, disc(*at, r+PEN/2))), *spun, pivots=[(8, 8), at],
        solid=(*plates(0, ease(cut(sky, disc(*at, r+PEN/2+1)), .5)), *spun))
    # A little higher than `cloud` and under a longer strike: the right lobe ended beside the foot of the strike and made a lump of it.
    add('cloud-off', 'tray', ('V', 0, 0, [(x, y-.75) for x, y in SKY.outline]), (*SLASH[:3], [(2, 2), (14, 14)]))

    # ------------------------------------------------------------ drives
    # What is put on the drive. An arrow that comes round has no room over it: its head fills its own bow.
    add('backup', 'square', *unit(8.5), ('L', 1, 0, [(8, 1.75), (8, 5.75)]), ('L', 1, 0, arrowhead((8, 6.5), 90, 2.75)), pivots=[(8, 8), (8, 6.5)])
    # The knot on the line is that of `git-commit`. A solid one was the heaviest spot, and at the very bottom.
    y, r = 12.25, 2.5
    add('network-drive', 'square', *unit(1), ('L', 0, 0, [(8, 7), (8, y-r+.75)]), ('C', 0, 0, [(8, y), (r, 0)]),
        *[('L', 0, 0, [(8+s*6.25, y), (8+s*(r-.75), y)]) for s in (-1, 1)])

    # ------------------------------------------------------------ boxes and bins
    # The box of `archive-check` and `archive-x`. The arrow has as much white over it as under it: with its head at the lid it would be a mushroom.
    lid, front = lambda low: ('B', 1, 6, [(1, 1), (15, 1), (15, low), (1, low)]), [(2, 6), (14, 6), (14, 15), (2, 15)]
    rises = lambda tip, tail: [('G', 0, 0, [(8, tail), (8, tip+.85)]), ('G', 0, 0, arrowhead((8, tip), -90, 2.25))]
    add('archive-restore', 'tray', lid(6.5), ('A', 0, 13, [*front[1:], front[0]]), *rises(8.25, 11.75), pivots=[(8, 8), (8, 6)],
        solid=(lid(5), ('B', 0, (13, 0), front), *rises(8.5, 12.5)))
    bins(add)
    # Half a unit nearer than `CORNER`: its long arm ends where the box does.
    parcel(add, 'package-check', tick(11.75, CORNER[1]), box(7.625, 8.75, 18, 18, 1.75), box(8.625, 9.375, 17, 17, .75))
    # The wall comes down to the tail of the arrow, and further in it gives way to the head.
    back = chain(line((9.65, 12), (12, 12)), circle_arc(12, 14.25, 2.25, -90, 0))
    parcel(add, 'package-return', [('L', 1, 0, arrowhead((8.75, 12), 180, 2.25)), ('U', 1, 0, back)],
           box(6.25, 8, 18, 18, 1.75), box(7.25, 8.75, 12, 17, 1.5), box(10, 11, 17, 17, .75))


def draw(add):
    files(add)
    stores(add)
