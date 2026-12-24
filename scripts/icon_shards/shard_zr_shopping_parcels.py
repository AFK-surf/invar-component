"""Bags, carts and shops, and the way of a parcel."""
from functools import partial
from math import dist

from icon_bodies import Body, CORNER, LID, PARCEL, TYRE, arrow, basket, carved, cross, hours, little_heart, loupe, minus, padlock, parcel, plus, tick
from icon_cut import PEN, SLASH, apart, bar, box, cut, disc, ease, grow, join, pen, plates, poly, rail, rails, shell, solid, trim
from icon_geom import arrowhead, belt, circle_arc, line, polar
from icon_parts import bend, curve, moored, ring_, spokes, yielding
from icon_shards.shard_e_world import fringe

# The bag of `shopping-bag`, its rim a quarter higher and its strap a quarter wider on either side, so that a mark has room between the two ends
# that hang down inside. They tell it from a padlock, and are shorter than there.
STRAP = curve(0, line((5.25, 5), (5.25, 4.5)), circle_arc(8, 4.5, 2.75, 180, 360), line((10.75, 4.5), (10.75, 5)))
BAG = Body('square', tuple(rail(poly([(2.25, 4.25), (13.75, 4.25), (14.5, 15), (1.5, 15)], [1, 1, 2, 2])[0], True)), (8, 10),
           rest=(STRAP, pen((5.25, 5), (5.25, 6.25)), pen((10.75, 5), (10.75, 6.25))), pivot=(8, 1.75))


def bag_with(add, name, *mark, turn=BAG.middle):
    """The solid has no holes for the two ends of the strap: over a mark they were eyes."""
    BAG.holds(add, 'shopping-bag-'+name, *mark, turn=turn, solid=(BAG.wall(), STRAP, *carved(mark)))


# The basket of `basket`, its rim as high as that of `shopping-bag`. So a mark of full size has a unit of white over it
# and under it. Half a unit lower, and the bold pen left a third of a unit there.
GRIPS = tuple(pen((8+s*3.75, 5), (8+s*1.75, 1.75)) for s in (-1, 1))
BASKET = Body('tray', tuple(rail(poly([(1, 4.5), (15, 4.5), (13.75, 15), (2.25, 15)], [.75, .75, 1.75, 1.75])[0], True)), (8, 9.75),
              rest=GRIPS, pivot=(8, 1.75))
RUN = [(1.75, 1.75), (3.25, 1.75), (4.75, 11.25), (13.25, 11.25)]
LOAD = poly([(5, 2.75), (14.75, 2.75), (13.75, 9.5), (6.25, 9.5)], [.25, .75, .75, .25])


def cart(add, name, mark):
    """The cart of `shopping-cart`: without a rim, and what is done to it comes in from above. Over the cart a plus takes half of it away. In the
    solid an upright mark is three quarters as long, or its ends would part the load. A tick keeps clear of the front of the cart, and in the
    solid of the back of the load."""
    wheels, (x, y) = plates(0, disc(5.75, 14, 1), disc(12.25, 14, 1)), (9.5, 6.25)
    k, aside = .75 if mark in (plus, minus) else 1, .5 if mark is tick else 0
    low = [(kind, part, side, [(x+aside+k*a, y+k*b) for a, b in run]) for kind, part, side, run in mark(0, 0)]
    add(name, 'square', bend([*RUN, (14.25, 4.5)], [0, .75, .75, .75, 0]), *wheels, *mark(x-aside, y), pivots=[(8, 8), (x, y)],
        solid=(bend(RUN, [0, .75, .75, 0]), *wheels, *plates(0, LOAD), *carved(low, True)), body=basket())


def shop(add, name, mark, edge, turn=CORNER):
    """The shop of `store`. The mark takes the place of its door and of the wall beside it, as it takes the front of the parcel in `package-check`:
    what is left of the front ends at `edge`."""
    awning, front = fringe(1, 15, 1, 5, 3, 1, 1.25, r=2.5), box(2.25, 4, edge, 15, [0, 0, .5, 1.25])
    add(name, 'square', *shell(0, awning), bend([(3, 6.75), (3, 14.25), (edge-.75, 14.25)], [0, .75, 0]), *mark, pivots=[(8, 8), turn],
        solid=(*plates(0, awning, ease(cut(front, grow(awning)), .25)), *mark))


# The cab of a lorry where it has a mark, and where that one stands: floor, rear, front.
CAB, BEND, AXLES = [(13.25, 4.5), (15.5, 7.75), (15.5, 13)], [.75, 1, .75], (12.5, 4.5, 12.5)


