"""Development and scanning: charts on one axis, the states of a request, what guards a network, and what stands in a viewfinder."""
from math import dist, sqrt

from icon_bodies import FAR, FRAME, NEAR, RING, TRUNK, commit, cross, open_frame, padlock
from icon_cut import HALO, apart, arc, area, bar, box, cut, disc, ease, grow, pen, plates, poly, rails, round_, shell, solid, trim
from icon_geom import bearing, chain, circle_arc, circle_circle_intersect, circle_line_tangent, fillet_chain, line, polar
from icon_parts import CORNER_MARKS, bead, bend, curve, engraved, lean, leaned, steady, wall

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
    # What the solid has between the meridian and the lock is a crumb beside a mass, and is left out.
    below = poly([(6.5, 13.25), (16, 13.25), (16, 16), (7.7, 16)], 0)
    ball = cut(disc(8, 8, 7), grow(room), below, bar((0, 8), (16, 8)), arc(15.5, 8, 10.5, 226, 134))
    return [q for run in lines for q in rails(0, trim(run, clear))], plates(0, *[ease(p, .25) for p in apart(ball) if area(p[0]) > 10])


def blaze(tip, belly, full, *left):
    """A small flame: a belly, and a tongue that leans away from it. One circle of radius `full` holds both and is its whole right
    side: with straight sides it was a mitten. Below the tongue a short one and the hollow between them, or it is a drop."""
    (x, y, t), (u, v, r) = tip, belly
    c = min((circle_circle_intersect((u, v), full-r, (x, y), full-t, side)[0] for side in (1, -1)), key=lambda p: p[0])
    return round_(tip, (*c, full), belly, *left)


