"""Animals of the farm, the wood, the pond and the sea, a feather, a clover, and what lies in the sea."""
from icon_cut import PEN, bar, box, cut, disc, ease, grow, join, mirror, plates, poly, round_, shell, turn
from icon_cut import almond, bar, box, common, cut, disc, ease, join, pen, plates, poly, round_, shell, turn
from icon_cut import apart, arc, box, common, cut, disc, ease, grow, join, pen, plates, poly, rails, round_, shell, trim
from icon_cut import arc, box, common, cut, disc, ease, grow, join, mirror, pen, plates, poly, rails, round_
from icon_geom import bearing, circle_arc, circle_circle_intersect, fillet_chain, polar
from icon_geom import bearing, circle_arc, circle_circle_intersect, line
from icon_geom import chain, circle_arc, line, polar, spin, valley
from icon_geom import polar, valley
from icon_parts import behind, ring_, steady
from icon_parts import bend, curve, dome, steady
from icon_parts import bend, curve, steady
from icon_parts import bend, moored, wall
from icon_parts import lobed
from icon_shards.shard_e_world import swell
from math import asin, cos, degrees, radians
from math import cos, radians, sin, sqrt



def even(*right):
    """A closed outline that is the same on both sides, given by the wheels of its right half from top to bottom."""
    return round_(*right, *[(16-x, y, r) for x, y, r in right[::-1] if x != 8])


def touching(wheel, way, r):
    """The wheel of radius r that touches this one at `way` degrees: inside it, or, where r is a hollow, outside."""
    x, y, big = wheel
    return (*polar(x, y, abs(big-r) if r > 0 else big-r, way), r)


def ripple(x, top, foot, r=2., part=0):
    """An arm that hangs in the water: two equal arcs, the second the other way."""
    rise = (foot-top)/4
    a = degrees(asin(rise/r))
    dx = r*cos(radians(a))
    return curve(part, circle_arc(x-dx, top+rise, r, -a, a), circle_arc(x+dx, foot-rise, r, 180+a, 180-a))