def bent(a, b, c):
    """A pen line with one corner, as a shape to cut out of a plate. Left a line, an end that comes near the edge of the plate is drawn on
    through it, as a seam is."""
    w = PEN/2
    (ux, uy), (vx, vy) = [((q[0]-p[0])/dist(p, q)*w, (q[1]-p[1])/dist(p, q)*w) for p, q in ((a, b), (b, c))]
    k = w*w/(w*w+ux*vx+uy*vy)
    mx, my = (-uy-vy)*k, (ux+vx)*k
    side = 1 if ux*vy-uy*vx < 0 else -1   # the outer side of the corner takes the round of the pen
    return poly([(a[0]-ux-uy, a[1]-uy+ux), (b[0]+mx, b[1]+my), (c[0]+vx-vy, c[1]+vy+vx),
                 (c[0]+vx+vy, c[1]+vy-vx), (b[0]-mx, b[1]-my), (a[0]-ux+uy, a[1]-uy-ux)],
                [w, w if side > 0 else 0, w, w, 0 if side > 0 else w, w])


def lorry(body, wall, top, y, rear, front, over=2.25):
    """A lorry on wheels, and the plates of its solid. The floor is one line with the back wall of the cab: it
    turns up under the rim of the front wheel, so the frame is one piece and there is room for a mark. `top` lies inside the wall of the
    load, three quarters over the roof of the cab, or the round end leaves a nick beside it. The plates end `over` the axles, where the cab still
    has a foot in front of its wheel."""
    tyres = [disc(x, y, TYRE) for x in (rear, front)]
    frame = [bend([(rear+TYRE-.75, y), (wall, y), (wall, top)], [0, .25, 0]), *[ring_(x, y, TYRE) for x in (rear, front)]]
    plate = cut(body, box(0, y-over, 16, 16, 0), *[grow(t) for t in tyres], bar((wall+.5, 0), (wall+.5, 16)))
    return max(moored(body, *tyres), key=len), frame, (*apart(ease(plate, .25)), *tyres)


def laden(add, name, mark, hole=(), low=()):
    """`truck` with a longer and higher load, in which a mark has white all round. In the solid the load ends over the wheels, so the mark
    stands higher. The hole is eased by itself: with the plate, the wedges beside the shaft of an arrow are rounded away."""
    body = poly([(.75, 1), (11.5, 1), (11.5, 4.5), *CAB, (.75, 13)], [1.5, .75, .25, *BEND, 1])
    wall, frame, filled = lorry(body, 10.75, 3.75, *AXLES, over=2.5)
    add(name, 'square', *rails(0, [wall]), *frame, *mark, pivots=[(8, 8), (6.125, 6.25)],
        solid=(*plates(0, *[cut(plate, ease(hole, .25)) if hole else plate for plate in filled]), *low))


def parcels(add):
    # On the ground of `package`, `package-check` and `package-return`, for one takes the place of the other as the parcel goes its way.
    # On a seat of its own every second one stood half a unit higher.
    level = lambda *parts, **more: add(*parts, **{'seated': False, **more})
    parcel(level, 'package-plus', plus(*CORNER), box(8, 8, 18, 18, 1.75), box(8.5, 9.375, 17, 17, .75))
    # Half way up the open front. At the height of its sisters' it was the foot of the box, broken off.
    parcel(level, 'package-minus', minus(12.25, 11.25), box(8, 8, 18, 18, 1.75), box(8.5, 9.375, 17, 17, .75))
    parcel(level, 'package-x', cross(*CORNER), box(8.25, 8.25, 18, 18, 1.75), box(8.75, 9.375, 17, 17, .75))
    for name, way in (('package-up', -90), ('package-down', 90)):
        parcel(level, name, arrow(12.25, 12, way), box(8, 7.75, 18, 18, 1.75), box(8.5, 9.375, 17, 17, .75))
    # The glass turns about the end of its handle, as everywhere.
    glass = 11.25, 11.5
    hold = polar(*glass, 4.25, 45)
    turned = lambda *parts, **more: level(*parts, **{**more, 'pivots': [(8, 8), hold]})
    parcel(turned, 'package-search', loupe(*glass, 2.25, hold), box(7, 7.25, 18, 18, 3.5), box(7.25, 9.375, 17, 17, .75), disc(*glass, 3))
    # The lock is higher than the front, so the seam turns up into the tape before it, and the lid is open over its bow.
    lock, room = padlock(12, 11.25), (disc(12, 9.75, 2.5), box(9, 11, 20, 20, 1.25))
    seam = bend([(1.75, 6.25), (8, 6.25), (8, 1.75)], [0, .5, 0])
    level('package-lock', 'square', *rails(0, yielding(PARCEL, *room)), seam, *lock, pivots=[(8, 8), (12, 11.25)],
        solid=(*plates(0, *LID, ease(cut(box(1, 6, 15, 14.5, [.5, .5, 2, 2]), box(8.25, 0, 18, 18, 1.75)), .5)), *lock))
    # The sides of the upper box run on as the tapes of the lower two, so three parcels are a few lines and no more.
    base, top = box(1, 7.25, 15, 15, 1.5), box(4.125, 1, 11.875, 8.75, 1.5)
    tapes = [pen((x, y), (x, y+1.75)) for x, y in ((4.875, 8.25), (11.125, 8.25), (8, 2.25))]
    trio = ((4.25, 8, box(1, 8, 7.5, 15, [.75, .75, .75, 1.75])), (11.75, 8, box(8.5, 8, 15, 15, [.75, .75, 1.75, .75])),
            (8, 1, box(4.125, 1, 11.875, 7, [1.5, 1.5, .75, .75])))
    add('packages', 'square', *shell(0, base), *rails(0, moored(top, base)), pen((8, 8), (8, 14.25)), *tapes,
        solid=plates(0, *[ease(cut(b, bar((x, y-3), (x, y+2.75))), .25) for x, y, b in trio]))


