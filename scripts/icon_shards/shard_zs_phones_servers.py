"""Phones and computers, servers, printers and pointers, and what stands about a house."""
from math import atan2, degrees

from dataclasses import replace
from icon_bodies import (CELL, CORNER, LAPTOP, MONITOR, PHONE, POLE, bang, before, carved, cross, lightning, open_frame, plus, seat, small_cog,
                         tick)
from icon_cut import (SLASH, apart, bar, box, common, cut, disc, ease, grow, join, mirror, pen, plates, poly, rails, round_, shell, solid,
                      turn)
from icon_geom import chain, circle_arc, fillet_chain, line, polar, spin
from icon_parts import bead, behind, bend, curve, dome, drop, steady, wisp, yielding


def phones(add):
    # The bar lies along the long side that is down, as a phone shows it that is held so. At the short end it was the charge of `battery-low`.
    add('smartphone-landscape', 'strip', ('B', 0, PHONE.side, [(y, 16-x) for x, y in PHONE.outline]), ('G', 0, 0, [(6, 9.5), (10, 9.5)]))
    PHONE.holds(add, 'smartphone-charging', *lightning(8, 8))

    # What is wider than the white stands over the upper right, as in `smartphone-lock`: the bar stays, and by that it is a phone.
    aside = [(x-1, y) for x, y in PHONE.outline]

    def over(name, mark, pivots, bite, low=0):
        add(name, 'square', *open_frame(aside, PHONE.side, bite), ('G', 0, 0, [(6, 11), (8, 11)]), *mark, pivots=[(8, 8), *pivots],
            solid=(*plates(0, ease(cut(poly(aside, PHONE.side/4), grow(bite), box(5.25, 10.25+low, 8.75, 11.75+low, .75)), .5)), *mark))
    # In the solid its bar is a quarter lower, or the bridge between that and the bite is a hair under a light pen.
    axle = 11, 5
    over('smartphone-settings', small_cog(*axle), [axle], disc(*axle, 4), .25)
    # The two waves of `phone-call`. With the dot of `wifi` under them they had to stand closer, and all three were one grey patch at 12 px. On
    # the phone, and upright, they are `hotspot`. They end well before a quarter of the way round: level with the walls they were its corner.
    source = 8.25, 7.5
    waves = [curve(i, circle_arc(*source, r, -74, -16)) for i, r in ((1, 2.75), (2, 5.75))]
    over('smartphone-wifi', waves, [source]*2, box(8.25, -2, 18, 8, .75))


def computers(add):
    # The strike goes through the middle of the screen, which reaches half a unit further down than that of `monitor-check`, so the wall runs on
    # over the stand. Ended on it the two were one bent pipe, and with the strike through the corner the stand was a peg under a tray. The wall
    # is an open line that begins below its bend, as that of `tv-off`, or it ended in a hook.
    stand, strike = (pen((8, 11.5), (8, 14.25)), MONITOR.rest[1]), ('X', 0, SLASH[2], [(2.75, 1.75), (14.25, 13.25)])
    add('monitor-off', 'tray', ('A', 0, MONITOR.side, [(1, 4.5), (1, 12), (15, 12), (15, 2), (3.75, 2)]), *stand, strike,
        solid=(('B', 0, MONITOR.side, [(1, 2), (15, 2), (15, 12), (1, 12)]), *stand, strike))
    # The person of `calendar-user`.
    MONITOR.holds(add, 'monitor-user', *plates(1, disc(8, 4.75, 1.25), dome(8, 9, 2.25)))
    LAPTOP.holds(add, 'laptop-plus', *plus(*LAPTOP.middle))

    # Before the corner, as the locks are, and what carries the screen is over where its own wall is.
    monitor = lambda x, half: replace(MONITOR, rest=(pen((x, 11), (x, 14.25)), pen((x-half, 14.25), (x+half, 14.25))))
    laptop = lambda end: replace(LAPTOP, rest=(pen((1.75, 13.75), (end, 13.75)),))
    phone, bolt = box(9, 6, 15, 15, 1.5), (12.75, 10.25)
    before(add, 'monitor-phone', monitor(4.75, 2), shell(1, phone), phone, (12, 10.5), plates(1, phone))
    before(add, 'laptop-charging', laptop(8.75), lightning(*bolt), box(10.5, 6, 18, 18, 1), bolt)
    for name, body, axle in (('monitor-settings', monitor(4.5, 1.75), (11, 11)), ('laptop-settings', laptop(6), (11, 10.5))):
        before(add, name, body, small_cog(*axle), disc(*axle, 4), axle)


