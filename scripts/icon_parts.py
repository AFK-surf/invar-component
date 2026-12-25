"""The parts that drawings share: a cloud, a star, the half of a disc, how one thing stands before another or is fixed to it,
and the small signs that say what a thing is in (a tick, a cross, a plus).

A part that a second drawing needs is moved here from the first. The shapes it is made of are `icon_cut`'s, its curves `icon_geom`'s.
"""
from math import acos, cos, degrees, dist, hypot, pi, radians, sin, sqrt

from icon_cut import (_length, _split, AIR, HALO, PEN, apart, bar, box, common, cut, disc, ease, grow, join, pen, plates, poly, rail, ribbon, round_, shell,
                      solid, trim, turn)
from icon_geom import bearing, chain, circle_arc, circle_circle_intersect, circle_line_tangent, fillet_chain, four_circle_star, line, polar, spin, valley
from icon_quality import HOLDS

TAU = 2*pi
CORNER_MARKS = [('A', 0, 11, c) for c in (
    [(1, 5), (1, 1), (5, 1)], [(11, 1), (15, 1), (15, 5)], [(15, 11), (15, 15), (11, 15)], [(5, 15), (1, 15), (1, 11)])]

# A frame in dashes: what is chosen, or a place that is free. There is a dash in the middle of each side: four corners alone are
# `maximize`. A corner is hardly more than its bend, so that all eight are about as long, with a gap as wide as the pen.
DASHED_SQUARE = (*[('A', 0, 11, c) for c in (
    [(1, 3.75), (1, 1), (3.75, 1)], [(12.25, 1), (15, 1), (15, 3.75)], [(15, 12.25), (15, 15), (12.25, 15)], [(3.75, 15), (1, 15), (1, 12.25)])],
    *[pen(*p) for p in (((6.75, 1.75), (9.25, 1.75)), ((14.25, 6.75), (14.25, 9.25)), ((6.75, 14.25), (9.25, 14.25)), ((1.75, 6.75), (1.75, 9.25)))])


def wall(part, shape):
    """The outline of a body as a closed line of the pen: it stays open when the icon is filled, and other lines can end on
    its axis."""
    return 'U', part, 0, rail(grow(shape, -PEN/2)[0], True)


def skin(part, shape):
    """The outline of a body and, filled, the body itself, both in one line of the pen. For a body with a hollow: the wall of a shell is the
    contour made smaller, which is even all round only where that is full, and in a tight hollow it closes. Here it is moved inwards, and what
    lies flush with it does so at every pen. `F` asks for two ends, so the line is parted by a hair in the middle of its longest side."""
    run = grow(shape, -PEN/2)[0]
    # (the first of those as long: which is longer in the last digit is another one on another machine)
    i = max(range(len(run)), key=lambda k: round(_length(run[k]), 6))
    before, _, after = _split(run[i], [.498, .502])
    return 'F', part, 0, rail([after, *run[i+1:], *run[:i], before])


def steady(part, *shapes):
    """Masses that keep their size at every pen. What leans on a line would shrink off it under a thin one."""
    return [(op, i, HOLDS, run) for op, i, _, run in plates(part, *shapes)]


def parted(whole, core):
    """The core of a solid and what is joined to it on the left and on the right, for parts that move apart. Where they meet each has
    the same points as the other, or a hair of white is seen between two that lie as they are drawn."""
    skin = grow(core, .0005)
    left, right = (cut(whole, skin, box(*side, 0)) for side in ((8, -4, 20, 20), (-4, -4, 8, 20)))
    return common(whole, skin), left, right


def bend(pts, r, part=0):
    """A pen line through points, every bend a circle."""
    return ("U", part, 0, fillet_chain(pts, r))


def curve(part, *runs):
    return 'U', part, 0, chain(*runs)


def ring_(x, y, r, part=0):
    return 'C', part, 0, [(x, y), (r, 0)]


def bead(x, y, r=.75, part=0):
    return 'K', part, 0, [(x, y), (r, 0)]


def spokes(*wheels, full=False, part=1):
    """One line across each wheel (its hub and how far it goes), from the middle of its rim to the other side, a part each with the hub for its pivot. It is there only while the wheel
    turns (`hidden`): at rest a wheel is a plain ring, and one that turns without it is a ring that stands still. In a wheel that is `full` it is
    white, and the rim stays whole round it."""
    end = PEN/2+(.5 if full else 0)
    # (a cut that stays a mark: so near an edge one that parts the plate would run on past it)
    kind, place = ('G', (0, 0)) if full else ('L', 0)
    return [(kind, part+i, place, [polar(x, y, r-end, 51), polar(x, y, r-end, 231)]) for i, (x, y, r) in enumerate(wheels)]


def along(d):
    """A point d down the axis of a drawing that leans at 45 degrees."""
    return 8-d*sqrt(.5), 8+d*sqrt(.5)


def lean(shape):
    return turn(shape, 45)