def draw_farm_and_plain(add):
    pair = lambda x, y, r=.75: [disc(8+s*x, y, r) for s in (-1, 1)]

    # The horns are one line from tip to tip, and between them it is the crown. So all of the head is lines, and grows by one law. The line of
    # the face goes out from the cheek round each ear, comes back a little higher and runs down the cheek once more: the inside of the wall is
    # whole, and no white runs into the root of an ear. Out and back lie less than the thinnest pen apart, so an ear is ink at every pen. The
    # nostrils stand closer than the eyes: four dots in a square were a die.
    cheek, far = lambda y: (4.25-.1875*(y-5.25), y), lambda pts: [(16-x, y) for x, y in reversed(pts)]
    lug = [cheek(6.75), (1.375, 7.25), (1.625, 6.5), cheek(6)]
    half, frame = [cheek(5.25), *lug, cheek(14)], [cheek(5.5), cheek(14)]
    skull, ear = grow(poly(frame+far(frame), [1.5, 3, 3, 1.5]), .75), grow(poly(lug, [0, .25, .25, 0]), .75)
    horns, eyes, nose = bend([(3, 1.75), (3, 5.25), (13, 5.25), (13, 1.75)], [0, 2.5, 2.5, 0]), pair(1.75, 7.75), pair(1.25, 11.75)
    add('cow', 'square', ('U', 0, 0, fillet_chain(half+far(half), [1.5, *[.25]*4, 3, 3, *[.25]*4, 1.5], True)), horns, *plates(0, *nose),
        *plates(1, *eyes), pivots=[(8, 14), (8, 7.75)],
        solid=(*plates(0, cut(ease(join(skull, ear, mirror(ear)), .25), *nose, *eyes)), horns, *plates(1)))

    # From the side: in front of a face the wool was a head of curls. The curls are on the back alone and the belly is straight, as in
    # `turtle`: curls all round made a star of the white. The face is a solid, as the ears of `rabbit` are. The wool ends three quarters deep
    # in it, and the legs come out of the axis of the wool, or a thin pen parts them from it.
    wool = lobed((3.75, 8.75, 2.75, .75), (4.75, 5, 2.75, .75), (8.5, 4, 2.75, 0), (10.25, 8.5, 3, 0))
    face, look, legs = round_((11.75, 5.75, 2.25), (13.25, 8, 1.5)), disc(12, 6, .75), [pen((x, 10.75), (x, 14.25)) for x in (4.5, 9.5)]
    add('sheep', 'square', *rails(0, moored(wool, grow(face, -.25))), *plates(0, cut(face, look)), *legs, pivots=[(8, 14)],
        solid=(*plates(0, cut(face, look), ease(cut(wool, grow(face)), .75)), *legs))

    # Each line of the antlers goes through the crown to the other side, so nothing ends on the wall. The tip of the face is its nose.
    head = round_((6, 8.5, 3), (10, 8.5, 3), (8, 12.75, 2.25))
    beams = bend([(1.75, 1.75), (1.75, 4), (5.5, 4), (6.5, 6.25), (9.5, 6.25), (10.5, 4), (14.25, 4), (14.25, 1.75)], [0, 2, *[.25]*4, 2, 0])
    tines, eyes = bend([(4.5, 1.75), (6.5, 6.25), (9.5, 6.25), (11.5, 1.75)], [0, .25, .25, 0]), pair(1.75, 8.75)
    add('deer', 'square', wall(0, head), beams, tines, *plates(0, ease(common(grow(head, -.5), box(0, 12, 16, 16, 0)), .5)), *plates(1, *eyes),
        pivots=[(8, 14), (8, 8.75)], solid=(*plates(0, cut(grow(head, -.25), *eyes, disc(8, 12.75, .75))), beams, tines, *plates(1)))

    # All lines, so trunk and gate keep their place at every pen. The trunk hangs clear of the ground, or it is a fifth leg. The ear is one arc
    # behind the eye, down from the back: loose at both ends it was a hook. It leaves the back at a slant, so it begins a little under the
    # axis of the wall, or a square end looks out on top. In the solid it stays off the edge, and the back is whole.
    body = poly([(1, 2), (11.75, 2), (11.75, 14.5), (7.5, 14.5), (7.5, 12), (5.25, 12), (5.25, 14.5), (1, 14.5)], [5.5, 4.75, 1, 1, 1, 1, 1, 1])
    trunk, look, hub = bend([(11, 5.75), (14.25, 5.75), (14.25, 12.25)], [0, 2.5, 0], 1), disc(8.25, 6, .75), (8.75, 5)
    back = circle_circle_intersect(hub, 3.75, (6.5, 7.5), 4.75, 1)[0]
    add('elephant', 'square', wall(0, body), ('U', 0, 0, circle_arc(*hub, 3.75, 114, bearing(hub, back) % 360-8)), *plates(0, look), trunk,
        pivots=[(8, 14), (11, 5.75)], solid=(*plates(0, cut(body, look, arc(*hub, 3.75, 102, 190))), trunk))

    # The mane is a mass and the face a light in it, with the ears of `bear`: without them it was a sunflower. Each ear lies before a lobe,
    # or the mane is a thread between it and the hollow. Filled, the mane comes closer and the face stays light: a dark one, parted from the
    # mane by a slit, was grey rings at 12 px.
    mane = lobed(*[(*polar(8, 8, 5.25, 90+40*i), 2, .5) for i in range(9)])
    face = lambda r, x: ease(join(disc(8, 8.25, r), *pair(x, 5.5, 1.25)), 1)
    eyes, nose, small = pair(1.75, 8), round_((7.5, 10.5, 1), (8.5, 10.5, 1)), round_((7.5, 10.25, .75), (8.5, 10.25, .75))
    add('lion', 'square', *plates(0, cut(mane, face(4.5, 3.25)), nose), *plates(1, *eyes), pivots=[(8, 14), (8, 8)],
        solid=(*plates(0, cut(mane, face(4, 2.75)), small), *plates(1, *eyes)))

    # Ears at the height of the eyes, and a fringe that comes down between them. The light mask is the monkey, so the solid keeps it, as it
    # does with `lion`.
    head = ease(join(disc(8, 8.25, 5.75), *pair(5, 8, 2.25)), .5)
    mask = lambda r: lobed((6, 7.5, r, .75), (10, 7.5, r, 1), (9.5, 10.25, r, 0), (6.5, 10.25, r, 1))
    eyes, nose = pair(1.75, 7.5), round_((7.5, 10.75, .75), (8.5, 10.75, .75))
    add('monkey', 'square', *plates(0, cut(head, mask(2.25)), nose), *plates(1, *eyes), pivots=[(8, 14), (8, 7.5)],
        solid=(*plates(0, cut(head, mask(2)), nose), *plates(1, *eyes)))


