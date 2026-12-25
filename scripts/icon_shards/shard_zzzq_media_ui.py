"""Card layouts, trim, sidebar and TTY."""
from icon_cut import apart, bar, box, cut, ease, pen, plates, poly, rails, shell, turn
from icon_geom import circle_arc
from icon_parts import bead, bend, behind, curve, moored


def g(*pts, part=0):
    return 'S', part, 0, list(pts)


def cards_angled(add):
    # Front card upright, rear card peeking and tilted cleanly behind upper right.
    front = box(1.25, 6.0, 11.75, 14.5, 1.75)
    back = turn(box(5.5, 1.25, 14.5, 10, 1.75), 12, (9.5, 5.75))
    add('cards-angled', 'square', *shell(0, front), *rails(1, moored(back, front)),
        pivots=[(6.5, 10.25), (9.5, 5.75)],
        solid=(*plates(0, front), *plates(1, *behind(back, front))))


def masonry(add):
    # Three staggered varied cards (two top asymmetric, one wide bottom).
    a = box(1.0, 1.5, 8.25, 7.0, 1.5)
    b = box(10.25, 1.5, 15.0, 7.0, 1.5)
    c = box(1.0, 9.0, 15.0, 14.5, 1.5)
    add('masonry', 'square', *shell(0, a), *shell(1, b), *shell(2, c),
        pivots=[(4.625, 4.25), (12.625, 4.25), (8.0, 11.75)],
        solid=plates(0, a) + plates(1, b) + plates(2, c))


def rectangle_record(add):
    # Dashed capture area with a solid record dot in the lower-right corner.
    segs = [
        pen((1.75, 3), (6.5, 3)), pen((9.5, 3), (14.25, 3)),
        pen((1.75, 13), (6.5, 13)),
        pen((1.75, 5.5), (1.75, 10.5)),
        pen((14.25, 5.5), (14.25, 7.5)),
    ]
    rec = bead(12.25, 11.5, 2.25, 1)
    add('rectangle-record', 'tray', *segs, rec, pivots=[(8, 8), (12.25, 11.5)])


def timeline_selection(add):
    # Central trim clip box flanked by inward triangular handles.
    clip = box(4.5, 3.0, 11.5, 13.0, 1.5)
    tri_l = poly([(1.0, 6.0), (3.25, 8.0), (1.0, 10.0)], .25)
    tri_r = poly([(15.0, 6.0), (12.75, 8.0), (15.0, 10.0)], .25)
    add('timeline-selection', 'square', *shell(0, clip), *plates(1, tri_l), *plates(2, tri_r),
        pivots=[(8, 8), (2.25, 8), (13.75, 8)],
        solid=plates(0, clip) + plates(1, tri_l) + plates(2, tri_r))


def sidebar_thumbnails(add):
    # Window with left column holding two stacked thumbnail squares.
    win = box(1, 2, 15, 14, 2.25)
    t1 = box(3.5, 4.5, 5.75, 6.75, .5)
    t2 = box(3.5, 9.25, 5.75, 11.5, .5)
    div = ('G', 0, 0, [(7.75, 2.25), (7.75, 13.75)])
    add('sidebar-thumbnails', 'tray', *shell(0, win), div, *plates(1, t1, t2),
        pivots=[(8, 8), (4.5, 8)],
        solid=(*plates(0, *apart(ease(cut(win, bar((7.75, 1), (7.75, 15)), t1, t2), .25))),))


def teletype(add):
    # Chunky arched phone handset over a rounded 3-key keypad bar.
    arch = curve(0, circle_arc(8, 10.0, 6.25, -148, -32))
    cup_l = box(1.5, 5.5, 5.0, 8.5, 1.25)
    cup_r = box(11.0, 5.5, 14.5, 8.5, 1.25)
    keys = [box(x - 1.25, 11.25, x + 1.25, 13.75, .5) for x in (3.5, 8.0, 12.5)]
    add('teletype', 'square', arch, *plates(0, cup_l, cup_r), *plates(1, *keys),
        pivots=[(8, 6.5), (8, 12.5)],
        solid=(arch, *plates(0, cup_l, cup_r), *plates(1, *keys)))


def draw(add):
    for part in (cards_angled, masonry, rectangle_record, timeline_selection,
                 sidebar_thumbnails, teletype):
        part(add)