def leaned(part, *points, kind='L', angle=45):
    return kind, part, 0, spin(list(points), angle)


def dome(cx, base, r, corner=.5):
    """Half a disc on a flat base."""
    return ease(common(disc(cx, base, r), box(cx-r-2, base-r-2, cx+r+2, base, 0)), corner)


def bowl(cx, brim, r, corner=.5):
    return ease(common(disc(cx, brim, r), box(cx-r-2, brim, cx+r+2, brim+r+2, 0)), corner)


def half(x, base, r):
    """The upper half of a circle, its two corners left hard."""
    return common(disc(x, base, r), box(x-r-1, base-r-1, x+r+1, base, 0))


def half_down(x, brim, r):
    """The lower half of a circle, its two corners left hard."""
    return common(disc(x, brim, r), box(x-r-1, brim, x+r+1, brim+r+1, 0))


def numeral(n, left, foot, wide=4, high=8, part=1, column=False):
    """1, 2 or 3, all as high and cut from circles as wide as the figure; a 3 needs one of at least 4, or its bowls fill in at 14 px. A 2 is
    twice as high as it is wide wherever there is room: its line leaves the bowl on a tangent and meets the foot in a plain corner. The bowl
    begins level with its middle, and the foot runs a quarter of a unit past it. Begun higher, over a foot as wide as itself, it had its weight
    right of the figure's middle, and the 2 leaned: the lower, the more, so a low one takes a narrower bowl besides, or its slope lies down on
    the foot. The 1 has no foot, only a longer flag. With a foot it was the heaviest of the three. Beside a letter it fills its width. In a
    `column` it stands over the other figures by its weight, which is nearly all in its stem: set by its width, the stem was a whole unit to
    the right of their middle."""
    r, top, right = wide/2, foot-high, left+wide
    x, y = left+r, top+r
    if n == 1 and column:
        flag = .6*wide
        run = hypot(flag, high/4)
        stem = x+run*flag/2/(run+high)
        return [('S', part, 0, [(stem-flag, top+high/4), (stem, top), (stem, foot)])]
    if n == 1:
        stem = right-wide/8
        return [('L', part, 0, [(stem-.7*wide, top+high/4), (stem, top), (stem, foot)])]
    if n == 2:
        heel = left, foot
        touch = max(circle_line_tangent((x, y), r, heel, side) for side in (-1, 1))
        return [curve(part, circle_arc(x, y, r, 180, 360+bearing((x, y), touch) % 360), line(touch, heel)), ('S', part, 0, [heel, (right+.25, foot)])]
    return [curve(part, circle_arc(x, y, r, a, a+238)) for y, a in ((y, 212), (foot-r, 270))]


def drop(cx, cy, r, tip, point=.5):
    """A drop whose flanks are two wide arcs against its point and its belly: a straight one shows where it runs into the circle."""
    flank = round(64/3*r)/4
    (x, y), _ = circle_circle_intersect((cx, cy), flank-r, (cx, tip+point), flank-point, 1)
    reach = abs(x-cx)
    return round_((cx, tip+point, point), (cx-reach, y, flank), (cx, cy, r), (cx+reach, y, flank))


def sickle(x, y, r, hollow, off):
    """A moon that opens to the upper right: a disc, and a second one, `off` units further that way, taken out of it."""
    return ease(cut(disc(x, y, r), disc(x+off*sqrt(.5), y-off*sqrt(.5), hollow)), .5)


def cloud(*lobes, nick=.75):
    out = []
    for a, b in zip(lobes, lobes[1:]):
        out += [a, (*valley(a[:2], a[2], b[:2], b[2], nick, -1), -nick)]
    return round_(*out, lobes[-1])


def steam(x, part=1):
    """One arc, 3 tall, from the cup upwards. An S in this pen reads as a dollar sign, and a straight stroke as a tick."""
    return 'U', part, 0, circle_arc(x+1.75, 3.25, 2, 135, 225)


def wisp(x, y, part=1, r=1.75, a=48):
    """Warm air that rises: a slow upright S, two equal arcs that meet in its middle. It begins at its foot, the way it runs."""
    dx, dy = r*cos(radians(a)), r*sin(radians(a))
    return 'U', part, 0, chain(circle_arc(x-dx, y+dy, r, a, -a), circle_arc(x+dx, y-dy, r, 180-a, 180+a))


def gust(x0, y, x1, r, up):
    """A breath of air: a level line that curls back over itself."""
    side = -1 if up else 1
    return chain(line((x0, y), (x1, y)), circle_arc(x1, y+side*r, r, -side*90, side*135))


def wave(y, step=3.125, rise=1.75):
    """A line of water, from side to side."""
    return fillet_chain([(1.75+i*step, y+(rise if i % 2 else 0)) for i in range(5)], [0, 1.75, 1.75, 1.75, 0])


