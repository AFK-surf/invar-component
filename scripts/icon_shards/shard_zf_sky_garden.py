"""Weather, the moon and the earth, plants and animals."""
from math import asin, degrees, radians, sqrt

from icon_bodies import CORNER, cross, hours, sparkle
from icon_cut import (
    HALO, PEN, almond, apart, area, bar, box, common, cut, disc, ease, grow, join, mirror, pen, plates, poly, rail, rails, round_, shell, trim, turn)
from icon_geom import arrowhead, chain, circle_arc, line, polar, round_arrow, spin, valley
from icon_parts import along, bead, behind, bend, cloud, curve, drop, gust, lean, leaned, mercury, moored, sickle, steady, tube

# The sky of `cloud-rain`, and a lower one where what falls needs the room.
SKY, LOW = cloud((4, 6.5, 3), (8, 5, 4), (12, 6.5, 3)), cloud((3.75, 5.75, 2.75), (8, 4.75, 3.75), (12.25, 5.75, 2.75))
# The bolt of `cloud-lightning` and the notch it stands in when the cloud is a plate.
BOLT, NOTCH = [(9.25, 6.25), (5, 11), (7.75, 11), (6.75, 15.25), (11, 9.75), (8.25, 9.75)], [(9.25, 6.25), (2.75, 13), (12.75, 13)]


def fall(x, top, foot, part):
    """A line of rain with the slant of `cloud-rain`; `x` is its middle."""
    lean = (foot-top)/5
    return pen((x+lean, top), (x-lean, foot), part=part)


def source(x, top, foot, y):
    """Where such a line comes from: the point of its own way that lies on the line of the cloud."""
    return x+(foot-top)/5+(top-y)*.4, y


def bolted(sky, x=8, y=10.75, k=1., tip=.5):
    """A cloud and the bolt that comes out of it, its middle at (x, y): the bolt, the line of the cloud, and its plate."""
    at = lambda pts: [(x+k*(u-8), y+k*(v-10.75)) for u, v in pts]
    bolt, notch = poly(at(BOLT), [tip, .5, tip, .5, .5, tip]), poly(at(NOTCH), .5)
    return bolt, rails(0, trim(rail(grow(sky, -PEN/2)[0], True), grow(bolt, HALO))), plates(0, ease(cut(sky, grow(notch)), .5))


def flake(x, y, part=0, r=2.875):
    """The small mark of cold: the arms of `snowflake` without their barbs, which close it at this size."""
    return [pen(polar(x, y, r, a), polar(x, y, r, a+180), part=part) for a in (30, 90, 150)]


BALL = disc(8, 8, 7)


def phase(add, name, lit, east):
    """What is lit is the body and has a wall. What is dark is only felt: three of the eight dashes of `backlog` stand for its limb."""
    limb = [('E', 0, 0, [(8, 8), (7, 7), (radians(45*q+180*east)-.125, .25)]) for q in (-1, 0, 1)]
    lit = lit if east else mirror(lit)
    add(name, 'disc', *shell(0, lit), *limb, pivots=[(8, 8)], solid=(*plates(0, lit), *limb))


def earth(add, name, *lands):
    """Land is a mass that runs half a unit under the rim. In the solid it is cut out, and the rim goes on round it."""
    seen = lambda r: [ease(common(land, disc(8, 8, r)), .25) for land in lands]
    add(name, 'disc', *shell(0, BALL), *steady(0, *seen(6.5)), pivots=[(8, 8)], solid=plates(0, cut(BALL, sum(seen(5.5), []))))