def draw_wood_and_night(add):
    # The muzzle runs to a ball that is the nose, for fox and mouse: a nose inside so narrow a face would touch its walls. The ball and the tip of
    # the outline are one circle.
    ball, eyes = (8, 13.25, 1.75), [disc(x, 8.25, .75) for x in (5.5, 10.5)]
    head = even((9.75, 4, -1), (13.5, 1.75, .75), (13.5, 8, 1.75), ball)
    add('fox', 'square', *shell(0, head), *steady(0, disc(*ball)), *plates(1, *eyes), pivots=[(8, 8), (8, 8.25)],
        solid=(*plates(0, cut(head, *eyes, disc(8, 13, 1))), *plates(1)))
    # Eyes that lean to the nose are a wolf's at any size: with round ones it was a dog or a skull. The ruff is the one corner of each side, and
    # from there a single hollow runs to the broad muzzle: a step under the cheek was a skull's jaw. The dark of the nose goes from wall to wall:
    # a ball in so broad a muzzle left a needle of white on each side.
    eyes = [bar((8+s*1.25, 8.75), (8+s*3.1, 7.5), PEN) for s in (-1, 1)]
    right = [(9.75, 4), (13, 1), (15, 10.5), (11, 12), (10.25, 15)]
    head = poly([*right, *[(16-x, y) for x, y in right[::-1]]], [*(r := [1, .75, 1, 1.5, 1.75]), *r[::-1]])
    nose = poly([(5, 11.5), (11, 11.5), (10, 14.75), (6, 14.75)], [.25, .25, 1.5, 1.5])
    add('wolf', 'square', *shell(0, head), *steady(0, nose), *plates(1, *eyes), pivots=[(8, 8), (8, 8)],
        solid=(*plates(0, cut(head, *eyes, round_((7.5, 12.5, 1), (8.5, 12.5, 1)))), *plates(1)))
    # `bear` with a broader face: under the boldest pen the patches would run into its wall. What is dark on it is a plate, and in the solid a slit
    # parts the ears from the skull.
    skull, ears = disc(8, 8.75, 6.25), [disc(x, 3.75, 2.25) for x in (3, 13)]
    patch, nose = turn(box(4.5, 6.25, 7, 9.75, 1.25), 30, (5.75, 8)), round_((7.5, 11.5, .75), (8.5, 11.5, .75))
    patches = patch, mirror(patch)
    add('panda', 'square', *shell(0, skull), *steady(0, *[ease(cut(e, grow(skull, -.75))) for e in ears]), *plates(0, nose), *steady(1, *patches),
        pivots=[(8, 14), (8, 8)], solid=(*plates(0, cut(skull, nose, *patches), *[ease(cut(e, grow(skull)), .5) for e in ears]), *plates(1)))
    # The ears are whole rings that touch the wall of the face with no more than their own: as open lines that end on it, the round of their ends
    # looked into the white.
    # The head runs to a point: under a round one the two ears were a cartoon's.
    tip, eyes = (8, 14, 1.25), [disc(x, 9, .75) for x in (6.375, 9.625)]
    face, ears = round_((8, 9, 4.75), tip), [(x, 4, 3) for x in (3.75, 12.25)]
    add('mouse-animal', 'square', *shell(0, face), *steady(0, disc(8, 13.75, 1.5)), *[ring_(*e) for e in ears], *plates(1, *eyes), pivots=[(8, 8), (8, 9)],
        solid=(*plates(0, cut(face, *eyes, disc(8, 12.75, .75)), *[p for e in ears for p in behind(disc(*e), face)]), *plates(1)))
    # The spines are the edge of one dark coat, and the face looks out of it. As teeth of the outline they were a cloud, and as lines of the
    # pen a few hairs.
    mid, eye = (7.75, 9.75), disc(10.25, 10.75, .75)
    trunk = round_((*mid, 4.5), (13.75, 12.5, 1.5), (5, 12.75, 1.25))
    comb = [q for a in range(162, 295, 33) for q in (polar(*mid, 7.25, a), polar(*mid, 4.9, a+16.5))]
    whole = ease(join(trunk, poly([polar(*mid, 3, 145.5), *comb[:-1], polar(*mid, 3, 312)], [.25, *[.5, .25]*5])), .25)
    coat = ease(cut(whole, disc(9.75, 11, 4), poly([(12, 5), (20, 5), (20, 20), (8, 20), (8, 10.5)], 0)), .25)
    add('hedgehog', 'square', *shell(0, trunk), *steady(0, coat), *plates(0, eye), solid=plates(0, cut(whole, eye)))
    # Each wing is one arch that runs out to a tip, and one hollow. The head stands above them: wings that rose beside the ears were a crown, and
    # wings that came straight down an umbrella.
    tip, tail, right = (14.5, 10.5, .75), (8, 12.5, 1.5), [(9, 3.25), (10.75, 1), (10.25, 8.25)]
    wings = even((10.75, 9, 3.75), tip, (*valley(tip[:2], tip[2], tail[:2], tail[2], 3.25, -1), -3.25), tail)
    skull = poly([*right, *[(16-x, y) for x, y in right[::-1]]], [.5, .5, 2, 2, .5, .5])
    add('bat', 'square', *shell(0, wings), *steady(0, skull), solid=plates(0, ease(join(wings, skull), .5)))


