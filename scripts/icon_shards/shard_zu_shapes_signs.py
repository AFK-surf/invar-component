"""Solids and shapes, lines, and signs in a ring, a heart and a star."""
from math import acos, cos, degrees, pi

from icon_bodies import CORNER, RING, carved, cross, dot, five_star, heart_line, little_heart, minus, play_mark, plus, tick
from icon_cut import apart, bar, box, common, cut, disc, ease, grow, join, oval, pen, plates, poly, shell, trim
from icon_geom import belt, circle_arc, ellipse_arc, fillet_chain, polar, rising
from icon_parts import bead, star
from icon_shards.shard_zc_text_math import plain

BALL = disc(8, 8, 7)


def bodies(add):
    # Its equator, seen a little from above, is one circle from rim to rim. Half an ellipse runs into the rim along it, and the two are a
    # lump there.
    y, r = .75, 9.5
    half = degrees(acos((r*r+(8-y)**2-6.25**2)/(2*r*(8-y))))
    add('sphere', 'disc', RING, ('T', 0, 0, circle_arc(8, y, r, 90+half, 90-half)),
        solid=(RING, ('Q', 0, 0, circle_arc(8, y, r, 91+half, 89-half))))
    # The near side of the ring is a little wider than the far one: with its hole in the middle it was an eye.
    ring, hole = ('V', 0, 0, ellipse_arc(8, 8, 7, 6, 0, 360)), lambda kind, less: (kind, 0, 0, ellipse_arc(8, 7.75, 4-less, 2.75-less, 0, 360))
    add('torus', 'tray', ring, hole('V', 0), solid=(ring, hole('Q', .5)), body=plates(0, cut(oval(8, 8, 7, 8, 5), oval(8, 7.75, 4, 6, 2))))
    # It lies on one side and shows its end. It is turned less than `cube`: at the angle of that one it falls over.
    top, left, right = (5, 4.5), (.25, 14.25), (9.75, 14.25)
    hull = poly([top, (10.5, 1.75), (15.25, 11.5), right, left], 1.25)
    edge = lambda t: (top[0]+t*(right[0]-top[0]), top[1]+t*(right[1]-top[1]))
    add('prism', 'square', *shell(0, hull), pen(edge(.1), edge(.9)), solid=plates(0, *apart(ease(cut(hull, bar(edge(-.4), edge(1.4))), .5))))


def figures(add):
    plain(add, 'parallelogram', 'tray', poly([(4.25, 3), (15.75, 3), (11.75, 13), (.25, 13)], [1.25, 1, 1.25, 1]))
    plain(add, 'semicircle', 'strip', ease(common(BALL, box(-1, -1, 17, 8, 0)), 1))
    plain(add, 'quarter-circle', 'square', ease(common(disc(1.5, 14.5, 13), box(1.5, -1, 16, 14.5, 0)), 1.5))
    add('rectangle-vertical', 'narrow', ('B', 0, 11, [(3, 1), (13, 1), (13, 15), (3, 15)]))
    # The lines come in from the rim and leave the middle free. `target` has them outside, and a dot.
    ways = 0, 90, 180, 270
    add('crosshair', 'disc', RING, *[pen(polar(8, 8, 6.25, a), polar(8, 8, 3, a)) for a in ways],
        solid=plates(0, *apart(ease(cut(BALL, *[bar(polar(8, 8, 9, a), polar(8, 8, 2.5, a)) for a in ways])))))


def measures(add):
    # The two ends of what is measured are dots. It runs up to the right, where `ban` runs down. In the solid a dot on the rim stands free,
    # or it is lost in the disc.
    middle, out, back = (8, 8), polar(8, 8, 6.25, -45), polar(8, 8, 6.25, 135)
    for name, start, slot, ends in (('radius', middle, join(disc(*middle, 1.75), bar(middle, out)), [out]),
                                    ('diameter', back, bar(back, out), [out, back])):
        dots = [disc(*p, 1.75) for p in ends]
        add(name, 'disc', RING, pen(start, out), bead(*start, 1.75), bead(*out, 1.75),
            solid=plates(0, *apart(ease(cut(BALL, slot, *[grow(d) for d in dots]))), *dots))


