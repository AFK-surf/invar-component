"""Signs, maths, currencies, dashed states, media/view controls and 3D move axes."""
from math import pi

from icon_bodies import CORNER, RING, bow, carved, cross, dot, open_frame, padlock, plus, query
from icon_cut import PEN, SLASH, apart, bar, box, cut, disc, ease, grow, join, pen, plates, poly, shell
from icon_geom import arrowhead, circle_arc, ellipse_arc, fillet_chain, line, polar
from icon_parts import CORNER_MARKS, bend, curve


def stroke(*points, part=0):
    return 'L', part, 0, list(points)


def circles_and_controls(add):
    # Dashed rings kept to 6 marks total (4 quadrant arcs + inner sign) completing `check-circle-dashed` and `x-circle-dashed`.
    dashes = [('E', 0, 0, [(8, 8), (7, 7), (q*pi/2+.22, pi/2-.44)]) for q in range(4)]
    add('plus-circle-dashed', 'disc', *dashes, *plus(8, 8, 2.5), pivots=[(8, 8)]*2)
    add('help-circle-dashed', 'disc', *dashes, *query(8, 6.25, 1.75), pivots=[(8, 8)]*2)
    # The note stays whole and says it with a cross, as `volume-mute` and `headphones-off` do. A strike went through its stem and left a head, a stub
    # and a hook; of the pair of `music` it takes the right head. One note, for the cross stands where the second one was.
    x, foot, r = 6.25, 12.75, 1.5
    note = curve(0, fillet_chain([(x+5.75, foot-8), (x, foot-11), (x, foot)], [0, .5, 0]), circle_arc(x-r, foot, r, 0, 359))
    add('music-off', 'square', note, *dot(x-r, foot, r, 0), *cross(*CORNER), pivots=[(8, 8), CORNER], seated=True)
    # Switch in its off (lower-half pressed) state, pairing with `light-switch`.
    plate, rocker = box(1.5, 1, 14.5, 15, 2.5), box(5, 4, 11, 12, 1.25)
    add('light-switch-off', 'upright', *shell(0, plate), *shell(0, rocker), *plates(1, box(5.5, 8.75, 10.5, 11.5, .25)),
        pivots=[(8, 8), (8, 8)], solid=(*plates(0, cut_plate(plate, rocker)), *plates(1, box(6, 8.25, 10, 11, .25))))
    # Container info/help/shape siblings (`info-square`, `info-triangle`, `help-square`, `help-diamond`).
    sq = box(1.5, 1.5, 14.5, 14.5, 2.75)
    info_i = (*dot(8, 5, 1), pen((8, 8.25), (8, 11.5), part=1))
    add('info-square', 'square', *shell(0, sq), *carved(info_i, whole=True), pivots=[(8, 8), (8, 8.25)],
        solid=(*plates(0, sq), *carved(info_i, whole=True)))
    tri_s = poly([(8, 0.75), (15.25, 14.75), (0.75, 14.75)], 1.25)
    tri_i = (*dot(8, 6.75, .75), pen((8, 9.25), (8, 11.75), part=1))
    add('info-triangle', 'triangle', *shell(0, tri_s), *carved(tri_i, whole=True), pivots=[(8, 9.5), (8, 9.25)],
        solid=(*plates(0, tri_s), *carved(tri_i, whole=True)))
    q_sq = carved(query(8, 6.25, 1.75, part=1), whole=True)
    add('help-square', 'square', *shell(0, sq), *q_sq, pivots=[(8, 8), (8, 8)],
        solid=(*plates(0, sq), *q_sq))
    dia = poly([(8, 0.75), (15.25, 8), (8, 15.25), (0.75, 8)], 1.5)
    q_dia = carved(query(8, 6.5, 1.25, part=1), whole=True)
    add('help-diamond', 'square', *shell(0, dia), *q_dia, pivots=[(8, 8), (8, 8)],
        solid=(*plates(0, dia), *q_dia))


def cut_plate(outer, inner):
    from icon_cut import cut
    return cut(outer, inner)


def math_and_type(add):
    # Dimension lines between two end ticks.
    add('dimension-horizontal', 'square',
        pen((1.75, 4), (1.75, 12)), pen((14.25, 4), (14.25, 12)),
        pen((3.5, 8), (12.5, 8)),
        ('S', 0, 0, arrowhead((2.75, 8), 180, 2.25)),
        ('S', 0, 0, arrowhead((13.25, 8), 0, 2.25)),
        seated=False)
    add('dimension-vertical', 'square',
        pen((4, 1.75), (12, 1.75)), pen((4, 14.25), (12, 14.25)),
        pen((8, 3.5), (8, 12.5)),
        ('S', 0, 0, arrowhead((8, 2.75), -90, 2.25)),
        ('S', 0, 0, arrowhead((8, 13.25), 90, 2.25)),
        seated=False)
    # Diagonal minus / plus sign (`minus-slash-plus`).
    add('minus-slash-plus', 'square',
        pen((2.25, 4.5), (6.5, 4.5)),
        pen((11.25, 2.75), (4.75, 13.25)),
        pen((9.5, 11.5), (13.75, 11.5)),
        pen((11.625, 9.375), (11.625, 13.625)),
        seated=False)
    # 3D translation axes: origin dot with three arrowed shafts matching `scale-3d`.
    origin = (8, 9.25)
    tips = ((8, 1.75, -90), (2, 12.75, 150), (14, 12.75, 30))
    shafts = [pen(origin, polar(x, y, -.8, a), part=0) for x, y, a in tips]
    heads = [('S', 0, 0, arrowhead((x, y), a, 2.25)) for x, y, a in tips]
    add('move-3d', 'square', *shafts, *heads, pivots=[origin], seated=False)


