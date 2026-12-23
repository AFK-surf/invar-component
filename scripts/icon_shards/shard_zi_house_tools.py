"""What stands in a house and lies in a box of tools."""
from math import degrees, dist, sqrt

from icon_bodies import RING, SHIELD, carved, padlock
from icon_cut import AIR, apart, bar, box, cut, disc, ease, grow, join, mirror, pen, plates, poly, rails, ribbon, round_, shell, solid, turn
from icon_geom import belt, circle_arc, circle_circle_intersect, circle_line_tangent, fillet_chain, gear_from_circles, line, polar, spin, valley
from icon_parts import bend, curve, drop, engraved, half_down, wisp, yielding


def cog(x, y, teeth, reach, turned):
    """A small gear. Its teeth are as deep and as wide at every size, or two of them would not mesh."""
    return solid(spin(gear_from_circles(x, y, teeth, reach, reach-1, .5, .75), turned, (x, y)))


def spanner(x, y, head, grip, long, jaw, deep, tip=.75, neck=1.5):
    """The one line of `wrench` in another size: its head at (x, y), its jaw to the upper right, its grip to the lower left."""
    side = sqrt((head-tip)**2-(jaw+tip)**2), jaw+tip
    fork = -sqrt((head+neck)**2-(grip+neck)**2)
    wheels = [(0, 0, head), (fork, grip+neck, -neck), (-long, 0, grip), (fork, -grip-neck, -neck), (0, 0, head),
              (side[0], -side[1], tip), (deep, 0, -jaw), (*side, tip)]
    return solid(belt(*[(x+(u+v)*sqrt(.5), y+(v-u)*sqrt(.5), r) for u, v, r in wheels]))


def small_love(x, y, r=1.25, side=8, tip=.75):
    """`heart` at a third of its size, its lobes at height y: each side is one large circle, as there. With straight sides it is an arrow head
    under the light pen."""
    left, right, foot = (x-r+.125, y, r), (x+r-.125, y, r), (x, y+2.4*r-tip, tip)
    flank, _ = min((circle_circle_intersect(right[:2], side-r, foot[:2], side-tip, s) for s in (1, -1)), key=lambda p: p[0][0])
    return solid(belt(left, (*valley(left[:2], r, right[:2], r, .25, -1), -.25), right, (*flank, side), foot, (2*x-flank[0], flank[1], side)))


# The front of `washing-machine` and what is on its panel: the machines of a kitchen are one row.
# In the solid the panel lies half a unit higher, as it does there.
FRONT, PANEL = box(1.5, 1, 14.5, 15, 2), lambda y=4.25: [bar((4.25, y), (6.25, y)), disc(11, y, .75)]
GROUND, CEILING = pen((1.75, 14.25), (14.25, 14.25)), pen((1.75, 1.75), (14.25, 1.75))


def jet(x, y, way, r, near, far):
    """Water thrown from (x, y): it leaves in the direction `way`, bends down on one circle to its own side, and is seen from
    `near` to `far` units on its way."""
    side = 1 if way > -90 else -1
    begin = way-side*90
    return circle_arc(*polar(x, y, r, way+side*90), r, begin+side*degrees(near/r), begin+side*degrees(far/r))


def machines(add):
    # A glass and not a plate: a round plate is the door of the washing machine. Over it the long handle of the door, for the two knobs of
    # the others make a face with a glass, and a band across makes a calendar.
    glass = ease(join(half_down(8, 6.5, 2.75), box(7.25, 9, 8.75, 11.5, 0), box(5.75, 10.5, 10.25, 12, .75)), .25)
    handle = lambda y: bar((5, y), (11, y))
    add('dishwasher', 'square', *shell(0, FRONT), *plates(0, handle(4.25)), *plates(1, glass), pivots=[(8, 8), (8, 9.25)],
        solid=(*plates(0, cut(FRONT, handle(3.75), glass)), *plates(1)))
    # The air of `seat-heated`, as far off the panel as off the foot. If it swings less it is two lumps at 12 px, and if more a pair of dollars.
    warm = [wisp(x, 9.25) for x in (6, 10)]
    add('dryer', 'square', *shell(0, FRONT), *plates(0, *PANEL()), *carved(warm), pivots=[(8, 8), (8, 9.25)],
        solid=(*plates(0, cut(FRONT, *PANEL(3.75), *[ribbon(w[3]) for w in warm])), *plates(1)))
    # Two sizes of burner across from each other: four alike are a die. As rings they are pinholes at 12 px.
    hob, fires = box(1.5, 1.5, 14.5, 14.5, 3), [disc(x, y, r) for x, y, r in ((6, 6, 2), (10, 10, 2), (10.75, 5.25, 1.25), (5.25, 10.75, 1.25))]
    add('cooktop', 'square', *shell(0, hob), *plates(1, *fires), pivots=[(8, 8)], solid=(*plates(0, cut(hob, *fires)), *plates(1)))
    # From above: the bumper across the front of the disc, and the button on top.
    body, button = disc(8, 8, 7), disc(8, 10, 1.25)
    add('robot-vacuum', 'disc', *shell(0, body), pen((2.5, 6), (13.5, 6)), *plates(0, button), pivots=[(8, 8)],
        solid=plates(0, cut(body, bar((3, 6), (13, 6)), button)))