def draw_pond_and_egg(add):
    # The eyes stand in the two rounds on top of the head. Below them the mouth has the whole width to itself, for it is what tells a frog
    # from a bear.
    head = lobed((4.6, 5, 3.25, .5), (11.4, 5, 3.25, .75), (10.75, 10, 4.25, 0), (5.25, 10, 4.25, .75))
    look = [disc(4.6, 5.25, .75), disc(11.4, 5.25, .75), arc(8, .75, 9.25, 68, 112)]
    add('frog', 'square', *shell(0, head), *plates(0, *look), pivots=[(8, 14)], solid=plates(0, cut(head, *look)))

    # Two bends of one size. The head is the one mass, and the tongue tells it from a worm and from a line with a knob. The tongue lies on the
    # axis of the neck and begins between the lip and the eye, so that it never leaves the one nor reaches the other as it goes out and in.
    coils = curve(0, line((2.25, 13.25), (10.75, 13.25)), circle_arc(10.75, 10.75, 2.5, 90, -90), line((10.75, 8.25), (5.25, 8.25)),
                  circle_arc(5.25, 5.75, 2.5, 90, 270), line((5.25, 3.25), (8, 3.25)))
    skull = cut(round_((9.25, 3.25, 2.25), (11.25, 3.5, 1.75)), disc(9.75, 3, .75))
    add('snake', 'square', coils, *plates(0, skull), pen((12.25, 3.25), (14.5, 3.25), part=1), pivots=[(8, 8), (12.25, 3.25)])

    # Two lines: the back runs out into the tail, and the neck into the belly, which ends on the tail. The hollow of the tail is a circle
    # that touches the hump.
    (x, y), hump, hollow, slope, belly, throat = (8.25, 11.25), 4.75, 2.5, radians(15), 11, 3
    root = x-(hump+hollow)*cos(slope), y-(hump+hollow)*sin(slope)
    nape = max((circle_circle_intersect((x, y), hump, (12.25-throat, belly-throat), throat, s)[0] for s in (1, -1)), key=lambda p: p[0])
    back = circle_arc(x, y, hump, 195, 360+bearing((x, y), nape))
    lines = (curve(0, circle_arc(*root, hollow, 80, 15), back),
             bend([(14.25, 2.5), (12.25, 2.5), (12.25, belly), (root[0]+sqrt(hollow**2-(belly-root[1])**2), belly)], [0, 1.5, throat, 0]),
             pen((5.75, belly), (5.75, 14.25)), pen((9.75, belly), (9.75, 14.25)))
    flank = common(disc(x, y, hump), box(0, 0, 12.25, belly, [0, 0, throat, 0]))
    add('dinosaur', 'square', *lines, pivots=[(8, 14)], solid=(*lines, *plates(0, ease(flank))))

    # A head from the side, as `horse` is. The jaw that stands open is a line of its own: with a slit for a mouth and a square chin the head was
    # that of a goat. The horn is a mass, as the ears of `rabbit` are: as a tooth of the outline it was the ear of a wolf. Its front is a circle
    # that leaves the brow on a tangent and touches the tip. One tooth is enough for the crest, and one circle cuts the neck from there down to
    # the foot: with straight sides the back of the head was the corner of a diamond.
    # The pen runs along the contour of a shell and stands over it in a hollow, so the open skull is cut deeper at the mouth than the filled one:
    # that way both are as wide open.
    skull, mass = [ease(cut(poly([(1.25, 5.25), (4, 5.25), (5.75, 6), (7.5, 4.75), (11, 4.75), (15, 7.25), (15, 15), (throat, 15), (throat, lip),
                                  (1.25, lip)], [1.75, 1.5, 1, 1.25, 1.5, 0, 0, .75, 1.25, 1.75]), disc(18.25, 12, 5)), .75)
                   for throat, lip in ((7.75, 9.5), (7.25, 10.25))]
    tip, nape, front, rear, brow = (14.25, 1.75, .75), (11.75, 6.25), 6, 7, 4.75+1e-4
    root = tip[0]-sqrt((front+tip[2])**2-(tip[1]-brow+front)**2)
    middle, _ = circle_circle_intersect(tip[:2], rear-tip[2], nape, rear, 1)
    horn = round_(tip, (*middle, rear), (*nape, 0), (root, 7, 0), (root, brow, 0), (root, brow-front, -front))
    eye, jaw = disc(9.75, 8, .75), pen((3, 12.75), (8, 12.75), part=1)
    add('dragon', 'square', *shell(0, skull), *steady(0, ease(cut(horn, grow(skull, -.5)))), *plates(0, eye), jaw, pivots=[(8, 14), (8, 12.75)],
        solid=(*plates(0, *apart(ease(cut(ease(join(mass, horn), .5), eye)))), jaw))

    # The dark hood that dips between the eyes is the penguin. Head and fins are one line, and the belly is a second one that hangs from it, so
    # they agree at every pen. The hood reaches half a unit under the first. In the solid the coat is one plate and only the fins are lines, which
    # end between its edge and the white, or a bold pen would step into the white.
    crown = bend([(1.75, 9.25), (3.75, 6.75), (3.75, 1.75), (12.25, 1.75), (12.25, 6.75), (14.25, 9.25)], [0, 1.5, 4.25, 4.25, 1.5, 0])
    waist = bend([(3.75, 5.75), (3.75, 14), (12.25, 14), (12.25, 5.75)], [0, 3.5, 3.5, 0])
    coat = box(3, 1, 13, 14.75, [5, 5, 4.25, 4.25])
    brow = ease(join(disc(6, 6.75, 2.75), disc(10, 6.75, 2.75)), .5)
    hood = ease(cut(grow(coat, -.5), brow, box(2, 4.6, 6, 17, 0), box(10, 4.6, 14, 17, 0), box(2, 7, 14, 17, 0)))
    bill = poly([(6.5, 7.75), (9.5, 7.75), (8, 10.25)], .5)
    look = disc(6.25, 6.25, .75), disc(9.75, 6.25, .75)
    fins = [pen((8-s*6.25, 9.25), (8-s*4.375, 6.90625)) for s in (1, -1)]
    front = ease(join(disc(6.875, 6.75, 2.25), disc(9.125, 6.75, 2.25), box(4.625, 6.75, 11.375, 12.25, [0, 0, 3, 3])), .5)
    add('penguin', 'square', crown, waist, *steady(0, hood), *plates(0, bill, *look), pivots=[(8, 14)],
        solid=(*fins, *plates(0, cut(coat, front), bill, *look)))

    # Half a shell with three teeth, and the head behind it: from the side, for two eyes over the teeth were a man with a moustache. The
    # head goes down beside the outer teeth, so close that no slit opens between them, and stops in the middle one. In the solid the teeth are
    # half a unit less deep, for under a thin pen the ring of the head left two splinters of white at the bottom of them.
    cup, mass = [ease(common(disc(8, 8.5, 6.5), poly([(1.25, 9.25), (4, 7), (6, deep), (8, 7), (10, deep), (12, 7), (14.75, 9.25), (17, 17),
                                                      (-1, 17)], [0, *[.5]*5, 0, 0, 0])), .5) for deep in (9.5, 9)]
    rest = (*rails(0, trim(circle_arc(8, 5.5, 3.75, 90, 450), grow(cup, -.3))),
            *plates(0, poly([(11.25, 3), (15, 4.5), (11.25, 6)], [.25, .5, .25]), disc(9, 5, .75)))
    add('chick', 'square', *shell(0, cup), *rest, pivots=[(8, 15)], solid=(*steady(0, mass), *rest), turned=[(6.5, 5)])


