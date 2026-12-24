"""Vehicles that work, on one lorry and one car: the wheels and the cab of `truck`, the body of `car-side`, and one track for what crawls. All look
the way those do, and each is known by the one thing that it carries or works with."""
from math import asin, atan2, degrees, dist

from icon_bodies import TYRE
from icon_cut import box, cut, disc, ease, grow, join, pen, plates, poly, rails, round_, shift, turn
from icon_geom import circle_arc, fillet_chain, line, polar
from icon_parts import bead, behind, bend, bowl, curve, moored, ring_, spokes, wall
from icon_shards.shard_z_traffic import SPOTS, TYRES, WHEELS, on_tyres
from icon_shards.shard_zg_road_sport import CAR, GLASS, SILL

# Where `truck` has its wheels, and the middle of the back wall of its cab, a quarter further back than there: it leaves the ring on its tangent,
# and a light pen does not look into the wheel.
FLOOR, REAR, FRONT, BACK = 11.75, 4.75, 11.25, 9.25


def front(*start, high=False):
    """The cab of `truck` as one line: roof, windscreen and bonnet, down into the front wheel. It comes from where `start` says, and a `high` one
    leans its windscreen as far."""
    roof, brow = ((12, 2.75), 8.4) if high else ((12.13, 6.25), 9)
    return bend([*start, roof, (14.25, brow), (14.25, FLOOR), (FRONT+TYRE-.5, FLOOR)], [0, *[.25]*(len(start)-1), .5, .25, .25, 0])


def cab(back, *before, high=False):
    """The same cab as a plate, a unit over its wheel and from what stands `before` it. `truck` has its own from 10.5 on."""
    roof, brow = (2, 8.25) if high else (5.5, 8.75)
    body = poly([(back, roof), (12.5, roof), (15, brow), (15, FLOOR-2.25), (back, FLOOR-2.25)], [.75, .75, 1, 0, 0])
    return ease(cut(body, *[grow(t) for t in (disc(FRONT, FLOOR, TYRE), *before)]), .25)


def hauler(add, name, lines, full, *plate, rear=REAR, pivots=()):
    """A lorry with a bare frame. In the solid its wheels run free under what they carry, as those of `truck` do. One that has `pivots` works
    where it stands, and any other drives."""
    axles = [(x, FLOOR, TYRE) for x in (rear, FRONT)]
    turns = lambda **how: () if pivots else spokes(*axles, **how)
    add(name, 'square', *lines, *[ring_(*a) for a in axles], *turns(), hidden=() if pivots else (1, 2), pivots=list(pivots) or [(8, 8), *[a[:2] for a in axles]],
        solid=(*full, *plates(0, *plate), *[bead(*a) for a in axles], *turns(full=True)))


def lorries(add):
    # The frame turns up into the back wall of the cab, one line with it, or it ends beside the tyre with a nick. `whole` is all of a lorry whose load
    # leaves the cab alone.
    whole = lambda high=False: front((REAR+1.75, FLOOR), (BACK, FLOOR), (BACK, 2.75 if high else 6.25), high=high)
    frame = lambda up, rear=REAR: pen((rear+1.75, FLOOR), (BACK, FLOOR), (BACK, up))
    # Fixed to the cab: a tank that ends round before it hung in the air. Without its hatch the solid was `truck`. The hatch stands on a neck, or a thin
    # pen parts it from the tank.
    tank, short = [box(1, 2.5, x, 8, [2.75, 1, 1, 2.75]) for x in (10, 9.5)]
    hatch = pen((4.5, 1.75), (5.5, 1.75), (5.5, 3.25), (5.5, 1.75), (6.5, 1.75))
    hauler(add, 'tanker-truck', [wall(0, tank), hatch, frame(6), front((BACK, 6.25))], [hatch], short, cab(10.5))
    # The drum stands before the cab, its mouth up behind. A band round it left three small whites. The one of the solid is a little smaller, or
    # the cab is what is left of one.
    drum, small = round_((6.75, 4.75, 3.75), (2.75, 2.5, 1.75)), round_((6, 4.75, 3.5), (2.5, 2.5, 1.5))
    hauler(add, 'cement-mixer', [wall(0, drum), frame(6.5, 4.25), front((9.5, 6.25))], [], small, cab(10.5, small), rear=4.25)
    # On the roof of a van a ladder was a luggage rack. Its two rails run into the cab, under the roof: level with that, a thin pen had a step there.
    # The upper one goes down and up again for each rung.
    rungs = [p for x in (3.25, 6.25) for p in ((x, 3.75), (x, 7.25), (x, 3.75))]
    ladder = lambda far: (pen((1.75, 3.75), *rungs, (far, 3.75)), pen((1.75, 7.25), (far, 7.25)))
    hauler(add, 'fire-truck', [*ladder(BACK), whole(high=True)], ladder(10.5), cab(8.75, high=True))
    # The hook of `crane`, on an arm that is one line with the roof of the cab. Nothing lies over the rear wheel, so here the solid has the frame too:
    # without it that wheel rolls away.
    tip = 4.75, 1.75
    hook = curve(1, line(tip, (4.75, 5.25)), circle_arc(3.25, 5.25, 1.5, 0, 180))
    hauler(add, 'tow-truck', [front(tip, (BACK, 6.25)), hook, frame(6.5)], [pen(tip, (10, 7)), hook, pen((REAR, FLOOR), (FRONT, FLOOR))],
        cab(8.75), pivots=[(8, 8), tip])
    # A tray that is wider at its brim: with even walls it was a box that falls off. It ends in the rear wheel, so it is tipped about the axle and its
    # walls stay in the ring as it goes.
    tyre, foot = disc(REAR, FLOOR, TYRE), (2.75, 10.75)
    tray = turn(shift(poly([(0, -5), (8, -5), (6.75, 0), (1.25, 0)], [1, 1, 1, .5]), *foot), -30, foot)
    hauler(add, 'dump-truck', [*rails(1, moored(tray, tyre)), front((10.5, 10), (10.5, 6.25)), pen((REAR+1.75, FLOOR), (9.5, FLOOR))],
        plates(1, *behind(tray, tyre)), cab(9.75), pivots=[(8, 8), (REAR, FLOOR)])
    # What it fetches is its load, as the clock is that of `truck-clock`: a small `trash`. A bin drawn on the wall of a van was a face.
    pail = bend([(2.55, 2.75), (3, 7.5), (6.5, 7.5), (6.95, 2.75)], [0, 1.25, 1.25, 0])
    lid = pen((1.5, 2.25), (8, 2.25)), pen((4.25, 1.5), (5.25, 1.5))
    hauler(add, 'garbage-truck', [pail, *lid, whole()], lid, poly([(2, 4), (7.5, 4), (7.125, 8.25), (2.375, 8.25)], [.25, .25, 1, 1]), cab(8.75))