def lights(add):
    # The blades hang a little, and are wider at their ends: level and even they are the foot of a lamp. The ceiling is that of `pendant-lamp`,
    # for under a short plate the blades are a propeller.
    blade = round_((2.75, 11.75, 1.75), (7, 10, .75))
    blades = ease(join(disc(8, 10, 2), blade, mirror(blade)), .5)
    add('ceiling-fan', 'square', CEILING, pen((8, 2), (8, 9.75)), *plates(1, blades), pivots=[(8, 1.75), (8, 10)])
    # The lamp of the table with a smaller shade on a longer pole.
    shade, pole = poly([(6, 1), (10, 1), (12.25, 6.5), (3.75, 6.5)], .75), (pen((8, 6.25), (8, 14.25)), pen((5.25, 14.25), (10.75, 14.25)))
    add('floor-lamp', 'narrow', *shell(1, shade), *pole, pivots=[(8, 14), (8, 6)], solid=(*plates(1, shade), *pole))
    # Three globes on arms that come down. Candles on arms that go up are a trident, or under a ceiling an anchor.
    arms = bend([(3, 9.5), (3, 5.5), (13, 5.5), (13, 9.5)], [0, 3, 3, 0], 1)
    globes = [disc(x, y, 1.75) for x, y in ((3, 10.25), (13, 10.25), (8, 12.75))]
    add('chandelier', 'square', CEILING, pen((8, 1.75), (8, 12), part=1), arms, *plates(1, *globes), pivots=[(8, 1.75), (8, 1.75)])


def openings(add):
    # The box and the cord of `blinds`, and one cloth for its slats. In a window with a pull on its hem it is a keyhole, without one `house-window`.
    roll, cord = box(1, 1, 15, 4, .75), (pen((13.5, 3.5), (13.5, 9.75)), *plates(0, disc(13.5, 11, 1.5)))
    add('roller-shade', 'square', *plates(0, roll), *cord, bend([(2.5, 3.5), (2.5, 12.25), (10.25, 12.25), (10.25, 3.5)], [0, .75, .75, 0], 1),
        pivots=[(8, 2), (6.375, 4)], solid=(*plates(0, roll), *cord, *plates(1, box(1.75, 5, 11, 13, [.25, .25, .75, .75]))),
        body=plates(1, box(2.5, 3, 10.25, 12.25, [0, 0, .75, .75])))
    # `garage` with its first slat alone.
    gable, bay = poly([(8, 1), (15, 4.5), (15, 15), (1, 15), (1, 4.5)], [.75, 1, .75, .75, 1]), box(4, 6.75, 12, 17, [.5, .5, 0, 0])
    add('garage-open', 'square', ('A', 0, 4, [(1, 14.25), (1, 4.5), (8, 1), (15, 4.5), (15, 14.25)]), *plates(1, bar((4.5, 8.25), (11.5, 8.25))),
        solid=(*plates(0, ease(cut(gable, bay))), *plates(1, box(5, 7.75, 11, 9.5, .25))),
        body=plates(0, ease(cut(poly([(1, 14.25), (1, 4.5), (8, 1), (15, 4.5), (15, 14.25)], [0, 1, .75, 1, 0]), box(4.5, 8.25, 11.5, 17, 0)))))
    # Two wings that meet under one arch, between posts that stand higher. More bars are a cage, and posts as broad as those of `fence` run into
    # the arch and make a black slab of each side. The arch is flat, or it leaves a needle of white beside each post.
    posts = [pen((x, 1.75), (x, 14.25)) for x in (1.75, 14.25)]
    add('gate', 'square', *posts, curve(0, circle_arc(8, 11.25, 8, 219, 321)), pen((8, 3.25), (8, 13.75)), pen((1.75, 11.25), (14.25, 11.25)))