# `server` half a unit higher, so that a mark over its lower right corner ends level with those of other bodies.
CABINET, SHELF = [(1, 1), (15, 1), (15, 14.5), (1, 14.5)], 7.25


def served(add, name, mark, walls, end, units, turn=CORNER):
    """The cabinet with a mark: its walls and its shelf up to `end`, its two units in the solid, and in each the lamp of `server`, in the middle of
    the white it is seen in and of the plate."""
    add(name, 'square', *walls, pen((2, SHELF), (end, SHELF)), *[('O', 0, 0, [(4.75, y), (1, 0)]*2) for y in (4.5, 10.5)], *mark,
        pivots=[(8, 8), turn], solid=(*plates(0, *[cut(unit, disc(4.5, y, 1)) for unit, y in zip(units, (4, 11))]), *mark))


def servers(add):
    # As `monitors` stands before its second one. The two units of the front one share a wall: with air between them they were too low for a lamp.
    front, back = box(1, 4, 12, 15, 2.25), [(4.5, 1), (15, 1), (15, 11.5), (4.5, 11.5)]
    spots = (4.25, 7.125), (4.25, 11.875)
    parted = apart(ease(cut(front, bar((-1, 9.5), (14, 9.5)), *[disc(4.25, y, .75) for y in (7, 12)]), .25))
    add('servers', 'square', *open_frame(back, 9, front), *shell(0, front), pen((1.75, 9.5), (11.25, 9.5)),
        *[bead(*at, .75, i) for i, at in enumerate(spots, 1)], pivots=[(8, 8), *spots],
        solid=plates(0, *behind(poly(back, [.75, 2.25, .75, 2.25]), front), *parted))
    # The upper unit stays whole: the wall comes down to the shelf and ends there in a plain corner, for with a round one the two were a letter P. The
    # lower one is an open corner, that ends at `end`, and in the solid at `edge`. Off is a cross, as on `keyboard-off`: a strike goes through both
    # lamps and leaves crumbs.
    upper, lower = box(1, 1, 15, 7, [2.75, 2.75, .5, .5]), lambda edge, r: box(1, 8, edge, 14.5, [.5, r, r, 2.75])
    for name, mark, end, edge in (('check', tick(*CORNER), 7.375, 8.125), ('off', cross(*CORNER), 8, 8.75),
                                  ('alert', bang(9.75, 11.25, 14, 1, CORNER[0]), 9.5, 10.25)):
        served(add, 'server-'+name, mark, [('A', 0, 11, [(end, 14.5), (1, 14.5), (1, 1), (15, 1), (15, SHELF)])], 14, (upper, lower(edge, .5)))
    # The cog is higher than the lower unit, so the wall and the shelf end before it.
    axle = 11.25, 11.25
    room = disc(*axle, 4)
    served(add, 'server-settings', small_cog(*axle), open_frame(CABINET, 11, room), 7,
           [ease(cut(unit, grow(room)), .5) for unit in (upper, lower(axle[0], 0))], axle)


def printers(add):
    # `printer`, and the mark takes the place of the sheet that comes out. Over the corner it left a hook of the sheet, that was read as a letter,
    # and no right leg. The feet of the case are half a unit shorter, or they pinch the mark. Off is a cross here too: paper, case, sheet and strike
    # met in knots.
    at, paper = (8, 12.25), ('A', 0, 5, [(4.5, 5), (4.5, 1), (11.5, 1), (11.5, 5)])
    feed, case = ('B', 0, 5, [(4.5, 1), (11.5, 1), (11.5, 4), (4.5, 4)]), ('A', 0, 9, [(2.75, 12), (1, 12), (1, 5), (15, 5), (15, 12), (13.25, 12)])
    lid = poly([(1, 5), (15, 5), (15, 12), (12.5, 12), (12.5, 8), (3.5, 8), (3.5, 12), (1, 12)], [2.5, 2.5, 1, 1, .5, .5, 1, 1])
    for name, mark in (('check', tick(*at)), ('off', cross(*at))):
        add('printer-'+name, 'square', paper, case, *mark, pivots=[(8, 8), at], solid=(feed, *plates(0, lid), *mark),
            body=plates(0, box(4.5, 1, 11.5, 5, 1)))
    # It is known by how it builds: a head that hangs from its beam and runs along it, and under it one layer upon the other. The upper one is as long
    # as the head has come. What it makes was three crumbs as a cube, and as a block under an arch a doorway.
    rows = (1.75, 14.25, 1.75), (4.25, 8, 8.25), (4.25, 11.75, 11.25), (1.75, 14.25, 14.25)
    add('printer-3d', 'square', *[pen((a, y), (b, y)) for a, b, y in rows],
        *steady(1, poly([(5.75, 1.75), (10.25, 1.75), (10.25, 4.25), (9, 6.25), (7, 6.25), (5.75, 4.25)], [.25, .25, .5, .5, .5, .5])),
        pivots=[(8, 8), (8, 1.75)])