def currencies(add):
    # Hryvnia: S-curve crossed by two horizontal bars.
    add('currency-hryvnia', 'square',
        curve(0, line((11.5, 2.75), (7.5, 2.75)), circle_arc(7.5, 5.25, 2.5, -90, -270),
              line((7.5, 7.75), (8.5, 7.75)), circle_arc(8.5, 10.75, 3, -90, 90), line((8.5, 13.75), (4.5, 13.75))),
        stroke((2.5, 6.25), (13.5, 6.25)),
        stroke((2.5, 9.75), (13.5, 9.75)))
    # Kip: K shape with one horizontal cross bar through its stem.
    add('currency-kip', 'square',
        stroke((4.75, 1.75), (4.75, 14.25)),
        stroke((12.5, 2.25), (4.75, 8), (12.75, 13.75)),
        stroke((2, 8), (13.5, 8)))
    # Lari: Georgian arch ending cleanly on the baseline (no overlap fuzz), two vertical bars through top.
    add('currency-lari', 'square',
        curve(0, circle_arc(8, 8.75, 5.25, 90, 340)),
        stroke((6.25, 1.75), (6.25, 7.25)),
        stroke((9.75, 1.75), (9.75, 7.25)),
        stroke((2.5, 14), (13.5, 14)))
    # Manat: inverted U arch with a central vertical bar extending above it.
    add('currency-manat', 'square',
        curve(0, line((3, 14.25), (3, 9.25)), circle_arc(8, 9.25, 5, 180, 360), line((13, 9.25), (13, 14.25))),
        stroke((8, 1.75), (8, 14.25)))
    # Naira: widened N shape crossed by two horizontal bars so inner triangles stay open at 12 px.
    add('currency-naira', 'square',
        stroke((3.25, 14.25), (3.25, 1.75), (12.75, 14.25), (12.75, 1.75)),
        stroke((1.5, 6.25), (14.5, 6.25)),
        stroke((1.5, 9.75), (14.5, 9.75)))
    # Mill sign (`currency-mill`): lowercase m with diagonal slash through it.
    add('currency-mill', 'square',
        curve(0, line((2.5, 12.25), (2.5, 7.25)), circle_arc(5.25, 7.25, 2.75, 180, 360), line((8, 7.25), (8, 12.25))),
        curve(0, circle_arc(10.75, 7.25, 2.75, 180, 360), line((13.5, 7.25), (13.5, 12.25))),
        stroke((10.5, 1.75), (5.5, 14.25)))


def views_and_scans(add):
    # The big window is open at its corner, and the arrow comes in there, toward the small one.
    small = box(8.75, 8.75, 15, 14, 1.5)
    top = curve(0, fillet_chain([(8.75, 2), (14.25, 2), (14.25, 6.25)], [0, 1.5, 0]))
    left = curve(0, fillet_chain([(6.25, 13.25), (1.75, 13.25), (1.75, 8.5)], [0, 1.5, 0]))
    into = pen((1.75, 2), (5.4, 5.65), part=1), ('S', 1, 0, arrowhead((6, 6.25), 45, 2.5))
    big = ease(cut(box(1, 1.25, 15, 14, 2), grow(small), box(-1, -1, 7.75, 7.75, 0)), .75)
    add('picture-in-picture-enter', 'tray', top, left, *shell(0, small), *into, pivots=[(8, 8), (4, 4.25)],
        solid=(*plates(0, *apart(big)), *plates(0, small), *into))
    # Picture-in-picture remove (`picture-in-picture-x`): main frame yielding lower right to a bare `x` badge.
    x_big = box(1, 2, 14.5, 11.75, 2)
    x_room = box(8.75, 7.75, 18, 17, 1.5)
    px_mark = cross(12.25, 11.25, 1.75, part=1)
    add('picture-in-picture-x', 'tray', *open_frame([(1, 2), (14.5, 2), (14.5, 11.75), (1, 11.75)], 8, x_room),
        *px_mark, pivots=[(8, 8), (12.25, 11.25)],
        solid=(*plates(0, ease(cut(x_big, grow(x_room, .25)), .5)), *px_mark))
    # Scan siblings matching `scan-cursor` / `scan-heart` / `scan-sparkle`.
    add('scan-plus', 'square', *CORNER_MARKS, *plus(8, 8, 2.5), pivots=[(8, 8)]*2)
    # Scan location: solid navigation arrow inside viewfinder corners (`scan-location`), matching `navigation`.
    nav = ease(poly([(11.25, 4.75), (8.25, 11.75), (7.5, 8.5), (4.25, 7.75)], .5), .25)
    add('scan-location', 'square', *CORNER_MARKS, *plates(1, nav), pivots=[(8, 8), (8, 8)])
    # Vertical key inside viewfinder corners drawn as one crisp solid silhouette (5 marks total).
    key_shape = ease(cut(join(disc(8, 5.5, 2.25), bar((8, 7.25), (8, 12.25), 1.5),
                              bar((8, 9.75), (10, 9.75), 1.5), bar((8, 12), (10.25, 12), 1.5)),
                         disc(8, 5.5, .75)), .25)
    add('scan-key', 'square', *CORNER_MARKS, *plates(1, key_shape), pivots=[(8, 8), (8, 8)])


def draw(add):
    for fn in (circles_and_controls, math_and_type, currencies, views_and_scans):
        fn(add)
