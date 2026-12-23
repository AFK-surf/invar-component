"""Arrows, chevrons and carets that go up to an edge, there and back, round a bend, apart and once again; then the plain figures
of an editor, their order, their groups and how their faces look."""
from math import sqrt

from icon_bodies import FRAME, RING, minus, open_frame, play_mark, plus
from icon_cut import PEN, apart, box, common, cut, disc, ease, grow, pen, plates, poly, rails, round_, shell, turn
from icon_geom import arrowhead, circle_arc, circle_circle_intersect, fillet_chain, line, polar, round_arrow, spin
from icon_parts import CORNER_MARKS, bead, behind, bend, curve, moored, steady, yielding


def turned(angle, *parts):
    """The lines of a drawing turned about the middle, so that the ways an arrow can point are one drawing."""
    return [(kind, part, side, spin(points, angle)) for kind, part, side, points in parts]


def arrows(add):
    # The bar is what the arrow goes to: it stays. It is wider than the head and has no walls, or it would be the tray of `download`.
    # Two units of white lie between them, so there is one left when the arrow has gone the other.
    for i, way in enumerate(('up', 'right', 'down', 'left')):
        add(f'arrow-{way}-to-line', 'square',
            *turned(90*i, pen((3.25, 1.75), (12.75, 1.75)), pen((8, 14.25), (8, 6.15), part=1), ('L', 1, 0, arrowhead((8, 5.25), -90, 3.25))))
    # `arrow-up-down`, lying: the upper one goes first, to the right.
    add('arrow-left-right', 'square', ('S', 0, 0, [(1.75, 4.75), (13.35, 4.75)]), ('S', 0, 0, arrowhead((14.25, 4.75), 0)),
        ('S', 1, 0, [(14.25, 11.25), (2.65, 11.25)]), ('S', 1, 0, arrowhead((1.75, 11.25), 180)))
    # The very chevron of `chevron-left`, which stands beside it under a table, and a bar as tall.
    for name, side in (('chevron-first', lambda x: x), ('chevron-last', lambda x: 16-x)):
        add(name, 'square', pen((side(4.25), 3.75), (side(4.25), 12.25)), pen((side(11.75), 3.75), (side(7.75), 8), (side(11.75), 12.25), part=1))
    # The two of `chevrons-up-down` turned about. Tip to tip they need more white than back to back, or they are a cross.
    add('chevrons-down-up', 'cross', pen((5, 3), (8, 6), (11, 3)), pen((5, 13), (8, 10), (11, 13), part=1))
    # A sign: its measure is the chevron it stands in for, and not the reach of an object. It is as wide as that and much flatter than
    # `play`, and that says which of the two it is.
    caret = round_((3.75, 6.25, .75), (12.25, 6.25, .75), (8, 10.5, .75))
    for name, angle in (('caret-down', 0), ('caret-right', -90)):
        add(name, 'square', *steady(0, turn(caret, angle)))
    add('corner-down-right', 'tray', bend([(1.75, 2.25), (1.75, 10.5), (13.35, 10.5)], 3), ('L', 0, 0, arrowhead((14.25, 10.5), 0, 3.25)))
    # The line of `trending-up`: it begins the same, at its slope, and then runs on level. One peak alone is a way round something.
    add('trending-flat', 'tray', bend([(1.75, 9.5), (4.25, 6.75), (6.75, 9.5), (8, 8), (13.35, 8)], .75), ('L', 0, 0, arrowhead((14.25, 8), 0, 3)))
    # The head comes down nearly as far as the line began, or the bare leg beside it is the heavier side.
    add('u-turn', 'square', curve(0, line((13.75, 14.25), (13.75, 6)), circle_arc(9.5, 6, 4.25, 0, -180), line((5.25, 6), (5.25, 11.85))),
        ('S', 0, 0, arrowhead((5.25, 12.75), 90, 3)))
    # `merge` the other way up, with a head on each arm in place of the one on the stem.
    arms = []
    for side, a, b, way in ((-1, 0, -45, 225), (1, 180, 225, 315)):
        fork = circle_arc(8+3*side, 9.25, 3, a, b)
        x, y = fork[-1]
        tip = x+side*(y-1.75), 1.75
        arms += [curve(0, fork, line((x, y), (tip[0]-side*.6*sqrt(.5), tip[1]+.6*sqrt(.5)))), ('S', 0, 0, arrowhead(tip, way, 2.5))]
    add('split', 'square', curve(0, line((8, 14.25), (8, 9.25))), *arms)
    # The arrow of `history` about a triangle in place of hands: it is wound back, what is played stands. The head takes the upper left
    # of the ring, so the middle of the white, where the triangle stands, is a little lower and to the right.
    back, head = round_arrow(left=True)
    add('replay', 'disc', *plates(0, play_mark(7, 8.5, 4.5, 5)), ('U', 1, 0, back), ('S', 1, 0, head), pivots=[(8, 8), (8, 8)])
    # A page open at its sides, and the arrow goes through from edge to edge. Between two walls it is either so short that its heads are one
    # dark spot, or it runs into them, and corners turned down over it close on its heads.
    add('fit-width', 'square', *[pen((1.75, y), (14.25, y)) for y in (2.25, 13.75)], pen((2.65, 8), (13.35, 8)),
        *[('L', 0, 0, arrowhead((x, 8), way, 2.5)) for x, way in ((1.75, 180), (14.25, 0))])


