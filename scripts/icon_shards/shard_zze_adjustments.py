"""What a photo editor turns up and down: its sliders and dials, light and colour, sharpness and grain, and two of its tools."""
from icon_bodies import dot, sparkle
from icon_cut import PEN, bar, box, common, cut, disc, ease, grow, inked, join, pen, plates, poly, rail, round_, shell, shift, turn
from icon_geom import circle_arc, polar, round_arrow
from icon_parts import bead, bend, drop, lean, leaned, steady


def halved(c, r, angle):
    """The ring of `contrast` about `c`, r to its outside, whose dark half looks `angle` degrees with the clock from the right. Its outline,
    and its solid, which is the same picture: a disc turned over would say the opposite."""
    half = lambda r, a: ease(turn(common(disc(*c, r), box(c[0], c[1]-9, c[0]+9, c[1]+9, 0)), a, c), .25)
    return [('C', 0, 0, [c, (r, 0)]), *steady(0, half(r-.5, angle))], plates(0, cut(disc(*c, r), half(r-PEN, angle+180)))


def dark_half(body, core):
    """A body whose left half is dark and whose right half is white, as the disc of `contrast`: its outline, and its solid, which is the same picture.
    The white is as large as the lightest pen leaves it, with round corners, and the wall of any other pen grows over its rim: a white that ran up
    into the wall would end there in a needle. `core` is the body with corners of a unit at most, for what is left of a larger one in the white is
    an arc too short to round."""
    white = lambda wall, r: ease(common(grow(core, -wall), box(8, -9, 25, 25, 0)), r)
    return [*shell(0, body), *steady(0, cut(grow(body, -.5), white(1, .75)))], plates(0, cut(body, white(PEN, .5)))


def controls(add):
    # The arrow of `rotate-ccw`. Two sliders had no room beside its head and were a knot at 16 px, so there is one.
    run, head = round_arrow(left=True)
    add('sliders-reset', 'disc', ('S', 0, 0, [(4.75, 8.25), (11.25, 8.25)]), *steady(0, disc(8.75, 8.25, 1.75)), ('U', 1, 0, run), ('S', 1, 0, head),
        pivots=[(8, 8)]*2, seated=False)
    # The knob is that of `sliders-vertical`, and slides on a rail that is whole. It stands off the middle, or nothing has been turned.
    outline, solid = halved((8, 5.25), 4.5, 180)
    line, knob = pen((1.75, 12.75), (14.25, 12.75)), steady(1, disc(11, 12.75, 1.75))
    add('contrast-slider', 'square', *outline, line, *knob, pivots=[(8, 8), (11, 12.75)], solid=(*solid, line, *knob))
    # Three stops, a third of a turn apart as it is turned, and the pointer looks at the one that is meant. Five dots round the ring were a turtle
    # from above, its head and four feet, and eight are `brightness-low`. The cap is an open ring and its pointer grows out of the wall, for a solid
    # one in an arc is `knob`, and a hand that lies free is a clock's. In the solid the pointer has ink all round it, as in `knob`: cut through the
    # edge it made a wedge of the cap.
    c, r, ways = (8, 9), 5, (150, 270, 30)
    stops = [bead(*polar(*c, r+2, way), 1) for way in ways]
    for name, way in zip(('low', 'medium', 'high'), ways):
        cap = cut(disc(*c, r), inked(bar(polar(*c, .25, way), polar(*c, r-1, way))))
        add('dial-'+name, 'square', *stops, ('C', 1, 0, [c, (r, 0)]), pen(polar(*c, .5, way), polar(*c, r-PEN/2, way), part=1), pivots=[(8, 8), c],
            solid=(*stops, *plates(1, cap)))


def light(add):
    # One lamp, and the same three rays on the side that is meant: they come from the light half, or lie behind the dark one.
    for name, c, way in (('highlights', (9.75, 9.75), 225), ('shadows', (6.25, 6.25), 45)):
        outline, solid = halved(c, 5, 45)
        rays = [pen(polar(*c, 7, way+a), polar(*c, 8.25, way+a), part=1) for a in (-45, 0, 45)]
        add(name, 'square', *outline, *rays, pivots=[(8, 8), c], solid=(*solid, *rays))
    # A white and a black weight on one beam, as far from its middle. The white one stays open in the solid, or there is nothing to weigh. The foot
    # keeps its size and its tip lies in the beam: it drew back from under a thin one.
    foot, (left, right), y = poly([(8, 7.75), (11, 14), (5, 14)], [.5, .75, .75]), (3.75, 12.25), 4.25
    add('white-balance', 'square', *steady(0, foot), pen((1.75, 8.75), (14.25, 8.75), part=1), ('U', 2, 0, circle_arc(left, y, 2, 0, 360)),
        *dot(right, y, 2.75, 3), pivots=[(8, 14), (8, 8.75), (left, 8.75), (right, 8.75)])
    # Five bars of a bell on their ground, as much air under them as between them. An axis beside them makes `chart-bar` of it, and without a ground
    # they are `waveform`.
    bars = [(1.75, 10), (4.75, 6.75), (7.75, 2.75), (10.75, 5.5), (13.75, 9.25)]
    add('histogram', 'square', pen((1.75, 14.25), (13.75, 14.25)), *[pen((x, 11.25), (x, top), part=i+1) for i, (x, top) in enumerate(bars)],
        pivots=[(8, 14.25), *[(x, 12) for x, _ in bars]])


