"""Traffic: what is done with a car, what is seen in it and on it, and how one travels without one."""

from icon_bodies import bang
from icon_cut import apart, bar, box, common, cut, disc, ease, grow, join, pen, plates, poly, rails, shell, shift, trim, turn
from icon_geom import circle_arc, fillet_chain, line, polar, spin
from icon_parts import bead, bend, curve, lean, leaned, moored, ring_, wisp


# The front of `car` in two lines: the body, that runs on as the lower edge of the window, and the window. Whole up here, it is known
# for a car whatever stands before its lower corner. Cut through roof and body, it was a heap of open ends.
WINDOW, WHEEL, LAMP = [(3.5, 6.25), (5, 1.75), (11, 1.75), (12.5, 6.25)], [(3.25, 11.75), (3.25, 13.25)], bar((3.75, 8.875), (5.5, 8.875))


def car_with(add, name, mark, end, reach=14.25, wheel=True, tilt=0, pivots=((8, 8), (12, 11.5))):
    """The car with a mark over its lower right corner. Its floor ends at `end`, a unit before the mark, and the line under the window
    reaches to `reach`."""
    edge = end-.75
    floor, rest = [(edge, 11.5), (1.75, 11.5), (1.75, 6.25), (reach, 6.25)], [WINDOW, *([WHEEL] if wheel else [])]
    line_ = lambda points: bend(spin(points, tilt), [0, *[1]*(len(points)-2), 0])
    # The solid is the same line, closed by a wall at the mark, and a plate that ends well under it. A plate to its outer edge showed
    # the round ends at the corners.
    lamp, front = turn(LAMP, tilt), turn(box(1.5, 6, edge+.25, 11.75, [1, .5, .5, 1]), tilt)
    wall = bend(spin([(edge, 6.5), *floor], tilt), [0, .25, 1, 1, 0])
    add(name, 'square', *map(line_, (floor, *rest)), *plates(0, lamp), *mark, pivots=pivots,
        solid=(*plates(0, cut(front, lamp)), wall, *map(line_, rest), *mark))


# A car from the side stands on the tyres of `truck`, further out. They run into its end walls: a hair clear of them, they left two
# needles of white.
SPOTS = (4.25, 11.75), (11.75, 11.75)
TYRES = [disc(*p, 2.25) for p in SPOTS]


def side_view(add, name, body, *lid, plate=None, mouth=(), pivots=((8, 8),)):
    """`mouth` is where the wall stands open, and `plate` the body of the solid where that is another one."""
    walls = [run for wall in moored(body, *TYRES) for run in (trim(wall, mouth) if mouth else [wall])]
    plate = apart(ease(cut(plate or body, box(0, 9.5, 16, 16, 0), *[grow(t) for t in TYRES]), .25))
    add(name, 'square', *rails(0, walls), *[ring_(*p, 2.25) for p in SPOTS], *lid, pivots=pivots, solid=(*plates(0, *plate, *TYRES), *lid))


