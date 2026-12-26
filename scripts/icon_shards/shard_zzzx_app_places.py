"""The places of an app, as a rail beside it shows them: home, the inbox, the tasks, the files, the apps and the plugins. Each stands
beside an older drawing of the same thing, which keeps its look. These are quieter: few marks, square bodies and one height of line."""
from icon_cut import box, cut, disc, ease, join, plates, poly
from icon_geom import fillet_chain
from icon_parts import bend, ring_, wall

# The folder of `folder`, with a lower step and smaller corners.
BACK = [(1, 2), (6, 2), (7.5, 3.5), (15, 3.5), (15, 14), (1, 14)]
LEAF = [(1, 6.25), (15, 6.25), (15, 14), (1, 14)]


def draw(add):
    # The roof stands out over the walls: by its eaves it is a house without a door.
    roof = bend([(1.75, 6.75), (8, 2.25), (14.25, 6.75)], [0, .75, 0])
    add('home-eaves', 'square', roof, ('A', 0, 9, [(2.75, 5.75), (2.75, 14.25), (13.25, 14.25), (13.25, 5.75)]),
        solid=(roof, *plates(0, poly([(2.75, 5.75), (8, 1.75), (13.25, 5.75), (13.25, 14.25), (2.75, 14.25)], [.25, .75, .25, 2.25, 2.25]))))

    # Nearly a square: its walls lean in by a unit towards the far end. The lip goes from wall to wall and dips for the hand. In the
    # outline it is an axis, so it reaches the walls at every pen.
    tray = ('B', 0, 10, [(2.25, 1.5), (13.75, 1.5), (14.75, 14.5), (1.25, 14.5)])
    lip, seam = (fillet_chain([(x, 8.75), (5.25, 8.75), (6, 11), (10, 11), (10.75, 8.75), (16-x, 8.75)], [0, .5, 2.25, 2.25, .5, 0])
                 for x in (2.5, 1.75))
    letter = ('S', 1, 0, [(5.75, 5.25), (10.25, 5.25)])
    add('inbox-tray', 'square', tray, ('T', 0, 0, lip), letter, hidden=(1,), solid=(tray, ('Q', 0, 0, seam), ('G', 1, 0, letter[3])))

    # One is done and one is not: a list to be worked through, where two ticks are a list that is over. A tick is none in a mirror, so
    # for what reads right to left the lines change sides and the marks do not turn.
    for name, x, rule in (('list-todo', 1.5, (9, 14.25)), ('list-todo-rtl', 10.25, (1.75, 7))):
        rows = [('L', 0, 0, [(a, y) for a in rule]) for y in (4.5, 11.25)]
        done = ('L', 1, 0, [(x, 4.75), (x+1.5, 6.25), (x+4.25, 2.75)])
        add(name, 'upright', rows[0], done, rows[1], ring_(x+2, 11.25, 2.5, 2), solid=(*rows, done, *plates(2, disc(x+2, 11.25, 2.5))))

    # The front leaf is high and opens about its foot, as that of `folder` does. Solid, a line parts it from the back.
    add('folder-front', 'tray', ('A', 0, 10, [(1, 6.75), *BACK[:4], (15, 6.75)]),
        ('A', 1, 0, [(1, 6.75), (1, 13.375), (1.125, 13.375)]), ('A', 1, 0, [(15, 6.75), (15, 13.25)]), ('B', 2, (10, 0), LEAF),
        pivots=[(8, 8), (8, 8), (8, 13.25)], hidden=(1,), solid=(('B', 0, 10, BACK), ('G', 0, 0, [(1, 7), (15, 7)])),
        body=(('B', 0, 10, BACK), ('B', 2, 10, LEAF)))

    # Three tiles and one that is round.
    near, far = 1.25, 8.75
    add('apps-circle', 'square', *[('B', i, 9, [(x, y), (x+6, y), (x+6, y+6), (x, y+6)]) for i, (x, y) in enumerate(((near, near), (far, near), (near, far)))],
        ring_(far+3, far+3, 3, 3), pivots=[(x+3, y+3) for y in (near, far) for x in (near, far)])

    # A square piece with a knob on its head and the hole for the next one's knob in its side.
    blank = ease(cut(box(1.5, 3.5, 14.5, 15, 2.25), disc(13.75, 9.25, 1.75)), 1)
    piece = ease(join(blank, disc(8, 3.5, 2.5)), .5)
    add('puzzle-square', 'square', wall(0, piece), solid=plates(0, piece))