def current(add):
    # The case is parted as that of `battery-charging`. In the solid it is whole and the plus is cut out of it: parted for a plus, its halves
    # were two pieces of a puzzle.
    middle = 6.75, 8
    add('battery-plus', 'strip', *[('A', 0, 10, [(x, 3.5), (w, 3.5), (w, 12.5), (x, 12.5)]) for x, w in ((4, 1), (9.5, 12.5))], *POLE,
        *plus(*middle), pivots=[(8, 8), middle],
        solid=(CELL, *POLE, *carved(plus(*middle))))
    # The plug of `plug`, a unit narrower, and beside its foot the bolt of `battery-charging`, as large as it is there: they end level.
    socket = box(1, 5, 10, 11.5, [.75, .75, 3.75, 3.75])
    bolt = poly([(13.25, 5.5), (9.75, 11.25), (12, 11.25), (11.5, 15.5), (15, 9.75), (12.75, 9.75)], .5)
    lines = [pen((3.25, 1.75), (3.25, 5.5)), pen((7.75, 1.75), (7.75, 5.5)), pen((5.5, 11), (5.5, 14.25))]
    add('plug-charging', 'square', *shell(0, socket), *lines, *plates(1, bolt), pivots=[(8, 8), (12.375, 10.5)],
        solid=(*plates(0, socket), *lines, *plates(1, bolt)))


def rune(x, left, right):
    """The sign of `bluetooth` about its stem at x: two runs that never cross themselves. Its arms keep one slope on both sides."""
    up = 3.25
    low = up*left/right
    return [('L', 0, 0, [(x-left, 8-low), (x+right, 8+up), (x, 14.25), (x, 8)]), ('L', 0, 0, [(x, 8), (x, 1.75), (x+right, 8-up), (x-left, 8+low)])]


def radio(add):
    # The dots are as large as the source under the waves of `wifi`.
    add('bluetooth-connected', 'square', *rune(8, 4.25, 4), *[bead(x, 8, 1.25) for x in (2.25, 13.75)], pivots=[(8, 8)])
    # One of its arms runs as a strike does, so the sign stays whole and carries a cross, as `snowflake-off` does. It stands between the two
    # loops, level with the middle, as beside `volume-mute`: under them there is no room for it. The waves of its sister have the same place, and both
    # have a sign that is narrower than `bluetooth`, or their mark is wedged between the points of its loops.
    at, source, sign = (12.75, 8), (5.25, 8), rune(4.75, 3, 3.75)
    add('bluetooth-off', 'square', *sign, *cross(*at), pivots=[(8, 8), at])
    waves = [('U', i, 0, circle_arc(*source, r, -a, a)) for i, r, a in ((1, 6.5, 20), (2, 9.25, 27))]
    add('bluetooth-search', 'square', *sign, *waves, pivots=[(8, 8), source, source])


