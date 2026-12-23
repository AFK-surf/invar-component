"""Arrows in a frame, from a line and round a corner, and what sorts, turns and repeats."""
from math import sqrt

from icon_bodies import CORNER, RING, arrow, carved, cross
from icon_cut import PEN, bar, box, cut, pen, plates, poly, shell
from icon_geom import arrowhead, belt, chain, circle_arc, ellipse_arc, line, polar, round_arrow
from icon_parts import bead, bend, curve, numeral
from icon_shards.shard_r_arrows_shapes import turned
from icon_shards.shard_zc_text_math import SQUARE

WAYS = dict(up=-90, down=90, left=180, right=0)


def steps(add):
    # The line of code is a dot, and it lies on one level for all three. The arrow comes down on it, leaves it, or goes over it and comes down
    # beside it: its head points down there too, or it was a `redo`.
    here = lambda x: bead(x, 13.5, 1.5)
    add('step-into', 'square', here(8), pen((8, 1.75), (8, 8.6), part=1), ('L', 1, 0, arrowhead((8, 9.5), 90)), pivots=[(8, 13.5), (8, 9.5)])
    add('step-out', 'square', here(8), pen((8, 2.65), (8, 9.5), part=1), ('L', 1, 0, arrowhead((8, 1.75), -90)), pivots=[(8, 13.5), (8, 9.5)])
    hub = 6.5, 6.5
    add('step-over', 'square', here(hub[0]), curve(1, circle_arc(*hub, 4.75, 180, 360), line((11.25, 6.5), (11.25, 8.6))),
        ('L', 1, 0, arrowhead((11.25, 9.5), 90)), pivots=[(hub[0], 13.5), hub])
    # `undo-dot` in the mirror.
    add('redo-dot', 'tray', ('L', 0, 0, [(11, 2.75), (14.25, 6), (11, 9.25)]), bead(12.75, 13, 1.25),
        ('T', 0, 0, chain(line((13.35, 6), (5.25, 6)), circle_arc(5.25, 9.5, 3.5, -90, -270), line((5.25, 13), (9.25, 13)))))


# ---------------------------------------------------------------- letters for two rows in the square
def low_a(x, top, foot, half=2.75, r=1.25, beam=3.5):
    """`capital_a` for a height of 4.5. Its top is a round and its beam lies low: under a point the white between them was a pinhole."""
    side = belt((x-half, foot, 0), (x, top+r, r), (x+half, foot, 0), closed=False)
    (a, b), y = side[3], top+beam     # where the slope runs into the round
    reach = half-(a-x+half)*(foot-y)/(foot-b)-.1
    return [curve(0, side), pen((x-reach, y), (x+reach, y))]


def low_z(x, top, foot, half=2.5):
    return [pen((x-half, top), (x+half, top), (x-half, foot), (x+half, foot))]


def orders(add):
    # The arrow of `line-height` with one head. It always runs down the list, so what the list begins with stands above. The signs are 4.5 high
    # and stand two units apart: at 5 there was one, and at 12 px the feet of the upper sign and the top of the lower one were one grey row.
    # The 2 alone is 5 high: at 4.5 the slope from its bowl is so flat that it is one wedge with the foot.
    down = pen((4.25, 1.75), (4.25, 13.35), part=1), ('L', 1, 0, arrowhead((4.25, 14.25), 90, 2.5))
    letters = [(4.5, lambda top, foot, sign=sign: sign(11.5, top, foot)) for sign in (low_a, low_z)]
    figures = [(high, lambda top, foot, n=n, wide=wide: numeral(n, 10.5, foot, wide, foot-top, 0, True)) for n, wide, high in ((1, 3.25, 4.5), (2, 3, 5))]
    for kind, signs in (('alpha', letters), ('number', figures)):
        for way, ((a, first), (b, then)) in (('asc', signs), ('desc', signs[::-1])):
            add(f'sort-{kind}-{way}', 'square', *first(1.75, 1.75+a), *then(14.25-b, 14.25), *down, pivots=[(8, 8), (4.25, 8)], seated=False)


