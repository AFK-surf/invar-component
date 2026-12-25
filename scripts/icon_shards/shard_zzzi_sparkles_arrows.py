"""A sparkle beside or in one more thing, and arrows, rings and signs."""
from math import pi, sqrt

from icon_bodies import RING, Body, arrow, carved, cross, loupe, sparkle, tick
from icon_cut import (PEN, SLASH, apart, bar, box, common, cut, disc, ease, grow, pen, plates, poly, rail, rails, round_, shell, solid, turn)
from icon_geom import arrowhead, belt, chase, circle_arc, fillet_chain, line, polar, spin
from icon_parts import bead, bend, curve, dome, lean, leaned, ring_, spark, steady, yielding
from icon_shards.shard_zc_text_math import SQUARE
from icon_shards.shard_zq_money import OFFER, OFFERED
from icon_shards.shard_zt_maps import PIN

GEM = 12.25, 3.75


def lit(add, name, family, shape, rest=(), at=GEM, r=3, solid_rest=None, **more):
    """A silhouette opened over the upper right for a sparkle."""
    gem, room = plates(1, sparkle(*at)), disc(*at, r)
    add(name, family, *rails(0, yielding(shape, room)), *rest, *gem, pivots=[(8, 8), at],
        solid=(*plates(0, ease(cut(shape, grow(room)), .5)), *(rest if solid_rest is None else solid_rest), *gem), **more)


def bulbs(add):
    bulb = round_((6.75, 6.75, 5.25), (8.5, 11.75, .75), (5, 11.75, .75))
    lit(add, 'light-bulb-sparkle', 'square', bulb, [pen((5.5, 14.25), (8, 14.25))])


def pins(add):
    PIN.holds(add, 'map-pin-sparkle', *plates(1, spark(8, 6.75, 2.25)))


def clapper(add):
    arm = cut(box(1.5, 3, 15, 6, 0), *[poly([(x+.5, 2), (x+1.5, 2), (x-.5, 7), (x-1.5, 7)], 0) for x in (5.83, 10.67)])
    body = Body('tray', [(1, 7), (15, 7), (15, 15), (1, 15)], (8, 11), 9, tuple(steady(0, *apart(ease(turn(arm, -10, (2, 6)), .5)))))
    body.holds(add, 'clapperboard-sparkle', *plates(1, spark(8, 11, 1.25)))


def round_and_round(add):
    arcs, heads = chase()
    add('refresh-sparkle', 'disc', *[('U', 0, 0, a) for a in arcs], *[('S', 0, 0, h) for h in heads], *plates(1, spark(8, 8, 2)), pivots=[(8, 8)]*2)


def bolts(add):
    half = [(6.25, 3.75, .5), (6.5, 7, -.5), (10, 8, .5)]
    x, y = 5.875, 9
    bolt = belt(*half, *[(2*x-a, 2*y-b, r) for a, b, r in half])
    gem = plates(1, sparkle(12.25, 4))
    add('zap-sparkle', 'square', ('U', 0, 0, bolt), *gem, pivots=[(8, 8), (12.25, 4)], solid=(*plates(0, ease(grow(solid(bolt), PEN/2))), *gem))


def bells(add):
    lit(add, 'service-bell-sparkle', 'square', dome(7, 12.5, 5.5), [pen((1.75, 14.25), (12.25, 14.25)), pen((7, 5), (7, 7))])


def brooms(add):
    handle, brush = leaned(0, (8, -.75), (8, 8)), lean(poly([(5.75, 7.25), (10.25, 7.25), (12.5, 14.75), (3.5, 14.75)], [1.25, 1.25, .75, .75]))
    straws = leaned(0, (8, 12), (8, 14.25), kind='G')
    gem = plates(1, spark(3.75, 3.5, 2.25))
    add('broom-sparkle', 'square', *shell(0, brush), handle, straws, *gem, pivots=[(11.5, 4.5), (3.75, 3.5)],
        solid=(*plates(0, ease(cut(brush, lean(bar((8, 10.75), (8, 19)))), .25)), handle, *gem))