def rides(add):
    cabin, stand = [(10.25, 2.5), (10.25, 5.5), (12.5, 5.5), (15, 8.75), (15, 12.5)], lambda rear: (9.5, 4.75, 11.75, rear, 11.25)
    axles = lambda rear: [(x, 11.75, TYRE) for x in (rear, 11.25)]
    load, frame, filled = lorry(poly([(1, 2.5), *cabin, (1, 12.5)], [1.5, .75, .25, .75, 1, 1, 1]), *stand(4.75))
    add('truck', 'square', *rails(0, [load]), *frame, *spokes(*axles(4.75)), hidden=(1, 2), pivots=[(8, 8), *[a[:2] for a in axles(4.75)]],
        solid=(*plates(0, *filled), *spokes(*axles(4.75), full=True)))
    # An eighth smaller than elsewhere, or it has half a unit to the walls under a bold pen.
    laden(add, 'truck-check', tick(6.125, 6.25, .875), low=carved(tick(5.75, 5.25)))
    x, y = 3.5, 5.25
    laden(add, 'truck-return', arrow(6.125, 6.25, 180, 2.25, 2.25),
          join(bent(*arrowhead((x, y), 180, 2.25)), bar((x+.25, y), (x+5.25, y), PEN)))
    # The clock is the load. Over the lower corner, where a clock stands elsewhere, it took the cab and a wheel, and a box was left.
    clock, (y, rear, front) = (5, 5), AXLES
    frame = bend([(rear+TYRE-.75, y), (10.75, y), (10.75, 5.25), (12.875, 5.25), (14.75, 8), (14.75, y), (front+TYRE-.5, y)],
                 [0, .25, .25, .25, .5, .25, 0])
    cab = cut(poly([(10.25, 4.5), *CAB, (10.25, 13)], [.75, *BEND, .25]), box(0, y-2.5, 16, 16, 0), grow(disc(front, y, TYRE)))
    add('truck-clock', 'square', frame, *[ring_(x, y, TYRE) for x in (rear, front)], *hours(*clock), pivots=[(8, 8), clock],
        solid=(*plates(0, ease(cab, .25), disc(rear, y, TYRE), disc(front, y, TYRE)), *hours(*clock)))
    # `truck` itself with its back open: it needs no room for a mark. The load begins later the lower down, and the air streams out behind.
    body = poly([(1.5, 2.5), *cabin, (1.5, 12.5)], [0, .75, .25, .75, 1, 1, 1])
    wall, frame, _ = lorry(body, *stand(5.25))
    air = lambda *lines: [pen((a, y), (b, y), part=i) for i, (a, b, y) in enumerate(lines, 1)]
    add('truck-fast', 'square', *rails(0, trim(wall, box(0, 0, 3.75, 16, 0))), *frame, *air((5.25, 2.5, 5.5), (3.5, 1, 8)),
        *spokes(*axles(5.25), part=3), hidden=(3, 4), pivots=[(8, 8), (5.25, 5.5), (5.25, 8), *[a[:2] for a in axles(5.25)]],
        solid=(*plates(0, *lorry(cut(body, box(0, 0, 4.75, 16, 0)), *stand(5.25))[2]), *air((3, 1.75, 5.5), (3, 1, 8)),
               *spokes(*axles(5.25), part=3, full=True)))


