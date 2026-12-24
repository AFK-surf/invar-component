"""Far off in space, on the land, and three more skies."""
from math import atan2, degrees, sqrt

from icon_cut import HALO, PEN, apart, box, common, cut, disc, ease, grow, pen, plates, poly, rail, rails, ribbon, shell, solid, trim
from icon_geom import chain, circle_arc, line, polar, spin
from icon_parts import bead, behind, bend, cloud, moored, sickle, steady, wisp
from icon_shards.shard_e_world import swell


def stream(r, turn, end, sweep):
    """Light on its way into a black hole: level at first, and in one small bend on to the ring of radius r, round it by `sweep` degrees."""
    out = sqrt((r+turn)**2-turn**2)
    a = degrees(atan2(turn, out))
    return chain(line((8-end, 8), (8-out, 8)), circle_arc(8-out, 8-turn, turn, 90, a), circle_arc(8, 8, r, 180+a, 180+a+sweep))


def space(add):
    # It is seen from the side, so it leans and is flat, and its arms run far out. Round, with arms as long as these, it was `refresh`, and
    # with the arms drawn in it was an eye. An arm winds in through three circles, each about half of the last: from the widest to the
    # smallest at once, it had a shoulder.
    wide = 8.5, 13.25
    mid = polar(*wide, 4, 255)
    arm = chain(circle_arc(*wide, 9, 205, 255), circle_arc(*mid, 5, 255, 305), circle_arc(*polar(*mid, 2.5, 305), 2.5, 305, 375))
    add('galaxy', 'square', *[('U', 0, 0, spin(arm, a)) for a in (-30, 150)], bead(8, 8, 1.5), pivots=[(8, 8)])

    # The stone is in its own fire, which goes round it in front. `comet` is a ring with three loose tails.
    fire = chain(line((3.75, 4.5), (3.75, 11)), circle_arc(8, 11, 4.25, 180, 0), line((12.25, 11), (12.25, 6.5)))
    add('meteor', 'square', ('U', 0, 0, spin(fire, 45)), bead(*spin([(8, 11)], 45)[0], 2), ('U', 1, 0, spin(line((8, 7.25), (8, 1.5)), 45)),
        pivots=[(8, 8), spin([(8, 9)], 45)[0]])

    # The sun is whole, and there is one orbit for both planets. Two orbits in a corner of the square were `rss`, and whole ones `podcast`.
    planets = [(polar(8, 8, 6.25, a), r) for a, r in ((-50, 1.75), (150, 1.25))]
    way = [circle_arc(8, 8, 6.25, 0, 360)]
    for at, r in planets:
        way = [left for run in way for left in trim(run, disc(*at, r+HALO))]
    add('solar-system', 'square', bead(8, 8, 2.5), *rails(0, way), *[bead(*at, r) for at, r in planets], pivots=[(8, 8)])

    # The plough, that everybody finds. Where its handle meets the bowl there is only a bend: the star there is the faintest in the sky, too.
    # Any smaller, the stars are beads on a wire.
    stars = (13.75, 2.5, 1.5), (10, 3.75, 1.5), (2.75, 6.25, 2), (3.75, 12.75, 1.5), (10.75, 12.75, 2)
    (tip, bow, *bowl), joint = [star[:2] for star in stars], (8.75, 7.5)
    add('constellation', 'square', pen(tip, bow, joint, *bowl, joint), *[bead(*star, i) for i, star in enumerate(stars, 1)],
        pivots=[(8, 8), tip, bow, *bowl])

    # Its dark is whole. The light comes from both sides and is bent round it: a ring with two straight ends was `target` and `solar-system`.
    add('black-hole', 'square', bead(8, 8, 2.5), *[('U', 0, 0, spin(stream(4.5, 1.5, 6.75, 125), a)) for a in (-20, 160)], pivots=[(8, 8)])

    # The glass is dark and lies free on the front. The collar is a body: as a line under the ball it was the foot of `webcam`. The ball comes
    # down on it at more than 45 degrees, or there is a needle of white on either side.
    ball, collar, glass = disc(8, 7.25, 6.5), box(2.75, 11.25, 13.25, 14.25, 1.25), box(4.75, 4.75, 11.25, 9.25, 2.25)
    add('astronaut-helmet', 'square', *rails(0, moored(ball, collar)), *plates(0, collar, glass),
        solid=plates(0, collar, ease(cut(ball, glass, box(-1, 10.25, 17, 17, 0)), .75)))

    # A flat deck with what stands on it: the panel that leans to the sun, and the camera on its mast. With a hull and no panel it was a tank.
    deck, mast = pen((2.75, 9.75), (13.25, 9.75)), pen((11.75, 3), (11.75, 9.75))
    panel, post = pen((1.75, 4), (7.75, 5.5)), pen((4.75, 5), (4.75, 9.75))
    add('space-rover', 'square', deck, mast, panel, post, *plates(0, box(9.5, 1, 14.5, 4.25, 1.25)), *[bead(x, 13.25, 1.75) for x in (3, 8, 13)])


def dune(top, wind, rise, lee, fall):
    """The body of a dune with its crest at `top`: a wide circle up the wind side, that still rises by so many degrees there, and a hollow one
    down the lee, that begins to fall by so many."""
    up, down = polar(*top, wind, 90-rise), polar(*top, lee, fall-90)
    return ease(cut(common(disc(*up, wind), box(-9, -9, down[0], 15, 0)), disc(*down, lee)), 1)