def moons(add):
    # Ink is light, as it is in `moon-filled`. A ring with one half dark was `contrast`, and one with a half inside it `status-busy`.
    # The edge of the light runs from pole to pole, and the four widths of the row (5, 7, 9.75 and 14) lie far enough apart for 12 px.
    crescent = ease(cut(BALL, disc(8-sqrt(13.25**2-7**2), 8, 13.25)), .75)
    quarter = ease(common(BALL, box(8, 0, 17, 16, 0)), 1)
    gibbous = ease(common(BALL, disc(21.25, 8, 16)), 1.75)
    for east, crescents, quarters in ((True, 'waxing', 'first'), (False, 'waning', 'last')):
        phase(add, f'moon-{crescents}-crescent', crescent, east)
        phase(add, f'moon-{quarters}-quarter', quarter, east)
        phase(add, f'moon-{crescents}-gibbous', gibbous, east)
    # One crater is much larger than the others: three alike are the holes of `bowling`.
    craters = disc(6.25, 6, 1.75), disc(10.75, 8.5, 1), disc(7.25, 11.25, 1)
    add('moon-full', 'disc', *shell(0, BALL), *plates(0, *craters), pivots=[(8, 8)], solid=plates(0, cut(BALL, *craters)))


def skies(add):
    # The moon of the set as it is, and one star of the kit in its hollow, a unit and more from both walls. A second star had no room but that
    # of a crumb in the corner: it drove the first against the moon, and at 12 px the two ran into one grey stroke.
    moon = 'M', 0, 0, [(8.5, 7.5), (6.75, 6.75), (0.2617993877991494, 4.1887902047863905),
                      (13.273, 2.727), (6.75, 6.75), (3.4033920413889427, -2.0943951023931953)]
    add('moon-stars', 'disc', moon, *plates(1, sparkle(11.75, 4.25)), pivots=[(8, 8), (11.75, 4.25)])
    # The banks of `haze`, and over them the moon of `cloud-moon` in its size: a small moon is a mass, or its white is a slit.
    banks = pen((1.75, 11.25), (11.5, 11.25), part=1), pen((4.5, 14.25), (14.25, 14.25), part=2)
    add('moon-haze', 'square', *plates(0, sickle(7.75, 5.25, 4, 3.25, 2*sqrt(2))), *banks, pivots=[(8, 8)]*3)
    # The arrow of `sunset` stands in the hollow. The moon keeps so far off the ground that it can go down a little and does not touch it.
    ground, low = pen((1.75, 14.25), (14.25, 14.25)), sickle(6.25, 6.75, 5.25, 5, 5)
    for name, way, tail, tip in (('moonrise', -90, 6.25, 1.75), ('moonset', 90, 1.75, 6.25)):
        sign = pen((12, tail), polar(12, tip, -.9, way), part=1), pen(*arrowhead((12, tip), way, 2.25), part=1)
        add(name, 'square', ground, *shell(1, low), *sign, pivots=[(8, 8)]*2, solid=(ground, *plates(1, low), *sign))
    # Two gusts whose tails have gone to grains. In `air-quality` the wind is whole and the grains lie beside it. As there, a grain comes
    # from the place of the one before it.
    grains = (2, 7.75), (5.75, 7.75), (3.875, 11.25)
    add('dust', 'square', ('U', 0, 0, gust(9.25, 7.75, 11.5, 2.75, True)), ('U', 0, 0, gust(7.5, 11.25, 9.5, 1.75, False)),
        *[bead(x, y, 1, i) for i, (x, y) in enumerate(grains, 1)], pivots=[(8, 8), *[(x-3.75, y) for x, y in grains]])