def lines(add):
    # The slope of `line`, and nothing at its ends: what is said is how the line is drawn.
    add('line-dashed', 'square', *[pen((x, 16-x), (x+2.25, 13.75-x)) for x in (1.75, 6.875, 12)])
    add('line-dotted', 'square', *[bead(x, 16-x, 1) for x in (2, 5, 8, 11, 14)])
    # Three even bends along the diagonal, and both ends run out alike. On the level they are a sine or an M.
    free = belt((-8, 1.25, 0), (-4.75, -1.25, 2.25), (0, 1.25, -2.25), (4.75, -1.25, 2.25), (8, 1.25, 0), closed=False)
    add('squiggle', 'square', ('U', 0, 0, rising(free)))
    # One knot of `vector`, and the curve goes through it: a quarter of a circle comes in from below and its double goes on. With a second knot and a
    # handle it was an arm with joints. Both halves begin at the knot, so the line that is drawn grows out of it.
    knot = box(5.5, 5.5, 10.5, 10.5, 1.25)
    ahead = trim(circle_arc(14.25, 8, 6.25, 180, 270), grow(knot, -.75))[0]
    curve = [('U', 1, 0, run) for run in (ahead, [(16-x, 16-y) for x, y in ahead])]
    add('spline', 'square', *curve, *shell(0, knot), pivots=[(8, 8), (8, 8)], solid=(*curve, *plates(0, knot)))


# The frame of `alert-octagon`: eight equal sides about a circle of 14.
OCTAGON = 'B', 0, 6, [polar(8, 8, 7/cos(pi/8), 22.5+45*i) for i in range(8)]
# The heart of `heart-off` and the star of `star-off`: whole, smaller, and at least one unit clear of what stands on `CORNER`.
LESSER = {'heart': ('V', 0, 0, [(1+.8*(x-1), 1+.8*(y-2)) for x, y in heart_line(cleft=.625)]),
          'star': ('B', 0, 3, [(.75+.7*(x-1), .75+.7*(y-1.25)) for x, y in five_star()[0][3]])}


def signs(add):
    def held(name, frame, *mark, turn=(8, 8)):
        add(name, 'disc', frame, *carved(mark), pivots=[(8, 8), turn])

    # The pause of this row is `status-paused`, with bars 7 high. So the triangle is 7 high too, long as that of `play`, and all three of its
    # corners have 1.5 of air. The square is 7 from corner to corner, for it fills its box and they do not. It has the small corners of the
    # triangle: rounder ones bring it near `circle-dot`.
    held('circle-play', RING, *plates(1, play_mark(5.5, 8, 6.5, 7)))
    held('circle-stop', RING, *plates(1, box(5.5, 5.5, 10.5, 10.5, .75)))
    # The dots of `message-dots`: as far from each other as from the wall.
    add('circle-more', 'disc', RING, *[p for i, x in ((1, 4.75), (2, 8), (3, 11.25)) for p in dot(x, 8, part=i)])
    # Both are as wide as the plus of `plus-circle`. The heart is heavy at its head and stands a little lower than its box would. The star is a
    # size larger than in `message-star`: there is more white round it, and as small as that it comes near `circle-dot` at 12 px.
    held('circle-heart', RING, *plates(1, little_heart(8, 7, 1.75)), turn=(8, 8.25))
    held('circle-star', RING, *plates(1, star(8, 8.25, 4.25, .5)), turn=(8, 8.25))
    held('octagon-x', OCTAGON, *cross(8, 8, 2.25))


def given(add):
    # What `heart-off` and `star-off` began: the mark stands beside the drawing and not in it, because in a star there is no room for one, and a
    # heart that holds a plus is a clinic. A body that gives way to the mark loses what it is known by, the one its tip, the other a foot.
    # They take turns in one place of a menu, so all of them keep the seat of those two, and nothing jumps when the plus becomes a minus.
    for name, body in LESSER.items():
        for word, mark in (('plus', plus(*CORNER)), ('minus', minus(*CORNER)), ('check', tick(11.875, 12.25))):
            add(f'{name}-{word}', 'square', body, *mark, pivots=[(8, 8), CORNER], seated=False)


def broken(add):
    # A crack of three legs, the last as long and as steep as the first. It comes out of the cleft, where a heart gives way, and ends well before
    # the tip, so the halves still hang together and the white under it stays open at 12 px. Parted right through, each half with a wall of its
    # own, it was a grey patch there. In the solid it is a line of the pen, so the heart keeps the size of `heart` at every pen: at one unit the
    # crack was grey, and cut out of a plate it gaped under the light pen.
    run = [(8, 4.25), (6.5, 6.5), (9.5, 8), (8, 10.25)]
    body = 'V', 0, 0, heart_line()
    add('heart-broken', 'square', body, ('U', 0, 0, fillet_chain(run, [0, .5, .5, 0])), pivots=[(8, 8)],
        solid=(body, ('Q', 0, 0, fillet_chain([(8, 0), *run], [0, 1, 1, 1, 0]))))


def draw_shapes(add):
    bodies(add)
    figures(add)
    measures(add)
    lines(add)


def draw_signs(add):
    signs(add)
    given(add)
    broken(add)


def draw(add):
    draw_shapes(add)
    draw_signs(add)
