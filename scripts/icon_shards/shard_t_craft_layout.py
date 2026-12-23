"""What a hand does to a picture, a text or a list; then what stands in the inspector of an editor, in the menu of a table and
in the list of a page builder.

Rows of siblings are one drawing and its mirrors. Bars that are lined up on an edge are as thick as those of
`align-horizontal`, and what the frame of the panels can say is said with that frame.
"""
from math import sqrt

from icon_bodies import FRAME, open_frame, play_mark, plus
from icon_cut import apart, bar, box, common, cut, disc, ease, grow, mirror, pen, plates, poly, rail, round_, shell, turn
from icon_geom import arrowhead, belt, chain, circle_arc, line, polar, spin
from icon_parts import bead, behind, bend, drop, ring_, wall


def pictures(add):
    # A shape and what the mirror makes of it. The image is open in the solid as well: two plates would be a bow tie. The sail
    # is steep and round at its top, so that the white in the open one is no needle.
    sail = poly([(9.75, -6), (15.75, 13.5), (9.75, 13.5)], [1.75, 1.75, 1.25])
    for name, angle in (('flip-horizontal', 0), ('flip-vertical', 90)):
        axis = [('L', 0, 0, spin([(8, a), (8, b)], angle)) for a, b in ((1.75, 3.75), (7, 9), (12.25, 14.25))]
        add(name, 'square', *axis, *plates(1, turn(mirror(sail), angle)), wall(2, turn(sail, angle)), pivots=[(8, 8)]*3)
    # The cube of `view-in-ar`, solid in both, and before it the front of a level ring. Two whole rings that cross are an atom,
    # and on a small ring the head stood as a square corner. This one is so wide that the head points where the cube turns.
    eye, hub, end = (8, 5.5), (8, 2.75), 56
    faces = cut(poly([polar(*eye, 4.5, 60*i-90) for i in range(6)], 0), *[bar(eye, polar(*eye, 7, a), 1, False) for a in (-150, -30, 90)],
                disc(*eye, .5))
    side = polar(*hub, 10.25, end)
    tip = polar(*side, .75, end-90)
    way = chain(circle_arc(*hub, 10.25, 128, end), line(side, polar(*tip, -.6, end-90)))
    add('rotate-3d', 'square', *plates(0, *apart(ease(faces, .5))), ('U', 1, 0, way), ('S', 1, 0, arrowhead(tip, end-90, 2.5)), pivots=[(8, 8), hub])
    # What is there is solid, what takes its place is open, also in the solid. The open one is half a unit larger, or it is the smaller.
    # The line leaves along the upper edge of the old tile, so the head has room under the bend.
    old, new = box(1, 1, 6.5, 6.5, 1.75), box(9, 9, 15, 15, 1.75)
    into = bend([(8.25, 1.75), (12, 1.75), (12, 5.85)], [0, 1.5, 0], 1), ('S', 1, 0, arrowhead((12, 6.75), 90, 2.25))
    add('replace', 'square', *plates(0, old), wall(0, new), *into)
    trail = [pen((a, y), (b, y), part=1) for a, b, y in ((3, 6.5, 4.25), (1.75, 5, 8), (3, 6.5, 11.75))]
    add('motion', 'square', ring_(11, 8, 4), *trail)