def yard(add):
    # Lower and wider than `garage`, and what lies under the door is what it is for.
    hall = poly([(.75, 5.75), (8, 2.75), (15.25, 5.75), (15.25, 14.25), (.75, 14.25)], [1, .75, 1, .75, .75])
    goods = lambda y, w: [box(x, y, x+w, 14.25, .75) for x in (7.5-w, 8.5)]
    add('warehouse', 'square', ('A', 0, 4, [(.75, 13.5), (.75, 5.75), (8, 2.75), (15.25, 5.75), (15.25, 13.5)]), pen((4.25, 8), (11.75, 8)),
        *plates(0, *goods(10.25, 3.75)),
        solid=(*plates(0, ease(cut(hall, box(3, 7, 13, 17, [.5, .5, 0, 0]))), *goods(10.5, 3.5)), pen((4.75, 8.75), (11.25, 8.75))),
        body=plates(0, poly([(.75, 13.75), (.75, 5.75), (8, 2.75), (15.25, 5.75), (15.25, 13.75)])))
    # On the ropes of a crane. On the ground it was a grille. The ropes come down at 45 degrees; in the solid they end deeper, for a thin
    # pen takes the edge of the plate in, and their round ends were shoulders on it.
    case, ribs = box(1, 7, 15, 14.75, 1), (4.875, 8, 11.125)
    ropes = lambda foot: (pen((8, 1), (8, 3.5)), bend([(11.5-foot, foot), (8, 3.5), (foot+4.5, foot)], [0, .5, 0]))
    add('shipping-container', 'square', *shell(0, case), *ropes(7.5), *[pen((x, 7.75), (x, 14)) for x in ribs], pivots=[(8, 1)],
        solid=(*plates(0, cut(case, *[bar((x, 8.5), (x, 13.25)) for x in ribs])), *ropes(7.75)))


def draw_shopping(add):
    # Each stands in the middle of the white it is seen in. The upright of a plus goes up between the two ends of the strap, a cross stays under them.
    # The long arm of the tick would run into the right one, so it lies a quarter to the left and is an eighth smaller than elsewhere.
    for name, mark, at in (('plus', plus, (8, 9.75)), ('minus', minus, (8, 9.75)), ('check', partial(tick, k=.875), (7.75, 10)), ('x', cross, (8, 10.125))):
        bag_with(add, name, *mark(*at), turn=at)
    for name, mark in (('plus', plus), ('minus', minus), ('check', tick), ('x', cross)):
        cart(add, 'shopping-cart-'+name, mark)
    bag_with(add, 'heart', *plates(1, little_heart(8, 9, 1.5, 6.75)))

    # The strike takes the place of the handle: both begin in the same corner. It would go through the front wheel, and with one wheel this is
    # a box. So the wheels stand nearer to each other, both on the clear side. The front of the cart ends a unit over the strike: with its corner
    # and a bit of its floor the three were a lump. The load of the solid ends where the air of the strike does.
    low, wheels = bend([(4, 6.5), (4.75, 11.25), (9, 11.25)], [0, .75, 0]), plates(0, disc(5.5, 14, 1), disc(9.5, 14, 1))
    rim = bend([(5, 4.5), (14.25, 4.5), (13.5, 9.5)], [0, .75, 0])
    load = poly([(6.5, 4), (15, 4), (14, 9.5), (12, 9.5)], [.5, .75, .75, .5])
    add('shopping-cart-off', 'square', low, rim, *wheels, SLASH, solid=(low, *plates(0, load), *wheels, SLASH), body=basket())

    for name, mark in (('plus', plus), ('minus', minus), ('check', tick)):
        BASKET.holds(add, 'basket-'+name, *mark(*BASKET.middle))

    # The long arm of the tick ends where the awning does.
    shop(add, 'store-plus', plus(*CORNER), 8.5)
    shop(add, 'store-check', tick(11.75, CORNER[1]), 7.5, (11.75, CORNER[1]))
    # The small pin of `map-pins`. Its wall is a pen wide, or its eye is a grey spot at 12 px.
    pin, eye = solid(belt((12.25, 11.25, 2.75), (12.25, 14.25, .75))), disc(12.25, 11.25, 1.25)
    shop(add, 'store-pin', plates(1, cut(pin, eye)), 8.5, (12.25, 15))


def draw_parcels_and_lorries(add):
    parcels(add)
    rides(add)
    yard(add)


def draw(add):
    draw_shopping(add)
    draw_parcels_and_lorries(add)
