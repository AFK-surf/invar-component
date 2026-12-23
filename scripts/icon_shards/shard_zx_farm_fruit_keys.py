"""A barn, a school and a gate, a head from space, fruit and rice, a key, two volumes, bolts and blocks."""
from math import sqrt

from icon_bodies import carved, minus, plus
from icon_cut import AIR, PEN, almond, apart, bar, box, cut, disc, ease, join, mirror, oval, pen, plates, poly, ribbon, round_, shell, turn
from icon_geom import belt, circle_arc, circle_circle_intersect, fillet_chain, line, polar, spin, valley
from icon_parts import bend, curve, half_down, steady, wall
from icon_shards.shard_c_files_ui_media_type import _speaker
from icon_shards.shard_q_struck_marked import small_bolt


def buildings(add):
    # The roof that breaks says barn, and so do the braces of its door. The break stands outside of the circle through ridge and walls: on it the
    # roof was a round arch at 16 px. Open below as `garage` is, and the braces hang from a lintel: alone they were the cross of a thing refused.
    roof = [(1, 7), (2.5, 3), (8, 1), (13.5, 3), (15, 7)]
    walls = [(1.75, 14.25), (1.75, 7.15), (3, 3.62), (8, 1.82), (13, 3.62), (14.25, 7.15), (14.25, 14.25)]
    frame = bend(walls, [0, .25, .25, .25, .25, .25, 0])
    hull = poly([*roof, (15, 15), (1, 15)], [1, 1, 1, 1, 1, .75, .75])
    # The solid is one plate with four panes: braces drawn with the pen came off its walls when it was light, and stood out below when it was bold.
    # Its roof is as round as the line's.
    panes = cut(box(3.75, 6.25, 12.25, 17, 0), *[bar((8-s*6, 4.5), (8+s*6, 16.5), PEN) for s in (1, -1)])
    add('barn', 'square', frame, pen((4.5, 6.75), (11.5, 6.75)), *[pen((8-s*3.5, 6.75), (8+s*3.5, 14.25)) for s in (1, -1)],
        solid=plates(0, ease(cut(hull, *apart(ease(panes))))), body=plates(0, poly(walls, 0)))
    # A flag over a gable, and a low wing on either side. A clock in the gable stood over the door as a second dot at 12 px.
    house = poly([(8, 5), (12, 8.5), (15, 8.5), (15, 15), (1, 15), (1, 8.5), (4, 8.5)], [.25, .25, 1, 1.25, 1.25, 1, .25])
    gate = lambda foot, r: box(6.25, 11, 9.75, foot, [1, 1, r, r])
    flag = pen((8, 1.75), (8, 6)), *steady(0, box(7.75, 1, 12.25, 3.75, [.25, .75, .75, .25]))
    add('school', 'square', *shell(0, house), *flag, *steady(0, gate(14.5, .25)), solid=(*plates(0, ease(cut(house, gate(17, 0)))), *flag))
    # The upper beam is level and lifts its ends: bent all the way it was the rope of `bridge`. The posts are plumb: a quarter unit apart at
    # their feet they were seen as soft, not as leaning.
    beam = curve(0, circle_arc(11.25, -1.75, 5, 53, 90), line((11.25, 3.25), (4.75, 3.25)), circle_arc(4.75, -1.75, 5, 90, 127))
    add('torii', 'square', beam, pen((2.75, 7.25), (13.25, 7.25)), *[pen((8+s*3.25, 3.25), (8+s*3.25, 14.25)) for s in (-1, 1)])


def faces(add):
    # An egg on its point, and the eyes lean the way its sides do. Any larger, they ran into the wall.
    head, eye = round_((8, 7, 6), (8, 13, 2)), turn(oval(10.125, 7.5, 1.75, 2.5, .75), -45, (10.125, 7.5))
    add('alien', 'upright', *shell(0, head), *plates(1, eye, mirror(eye)), pivots=[(8, 8), (8, 7.5)],
        solid=(*plates(0, cut(head, eye, mirror(eye))), *plates(1)))