def paint(add):
    # The set's bucket, tipped by half a right angle. What is in it stays level, and it is a mass as the drop is that falls out.
    tipped = lambda *points: [(x-1.25, y-.75) for x, y in spin(points, 45)]
    lip, fall = ('S', 0, 0, tipped((3.5, 5.25), (12.75, 5.25))), plates(1, drop(13.5, 13.25, 1.5, 9.75))
    pail = bend(tipped((4.75, 5.25), (5.5, 12.75), (10.5, 12.75), (11.25, 5.25)), [0, .75, .75, 0])
    body = poly(tipped((4, 4.75), (12, 4.75), (11.25, 13.5), (4.75, 13.5)), [.25, .25, 1.5, 1.5])
    colour = ease(common(grow(body, -.5), box(-2, 7.75, 18, 18, 0)))
    add('paint-bucket', 'square', lip, pail, *plates(0, colour), *fall, pivots=[(8, 8), (13.5, 10)], seated=True,
        solid=(lip, *plates(0, body), *fall))
    # The handle swells towards the tuft and the tuft gives way to it all round, so the two are one brush. A bare line for the
    # handle fell off, and an outlined one is a pencil.
    handle = round_((9.25, 6.75, 1.25), (14.25, 1.75, .75))
    tuft = round_((5.25, 10.75, 2.75), (1.75, 14.25, .75))
    add('paintbrush', 'square', *plates(0, handle, cut(tuft, grow(handle))), pivots=[(1.75, 14.5)])
    # The foot of every strip is one circle about the pin, so what lies behind never looks out under the front one.
    # Their lines leave it on a tangent and stay on it as they turn. All are lines of the pen, so they meet axis on axis at every weight.
    pin = 4.5, 11.5
    front, second, third = [turn(box(1, 1, 8, 15, [2, 2, 3.5, 3.5]), a, pin) for a in (0, 45, 90)]
    slip = lambda angle: turn(box(1, 1, 8, 20, 1), angle, pin)
    fan = [bend(spin([(7.25, 11.5), (7.25, 1.75), (1.75, 1.75), (1.75, 11.5-2.75*(1+sqrt(2)))], a, pin), [0, 1.25, 1.25, 0], 1) for a in (45, 90)]
    add('swatches', 'square', wall(0, front), bead(*pin, 1), *fan, pivots=[pin, pin],
        solid=(*plates(0, cut(front, disc(*pin, 1))), *plates(1, *behind(second, slip(0)), *behind(third, slip(45)))))
    # Side by side and not crossed: two bodies over each other leave no white in either. Both are as wide as the square lets them.
    pencil, ruler = poly([(1, 1), (7, 1), (7, 10.75), (4, 15.75), (1, 10.75)], [1.25, 1.25, 1, .75, 1]), box(9, 1, 15, 15, 1.5)
    marks = 4.75, 8, 11.25
    add('pencil-ruler', 'square', *shell(0, pencil), pen((2, 4.75), (6, 4.75)), *shell(0, ruler), *[pen((9.5, y), (11.5, y)) for y in marks],
        solid=plates(0, *behind(cut(pencil, bar((-2, 4.75), (10, 4.75), 1))), ease(cut(ruler, *[bar((6, y), (11.75, y)) for y in marks]))))


def writing(add):
    beam = [bend([(8.75, 8), (8.75, y), (8.75+k, y)], [0, 1, 0], 1) for y in (1.75, 14.25) for k in (-2, 2)]
    add('rename', 'square', *open_frame([(1, 4), (15, 4), (15, 12), (1, 12)], 8, box(8, 0, 9.5, 16, 0)), *beam, pivots=[(8, 8), (8.75, 8)],
        solid=(*plates(0, ease(cut(box(1, 4, 15, 12, 2), box(7, 0, 10.5, 16, 0)), .5)), *beam))
    # Words are struck out at two places. One block in a text is a chip or a word that is marked.
    text = [pen((a, y), (b, y)) for a, b, y in ((11.25, 14.25, 3), (1.75, 14.25, 8), (1.75, 4.75, 13))]
    add('redact', 'square', *text, *plates(1, box(1, 1.5, 9.5, 4.5, 1)), *plates(2, box(6.5, 11.5, 15, 14.5, 1)))
    name = belt((1.75, 10.5, 0), (6.75, 3.75, -2.25), (6.5, 9.5, -1.5), (10, 9.25, .75), (12, 9.5, -1), (14.25, 8.5, 0), closed=False)
    add('signature', 'square', pen((1.75, 14.25), (14.25, 14.25)), ('U', 1, 0, name))
    # To and fro, and a little less each time. Loops that cross are a knot at 12 px.
    loose = belt((1.75, 7.5, 0), (5.25, 3.75, 2), (4.25, 11.5, -2), (12, 5.5, 1.75), (11.25, 12.5, -1.5), (14.25, 10.5, 0), closed=False)
    add('scribble', 'square', ('U', 0, 0, loose))
    # A text, its last row short, and the brace of `braces` that gathers it. What it is gathered into was a third idea, and a dot.
    def arm(s):
        end, waist = 8+6.25*s, 8+2.25*sqrt(3)/2*s
        return 'U', 0, 0, chain(line((9.25, end), (10.25, end)), circle_arc(10.25, end-2*s, 2, 90*s, 0), line((12.25, end-2*s), (12.25, waist)),
                                circle_arc(14.5, waist, 2.25, 180, 180+60*s))
    text = [pen((1.75, y), (x, y), part=1) for x, y in ((7.25, 3.75), (7.25, 8), (4.75, 12.25))]
    add('summary', 'square', arm(-1), arm(1), *text)