def off(add):
    # A strike ran along both arrows and into both bends, and what it left was a knot at 12 px. The cross stands where `repeat-one` has its
    # figure, so the three states of a player's button are one drawing.
    add('repeat-off', 'square', bend([(1.75, 7.25), (1.75, 4.25), (13.5, 4.25)], [0, 2, 0]), ('L', 0, 0, arrowhead((14.25, 4.25), 0, 2.5)),
        pen((7.75, 11.75), (2.5, 11.75)), ('L', 0, 0, arrowhead((1.75, 11.75), 180, 2.5)), *cross(*CORNER), pivots=[(8, 8), CORNER])
    # The same for `refresh`: along a strike its two arcs are a knot. The cross stands where the lower one begins, and that starts beyond it.
    (far, head), (near, _) = round_arrow(start=193), round_arrow(start=272)
    back = lambda run: [(16-x, 16-y) for x, y in run]
    add('refresh-off', 'disc', ('U', 0, 0, far), ('S', 0, 0, head), ('U', 0, 0, back(near)), ('S', 0, 0, back(head)), *cross(*CORNER),
        pivots=[(8, 8), CORNER])
    # The right leg of the needle lies nearly along a strike and is one wedge with it. So it stays whole and carries the cross, and beside its tip,
    # where the room is, as it is beside a person's head: with the cross under its right foot the needle is small and narrow, and an A.
    needle, away = poly([(.8*x-.1, .25+.94*y) for x, y in ((8, -.25), (15.25, 16), (8, 12.25), (.75, 16))], [.75, .75, 1.25, .75]), (12.5, 3.5)
    add('navigation-off', 'square', *shell(0, needle), *cross(*away), pivots=[(8, 8), away])


def quarter_arrow(start=225):
    """The arrow of `rotate-cw` cut down to a quarter of its circle, over the upper right corner of what it turns: its line, its head and the
    middle it comes round."""
    tip, r = (14.25, 5.25), 5.5
    hub = tip[0]-tip[1]-r*sqrt(2)+1.75+r, 1.75+r
    way = circle_arc(*hub, r, start, 315)
    return chain(way, line(way[-1], polar(*tip, -.9, 45))), arrowhead(tip, 45, 3.5/sqrt(2)), hub


def turns(add):
    run, head, hub = quarter_arrow()
    for name, at in (('rotate-right', lambda *points: list(points)), ('rotate-left', lambda *points: [(16-x, y) for x, y in points])):
        add(name, 'square', ('B', 0, 9, at((1, 6.5), (9.5, 6.5), (9.5, 15), (1, 15))), ('U', 1, 0, at(*run)), ('L', 1, 0, at(*head)),
            pivots=[(8, 8), *at(hub)])
    # A level ring, seen a little from above, that has come nearly back to where it began. Its head lies at the very front, where the ring runs
    # level and then straight for the length of the arms: elsewhere it hung out of the ring askew. With a dot in it the ring was an eye.
    ring = ellipse_arc(8, 6.75, 6.25, 3.5, 155, 450)
    add('rotate-360', 'square', ('U', 0, 0, chain(ring, line(ring[-1], (7.4, 10.25)))), ('L', 0, 0, arrowhead((6.5, 10.25), 180, 2.5)))


def wheels(add):
    # The body of `mouse`, a little smaller, and beside it the two ways its wheel goes. Nearer to each other the two were one ring at 12 px.
    body, wheel, x = box(1, 1.5, 9, 14.5, 4), bar((5, 4.25), (5, 7.25), PEN), 12.5
    ways = [pen((x-1.75, y+1.75*s), (x, y), (x+1.75, y+1.75*s), part=i+1) for i, (y, s) in enumerate(((3.75, 1), (12.25, -1)))]
    add('mouse-scroll', 'square', *shell(0, body), *plates(0, wheel), *ways, pivots=[(8, 8), (x, 8), (x, 8)],
        solid=(*plates(0, cut(body, wheel)), *ways))


