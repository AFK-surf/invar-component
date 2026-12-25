"""The home and what stands in it: machines, light, water and fire, a table, the ways in and out; then the fittings on its walls
and ceilings, and the hat of those who build it."""
from icon_bodies import HOUSE
from icon_cut import (PEN, apart, bar, box, common, cut, disc, ease, grow, join, mirror, pen, plates, poly, rail, rails, round_,
                      shell, solid, trim)
from icon_geom import belt, chain, circle_arc, line, polar, valley
from icon_parts import bead, bend, curve, dome, drop, engraved, half_down, mercury, steady, steam, tube, wall, wisp


def bolt(x, y):
    """A bolt that stands inside a body, about its middle. The one under `cloud-lightning` is a cross in there at 12 px."""
    return poly([(x+1.125, y-4.625), (x-3.125, y+.375), (x-.25, y+.375), (x-1.125, y+4.625), (x+3.125, y-.75), (x+.25, y-.75)], .5)


def small_bell(x, top):
    """The bell beside a thing that rings, 6 wide: a mass, as the lock beside a page is. Its clapper hangs on the lip, for a gap would be a hair."""
    side = [(x+3.5, top+3.25, -1.25), (x+2.25, top+5, .75)]
    return ease(join(solid(belt((x, top+2.25, 2.25), *side, *[(2*x-a, y, r) for a, y, r in reversed(side)])), disc(x, top+6, 1)))


