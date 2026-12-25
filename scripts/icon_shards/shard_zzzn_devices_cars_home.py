"""Audio and camera controls, blinds, manual, and vehicle dashboard signs."""
from math import pi

from icon_bodies import TYRE, bang, bow, low_bang, padlock
from icon_cut import (
    PEN, apart, bar, box, cut, disc, ease, grow, join, pen, plates, poly, rail, rails, round_, shell, shift, turn)
from icon_geom import arrowhead, chain, circle_arc, fillet_chain, line, polar, spin
from icon_parts import bead, bend, behind, curve, moored, ring_, spokes, steady, wisp
from icon_shards.shard_e_world import swell
from icon_shards.shard_z_traffic import SPOTS, TYRES, WHEELS, car_with, on_tyres, side_view
from icon_shards.shard_zg_road_sport import CAR, GLASS, SILL


def hardware(add):
    pass


def camera_modes(add):
    # Camera viewfinder side brackets `[ ]` distinguish metering modes from dice and `focus`.
    brackets = [
        bend([(4.5, 2.25), (1.75, 2.25), (1.75, 13.75), (4.5, 13.75)], [0, 1.5, 1.5, 0]),
        bend([(11.5, 2.25), (14.25, 2.25), (14.25, 13.75), (11.5, 13.75)], [0, 1.5, 1.5, 0]),
    ]
    add('camera-metering-spot', 'tray', *brackets, *plates(1, disc(8, 8, 2.0)), pivots=[(8, 8)]*2)
    add('camera-metering-center', 'tray', *brackets, ring_(8, 8, 3.0, 1), pivots=[(8, 8)]*2)
    dots = [(x, y) for x in (5.75, 10.25) for y in (5.75, 10.25)]
    add('camera-metering-matrix', 'tray', *brackets, *[bead(x, y, 1.0, 1) for x, y in dots], pivots=[(8, 8)]*2)


def home_and_books(add):
    # Vertical louver blinds hanging from a top track (companion to horizontal `blinds`).
    track = box(1, 1, 15, 3.5, .75)
    slats = [pen((x, 3.25), (x, 14.25), part=1) for x in (3.25, 6.4, 9.6, 12.75)]
    add('blinds-vertical', 'square', *plates(0, track), *slats, pivots=[(8, 2), (8, 3.25)])


def cars_ext(add):
    # Car unlocked: exact sibling of `car-lock` with open shackle.
    x, y = 12, 11.25
    beside = box(13, 7.75, 21, 21, 0)
    car_with(add, 'car-unlock', [*steady(1, box(x-3, y, x+3, y+3.75, 1)), bow(x, y+1, 1.75, 1.5, opened=True)], 7.25,
             join(box(8, 7.25, 16, 20, [3.75, 3.75, 0, 0]), beside))
    # Car alert: front car with exclamation mark in corner.
    car_with(add, 'car-alert', low_bang(12, 11.25, 3.25, .75), 7.5, join(box(8.5, 7.25, 16, 20, [3.5, 3.5, 0, 0]), beside))
    # Two identical front-facing cars offset (traffic / fleet, 6 marks total).
    front_b = box(1.0, 8.25, 9.5, 14.5, [1.75, 1.75, 1, 1])
    front_r = bend([(2.25, 8.25), (3.5, 5.0), (7.0, 5.0), (8.25, 8.25)], [0, 1, 1, 0])
    lamps = [bead(x, 11.375, .75, 0) for x in (4.0, 6.5)]
    back_b = box(6.5, 4.25, 15.0, 10.5, [1.75, 1.75, 1, 1])
    back_r = bend([(7.75, 4.25), (9.0, 1.0), (12.5, 1.0), (13.75, 4.25)], [0, 1, 1, 0])
    front_full = ease(join(front_b, poly([(2.25, 8.5), (3.5, 5.0), (7.0, 5.0), (8.25, 8.5)], [.25, 1, 1, .25])), .25)
    back_full = ease(join(back_b, poly([(7.75, 4.5), (9.0, 1.0), (12.5, 1.0), (13.75, 4.5)], [.25, 1, 1, .25])), .25)
    front_mask = grow(front_full, .75)
    back_cut = ease(cut(back_full, front_mask), .25)
    front_win = poly([(2.75, 8.25), (3.75, 5.75), (6.75, 5.75), (7.75, 8.25)], .25)
    back_win = poly([(8.25, 4.25), (9.25, 1.75), (12.25, 1.75), (13.25, 4.25)], .25)
    back_r_runs = line_trim(back_r[3], grow(front_full, .5))
    add('cars', 'square', *shell(0, front_b), front_r, *lamps,
        *rails(1, moored(back_b, grow(front_b, .5))), *[('U', 1, 0, r) for r in back_r_runs],
        pivots=[(8, 8)]*2,
        solid=(*plates(0, cut(front_full, front_win, disc(4.0, 11.375, .75), disc(6.5, 11.375, .75))),
               *plates(1, *apart(cut(back_cut, back_win)))))


def brake_and_lights(add):
    # Classic ISO brake warning: circle flanked by two shoe arcs with exclamation mark.
    left_arc = curve(0, circle_arc(8, 8, 6.5, 135, 225))
    right_arc = curve(0, circle_arc(8, 8, 6.5, -45, 45))
    ring = ('C', 0, 0, [(8, 8), (4.75, 0)])
    add('brake-warning', 'disc', ring, left_arc, right_arc, *low_bang(8, 8, 2.25, .75, 1), pivots=[(8, 8)]*2,
        solid=(ring, left_arc, right_arc, *low_bang(8, 8, 2.25, .75, 1)))