def scrolls(add):
    half = [(1.75, 1.75), (12.25, 1.75), (12.25, 10.75), (14.25, 10.75)]
    sheet = fillet_chain([*half, *[(16-x, 16-y) for x, y in half]], [1.75, 1.75, .25, 1.75]*2, True)
    star = spark(8, 7.75, 2)
    add('scroll-sparkle', 'square', ('U', 0, 0, sheet), *plates(1, star), pivots=[(8, 8), (8, 7.75)], solid=(*plates(0, cut(ease(grow(solid(sheet), .75)), star)), *plates(1)))


def piles(add):
    front = Body('square', [(1, 4), (15, 4), (15, 14.5), (1, 14.5)], (8, 9.25), 11, (pen((4.25, 1.75), (11.75, 1.75)),))
    front.holds(add, 'images-sparkle', *plates(1, sparkle(8, 9.25)))


def hands(add):
    gem = plates(1, sparkle(9, 4.25))
    add('hand-sparkle', 'square', OFFER, *gem, pivots=[(8, 14), (9, 4.25)], solid=(*plates(0, OFFERED), *gem))


def hats(add):
    silk = poly([(4, 8.5), (12, 8.5), (11.25, 15), (4.75, 15)], [.25, .25, 1.5, 1.5])
    brim = pen((1.75, 8.25), (14.25, 8.25))
    gem = plates(1, sparkle(8, 3.5))
    add('magic-hat', 'square', bend([(4, 8.25), (4.75, 14.25), (11.25, 14.25), (12, 8.25)], [0, 1, 1, 0]), brim, *gem, pivots=[(8, 14), (8, 7.5)],
        solid=(*plates(0, silk), brim, *gem))


def no_sparkle(add):
    add('sparkle-off', 'square', *plates(0, spark(8, 8, 4.5)), SLASH)


# ---------------------------------------------------------------- arrows
def slants(add):
    for way, angle in (('up-left', -135), ('down-left', 135), ('down-right', 45)):
        add(f'arrow-{way}-circle', 'disc', RING, *[run for part in (1, 2) for run in carved(arrow(8, 8, angle, 2.25*sqrt(2), 2.5, part=part))],
            pivots=[(8, 8)], hidden=(2,))
        add(f'square-arrow-{way}', 'square', SQUARE, *carved(arrow(8, 8, angle, 2.75*sqrt(2), 2*sqrt(2))), pivots=[(8, 8)])


def blocks(add):
    up = [(8, .59), (15.91, 8.5), (11, 8.5), (11, 15), (5, 15), (5, 8.5), (.09, 8.5)]
    for name, angle in (('up', 0), ('right', 90), ('down', 180), ('left', 270)):
        if angle:
            add(f'arrow-block-{name}', 'square', *shell(0, poly(spin(up, angle), [1, 1, .25, 1, 1, .25, 1])))
        run = poly(spin(up[:3]+[(11, 10.75), (5, 10.75)]+up[5:], angle), [1, 1, .25, 1, 1, .25, 1])
        add(f'arrow-block-{name}-dash', 'square', *shell(1, run), ('L', 0, 0, spin([(5.75, 14), (10.25, 14)], angle)), pivots=[(8, 8)]*2)


def loops(add):
    add('arrow-loop', 'square', curve(0, line((1.75, 12.25), (5.75, 12.25)), circle_arc(5.75, 8.5, 3.75, 90, -270), line((5.75, 12.25), (13.35, 12.25))),
        ('S', 0, 0, arrowhead((14.25, 12.25), 0, 2.5)))


def chevrons(add):
    add('chevrons-left-right-ellipsis', 'square', pen((4, 4.5), (1.75, 8), (4, 11.5)), pen((12, 4.5), (14.25, 8), (12, 11.5), part=1),
        *[bead(x, 8, .75, 2) for x in (5.25, 8, 10.75)], pivots=[(8, 8)]*3)


def climbs(add):
    steps = [(1.75, 14.25), (5.5, 14.25), (5.5, 10.5), (9.25, 10.5), (9.25, 6.75), (14.25, 6.75)]
    stair = bend(steps, [0, .5, .5, .5, .5, 0])
    for name, a, b in (('up', (2.25, 7.25), (6.75, 2.75)), ('down', (6.75, 2.75), (2.25, 7.25))):
        way = -45 if name == 'up' else 135
        add('stairs-'+name, 'square', stair, ('L', 1, 0, [a, polar(*b, -.9, way)]), ('S', 1, 0, arrowhead(b, way, 2.5)), pivots=[(8, 8)]*2)


