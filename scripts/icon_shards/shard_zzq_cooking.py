"""What one cooks with: a grill, the machines of a kitchen, and the tools that lie beside them."""
from math import atan2, degrees, radians, sin

from icon_bodies import dot
from icon_cut import bar, box, cut, disc, ease, join, pen, plates, poly, round_, shell
from icon_geom import chain, circle_arc, circle_line_tangent, fillet_chain, polar, spin
from icon_parts import bend, curve, lean, leaned, ring_, spokes, steady, steam, wall


def seam(*points):
    """A line that is ink in the outline and white in the solid."""
    return 'G', 0, 0, list(points)


def between(p, q):
    return (p[0]+q[0])/2, (p[1]+q[1])/2


def fire_and_current(add):
    # The dish of a kettle grill, open, over its fire. With its lid on it was a bomb on legs. The legs leave the round straight outwards.
    dish = 'F', 0, 0, fillet_chain([(2.75, 7.25), (2.75, 11.5), (13.25, 11.5), (13.25, 7.25)], [0, 4, 4, 0])
    legs = [pen(polar(x, 7.5, 4, a), polar(x, 7.5, 6.75/sin(radians(a)), a)) for x, a in ((6.75, 115), (9.25, 65))]
    add('grill', 'square', dish, pen((1.75, 7.25), (14.25, 7.25)), *legs, steam(6), steam(10, 2), pivots=[(8, 14), (6, 7), (10, 7)])
    # The steam leaves by a valve at the side of the lid. Over the middle of it, it was the flame of a lamp, and a knob there makes a `pot`.
    body, vent = box(1.5, 5, 14.5, 15, [4, 4, 2.5, 2.5]), curve(1, circle_arc(12.5, 2.25, 2, 142, 218))
    add('rice-cooker', 'square', *shell(0, body), seam((2.25, 9.25), (13.75, 9.25)), *dot(8, 11.75, .75, 0), vent, pivots=[(8, 14), (10.75, 5.5)])
    # As wide as it is high, on the feet of `toaster`, with a display. Narrow, and with a dot over its grip, it was a penguin and a robot.
    tower, grip = box(1.5, 1, 14.5, 14, [4.5, 4.5, 2.5, 2.5]), box(6.5, 6.75, 9.5, 11, [.25, .25, 1.5, 1.5])
    add('air-fryer', 'square', *shell(0, tower), seam((2.25, 6.75), (13.75, 6.75)), *plates(0, grip), seam((6.75, 4.25), (9.25, 4.25)),
        *[pen((x, 13), (x, 14.25)) for x in (4.25, 11.75)])
    # The head is thicker over its post, and the hook goes down into the bowl. With a head as thick all along it was a coffee machine. Head and
    # bowl are lines, as the stand is: so flat a shell has its rounds drawn out by the pen.
    head, tub = round_((3.5, 3.5, 2.5), (12.25, 3.75, 2.75)), box(1, 7.25, 10.5, 12.5, [1, 1, 4, 4])
    stand = pen((5.75, 5.375), (5.75, 8)), pen((12.75, 5.75), (12.75, 14.25)), pen((2.75, 14.25), (14.25, 14.25))
    add('stand-mixer', 'square', wall(0, head), wall(0, tub), *stand, solid=(*plates(0, head, tub), *stand))