def draw_sea_and_air(add):
    # It leaps to the left in one arc: the back is a circle, the belly a hollow under it. With the head at the top and the body falling away
    # behind it, it was a bird, and the fin was its ear. So the head lies level, no thicker than the body, and the beak comes out under the brow.
    back = 7, 10.25, 7
    head, root = touching(back, 240, 3), touching(back, 18, 1)
    body = round_((1.5, 9.75, .75), touching(head, 182, -2), head, back, root, (7.25, 14.25, -4.25))
    x, y = root[:2]
    # The fluke is built as the whale's. In the solid it is one plate with the body, for a slit there would cut the tail off.
    fluke = turn(ease(join(*[almond(x+s*1.4, y-1.1, 1.9, 2.25, -s*36) for s in (-1, 1)]), .25), 200, (x, y))
    # In the solid the fin goes on along its own edges, further into the body: it is the same fin, and its two corners can be eased.
    tip, feet = (13, 1.5), [polar(*back[:2], 6.5, a) for a in (-76, -34)]
    fin, deep = [poly([(tip[0]+k*(x-tip[0]), tip[1]+k*(y-tip[1])) for x, y in (feet[0], tip, feet[1])], [.25, .75, .25]) for k in (1, 1.3)]
    eye = disc(5.5, 7, .75)
    add('dolphin', 'square', *shell(0, body), *steady(0, fin, fluke), *plates(0, eye), pivots=[(2, 8)],
        solid=plates(0, cut(ease(join(body, deep, fluke), .25), eye)))
    # The fin over the water and nothing of the fish: from the side it would be `fish` once more. It is part one, for it goes along the water.
    tip = 12, 1.75, .75
    blade = round_((2.5, 9.75, .75), touching(tip, 80, 11), tip, (16, 6, -4.5), (12.25, 9.75, .75))
    add('shark', 'square', ('U', 0, 0, swell(12.75)), *shell(1, blade), pivots=[(8, 13), (8, 9.75)])
    # No eyes and no scallops: with them it was `octopus` or `ghost`. All arms drift the same way.
    bell = dome(8, 8.5, 7, 1.5)
    add('jellyfish', 'square', *shell(0, bell), *[ripple(x, 8, y, part=1) for x, y in ((4.25, 13.25), (8, 14.25), (11.75, 13.25))], pivots=[(8, 8), (8, 8.5)])
    # One line: a trough, the crest on its tangent and the curl inside the crest. The water below is that of `waves`; without it the line
    # is a breath of wind.
    crest = 9.5, 6.25, 4.5
    trough, curl = touching(crest, 180, -2.75), touching(crest, 10, 2.25)
    comber = curve(0, circle_arc(*trough[:2], 2.75, 100, 0), circle_arc(*crest, 180, 370), circle_arc(*curl, 10, 190))
    add('wave', 'square', comber, ('U', 1, 0, swell(12.75)), pivots=[(8, 9), (8, 13)])
    # Mound, trunk and water leave room for two fronds: with a third the lot was a knot at 12 px. The trunk runs on into the right one on its
    # tangent, and the left one is its mirror. They hang down, which no `sprout` does, and end well above the mound. That is wide and high,
    # for it is the island.
    way, r = 206, 2.75
    trunk = 17.5, 8, 10
    top = polar(*trunk, way)
    right = circle_arc(*polar(*top, r, way-180), r, way, 362)
    mound = ease(common(disc(8, 15, 7), box(0, 0, 16, 10.75, 0)), .5)
    add('island', 'square', *steady(0, mound), ('U', 0, 0, swell(12.75)), curve(1, circle_arc(*trunk, 172, way), right),
        curve(1, [(2*top[0]-x, y) for x, y in right]), pivots=[(8, 10), polar(*trunk, 172)])
    # The vane is cut back on one side and one barb stands free below it, along the same grid: whole, it was `leaf`. Its tip is round, and
    # the shaft runs as far into it as that of `leaf`: a short end was a lump on the lower edge at 12 px. In the solid it is seen up to
    # where the lower edge begins, and from there on it is cut out.
    vane = bend([(4.5, 11.5), (4.5, 2), (14, 2), (14, 8.5), (7.5, 8.5)], [0, 6.5, 2, 4.25, 0])
    plate = poly([(3.75, 12.25), (3.75, 1.25), (14.75, 1.25), (14.75, 9.25), (6.75, 9.25)], [.5, 7.25, 2.75, 5, .25])
    barb = pen((4.25, 11.75), (9.5, 11.75))
    add('feather', 'square', vane, pen((1.75, 14.25), (10.75, 5.25)), barb, pivots=[(1.75, 14.25)],
        solid=(*plates(0, cut(plate, bar((8.5, 7.5), (11.5, 4.5)))), pen((1.75, 14.25), (7.25, 8.75)), barb))
    # Four rounds and no eye, so no `flower`. Each leaf is a line of its own: up one rib, round, and back along the next, so two of them
    # share a rib and run into it on its tangent. The ribs stop short of the middle and are cut out in the solid: without them the outline
    # was one cross with round arms. The lowest goes on as the stem, so in the solid its slit is shut below and the stem begins under it: without
    # that slit there were two leaves on a block.
    r, y = 2.5, 6.75
    leaf = chain(line((8, 4.5), (8, y-r)), circle_arc(8+r, y-r, r, 180, 450), line((8+r, y), (10.25, y)))
    lobes = [(8+s*r, y+t*r, r+.75) for s, t in ((1, -1), (1, 1), (-1, 1), (-1, -1))]
    whole = round_(*[w for a, b in zip(lobes, lobes[1:]+lobes[:1]) for w in (a, (*valley(a[:2], a[2], b[:2], b[2], .25, -1), -.25))])
    stem = curve(0, line((8, 9), (8, 11)), circle_arc(12.5, 11, 4.5, 180, 134))
    slits = [bar(polar(8, y, 1.25, a), polar(8, y, far, a)) for a, far in ((0, 6), (90, 3.5), (180, 6), (270, 6))]
    add('clover', 'square', *[('U', 0, 0, spin(leaf, 90*i, (8, y))) for i in range(4)], stem, pivots=[stem[3][-1]],
        solid=(*plates(0, ease(cut(whole, *slits), .5)), curve(0, circle_arc(12.5, 11, 4.5, 176, 134))))


def draw(add):
    draw_farm_and_plain(add)
    draw_wood_and_night(add)
    draw_pond_and_egg(add)
    draw_sea_and_air(add)