def globes(add):
    # Each side has one land that hangs from the rim and one that lies free, a unit or nearly so from everything round it. What names a side is
    # its south: a tail that points at a tapering drop, a broad shoulder on a leg, and a wedge that hangs over a pebble.
    earth(add, 'earth-americas', ease(join(disc(5, 2, 4), disc(9.25, 1, 3.75), round_((6, 4, 2.5), (7, 7.25, .75))), 1),
          round_((9, 9.75, 1.5), (10.5, 10, 1.25), (9, 11.75, .75)))
    earth(add, 'earth-africa', ease(join(round_((5.75, 8, 2), (9.25, 7.75, 1.75)), round_((8.75, 8, 1.75), (8.75, 11.5, 1))), 1),
          ease(join(disc(8, .5, 3.75), disc(12.25, 2.25, 3.5)), 1.5))
    earth(add, 'earth-asia', ease(join(disc(3.5, 2, 4), disc(9.75, 1.5, 4.5), round_((5, 3.75, 2), (5.5, 7.5, .75))), 1),
          round_((8.75, 10.75, 1.5), (10.25, 10.25, 1.5)))
    # The half ring that holds the ball is what it is known by. An equator on the ball made a ban of it.
    ball = disc(7.5, 5.5, 4.25)
    hold = curve(0, circle_arc(7.5, 5.5, 6.25, -35, 145)), pen((7.5, 11.75), (7.5, 14.25)), pen((4.5, 14.25), (10.5, 14.25))
    add('desk-globe', 'square', *shell(0, ball), *hold, pivots=[(8, 8)], solid=(*plates(0, ball), *hold))
    # Of the meridians of `globe` the left one alone, as in `vpn`: of the right one the clock leaves a thorn under the rim. It turns into the equator
    # where the two meet, for beyond that there is a stub of it.
    clock, bow = disc(10.75, 10.75, 4.25), 8.5
    room, hub, pole = grow(clock, HALO), sqrt(bow**2-6.25**2), degrees(asin(6.25/bow))
    knee, off = 8+hub-sqrt((bow+.5)**2-.25), degrees(asin(.5/(bow+.5)))
    left = chain(line((2.5, 8), (knee, 8)), circle_arc(knee, 7.5, .5, 90, off), circle_arc(8+hub, 8, bow, 180+off, 180+pole))
    # In the solid the right of the meridian ends on the equator: what is left of it between that and the clock is a crumb.
    far = disc(8+hub, 8, bow)
    land = [p for half in (cut(BALL, grow(far, .5)), common(BALL, grow(far, -.5))) for p in apart(cut(half, grow(clock), bar((-2, 8), (9, 8))))]
    add('globe-clock', 'disc', *rails(0, trim(circle_arc(8, 8, 6.25, 0, 360), room)), *rails(0, [left]), *hours(10.75, 10.75),
        pivots=[(8, 8), (10.75, 10.75)], solid=(*plates(0, *[ease(p, .5) for p in land if area(p[0]) > 8]), *hours(10.75, 10.75)))


def lobed(*run):
    """A body of circles that stand round its middle, clockwise. Each is told with the radius of the hollow between it and the next one,
    0 where a straight line joins them."""
    out = []
    for (*p, k), (*q, _) in zip(run, run[1:]+run[:1]):
        out += [tuple(p), (*valley(p[:2], p[2], q[:2], q[2], k, -1), -k)] if k else [tuple(p)]
    return round_(*out)


