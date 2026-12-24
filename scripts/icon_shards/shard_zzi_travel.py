"""What carries people, and what stands beside the way."""
from icon_cut import box, cut, disc, ease, join, mirror, oval, pen, plates, poly, round_, shell, turn
from icon_geom import fillet_chain, spin
from icon_parts import bead, bend, drop, parted, steady, wall, wave
from icon_shards.shard_f_things import feet
from icon_shards.shard_z_traffic import car_seat


def afloat(add):
    # The screen leans back from the way the boat goes. With a free end it was a hook, and over a deck that rose to the bow a duck. The sea lies still
    # and the boat lifts off it.
    hull, sea = poly([(1, 6), (15, 6), (10.5, 11), (2.25, 11)], [1, .75, 5, 1.75]), ('U', 0, 0, wave(12.5))
    screen = bend([(3.75, 6.5), (4.5, 3), (7.25, 3), (10.75, 6.5)], [0, .75, 1, 0], 1)
    add('speedboat', 'square', sea, *shell(1, hull), screen, pivots=[(8, 11)]*2)
    # The bridge stands at the stern and higher than the load, whose boxes are solid: as frames they had no white. It stays open in the solid,
    # where a third block was one more box.
    keel, bridge = ('B', 0, 6, [(1, 9), (15, 9), (12.75, 15), (3.25, 15)]), ('A', 0, 5, [(2.5, 9.5), (2.5, 1), (8, 1), (8, 9.5)])
    add('cargo-ship', 'square', keel, bridge, *plates(0, box(9, 5.5, 14.25, 8, .5), box(9, 2, 12.5, 4.5, .5)), pivots=[(8, 11.5)],
        turned=[(5.25, 5)])


def aloft(add):
    # The fins stand upright, in line with the end of the hull. Leaning back past it they were the ears of a pig, and the cabin as a frame its legs.
    gas, fin = oval(8.5, 6.25, 6.5, 9.5, 2.5), poly([(0, -1), (5.75, 3.75), (2.75, 5.5)], [1, .25, .25])
    fins, cabin = (fin, turn(mirror(fin), 180, (8, 6.25))), pen((7, 12.25), (10.25, 12.25))
    add('airship', 'square', *shell(0, gas), *steady(0, *fins), cabin, pivots=[(8, 7)], solid=(*plates(0, ease(join(gas, *fins), .25)), cabin))
    # White hull and black wings, as those of `rocket`. They reach under its wall, so neither a shoulder nor a nick shows where the two corners
    # meet. The solid keeps the white as a slot: with the wings cut free they were two boosters, and with cuts beside the hull the arms of a man.
    hull = poly([(5, 1), (11, 1), (11, 12.5), (5, 12.5)], [3, 3, .25, .25])
    wing = poly([(5.9, 4.5), (5.9, 12.5), (1, 12.5), (1, 10)], [.25, .25, .75, 1])
    both = poly([(5, 1), (11, 1), (11, 5.5), (15, 10), (15, 12.5), (1, 12.5), (1, 10), (5, 5.5)], [3, 3, .75, 1, .75, .75, 1, .75])
    # Its wings are parts of their own, that go round the hull as it rolls. In the solid they have the corner that leads over to it.
    wings = lambda left, right: (*steady(1, right), *steady(2, left))
    core, *sides = parted(both, hull)
    jets = [pen((x, 11.75), (x, 14.25), part=3) for x in (6.5, 9.5)]
    add('space-shuttle', 'square', *shell(0, hull), *wings(wing, mirror(wing)), *jets, pivots=[(8, 8), (8, 8), (8, 8), (8, 12.5), (8, 7.25)],
        solid=(*steady(0, core), *wings(*sides), ('G', 4, 0, [(8, 4.5), (8, 10)]), *jets))
    # It stands beside its terminal. Alone, a wide cab on a shaft is a basin, and the mast its tap.
    cab, pane = [(1, 3), (11, 3), (9.25, 8.5), (2.75, 8.5)], poly([(3.75, 4.75), (8.25, 4.75), (7.75, 6.75), (4.25, 6.75)], .5)
    rest = pen((6, 1.75), (6, 3.5)), *[pen((x, 8), (x, 13.75)) for x in (4.25, 7.75)], bend([(1.75, 14.25), (14.25, 14.25), (14.25, 10.75), (7.75, 10.75)], [0, .5, 1, 0])
    add('control-tower', 'square', ('B', 0, 3, cab), *rest, pivots=[(8, 8)], solid=(*plates(0, cut(poly(cab, .75), pane)), *rest),
        turned=[(6, 5.75), (6, 11), (11, 12.5)])
    # The seat of the car, and the one window that only a plane has. Its ring stays open in the solid.
    body, head, _ = car_seat()
    add('plane-seat', 'square', *shell(0, body), *plates(0, head), wall(0, box(9.5, 1, 15, 8.5, 2.75)), pivots=[(8, 8)])


