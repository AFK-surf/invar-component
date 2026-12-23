"""The home and what stands in it: machines, light, water and fire, a table, the ways in and out; then the fittings on its walls
and ceilings, and the hat of those who build it."""
from math import sqrt

from icon_bodies import HOUSE
from icon_cut import (PEN, apart, bar, box, cut, disc, ease, grow, join, mirror, pen, plates, poly, rail, rails, round_, shell, shift,
                      solid, trim)
from icon_geom import belt, chain, circle_arc, line, polar
from icon_parts import bead, bend, curve, drop, half_down, mercury, steam, tube, wisp


def bolt(x, y):
    """A bolt that stands inside a body, about its middle. The one under `cloud-lightning` is a cross in there at 12 px."""
    return poly([(x+1.25, y-5.125), (x-3.5, y+.375), (x-.25, y+.375), (x-1.25, y+5.125), (x+3.5, y-.875), (x+.25, y-.875)], .5)


def small_bell(x, top):
    """The bell beside a thing that rings, 6 wide: a mass, as the lock beside a page is. Its clapper hangs on the lip, for a gap would be a hair."""
    side = [(x+3.5, top+3.25, -1.25), (x+2.25, top+5, .75)]
    return ease(join(solid(belt((x, top+2.25, 2.25), *side, *[(2*x-a, y, r) for a, y, r in reversed(side)])), disc(x, top+6, 1)))