def pointers(add):
    p = lambda x, y, k: poly([(x+k*a, y+k*b) for a, b in ((0, 0), (13.25, 5), (7.25, 7.25), (5, 13.25))], [.75, .75, .25, .75])
    small = p(4.75, 4.75, .6)
    add('cursor-circle', 'disc', RING, *plates(1, small), pivots=[(8, 8)]*2)
    add('cursors', 'square', *plates(0, p(1, 1, .68)), *plates(1, p(6.5, 6.5, .68)), pivots=[(8, 8)]*2)
    tag = box(5.5, 9.75, 15, 15, 2)
    add('cursor-label', 'square', *plates(0, p(1, 1, .64)), *shell(1, tag), pivots=[(8, 8), (8, 12)])


def scrolls_of_mouse(add):
    shell_ = box(3.25, 1, 12.75, 15, 4.5)
    for name, s in (('up', -1), ('down', 1)):
        way = [('L', 1, 0, [(8-1.75, 6.5-s*.875), (8, 6.5+s*.875), (8+1.75, 6.5-s*.875)])]
        add('mouse-scroll-'+name, 'upright', *shell(0, shell_), *carved(way), pivots=[(8, 8), (8, 6.5)])


def rings(add):
    add('circle-dotted', 'disc', *[bead(*polar(8, 8, 6.25, 30*i), .75) for i in range(12)])
    dashes = [('E', 0, 0, [(8, 8), (7, 7), (q*pi/4-.125, .25)]) for q in range(8)]
    add('check-circle-dashed', 'disc', *dashes, *tick(8, 8), pivots=[(8, 8)]*2)
    add('x-circle-dashed', 'disc', *dashes, *cross(8, 8), pivots=[(8, 8)]*2)
    pie = disc(8, 8, 4)
    for n, part in ((25, common(pie, box(8, 0, 16, 8, 0))), (50, common(pie, box(8, 0, 16, 16, 0))), (75, cut(pie, box(0, 0, 8, 8, 0)))):
        core = ease(part, .5)
        add(f'progress-{n}', 'disc', RING, *steady(1, core), pivots=[(8, 8)]*2, solid=(RING, ('Q', 1, 0, rail(core[0], True))))
    for name, s in (('less-than', -1), ('greater-than', 1)):
        add(name+'-circle', 'disc', RING, *carved([('S', 1, 0, [(8-s*2.5, 5.25), (8+s*2.75, 8), (8-s*2.5, 10.75)])]), pivots=[(8, 8)]*2)


def frames(add):
    needle = turn(poly([(8, 3.5), (9.75, 8), (8, 12.5), (6.25, 8)], [.75, .75, .75, .75]), 45)
    add('compass-square', 'square', SQUARE, *plates(1, needle), pivots=[(8, 8)]*2)
    add('circles-three', 'square', *[ring_(x, y, 3.25, i) for i, (x, y) in enumerate(((8, 4.25), (4.25, 11.25), (11.75, 11.25)))], pivots=[(8, 4.25), (4.25, 11.25), (11.75, 11.25)])
    add('grid-circle', 'square', *[ring_(x, y, 3, i) for i, (x, y) in enumerate(((4, 4), (12, 4), (4, 12), (12, 12)))], pivots=[(4, 4), (12, 4), (4, 12), (12, 12)])
    add('grid-search', 'square', *[('B', 0, 8, [(x, y), (x+6, y), (x+6, y+6), (x, y+6)]) for x, y in ((1, 1), (9, 1), (1, 9))], *loupe(11.5, 11.5, 2.25), pivots=[(8, 8), (14.25, 14.25)])


def draw(add):
    parts = (
        bulbs, pins, clapper, round_and_round, bolts, bells, brooms, scrolls, piles, hands, hats, no_sparkle, slants, blocks, loops,
        chevrons, climbs, pointers, scrolls_of_mouse, rings, frames)
    for part in parts:
        part(add)