def draw(add):
    # `chart-bar` laid over its own corner: the same three lengths, the same air.
    bars = (3.75, 10.5), (7.25, 13.25), (10.75, 7.75)
    add('chart-bar-horizontal', 'square', AXIS, *[pen((5, y), (x, y), part=i) for i, (y, x) in enumerate(bars, 1)])
    # What lies under the line of `chart-line`. It is a mass in life, so it is one in both.
    # The valley goes down to half its height: a shallow one closes at 12 px, and the hill is a block. It is of one circle with the peak, and
    # keeps its size, or its curve is another one at every pen.
    hill = poly([(4, 12), (4, 9.5), (7.25, 5.75), (10.25, 9), (14.5, 4), (14.5, 12)], [.75, .75, 1.25, 1.25, 1, .75])
    add('chart-area', 'square', AXIS, *steady(1, hill), pivots=[(8, 8), (9.25, 12)])

    # The wall of `bricks`, that gives its lower right to the flame: its upper course is whole, the two below it are open there. Drawn as solid
    # bricks beside a solid flame it was a blot. The flame is the one mass, for an outlined one has a sliver of white in it.
    # It keeps its size at every pen, or its tips are thorns under the thin one. In the solid the courses are of one height, and every joint
    # is a whole row of pixels at 16 px.
    walls = bend([(7, 14.25), (1.75, 14.25), (1.75, 1.75), (14.25, 1.75), (14.25, 5.75), (1.75, 5.75)], [1.5, 1.5, 1.5, .25])
    joints = [curve(0, line(*ends)) for ends in (((1.75, 10), (7, 10)), ((9.5, 1.75), (9.5, 5.75)), ((5.5, 5.75), (5.5, 10)))]
    flame = steady(1, blaze((11.75, 8.25, .75), (12.25, 12.25, 2.75), 7, (10, 10.5, .5), (11, 10.5, -.5)))
    beside = ease(cut(box(1, 1, 15, 15, 2.25), box(8.5, 5.5, 18, 18, 0)))
    courses = engraved(beside, *[pen((-1, y), (17, y)) for y in (5.5, 10.5)], pen((9.5, -1), (9.5, 5.25)), pen((4.5, 6), (4.5, 10)))
    add('firewall', 'square', walls, *joints, *flame, pivots=[(8, 8), (12.25, 14.5)], seated=True, solid=(*plates(0, *courses), *flame))

    # The pointer is that of `cursor-click`, but a mass in both: outlined over a frame its white was a sliver, and at 16 px a knot.
    # The page gives way to the square it stands in, or a crumb is left in its notch.
    pointer = poly([(6, 6), (15, 9.25), (11.25, 11.25), (9.25, 15)], [.75, .5, .5, .5])
    page, room = [(1, 1), (13, 1), (13, 13), (1, 13)], poly([(6, 6), (15, 9.25), (15, 15), (9.25, 15)], .5)
    add('inspect', 'square', *open_frame(page, 12, grow(room, .5)), *steady(1, pointer), pivots=[(8, 8), (6, 6)], seated=True,
        solid=(*plates(0, ease(cut(poly(page, 3), grow(room)), .5)), *plates(1, pointer)))

    # Two halves of one round, and the prongs say which is which. Without the cords the room on the diagonal goes to the air between
    # them, which is what is said here: with less of it the four short ends are a knot at 12 px. The pins
    # stand well in from the corners: nearer to them, what is left of the edge outside each is a nub.
    plug, socket = box(4, 10.75, 12, 16.25, [1, 1, 4, 4]), box(4, -.25, 12, 5.25, [4, 4, 1, 1])
    pins = [leaned(0, (x, 11.5), (x, 8.25)) for x in (6.5, 9.5)]
    add('unplug', 'square', *shell(0, lean(plug)), *pins, *shell(1, lean(socket)), pivots=[(8, 8), (8, 8)],
        solid=(*plates(0, lean(plug)), *pins, *plates(1, lean(socket))))

    lines, ball = globe_behind(9, 7, 1.5)
    add('vpn', 'disc', *lines, *padlock(12, 11), pivots=[(8, 8), (12, 11)], solid=(*ball, *padlock(12, 11)))

    # The brackets of `code`. The white between them is wider than the pen, or at 12 px the two close to a ring.
    add('code-block', 'tray', ('B', 0, 11, FRAME), *[('G', i, 0, [(8+s*1.75, 6), (8+s*3.25, 8), (8+s*1.75, 10)]) for i, s in ((1, -1), (2, 1))],
        pivots=[(8, 8), (5.5, 8), (10.5, 8)])

    # The dashes are as far from each other as from the ring. What stands over a ring is an `S` run, which keeps its middle at every pen as
    # the ring does.
    request = commit(NEAR, NEAR), commit(NEAR, FAR), commit(FAR, FAR), TRUNK
    add('git-pull-request-draft', 'square', *request, *[('S', 0, 0, [(FAR, y), (FAR, y+1.5)]) for y in (1.75, 6.25)])
    add('git-pull-request-closed', 'square', *request, *[('S', *rest) for _, *rest in (pen((FAR, 8), (FAR, 10.5)), *cross(FAR, NEAR))])

    # Three nodes, and from each a line that passes the next one on the outside and hooks round it. The circle of a hook is
    # as large as half the way between two nodes, so the lines stand at 30 and 90 degrees. It ends as far from the next line
    # as it stands from its node. A node is a pen and two thirds wide: at two pens the white round it is grey at 12 px, and any
    # smaller it is a swollen end.
    hook = 3.25
    nodes = [polar(8, 8, 2*hook/sqrt(3), a) for a in (-90, 30, 150)]
    def hooked(a, b):
        touch = max((circle_line_tangent(b, hook, a, side) for side in (1, -1)), key=lambda p: dist(p, (8, 8)))
        return curve(1, line(a, touch), circle_arc(*b, hook, bearing(b, touch), bearing(b, touch)+155))
    add('webhook', 'square', *[hooked(a, b) for a, b in zip(nodes, nodes[1:]+nodes[:1])], *[bead(*n, 1.25) for n in nodes],
        pivots=[(8, 8), (8, 8)], seated=True)

    # The two bars are nearer to each other than to the ring, or they are two things in it and not one sign.
    add('status-paused', 'disc', RING, *[('G', 1, 0, [(x, 5.75), (x, 10.25)]) for x in (6.25, 9.75)])

    # The core of `barcode`: a bar between two lines, slimmer than there. The lines stand so far in that they clear the corners under the bold pen.
    add('scan-barcode', 'square', *CORNER_MARKS, *[pen((x, 5.25), (x, 10.75), part=1) for x in (4.75, 11.25)],
        *plates(1, box(6.75, 4.5, 9.25, 11.5, .75)), pivots=[(8, 8), (8, 8)])
    # A finder of `qr-code`, large. Its eye is as large as the white round it allows: any smaller and it is a speck. It is known by
    # dark, white and dark, so it is the same in the solid: a block with a hole was another sign.
    finder, eye = box(4, 4, 12, 12, 2), steady(1, box(6.75, 6.75, 9.25, 9.25, .75))
    add('scan-qr-code', 'square', *CORNER_MARKS, *shell(0, finder), *eye, pivots=[(8, 8), (8, 8)], solid=(*CORNER_MARKS, wall(0, finder), *eye))
    # Two rows, as in `file-text`. They stand half a unit further in than the line of `scan`, for they lie beside the ends of the corners.
    add('scan-text', 'square', *CORNER_MARKS, *[pen((4.75, y), (x, y), part=i) for i, (y, x) in enumerate(((6.25, 11.25), (9.75, 9)), 1)])
    # What is fitted is an outline as well. A solid block outweighs the marks round it and says nothing more.
    page = box(4, 5, 12, 11, 1.5)
    add('fit-screen', 'square', *CORNER_MARKS, *shell(1, page), pivots=[(8, 8), (8, 8)], solid=(*CORNER_MARKS, *plates(1, page)))

    # The pin of `map-pin`, smaller, in a ring on the ground that goes behind it. An arc in front of the pin alone is a smile under it. The ring
    # is of five circles: from three, it has a corner at either end.
    crown, foot = (8, 5.5, 4.5), (8, 11.75)
    left, right = sorted(circle_line_tangent(crown[:2], 4.5, foot, side) for side in (-1, 1))
    dome = circle_arc(*crown, bearing(crown, right) % 360, bearing(crown, left) % 360-360)
    pin = solid(chain(fillet_chain([left, foot, right], [0, .75, 0]), dome, closed=True))
    near = polar(4, 11, 2.75, -40)
    front = 8, near[1]-sqrt(5**2-(8-near[0])**2)
    joint = bearing(front, near) % 360
    side = chain(circle_arc(4, 11, 2.25, 260, 140), circle_arc(*near, 5, 140, joint), circle_arc(*front, 10, joint, 90))
    ground = trim(chain(side, [(16-x, y) for x, y in side[::-1]]), grow(pin, 2))
    add('geofence', 'square', *rails(0, ground), *shell(1, pin), bead(8, 5.5, 1.25, 1), pivots=[(8, 11.75), (8, 11.75)],
        solid=(*rails(0, ground), *plates(1, cut(pin, disc(8, 5.5, 1.5)))))

    # One line round a sheet that rolls over at its head and out at its foot. Every round is one circle, and half a turn brings it back onto itself.
    half = [(1.75, 1.75), (12.25, 1.75), (12.25, 10.75), (14.25, 10.75)]
    sheet, rows = fillet_chain([*half, *[(16-x, 16-y) for x, y in half]], [1.75, 1.75, .25, 1.75]*2, True), [bar((5.75, y), (10.25, y)) for y in (6.25, 9.75)]
    add('scroll', 'square', ('U', 0, 0, sheet), *plates(1, *rows), pivots=[(8, 8), (8, 8)], solid=plates(0, cut(ease(grow(solid(sheet), .75)), *rows)))

    # The figure stands about the middle of the lens and is low enough to stay clear of the ring under the bold pen.
    add('zoom-actual', 'disc', *LENS, ('G', 2, 0, [(5.25, 6.125), (7.25, 4.625), (7.25, 8.875)]), pivots=[(7, 7), (11, 11), (6.75, 6.75)])