def on_the_table(add):
    # Known by its holes: they stand in two rows, one between two. The foot is a mass, as that of `rice-bowl` is, and begins in the wall.
    rim, tub = pen((1.75, 3.75), (14.25, 3.75)), bend([(2.75, 3.75), (2.75, 12), (13.25, 12), (13.25, 3.75)], [0, 5, 5, 0])
    holes = [d for x, y in ((5.25, 6.5), (8, 6.5), (10.75, 6.5), (6.625, 9), (9.375, 9)) for d in dot(x, y, .75, 0)]
    foot = box(5, 11.5, 11, 14, [.25, .25, .75, .75])
    add('colander', 'square', tub, rim, *steady(0, foot), *holes,
        solid=(*plates(0, ease(join(box(2, 3.75, 14, 12.75, [.25, .25, 5.75, 5.75]), foot))), rim, *holes))
    # Slots that lean are its teeth: with dots it was a cow bell. They stand steep, so that two of them fit beside each other.
    side = poly([(3.5, 4), (12.5, 4), (14, 15), (2, 15)], [1, 1, 1.5, 1.5])
    hold = bend([(5, 4.75), (5, 1.75), (11, 1.75), (11, 4.75)], [0, 1.25, 1.25, 0])
    add('grater', 'upright', *shell(0, side), hold, *[seam((x-.25, y+.5), (x+.25, y-.5)) for y in (7.75, 11.25) for x in (6.5, 9.5)])
    jug = poly([(1, 2), (12, 2), (11.5, 15), (3.5, 15), (3, 6.5)], [1, 1, 2, 2, 1])
    ear = bend([(11.25, 5.25), (14.25, 5.25), (14.25, 10.75), (11, 10.75)], [0, 1.5, 1.5, 0])
    scale = seam((4.1, 7.75), (7, 7.75)), seam((4.25, 10.75), (7, 10.75))
    add('measuring-cup', 'square', *shell(0, jug), ear, *scale, solid=(*plates(0, jug), ear, *scale))
    # Its cup is off and full. A cap alone made a bottle of it, and a handle a jar.
    flask, cup = box(1.25, 1, 7.75, 15, [2.25, 2.25, 1.75, 1.75]), box(9, 9, 15, 15, [.5, .5, 2.25, 2.25])
    add('thermos', 'square', *shell(0, flask), seam((2, 5.25), (7, 5.25)), *shell(0, cup), curve(1, circle_arc(13.75, 5.5, 2, 135, 225)), pivots=[(8, 14), (12, 9.5)])
    # Rod, knob and sieve are one part and go down together. There is as much room under the knob as the sieve has to go. The ear begins a
    # unit below the lid and holds the sieve in its white, so that the cut of the solid runs out there.
    x, y, sieve, lid = 6.75, 5.75, 9.75, pen((1.75, 5.75), (11.75, 5.75))
    glass = bend([(2.75, y), (2.75, 14.25), (10.75, 14.25), (10.75, y)], [0, 1.25, 1.25, 0])
    ear = bend([(10.75, 8.25), (14.25, 8.25), (14.25, 12.5), (10.75, 12.5)], [0, 1.5, 1.5, 0])
    rod, knob = lambda foot: ('S', 1, 0, [(x, 2.25), (x, foot)]), dot(x, 2.25, 1.25)
    add('french-press', 'square', glass, lid, ear, rod(sieve-.25), ('S', 1, 0, [(2.75, sieve), (10.75, sieve)]), *knob, pivots=[(8, 14), (x, y)],
        solid=(*plates(0, box(2, y, 11.5, 15, [.25, .25, 2, 2])), lid, ear, rod(y), *knob,
               ('G', 1, 0, [(x, 6.5), (x, sieve)]), ('G', 1, 0, [(2, sieve), (11.5, sieve)])))


def in_the_hand(add):
    # The fork of `utensils`, held as `spoon` and `knife` are.
    add('fork', 'square', leaned(0, *fillet_chain([(5, .75), (5, 6.5), (11, 6.5), (11, .75)], [0, 3, 3, 0]), kind='U'), leaned(0, (8, .75), (8, 15.6)))
    # Between a fork and a knife a ring is a plate, and there is room for two tines. They end above the plate where it is widest.
    fork = bend([(1.75, 2.5), (1.75, 6), (4.25, 6), (4.25, 2.5)], [0, 1.25, 1.25, 0]), pen((3, 6), (3, 13.5))
    add('plate', 'square', ring_(8.75, 8, 3.5), *fork, pen((14.25, 2.5), (14.25, 13.5)))
    # They hold a morsel. Never standing in a bowl: so they are set before the dead. Their tips are the nearer ends.
    add('chopsticks', 'square', *[leaned(0, (8+s*4, 2.75), (8+s*3.5, 13)) for s in (1, -1)], *dot(*spin([(8, 11.5)], 45)[0], 1.75, 0))
    # Two arms from one half circle. Each bends in and grows into its pad: with pads set on their ends they were two lumps on a wire.
    end, elbow, neck, grip = (8, 13), (12, 6.75), (11.92, 6), (11.5, 2.25)
    leave = max(circle_line_tangent(end, 2, elbow, s) for s in (-1, 1))
    half = chain(circle_arc(*end, 2, 90, degrees(atan2(leave[1]-end[1], leave[0]-end[0]))), fillet_chain([leave, elbow, between(neck, grip)], [0, 4, 0]))
    arm = lambda part, s: ('U', part, 0, spin([(8+s*(x-8), y) for x, y in half], 45))
    pad = lambda part, s: plates(part, lean(round_(*[(8+s*(x-8), y, r) for (x, y), r in ((neck, .75), (grip, 1.5))])))
    add('tongs', 'square', arm(0, 1), *pad(0, 1), arm(1, -1), *pad(1, -1), pivots=spin([(8, 15)], 45)*2)
    # The arm goes over the wheel to its axle, or it is a magnifying glass, and in the solid a frying pan: there the wheel gives way to it.
    hub, haft, neck = (6, 10), lean(box(6.5, -1, 9.5, 4.25, 1.5)), leaned(0, (8, 3), (8, 5))[3][0]
    axle, arm = dot(*hub, 1.25, 0), pen(hub, neck)
    way = join(disc(*hub, 2.25), bar(polar(*hub, -1, -45), polar(*hub, 9, -45), 3.5, False))
    add('pizza-cutter', 'square', ring_(*hub, 5), arm, *axle, *plates(0, haft), *spokes((*hub, 5)), hidden=(1,), pivots=[hub, hub],
        solid=(*plates(0, ease(cut(disc(*hub, 5), way), .5), haft), *spokes((*hub, 5), full=True), *axle, arm))


def draw(add):
    fire_and_current(add)
    on_the_table(add)
    in_the_hand(add)
