"""What food is ordered, carried and kept in, and the tools it is made with: a menu, a bag, a lunchbox, a cool box, a pin, a ladle."""
from math import sqrt

from icon_bodies import carved
from icon_cut import bar, box, cut, disc, ease, grow, join, pen, plates, poly, rails, round_, shell, turn
from icon_geom import circle_arc, circle_line_tangent, fillet_chain, line, spin
from icon_parts import behind, bend, curve, half, lean, leaned, lobed, moored, rim


def eating_out(add):
    # The card of `greeting-card`, upright, and a dish under its cover on it. A plain sheet with a fork was a sign on a wall, and with its back
    # leaf looking out on the right it was a mug. The cover stands clear of the dish, or it is a bell. The line of the leaf runs on into those of
    # the page, so that at the foot both turn on one circle: ended on the fold it had a dent there, or a square end that looked out.
    x, y, r = 9.5, 8.5, 2.5
    meal = ease(join(ease(half(x, y, r), .5), box(x-.75, y-r-1, x+.75, y-1, [.75, .75, 0, 0]))), bar((x-2.75, y+1.75), (x+2.75, y+1.75))
    page = 'U', 0, 0, fillet_chain([(5.25, 3), (13.75, 1.75), (13.75, 13), (5.25, 14.25)], [.25, 1.25, 1.25, .25], True)
    lower = circle_line_tangent((5.5, 13.96), .25, (2.25, 13), -1)
    fall, rise = (lower[1]-13)/(lower[0]-2.25), 1.25/8.5  # the slopes of the two lines that meet there
    turn_at, on = (14.25+rise*5.25-13+fall*2.25)/(fall+rise), lambda x, y: (x, y-rise*(x-5.25))
    cover = bend([on(6, 3), (5.25, 3), (2.25, 1.75), (2.25, 13), on(turn_at, 14.25), on(6, 14.25)], [0, .25, .75, .75, .25, 0], 1)
    add('menu-card', 'square', page, *plates(0, *meal), cover, pivots=[(8, 8), (5.25, 8.5)],
        solid=(*plates(0, cut(poly([(5.75, 2.2), (14.5, .9), (14.5, 13.65), (5.75, 14.95)], [.25, 2, 2, .25]), *meal)),
               *plates(1, poly([(1.5, .6), (4.75, 2), (4.75, 14.9), (1.5, 13.5)], [1.25, .25, .25, 1.25]))))
    # The fold at the top is a mass, as the band of `calendar`: with a line for it there was room for half a fork, and that was a trident, and a
    # heart under a heavy pen. It lies under the wall and not along its edge, for a slanting wall stands a little off the drawing. The fork is
    # that of `utensils`. Straight, the bag was a packet of seeds.
    side = lambda y: 2.25-(y-1)/14
    paper = lambda top, foot, r: poly([(side(top), top), (16-side(top), top), (16-side(foot), foot), (side(foot), foot)], r)
    fork = lambda y: (bend([(5.25, y), (5.25, y+3.25), (10.75, y+3.25), (10.75, y)], [0, 2.5, 2.5, 0]), pen((8, y), (8, y+6.25)))
    fold = [paper(1, 3.5, [1, 1, .25, .25]), poly([(2.75, 1.5), (13.25, 1.5), (13.25, 3.5), (2.75, 3.5)], .25)]
    add('takeout-bag', 'square', *shell(0, paper(1, 15, [1, 1, 1.75, 1.75])), *plates(0, fold[1]), *fork(5.5),
        solid=(*plates(0, fold[0], paper(4.5, 15, [.25, .25, 1.75, 1.75])), *carved(fork(6.5), True)))
    # The case of `pet-carrier` with even corners. A seam and a clasp made `toolbox` of it, and a round lid `handbag`: what is in it names it.
    # The stalk is one plate with the apple. As a line it grew into the wall with the pen and was the fuse of a bomb, upright it made a fig,
    # and a leaf that stands free is somebody's mark.
    case, grip = box(1, 4, 15, 14.5, 2.75), bend([(5.25, 4.5), (5.25, 1.75), (10.75, 1.75), (10.75, 4.5)], [0, 1, 1, 0])
    stalk = turn(box(7.25, 6.5, 8.75, 9.75, [.5, .5, 0, 0]), 30, (8, 9.25))
    apple = ease(join(lobed((6.75, 9.75, 1.75, .5), (9.25, 9.75, 1.75, 0), (9, 10.75, 1.5, .5), (7, 10.75, 1.5, 0)), stalk))
    add('lunchbox', 'square', *shell(0, case), grip, *plates(0, apple), pivots=[(8, 1.75)], solid=(*plates(0, cut(case, apple)), grip))
    # A lid that stands out over the box and a bow from side to side. The flake has no barbs: there is room for three lines. They are as long as
    # the white takes them, or a heavy pen closes the flake. It stands in the middle of the white, and in the solid that is the box under the lid.
    flake = lambda y: [('S', 0, 0, spin([(8, y-2.5), (8, y+2.5)], a, (8, y))) for a in (0, 60, 120)]
    lid, bow = pen((1.75, 4.75), (14.25, 4.75)), bend([(4, 4.75), (4, 1.75), (12, 1.75), (12, 4.75)], [0, 1.5, 1.5, 0])
    tub = bend([(2.5, 4.75), (2.5, 14.25), (13.5, 14.25), (13.5, 4.75)], [0, 1.5, 1.5, 0])
    add('cooler', 'square', tub, lid, bow, *flake(9.5), pivots=[(8, 1.75)],
        solid=(lid, *plates(0, box(1.75, 6.5, 14.25, 15, [.25, .25, 2.25, 2.25])), *carved(flake(10.75), True), bow))
    # Known by the groove a hand holds it by. A cap that stood out over a waist was a hydrant, and beside `baby-bottle` its twin. Cap and body are
    # one outline, so they are flush at every pen.
    edge = [(3.75, 3.25), (12.25, 3.25), (12.25, 7.75), (11.25, 9.25), (12.25, 10.75), (12.25, 15), (3.75, 15), (3.75, 10.75), (4.75, 9.25), (3.75, 7.75)]
    flask = poly(edge, [1.75, 1.75, 1.25, 1.25, 1.25, 2, 2, 1.25, 1.25, 1.25])
    cap = ease(join(box(3.75, 3.25, 12.25, 5.75, [1.75, 1.75, .25, .25]), box(6.5, 1, 9.5, 4, [.75, .75, 0, 0])))
    add('water-bottle', 'upright', *shell(0, flask), *plates(0, cap), solid=plates(0, *behind(flask, cap), cap))