def pointing(add):
    # The body of `mouse`, its keys the halves about x = 8 over a palm rest. In the outline they part on the edge of the pressed key: with a
    # line there as well the other one was a third narrower. In the solid the slit of `trackpad` parts both from the palm, and the pressed one
    # is a window, as large as the white of its neighbour in the outline. A slit that ran on from the window set the other key apart, and that
    # one was taken for the pressed one.
    body, level = box(3.25, 1, 12.75, 15, 4.5), pen((4.25, 7.25), (11.75, 7.25))
    share = lambda shape, y0, y1, x1=16, r=.5: ease(common(shape, box(0, y0, x1, y1, 0)), r)
    # The plate of the key ends under the wall and the level line, so its edge is not drawn twice. The window is cut from one round and not
    # from the crown of the body: the short flat there left its upper corner half as round as the lower two.
    key = share(grow(body, -.5), 0, 7.25, 8, .25)
    window = share(round_((7.75, 5.5, 3), (7.75, 10.5, 3)), 0, 6.5, 8)
    keys, palm = share(body, 0, 8), share(body, 9, 16)
    for name, side in (('left', lambda shape: shape), ('right', mirror)):
        add('mouse-'+name, 'upright', *shell(0, body), level, *steady(0, side(key)), pivots=[(8, 8)], solid=plates(0, cut(keys, side(window)), palm))
    # It lies along the strike, so it is whole and a tenth smaller, and carries the cross in its notch.
    small = [(1+.9*(x-1), 1+.9*(y-1)) for x, y in ((1.75, 1.75), (15, 6.75), (9, 9), (6.75, 15))]
    add('pointer-off', 'square', ('B', 0, 5, small), *cross(*CORNER), pivots=[(8, 8), CORNER])


def cameras(add):
    # Half a unit higher and narrower than `camera`, and its lens as far to the upper left as the plus asks. The bay in the solid is round: a
    # square one ran into the lens.
    body = solid(fillet_chain([(1, 3), (4.5, 3), (5.5, 1.5), (10, 1.5), (11, 3), (14.5, 3), (14.5, 13.5), (1, 13.5)],
                              [2.5, .5, .75, .75, .5, 2.5, 2.5, 2.5], True))
    lens, mark = (7.5, 7.5), plus(*CORNER)
    add('camera-plus', 'square', *rails(0, yielding(body, seat(mark))), ('C', 0, 0, [lens, (3.25, 0)]), *mark, pivots=[(8, 8), CORNER],
        solid=(*plates(0, ease(cut(body, disc(*CORNER, 3.5), disc(7.25, 7, 2.75)), .5)), *mark))


# The eye, the lens and the arm of `cctv`: what is switched off is the open drawing. The arm ends a quarter inside the plate on the wall, or it
# looks out behind that under the boldest pen.
EYE, LENS = (turn(s, 15, (7, 5.5)) for s in (box(1, 2.25, 12.25, 8.25, 1.25), disc(4, 5.25, .75)))
ARM = bend([(7.75, 7.5), (9, 12), (14, 12)], [0, 1, 0]), pen((14.25, 9.75), (14.25, 14.25))


def off(add):
    # The strike would run along the camera, from corner to corner, and end in the bracket: what it left was crumbs. So the drawing stays
    # whole and carries the cross, in the one corner that it leaves free.
    free = 3.5, 12.25
    add('cctv-off', 'square', *shell(0, EYE), *plates(0, LENS), *ARM, *cross(*free), pivots=[(8, 8), free],
        solid=(*plates(0, cut(EYE, LENS)), *ARM, *cross(*free)))

    # What names a radio, its cone and its bars, lies under the strike, and what was left of it with the aerial was `tv-off`. So it keeps the
    # cone and carries the cross where the bars were. The case is three quarters higher than in `radio`, or no wall stands over the cross.
    case, aerial, room = [(1, 5), (15, 5), (15, 14), (1, 14)], pen((4.5, 5.5), (8.25, 1.75)), seat(cross(*CORNER))
    add('radio-off', 'square', *open_frame(case, 7, room), aerial, *plates(0, disc(5.75, 9.5, 1.75)), *cross(*CORNER), pivots=[(8, 8), CORNER],
        solid=(*plates(0, cut(ease(cut(poly(case, 1.75), grow(room)), .5), disc(5.25, 9.5, 1.75))), aerial, *cross(*CORNER)))

    # A strike runs along the lower edge of the horn and leaves hooks of the grip. The cross takes the place of the sound, as in
    # `volume-mute`, and the horn is shorter by what that needs. Under a horn so short there is no room for the bow of the grip beside its lip: the
    # two were a tap. So the grip is one line, and the horn opens wider.
    horn, mute = poly([(1, 4.5), (4.75, 4.5), (8.75, 1.25), (8.75, 13.25), (4.75, 10), (1, 10)], [2, .5, .75, .75, .5, 2]), (12.5, 7.25)
    grip = pen((3.25, 9.5), (3.25, 13.75))
    add('megaphone-off', 'square', *shell(0, horn), grip, *cross(*mute), pivots=[(8, 8), mute], solid=(*plates(0, horn), grip, *cross(*mute)))