def home(add):
    unit, slot = box(1, 1, 15, 8.75, 2.25), bar((5.75, 5.5), (10.25, 5.5))
    # It spreads evenly from the middle: three alike lean to one side. The slot is short and low, or the two are a ring in a ring.
    cool = curve(1, circle_arc(.75, 11.25, 3.5, 0, 60)), curve(2, line((8, 11.25), (8, 14.25))), curve(3, circle_arc(15.25, 11.25, 3.5, 180, 120))
    add('air-conditioner', 'square', *shell(0, unit), *plates(0, slot), *cool, pivots=[(8, 5), (4.25, 8.5), (8, 8.5), (11.75, 8.5)],
        solid=(*plates(0, cut(unit, slot)), *cool))
    # The air goes through it, so it is seen inside: over a body it is the steam of a pot, beside it a heater. The feet are those of `fridge`,
    # for a frame that stands on none is a sheet. One gust with an open hook: shut further it is the figure 2, and a second breath closes the frame.
    case, clean = box(2, 1, 14, 13.5, 2.5), chain(line((5.25, 9.25), (8.75, 9.25)), circle_arc(8.75, 7.25, 2, 90, -110))
    add('air-purifier', 'square', *shell(0, case), *[pen((x, 13), (x, 14.25)) for x in (5, 11)], ('Q', 1, 0, clean), pivots=[(8, 15), (5.25, 9.25)])

    # Three rays: two alone are the legs of a stool. The middle one is the first to be told, the outer two follow together. The can is open to
    # the ceiling and drawn with the pen: a black one outweighs its light.
    ceiling = pen((1.75, 1.75), (14.25, 1.75))
    rays = [('L', i, 0, [polar(8, 3.5, 5.25, a), polar(8, 3.5, 8.75, a)]) for i, a in ((1, 90), (2, 132), (2, 48))]
    add('downlight', 'square', ceiling, bend([(5.75, 2.25), (5.75, 5.5), (10.25, 5.5), (10.25, 2.25)], [0, 1, 1, 0]), *rays,
        pivots=[(8, 2), (8, 11), (8, 11)], solid=(ceiling, *plates(0, box(5, 1.25, 11, 6.25, [.25, .25, 1.75, 1.75])), *rays))
    # The spout is a quarter of a ring, as wide at its mouth as at the wall: both its rounds have one middle, and a lip on it is a lump.
    pipe = poly([(1, 4), (14, 4), (14, 11), (9.25, 11), (9.25, 8.75), (1, 8.75)], [1, 6, .25, .25, 1.25, 1])
    grip, leak = [pen((5.5, 1.75), (5.5, 4.75)), pen((2.5, 1.75), (8.5, 1.75))], steady(1, drop(11.75, 13.75, 1.25, 12, .5))
    add('faucet', 'square', *shell(0, pipe), *grip, *leak, pivots=[(8, 8), (11.75, 11)], solid=(*plates(0, pipe), *grip, *leak))
    # A shelf, an arch under it that stands on the hearth, and in it the two tongues of `flame`. Between straight sides the fire is a picture.
    shelf, hearth = [curve(0, line((1.75, y), (14.25, y))) for y in (1.75, 14.25)]
    arch = bend([(3, 14.25), (3, 4.75), (13, 4.75), (13, 14.25)], [0, 4.5, 4.5, 0])
    fire, ember = [round_((8.5, y-3, .5), (8, y, 2), (6.5, y-1.5, .5), (7.4, y-1.5, -.25)) for y in (10.5, 10.25)]
    add('fireplace', 'square', shelf, hearth, arch, *steady(1, fire), pivots=[(8, 14), (8, 12.5)],
        solid=(shelf, *plates(0, cut(box(2.25, 3.5, 13.75, 15, [.25, .25, .75, .75]), box(4.25, 5.75, 11.75, 13.25, [3.25, 3.25, .5, .5]))), *steady(1, ember)),
        body=plates(0, box(3, 4.75, 13, 14.25, [4.5, 4.5, 0, 0])))
    add('home-energy', 'square', HOUSE, *steady(1, bolt(8, 8.75)), pivots=[(8, 8), (8, 9)],
        solid=(HOUSE, *[('Q', 1, 0, rail(loop, True)) for loop in bolt(8, 8.75)]))

    # Two chairs say what is done at it. A top on two legs is a bench, and in this pen the letter pi, and with one chair the two are a word: hI.
    # All five legs are curves, straight as three of them are: a plain line is kept to its box when the pen grows, a bend is not, and they would
    # end on two levels. They stand evenly, and the seats are low, or five uprights are a fence.
    post = lambda x, y: curve(0, line((x, y), (x, 14.25)))
    chair = lambda s: (post(8+s*6.25, 2.5), bend([(8+s*6.25, 10.25), (8+s*3.125, 10.25), (8+s*3.125, 14.25)], [0, 1, 0]))
    add('dining-table', 'square', *chair(-1), *chair(1), curve(0, line((4.75, 6.5), (11.25, 6.5))), post(8, 6.5), pivots=[(8, 14)])
    # One line for the edge of a cloth: it hangs full from the rail, runs into the wall at its tie and falls out again. Both rounds are circles
    # about points level with the free end, and come to the wall at 70 degrees: a tie that stands off it leaves a needle of white. The outer edge
    # is the frame of the window. All of it is curves, for the same reason as at the table.
    rod, full, low = curve(0, line((1.75, 1.75), (14.25, 1.75))), (-.75, 1.75, 7.25), (-1.25, 14.25, 6.5)
    edge = belt((6.5, 1.75, 0), full, (*max(valley(full[:2], full[2], low[:2], low[2], .25, s) for s in (1, -1)), -.25), low, (5.25, 14.25, 0), closed=False)
    hung = [curve(i, run) for i, s in ((1, 1), (2, -1)) for run in (line((8-s*6.25, 1.75), (8-s*6.25, 14.25)), [(8+s*(x-8), y) for x, y in edge])]
    # Filled, the cloth hangs clear of the rail: grown together with it, the two leave a hole like a vase.
    cloth = join(common(disc(-.75, 1.75, 8), box(-2, 3.5, 9, 9, 0)), common(disc(-1.25, 14.25, 7.25), box(-3, 8, 9, 15, 0)), box(-1, 5, 2.5, 12, 0))
    cloth = ease(cut(cloth, box(-9, 0, 1, 16, 0)), .5)
    add('curtains', 'square', rod, *hung, pivots=[(8, 2), (.875, 2), (15.125, 2)], solid=(rod, *plates(1, cloth), *plates(2, mirror(cloth))))

    # The lever turns down at its end, as a hand holds it: straight it is the pin of a slider. What is under it is the slot of a key.
    plate, hub, slot = box(1.5, 1, 9, 15, 3), disc(5.25, 5.5, 1.25), bar((5.25, 9), (5.25, 12.25))
    lever = *plates(1, hub), bend([(5.25, 5.5), (14.25, 5.5), (14.25, 8.25)], [0, 1.5, 0], 1)
    add('door-lock', 'square', *shell(0, plate), *plates(0, slot), *lever, pivots=[(5.25, 15), (5.25, 5.5)],
        solid=(*plates(0, ease(cut(plate, slot, grow(join(hub, box(5.25, 4.75, 16, 6.25, 0)))))), *lever))
    # A button alone is a switch, with a lens over it a loudspeaker, with waves beside it the key of a car. So what it rings is there too.
    push, button, rung = box(1, 1, 7.5, 15, 3.25), disc(4.25, 10.5, 1), plates(1, small_bell(12, 4.5))
    add('doorbell', 'square', wall(0, push), *plates(0, button), *rung, pivots=[(4.25, 10.5), (12, 4.5)],
        solid=(*plates(0, cut(push, button)), *rung))

    # The leaf comes towards the eye, so its free edge is the taller one: as tall as the frame, so that lintel and floor run out of its two
    # corners. A leaf that reached past them had a lump at each.
    leaf, knob = poly([(1.25, 2.65), (9.25, .8), (9.25, 15.2), (1.25, 13.35)], [1.5, .75, .75, 1.5]), disc(6, 8, 1)
    edge = bend([(8.5, 1.75), (2, 3.25), (2, 12.75), (8.5, 14.25)], [0, .75, .75, 0], 2), curve(2, line((8.5, 1.75), (8.5, 14.25)))
    way = bend([(8.5, 1.75), (12.5, 1.75), (12.5, 14.25)], [0, 1, 0]), curve(0, line((8.5, 14.25), (14.25, 14.25)))
    bare = [curve(1, line((8.5, y), (2, y))) for y in (1.75, 14.25)]
    add('door-open', 'square', *way, *bare, *edge, *plates(2, knob), pivots=[(8, 8), (8, 8), (2, 8)], hidden=(1,), solid=(*way, *bare, *plates(2, cut(leaf, knob))))
    # One sill for both. Open, the two leaves stand out to the sides and come towards the eye, as the leaf of the door does, clear of the sill.
    sill, bars = pen((1.75, 14.25), (14.25, 14.25)), (bar((8, 0), (8, 16)), bar((0, 6.25), (16, 6.25)))
    walls = bend([(3.25, 14), (3.25, 1.75), (12.75, 1.75), (12.75, 14)], [0, 1, 1, 0])
    add('house-window', 'square', walls, pen((8, 2.25), (8, 14)), pen((3.75, 7.25), (12.25, 7.25)), sill, pivots=[(8, 14)],
        solid=(sill, *plates(0, *apart(ease(cut(box(2.5, 1, 13.5, 12.5, [1.75, 1.75, .25, .25]), *bars))))))
    # Each leaf begins in the corner of the opening, line in line. In the solid it stands clear of the frame, or the two are a drawn curtain. The
    # feet of the leaves are a pen over the sill: nearer to it, the gap closes under a heavy pen.
    hole = [curve(0, line((5.25, 2.75), (10.75, 2.75))), *[curve(0, line((x, 2.75), (x, 14))) for x in (5.25, 10.75)], sill]
    leaf, rim = poly([(1, .75), (3.5, 1.75), (3.5, 10.75), (1, 12)], [1, .25, .25, 1]), [(5.25, 2.75), (1.75, 1.75), (1.75, 11), (5.25, 10)]
    add('house-window-open', 'square', *hole, *[bend([(8+s*(x-8), y) for x, y in rim], [0, .75, .75, 0], i) for i, s in ((1, 1), (2, -1))],
        pivots=[(8, 8), (5.25, 6.5), (10.75, 6.5)], solid=(*hole, *plates(1, leaf), *plates(2, mirror(leaf))))