def home(add):
    unit, slot = box(1, 1, 15, 8.5, 2.25), bar((4.25, 4.75), (11.75, 4.75))
    cool = [curve(i, circle_arc(x+3, 12.25, 3.5, 218, 142)) for i, x in ((1, 4.25), (2, 8.25), (3, 12.25))]
    add('air-conditioner', 'square', *shell(0, unit), *plates(0, slot), *cool, pivots=[(8, 5), (4.5, 8.25), (8.5, 8.25), (12.5, 8.25)],
        solid=(*plates(0, cut(unit, shift(slot, 0, .5))), *cool))
    # The air goes through it, so it is seen inside: over a body it is the steam of a pot, beside it a heater. The feet are those of `fridge`,
    # for a frame that stands on none is a sheet. One gust alone is an arrow that turns back, so a shorter breath goes under it.
    case, clean = box(2, 1, 14, 13.5, 2.5), chain(line((5.25, 7.5), (9, 7.5)), circle_arc(9, 5.75, 1.75, 90, -135))
    add('air-purifier', 'square', *shell(0, case), *[pen((x, 13), (x, 14.25)) for x in (5, 11)], ('Q', 1, 0, clean),
        ('G', 1, 0, [(5.25, 10.25), (8, 10.25)]), pivots=[(8, 15), (5.25, 8.75)])

    # Three rays: two alone are the legs of a stool. The middle one is the first to be told, the outer two follow together. The can is open to
    # the ceiling and drawn with the pen: a black one outweighs its light.
    ceiling = pen((1.75, 1.75), (14.25, 1.75))
    rays = [('L', i, 0, [polar(8, 3.5, 5.25, a), polar(8, 3.5, 8.75, a)]) for i, a in ((1, 90), (2, 132), (2, 48))]
    add('downlight', 'square', ceiling, bend([(5.75, 2.25), (5.75, 5.5), (10.25, 5.5), (10.25, 2.25)], [0, 1, 1, 0]), *rays,
        pivots=[(8, 2), (8, 3.5), (8, 3.5)], solid=(ceiling, *plates(0, box(5, 1.25, 11, 6.25, [.25, .25, 1.75, 1.75])), *rays))
    # The spout is a quarter of a ring and nothing more: a lip on it is a lump.
    pipe = poly([(1, 4), (14, 4), (14, 10.25), (9.5, 10.25), (9.5, 8.5), (1, 8.5)], [.75, 5.5, .25, .25, 1.5, .75])
    grip, leak = [pen((5.5, 1.75), (5.5, 4.75)), pen((2.5, 1.75), (8.5, 1.75))], plates(1, drop(11.75, 13.5, 1.5, 11.25, .25))
    add('faucet', 'square', *shell(0, pipe), *grip, *leak, pivots=[(8, 8), (11.75, 10.5)], solid=(*plates(0, pipe), *grip, *leak))
    # A shelf, and a beam under it: with one line over the fire it is a lantern. Black from the shelf to an arch it was the darkest icon of the house.
    frame = *[pen((1.75, y), (14.25, y)) for y in (1.75, 14.25)], *[pen((x, 2), (x, 14)) for x in (3.25, 12.75)]
    fire = round_((9, 6.75, .5), (8, 10, 2.75), (6, 8, .75), (7.5, 8.5, -.25))
    add('fireplace', 'square', *frame, pen((3.5, 4.75), (12.5, 4.75)), *plates(1, fire), pivots=[(8, 14), (8, 12.75)])
    add('home-energy', 'square', HOUSE, *plates(1, bolt(8, 8.875)), pivots=[(8, 8), (8, 9)],
        solid=(HOUSE, *[('Q', 1, 0, rail(loop, True)) for loop in bolt(8, 9.125)]))

    # Two chairs say what is done at it. A top on two legs is a bench, and in this pen the letter pi, and with one chair the two are a word: hI.
    # All five legs are curves, straight as three of them are: a plain line is kept to its box when the pen grows, a bend is not, and they would
    # end on two levels. They stand evenly, and the seats are low, or five uprights are a fence.
    post = lambda x, y: curve(0, line((x, y), (x, 14.25)))
    chair = lambda s: (post(8+s*6.25, 2.5), bend([(8+s*6.25, 10.25), (8+s*3.125, 10.25), (8+s*3.125, 14.25)], [0, 1, 0]))
    add('dining-table', 'square', *chair(-1), *chair(1), curve(0, line((4.75, 6.5), (11.25, 6.5))), post(8, 6.5), pivots=[(8, 14)])
    # One line for the edge of a cloth: it hangs full from the rail, runs in under its tie at the wall and falls out again. The outer edge is the
    # frame of the window. All of it is curves, for the same reason as at the table.
    rod, tie = curve(0, line((1.75, 1.75), (14.25, 1.75))), 1.75+sqrt(6.75**2-2.5**2)
    low = 2.5-sqrt(7.25**2-(14.25-tie)**2)
    edge = belt((6, 1.75, 0), (0, 1.75, 6), (2.5, tie, -.75), (low, 14.25, 6.5), (low+6.5, 14.25, 0), closed=False)
    hung = [curve(i, run) for i, s in ((1, 1), (2, -1)) for run in (line((8-s*6.25, 1.75), (8-s*6.25, 14.25)), [(8+s*(x-8), y) for x, y in edge])]
    cloth = ease(round_((1, 1.25, 0), (6.75, 1.25, 0), (0, 1.75, 6.75), (3.75, tie, -.5), (low, 14.25, 7.25), (low+7.25, 15, 0), (1, 15, 0)), .5)
    cloth = ease(cut(cloth, box(0, tie-.5, 8, tie+.5, 0)))
    add('curtains', 'square', rod, *hung, pivots=[(8, 2), (4, 2), (12, 2)], solid=(rod, *plates(1, cloth), *plates(2, mirror(cloth))))

    # The lever turns down at its end, as a hand holds it: straight it is the pin of a slider. What is under it is the slot of a key.
    plate, hub, slot = box(1.5, 1, 9, 15, 3), disc(5.25, 5.5, 1.25), bar((5.25, 9), (5.25, 12.25))
    lever = *plates(1, hub), bend([(5.25, 5.5), (14.25, 5.5), (14.25, 8.25)], [0, 1.5, 0], 1)
    add('door-lock', 'square', *shell(0, plate), *plates(0, slot), *lever, pivots=[(5.25, 15), (5.25, 5.5)],
        solid=(*plates(0, ease(cut(plate, slot, grow(join(hub, box(5.25, 4.75, 16, 6.25, 0)))))), *lever))
    # A button alone is a switch, with a lens over it a loudspeaker, with waves beside it the key of a car. So what it rings is there too.
    push, button, rung = box(1, 1, 7.5, 15, 3.25), disc(4.25, 10.5, 1), plates(1, small_bell(12, 4.5))
    add('doorbell', 'square', *shell(0, push), *plates(0, button), *rung, pivots=[(4.25, 10.5), (12, 4.5)],
        solid=(*plates(0, cut(push, button)), *rung))

    # The leaf comes towards the eye, so its free edge is the taller one. The floor runs on as far as the opening is wide, or it is a stub.
    leaf, knob = poly([(1, 2.5), (8.5, 1), (8.5, 15), (1, 13.5)], .75), disc(5, 8, 1)
    way = bend([(8.25, 2.75), (11.75, 2.75), (11.75, 12.75)], [0, 1, 0]), pen((8.25, 13.25), (14.25, 13.25))
    bare = [pen((7.75, y), (1.75, y), part=1) for y in (2.75, 13.25)]
    add('door-open', 'square', *way, *bare, *shell(2, leaf), *plates(2, knob), pivots=[(8, 8), (8, 8), (1.75, 8)], hidden=(1,), solid=(*way, *bare, *plates(2, cut(leaf, knob))))
    # One sill for both. Open, the two leaves stand out to the sides and come towards the eye, as the leaf of the door does, clear of the sill.
    sill, bars = pen((1.75, 14.25), (14.25, 14.25)), (bar((8, 0), (8, 16)), bar((0, 6.25), (16, 6.25)))
    walls = bend([(3.25, 13.75), (3.25, 1.75), (12.75, 1.75), (12.75, 13.75)], [0, 1, 1, 0])
    add('house-window', 'square', walls, pen((8, 2.25), (8, 13.75)), pen((3.75, 7.25), (12.25, 7.25)), sill, pivots=[(8, 14)],
        solid=(sill, *plates(0, *apart(ease(cut(box(2.5, 1, 13.5, 12.5, [1.75, 1.75, .25, .25]), *bars))))))
    # The opening is twice as wide as a leaf: three equal fields are the folded sheet of `map`.
    hole = [pen((5.25, 2.75), (10.75, 2.75)), *[pen((x, 2.75), (x, 13.75)) for x in (5.25, 10.75)], sill]
    leaf, rim = poly([(1, 1), (5.25, 2), (5.25, 11.25), (1, 12.5)], [.75, .25, .25, .75]), [(5.25, 2.75), (1.75, 1.75), (1.75, 11.75), (5.25, 10.5)]
    add('house-window-open', 'square', *hole, *[bend([(8+s*(x-8), y) for x, y in rim], [0, .75, .75, 0], i) for i, s in ((1, 1), (2, -1))], pivots=[(8, 8), (5.25, 6.5), (10.75, 6.5)],
        solid=(*hole, *plates(1, leaf), *plates(2, mirror(leaf))))