def draw_weather(add):
    over = shell(0, SKY)
    # Two drops, three lines, four long ones: the row is told apart by number and by length.
    light = (6.25, 11.75, 13), (9.75, 13, 14.25)
    add('cloud-drizzle', 'square', *over, *[fall(*q, i) for i, q in enumerate(light, 1)], pivots=[(8, 6), *[source(*q, 8.75) for q in light]])
    # The last one comes out where the end of the cloud turns up: further to the right it would come from beside it.
    hard = [(x, 10.75, 14.25) for x in (3.1, 6, 8.9, 11.8)]
    add('cloud-heavy-rain', 'square', *shell(0, LOW), *[fall(*q, i) for i, q in enumerate(hard, 1)],
        pivots=[(8, 5), *[source(*q, y) for q, y in zip(hard, (7.75, 7.75, 7.75, 7))]])
    # Stones: one more than the flakes of `cloud-snow`, larger, and out of the low cloud, for heavy things need the way. Each has a column of
    # its own, so that none meets another as they fall.
    stones = (3.125, 11.25), (6.375, 13.75), (9.625, 11.25), (12.875, 13.75)
    add('cloud-hail', 'square', *shell(0, LOW), *[bead(x, y, 1.25, i) for i, (x, y) in enumerate(stones, 1)],
        pivots=[(8, 5), *[(x, 7.75) for x, _ in stones]])
    # Rain, and one flake of the snow in it.
    wet = [(x, 11.75, 14.25) for x in (4.5, 11.5)]
    add('cloud-sleet', 'square', *over, fall(*wet[0], 1), bead(8, 13, 1, 2), fall(*wet[1], 3),
        pivots=[(8, 6), source(*wet[0], 8.75), (8, 8.75), source(*wet[1], 8.2)])

    # Half a unit less of cloud than `cloud-lightning` has: the rain beside the bolt is that of `cloud-rain`, or it was two crumbs.
    bolt, open_, plate = bolted(cloud((4, 7, 3), (8, 5, 4), (12, 7, 3)))
    rain = fall(3.25, 11.75, 14.25, 0), fall(12.75, 11.75, 14.25, 0)
    add('cloud-thunderstorm', 'square', *open_, *rain, *plates(1, bolt), pivots=[(8, 5), (8, 11)], solid=(*plate, *rain, *plates(1, bolt)))

    # The half sun of `cloud-sun-rain` behind a cloud a little wider, and the bolt of `cloud-lightning`, shorter, so that there is air over it. The
    # cloud opens along its first stroke, and on the other side as far as the bend needs.
    low, sun = cloud((3.5, 8.75, 2.5), (6.75, 7.25, 3.25), (10.25, 8.75, 2.5)), disc(9.5, 5.25, 3)
    glow = [pen(polar(9.5, 5.25, 4.75, a), polar(9.5, 5.25, 5, a)) for a in (-45, 5)]
    bolt = pen((7.25, 9), (5.5, 12), (8, 12), (6.75, 14.25), part=1)
    mouth = grow(poly([(7.25, 9), (1.75, 18.5), (10.25, 18.5)], 0), PEN/2)
    skin = trim(rail(grow(low, -PEN/2)[0], True), grow(mouth, HALO))
    add('cloud-sun-lightning', 'square', *rails(0, skin), *rails(0, moored(sun, low)), *glow, bolt,
        pivots=[(6.5, 8), (6.75, 11.5)], solid=(*plates(0, ease(cut(low, grow(mouth)), .5), *behind(sun, low)), *glow, bolt))

    # The cloud and the rain of `cloud-sun-rain`. The moon is whole and stands clear of the cloud: with its belly cut away, two horns are left.
    low, moon = cloud((3.25, 8.75, 2.25), (6.25, 7.5, 3), (9.5, 8.75, 2.25)), sickle(12.5, 3.25, 2.75, 2.5, 2.25)
    drops = [pen((x+.5, 12.75), (x-.375, 14.25), part=i) for i, x in ((1, 4.5), (2, 8))]
    add('cloud-moon-rain', 'square', *plates(0, moon), *shell(0, low), *drops, pivots=[(6.5, 8), (6.3, 10.5), (9.8, 10.5)],
        solid=(*plates(0, moon, low), *drops))

    # The front one is that of `cloud-sun`.
    front, back = cloud((3.75, 11.75, 2.75), (7.5, 10, 3.75), (11, 11.75, 2.75)), cloud((6.5, 5.75, 2.5), (9.75, 4.5, 3.5), (12.5, 7.75, 2.5))
    add('cloudy', 'square', *shell(0, front), *rails(0, moored(back, front)), pivots=[(8, 8)], solid=plates(0, front, *behind(back, front)))

    # The two bands of `rainbow`: the third had no room beside the cloud and was a grey patch at 12 px. Their feet end over the side of the cloud,
    # or the inner one touches it.
    near = cloud((8.5, 12.75, 2.25), (11, 11.5, 2.75), (13, 13, 2))
    bands = [run for r in (6.25, 3) for run in trim(chain(line((8-r, 10), (8-r, 8)), circle_arc(8, 8, r, 180, 360), line((8+r, 8), (8+r, 11))),
                                                      grow(near, HALO))]
    add('cloud-rainbow', 'square', *shell(0, near), *rails(0, bands), pivots=[(8, 8)], solid=(*plates(0, near), *rails(0, bands)))

    # Two gusts of `wind`. In the place of the third is the flake.
    blow = ('T', 1, 0, gust(1.75, 5.75, 12, 2, True)), ('T', 2, 0, gust(1.75, 8.75, 4.25, 2, False))
    add('wind-snow', 'square', *flake(11.75, 11.25), *blow, pivots=[(11.75, 11.25), (8, 5.75), (4.25, 8.75)])

    # The arms of `hurricane` before they have closed to a ring round its eye.
    arm = spin(circle_arc(11, 8, 6.25, 180, 290), 10)
    add('tropical-storm', 'square', ('U', 0, 0, arm), ('U', 0, 0, [(16-x, 16-y) for x, y in arm]), bead(8, 8, 1.25), pivots=[(8, 8)])

    # The glass of `thermometer` further to the left, and in the place of its scale what it is about. The sun is whole and a mass, as large as
    # the flake: half of one with its flat side to the glass was the letter D, and in the solid a lamp. Where the glass stands it has no rays.
    glass, bulb = tube(4.75), plates(1, disc(4.75, 11.25, 1.25))
    filled = *plates(0, cut(glass, mercury(4.75))), *plates(1)
    sun = bead(10.25, 5.25, 2), *[pen(polar(10.25, 5.25, 3.75, a), polar(10.25, 5.25, 4, a)) for a in (-60, 0, 60)]
    for name, mark in (('sun', sun), ('snowflake', flake(11.75, 5.25))):
        add(f'thermometer-{name}', 'square', *shell(0, glass), *bulb, *mark, pivots=[(8, 8), (4.75, 11.25)], solid=(*filled, *mark))

    # As wide as the sign needs and no more: its dots stand clear of the stroke and of the wall at every pen, and the drop keeps its slope.
    tear, eye = drop(8, 9.25, 5.75, 1), (8, 9.25)
    share = bar(polar(*eye, 3, -57), polar(*eye, 3, 123)), disc(*polar(*eye, 2.5, 215), 1), disc(*polar(*eye, 2.5, 35), 1)
    add('humidity', 'upright', *shell(0, tear), *plates(1, *share), pivots=[(8, 8), eye], solid=(*plates(0, cut(tear, *share)), *plates(1)))

    # One arm lies along the strike, and struck it was a star with a bent arm. So the flake stays whole, a little smaller, and carries the cross,
    # as `pin-off` and `zap-off` do. Its upright alone ends in the forks of `snowflake`: with a fork on every arm it is a
    # blot at 12 px, and with none it is `asterisk`. The arm that points at the cross ends before it.
    c = 6.25, 7
    arms = [pen(polar(*c, 5.25, a), polar(*c, r, a+180)) for a, r in ((150, 5.25), (210, 2.75))]
    arms += [pen(polar(6.25, 3.5, 2.25, -90+s), (6.25, 3.5), (6.25, 10.5), polar(6.25, 10.5, 2.25, 90-s)) for s in (45, -45)]
    add('snowflake-off', 'square', *arms, *cross(*CORNER), pivots=[(8, 8), CORNER])


