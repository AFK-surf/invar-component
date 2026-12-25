"""Additional concepts: vertical AC, flight, arcade, car ADAS, energy, pages."""
from icon_bodies import RING, arrow, carved, heart_line, lightning
from icon_cut import (
    bar, box, cut, disc, ease, join, mirror, pen, plates, poly, round_, shell, shift, turn)
from icon_geom import circle_arc, round_arrow, spin
from icon_parts import bead, behind, bend, ring_
from icon_shards.shard_z_traffic import car_with


def general(add):
    # Standing vertical AC unit with louvers and cold airflow streams blowing right.
    unit = box(1.5, 1.25, 8.5, 14.75, [1.75, 1.75, 1.75, 1.75])
    vents = [pen((3.5, y), (6.5, y)) for y in (5.0, 9.0)]
    waves = [bend([(10.75, y), (12.25, y - .75), (13.75, y + .75), (14.75, y)], [0, .5, .5, 0], i)
             for i, y in ((1, 5.0), (2, 8.5), (3, 12.0))]
    add('air-conditioner-vertical', 'square', *shell(0, unit), *vents, *waves,
        pivots=[(5, 8), (10.75, 5.0), (10.75, 8.5), (10.75, 12.0)],
        solid=(*plates(0, cut(unit, bar((3.25, 5.0), (6.75, 5.0)), bar((3.25, 9.0), (6.75, 9.0)))), *waves))

    # Plane flying over a cloud (mini side-profile jet echoes `plane-takeoff`).
    cld = ease(join(disc(4.5, 12.75, 2.0), disc(8.25, 11.75, 2.5), disc(11.5, 12.75, 2.0), box(4.5, 12.0, 11.5, 14.75, 0)), .5)
    mini_jet = ease(join(
        poly([(1.75, 2.25), (3.5, 2.25), (5.0, 4.25), (12.25, 4.25), (12.25, 6.0), (3.0, 6.0)], [.5, .5, 1, 1, .75, 1]),
        round_((8.0, 5.25, .75), (5.75, 8.0, .75), (7, 5.5, .5)),
    ), .5)
    pl = shift(turn(mini_jet, -14, (7.0, 5.0)), 0.75, -1.25)
    add('plane-cloud', 'square', *shell(0, cld), *plates(1, pl), pivots=[(8, 12.5), (7.75, 3.75)],
        solid=(*plates(0, cld), *plates(1, pl)))

    # Flight path: echoes `plane` silhouette built directly on the 0.25 ladder + dotted trailing arc.
    dots = [bead(x, y, 1.0, 0) for x, y in ((2.0, 13.0), (5.0, 10.5))]
    w_r = round_((11.25, 3.25, .5), (14.75, 5.75, .5), (11.25, 5.0, .5))
    mini_p = turn(ease(join(
        round_((11.0, .5, .75), (11.0, 8.25, .5)),
        w_r, mirror(w_r, 11.0),
        round_((9.25, 8.75, .5), (11.0, 7.75, .5), (12.75, 8.75, .5)),
    ), .25), 45, (11.0, 4.75))
    add('flight-path', 'square', *dots, *plates(1, mini_p), pivots=[(3.5, 11.75), (11.0, 4.75)],
        solid=(*dots, *plates(1, mini_p)))

    # Fight stick / arcade console: buttons pulled safely inside slanted wall & floor.
    base = poly([(1.0, 8.75), (2.75, 6.25), (13.25, 6.25), (15.0, 8.75), (15.0, 14.0), (1.0, 14.0)],
                [1, 1.25, 1.25, 1, 1.5, 1.5])
    shaft = pen((5.0, 6.5), (5.0, 3.5), part=1)
    knob = bead(5.0, 2.75, 1.5, 1)
    btns = [bead(x, y, .75, 0) for x, y in ((8.75, 10.75), (11.25, 9.5))]
    add('arcade-stick', 'square', *shell(0, base), shaft, knob, *btns, pivots=[(8, 10), (5.0, 6.5)],
        solid=(*plates(0, cut(base, disc(8.75, 10.75, 1.0), disc(11.25, 9.5, 1.0))), shaft, knob))

    # Auto start/stop: circular clockwise arrow + wider `A` so its counter clears 1.2 wide.
    run, hd = round_arrow(r=6.0, start=25, tip=14.0, arm=3.25)
    a_legs = ('S', 1, 0, [(5.25, 11.5), (8.0, 4.75), (10.75, 11.5)])
    a_bar = pen((6.0, 10.25), (10.0, 10.25), part=1)
    add('auto-start-stop', 'disc', ('U', 0, 0, run), ('S', 0, 0, hd), a_legs, a_bar, pivots=[(8, 8)]*2)

    # Axle / 4WD drivetrain: 4 wheels joined with front/rear axles and driveshaft.
    w_joined = ease(join(box(1.5, 1.5, 4.0, 5.5, .75), box(3.0, 2.75, 13.0, 4.25, 0), box(12.0, 1.5, 14.5, 5.5, .75),
                         box(7.25, 3.5, 8.75, 12.5, 0),
                         box(1.5, 10.5, 4.0, 14.5, .75), box(3.0, 11.75, 13.0, 13.25, 0), box(12.0, 10.5, 14.5, 14.5, .75)), .25)
    add('axle', 'square', *plates(0, w_joined), pivots=[(8, 8)])

    # Bell with waveform bars on right.
    bars = [pen((12.0, 6.25), (12.0, 9.75), part=2), pen((14.5, 4.25), (14.5, 11.75), part=2)]
    bl = poly([(6.0, 2.0), (2.5, 5.5), (2.5, 9.5), (1.0, 11.5), (11.0, 11.5), (9.5, 9.5), (9.5, 5.5)],
              [3.25, .5, .5, .75, .75, .5, .5])
    clap = ('U', 1, 0, circle_arc(6.0, 11.75, 2.0, 10, 170))
    add('bell-waveform', 'square', *shell(0, bl), clap, *bars, pivots=[(6.0, 2.0)]*3,
        solid=(*plates(0, bl), clap, *bars))

    # Horizontal lightning bolt.
    hbolt = poly([(1.0, 10.5), (7.5, 2.0), (8.25, 6.5), (15.0, 5.5), (8.5, 14.0), (7.75, 9.5)], .5)
    add('bolt-horizontal', 'square', *shell(0, hbolt), solid=plates(0, hbolt))

    # Heart with lightning bolt (defibrillator / AED).
    hb = ('V', 0, 0, heart_line())
    ltn = lightning(8, 8.0, .75, part=1)
    add('heart-zap', 'square', hb, *carved(ltn, True), pivots=[(8, 8)]*2)