def draw_in_a_frame(add):
    # The arrow of a ring is that of `arrow-up-circle`, turned. The box is a unit narrower inside than the ring, and its arrow is as wide as
    # the plus in the same frame: before and behind it lie three quarters of a unit of white even at the heavy pen.
    # The slanting arrow of the box is that of `square-arrow-back`. It has the corners to run into; a ring has none, and there the arrow is
    # hardly longer than one that stands upright, with a head small enough to leave its tail free.
    for name, family, frame, half, on, slant in (('circle', 'disc', RING, 3.375, .125, (2.25*sqrt(2), 2.5)),
                                                 ('square', 'square', SQUARE, 2.75, 0, (2.75*sqrt(2), 2*sqrt(2)))):
        # (what is in a ring is called after what it is, `check-circle`, and what is in a box after the box, `square-plus`)
        called = '{}-circle' if name == 'circle' else 'square-{}'
        arrows = {side: ((*polar(8, 8, on, way), way), half, 2.75) for side, way in WAYS.items()} | {'up-right': ((8, 8, -45), *slant)}
        # The arrow of a ring leaves through it and the next one (part 2) comes in behind it, which is not there at rest.
        runs = {'hidden': (2,)} if name == 'circle' else {}
        for side, (place, long, wide) in arrows.items():
            if (name, side) != ('circle', 'up'):  # that one stands among the marks of an agent
                marks = [run for part in (1, 2)[:1+len(runs)] for run in carved(arrow(*place, long, wide, part=part))]
                add(called.format(f'arrow-{side}'), family, frame, *marks, pivots=[(8, 8)], **runs)
        # The head of that arrow. It is an open triangle to the eye, whose weight lies at its base, so it stands a quarter of a unit further
        # on: half way between the middle of its box and that of the triangle, as `icon_place` would have it.
        for side, way in WAYS.items():
            add(called.format(f'chevron-{side}'), family, frame, *carved([('L', 1, 0, arrowhead(polar(8, 8, 1.625, way), way))]), pivots=[(8, 8)])


def draw_lines_and_corners(add):
    # `arrow-up-to-line` with the bar at the other end: as long, as wide, and the same two units of white between them.
    for i, way in enumerate(('up', 'right', 'down', 'left')):
        add(f'arrow-{way}-from-line', 'square',
            *turned(90*i, pen((3.25, 14.25), (12.75, 14.25)), pen((8, 10.75), (8, 2.65), part=1), ('L', 1, 0, arrowhead((8, 1.75), -90, 3.25))))
    # The four bends that end level, mirrored at the diagonal of the square: these go along first and then up or down.
    for side, start, x in (('left', 13.75, 5.5), ('right', 2.25, 10.5)):
        for way, y, stop, tip, turn in (('up', 14.25, 2.65, 1.75, -90), ('down', 1.75, 13.35, 14.25, 90)):
            add(f'corner-{side}-{way}', 'upright', bend([(start, y), (x, y), (x, stop)], 3), ('L', 0, 0, arrowhead((x, tip), turn, 3.25)))
    # `chevrons-down-up` a quarter round. The partner that opens is `code`, so `unfold-horizontal` says it.
    add('chevrons-right-left', 'square', *turned(-90, pen((5, 3.5), (8, 6), (11, 3.5)), pen((5, 12.5), (8, 10), (11, 12.5), part=1)))
    # The diagonal is the falling one, on which a window is pulled larger by its lower right corner. The other one is `expand`.
    both = lambda reach: (pen((8.9-reach, 8), (7.1+reach, 8)), *[('L', 0, 0, arrowhead((8+s*reach, 8), way, 3.25)) for s, way in ((-1, 180), (1, 0))])
    for name, angle, reach in (('horizontal', 0, 6.25), ('vertical', 90, 6.25), ('diagonal', 45, 6.25*2**.5)):
        add(f'move-{name}', 'square', *turned(angle, *both(reach)))
    # The chevrons of `chevrons-down-up` and `chevrons-up-down`, and the line they close over or open from. They stand in one place and are
    # only turned about, with two units and a quarter of white to the line. Larger ones came nearer, and the two that open were a ring with a
    # belt at 12 px. Arrows had room for a shaft of one unit there and were blots. The line is as long as that of `divider`: it is what is
    # folded and not a third stroke.
    for word, tip, end in (('fold', 4.25, 1.75), ('unfold', 1.75, 4.25)):
        pair = [pen((5, at(end)), (8, at(tip)), (11, at(end)), part=i) for i, at in ((1, lambda y: y), (2, lambda y: 16-y))]
        for name, angle in (('vertical', 0), ('horizontal', -90)):
            add(f'{word}-{name}', 'square', *turned(angle, pen((1.75, 8), (14.25, 8)), *pair))


def draw_orders_and_turns(add):
    steps(add)
    orders(add)
    off(add)
    turns(add)
    wheels(add)


def draw(add):
    draw_in_a_frame(add)
    draw_lines_and_corners(add)
    draw_orders_and_turns(add)