def tools(add):
    # Three sizes, the smallest a dot: as a ring it had a pinhole. One gleam, in the largest.
    add('bubbles', 'square', *plates(0, disc(13.75, 10.75, 1.25)), ('C', 1, 0, [(12.25, 3.75), (2.75, 0)]), ('C', 2, 0, [(6, 10), (5, 0)]),
        ('Q', 2, 0, circle_arc(6, 10, 1.75, 180, 270)), pivots=[(13.75, 10.75), (12.25, 3.75), (6, 10)])
    # The worm is one line whose slopes are alike, as the front of a screw is seen. It swings wide and lies flat, so there is white between its
    # turns under a heavy pen. Bars of their own under the handle were a spring.
    worm = bend([(8, 3), (8, 4.75), (12, 6), (4, 8.5), (12, 11), (4, 13.5), (8, 14.75)], [0, .75, 1, 1, 1, 1, 0])
    add('corkscrew', 'square', *plates(0, box(2.5, 1, 13.5, 3.5, 1.25)), worm, soft=True)
    roll, ends = box(5, 2.75, 11, 13.25, 1.25), [box(6.75, *b) for b in ((-1.25, 9.25, 5, [1.25, 1.25, 0, 0]), (11, 9.25, 17.25, [0, 0, 1.25, 1.25]))]
    add('rolling-pin', 'square', *shell(0, lean(roll)), *plates(0, *[lean(ease(cut(b, grow(roll, -.5)))) for b in ends]), pivots=[(8, 8)],
        solid=plates(0, lean(roll), *[lean(p) for b in ends for p in behind(b, roll)]))
    # The slice is `bread` at two thirds, wider at its lobes than where it stands: straight, it was the bow of a padlock. The lobes are so large that
    # the white in them is round too. Its sides are plumb below them, so it goes down into its slot and is only shorter for it.
    # Its knob is a dot, which keeps its size: a lever as a line filled the case from top to foot under the heaviest pen.
    case, knob = box(1, 7, 15, 14, [2.75, 2.75, 1.25, 1.25]), disc(11.25, 10.5, 1)
    waist = 3.25+sqrt(3**2-2**2)  # where the hollow of .75 below the crust touches it
    slice_ = round_((5.25, 3.25, 2.25), (10.75, 3.25, 2.25), (12.75, waist, -.75), (11.75, 9.5, .25), (4.25, 9.5, .25), (3.25, waist, -.75))
    toast, feet = rails(1, moored(slice_, case)), [pen((x, 13), (x, 14.25)) for x in (4.25, 11.75)]
    add('toaster', 'square', *shell(0, case), *toast, *plates(0, knob), *feet, pivots=[(8, 8), (8, 7)],
        solid=(*plates(0, cut(case, knob)), *toast, *feet), soft=True)
    # One line in the blade makes two slots of its white, and it is the shaft run on. Leaning as `whisk` does, with its grip.
    blade, grip = poly([(4.25, 1), (11.75, 1), (11.25, 7.75), (4.75, 7.75)], [1.25, 1.25, 1.75, 1.75]), lean(box(6.75, 12, 9.25, 17.25, 1.25))
    slots = [bar((8+s*1.375, 2.5), (8+s*1.25, 6)) for s in (-1, 1)]
    add('spatula', 'square', *shell(0, lean(blade)), leaned(0, (8, 1.75), (8, 13)), *plates(0, grip), pivots=[(4, 12)],
        solid=(*plates(0, lean(cut(blade, *slots)), grip), leaned(0, (8, 7), (8, 13))))
    # Hook, shaft and bowl are one line, and the rim closes it.
    ladle = curve(0, circle_arc(12.25, 3.25, 1.5, 0, -180), line((10.75, 3.25), (10.75, 9.75)), circle_arc(6.25, 9.75, 4.5, 0, 180),
                  line((1.75, 9.75), (1.75, 8.75)), circle_arc(2.25, 8.75, .5, 180, 270), line((2.25, 8.25), (10.75, 8.25)))
    bowl = plates(0, poly([(1.75, 8.25), (10.75, 8.25), (10.75, 14.25), (1.75, 14.25)], [.25, .25, 4.5, 4.5]))
    add('ladle', 'square', ladle, pivots=[(10.75, 3.25)], solid=(ladle, *bowl), body=bowl)
    # A board alone is a bag or a weight: the knife beside it says what it is for. The handle is so wide that a whole unit of white stands round
    # its hole: with less the neck was grey at 16 px.
    edge = [(2.75, 1), (9.25, 1), (9.25, 5.5), (11, 5.5), (11, 15), (1, 15), (1, 5.5), (2.75, 5.5)], [2.5, 2.5, .5, 1.25, 1.75, 1.75, 1.25, .5]
    hole, knife = disc(6, 4.25, .75), poly([(12, 1), (15, 1), (15, 15), (13.25, 15), (13.25, 9.5), (12, 9.5)], [2.5, .5, .75, .75, .25, .5])
    add('cutting-board', 'square', rim(0, *edge), *plates(0, hole, knife), solid=plates(0, cut(poly(*edge), hole), knife))


def draw(add):
    eating_out(add)
    tools(add)