def water(add):
    # Every jet lies on the way it takes from the head, and comes out where its line begins: nearer the head the four are one knot.
    # Straight ones are the rays of `siren`, and a loop to each side is `fountain`.
    head = poly([(5.5, 9.5), (10.5, 9.5), (9.25, 11.5), (9.25, 14.75), (6.75, 14.75), (6.75, 11.5)], [.75, .75, .5, .25, .25, .5])
    spray = [curve(i, jet(8, 9.5, way, *more)) for i, a, *more in ((1, 76, 10, 3.25, 8), (2, 44, 4.5, 3.5, 6.75)) for way in (-a, a-180)]
    add('sprinkler', 'square', GROUND, *plates(0, head), *spray, pivots=[(8, 14), (8, 6.25), (8, 7)])
    # Its plate on the wall, its deep body and its long mouth part it from `faucet`, whose handle it has: a wheel on a neck was a head.
    tap = poly([(1.5, 5.25), (14, 5.25), (14, 15), (9, 15), (9, 10.75), (1.5, 10.75)], [.25, 5.25, .5, .5, .75, .25])
    fixed = pen((1.75, 4.25), (1.75, 11.75)), pen((7, 1.75), (7, 6)), pen((4, 1.75), (10, 1.75))
    add('spigot', 'square', *fixed, *shell(0, tap), solid=(*fixed, *plates(0, tap)))
    # The collars of `water-leak` on a bend. Without a drop, which says that something is wrong.
    collars = box(1, 1.5, 3.5, 8, .75), box(8, 12.5, 14.5, 15, .75)
    walls = [bend([(3, y), (x, y), (x, 13)], [0, r, 0]) for x, y, r in ((13, 3, 6), (9.5, 6.5, 2.5))]
    elbow = cut(box(4.5, 2.25, 13.75, 11.5, [.25, 6.75, .25, .25]), box(0, 7.25, 8.75, 16, [0, 1.75, 0, 0]))
    add('pipe', 'square', *plates(0, *collars), *walls, solid=plates(0, *collars, ease(elbow)), soft=True)


def air(add):
    # Seen from the side it blows to: air that falls out of a wide grille is `air-conditioner`. The air is that of `dryer`, laid
    # down and bent a little more: here it is shorter, and with less of a bend three dashes.
    grille, gaps = box(1, 1.5, 7.5, 14.5, 1.75), (5.75, 10.25)
    breath = [('U', i, 0, spin(wisp(11.75, y, i, 1.5, 55)[3], 90, (11.75, y))) for i, y in enumerate((3.5, 8, 12.5), 1)]
    add('air-vent', 'square', *shell(0, grille), *[('G', 0, 0, [(1.75, y), (6.75, y)]) for y in gaps], *breath,
        pivots=[(4.25, 8), *[(7, y) for y in (3.5, 8, 12.5)]])
    # The tank of `humidifier`. There the drop is inside and mist goes out, here the drop goes in.
    tank, slot = box(1, 6.25, 15, 15, [3, 3, 1.5, 1.5]), bar((4.25, 10.75), (11.75, 10.75))
    add('dehumidifier', 'square', *shell(0, tank), *plates(0, slot), *plates(1, drop(8, 3.5, 1.75, 1)), pivots=[(8, 15), (8, 1)],
        solid=(*plates(0, cut(tank, slot)), *plates(1, drop(8, 3.5, 1.75, 1))))