def house(add):
    # As wide as it can be: a narrower tank with a mark in it and two strokes over it is a padlock, and with rounder shoulders it is a loaf.
    tank, water, mist = box(1, 6.25, 15, 15, [3, 3, 1.5, 1.5]), drop(8, 11, 1.75, 8.5), (steam(6.25), steam(9.75, 2))
    add('humidifier', 'square', *shell(0, tank), *plates(0, water), *mist, pivots=[(8, 15), (6.2, 7), (9.7, 7)],
        solid=(*plates(0, cut(tank, water)), *mist))

    # The half that is pressed in is the dark one, and the shorter, as it leans away. Filled, the rocker is a window and that half stands in it.
    plate, rocker = box(1.5, 1, 14.5, 15, 2.5), box(4.5, 3.75, 11.5, 12.25, 1.25)
    add('light-switch', 'upright', *shell(0, plate), *shell(0, rocker), *plates(1, box(5, 4.25, 11, 7.25, .25)), pivots=[(8, 8), (8, 8)],
        solid=(*plates(0, cut(plate, rocker)), *plates(1, box(5.5, 4.75, 10.5, 7.25, .25))))

    # The lamp of the table turned over. It hangs from the ceiling of `downlight` and `smoke-detector`: under a short rose it is a bell for service.
    # The shade is wide and the bulb small, or the weight hangs under it.
    shade = poly([(5.25, 4.75), (10.75, 4.75), (14.75, 12.25), (1.25, 12.25)], [1, 1, .75, .75])
    ceiling, cord = pen((1.75, 1.75), (14.25, 1.75)), pen((8, 1.75), (8, 5.25), part=1)
    add('pendant-lamp', 'square', ceiling, cord, *shell(1, shade), *plates(1, ease(half_down(8, 11.75, 2.5), .25)), pivots=[(8, 1.75), (8, 1.75)],
        solid=(ceiling, cord, *plates(1, shift(shade, 0, -.5), ease(half_down(8, 12.75, 2.25), .5))))

    # Three equal slots. A round third one is a mouth under two eyes, and without it the two are a pause.
    wall, slots = box(1.5, 1.5, 14.5, 14.5, 3.25), [bar(p, (p[0], p[1]+3.5)) for p in ((5.5, 4.25), (10.5, 4.25), (8, 8.25))]
    add('power-outlet', 'square', *shell(0, wall), *plates(1, *slots), pivots=[(8, 8)], solid=(*plates(0, cut(wall, *slots)), *plates(1)))

    # One pipe that goes to and fro. As columns with a wall each it was three loaves, as a box with ribs in it a grill.
    heat = [steam(x, i) for i, x in ((1, 4.25), (2, 8), (3, 11.75))]
    coil = bend([(1.75+3.125*(i//2), 14.25 if i % 4 in (0, 3) else 7.25) for i in range(10)], [0, *[1.5]*8, 0])
    add('radiator', 'square', coil, *heat, pivots=[(8, 15), (4.2, 7), (7.95, 7), (11.7, 7)])

    # It looks down from the ceiling. With its waves to the side it is `doorbell`, off a corner `rss`, and on both sides a watch.
    lens = ease(cut(disc(8, 2.25, 3.5), box(3, -2, 13, 1.25, 0)), .25)
    sent = [('U', i, 0, circle_arc(8, 2.25, r, 90-a, 90+a)) for i, r, a in ((1, 6.5, 42), (2, 10.25, 36))]
    add('sensor', 'square', ceiling, *plates(0, lens), *sent, pivots=[(8, 2.25)])

    # One arc, high over a small dot: near a big one it is an eye under a brow, and a second arc would run into the roof, which is the wave after it.
    add('smart-home', 'square', HOUSE, bead(8, 11.5, 1, 1), ('Q', 1, 0, circle_arc(8, 11.5, 4.25, 223, 317)), pivots=[(8, 8), (8, 11.5)])

    cup, fumes = box(2.75, 1, 13.25, 7.5, [.25, .25, 3.25, 3.25]), (wisp(5.5, 11.625, 1, 1.5), wisp(10.5, 11.625, 2, 1.5))
    add('smoke-detector', 'square', ceiling, *shell(0, cup), bead(8, 4.25, 1), *fumes, pivots=[(8, 2), (6, 11), (10, 11)],
        solid=(ceiling, *plates(0, cut(box(2.75, 1.25, 13.25, 7.5, [.25, .25, 3.25, 3.25]), disc(8, 4.75, 1))), *fumes))

    # The tube of `thermometer`, and up and down in the place of its scale, clear of the bulb. A dial with a point on its rim is a sign with news.
    steps = [bend([(9.75, 6.25+s*1.5), (12, 6.25+s*3.75), (14.25, 6.25+s*1.5)], [0, .25, 0], i) for i, s in ((1, -1), (2, 1))]
    add('thermostat', 'square', *shell(0, tube(4.75)), *plates(0, disc(4.75, 11.25, 1.25)), *steps, pivots=[(4.75, 8), (12, 3.5), (12, 9)],
        solid=(*plates(0, cut(tube(4.75), mercury(4.75))), *steps))

    # The collars are lines as the pipe is: as blocks they close it to a bar.
    collars, leak = [pen((x, 1.75), (x, 7.75)) for x in (1.75, 14.25)], plates(1, drop(8, 12.5, 2.5, 8.5))
    add('water-leak', 'square', *collars, pen((2, 2.75), (14, 2.75)), pen((2, 6.75), (14, 6.75)), *leak, pivots=[(8, 5), (8, 7.5)],
        solid=(*collars, *plates(0, box(1.5, 2, 14.5, 7.5, .25)), *leak))

    # The bolt is one line of the pen: a plate of that width would be a crumb in a post this narrow. The two pins are one
    # line that turns inside the plug, so they stay even at every pen.
    post, plug = box(1, 1, 9, 15, [1.75, 1.75, .25, .25]), box(10, 5, 15, 8.75, [.5, .5, 1.75, 1.75])
    lead = bend([(8.5, 12.25), (12.5, 12.25), (12.5, 8)], [0, 1.25, 0]), bend([(11.125, 3), (11.125, 6), (13.875, 6), (13.875, 3)], [0, .5, .5, 0])
    bolt = 'G', 1, 0, [(6, 4.75), (4, 8), (6, 8), (4, 11.25)]
    add('ev-charger', 'square', *shell(0, post), *lead, *plates(0, plug), bolt, pivots=[(5, 15), (5, 8)],
        solid=(*plates(0, post, plug), *lead, bolt))

    # The ridge stands over the crown and runs down its front: without it the dome is a bell.
    crown, brim = box(2.25, 3.25, 13.75, 17, [5.75, 5.75, 0, 0]), pen((1.75, 12.75), (14.25, 12.75))
    ridge = lambda r: join(crown, box(5.5, 1.75, 10.5, 8, r))
    edge = trim(rail(ease(grow(ridge(1.5), -PEN/2), .5)[0], True), box(0, 12.5, 16, 20, 0))
    slits = [bar((x, 0), (x, 8.25)) for x in (5.5, 10.5)]
    add('hard-hat', 'square', *rails(0, edge), brim, *[pen((x, 3.25), (x, 7.5)) for x in (6.25, 9.75)],
        solid=(*plates(0, *apart(ease(cut(ridge(2), *slits, box(0, 11, 16, 20, 0)), .5))), brim))


def draw(add):
    home(add)
    house(add)