def cars_adas(add):
    # Car centered between converging lane lines (lane keeping).
    ll = pen((1.5, 13.75), (3.75, 2.25), part=0)
    lr = pen((14.5, 13.75), (12.25, 2.25), part=0)
    cb = poly([(4.75, 12.0), (4.75, 8.25), (5.75, 4.75), (10.25, 4.75), (11.25, 8.25), (11.25, 12.0)],
              [.75, 1, 1, 1, 1, .75])
    win = poly([(6.0, 7.75), (6.5, 5.75), (9.5, 5.75), (10.0, 7.75)], .25)
    add('car-lane', 'square', ll, lr, *shell(1, cb), pen((5.5, 8.5), (10.5, 8.5), part=1), pivots=[(8, 8), (8, 8.5)],
        solid=(ll, lr, *plates(1, cut(cb, win))))

    # The front of `car` and an arrow at its corner, as `car-lock` has its lock. The car is the part that moves: it goes up and down on its
    # springs, and the arrow says which way.
    beside = join(box(8, 7.25, 16, 20, [3.75, 3.75, 0, 0]), box(13, 7.75, 21, 21, 0))
    swap = lambda rows: [(kind, 1-part, *rest) for kind, part, *rest in rows]
    for name, way in (('car-raise', -90), ('car-lower', 90)):
        car_with(lambda name, family, *rows, pivots, solid: add(name, family, *swap(rows), pivots=pivots[::-1], solid=swap(solid)),
                 name, arrow(12, 11.25, way), 7, beside)

    # Top-down car with front-left door swung open.
    car_t = box(5.5, 1.75, 12.5, 14.25, [3.0, 3.0, 2.25, 2.25])
    win_f = box(6.75, 4.75, 11.25, 7.25, .5)
    door_l = pen((5.5, 6.75), (2.25, 4.5), part=1)
    add('car-top-door', 'square', *shell(0, car_t), pen((6.75, 6.0), (11.25, 6.0)), door_l, pivots=[(9, 8), (5.5, 6.75)],
        solid=(*plates(0, cut(car_t, win_f)), door_l))

    # Top-down car drifting across a dashed lane line (lane departure).
    car_d = turn(box(4.0, 2.25, 9.5, 13.75, [2.25, 2.25, 1.75, 1.75]), -20, (6.75, 8.0))
    win_d = turn(box(5.0, 5.25, 8.5, 7.25, .5), -20, (6.75, 8.0))
    win_line = ('L', 1, 0, spin([(4.75, 6.25), (8.75, 6.25)], -20, (6.75, 8.0)))
    dash1 = pen((13.0, 1.5), (13.0, 5.0), part=0)
    dash2 = pen((13.0, 11.0), (13.0, 14.5), part=0)
    add('lane-departure', 'square', *shell(1, car_d), win_line, dash1, dash2, pivots=[(13, 8), (6.75, 8)],
        solid=(*plates(1, cut(car_d, win_d)), dash1, dash2))

    # Top-down car with blind-spot radar waves off rear right.
    car_b = box(2.0, 1.75, 9.0, 14.25, [2.75, 2.75, 2.25, 2.25])
    win_b = box(3.25, 4.75, 7.75, 7.25, .5)
    rw1 = ('U', 1, 0, circle_arc(9.25, 10.75, 2.75, -55, 35))
    rw2 = ('U', 1, 0, circle_arc(9.25, 10.75, 5.25, -55, 35))
    add('blind-spot', 'square', *shell(0, car_b), pen((3.25, 6.0), (7.75, 6.0)), rw1, rw2, pivots=[(5.5, 8), (9.25, 10.75)],
        solid=(*plates(0, cut(car_b, win_b)), rw1, rw2))

    # Rear & front parking sensor waves above car outline.
    c_body = poly([(3.0, 14.25), (3.0, 9.75), (4.5, 6.25), (11.5, 6.25), (13.0, 9.75), (13.0, 14.25)],
                  [1, 1.25, 1.25, 1.25, 1.25, 1])
    c_win = poly([(4.75, 9.25), (5.5, 7.25), (10.5, 7.25), (11.25, 9.25)], .25)
    w_arc1 = ('U', 1, 0, circle_arc(8, 6.5, 3.0, 215, 325))
    w_arc2 = ('U', 1, 0, circle_arc(8, 6.5, 5.25, 220, 320))
    add('car-rear-waves', 'square', *shell(0, c_body), w_arc1, w_arc2, pivots=[(8, 10), (8, 6.5)],
        solid=(*plates(0, cut(c_body, c_win)), w_arc1, w_arc2))
    l1 = bead(6.25, 11.25, .75, 0)
    l2 = bead(9.75, 11.25, .75, 0)
    add('car-front-waves', 'square', *shell(0, c_body), l1, l2, w_arc1, w_arc2, pivots=[(8, 10), (8, 6.5)],
        solid=(*plates(0, cut(c_body, disc(6.25, 11.25, 1.0), disc(9.75, 11.25, 1.0))), w_arc1, w_arc2))

    # Car power window switch: window pane with up/down triangles beside it.
    pane = poly([(6.5, 13.5), (6.5, 8.25), (10.0, 2.5), (14.5, 2.5), (14.5, 13.5)], [1, 1.25, 1.5, 1.5, 1.5])
    up_t = poly([(3.25, 2.5), (5.25, 6.25), (1.25, 6.25)], .5)
    dn_t = poly([(3.25, 13.5), (5.25, 9.75), (1.25, 9.75)], .5)
    add('car-power-window', 'square', *shell(0, pane), *plates(1, up_t, dn_t), pivots=[(10.5, 8), (3.25, 8)],
        solid=(*plates(0, pane), *plates(1, up_t, dn_t)))


def draw(add):
    general(add)
    cars_adas(add)