def food(add):
    # Half a slice, for its segments are what only citrus has: a round fruit with a leaf was an apple, and at 12 px a bomb. As large as the slice
    # of `watermelon` and leaning the other way, or the two solids are one.
    # The segments meet in the middle of the circle, on the very edge, so that each line comes to the wall by itself.
    top = spin([(8, 4)], 30)[0]
    half = lambda r: turn(half_down(8, 4, r), 30)
    # In the solid the gaps meet a little outside of the edge: through the middle they took so much of the middle segment that it was the small one.
    hub = polar(*top, .4, -60)
    flesh = cut(half(5.25), *[bar(polar(*hub, 2, a+180), polar(*hub, 9, a), AIR) for a in (90, 150)])
    add('orange', 'square', *shell(0, ease(half(7.75), .75)), *[pen(polar(*top, .9, a), polar(*top, 7, a)) for a in (90, 150)],
        solid=plates(0, ease(cut(half(7.75), disc(*top, 6.25)), .5), *apart(ease(flesh, .5))))
    # The seam comes out of the cleft and runs down one cheek. The leaf is long and lies: upright it was that of `apple`. Two leaves were a bow.
    # Both faces have one seam, and it crosses the cleft in its middle: in the solid it runs out there, between two shoulders alike.
    cheek, tip, side = (10, 8.75, 4.5), (8, 13.75, 1.25), 8
    over = lambda w: (16-w[0], *w[1:])
    cleft = *valley(over(cheek)[:2], 4.5, cheek[:2], 4.5, .5, -1), -.5
    x, y = min(circle_circle_intersect(cheek[:2], side-4.5, tip[:2], side-tip[2], s)[0] for s in (1, -1))
    fruit, seam = round_(over(cheek), cleft, cheek, (x, y, side), tip, (16-x, y, side)), lambda a: circle_arc(3, 7, 5.5, a, 40)
    leaf = ease(almond(10.5, 2.1, 2.25, 3, -25), .5)
    add('peach', 'square', *shell(0, fruit), curve(0, seam(-21)), *steady(1, leaf), pivots=[(8, 4)],
        solid=(*plates(0, ease(cut(fruit, ribbon(seam(-40))), .5)), *plates(1, leaf)))
    # A neck on a belly wider than it is high, and a hollow between them: without the hollow this is `avocado`. On one large circle the neck was
    # swallowed, and at 16 px the fruit was a drop. The belly is closed below by a flatter circle: a straight foot gave it two corners.
    neck, belly, floor = (8, 5.25, 2.75), (9, 10.45, 4.25), 6
    hollow = *max(valley(neck[:2], neck[2], belly[:2], belly[2], 6, s) for s in (1, -1)), -6
    low = 8, belly[1]-sqrt((floor-belly[2])**2-1), floor
    add('pear', 'upright', *shell(0, round_(neck, hollow, belly, low, over(belly), over(hollow))), curve(0, circle_arc(11.5, 4.25, 3.5, 180, 225)),
        pivots=[(9, 1.75)])
    # The rice is three rounds of a heap, white in the solid too: under one arch it was a bun, and with grains on it a face. No sticks: standing in
    # the rice they are what is set before the dead. The foot is a mass in both: as part of the outline it gave the bowl two knees.
    dish, foot = ease(box(1, 7.5, 15, 14, [.75, .75, 5.75, 5.75]), .5), lambda top: box(5.25, top, 10.75, 15, [.25, .25, .5, .5])
    low, high, rim = (4.4, 6.4, 2), (8, 4.5, 2.75), 8
    dip, start = (*valley(low[:2], low[2], high[:2], high[2], .75, -1), -.75), low[0]-sqrt(low[2]**2-(rim-low[1])**2)
    heap = curve(0, belt((start, rim, 0), low, dip, high, over(dip), over(low), (16-start, rim, 0), closed=False))
    add('rice-bowl', 'square', *shell(0, dish), *steady(0, foot(13.25)), heap, solid=(*plates(0, ease(join(dish, foot(12)))), heap))


