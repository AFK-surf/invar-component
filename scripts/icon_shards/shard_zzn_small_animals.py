"""Small animals, animals of the sea, and where they live."""
from math import asin, cos, degrees, dist, radians, sqrt

from icon_cut import almond, arc, bar, box, common, cut, disc, ease, join, pen, plates, poly, rail, round_, shell
from icon_geom import bearing, chain, circle_arc, circle_circle_intersect, line, polar, valley
from icon_parts import bead, bend, curve, steady

from icon_shards.shard_zv_animals import even, ripple, touching

SIDES = 1, -1


def between(a, b, r):
    """The hollow of radius r that lies on two rounds, on the way from the first to the second."""
    return (*valley(a[:2], a[2], b[:2], b[2], r, -1), -r)


def claw(x, y, r, start):
    """The claw of `crab`: three quarters of a ring."""
    return 'U', 0, 0, circle_arc(x, y, r, start, start+270)


def sag(corner, r, a, b, R):
    """A thread of radius R from one ray to the next, both ends at r from the corner, that hangs in towards it."""
    p, q = polar(*corner, r, a), polar(*corner, r, b)
    o = max((circle_circle_intersect(p, R, q, R, s)[0] for s in SIDES), key=lambda c: dist(c, corner))
    return 'U', 0, 0, circle_arc(*o, R, bearing(o, p), bearing(o, p)-(bearing(o, p)-bearing(o, q)) % 360)


def draw_small(add):
    # A wing ends inside the trunk and short of its middle: two fills that cross there take each other away.
    def wing(root, tip, s):
        up, down = (8.25, root-.9), (8.25, root+.9)
        a, b = [bearing(p, tip)-t*degrees(asin(1.5/dist(p, tip))) for p, t in ((up, 1), (down, -1))]
        run = chain(line(up, polar(*tip, 1.5, a-90)), circle_arc(*tip, 1.5, a-90, b+90), line(polar(*tip, 1.5, b+90), down))
        return 'F', 1, 0, run if s > 0 else [(16-x, y) for x, y in run]
    add('dragonfly', 'square', *[wing(root, tip, s) for root, tip in ((6, (12.75, 4.75)), (10.25, (12.25, 11.5))) for s in SIDES],
        pen((8, 3), (8, 14.5)), bead(8, 2.5, 1.5), pivots=[(8, 8), (8, 8)])

    # Three rolls in one skin with the seams between them. Rings that lie on each other have two walls, and slices for a solid.
    skin, head, seams = ease(join(*[disc(x, 11.25, 3) for x in (4, 7.25, 10.5)]), .5), (12.5, 6.5, 2.75), (5.625, 8.875)
    feelers = [pen((12.5+s*1.25, 4.75), (12.5+s*2, 2.25)) for s in SIDES]
    add('caterpillar', 'square', *shell(0, skin), *[pen((x, 9.5), (x, 13)) for x in seams], bead(*head), *feelers, pivots=[(8, 8)],
        solid=(*plates(0, ease(join(skin, disc(*head)), .5)), *[('G', 0, 0, [(x, 8.75), (x, 14)]) for x in seams], *feelers))


def draw_of_the_sea(add):
    # Solid, as `lizard` is: its walls met in the neck. The tail bends away from the back, or a bold pen would step out of it.
    snout, brow, belly, root = (2.75, 5.5, 1), (7.25, 3.75, 2.25), (8.25, 8, 2.75), (10, 11.5, .75)
    body = round_(snout, between(snout, brow, 1.5), brow, belly, root, between(root, belly, 1), belly, between(belly, snout, 1.75))
    add('seahorse', 'square', *plates(0, cut(body, disc(7.25, 3.75, .75))), curve(0, circle_arc(-2, 12, 12, -20, 0), circle_arc(7.75, 12, 2.25, 0, 190)),
        pivots=[(8, 8)])

    # It leans, which `star` and `flower` do not, and its arms are as wide at the tip as at the root.
    arms = [w for i in range(5) for w in ((*polar(8, 8, 5.6, 72*i-82), 1.5), (*polar(8, 8, 4.9, 72*i-46), -1.25))]
    add('starfish', 'disc', *shell(0, round_(*arms)), pivots=[(8, 8)])

    # One curl that gets thinner from the head to the tail. It has no eye: with one the curl was an open mouth.
    back = 9, 8, 6
    head, tail, belly = touching(back, 195, 1.75), touching(back, 112, 1), (9, 8.25, -2.5)
    curl = ease(cut(round_(head, back, tail, belly), *[bar(polar(*belly[:2], 3.5, a), polar(*belly[:2], 12, a)) for a in (-70, -15)]), .25)
    add('shrimp', 'square', *plates(0, curl), *[pen(tail[:2], polar(*tail[:2], 4, a)) for a in (160, 205)], curve(0, circle_arc(1.75, 5.5, 3, -90, 15)),
        pivots=[(8, 8)])

    # The claws of `crab`, larger, on a long body with a fan. Under two mitts a round body was somebody who holds them up.
    rump, fan = (8, 11.25, 1.5), (10.25, 14.25, 1)
    add('lobster', 'square', *[claw(8-s*4, 3.75, 2.25, -45+s*30) for s in SIDES], *plates(0, even((8, 8, 2), rump, between(rump, fan, .75), fan)),
        pen((4, 6), (8, 8.75), (12, 6)), pen((4, 11.75), (8, 10.5), (12, 11.75)), pivots=[(8, 8)])

    # A long round mantle with a fin on each side: straight slopes were the roof of a house. The arms are those of `jellyfish`.
    fin, hip = (12.75, 6.25, 1), (11.75, 9.75, 1)
    add('squid', 'square', *shell(0, even((8, 4, 3), fin, between(fin, hip, 1.75), hip)), *[ripple(x, 10, 14.25, part=1) for x in (5.25, 8, 10.75)],
        *[bead(8-s*1.5, 6.25) for s in SIDES], pivots=[(8, 8), (8, 10.5)])

    skull = ease(common(almond(6.5, 8, 5.75, 6), box(-1, 0, 5.75, 16, 0)), .5)
    ribs = [('U', 0, 0, circle_arc(x+4, 8, 4, 180-h, 180+h)) for x, h in ((7.5, 46), (10.5, 32))]
    add('fish-bone', 'strip', *plates(0, cut(skull, disc(3.75, 8, .75))), pen((5.5, 8), (12.75, 8)), *ribs,
        pen((14.5, 5.5), (12.75, 8), (14.5, 10.5)), pivots=[(8, 8)])