def on_rails(add):
    # Its roof runs down into the nose in one bend, and there is more of it than one sees: closed at the back it was an iron.
    nose, ground = fillet_chain([(1.75, 2.75), (6.5, 2.75), (15, 9.25), (13.25, 11.25), (1.75, 11.25)], [0, 7, 1.75, 1.25, 0]), pen((1.75, 14.25), (14.25, 14.25))
    add('high-speed-train', 'square', ground, ('F', 1, 0, nose), *steady(1, box(2.5, 5.75, 4.75, 8, .5), box(6, 5.75, 8.25, 8, .5)), pivots=[(8, 14.25), (8, 8)])
    # The sleepers stand out over the rails, which a ladder's rungs do not, and get wider as they come nearer.
    add('train-track', 'square', pen((6.25, 1.75), (3.5, 14.25)), pen((9.75, 1.75), (12.5, 14.25)),
        *[pen((8-w, y), (8+w, y)) for y, w in ((4.25, 3.75), (7.75, 5), (11.25, 6.25))], pivots=[(8, 8)])
    # Two riders in a car on its way down, for a loop is a ribbon at every size, and hills on posts are letters. An open car under two heads smiled.
    slope = 20
    car = [turn(s, slope) for s in (poly([(2.5, 5.5), (13.25, 5.5), (12.25, 10.5), (3.5, 10.5)], [1, 1, 2, 2]), disc(5.5, 3, 1.5), disc(10, 2.875, 1.5))]
    add('roller-coaster', 'square', pen(*spin([(1.5, 12.5), (14.5, 12.5)], slope)), *shell(1, car[0]), *steady(1, *car[1:]), pivots=[(8, 8)]*2)
    # One horse on its pole. Poles with balls for riders were a temple, seats at a post a pair of scales.
    horse = ease(join(round_((4.5, 10, 1.75), (9.75, 10, 1.75)), round_((9.5, 9.25, 1.75), (11.25, 6.25, 1)), round_((11.5, 6.5, 1), (13.25, 8, .75))), .5)
    legs = [pen((x, 10.75), (foot, 14.25), part=1) for x, foot in ((4, 2.5), (9.75, 11.5))]
    roof = fillet_chain([(1.75, 3.25), (8, 1.75), (14.25, 3.25)], [0, 1, 0])
    add('merry-go-round', 'square', ('F', 0, 0, roof), pen((8, 2), (8, 14.25)), *steady(1, horse), *legs, pivots=[(8, 8)]*2, body=())


def kerbside(add):
    # The hand in its window says that it counts: with a slot for the coin alone it was a letter box on a post. It stands in the pavement: on a foot it
    # was a `fan`. The case under the window is one mass, for a second white there was a bulb's.
    dial, post = (*shell(0, box(3, 1, 13, 10.25, [5, 5, 2, 2])), ('G', 0, 0, [(8, 6.5), (9.25, 4.25)])), pen((8, 9.75), (8, 14.25))
    add('parking-meter', 'upright', *dial, *steady(0, box(3.5, 6.25, 12.5, 9.75, [.25, .25, 1.5, 1.5])), post, pivots=[(8, 8)],
        solid=(*dial, ('G', 0, 0, [(3.75, 6.75), (12.25, 6.75)]), post))
    # The front of `bus`, a fifth smaller, beside the sign it stops at. The bus on the sign itself was gone at 16 px.
    bus, lamps = ('B', 1, 8, [(5.5, 2.5), (15, 2.5), (15, 13), (5.5, 13)]), [bead(x, 9.75, part=1) for x in (8.75, 11.75)]
    still = *feet(8.25, 12.25, y0=12.9), pen((2.75, 3), (2.75, 14.25)), bead(2.75, 2.75, 1.75)
    add('bus-stop', 'square', *still, bus, ('G', 1, 0, [(6.25, 7.25), (14.25, 7.25)]), *lamps, pivots=[(8, 8)]*2,
        solid=(*still, bus, *plates(1, box(7, 4, 13.5, 7, [1, 1, .5, .5])), *lamps))
    # Two stripes: a third leaves no white between them. The feet stand far enough out that none looks into a stripe of the solid.
    add('barricade', 'square', ('B', 0, 7, [(1, 3), (15, 3), (15, 9.5), (1, 9.5)]), *[('G', 0, 0, [(x+1.25, 3.5), (x-1.25, 9)]) for x in (5.75, 10.25)],
        *[pen((x, 9.25), (x, 14.25)) for x in (2.75, 13.25)], pivots=[(8, 8)])
    # It is carried by its handle and swings there. That is wide and the spout has a cap, or the two were a padlock and its key. The drop is that of
    # what is in it: a cross pressed into its side says no.
    can, fuel = poly([(2, 5), (10, 5), (14, 9), (14, 15), (2, 15)], [1.5, 1, 1, 2, 2]), drop(8, 11, 1.75, 7.25)
    fittings = bend([(3.75, 5.75), (3.75, 1.75), (9.25, 1.75), (9.25, 5.75)], [0, 1.25, 1.25, 0]), pen((11.75, 7.25), (13.75, 5.25)), pen((12.75, 4.25), (14.75, 6.25))
    add('jerrycan', 'upright', *shell(0, can), *fittings, *steady(0, fuel), pivots=[(6.5, 1.75)])


def draw(add):
    for part in (afloat, aloft, on_rails, kerbside):
        part(add)
