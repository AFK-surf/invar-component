"""Lists, letters, the signs of print and of mathematics."""
from math import asin, atan, cos, degrees, pi, radians, sqrt, tan
from icon_bodies import bang, carved, cross, dot, minus, plus, RING
from icon_cut import box, common, cut, ease, grow, pen, plates, poly, shell, turn
from icon_geom import (
    arrowhead, chain, circle_arc, ellipse_arc, fillet_chain, line,
    polar)
from icon_parts import bead, bend, curve, numeral, star, steady
from icon_shards.shard_c_files_ui_media_type import MARKS, _quote
from icon_shards.shard_s_signs_letters import capital_a, capital_t, small_a, small_b, stroke
from icon_shards.shard_v_code import LENS

LIST = 3.75, 8.25, 12.75    # the rows of `list`
TALL = 4.25, 11.75          # the two rows of `doc-checklist`


def spread(y, left=1.75):
    """The arrow of `line-height`, lying: from side to side, a head at both ends. It stands still, and what it speaks of goes apart."""
    return [pen((left+.9, y), (13.35, y)), *[('L', 0, 0, arrowhead((x, y), way, 2.25)) for x, way in ((left, 180), (14.25, 0))]]


def beside(x, *heights, part=1):
    """Rows that begin at `x` and run to the right edge, each a part of its own."""
    return [pen((x, y), (14.25, y), part=part+i) for i, y in enumerate(heights)]


def lists(add):
    # The dash is much longer than the dot of `list` is wide, and the row gives it that length. A little longer, it was a dot at 12 px.
    add('list-dash', 'strip', *[pen((1.75, y), (4.25, y)) for y in LIST], *beside(7.5, *LIST))
    # Each step is as wide as a dot, so the third row is still a row.
    add('list-indent', 'strip', *[p for i, y in enumerate(LIST) for p in (bead(2.25+2.5*i, y, 1.25), *beside(6+2.5*i, y, part=i+1))])
    # `doc-checklist` with nothing ticked: its rows, and rings where its ticks are. Open in the solid too, or they are the dots of `list`.
    add('list-unchecked', 'square', *[curve(0, circle_arc(4, y, 2.25, 0, 360)) for y in TALL], *beside(9, *TALL))
    # The rows and the place of `list-plus`, and the star of `message-star`. A star before each row was two blots at 12 px.
    add('list-star', 'square', *[pen((1.75, y), (x, y)) for x, y in ((14.25, 2.75), (7.25, 7.25), (5.75, 11.75))],
        *plates(1, star(11.25, 10.75, 3.75, corner=.5)), pivots=[(8, 8), (11.25, 10.75)])


def pictures(add):
    # A picture that small is a tile. As a frame it was a box to tick.
    add('media-list', 'square', *plates(0, *[box(1, y, 7, y+5, 1.25) for y in (1.5, 9.5)]),
        *[pen((9.5, y), (x, y), part=i+1) for i, (x, y) in enumerate(((14.25, 2.25), (12, 5.75), (14.25, 10.25), (12, 13.75)))])
    # The hill is a mass here: with the line of `image` there were two whites under a pixel in so small a frame. The picture is as high as
    # two rows and one goes on under it. With two under it there was no room for the picture.
    frame, rows = box(1, 2, 9.5, 10, 2), [*beside(12, *LIST[:2]), *beside(1.75, LIST[2], part=3)]
    peak = poly([(-4.75, 13.25), (4.25, 5.25), (13.25, 10.75)], [0, .75, 0])
    hill = lambda inset: ease(common(peak, grow(frame, -inset)), .25)
    add('text-wrap-image', 'square', ('B', 0, 8, [(1, 2), (9.5, 2), (9.5, 10), (1, 10)]), *steady(0, hill(.75)), *rows,
        solid=(*plates(0, cut(frame, hill(1.5))), *rows))
    # The same rows, and a letter that is as high as two of them and clear of the third.
    add('drop-cap', 'square', *capital_a(4.75, 1.75, 9.25, 3, 7.25), *beside(10.75, *LIST[:2]), *beside(1.75, LIST[2], part=3))