def cars(add):
    rolling = [bead(*p, TYRE) for p in SPOTS]
    # The lamp is a disc half sunk in the roof, so it is a dome at every pen, and its light goes out level to both sides: slanted, the two dashes were
    # feelers. In the solid it is one plate with the roof, or the two cut each other out.
    lamp, light = (6.25, 2.25), [pen((x, 1), (x+1, 1), part=i) for i, x in ((1, 1.75), (2, 9.75))]
    add('police-car', 'square', *rails(0, moored(CAR, *TYRES)), *[ring_(*p, TYRE) for p in SPOTS], SILL, bead(*lamp, 1.5), *light, pivots=[(8, 8), lamp, lamp],
        solid=(*plates(0, *on_tyres(cut(join(CAR, disc(*lamp, 1.5)), GLASS))[:-2]), *rolling, *light))
    # The bench is a box over the rear wheel and stands on it as the cab of `truck` does on the front one. The solid is one body that dips between
    # bench and bonnet: with a line for its floor it was a table on wheels.
    screen, roof = [(11, 1.75), (12.125, 6.5)], pen((1.75, 1.75), (2.75, 1.75), (2.75, 6.5), (2.75, 1.75), (12.5, 1.75))
    body = poly([(1, 5.75), (6.5, 5.75), (6.5, 8), (10.5, 8), (11.25, 5.75), (15, 5.75), (15, 9.5), (1, 9.5)], [1, .75, .5, .5, .25, 2, 0, 0])
    add('golf-cart', 'square', bend([(2.25, FLOOR), (1.75, FLOOR), (1.75, 6.5), (6.25, 6.5), (6.25, FLOOR), (9.75, FLOOR)], [0, .25, .5, .5, .25, 0]),
        bend([*screen, (14.25, 6.5), (14.25, FLOOR), (13.75, FLOOR)], [0, .75, 1, .25, 0]), roof, *[ring_(*p, TYRE) for p in SPOTS],
        *spokes(*WHEELS), hidden=(1, 2), pivots=[(8, 8), *SPOTS],
        solid=(*plates(0, ease(cut(body, *[grow(t) for t in TYRES]), .25)), roof, pen(*screen), *rolling, *spokes(*WHEELS, full=True)))


def crawler(add, name, body, end, work, plate, full, pivots=((8, 8),)):
    """What goes on tracks: one track, as far as `end`, the body on it and what it works with. In the solid the body is a `plate` that ends a unit
    over the track."""
    track = box(1, 10.5, end, 15, 2.25)
    add(name, 'square', wall(0, track), *rails(0, moored(body, track)), *work, pivots=list(pivots), solid=(*plates(0, track, plate), *full))


def crawlers(add):
    # The arm turns about the front wall of the cab. In the solid its line goes on inside, or its round end looks out of the plate. It runs into the
    # scoop on a tangent and then bends in from the back of it: where it only ended there, a heavy pen stood out beside it.
    foot, elbow, hub, back = (6.75, 8.75), (10.5, 1.75), (12.25, 7.75), 1.75
    way = degrees(atan2(hub[1]-elbow[1], hub[0]-elbow[0])-asin(back/dist(elbow, hub)))-90
    scoop = plates(1, shift(turn(bowl(0, 0, 2.5), -47, (0, 0)), *hub))
    arm = lambda *start: curve(1, fillet_chain([start, elbow, polar(*hub, back, way)], [0, 1, 0]), circle_arc(*polar(*hub, .5, way), back-.5, way, way+85))
    booth = lambda low, *feet: box(2.25, 4, 7.5, low, [1.25, 1.25, *feet])
    crawler(add, 'excavator', booth(15, 0, 0), 10.75, [arm(*foot), *scoop], booth(9.5, .5, .5), [arm(6.25, 8.25), *scoop], pivots=[(8, 8), foot])
    # The blade is hollow to the front, a part of a large circle.
    hull = lambda foot, *bends: poly([(2.25, 2.5), (6, 2.5), (7.25, 6), (9.25, 6), (9.25, foot), (2.25, foot)], [1.25, 1.25, .5, 1.25, *bends])
    blade = curve(1, circle_arc(20, 10, 6.75, 141, 219)), pen((10.5, 12.75), (13.25, 12.75), part=1)
    crawler(add, 'bulldozer', hull(15, 0, 0), 11.25, blade, hull(9.5, .5, .5), blade, pivots=[(8, 8), (10.5, 12.75)])


def draw(add):
    lorries(add)
    cars(add)
    crawlers(add)