def colour(add):
    # Contrast is a disc that is half dark, and these two are its neighbours: a drop is colour, as in `droplet` and `paint-bucket`, and three corners
    # are what is sharp. A drop filled from below, or in steps, was a level of water. A triangle of dots on one side was `flip-horizontal`.
    tear, corners = drop(8, 9.75, 5.25, 1, .75), [(8, .25), (16, 14.25), (0, 14.25)]
    for name, family, body, core in (('saturation', 'upright', tear, tear), ('sharpness', 'square', poly(corners, 1.5), poly(corners, 1))):
        outline, solid = dark_half(body, core)
        add(name, family, *outline, solid=solid)
    # The wheel of colours is a ring in six, and what it is a wheel of stands in it. As six thick blocks it was a lifebuoy.
    add('hue', 'disc', *plates(0, drop(8, 8.75, 2.5, 4, .5)), *[('U', 1, 0, circle_arc(8, 8, 6.25, a-18.5, a+18.5)) for a in range(-90, 270, 60)],
        pivots=[(8, 8)]*2)
    # All of it, half of it, little of it: a bar, and beside it two columns of dots, each a unit less across. The first dots end level with the bar.
    # Nine dots were `apps` at 12 px, and bars that get thinner a bar code.
    add('gradient', 'square', *plates(0, box(1.5, 1.5, 5, 14.5, 1)), *[bead(x, y, r) for x, r in ((8.5, 1.25), (12.75, .75))
        for y in (2.75, 8, 13.25)])


def picture(add):
    # Both stand in the frame of `window`, and its corners follow the look.
    frame = ('B', 0, 12, [(1, 2), (15, 2), (15, 14), (1, 14)])
    # A picture as wide as `image` with an oval window. What is dark is one mass under the wall, with corners small enough for a sharp frame and large
    # enough for a round one, and the window stands clear of the wall at every pen: one that touched it was cut flat by a thick one.
    clear = lambda half, high, r, flat: round_((8-half+r, 8, r), (8, 8+flat-high, flat), (8+half-r, 8, r), (8, 8-flat+high, flat))
    add('vignette', 'tray', frame, *steady(0, cut(box(1.5, 2.5, 14.5, 13.5, 1.5), clear(5, 4, 3, 5.5))),
        solid=(frame, ('Q', 0, 0, rail(clear(4.5, 3.5, 2.5, 5)[0], True))))
    # No two grains stand in one row or one column, and there are six, all about as far from each other: five, or any in rows, are the face of a die.
    add('film-grain', 'tray', frame, *[bead(x, y) for x, y in ((5.25, 5.5), (9.25, 5.75), (11.25, 8.25), (7, 8), (4.75, 9.75), (8.75, 10.5))])


def tools(add):
    # The stamp of `stamp` over the dashed edge of what it has not put down yet. With a dashed line under it, it was still that.
    grip = ease(join(round_((8, 3.25, 2.25), (8, 6, 1.5)), box(3.5, 5.75, 12.5, 9.75, [1.25, 1.25, .75, .75])), .5)
    place = [bend([(x, 11.5), (x, 14.25), (8+(x-8)*.55, 14.25)], [0, 1.75, 0]) for x in (2, 14)]
    ground = *place, bend([(7.25, 14.25), (8.75, 14.25)], [])
    add('clone-stamp', 'square', *ground, *shell(1, grip), pivots=[(8, 8), (8, 9.75)], solid=(*ground, *plates(1, grip)))
    # `pipette`, a little shorter and moved out of the way of the sparkle, which stands over its long side as with `pencil-sparkle`.
    x, star = 1.25, (3.75, 3.75)
    bulb, rim = shift(box(6, .25, 10, 6, [2, 2, .25, .25]), x), leaned(0, (6, 5.5), (12.5, 5.5), kind='S')
    tube, glass = [shift(round_((6+r-.25, y+r, r), (10.25-r, y+r, r), (8, 11.75, 2.25), (8, 15.5, 1), (8, 11.75, 2.25)), x)
        for y, r in ((5.5, .25), (7.25, .5))]
    gem = plates(1, sparkle(*star))
    add('pipette-sparkle', 'square', *plates(0, lean(bulb)), rim, *shell(0, lean(tube)), *gem, pivots=[(8, 8), star],
        solid=(*plates(0, lean(bulb)), rim, *plates(0, lean(glass)), *gem))


def draw(add):
    controls(add)
    light(add)
    colour(add)
    picture(add)
    tools(add)