def lists(add):
    # The branch hangs from its row, a little way in, and the rows below stand free of it: joined to it they are a capital E,
    # and a branch that hangs from nothing is a letter as well.
    row = lambda part, x0, x1, y: ('S', part, 0, [(x0, y), (x1, y)])
    branch = bend([(3.75, 2.75), (3.75, 13.25), (6.25, 13.25)], [0, 1.75, 0])
    add('list-tree', 'square', row(0, 1.75, 14.25, 2.75), branch, row(0, 3.75, 6.25, 8), row(1, 9.25, 14.25, 8), row(2, 9.25, 14.25, 13.25))
    text = [pen((8.25, y), (x, y)) for x, y in ((14.25, 4.75), (14.25, 9.25), (11.75, 13.75))]
    add('doc-list-toggle', 'strip', *text, *plates(1, play_mark(1, 4.75, 5, 6)), pivots=[(8, 8), (3.25, 4.75)])
    # Each card shows a unit and a half less of itself than the one before it. With shorter ones it was a bell.
    card, back = box(1, 7.5, 15, 15, 2.5), [pen((3.25, 5.25), (12.75, 5.25), part=1), pen((4.75, 2.25), (11.25, 2.25), part=1)]
    add('collection', 'square', *shell(0, card), *back, seated=True, solid=(*plates(0, card), *back))


BAR = 1.25   # the corner of a bar two units and three quarters thick


def across(shape):
    """The same drawing with its left at the top."""
    return mirror(turn(shape, 90))


