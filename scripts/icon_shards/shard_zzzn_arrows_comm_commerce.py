"""Arrows, communication marks, currencies, shapes, play and alarm."""
from math import pi, sqrt

from icon_bodies import (
    Body, CHAT, RING, arrow, carved, cross, dot, query)
from icon_cut import (
    PEN, SLASH, apart, bar, box, cut, disc, ease, join, pen, plates, poly, rail, rails, ribbon, round_, shell, shift, turn)
from icon_geom import arrowhead, circle_arc, fillet_chain, line, polar, spin
from icon_parts import bead, bend, curve, ring_, steady
from icon_shards.shard_zr_shopping_parcels import BAG, bag_with


def arrows(add):
    # Arrow bouncing off a floor line and arching right.
    floor = pen((1.75, 13.75), (14.25, 13.75))
    tip = (14.25, 5.5)
    bounce = bend([(1.75, 6), (8, 10.75), (13.65, 6.05)], [0, 1, 0], 1)
    add('arrow-bounce-right', 'square', floor, bounce, ('S', 1, 0, arrowhead(tip, -42, 2.5)), pivots=[(8, 14), (8, 10.75)])


def comms(add):
    # Video body matches `video`, shifted low-left to give room for the call arrow.
    body = ('B', 0, 8, [(1, 7), (9, 7), (9, 15), (1, 15)])
    lens = ('U', 0, 0, fillet_chain([(8.5, 9.75), (12.75, 8.25), (12.75, 13.75), (8.5, 12.25)], [0, .75, .75, 0]))
    solid_lens = plates(0, poly([(8, 9.5), (13, 7.75), (13, 14.25), (8, 12.5)], [.25, .75, .75, .25]))
    for name, way in (('video-incoming', 135), ('video-outgoing', -45)):
        add(name, 'square', body, lens, *arrow(12.25, 3.25, way, 1.875*sqrt(2), 2.25), pivots=[(8, 8), (12.25, 3.25)],
            solid=(body, *solid_lens, *arrow(12.25, 3.25, way, 1.875*sqrt(2), 2.25)))
    # Chat bubble with centered vertical arrows, matching mail-down and mail-up.
    for name, way in (('chat-down', 90), ('chat-up', -90)):
        CHAT.holds(add, name, *arrow(8, 6.875, way, 2.25, 2.25), seated=False)
    # Antenna with corner cross matching `wifi-off` (6 marks max: disc, mast, 2 outer wave arcs, cross).
    add('antenna-off', 'square', *plates(0, disc(8, 6.5, 1.5)), pen((8, 6.5), (8, 14.25)),
        ('U', 0, 0, circle_arc(8, 6.5, 5.25, 135, 225)),
        ('U', 0, 0, circle_arc(8, 6.5, 5.25, -45, 22)),
        *cross(12.25, 12.25, 1.75), pivots=[(8, 8), (12.25, 12.25)])


def commerce(add):
    # Shopping bag with question mark badge in the lower-right corner (matches `shopping-bag-clock`).
    bag_q = Body(BAG.family, BAG.outline, BAG.middle, BAG.side, BAG.rest[:1], BAG.pivot)
    bag_q.yields(add, 'shopping-bag-question', *query(12.25, 9.5, 1.5), turn=(12.25, 11.75))
    # Baht sign: vertical stem with rounded B bowls.
    baht = [
        ('S', 0, 0, [(5, 3), (5, 13)]),
        ('S', 0, 0, [(8, 1.75), (8, 14.25)]),
        curve(0, line((5, 3), (8.25, 3)), circle_arc(8.25, 5.5, 2.5, -90, 90), line((8.25, 8), (5, 8))),
        curve(0, line((5, 8), (8.75, 8)), circle_arc(8.75, 10.5, 2.5, -90, 90), line((8.75, 13), (5, 13))),
    ]
    add('currency-baht', 'square', *baht)
    # Austral sign: capital A with double crossbar.
    austral = [
        ('S', 0, 0, [(3.5, 14.25), (8, 1.75), (12.5, 14.25)]),
        ('S', 0, 0, [(2.5, 8.75), (13.5, 8.75)]),
        ('S', 0, 0, [(2, 11.75), (14, 11.75)]),
    ]
    add('currency-austral', 'square', *austral)
    # Matching coins, carved into RING like coin-{dollar,euro,pound,...}.
    # Top/bottom ticks keep the bowls open at 12 px (like coin-dollar).
    coin_baht = [
        ('S', 1, 0, [(6.25, 5), (6.25, 11)]),
        ('S', 1, 0, [(8, 4), (8, 5)]),
        ('S', 1, 0, [(8, 11), (8, 12)]),
        curve(1, line((6.25, 5), (8.5, 5)), circle_arc(8.5, 6.5, 1.5, -90, 90), line((8.5, 8), (6.25, 8))),
        curve(1, line((6.25, 8), (8.75, 8)), circle_arc(8.75, 9.5, 1.5, -90, 90), line((8.75, 11), (6.25, 11))),
    ]
    coin_austral = [
        ('S', 1, 0, [(5.25, 10.5), (8.0, 4.25), (10.75, 10.5)]),
        ('S', 1, 0, [(5.0, 9.0), (11.0, 9.0)]),
    ]
    add('coin-baht', 'disc', RING, *carved(coin_baht, True), pivots=[(8, 8)]*2)
    add('coin-austral', 'disc', RING, *carved(coin_austral, True), pivots=[(8, 8)]*2)


def misc(add):
    # Vertical capsule, companion to `capsule` and `rectangle-vertical`.
    add('capsule-vertical', 'narrow', *shell(0, box(4, 1, 12, 15, 4)), solid=plates(0, box(4, 1, 12, 15, 4)))
    # Baseball infield diamond: connected diamond baseline frame + 4 base markers (5 marks total, wireframe in both outline & solid).
    pts = [(8, 2.25), (13.75, 8.0), (8, 13.75), (2.25, 8.0)]
    frame = ('S', 0, 0, [*pts, pts[0]])
    def base_dia(cx, cy, r=1.5):
        return poly([(cx, cy - r), (cx + r, cy), (cx, cy + r), (cx - r, cy)], .25)
    bases = [base_dia(x, y) for x, y in pts]
    add('baseball-diamond', 'square', frame, *plates(0, *bases), pivots=[(8, 8)],
        solid=(frame, *plates(0, *bases)))
    # Ringing alarm clock matching `alarm-clock` with sound wave arcs pushed clearly outward.
    dial = disc(8, 9.0, 4.25)
    hands = ('U', 0, 0, fillet_chain([(8, 7.0), (8, 9.0), (9.5, 9.75)], [0, .5, 0]))
    hands_bar = ease(join(bar((8, 6.75), (8, 9.0)), bar((8, 9.0), (9.5, 9.75))), .25)
    lugs = [('L', 1, 0, [(3.5, 4.5), (5, 3)]), ('L', 1, 0, [(12.5, 4.5), (11, 3)])]
    waves = [('U', 2, 0, circle_arc(8, 9.0, 6.5, a-22, a+22)) for a in (0, 180)]
    add('alarm-clock-ring', 'square', *shell(0, dial), hands, *lugs, *waves, pivots=[(8, 9.0)]*3,
        solid=(*plates(0, cut(dial, hands_bar)), *lugs, *waves))


def draw(add):
    arrows(add)
    comms(add)
    commerce(add)
    misc(add)