def land(add):
    # The cliff stands on the ground, and the wave begins at its foot: over a whole wave it was a block on a shelf. Only the outer water bends:
    # three lines round one corner were a rainbow, and two were `cast`.
    cliff = box(1, 4.75, 5, 15, [.5, 1.5, .5, .5])
    add('waterfall', 'square', *plates(0, cliff), *rails(0, trim(swell(12.75), grow(cliff, HALO))),
        bend([(1.75, 2.25), (12.75, 2.25), (12.75, 10)], [0, 3.5, 0], 1), pen((8.75, 5.75), (8.75, 10), part=2),
        pivots=[(8, 8), (1.75, 2.25), (8.75, 2.25)])

    # What is seen is the smaller part: a dark tip on the sea, and the ice under it in the pen, deepest on the other side. With the tip over the
    # middle it was a hat on a face, and in one wall down to the foot a pear. The solid has the sea only beside the tip, or that is a hat too.
    tip = lambda foot, r: poly([(6.07-.64*foot, foot), (5.75, .5), (5.34+.82*foot, foot)], [r, 1, r])
    ice = poly([(2.5, 2), (1.25, 9), (4.25, 13), (9.75, 15.25), (14.25, 10), (12.75, 2)], [0, 1.25, 1.25, 1.25, 1.25, 0])
    sea, air = line((1.75, 5.25), (14.25, 5.25)), box(-1, -1, 17, 5.25, 0)
    add('iceberg', 'square', *plates(0, tip(5.25, .25)), ('U', 0, 0, sea), *rails(0, trim(rail(grow(ice, -PEN/2)[0], True), air)),
        solid=(*plates(0, tip(6, .5), ease(cut(ice, box(-1, -1, 17, 7, 0)), .5)), *rails(0, trim(sea, grow(tip(6, .5), HALO)))))

    # A dune is known by its crest, that winds down to the sand between the light and the shadow. The shadow is a mass and not a second line, which
    # ran beside the wall. The sun stands clear of a closed body: over an open line it is a head, and the dune a runner.
    body, sun, crest = dune((9, 7), 13, 14, 30, 60), bead(3.75, 4, 1.75), wisp(9, 10.75, r=2.75, a=62)[3]
    foot, top = crest[0], crest[-1]
    east = solid(chain(crest, line(top, (20, top[1])), line((20, top[1]), (20, foot[1])), line((20, foot[1]), foot), closed=True))
    add('dunes', 'square', *shell(0, body), *steady(0, ease(common(grow(body, -.5), east))), sun,
        solid=(*plates(0, *apart(ease(cut(body, ribbon(crest))))), sun))

    # The pole goes on for the mouth of the sock, as that of `flag` does for its cloth, and the sock is fast to it: a wave runs from there to its loose end.
    stripe = lambda x: ('G', 1, 0, [(x, 2.5+.14*(x-2)), (x, 9.5-.18*(x-2))])
    add('windsock', 'square', ('A', 0, 0, [(2, 14.25), (2, 3.75)]), ('B', 1, 6, [(2, 1.75), (14.5, 3.5), (14.5, 8), (2, 10.25)]),
        stripe(6.25), stripe(10.25), pivots=[(2.75, 14.25), (2.75, 6)])


def skies(add):
    # Cloud, sun and rays of `cloud-sun-rain`, cloud and moon of `cloud-moon-rain`, and in the place of their two drops two flakes of
    # `cloud-snow`, one lower than the other as there: side by side they were wheels.
    low, moon = cloud((3.25, 8.75, 2.25), (6.25, 7.5, 3), (9.5, 8.75, 2.25)), sickle(12.5, 3.25, 2.75, 2.5, 2.25)
    sun, glow = disc(9.75, 5.25, 3), [pen(polar(9.75, 5.25, 4.75, a), polar(9.75, 5.25, 5, a)) for a in (-55, -5)]
    flakes, source = [bead(4.5, 13, 1, 1), bead(8, 14, 1, 2)], [(6.5, 8), (4.5, 10.25), (8, 10.25)]
    add('cloud-sun-snow', 'square', *shell(0, low), *rails(0, moored(sun, low)), *glow, *flakes, pivots=source,
        solid=(*plates(0, low, *behind(sun, low)), *glow, *flakes))
    add('cloud-moon-snow', 'square', *plates(0, moon), *shell(0, low), *flakes, pivots=source, solid=(*plates(0, moon, low), *flakes))

    # Cloud and bolt of `cloud-sun-lightning`. That cloud is wider, so the moon stands a quarter further out.
    low, moon = cloud((3.5, 8.75, 2.5), (6.75, 7.25, 3.25), (10.25, 8.75, 2.5)), sickle(12.75, 3, 2.75, 2.5, 2.25)
    bolt = pen((7.25, 9), (5.5, 12), (8, 12), (6.75, 14.25), part=1)
    mouth = grow(poly([(7.25, 9), (1.75, 18.5), (10.25, 18.5)], 0), PEN/2)
    add('cloud-moon-lightning', 'square', *plates(0, moon), *rails(0, trim(rail(grow(low, -PEN/2)[0], True), grow(mouth, HALO))), bolt,
        pivots=[(6.5, 8), (6.75, 11.5)], solid=(*plates(0, moon, ease(cut(low, grow(mouth)), .5)), bolt), soft=(0,))


def draw(add):
    space(add)
    land(add)
    skies(add)
