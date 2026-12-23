"""Development and scanning: charts on one axis, the states of a request, what guards a network, and what stands in a viewfinder."""
from math import dist, sqrt

from icon_bodies import FRAME, RING, cross, open_frame, padlock
from icon_cut import (HALO, apart, arc, area, bar, box, cut, disc, ease, grow, join, oval, pen, plates, poly, rail, rails, round_, shell, solid,
                      trim)
from icon_geom import bearing, chain, circle_arc, circle_circle_intersect, circle_line_tangent, fillet_chain, line, polar
from icon_parts import CORNER_MARKS, bead, bend, curve, lean, leaned


# The axis of the chart family, and the lens of `zoom-in`.
AXIS = bend([(1.75, 1.75), (1.75, 14.25), (14.25, 14.25)], [0, 1.5, 0])
LENS = ('C', 0, 0, [(6.75, 6.75), (5.75, 0)]), pen((10.25, 10.25), (14.25, 14.25), part=1)


def globe_behind(x, y, r):
    """The ball of `globe`, stopped short of what stands before its lower right, whose own upper left corner is at (x, y) and
    rounded by r: outline, solid. Of its two meridians the left one alone: what would be left of the right one is a stub, and
    at 12 px the two and the rim are one knot at the pole."""
    pole, sweep, room = 6.25, 10.25, box(x, y, 18, 18, [r, 0, 0, 0])
    rim, clear = circle_arc(8, 8, pole, 45, 405), grow(room, HALO)
    # The rim ends short of the lower pole. The meridian runs to that end and not to the pole, or the two part as a fork.
    end = trim(rim, clear)[0][0]
    c = circle_circle_intersect((8, 8-pole), sweep, end, sweep, -1)[0]
    lines = [rim, line((1.75, 8), (14.25, 8)), circle_arc(*c, sweep, bearing(c, (8, 8-pole)) % 360, bearing(c, end) % 360)]
    # Between the meridian and what stands before it the ball would run out in a needle. It ends there as wide as the air.
    below = poly([(6.5, 13.25), (16, 13.25), (16, 16), (7.7, 16)], 0)
    ball = cut(disc(8, 8, 7), grow(room), below, bar((0, 8), (16, 8)), arc(15.5, 8, 10.5, 226, 134))
    return [q for run in lines for q in rails(0, trim(run, clear))], plates(0, *[ease(p, .25) for p in apart(ball) if area(p[0]) > 1])


def blaze(x, y):
    """A small flame about the middle of its belly, 5.5 x 7.75. Its short tongue is lower than that of `flame`, or the two close at this size."""
    return round_((x+.5, y-4.5, .5), (x, y, 2.75), (x-2.25, y-1.5, .5), (x-.75, y-1.5, -.5))