def car_profiles(add):
    # Car hood open: car facing right with front hood propped open (matches `car-trunk`).
    hinge = (10.25, 7.25)
    hood = curve(1, line(hinge, polar(*hinge, 4.75, -38)))
    body = bend([(14.25, 8.25), (14.25, 11.75), (1.75, 11.75), (1.75, 8), (3.75, 7), (5.75, 3.5), (9.5, 3.5), hinge], [0, 1, 1, 1.25, 1, 1.25, 1, 0])
    runs = [body[3]]
    for tyre in TYRES:
        runs = [r for whole in runs for r in line_trim(whole, grow(tyre, -.5))]
    plate = poly([(15, 12.5), (15, 7.5), (11, 7.5), (10.25, 3.25), (5.25, 3.25), (3.25, 6.75), (1, 7.5), (1, 12.5)], [.25, .75, .5, 1.5, 1.5, 1, 1.75, .25])
    add('car-hood', 'square', *[('U', 0, 0, r) for r in runs], *[ring_(*p, TYRE) for p in SPOTS], hood, pivots=[(8, 8), hinge],
        solid=(*plates(0, *on_tyres(plate)), hood))
    # Car roof box: cargo box seated directly flush on the car roof (zero floating gap, 5 marks).
    car_low = poly([(1, 13.75), (1, 9.5), (3, 6.25), (9.75, 6.25), (12.25, 9.5), (15, 9.5), (15, 13.75)],
                   [1, 1.25, 1.25, 1.25, .5, 2, 1])
    box_top = box(2.5, 2.25, 10.75, 6.5, [2, 2, .25, .25])
    wheels_l = [(4.25, 13.25), (11.75, 13.25)]
    tyres_l = [disc(*p, 2.0) for p in wheels_l]
    add('car-roof-box', 'square', *rails(0, moored(car_low, *tyres_l)), *rails(1, moored(box_top, car_low)), *plates(0, *tyres_l),
        pivots=[(8, 8), (6.625, 4.25)],
        solid=(*plates(0, *apart(ease(cut(car_low, box(0, 11.25, 16, 16, 0), *[grow(t) for t in tyres_l]), .25)), *tyres_l),
               *plates(1, *behind(box_top, car_low))))
    # Hill descent & ascent: car silhouette tilted along a diagonal road line.
    for name, ang in (('hill-descent', 22), ('hill-ascent', -22)):
        road = spin([(1.75, 12.75), (14.25, 12.75)], ang, (8, 10))
        raw_h = poly([(2, 10.5), (2, 7.25), (3.75, 4.5), (9.5, 4.5), (11.25, 7.25), (14, 7.25), (14, 10.5)], [.5, 1, 1.25, 1.25, .5, 1.25, .5])
        raw_w = [disc(5, 10.75, 1.5), disc(11, 10.75, 1.5)]
        cut_body = ease(cut(raw_h, box(0, 9.5, 16, 16, 0), *[grow(d) for d in raw_w]), .25)
        body_h = turn(raw_h, ang, (8, 9))
        w_pts = spin([(5, 10.75), (11, 10.75)], ang, (8, 9))
        w_discs = [disc(*p, 1.5) for p in w_pts]
        add(name, 'square', pen(*road), *rails(1, moored(body_h, *w_discs)), *plates(1, *w_discs),
            pivots=[(8, 10), (8, 9)], solid=(pen(*road), *plates(1, *[turn(p, ang, (8, 9)) for p in apart(cut_body)], *w_discs)))
    # Car fresh air: intact `car-side` profile with crisp arrow strictly OUTSIDE above the hood (zero crossing).
    side = shift(CAR, 0, .5)
    cabin = shift(GLASS, 0, .5)
    f_air = pen((13.5, 1.5), (12.3, 2.7), part=1)
    f_head = ('S', 1, 0, arrowhead((11.65, 3.35), 135, 2.25))
    add('air-fresh', 'square', *shell(0, side), f_air, f_head, pivots=[(8, 9), (12.575, 2.425)],
        solid=(*plates(0, ease(cut(side, cabin), .25)), f_air, f_head))
    # Traction control / skidding car: clear rear windshield (>1.2 tall) + skid marks.
    body_r = poly([(1.75, 9.5), (1.75, 5.75), (3.5, 1.5), (12.5, 1.5), (14.25, 5.75), (14.25, 9.5)],
                  [1, 1.5, 1.5, 1.5, 1.5, 1])
    belt_r = pen((2.5, 5.75), (13.5, 5.75), part=1)
    t1 = wisp(4.75, 12.75, 0, 1.0, 28)
    t2 = wisp(11.25, 12.75, 0, 1.0, 28)
    win_r = poly([(3.75, 5.25), (4.75, 2.75), (11.25, 2.75), (12.25, 5.25)], .5)
    add('traction-control', 'square', *shell(1, body_r), belt_r, t1, t2, pivots=[(8, 12.75), (8, 9.5)],
        solid=(*plates(1, cut(body_r, win_r)), t1, t2))


def line_trim(whole, tool):
    from icon_cut import trim
    return trim(whole, tool)


def draw(add):
    hardware(add)
    camera_modes(add)
    home_and_books(add)
    cars_ext(add)
    brake_and_lights(add)
    car_profiles(add)