def places(add):
    # It comes from beside the rows and goes in before the first or after the last. The head brings a piece of the line along, as that
    # of `text-wrap` does, so the line gets longer as it goes. The bend is that of `corner-down-right`.
    for name, at in (('text-insert', lambda y: y), ('text-append', lambda y: 16-y)):
        way = bend([(1.75, at(14.25)), (1.75, at(4.25)), (12, at(4.25))], [0, 3, 0])
        add(name, 'square', way, *[pen((5.75, at(y)), (14.25, at(y))) for y in (10.25, 14.25)],
            pen((10, at(4.25)), (13.35, at(4.25)), part=1), ('L', 1, 0, arrowhead((14.25, at(4.25)), 0, 2.5)))
    # Words are the blocks of `redact`. As lines of the pen they were a broken line under an arrow.
    add('word-spacing', 'square', *spread(5.25), *plates(1, box(1, 11, 6.25, 14, 1)), *plates(2, box(9.75, 11, 15, 14, 1)))
    # `line-height` turned by a quarter, for rows that run down the page.
    add('column-spacing', 'square', *spread(4.25, 2.25), *[pen((x, 9.25), (x, 14.25), part=i) for i, x in enumerate((8.25, 3.75, 12.75))])


def quotes(add):
    # The bars beside a quote say how deep it is, and the arrow in its middle row where it goes, as the chevron of `doc-indent` does. With
    # a triangle and no rows they were the keys of a player.
    for name, bars, left, way in (('quote-level-up', (1.75, 4.75), 8.25, 0), ('quote-level-down', (1.75,), 5.25, 180)):
        tail, tip = (14.25, left) if way else (left, 14.25)
        add(name, 'square', *[pen((x, 1.75), (x, 13.75)) for x in bars], *[pen((left, y), (14.25, y)) for y in (2.25, 13.25)],
            pen((tail, 7.75), polar(tip, 7.75, .9, way+180), part=1), ('L', 1, 0, arrowhead((tip, 7.75), way, 2.5)))


def glass(add):
    # The T that stands for text in `text-box`, in the glass of `zoom-in`. A row in it is the minus of `zoom-out`, and a long glass over
    # a row was a key. The T is narrow for its height: with a wider bar the bold pen joins it to the ring.
    add('text-magnify', 'disc', *LENS, *[('G', 2, 0, run) for *_, run in capital_t(6.75, 4.75, 9, 1.5)], pivots=[(7, 7), (11, 11), (6.75, 6.75)])


# ---------------------------------------------------------------- letters: `foot` is the line they stand on
def letter_a(x, top, foot, half, beam):
    """`capital_a`, its beam a quarter of a unit shorter at both ends: under the bold pen the round ends looked out of the sides."""
    sides, (kind, part, side, ((a, y), (b, _))) = capital_a(x, top, foot, half, beam)
    return [sides, (kind, part, side, [(a+.25, y), (b-.25, y)])]


def capital_b(x, top, foot):
    """Both bowls are of one circle, and the lower one stands half a unit further out, as in `doc-bold`."""
    r = (foot-top)/4
    bowls = [(top+r, x+3.5-r), (foot-r, x+4-r)]
    return [stroke((x, top), (x, foot)),
            *[curve(0, line((x, y-r), (a, y-r)), circle_arc(a, y, r, -90, 90), line((a, y+r), (x, y+r))) for y, a in bowls]]


def sizes(add):
    # The letter grows and nothing else changes: one line under both, one left edge, one place for the marks. That place is half
    # a unit higher than `BESIDE`, or the small letter hangs low in its square. Both swell about the middle, as `zoom-in` does.
    for name, half, top, beam, mark in (('text-smaller', 3.25, 5, 10.25, minus), ('text-larger', 4, 2.75, 10, plus)):
        x = 1.75+half
        add(name, 'square', *letter_a(x, top, 13.25, half, beam), *mark(12.25, 3.75), pivots=[(8, 8), (12.25, 3.75)], seated=False)


def cases(add):
    # The letters of `case-sensitive` and `whole-word`, on one line and of one height. The A is a little slimmer than there, for
    # an upright stands beside its foot. Two figures join the row: three in 14 units are half as high and have no white left at 12 px.
    add('uppercase', 'square', *letter_a(4.5, 2.75, 12.75, 2.75, 9.75), *capital_b(10.25, 2.75, 12.75), seated=False)
    add('lowercase', 'square', *small_a(4, 12.75), *small_b(12, 2.75, 12.75), seated=False)
    add('numbers', 'square', *numeral(1, 1, 12.75, 4, 10, 0), *numeral(2, 9.25, 12.75, 5, 10, 0), seated=False)