def draw_sky(add):
    moons(add)
    skies(add)
    globes(add)


def draw_living_things(add):
    # Seen from above and solid, as `cactus` is: a trunk this slim has no room for a white. The trunk runs out into the tail, which is as long
    # as the rest and lies in the open under one foot: a short one that hung from a round end was a stump beside the hind leg.
    trunk = lobed((8, 2.25, 1.25, 0), (9, 3.5, 1, 1.5), (8.25, 6.5, 1.5, 0), (8.25, 8, 1.5, 0), (8, 11, .75, 0), (7.75, 8, 1.5, 0),
                  (7.75, 6.5, 1.5, 1.5), (7, 3.5, 1, 0))
    leg = lambda s, y, t: curve(0, line((8, y), (8+s*2.5, y)), circle_arc(8+s*2.5, y+t*2.5, 2.5, -t*90, (s-1)*t*90))
    legs = [leg(s, y, t) for s in (1, -1) for y, t in ((5.75, -1), (8.75, 1))]
    add('lizard', 'upright', *plates(0, trunk), *legs, bend([(8, 9), (8, 14.25), (13, 14.25)], [0, 2.75, 0], 1), pivots=[(8, 8), (8, 9)])

    # Seen from above, as `spider` is: a head, a waist that is a line, and a round rump. From the side, a hollow rump over legs that fan out
    # from one point is a tied bow. Its legs cross on the waist, away from the rump, which tells it from the spider: the first pair reaches
    # out straight, and the hind pair bends. With the feelers these are six limbs: a third pair leaves no white at the waist.
    rump, feelers = disc(8, 11.75, 3.25), pen((5.75, 1.75), (8, 3.75), (10.25, 1.75), part=1)
    legs = pen((1.75, 4.5), (8, 6.75), (14.25, 4.5)), bend([(1.75, 13), (3.25, 7.75), (8, 6.75), (12.75, 7.75), (14.25, 13)], [0, 1.25, 1, 1.25, 0])
    rest = pen((8, 3.75), (8, 9)), *legs, bead(8, 3.75, 1.75), feelers
    add('ant', 'square', *shell(0, rump), *rest, pivots=[(8, 14), (8, 3.75)], solid=(*plates(0, rump), *rest))

    # The head of `bear`, smaller, stands before a body that is no more than its four paws. Drawn round in one line, the two were a
    # gingerbread man with ears.
    skull = ease(join(round_((7.25, 5.25, 4), (8.75, 5.25, 4)), *[disc(8+s*4, 2.5, 1.75) for s in (1, -1)]), .5)
    eyes = [disc(8+s*1.75, 5.25, .75) for s in (1, -1)]
    body = lobed((12.5, 11, 2, .5), (10.75, 13, 2, 1), (5.25, 13, 2, .5), (3.5, 11, 2, .5), (8, 8, 3, .5))
    add('teddy-bear', 'upright', *shell(0, skull), *plates(0, *eyes), *rails(0, moored(body, skull)),
        solid=plates(0, cut(skull, *eyes), *behind(body, skull)))

    # Two cores say germ, one was the button of a pill. The hairs of one side stand against the gaps of the other, all three as far apart: in
    # pairs they are the pins of a chip or the legs of a bug.
    rod, cores = lean(box(4, .75, 12, 15.25, 4)), [disc(*along(d), 1) for d in (-2.25, 2.25)]
    hairs = [leaned(0, (8+s*3.5, y), (8+s*6, y)) for s, y in ((-1, 5), (1, 8), (-1, 11))]
    add('bacteria', 'square', *shell(0, rod), *plates(0, *cores), *hairs, solid=(*plates(0, cut(rod, *cores)), *hairs))

    # The bloom of `flower`, smaller, and its dust on the wind: every grain comes from the lower left.
    mid = 6.5, 9.5
    bloom = lobed(*[(*polar(*mid, 3.5, 72*i-90), 2.25, .5) for i in range(5)])
    dust = (10.5, 2.25), (14.25, 2), (14, 6)
    grains = [bead(x, y, 1, i) for i, (x, y) in enumerate(dust, 1)]
    add('pollen', 'square', *shell(0, bloom), *plates(0, disc(*mid, 1)), *grains, pivots=[mid, *[(x-2.125, y+2.125) for x, y in dust]],
        solid=(*plates(0, cut(bloom, disc(*mid, 1.25))), *grains))

    # The leaf lies in the open side of the arrow. In a whole ring it was a solid of six units, and no longer a leaf.
    run, head = [spin(p, -90) for p in round_arrow(start=145, arm=3.25)]
    leaf, stem = poly([(7.5, 1.25), (15, 1.25), (15, 8.75), (7.5, 8.75)], [5.25, .75, 5.25, .75]), pen((6, 10.25), (8.25, 8))
    around = ('U', 0, 0, run), ('S', 0, 0, head)
    add('leaf-recycle', 'square', *shell(0, leaf), stem, *around, solid=(*plates(0, leaf), stem, *around))

    # Three petals and the water. Five of them have no white left where they meet, and without the water it is a leaf or a flame.
    petal = lambda half, r, tilt: turn(ease(almond(8, 11.5-half, half, r, 90), .5), tilt, (8, 11.5))
    front, sides, water = petal(5, 6, 0), [petal(4.25, 4.75, s*57) for s in (1, -1)], pen((3.5, 14.25), (12.5, 14.25))
    add('lotus', 'square', *shell(0, front), *rails(0, [r for s in sides for r in moored(s, front)]), water,
        solid=(*plates(0, front, *[p for s in sides for p in behind(s, front)]), water))


def draw(add):
    draw_weather(add)
    draw_sky(add)
    draw_living_things(add)