def draw_homes(add):
    # One corner of the web: a whole one was a flake of snow.
    c = 1.75, 1.75
    add('spider-web', 'square', bend([(14.25, 1.75), c, (1.75, 14.25)], [0, .25, 0]), pen(c, (12.5, 12.5)),
        *[sag(c, r, a, a+45, R) for r, R in ((7, 5.25), (11.5, 9.25)) for a in (0, 45)], pivots=[c])

    # The bird is at home. Eggs over a bowl were claws, a crown or the eyes of a frog, whole or half behind the rim, two or three of them.
    nest = [('U', 0, 0, circle_arc(8, -3, r, 90+a, 90-a)) for r, a in ((12.25, 30), (14.75, 20), (17.25, 9))]
    foot = lambda x: (x, -3+sqrt(12.25**2-(x-8)**2))
    beak = poly([(10, 3.9), (13.6, 5.5), (10, 7.1)], [.25, .75, .25])
    bird = join(common(join(disc(7, 5.25, 3.75), box(3.25, 5.25, 10.75, 12, 0)), box(0, 0, 16, 9, 0)), beak)
    add('bird-nest', 'square', curve(0, line(foot(4), (4, 5.25)), circle_arc(7, 5.25, 3, 180, 360), line((10, 5.25), foot(10))), *steady(0, beak),
        bead(7.5, 5.25), *nest, pivots=[(8, 14)], solid=(*plates(0, ease(bird, .5)), bead(7.5, 5.25), *nest))

    crown, *rolls = (8, 4.5, 3.5), (11.5, 8, 2.5), (12.75, 12.5, 2.5)
    right = [between(crown, rolls[0], .5), rolls[0], between(*rolls, .5), rolls[1]]
    domes = ease(common(disc(*crown), box(0, 0, 16, 4.75, 0)), 1), box(2, 5.5, 14, 9.5, 2), box(.75, 10.25, 15.25, 15, 2)
    add('beehive', 'square', *shell(0, even(crown, *right)), pen((5, 5.25), (11, 5.25)), pen((3.25, 9.75), (12.75, 9.75)), bead(8, 13.25, 1.5),
        pivots=[(8, 14)], solid=(*plates(0, *domes), bead(8, 12.75, 1.25)))

    # Three cells share their walls, and in one there is honey.
    m, side = (8, 8.875), 3.125/cos(radians(30))
    reach = side+.75/cos(radians(30))
    ring = [p for t in (30, 150, 270) for p in (*[polar(*polar(*m, side, t), reach, t+a) for a in (-60, 0, 60)], polar(*m, reach, t+60))]
    cells = [('B', 0, 4, [polar(*polar(*m, 3.75/cos(radians(30)), t), 3.25/cos(radians(30)), 30+60*i) for i in range(6)]) for t in (30, 150, 270)]
    drop = lambda y: round_((8, y-1.5, .5), (8, y, 1.25))
    add('honeycomb', 'square', ('B', 0, 4, ring), *[pen(m, polar(*m, side, t)) for t in (90, 210, 330)], *plates(0, drop(5.625)), pivots=[(8, 8)],
        solid=(*cells, *[('Q', 0, 0, rail(loop, True)) for loop in drop(5.125)]))

    fish = ease(join(ease(almond(7.125, 8.75, 3, 3.5), .5), poly([(9.25, 8.75), (11.75, 6.875), (11.75, 10.625)], [.25, .5, .5])), .25)
    add('fishbowl', 'square', ('F', 0, 0, circle_arc(8, 8.25, 6, -53, 233)), pen((3.5, 3.25), (12.5, 3.25)), *plates(0, fish), pivots=[(8, 8)])

    # The ends point up, where those of `magnet` point down.
    add('horseshoe', 'square', *plates(0, cut(arc(8, 8, 5.25, -50, 230, 3.5), *[disc(*polar(8, 8, 5.25, a), .75) for a in (-12, 52, 128, 192)])),
        pivots=[(8, 8)])


def draw(add):
    draw_small(add)
    draw_of_the_sea(add)
    draw_homes(add)