def keycap(add):
    # The front of the cap under its face makes a key of it: without that it is a square with a sign in it. It stands in the square of `parking`
    # and is round on all sides: higher than wide, with a letter and a strip at its foot, it was `dictionary`. Face and front are lines of the pen
    # on the same two axes, so the sides stay one wall at every pen, and the face can go down along the front. The letter has no closed white, as
    # an A has, and its arms are long: short ones ran into its stem at 12 px. A caret was `square-chevron-up`, a short line the handle of a drawer.
    left, right, top, foot, seam, face = 1.5, 14.5, 1.5, 14.5, 10.75, [3.25, 3.25, 2.5, 2.5]
    x, y, w, h = 6.125, 6.5, 3.75, 1.75
    front = bend([(left+PEN/2, 7), (left+PEN/2, foot-PEN/2), (right-PEN/2, foot-PEN/2), (right-PEN/2, 7)], [0, 1.5, 1.5, 0])
    letter = [pen((x, y-h), (x, y+h), part=1), pen((x+w, y-h), (x+.75, y), (x+w, y+h), part=1)]
    # The line in the seam lies on the foot of the face. That is round, and without the line the white under it ended in two little tips.
    seam_line = pen((left+PEN/2, seam), (right-PEN/2, seam), part=1)
    # In the solid the front is a plate with a level top. Where it followed the round of the face it had two horns, and the face lay in a dish.
    add('keycap', 'square', front, wall(1, box(left, top, right, seam+PEN/2, face)), seam_line, *letter, pivots=[(8, 8), (8, y)],
        solid=(*plates(0, box(left, seam+1, right, foot, [.5, .5, 2.25, 2.25])), *plates(1, box(left, top, right, seam, face)),
               *carved(letter, True)))


def draw_places_and_fruit(add):
    buildings(add)
    faces(add)
    food(add)


def draw_keys_and_blocks(add):
    keycap(add)
    # The sign stands where the cross of `volume-mute` does, and the speaker where it stands in all of them.
    for name, sign in (('volume-plus', plus(12, 8)), ('volume-minus', minus(12, 8))):
        add(name, 'tray', _speaker(), *sign, pivots=[(8, 8), (12, 8)], seated=False)
    # The second bolt stands where `zap-auto` has its letter and `zap-off` its cross. It is the first once more, smaller and filled, so their slants
    # run side by side: the slim one of `plug-charging` leans another way. Two of one size in a row are a sign nobody wants, and of one that only
    # looked out behind the first nothing was left but a crack.
    bolt, body = small_bolt(.8)
    second = steady(1, poly([(13.25, 7), (8.625, 12), (11, 12), (11, 15.5), (15.625, 10.5), (13.25, 10.5)], [.5, .5, .25, .5, .5, .25]))
    add('zap-double', 'square', bolt, *second, pivots=[(8, 8), (12.125, 11.25)], solid=(*body, *second))
    # Boxes of the size of `layout-grid`. Three share their walls, so those are lines on common axes; the fourth is on its way to them. In the
    # solid what is joined has hard corners towards the seam and looks larger for it, so the loose one is half a unit more.
    a, b, c = 1.75, 6.25, 10.75
    d, e, f = 5.25, 9.75, 14.25
    heap = 'U', 0, 0, fillet_chain([(a, d), (b, d), (b, e), (c, e), (c, f), (a, f)], [1.25, 1.25, .25, 1.25, 1.25, 1.25], True)
    joined = [box(x, y, x+5, y+5, r) for x, y, r in (
        (1, 4, [1.75, 1.75, .25, .25]), (1, 10, [.25, .25, .25, 1.75]), (7, 10, [.25, 1.75, 1.75, .25]))]
    add('blocks', 'square', heap, pen((a, e), (b, e)), pen((b, e), (b, f)), wall(1, box(9, 1, 15, 7, 2)), pivots=[(8, 8), (12, 4)],
        solid=(*plates(0, *joined), *plates(1, box(9.5, 1, 15, 6.5, 1.75))))


def draw(add):
    draw_places_and_fruit(add)
    draw_keys_and_blocks(add)