def house(add):
    # As wide as it can be: a narrower tank with a mark in it and two strokes over it is a padlock, and with rounder shoulders it is a loaf.
    tank, water, mist = box(1, 6.25, 15, 15, [3, 3, 1.5, 1.5]), drop(8, 11, 1.75, 8.5), (steam(6.25), steam(9.75, 2))
    add('humidifier', 'square', *shell(0, tank), *plates(0, water), *mist, pivots=[(8, 15), (6.2, 7), (9.7, 7)],
        solid=(*plates(0, cut(tank, water)), *mist))

    # The half that is pressed in is the dark one, and the shorter, as it leans away. Filled, the rocker is a window and that half stands in it.
    # The rocker is slim, so the white round it is wider than the pen: any wider, and the two frames and the dark half are one block.
    plate, rocker = box(1.5, 1, 14.5, 15, 2.5), box(5, 4, 11, 12, 1.25)
    add('light-switch', 'upright', *shell(0, plate), *shell(0, rocker), *plates(1, box(5.5, 4.5, 10.5, 7.25, .25)), pivots=[(8, 8), (8, 8)],
        solid=(*plates(0, cut(plate, rocker)), *plates(1, box(6, 5, 10, 7.75, .25))))

    # It hangs by a long cord out of the edge of the square: with a rose over it, long or short, it is a bell for service.
    cord, shade = curve(0, line((8, 1.75), (8, 7.5))), dome(8, 13, 6.25, 1)
    add('pendant-lamp', 'square', cord, wall(0, shade), *plates(0, ease(half_down(8, 12.25, 2.75), .25)), pivots=[(8, 1.75)],
        solid=(cord, *plates(0, dome(8, 12, 6.25, 1), ease(half_down(8, 13, 2.25), .5))))

    # Two slots and the arch of the earth. A round third one is a mouth under two eyes, and so is an arch turned over.
    face, slots = box(1.5, 1.5, 14.5, 14.5, 3.25), [*[bar((x, 4.5), (x, 7.5)) for x in (5.75, 10.25)], box(6.75, 8.75, 9.25, 11.5, [1.25, 1.25, .25, .25])]
    add('power-outlet', 'square', *shell(0, face), *plates(1, *slots), pivots=[(8, 8)], solid=(*plates(0, cut(face, *slots)), *plates(1)))

    # The ribs name it, and it stands on two feet. With steam over the ribs it was a grill, and a pipe that goes to and fro is a letter.
    ribs, case = (4.75, 8, 11.25), box(1, 2.5, 15, 13, 2.5)
    feet = [curve(0, line((x, 12.25), (x, 14.25))) for x in (3.5, 12.5)]
    add('radiator', 'square', wall(0, case), *[curve(0, line((x, 3.25), (x, 12.25))) for x in ribs], *feet, pivots=[(8, 15)],
        solid=(*plates(0, *engraved(case, *[pen((x, 5.5), (x, 10)) for x in ribs])), *feet))

    # It looks down from the ceiling. With its waves to the side it is `doorbell`, off a corner `rss`, and on both sides a watch.
    ceiling, lens = pen((1.75, 1.75), (14.25, 1.75)), ease(cut(disc(8, 2.25, 3.5), box(3, -2, 13, 1.25, 0)), .25)
    sent = [('U', i, 0, circle_arc(8, 2.25, r, 90-a, 90+a)) for i, r, a in ((1, 6.5, 42), (2, 10.25, 36))]
    add('sensor', 'square', ceiling, *plates(0, lens), *sent, pivots=[(8, 2.25)])

    # One arc, high over a small dot: near a big one it is an eye under a brow, and a second arc would run into the roof, which is the wave after it.
    add('smart-home', 'square', HOUSE, bead(8, 10.75, 1, 1), ('Q', 1, 0, circle_arc(8, 10.75, 3.75, 225, 315)), pivots=[(8, 8), (8, 10.75)])

    # The lamp stands to the side: in the middle it was an eye under a lid, and without it the body is a pot.
    cup, fumes = bend([(3, 2), (3, 7), (13, 7), (13, 2)], [0, 2.5, 2.5, 0]), (wisp(5.5, 12, 1, 1.5, 45), wisp(10.5, 12, 2, 1.5, 45))
    add('smoke-detector', 'square', ceiling, cup, bead(10.25, 4.25), *fumes, pivots=[(8, 2), (6, 11), (10, 11)],
        solid=(ceiling, *plates(0, cut(box(2.25, 1.25, 13.75, 7.75, [.25, .25, 3.25, 3.25]), disc(10.25, 4.75, .75))), *fumes))
    # The tube of `thermometer`, and up and down in the place of its scale, clear of the bulb. A dial with a point on its rim is a sign with news.
    steps = [bend([(10.25, 6.25+s*2), (12.25, 6.25+s*4), (14.25, 6.25+s*2)], [0, .25, 0], i) for i, s in ((1, -1), (2, 1))]
    add('thermostat', 'square', wall(0, tube(4.75)), *plates(0, disc(4.75, 11.25, 1.25)), *steps, pivots=[(4.75, 8), (12, 3.5), (12, 9)],
        solid=(*plates(0, cut(tube(4.75), mercury(4.75))), *steps), turned=[(4.75, 5)])

    # The collars are lines as the pipe is: as blocks they close it to a bar. They stand out by a whole pen, or they are four knobs.
    collars, leak = [curve(0, line((x, 1.75), (x, 8.75))) for x in (1.75, 14.25)], plates(1, drop(8, 12.75, 2.25, 8.75, .75))
    add('water-leak', 'square', *collars, *[curve(0, line((1.75, y), (14.25, y))) for y in (3.5, 7)], *leak, pivots=[(8, 5), (8, 7.75)],
        solid=(*collars, *plates(0, box(1.5, 2.75, 14.5, 7.75, .25)), *leak))

    # The bolt is one line of the pen: a plate of that width would be a crumb in a post this narrow. It is slim, so there is
    # as much white beside it as air between plates. The two pins are one line that turns inside the plug, so they stay even at every pen.
    post, plug = box(1, 1, 9, 15, [1.75, 1.75, .25, .25]), box(10, 5, 15, 8.75, [.5, .5, 1.75, 1.75])
    lead = bend([(8.5, 12.25), (12.5, 12.25), (12.5, 8)], [0, 1.25, 0]), bend([(11.125, 3), (11.125, 6), (13.875, 6), (13.875, 3)], [0, .5, .5, 0])
    bolt = 'G', 1, 0, [(5.75, 5), (4.25, 8), (5.75, 8), (4.25, 11)]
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