def draw_house(add):
    chest = box(2.25, 1, 13.75, 15, 2)
    pulls = [pen((6.75, y), (9.25, y)) for y in (4.75, 11.25)]
    add('filing-cabinet', 'upright', *shell(0, chest), pen((3, 8), (13, 8)), *pulls, solid=plates(0, *engraved(chest, pen((0, 8), (16, 8)), *pulls)))
    # The drawers go down as far as the leg does. Higher up they are a box under a table.
    top, leg = pen((1.75, 3.75), (14.25, 3.75)), pen((2.75, 3.75), (2.75, 13.25))
    drawers = ('A', 0, 6, [(14, 4), (14, 14), (6.5, 14), (6.5, 4)])
    add('desk', 'square', top, leg, drawers, pen((7.625, 8.5), (12.875, 8.5)),
        solid=(top, leg, *plates(0, box(6.5, 5.5, 14, 8.75), box(6.5, 9.75, 14, 14, [.25, .25, 1.5, 1.5]))))

    # The corners of `book`, seen from the front: round at the spine, square where it opens. The spine is a mass: as a line beside the wall
    # it was the side bar of a window. The title stands in the middle of the cover, and in the solid that begins a little later.
    book, spine = box(2.25, 1, 13.75, 15, [2.25, .75, .75, 2.25]), box(2.25, 1, 5.5, 15, [2.25, .25, .25, 2.25])
    title = lambda x: pen((x-1.25, 4.75), (x+1.25, 4.75))
    add('book-closed', 'upright', *shell(0, book), *plates(0, spine), title(8.875),
        solid=plates(0, *engraved(book, pen((5.5, -1), (5.5, 17)), title(9.875))))
    # Two pages in a shallow V, a picture at the head of one and two lines on the other. `newspaper` lies flat, `book-open` is empty. A
    # picture as high as its page closed the page up at 12 px.
    spread = poly([(1, 2.5), (8, 4), (15, 2.5), (15, 13), (8, 14.5), (1, 13)], [1.25, .5, 1.25, 1.25, .5, 1.25])
    photo = poly([(3.5, 5.75), (6.25, 6.375), (6.25, 9.875), (3.5, 9.25)], .5)
    rows = [pen((10.375, y), (11.875, y-.3)) for y in (7.25, 10.25)]
    add('magazine', 'square', *shell(0, spread), pen((8, 4.5), (8, 14)), *plates(0, photo), *rows,
        solid=plates(0, *engraved(cut(spread, photo), pen((8, 0), (8, 16)), *rows)))
    # Its cover stands open towards the eye, so it is seen narrower, and its edges fall to the fold it turns on. Its line ends on the two
    # round corners of the page there, at the foot on a tangent, so the foot of the fold is one round corner at every pen.
    page = fillet_chain([(5.75, 4.25), (14.25, 2.625), (14.25, 12.125), (5.75, 13.75)], [.25, 1.25, 1.25, .25], True)
    head, foot = (5.807, 4.298), circle_line_tangent((6, 13.448), .25, (1.75, 11.75), -1)
    cover, love = bend([foot, (1.75, 11.75), (1.75, 2.25), head], [0, .75, .75, 0], 1), small_love(10, 7.25)
    add('greeting-card', 'square', ('U', 0, 0, page), *plates(0, love), cover, pivots=[(8, 8), (5.75, 9)],
        solid=(*plates(0, cut(poly([(6.25, 3.375), (15, 1.75), (15, 12.75), (6.25, 14.375)], [.25, 2, 2, .25]), love)),
               *plates(1, poly([(1, 1), (5.25, 3.125), (5.25, 14.375), (1, 12.25)], [1.25, .25, .25, 1.25]))))

    # Ring and teeth are one mass at both fills. Drawn with the pen along their edge the teeth are the leaves of a flower.
    large, little = (5.75, 10.25), (11.75, 4.25)
    wheels = cog(*large, 8, 4.75, 0), cog(*little, 5, 3.25, -27)
    add('gears', 'square', *plates(0, cut(wheels[0], disc(*large, 2.25))), *plates(1, cut(wheels[1], disc(*little, 1))), pivots=[large, little],
        solid=(*plates(0, cut(wheels[0], disc(*large, 1.5))), *plates(1, cut(wheels[1], disc(*little, 1)))))

    # The spanner lies in front and the driver runs on behind it.
    key, haft = spanner(11.25, 4.75, 3.75, 2, 11.5, 1.5, 1.75), turn(box(6.25, 12, 9.75, 16.75, 1), -45)
    shank, blade = ('L', 0, 0, spin([(8, 1.5), (8, 3.75)], -45)), turn(poly([(6.5, -.75), (9.5, -.75), (10, 2), (6, 2)], .5), -45)
    add('wrench-screwdriver', 'square', *shell(0, key), shank, *plates(0, haft, blade), solid=(*plates(0, key, haft), shank, *plates(0, blade)))
    can = poly([(1, 15), (3.5, 7.5), (9.5, 7.5), (12, 15)], [1.75, 1.5, 1.5, 1.75])
    spout = bend([(6.5, 8), (6.5, 4.75), (13.25, 1.75)], [0, 2.5, 0])
    bead = plates(1, drop(13.25, 8.25, 1.5, 5))
    add('oil-can', 'square', *shell(0, can), spout, *bead, pivots=[(8, 8), (13.25, 2.5)], solid=(*plates(0, can), spout, *bead))

    flare = solid(belt((6.75, 4.75, .75), (7.5, -4, -8), (14.25, 1.75, .75), (14.25, 9.25, .75), (7.5, 15, -8), (6.75, 6.25, .75)))
    tube = curve(0, line((6.75, 5.5), (5, 5.5)), circle_arc(5, 8.75, 3.25, 270, 90), line((5, 12), (7, 12)))
    ball = plates(1, disc(9.5, 12, 2.75))
    add('horn', 'square', *shell(0, flare), tube, *ball, pivots=[(8, 8), (6.75, 12)], solid=(*plates(0, flare), tube, *ball))
    # The poles cross at the middle of the square and stand wide, so the cross is seen first and there is white in the cloth. They look out
    # over the cloth, which hangs a little: square on its pole and flush with its end it is a paddle.
    top, foot = (5, 1.75), (10.75, 14.25)
    u, v = (foot[0]-top[0])/dist(top, foot), (foot[1]-top[1])/dist(top, foot)
    down = lambda side, *spots: [(8+side*(top[0]-8+u*along-v*out), top[1]+v*along+u*out) for along, out in spots]
    hems = [bend(down(side, (1.25, 0), (.5, 4), (4.5, 4), (5.25, 0)), [0, .25, .25, 0]) for side in (1, -1)]
    # The cloth starts a hair past the axis of its pole: under the light pen it draws in, and must not leave the pole.
    cloth = poly(down(1, (.5, -.1), (6, -.1), (5, 4.75), (-.5, 4.75))[::-1], [1, 1, .25, .25])
    poles = [pen((8+side*(top[0]-8), top[1]), (8+side*(foot[0]-8), foot[1])) for side in (1, -1)]
    add('flags-crossed', 'square', *poles, *hems, solid=(*poles, *plates(0, cloth, mirror(cloth))))

    # A case that stands on its plinth. The hands are those of `clock`.
    walls = curve(0, line((3, 14), (3, 6.75)), circle_arc(8, 6.75, 5, 180, 360), line((13, 6.75), (13, 14)))
    plinth, hands = pen((1.75, 14.25), (14.25, 14.25)), [('G', 1, 0, [(8, 7.75), (9.95, 8.875)]), ('G', 2, 0, [(8, 7.75), (8, 4.5)])]
    add('desk-clock', 'square', walls, plinth, *hands, pivots=[(8, 7.75)]*3,
        solid=(*plates(0, box(2.25, 1, 13.75, 12.5, [5.75, 5.75, .25, .25])), plinth, *hands))
    # The hand is that of `gauge`.
    needle = ('G', 1, 0, [(8, 8), (10.25, 5.75)]), ('K', 1, 0, [(8, 8), (1.5, 0)])
    marks, slots = [[pen(polar(8, 8, r, a), polar(8, 8, s, a)) for a in (180, 270, 0)] for r, s in ((5.5, 4.5), (5.25, 4.5))]
    add('barometer', 'disc', RING, *marks, *needle, pivots=[(8, 8)]*2,
        solid=(*plates(0, *engraved(disc(8, 8, 7), *slots)), *needle))
    # There is no room for the padlock inside: its bow runs into the crest. The wall goes round the bow as that of `monitor-lock` does.
    lock, room = padlock(11.5, 11), box(8.5, 6.75, 20, 20, 3.25)
    add('shield-lock', 'upright', *rails(0, yielding(SHIELD.shape(), room)), *lock, pivots=[(8, 8), (11.5, 11)],
        solid=(*plates(0, ease(cut(SHIELD.shape(), grow(room)), .5)), *lock))

    # `jacket` made longer: its sleeves are cut slanting and end higher, and the skirt widens below them to the hem. Without the neck bar the
    # shoulders are two humps. In the solid the gap of the arm opens at the cuff.
    half = [(5, 1.75), (2.75, 3), (1.75, 10.25), (4.5, 10.25), (3.25, 14.25)]
    coat = 'U', 0, 0, fillet_chain([*half, *[(16-x, y) for x, y in half[::-1]]], [.5, 1.75, .75, .25, .75, .75, .25, .75, 1.75, .5], True)
    seams = [curve(0, line(p, q)) for p, q in (((8, 7.5), (8, 14.25)), ((4.85, 8.5), (4.5, 10.25)), ((11.15, 8.5), (11.5, 10.25)))]
    cloth = poly([(4.25, 1.4), (7.5, 7.6), (7.5, 15), (2.25, 15), (4.75, 11), (.9, 11), (2.1, 2.5)], [.5, .5, .25, .75, 0, 1, 2.25])
    cloth = ease(cut(cloth, bar((5, 7.75), (4.3, 11.25), AIR)), .5)
    add('coat', 'square', coat, bend([(5, 1.75), (8, 7.5), (11, 1.75)], .5), *seams,
        solid=plates(0, *apart(cloth), *apart(mirror(cloth)), poly([(5.25, 1), (10.75, 1), (8, 6.5)], .5)))


def draw_tools(add):
    machines(add)
    lights(add)
    openings(add)
    water(add)
    air(add)


def draw(add):
    draw_house(add)
    draw_tools(add)