def cloth(cx, base, r=7, hollow=2.5):
    """The cloth of an umbrella: half a disc with three equal hollows under it, all of one circle."""
    half = r/3
    a = degrees(acos(half/hollow))
    run = [circle_arc(cx, base, r, 180, 360)]
    for i in (1, 0, -1):
        run.append(circle_arc(cx+2*half*i, base+hollow*sin(radians(a)), hollow, -a, -180+a))
        run[-1][0] = run[-2][-1]
    run[-1][-1] = run[0][0]
    return ease(solid(chain(*run, closed=True)))


def tube(x):
    """The glass of a thermometer that stands at x, and what is cut out of it for its mercury."""
    dy = sqrt(4.5**2-3**2)
    return round_((x, 3.25, 2.25), (x+3, 11.25-dy, -.75), (x, 11.25, 3.75), (x-3, 11.25-dy, -.75))


def mercury(x):
    return ease(join(disc(x, 11.25, 1.75), bar((x, 4), (x, 11))))


def star(cx, cy, r, inner=.55, n=5, corner=.25):
    """A star with round points and tight hollows."""
    return poly([polar(cx, cy, r if i % 2 == 0 else r*inner, -90+180/n*i) for i in range(2*n)], [corner, .25]*n)


def spark(cx, cy, hollow):
    """Four round points between four circles of radius `hollow`."""
    return solid(four_circle_star(cx, cy, sqrt((hollow+.5)**2-.25), .5))


def yielding(shape, *tools):
    """The pen line of a silhouette, stopped one unit short of other plates."""
    runs = [rail(loop, True) for loop in ease(grow(shape, -PEN/2), .5)]
    for tool in tools:
        runs = [r for run in runs for r in trim(run, grow(tool, HALO))]
    # A run shorter than the pen is wide would be left as a stray dot.
    return [r for r in runs if dist(r[0], r[-1]) > PEN or len(r) > 7]


def rim(part, pts, radii):
    """The pen line along the inside of a polygon, as one closed line. The wall of
    a shell swings round a hollow corner in an arc wider than the pen, which reads
    as a hump; here the line turns there as sharply as it does anywhere else."""
    w, edges = PEN/2, []
    for (x, y), (u, v) in zip(pts, pts[1:]+pts[:1]):
        d = dist((x, y), (u, v))
        u, v = (u-x)/d, (v-y)/d
        edges.append((u, v, x-w*v, y+w*u))
    axis, bends = [], []
    for i, r in enumerate(radii):
        (a, b, x, y), (c, d, u, v) = edges[i-1], edges[i]
        cross = a*d-b*c
        t = ((u-x)*d-(v-y)*c)/cross
        axis.append((x+t*a, y+t*b))
        bends.append(max(.25, r-w) if cross > 0 else r)
    return 'U', part, 0, fillet_chain(axis, bends, True)


def moored(shape, *bodies):
    """The pen line of a part that is fixed to another: it ends inside the
    other's wall, so the two are one object. A gap says they are not. Half the
    lightest pen deep, or its round end looks out on the inside."""
    runs = [rail(loop, True) for loop in ease(grow(shape, -PEN/2), .5)]
    for body in bodies:
        runs = [r for run in runs for r in trim(run, grow(body, -.5))]
    return runs


def lobed(*run):
    """A body of circles that stand round its middle, clockwise. Each is told with the radius of the hollow between it and the next one,
    0 where a straight line joins them."""
    out = []
    for (*p, k), (*q, _) in zip(run, run[1:]+run[:1]):
        out += [tuple(p), (*valley(p[:2], p[2], q[:2], q[2], k, -1), -k)] if k else [tuple(p)]
    return round_(*out)


def behind(shape, *fronts):
    """The filled part that others stand before: a slit keeps the two readable."""
    return apart(ease(cut(shape, *[grow(f) for f in fronts]), .25))


def engraved(plate, *marks, w=AIR):
    """A filled plate with the lines and dots of its outline cut out of it."""
    tools = []
    for kind, _, _, pts in marks:
        if kind in 'KC':
            tools.append(disc(*pts[0], pts[1][0]))
        elif kind in 'LG':
            for p, q in zip(pts, pts[1:]):
                u = (q[0]-p[0])/dist(p, q)*w/2, (q[1]-p[1])/dist(p, q)*w/2
                tools.append(bar((p[0]-u[0], p[1]-u[1]), (q[0]+u[0], q[1]+u[1]), w))
        else:
            tools.append(ribbon(pts, w))
    return apart(ease(cut(plate, *tools), .25))


def marked(add, name, family, plate, *marks, pivots=()):
    """A plate and the marks on it, inked in the outline and cut from the solid."""
    add(name, family, *shell(0, plate), *plates(1, *marks), pivots=pivots, solid=plates(0, cut(plate, *marks)) + plates(1))


def clear_of(shape, *room):
    """The body of a silhouette that makes room for a mark: as far as the lines of it go, with whatever ends."""
    return plates(0, cut(grow(shape, -.375), *[grow(r, HALO-.375) for r in room]))