def cars(add):
    # The lock of `padlock` with its bow a unit further in, so that the window stays whole above it.
    x, y = 12, 11.25
    bow = curve(1, line((x-1.75, y+.5), (x-1.75, y-.75)), circle_arc(x, y-.75, 1.75, 180, 360), line((x+1.75, y-.75), (x+1.75, y+.5)))
    car_with(add, 'car-lock', [*plates(1, box(x-3, y-.25, x+3, y+3.75, 1.25)), bow], 8)
    bolt = poly([(13.25, 7.5), (8.75, 12.25), (11.25, 12.25), (10.5, 15.5), (15.25, 10.5), (12.75, 10.5)], .5)
    car_with(add, 'car-electric', plates(1, bolt), 8.25)
    # The blow has lifted the corner it met, and what flies off it stands clear of floor and window. Three pieces need the room of the wheel.
    hit = 9.25, 8.25
    bits = [pen(polar(*hit, 3.5, a), polar(*hit, 5.25, a), part=i) for i, a in enumerate((2, 43, 84), 1)]
    car_with(add, 'car-crash', bits, 7.5, 12.5, wheel=False, tilt=-8, pivots=[(8, 8), *[hit]*3])
    # The lid was the wall of the tail and is as long as the hole it leaves. On a tail that is shut it is an aerial.
    hinge = 4.75, 5
    front = [(9.25, 4.25), (11.5, 7), (15, 7.75), (15, 12.5)], [1.25, .75, 1.5, 1]
    side_view(add, 'car-trunk', poly([(1, 12.5), (1, 7), (4.25, 4.25), *front[0]], [1, .75, 1, *front[1]]),
              pen(hinge, polar(*hinge, 4.25, 225), part=1),
              plate=poly([(1, 12.5), (1, 7), (4.25, 7), (4.25, 4.25), *front[0]], [1, .75, .5, 1, *front[1]]),
              mouth=poly([(0, 8), (3, 8), (4.75, 6.5), (4.75, 3), (0, 3)], 0), pivots=[(8, 8), hinge])
    side_view(add, 'pickup-truck',
              poly([(1, 12.5), (1, 6.75), (6.25, 6.75), (6.25, 2.75), (11, 2.75), (12.75, 6.75), (15, 7.25), (15, 12.5)],
                   [1, .75, .25, 1, 1.25, .5, 1.25, 1]))
    # The key of the house with a box for its head. One button and the wave it sends: two buttons in a head are a face.
    fob, button = box(4.5, 2.5, 11.5, 11, 2.5), disc(8, 6.5, 1)
    blade = leaned(0, (8, 10), (8, 16.5)), leaned(0, (8, 14), (10.75, 14))
    wave = 'U', 2, 0, spin(circle_arc(8, 5.5, 5.25, -125, -55), 45)
    add('car-key', 'square', *shell(0, lean(fob)), *blade, *plates(1, lean(button)), wave,
        pivots=[(8, 8), spin([(8, 6.5)], 45)[0], spin([(8, 5.5)], 45)[0]], solid=(*plates(0, cut(lean(fob), lean(button))), *plates(1), *blade, wave))


def inside(add):
    # The waves stand in the glass. Coming through its lower edge, as on a switch, they left crumbs of it. The glass is a third
    # wider than it is high: nearly square, it was a slice of toast.
    glass = ease(common(cut(disc(8, 16.25, 14), disc(8, 28, 16)), poly([(3.75, -1), (12.25, -1), (15.95, 16), (.05, 16)], 0)), 1.25)
    warm = [wisp(x, 7.5, i, 1.25, 46) for i, x in ((1, 6), (2, 10))]
    add('defrost', 'square', *shell(0, glass), *[('Q', *w[1:]) for w in warm], pivots=[(8, 8), (6, 10.25), (10, 10.25)])
    block = poly([(4, 4.5), (10.5, 4.5), (10.5, 7.5), (15, 7.5), (15, 14), (7, 14), (4, 11.5)], [1, 1, .25, 1, 1.25, .75, .75])
    cap, fan = [pen((7.25, 1.75), (7.25, 5)), pen((4.75, 1.75), (9.75, 1.75))], [pen((1.75, 9), (4.5, 9)), pen((1.75, 6.5), (1.75, 11.5))]
    add('engine', 'square', *shell(0, block), *cap, *fan, pivots=[(8, 14)])
    # The lane under the knob begins deeper in it, or with the light pen its end looks out on top.
    lanes = [pen((x, y), (x, 14.25)) for x, y in ((3, 2.25), (8, 1.75), (13, 1.75))]
    add('gearbox', 'square', *lanes, pen((3, 8), (13, 8)), bead(3, 3, 2, 1), pivots=[(8, 8), (3, 8)])
    add('headlight', 'tray', *shell(0, poly([(8, 2.5), (15, 2.5), (15, 13.5), (8, 13.5)], [1, 5.5, 5.5, 1])),
        *[pen((5.25, y), (1.75, y), part=i) for i, y in ((1, 8), (2, 4), (2, 12))], pivots=[(8, 8)]*3)
    # A tyre cut through: the rim is open above, and the tread is three short feet.
    wall = bend([(4.75, 1.75), (5.25, 4), (1.25, 7.5), (3, 12.25), (13, 12.25), (14.75, 7.5), (10.75, 4), (11.25, 1.75)],
                [0, 1.25, 3, 1.5, 1.5, 3, 1.25, 0])
    add('tire-pressure', 'square', wall, *[pen((x, 12.5), (x, 14.25)) for x in (4.5, 8, 11.5)], *bang(4, 6.75, 9.5, 1), pivots=[(8, 8)])

    # The back leans by 11.5 degrees about its foot, and the head rest with it. That is as wide as the back: smaller, it was a crumb.
    tilt = lambda points: spin(points, -11.5, (3.25, 15))
    a, b, c = tilt([(3.25, 4.5), (7.75, 4.5), (7.75, 14)])
    lap = b[0]+(10.5-b[1])/(c[1]-b[1])*(c[0]-b[0]), 10.5
    body = poly([a, b, lap, (15, 10.5), (15, 14.75), (3.25, 14.75)], [1.5, 1.5, .5, 1.75, 1.75, 1.75])
    head = poly(tilt([(3.25, .5), (7.75, .5), (7.75, 3.5), (3.25, 3.5)]), 1.25)
    add('seat', 'square', *shell(0, body), *plates(1, head), pivots=[(8, 8), a])
    add('seat-heated', 'square', *shell(0, body), *plates(0, head), wisp(9.25, 5), wisp(13, 5, 2), pivots=[(8, 8), (9.25, 11), (13, 11)])