def lines(add):
    # As wide as `doc-underline` stands once it is fitted, the letter as well as its lines, and one white between all three.
    cup = fillet_chain([(4.25, 1.75), (4.25, 8.25), (11.75, 8.25), (11.75, 1.75)], [0, 3.75, 3.75, 0])
    add('double-underline', 'square', curve(0, cup), *[stroke((2.75, y), (13.25, y)) for y in (11.25, 14.25)], seated=False)
    # The S of `doc-strike` without the piece between the lines: with its spine the three were a knot.
    hooks = [curve(0, circle_arc(8, 4.75, 3, 330, 180), line((5, 4.75), (5, 6.25))),
             curve(0, line((11, 9.75), (11, 11.25)), circle_arc(8, 11.25, 3, 0, 150))]
    add('double-strike', 'square', *hooks, *[stroke((1.75, y), (14.25, y)) for y in (6.25, 9.75)], seated=False)
    # The letter of `text-color` over a dotted line, which is how a word is marked that was put right.
    add('autocorrect', 'square', *letter_a(8, 1.75, 10.25, 4, 7.25), *[p for x in (2.75, 6.25, 9.75, 13.25) for p in dot(x, 13.75)],
        pivots=[(8, 8), (8, 13.75)], seated=False)
    # The stem comes down between the two heads, where they leave it room.
    add('text-width', 'square', *capital_t(8, 1.75, 8, 4.5), pen((2.65, 11.25), (13.35, 11.25)),
        *[('L', 0, 0, arrowhead((x, 11.25), way, 2.75)) for x, way in ((1.75, 180), (14.25, 0))], seated=False)


def signs(add):
    # The hook of `help-circle` as high as a letter, and both signs on one dot.
    bow = circle_arc(8, 5.5, 3, -155, 45)
    tail = circle_arc(9.5, sum(bow[-1])-9.5+1.5*2**.5, 1.5, -135, -180)
    add('question-mark', 'square', curve(0, bow, line(bow[-1], tail[0]), tail), *dot(8, 13.25, part=0), seated=False)
    add('exclamation-mark', 'square', *bang(2.75, 10, 13.25), seated=False)
    # `doc-quote`, whose marks close, turned by half a turn.
    add('quote-open', 'upright', *[row for i, x in enumerate(MARKS[::-1]) for row in steady(i, turn(_quote(x), 180))],
        pivots=[(x, 9) for x in MARKS[::-1]], seated=False)


# The box of `check-square` and `x-square`.
SQUARE = 'B', 0, 13, [(1.5, 1.5), (14.5, 1.5), (14.5, 14.5), (1.5, 14.5)]


def plain(add, name, family, shape):
    """One plate and nothing on it."""
    add(name, family, *shell(0, shape), solid=plates(0, shape))


def can(rx, ry, top=1, low=15):
    """The wall of an upright drum with a round lid and a round foot, as that of `database`."""
    lid, foot = top+ry, low-ry
    return 'V', 0, 0, chain(ellipse_arc(8, lid, rx, ry, 180, 360), line((8+rx, lid), (8+rx, foot)),
                            ellipse_arc(8, foot, rx, ry, 0, 180), line((8-rx, foot), (8-rx, lid)), closed=True)


def tapered(tip, r, foot, rx, ry):
    """The wall of a cone: a round tip, two straight sides and a round foot, every joint a tangent. A side looks out at the angle
    `way`, and it leaves the foot a little above its widest place."""
    high = foot-tip
    a = high**2+rx**2-ry**2
    way = asin((r*high-sqrt((r*high)**2+a*(rx**2-r**2)))/a)
    leaves = degrees(atan(tan(way)*ry/rx))
    crown = circle_arc(8, tip, r, 180-degrees(way), 360+degrees(way))
    base = ellipse_arc(8, foot, rx, ry, leaves, 180-leaves)
    return 'V', 0, 0, chain(crown, line(crown[-1], base[0]), base, line(base[-1], crown[0]), closed=True)


def relations(add):
    # The sign of `less-or-equal` without its line, as large and of the same angle: twice as wide as `chevron-left` and much flatter. In a
    # square frame the renderer brings a line that stands alone to 14, and it was the largest sign of its row. In a disc with a hinge it stays.
    for name, s in (('greater-than', 1), ('less-than', -1)):
        add(name, 'disc', pen((8-s*5.25, 3.25), (8+s*5.25, 8), (8-s*5.25, 12.75)), pivots=[(8, 8)])
    # The root of `radical` with its hook drawn in, so that the x stands clear of it and ends where the roof does. The x is that of `function`.
    root = bend([(1.75, 8.75), (3.25, 8.75), (5.5, 13.75), (8, 2.5), (14.25, 2.5)], [0, .75, .5, .75, 0])
    add('radical-x', 'square', root, *cross(12.25, 10.25, 2, 0))
    # As wide as the marks in `minus-circle` and `plus-circle`. The white between the two lines is that over and under them, and at 12 px
    # each of them is one row. The dots are the smallest that stay round there.
    add('equal-circle', 'disc', RING, *carved([*minus(8, 6, 2.75), *minus(8, 10, 2.75)]), pivots=[(8, 8)])
    add('divide-circle', 'disc', RING, *carved(minus(8, 8, 2.75)), *dot(8, 4.875), *dot(8, 11.125), pivots=[(8, 8)])
    add('square-minus', 'square', SQUARE, *carved(minus(8, 8, 2.75)), pivots=[(8, 8)])