def draw(add):
    # `chart-bar` laid over its own corner: the same three lengths, the same air.
    bars = (3.75, 10.5), (7.25, 13.25), (10.75, 7.75)
    add('chart-bar-horizontal', 'square', AXIS, *[pen((5, y), (x, y), part=i) for i, (y, x) in enumerate(bars, 1)])
    # What lies under the line of `chart-line`. It is a mass in life, so it is one in both.
    # The valley goes down to half its height: a shallow one closes at 12 px, and the hill is a block.
    hill = poly([(4, 12), (4, 10), (7, 6), (10, 9.25), (14.5, 3.75), (14.5, 12)], [.75, .75, 1, 1, .75, .75])
    add('chart-area', 'square', AXIS, *plates(1, hill), pivots=[(8, 8), (9.25, 12)])

    # The courses of `bricks`. Beside the flame there is one brick to a course and it ends straight: cut round the flame, or
    # parted once more, they are crumbs, and at 12 px neither is seen. The flame is a mass as they are: an outlined one is another hand.
    rows = (2, ((1, 6), (7, 15))), (6.25, ((1, 8),)), (10.5, ((1, 7),))
    wall, flame = plates(0, *[box(a, y, b, y+3.25, .5) for y, row in rows for a, b in row]), plates(1, blaze(12.25, 11.25))
    add('firewall', 'square', *wall, *flame, pivots=[(8, 8), (12.25, 14)], seated=True)

    # The pointer is that of `cursor-click`. The page gives way to the square it stands in, or a crumb is left in its notch.
    pointer = poly([(6, 6), (15, 9.25), (11.25, 11.25), (9.25, 15)], [.75, .5, .5, .5])
    page, room = [(1, 1), (13, 1), (13, 13), (1, 13)], poly([(6, 6), (15, 9.25), (15, 15), (9.25, 15)], .5)
    add('inspect', 'square', *open_frame(page, 12, grow(room, .25)), *shell(1, pointer), pivots=[(8, 8), (6, 6)], seated=True,
        solid=(*plates(0, ease(cut(poly(page, 3), grow(room)), .5)), *plates(1, pointer)))

    # Two halves of one round, and the prongs say which is which. Without the cords the room on the diagonal goes to the air between
    # them, which is what is said here: with less of it the four short ends are a knot at 12 px.
    plug, socket = box(4, 10.5, 12, 16.25, [.75, .75, 4, 4]), box(4, -.25, 12, 5.5, [4, 4, .75, .75])
    pins = [leaned(0, (x, 11.25), (x, 8.25)) for x in (6, 10)]
    add('unplug', 'square', *shell(0, lean(plug)), *pins, *shell(1, lean(socket)), pivots=[(8, 8), (8, 8)],
        solid=(*plates(0, lean(plug)), *pins, *plates(1, lean(socket))))

    lines, ball = globe_behind(9, 7, 1.5)
    add('vpn', 'disc', *lines, *padlock(12, 11), pivots=[(8, 8), (12, 11)], solid=(*ball, *padlock(12, 11)))

    # The brackets of `code`. The white between them is wider than the pen, or at 12 px the two close to a ring.
    add('code-block', 'tray', ('B', 0, 11, FRAME), *[('G', i, 0, [(8+s*1.75, 6), (8+s*3.25, 8), (8+s*1.75, 10)]) for i, s in ((1, -1), (2, 1))],
        pivots=[(8, 8), (5.5, 8), (10.5, 8)])

    # The rings, the trunk and the columns are those of `git-pull-request`. The dashes are as far from each other as from the ring.
    near, far, node = 3.75, 12.25, (2.5, 0)
    request = [('C', 0, 0, [spot, node]) for spot in ((near, near), (near, far), (far, far))]+[pen((near, 5.75), (near, 10.25))]
    add('git-pull-request-draft', 'square', *request, pen((far, 2), (far, 3.5)), pen((far, 6.25), (far, 7.75)))
    add('git-pull-request-closed', 'square', *request, pen((far, 7.5), (far, 10.25)), *cross(far, near))

    # Three nodes, and from each a line that passes the next one on the outside and hooks round it. The circle of a hook is
    # as large as half the way between two nodes, so the lines stand at 30 and 90 degrees. It ends as far from the next line
    # as it stands from its node.
    hook = 3.25
    nodes = [polar(8, 8, 2*hook/sqrt(3), a) for a in (-90, 30, 150)]
    def hooked(a, b):
        touch = max((circle_line_tangent(b, hook, a, side) for side in (1, -1)), key=lambda p: dist(p, (8, 8)))
        return curve(1, line(a, touch), circle_arc(*b, hook, bearing(b, touch), bearing(b, touch)+155))
    add('webhook', 'square', *[hooked(a, b) for a, b in zip(nodes, nodes[1:]+nodes[:1])], *[bead(*n, 1.25) for n in nodes],
        pivots=[(8, 8), (8, 8)], seated=True)

    add('status-paused', 'disc', RING, *[('G', 1, 0, [(x, 5.25), (x, 10.75)]) for x in (5.75, 10.25)])

    # The core of `barcode`: a bar between two lines, slimmer than there, so that the white beside it is as wide as the pen.
    add('scan-barcode', 'square', *CORNER_MARKS, *[pen((x, 5.25), (x, 10.75), part=1) for x in (4.5, 11.5)],
        *plates(1, box(6.75, 4.5, 9.25, 11.5, .75)), pivots=[(8, 8), (8, 8)])
    # A finder of `qr-code`, large. Its eye is as large as the white round it allows: any smaller and it is a speck.
    finder = box(4, 4, 12, 12, 2)
    add('scan-qr-code', 'square', *CORNER_MARKS, *shell(0, finder), *plates(1, box(6.75, 6.75, 9.25, 9.25, .5)), pivots=[(8, 8), (8, 8)],
        solid=(*CORNER_MARKS, *plates(0, cut(finder, box(6.5, 6.5, 9.5, 9.5, .5))), *plates(1)))
    # Two rows, as in `file-text`: the first is the line of `scan`.
    add('scan-text', 'square', *CORNER_MARKS, *[pen((4.25, y), (x, y), part=i) for i, (y, x) in enumerate(((6.25, 11.75), (9.75, 9.5)), 1)])
    # What is fitted is an outline as well. A solid block outweighs the marks round it and says nothing more.
    page = box(4, 5, 12, 11, 1.5)
    add('fit-screen', 'square', *CORNER_MARKS, *shell(1, page), pivots=[(8, 8), (8, 8)], solid=(*CORNER_MARKS, *plates(1, page)))

    # The pin of `map-pin`, smaller, over a ring on the ground of which only the front is seen. It ends where it turns to the back, and a
    # pen of white lies between it and the pin: closer, and with its ends curled in, the two are an anchor at 12 px.
    crown, foot = (8, 5.5, 4.5), (8, 11.75)
    left, right = sorted(circle_line_tangent(crown[:2], 4.5, foot, side) for side in (-1, 1))
    dome = circle_arc(*crown, bearing(crown, right) % 360, bearing(crown, left) % 360-360)
    pin = solid(chain(fillet_chain([left, foot, right], [0, .75, 0]), dome, closed=True))
    ground = trim(rail(grow(oval(8, 11.75, 7, 12, 2.25), -.75)[0], True), box(2, 0, 14, 11.25, 0))
    add('geofence', 'square', *rails(0, ground), *shell(1, pin), bead(8, 5.5, 1.25, 1), pivots=[(8, 11.75), (8, 11.75)],
        solid=(*rails(0, ground), *plates(1, cut(pin, disc(8, 5.5, 1.5)))))

    # Two rods and the sheet between them, as it is held to be read. Seen from the side, its curls are two slots that fill up.
    rods, sheet = [box(1, y, 15, y+2.5, 1.25) for y in (1.5, 12)], box(3, 3, 13, 13, 0)
    rows = [bar((5.75, y), (10.25, y)) for y in (6.25, 9.75)]
    add('scroll', 'square', *plates(0, *rods), *[pen((x, 3), (x, 13)) for x in (3.75, 12.25)], *plates(1, *rows), pivots=[(8, 8), (8, 8)],
        solid=plates(0, cut(ease(join(sheet, *rods), .25), *rows)))

    # The flag of the figure stands off its stem by a pixel at 12 px.
    add('zoom-actual', 'disc', *LENS, ('G', 2, 0, [(5.5, 6), (7.75, 4.25), (7.75, 9.25)]), pivots=[(7, 7), (11, 11), (6.75, 6.75)])