def pane(a, b, r):
    """A square on the falling diagonal, from a to b."""
    return box(a, a, b, b, r)


def shapes(add):
    # Two corners of a frame of another shape, a pen away from the walls. At 1.25 they stick to them in the bold setting. Their
    # arms are equal, as those of `maximize` are, and nearly twice as long as the pen is wide, or the corner in them is gone in the bold setting.
    elbows = [('Q', i, 0, fillet_chain([(8-s*3.25, 8+s*.5), (8-s*3.25, 8-s*2.25), (8-s*.5, 8-s*2.25)], [0, .5, 0])) for i, s in ((1, 1), (2, -1))]
    add('aspect-ratio', 'tray', ('B', 0, 12, FRAME), *elbows, pivots=[(8, 8), (4.75, 5.75), (11.25, 10.25)])

    # Three panes on one diagonal, and what changes is the order: the solid one is moved. Before the other two it cuts their lines
    # short, straight and well after their corners.
    one, two, moved = pane(1, 8.5, 1.75), pane(7.5, 15, 1.75), pane(5.5, 10.5, 1)
    slit = grow(moved, .25)
    add('bring-to-front', 'square', *rails(0, yielding(one, slit)), *rails(0, yielding(two, slit)), *plates(1, moved), pivots=[(8, 8), (8, 8)],
        solid=(*plates(0, *behind(one, slit), *behind(two, slit)), *plates(1, moved)))
    # Behind them it is a larger sheet of which two corners look out, drawn with the pen as the two behind are above, in the solid too: as a mass
    # it is two lumps on a thin neck, and with the other two four squares in a heap. Its corners are tight, or they are a loop from one to the other.
    one, two = pane(1, 7, 1.75), pane(9, 15, 1.75)
    under = rails(1, yielding(pane(3, 13, 1.5), one, two))
    add('send-to-back', 'square', *shell(0, one), *shell(0, two), *under, pivots=[(8, 8), (8, 8)], solid=(*plates(0, one, two), *under))

    # Two things: held together by a frame, and larger where two of its corners have opened to let them out. There they are as far
    # from each other as from what is left of the frame: in the very corners they were four marks round nothing. One is round and
    # one is square: two squares in a viewfinder are a code that is scanned. They lie corner to corner and not over each other, or
    # they are one dark knot at 12 px. In the closed frame both keep a unit and a half off it: nearer, a thing and its corner
    # were one spot. The round one is half a unit wider than the square, which makes them look alike in size.
    for name, marks, things in (('group', CORNER_MARKS, (disc(6, 6, 2), pane(8.5, 12, 1))),
                                ('ungroup', CORNER_MARKS[1::2], (disc(4.75, 4.75, 2.75), pane(8.5, 14, 1.25)))):
        add(name, 'square', *marks, *plates(1, *things), pivots=[(8, 8), (8, 8)])

    # Beside union, subtract and intersect, and as large: what the two squares share is open, and the two remains come near each other
    # only where the squares cross.
    left = ease(cut(pane(1, 9.5, 2), pane(5.5, 20, 1)), .75)
    right = turn(left, 180)
    add('exclude', 'square', *shell(0, left), *shell(1, right), pivots=[(8, 8), (8, 8)], solid=(*plates(0, left), *plates(1, right)))

    # The rope leaves the place where it is tied, runs round and comes back to it, so that it can be drawn from there. The knot itself is
    # left out: a disc there is the darkest spot of the drawing. The loop is laid out of circles that touch, small at its ends, wide
    # along its sides and one between them, so that it is round all the way; the loose end begins inside the rope and turns back once.
    x, y = circle_circle_intersect((3.75, 0), 2, (0, 4.75), 4.25, 1)[0]
    loop = [(8+u, 5.5+v, r) for u, v, r in ((0, 4.75, 9.25), (x, y, 5), (3.75, 0, 3), (x, -y, 5), (0, -4.75, 9.25), (-x, -y, 5), (-3.75, 0, 3), (-x, y, 5))]
    tied, rope = (4, 8.86), turn(round_(*loop), -14, (8, 5.5))
    loose = circle_arc(8.25, 8.86, 4.25, 180, 110), circle_arc(*polar(8.25, 8.86, 7.75, 110), 3.5, -70, -30)
    add('lasso', 'square', curve(0, *loose), *rails(1, moored(rope, disc(*tied, .75))), pivots=[tied, tied])

    # The knots of `vector`, with a straight line between them.
    knots = [box(1, 10, 6, 15, 1.25), box(10, 1, 15, 6, 1.25)]
    add('line', 'square', pen((5, 11), (11, 5), part=1), *shell(0, knots[0]), *shell(0, knots[1]), pivots=[(8, 8), (8, 8)],
        solid=(pen((5, 11), (11, 5), part=1), *plates(0, *knots)))

    add('rectangle', 'strip', ('B', 0, 11, [(1, 3), (15, 3), (15, 13), (1, 13)]))
    # A triangle looks smaller than a square of its width, and a circle a little.
    trio = poly([(8, 0), (13.25, 7.75), (2.75, 7.75)], 1), disc(4.25, 12, 3), box(8.75, 9, 14.5, 14.75, 1.5)
    add('shapes', 'square', *[r for i, t in enumerate(trio) for r in shell(i, t)], pivots=[(8, 5), (4, 12), (12, 12)],
        solid=[r for i, t in enumerate(trio) for r in plates(i, t)])
    # The dash in the middle of each side: four corners alone are `maximize`. A corner is hardly more than its bend, so that all eight are
    # about as long, with a gap as wide as the pen.
    corners = [('A', 0, 11, c) for c in (
        [(1, 3.75), (1, 1), (3.75, 1)], [(12.25, 1), (15, 1), (15, 3.75)], [(15, 12.25), (15, 15), (12.25, 15)], [(3.75, 15), (1, 15), (1, 12.25)])]
    add('square-dashed', 'square', *corners, *[pen(*p) for p in (
        ((6.75, 1.75), (9.25, 1.75)), ((14.25, 6.75), (14.25, 9.25)), ((6.75, 14.25), (9.25, 14.25)), ((1.75, 6.75), (1.75, 9.25)))])
    # The dot is the middle of the arc, where an editor puts the handle that is pulled.
    add('corner-radius', 'square', bend([(2.25, 14.25), (2.25, 2.25), (14.25, 2.25)], [0, 7.25, 0]), bead(9.5, 9.5, 1.5, 1),
        pivots=[(8, 8), (9.5, 9.5)])

    # The least checker there is, in a frame. The solid is the same picture: a checker that is turned over says nothing. The dark
    # fields go so far under the wall that at the thinnest pen their corners there still are.
    case = box(1.5, 1.5, 14.5, 14.5, 3.25)
    fields = lambda wall, r, *spots: [ease(common(box(x, y, x+6.5, y+6.5, .5), grow(case, -wall)), r) for x, y in spots]
    dark, white = fields(.75, .25, (1, 8.5), (8.5, 1)), fields(PEN, .5, (1, 1), (8.5, 8.5))
    add('opacity', 'square', *shell(0, case), *steady(1, *dark), pivots=[(8, 8), (8, 8)], solid=(*plates(0, cut(case, *white)), *plates(1)))
    # A picture that goes over into cells: its frame above, a checker below. Cells alone are a die.
    cells = [box(x, y, x+3.25, y+3.25, .5) for x, y in ((11.75, 4.25), (8, 8), (4.25, 11.75), (11.75, 11.75))]
    add('mosaic', 'square', *open_frame([(1, 1), (15, 1), (15, 15), (1, 15)], 13, poly([(17, 4.5), (17, 17), (4.5, 17)], 0)), *plates(1, *cells),
        pivots=[(8, 8), (8, 8)])

    # The front is lifted off its shadow. That is a band of one width with blunt ends, softer at its corner than what throws it: with the
    # corner of the card it is a wedge that runs out in two needles.
    card = pane(1, 12, 2.5)
    fall = plates(0, *apart(ease(cut(box(4.5, 4.5, 15, 15, [.25, 1, 4, 1]), grow(card)), .75)))
    add('shadow', 'square', *fall, *shell(1, card), pivots=[(8, 8), (6.5, 6.5)], solid=(*fall, *plates(1, card)))
    # The two signs are what is read, and the stroke only parts them. As long as the diagonal it makes a percent sign of them.
    add('exposure', 'square', pen((3.5, 13.25), (12.5, 4.25)), *minus(11.75, 12.25, 2.5, 0), *plus(4.25, 5.25, 2.5), pivots=[(8, 8), (4.25, 5.25)])
    # `status-busy` has air between its half and its ring. Here both are one mass, and the other half of the disc.
    night, day = [ease(common(disc(8, 8, r), box(x, 0, x+8, 16, 0)), .25) for r, x in ((6.5, 0), (5.5, 8))]
    add('contrast', 'disc', RING, *steady(0, night), solid=plates(0, cut(disc(8, 8, 7), day)))
    # One picture and a line across it: before is solid, after is open. The line stands out, or this is `split-view`. The long side of the
    # mass is a little further from it than the two round ends are, and then the air on both sides looks the same.
    before = box(1, 2.5, 6, 13.5, [2.75, .5, .5, 2.75])
    after = 'T', 0, 0, fillet_chain([(10.75, 3.25), (14.25, 3.25), (14.25, 12.75), (10.75, 12.75)], [0, 2, 2, 0])
    across = pen((8, 1.75), (8, 14.25), part=1)
    add('compare', 'square', *shell(0, before), *plates(0, before), after, across, pivots=[(8, 8), (8, 8)], solid=(*plates(0, before), after, across))


def draw(add):
    arrows(add)
    shapes(add)