def graphs(add):
    # One curve on two and on three axes: it stands two units clear of both lines beside it and ends where they do. One that ran through the
    # upright gave it a second bar, and with two bars and an arm it was the sign of a currency. The axes of the first cross, which those of
    # `chart-line` do not. The second has those of `axis` without their heads; a solid sheet over them was a flag, and the one dark spot.
    for name, x, axes in (('graph-2d', 4.75, [pen((4.75, 1.75), (4.75, 14.25)), pen((1.75, 11.25), (14.25, 11.25))]),
                          ('graph-3d', 6, [pen((6, 10), p) for p in ((6, 1.75), (14.25, 10), (1.75, 14.25))])):
        r = 14.25-x-3.5
        add(name, 'square', *axes, ('T', 1, 0, circle_arc(14.25-r, 1.75, r, 90, 0)), pivots=[(8, 8), (8, 8)])


def bodies(add):
    # Seen from the front and a little from the side, as `axis` is: on its corner it is the box of `project`. The lid and the side are
    # mirrors of each other over the edge between them.
    hull, over = poly([(1, 6), (6, 1), (15, 1), (15, 10), (10, 15), (1, 15)], 1.5), lambda pts: [(16-y, 16-x) for x, y in pts]
    lid = [(1.25, 5.75), (6, 1), (14.25, 1), (9.5, 5.75)]
    add('cube', 'square', *shell(0, hull), pen((1.75, 6.25), (9.75, 6.25), (9.75, 14.25)), pen((9.75, 6.25), (14.25, 1.75)),
        solid=plates(0, *[poly(face, [.5, 1.5, .5, .5]) for face in (lid, over(lid))], box(1, 6.75, 9.25, 15, [.5, .5, .5, 1.5])))
    # Narrower than `database` and with a rounder lid, for it has no bands to be known by.
    drum = can(5.75, 2.75)
    add('cylinder', 'upright', drum, ('E', 0, 0, [(8, 4.25), (5.75, 2.75), (0, pi)]),
        solid=(drum, ('Q', 0, 0, ellipse_arc(8, 3.75, 6.25, 3.25, 165, 15))))
    # The far rim of its foot is seen too. Without it, it is a triangle that bulges. The slit in the solid is flatter than that rim, or
    # the upper part ends in two points.
    hull = tapered(2, 1, 12.25, 6.5, 2.75)
    add('cone', 'square', hull, ('E', 0, 0, [(8, 12.75), (6.5, 2.75), (radians(202), radians(136))]),
        solid=(hull, ('Q', 0, 0, ellipse_arc(8, 12.5, 8, 2.5, 200, 340))))


def shapes(add):
    # No mark in its right angle: the square there and the wall round it closed up at 12 px.
    plain(add, 'right-triangle', 'square', poly([(1.5, -.75), (16.75, 14.5), (1.5, 14.5)], 1.5))
    # The frame of `alert-octagon`.
    plain(add, 'octagon', 'disc', poly([polar(8, 8, 7/cos(pi/8), 22.5+45*i) for i in range(8)], 1.5))
    # Lower than `rectangle` and `oval`: its straight sides are what tells it from the one, its height from the other.
    plain(add, 'capsule', 'strip', box(1, 4, 15, 12, 4))
    add('oval', 'strip', ('V', 0, 0, ellipse_arc(8, 8, 7, 5, 0, 360)))


def draw_lists(add):
    lists(add)
    pictures(add)
    places(add)
    quotes(add)
    glass(add)


def draw_letters(add):
    sizes(add)
    cases(add)
    lines(add)
    signs(add)


def draw_mathematics(add):
    relations(add)
    graphs(add)
    bodies(add)
    shapes(add)


def draw(add):
    draw_lists(add)
    draw_letters(add)
    draw_mathematics(add)