def lamps(add):
    # The shade of `lamp` on the bracket of `cctv`.
    shade = poly([(7.75, 1), (11.75, 1), (14.75, 8), (4.75, 8)], .75)
    bracket = pen((1.75, 8.75), (1.75, 14.25)), bend([(2, 11.5), (9.75, 11.5), (9.75, 7.75)], [0, 1.75, 0])
    add('wall-lamp', 'square', *bracket, *shell(1, shade), pivots=[(1.75, 11.5), (9.75, 8)], solid=(*bracket, *plates(1, shade)))
    # Arm and shade are one line: it runs up into the back of the shade, round it, and ends where it came in. Two parts that lie along each
    # other there make a knot, another one at every pen. In the solid the same line is filled, so there is no step between
    # the two. What fills it reaches a quarter under it, or a light pen parts them.
    foot, elbow, back, stand = (6.25, 14), (2.5, 8.5), (8.75, 3.5), pen((3, 14.25), (9.5, 14.25))
    tilt = degrees(atan2(back[1]-elbow[1], back[0]-elbow[0]))
    near, far, *mouth = [(back[0]+x, back[1]+y) for x, y in spin([(-1.25, 0), (1.25, 0), (3.75, 4.5), (-3.75, 4.5)], tilt, (0, 0))]
    whole = bend([foot, elbow, far, *mouth, near], [0, .5, .5, .5, .5, 0])
    add('desk-lamp', 'square', stand, whole, pivots=[foot], solid=(stand, whole, *plates(0, grow(poly([near, far, *mouth], .5), .25))),
        body=plates(0, poly([near, far, *mouth], .5)))


def carried(add):
    # The cross and the key of `gamepad` under a screen. The screen is a white of its own in the outline: a black one over two black keys
    # is `calculator`.
    way = bar((4.5, 10.75), (8, 10.75), 1.25, False), bar((6.25, 9), (6.25, 12.5), 1.25, False)
    body, keys = box(2, 1, 14, 15, 2.5), (ease(join(*way)), disc(10.5, 10.75, 1))
    add('handheld-console', 'upright', *shell(0, body), pen((2.5, 7.25), (13.5, 7.25)), *plates(1, *keys), pivots=[(8, 8)]*2,
        solid=(*plates(0, cut(body, box(4, 3, 12, 7, .5), *keys)), *plates(1)))
    # `gamepad` without its keys, under the box it belongs to. In the outline the box is a frame too: as a mass it was the darkest thing of its
    # row, over a pad that was a hairline under the light pen. It has no room for the slot of the solid.
    pad = round_((5, 10, 2.5), (11, 10, 2.5), (12.5, 13, 2), (8, 14.75, -2), (3.5, 13, 2))
    add('console', 'square', ('B', 0, 5, [(1, 1), (15, 1), (15, 6), (1, 6)]), *shell(1, pad), pivots=[(8, 8)]*2,
        solid=(*plates(0, cut(box(1, 1, 15, 6, 1.25), box(3.5, 2.875, 8, 4.125, .5))), *plates(1, pad)))
    # Two sheets of unlike shape, so it is not `copy`. Both stand on one ground.
    tablet, phone = [(1, 1), (12, 1), (12, 15), (1, 15)], box(9, 6, 15, 15, 1.5)
    add('tablet-phone', 'square', *open_frame(tablet, 9, phone), *shell(1, phone), pivots=[(8, 8), (12, 10.5)],
        solid=(*plates(0, ease(cut(poly(tablet, 2.25), grow(box(9, 6, 20, 20, 1.5))), .5)), *plates(1, phone)))
    # The buds of the solid `earbuds` on one cord. They are a mass, as the cups of `headphones` are: as rings they made a knot of it. The cord
    # runs once round each bud, so the two have one edge at every pen.
    run = circle_arc(3.75, 3.75, 2, 0, 360), line((5.75, 3.75), (5.75, 12)), circle_arc(8, 12, 2.25, 180, 0), line((10.25, 12), (10.25, 3.75))
    add('earphones', 'square', curve(0, *run, circle_arc(12.25, 3.75, 2, 180, 540)), *[bead(x, 3.75, 2) for x in (3.75, 12.25)], pivots=[(8, 8)])