def layout(add):
    # The things are as thick as those of `align-horizontal`, so four edges and two middles are one row. They stand a unit off
    # the edge, and the short one is no shorter than it must be, or its corner of the square is bare. The edge is given by its
    # side towards them and gets thicker outwards, or a bold one sticks to them.
    things = (box(4, 3.75, 15, 6.5, BAR), box(4, 9.5, 12, 12.25, BAR))
    for name, place, edge in (('left', lambda s: s, [(3, 1.75), (3, 14.25)]), ('right', mirror, [(13, 14.25), (13, 1.75)]),
                              ('top', across, [(14.25, 3), (1.75, 3)]), ('bottom', lambda s: across(mirror(s)), [(1.75, 13), (14.25, 13)])):
        add('align-'+name, 'square', ('A', 0, 0, edge), *plates(1, *map(place, things)), pivots=[(8, 8), (8, 8)])
    # What stands in the middle has a whole number of units, or both of its edges are grey. It is broad: a thin one is lost there.
    edge = bar((1.75, 1), (1.75, 15))
    for name, place in (('horizontal', lambda s: s), ('vertical', across)):
        add('distribute-'+name, 'square', *plates(0, place(edge), place(mirror(edge))), *plates(1, place(box(6, 3.5, 10, 12.5, BAR))),
            pivots=[(8, 8), (8, 8)])

    # Three rails leave no room for the open rings of `sliders`: a ring so small has no white at 12 px.
    knobs = (2.75, 10.75), (8, 5), (13.25, 8.25)
    add('sliders-vertical', 'square', *[pen((x, 1.75), (x, 14.25)) for x, _ in knobs], *[bead(*p, 1.75, i+1) for i, p in enumerate(knobs)],
        pivots=[(8, 8), *knobs])
    # Tiles and not dots, or it is a pad of keys. Solid, or it is `layout-grid` with a pinhole in every box. More tile than air.
    add('apps', 'square', *plates(0, *[box(x, y, x+3.5, y+3.5, 1) for y in (1.25, 6.25, 11.25) for x in (1.25, 6.25, 11.25)]))
    # The dots name it. A card between the edges of two others was a telephone that shakes.
    pages = [(x, 13.75) for x in (4, 8, 12)]
    add('carousel', 'square', ('B', 0, 10, [(1, 1.5), (15, 1.5), (15, 11), (1, 11)]), *[bead(*p, 1, i+1) for i, p in enumerate(pages)],
        pivots=[(8, 6), *pages])

    # The tab in front is one with its page, and the one behind is a mass of its own beside it. In the corner of a whole frame it
    # ran into the wall. The page rises at the right: at the left it is `folder`.
    page = poly([(15, 1.5), (15, 14.5), (1, 14.5), (1, 5), (8, 5), (8, 1.5)], [1.75, 3, 3, 2.5, .5, 1.75])
    rest = plates(1, box(1, 1.5, 7, 4, .75))
    add('tabs', 'square', wall(0, page), *rest, solid=(*plates(0, page), *rest))
    add('split-view-down', 'tray', ('B', 0, 12, FRAME), ('G', 1, 0, [(2, 8), (14, 8)]))
    # `panel-close` with its chevron turned round in its own box, so that nothing else changes from one to the other.
    add('panel-open', 'tray', ('B', 0, 12, FRAME), ('G', 0, 0, [(5.75, 3), (5.75, 13)]), ('G', 1, 0, arrowhead((11, 8), 0, 2)))

    # Two cells, or the row is a field to type in.
    row, line, spot = [(1, 1), (15, 1), (15, 8), (1, 8)], [(8, 2), (8, 7)], (8, 12.25)
    for name, way in (('row-plus', 1), ('column-plus', -1)):
        frame, seam, (at,) = [[p[::way] for p in run] for run in (row[::way], line, [spot])]
        add(name, 'square', ('B', 0, 8, frame), ('G', 0, 0, seam), *plus(*at), pivots=[(8, 8), at])
    # `split-view`, and in each half the way it goes. A chevron has no air there, and under the cells the pair had nothing to do with them.
    go = play_mark(3.5, 8, 2.75, 5)
    add('merge-cells', 'tray', ('B', 0, 12, FRAME), ('G', 0, 0, [(8, 3), (8, 13)]), *plates(1, go), *plates(2, mirror(go)),
        pivots=[(8, 8), (4.75, 8), (11.25, 8)])

    # A word, its chevron and what opens under them. In a frame of its own the chevron was a tick in a box.
    add('dropdown-menu', 'square', pen((1.75, 2.75), (6.5, 2.75)), ('L', 0, 0, arrowhead((12, 4), 90, 2.25)),
        ('B', 0, 9, [(1, 6.5), (15, 6.5), (15, 14.5), (1, 14.5)]))
    # A label, its field and the button that sends it. The button stands at the right, or it is a line of help.
    add('form', 'square', pen((1.75, 1.75), (6.25, 1.75)), ('B', 0, 8, [(1, 4), (15, 4), (15, 10), (1, 10)]),
        *plates(1, box(8.5, 11.5, 15, 14.75, 1.25)), pivots=[(8, 8), (11.75, 13.125)])
    # Head and side are solid and the page is open. Three frames were `tiles` again, and with its side at the left it was a number.
    add('template', 'square', *plates(0, box(1.5, 1.5, 14.5, 4.5, 1), box(11.5, 6, 14.5, 14.5, 1)),
        ('B', 1, 8, [(1.5, 6), (10, 6), (10, 14.5), (1.5, 14.5)]))

    # The window behind is one bent line in both, round the same middle as the corner in front of it, so the air is even.
    # The slit under the solid title is a hole, one unit at every pen: two plates part by twice that beside a hairline, and
    # a line would run on into the window behind.
    back = 'A', 0, 14, [(4.5, 1.5), (15, 1.5), (15, 11)]
    front, title = box(1, 4.5, 12, 14.5, 2.25), box(1, 4.5, 12, 7.25, [2.25, 2.25, .25, .25])
    add('windows', 'tray', back, *shell(1, front), *plates(1, title), pivots=[(8, 8), (6.5, 9.5)],
        solid=(back, *shell(1, front), ('Q', 1, 0, rail(box(.75, 7.25, 12.25, 8.25)[0], True))))


def draw(add):
    pictures(add)
    paint(add)
    writing(add)
    lists(add)
    layout(add)