def ways(add):
    # Mudguard, seat and floor are one line, a unit clear of the rear wheel. The step in it is what a scooter to stand on has not.
    spots = (3.5, 12.25), (12.5, 12.25)
    tyres = [disc(*p, 2.5) for p in spots]
    frame = bend([(1.75, 8.5), (2.25, 6.75), (6.75, 6.75), (7.75, 12.25), (10.5, 12.25)], [0, 1, 1, 1, 0])
    column = bend([(9, 1.75), (10.6, 1.75), polar(*spots[1], 1.75, -100)], [0, .75, 0])
    add('moped', 'square', frame, column, *[ring_(*p, 2.5, 1) for p in spots], pivots=[(8, 8), spots[0]], solid=(frame, column, *plates(1, *tyres)))
    arch = curve(0, line((1.75, 14.25), (1.75, 8)), circle_arc(8, 8, 6.25, 180, 360), line((14.25, 8), (14.25, 14.25)))
    # The train stands on the ground the arch stands on. On a rail of its own it was smaller, and its lamps were gone at 12 px.
    # Its window leaves no more than the pen on three sides, or the train is a block.
    lamps = [disc(x, 12.75, 1) for x in (6.25, 9.75)]
    face = cut(box(4, 4.75, 12, 15, [2.75, 2.75, 1.5, 1.5]), box(5.5, 6.25, 10.5, 10.5, [1.25, 1.25, .5, .5]), *lamps)
    add('subway', 'square', arch, *plates(1, face), pivots=[(8, 8), (8, 12)])
    # From the side one wing is seen, swept back to a round end, and the fin.
    jet = ease(join(poly([(1.25, 4.5), (3, 4.5), (4.75, 6.75), (14.75, 6.75), (14.75, 9.25), (2.5, 9.25)], [.5, .5, .75, 1.25, 1.25, 1]),
                    poly([(6.5, 8), (10.5, 8), (5, 13), (2.75, 13)], [0, 0, 1, .75])), .5)
    for name, a, dx, up in (('plane-takeoff', -20, .5, 2.5), ('plane-landing', 20, -.5, .5)):
        add(name, 'square', pen((1.75, 14.25), (14.25, 14.25)), *plates(1, shift(turn(jet, a), dx, -up)), pivots=[(8, 8), (8, 8)])
    # The arm turns about the middle of the round head and stands open: level, it was a hammer on its handle. Its stripes are dashes of
    # the pen, and the first comes out of the post. As three blocks beside the post it had come off.
    pin = 3.5, 9.5
    arm = [pen(polar(*pin, a, -32), polar(*pin, b, -32), part=1) for a, b in ((0, 4.5), (7.25, 8.75), (11.5, 12.75))]
    add('toll-gate', 'square', *plates(0, box(1.5, 7.5, 5.5, 14.5, [2, 2, .25, .25])), pen((1.75, 14.25), (14.25, 14.25)), *arm, pivots=[(8, 8), pin])
    # A letter and a number on a plate, which is high enough to keep off them with the heavy pen. Bars in their place were a battery, and
    # dots a face. Beside a 7 an L is its own mirror, and the two are the corners of a viewfinder.
    letter = [('Q', 1, 0, line(*ends)) for ends in (((4.25, 6.5), (6.75, 6.5)), ((5.5, 6.5), (5.5, 9.5)))]
    number = 'Q', 1, 0, fillet_chain([(9.25, 6.5), (11.75, 6.5), (10.25, 9.5)], [.5])
    add('license-plate', 'tray', *shell(0, box(1, 3, 15, 13, 2)), *letter, number, pivots=[(8, 8), (8, 8)])


def draw(add):
    cars(add)
    inside(add)
    ways(add)