def stood(add):
    # The camera is a small one, open, and all three legs come out of its floor. Its lens is that of `cctv`: a larger one bridges the white
    # under the bold pen.
    head, legs = box(2.75, 1, 13.25, 8, 1.5), [pen((8, 7.5), (x, 14.25)) for x in (2.75, 8, 13.25)]
    add('tripod', 'square', *shell(1, head), *legs, bead(8, 4.5, .75, 1), pivots=[(8, 7.25)]*2,
        solid=(*plates(1, cut(head, disc(8, 4.5, 1.25))), *legs))
    # The cube of `view-in-ar` over a flat base, from whose ends its light goes up. The base is short and the light low: longer and beside the
    # cube they were two hands that hold a box. In the solid the cube is three sides with air between them.
    x, y, r, spokes = 8, 6.75, 5.75, (-150, -30, 90)
    whole, sides = (poly([polar(x, y, r, 60*i-90) for i in range(6)], c) for c in (.75, 0))
    sides = apart(ease(cut(sides, *[bar((x, y), polar(x, y, 9, a), 1, False) for a in spokes]), .5))
    left, right, foot = (polar(x, y, r-1.25, a) for a in spokes)
    base = pen((5.25, 14.25), (10.75, 14.25))
    light = [pen((8+s*5, 13), (8+s*6.25, 10.75), part=i) for i, s in ((1, -1), (2, 1))]
    add('hologram', 'square', base, *shell(0, whole), pen(left, (x, y), right), pen((x, y), foot), *light,
        pivots=[(8, 8), (3, 13), (13, 13)], solid=(base, *plates(0, *sides), *light))


def power(add):
    # Power that comes out of something is its bolt in the thing itself, as in `home-energy`.
    add('hydro-power', 'upright', *shell(0, drop(8, 9, 6, .75, 1)), *carved(lightning(8, 8.75, .8)), pivots=[(8, 8), (8, 8.75)])
    # `heat` with the bolt for its middle wisp.
    add('geothermal', 'square', pen((1.75, 14.25), (14.25, 14.25)), *lightning(8, 6.07, part=0),
        *[wisp(x, 6.07, i, 3, 46) for i, x in ((1, 2.75), (2, 13.25))], pivots=[(8, 8), (2.75, 14.25), (13.25, 14.25)])
    # The public sign: a leaf is as wide as the gap beside it. Solid in both looks, for it is a sign and not a thing with a wall.
    def leaf(a):
        ends = [polar(8, 8, r, a+s*30) for r, s in ((7, 1), (2.5, 1), (2.5, -1), (7, -1))]
        return ease(solid(chain(circle_arc(8, 8, 7, a-30, a+30), line(*ends[:2]), circle_arc(8, 8, 2.5, a+30, a-30), line(*ends[2:]))), .5)
    add('nuclear-power', 'square', *plates(0, *[leaf(a) for a in (30, 150, 270)], disc(8, 8, 1.5)), pivots=[(8, 8)])


def draw_phones_and_screens(add):
    phones(add)
    computers(add)
    # The case and the aerial of `tv-play`, and the mark of `monitor-alert`: its dot is as wide as its stem. The white is less high here, and so are
    # both: with the dot of `bang` beside so short a stem the mark was a colon.
    case, aerial = box(1, 4.5, 15, 14.75, 2.25), bend([(5, 1.75), (8, 4.75), (11, 1.75)], .25)
    add('tv-alert', 'square', *shell(0, case), aerial, ('I', 1, 1.75, [(8, 7.625), (8, 9.375)]*2+[(8, 8), (8, 9)]),
        ('O', 1, 0, [(8, 11.625), (.75, 0), (8, 11.375), (.875, 0)]), pivots=[(8, 8), (8, 9.625)])


def draw_servers_and_printers(add):
    servers(add)
    printers(add)
    current(add)
    radio(add)
    pointing(add)
    cameras(add)


def draw_lamps_and_power(add):
    off(add)
    lamps(add)
    carried(add)
    stood(add)
    power(add)


def draw(add):
    draw_phones_and_screens(add)
    draw_servers_and_printers(add)
    draw_lamps_and_power(add)
