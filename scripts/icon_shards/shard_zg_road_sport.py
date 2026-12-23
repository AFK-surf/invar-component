"""Traffic, tracks, a racket and paddles."""
from icon_cut import apart, arc, bar, box, common, cut, disc, ease, grow, join, oval, PEN, pen, plates, poly, shell, solid, turn
from icon_geom import bearing, chain, circle_arc, circle_line_tangent, fillet_chain, line, polar, spin
from icon_parts import bead, behind, bend, curve, lean, leaned, ring_
from icon_shards.shard_z_traffic import side_view


def car_parts(add):
    # The line under the window runs on in the bonnet, so that the two are one level and leave no hump where the glass meets it.
    body = poly([(1, 12.5), (1, 7), (3, 2.5), (9.5, 2.5), (12, 7), (15, 7), (15, 12.5)], [1, 1.5, 1.5, 1.5, .5, 2.5, 1])
    side_view(add, 'car-side', body, pen((2, 7.75), (12.25, 7.75)), plate=cut(body, poly([(2.75, 7), (4, 4), (8.75, 4), (10.25, 7)], .5)))
    door = poly([(2, 15), (2, 1), (6.5, 1), (14, 7.5), (14, 15)], [1, 1.5, 1.5, 1.5, 2])
    glass, grip = poly([(3.75, 7), (3.75, 2.75), (6, 2.75), (10.75, 7)], .5), bar((4.75, 10.75), (7.25, 10.75))
    add('car-door', 'upright', *shell(0, door), *plates(0, bar((2.5, 7.75), (13.75, 7.75)), grip), pivots=[(8, 8)],
        solid=plates(0, cut(door, glass, grip)))
    # The rubber is a mass, as it is in life, half a unit wider than a spoke and no more, or the rim closes at 12 px. As rings about a dot
    # it was a target.
    spoke = box(7.25, 2, 8.75, 8, 0)
    star = join(disc(8, 8, 1.5), spoke, *[turn(spoke, 72*k) for k in range(1, 5)])
    add('tire', 'disc', *plates(0, cut(disc(8, 8, 7), *apart(ease(cut(disc(8, 8, 5), star), .5)))), pivots=[(8, 8)])
    # The pane of `defrost`. The blade stands across its arm, or the arm is the hand of a gauge. It turns in the lower wall, off the middle,
    # and lies as far over to the left as leaves it its way: a long arm and a short blade, or it runs into the right wall at once.
    pane = ease(common(cut(disc(8, 16.25, 14), disc(8, 28, 16)), poly([(3.75, -1), (12.25, -1), (15.95, 16), (.05, 16)], 0)), 1.25)
    hold, way = (10, 11.5), 232
    knee = polar(*hold, 5, way)
    blade, arm = bar(polar(*knee, 2.5, way-90), polar(*knee, 2.5, way+90)), bar(knee, hold)
    add('windshield-wiper', 'square', *shell(0, pane), *plates(1, blade, arm), pivots=[(8, 8), hold],
        solid=(*plates(0, cut(pane, ease(join(blade, bar(knee, polar(*hold, .75, way))), .25))), *plates(1)))
    # The upright is the door it is fixed to. Without it the glass was a mailbox on a bent foot.
    head, glint = poly([(1, 2), (11.5, 2), (11.5, 10.5), (1, 10.5)], [4, 1.5, 1.5, 2.5]), arc(6.25, 7.25, 2, 180, 270)
    arm = bend([(8, 10), (8, 12.75), (13.75, 12.75)], [0, 1.5, 0]), pen((14.25, 8), (14.25, 14.25))
    add('side-mirror', 'square', *shell(0, head), *arm, *plates(0, glint), solid=(*plates(0, cut(head, glint)), *arm))
    # The frame of `alert-triangle`, in it the triangle that goes on and off. The plate reaches as far as that frame once its corners are round.
    plate = poly([(8, -.75), (16, 14.5), (0, 14.5)], 1.5)
    lamp = ease(grow(plate, -3.25), .75)
    add('hazard-lights', 'triangle', ('B', 0, 6, [(8, 1), (15, 14.5), (1, 14.5)]), *plates(1, lamp), pivots=[(8, 8), (8, 10)],
        solid=(*plates(0, cut(plate, ease(grow(plate, -2), .5))), *plates(1, lamp)))


def others(add):
    # Six grips and not eight: with eight the spokes close the wheel at 12 px.
    hub, rim, ways = (8, 8), disc(8, 8, 5.5), (0, 60, 120)
    spokes, beam = [pen(polar(*hub, 6.25, a-90), polar(*hub, 6.25, a+90)) for a in ways], box(8-PEN/2, 0, 8+PEN/2, 16, 0)
    web = join(disc(*hub, 1.25), beam, *[turn(beam, a) for a in ways[1:]])
    add('ship-wheel', 'disc', ring_(*hub, 5.5), *spokes, pivots=[hub],
        solid=(*plates(0, cut(rim, *apart(ease(cut(disc(*hub, 4.25), web), .5)))), *spokes))
    gun = poly([(4, 1), (10.5, 1), (13.5, 3.5), (11.25, 11.5), (7.25, 11.5), (8.25, 7.5), (4, 7.5)], [1, 2, 1.5, 1, 1, .5, 1])
    wires = pen((1.75, 2.75), (4.5, 2.75)), pen((1.75, 5.75), (4.5, 5.75)), bend([(9.25, 11), (8.75, 14.25), (14.25, 14.25)], [0, 1.25, 0])
    add('ev-plug', 'square', *shell(0, gun), *wires, pivots=[(8, 8)], solid=(*plates(0, gun), *wires))
    # The body, the feet and the lamps of `bus`, a second floor and no mirrors. That is seven marks, and `bus` is named in MANY for as many.
    # As one plate with holes it did not thin with the pen and was the dark one of the row.
    coach, wheels, lamps = box(3, 1, 13, 14, 2), [pen((x, 13.9), (x, 14.25)) for x in (5.25, 10.75)], [disc(x, 11, .75) for x in (6, 10)]
    add('double-decker-bus', 'upright', *wheels, *shell(1, coach), *plates(1, *[bar((3.5, y), (12.5, y)) for y in (5.25, 8.75)], *lamps),
        pivots=[(8, 14), (8, 8)], solid=(*wheels, *plates(1, cut(coach, *[box(4.25, y, 11.75, y+2.75, .5) for y in (2.5, 6.25)], *lamps))))
    # Two edges and the line between them, all about one middle. Drawn in perspective, its far end was three lines of text.
    add('road-curve', 'square', bend([(1.75, 14.25), (1.75, 1.75), (14.25, 1.75)], [0, 10, 0]),
        bend([(9.75, 14.25), (9.75, 9.75), (14.25, 9.75)], [0, 2, 0]),
        pen((5.75, 14.25), (5.75, 12.75), part=1), ('U', 1, 0, circle_arc(11.75, 11.75, 6, 215, 235)), pen((12.75, 5.75), (14.25, 5.75), part=1))
    # What one lies on is drawn over what carries it. One line for both was a chair, or a table with a stick.
    frame = pen((1.75, 10.75), (14.25, 10.75)), pen((3.75, 10.75), (3.75, 14.25)), pen((12.25, 10.75), (12.25, 14.25))
    pad = poly([(1, 3.5), (3, 1.75), (7, 6.5), (15, 6.5), (15, 9), (5.75, 9)], [.75, .75, .5, 1, 1, 1])
    add('lounge-chair', 'square', *frame, bend([(2.25, 2.75), (6.5, 7.75), (14.25, 7.75)], [0, 1, 0]), solid=(*frame, *plates(0, pad)))


def street(add):
    # The panes and the door of `apartment`. One house with a wing beside its tower: the block alone is that.
    pane = lambda x, y: box(x, y, x+1.5, y+1.5, .25)
    tower = poly([(1.5, 1), (9.5, 1), (9.5, 6.5), (14.5, 6.5), (14.5, 15), (1.5, 15)], [1.5, 1.5, .25, 1.5, 1.5, 1.5])
    panes = pane(4.75, 4), pane(4.75, 7.25), pane(9.75, 10)
    add('building', 'square', *shell(0, tower), *plates(0, *panes), pen((5.5, 11.75), (5.5, 14.25)),
        solid=plates(0, ease(cut(tower, *panes, box(4.25, 11, 6.75, 17, 0)), .25)))
    near, far = [(1, 5.5), (9, 5.5), (9, 15), (1, 15)], [(6, 6), (6, 1), (15, 1), (15, 15), (7.5, 15)]
    front, back = poly(near, [1.5, 1.5, .5, 1.5]), box(6, 1, 15, 15, 1.5)
    low, high = pane(4.25, 8.25), lambda x: [pane(x, y) for y in (4.5, 8.25)]
    add('buildings', 'square', ('B', 0, 6, near), ('A', 0, 6, far), *plates(0, low, *high(10.5)), pen((5, 12), (5, 14.25)),
        solid=plates(0, ease(cut(front, low, box(3.75, 11.25, 6.25, 17, 0)), .25), *behind(cut(back, *high(11.5)), front)))
    # The pin of `geofence` over the spot it is let down on. The spot is small and solid: a wide ring round the foot is that fence.
    crown, foot = (8, 5.5, 4.5), (8, 11.75)
    left, right = sorted(circle_line_tangent(crown[:2], 4.5, foot, side) for side in (-1, 1))
    pin = solid(chain(fillet_chain([left, foot, right], [0, .75, 0]),
                      circle_arc(*crown, bearing(crown, right) % 360, bearing(crown, left) % 360-360), closed=True))
    spot = oval(8, 13.95, 4, 12, .5)
    add('pin-ellipse', 'upright', *plates(0, spot), *shell(1, pin), bead(8, 5.5, 1.25, 1), pivots=[(8, 14), (8, 11.5)],
        solid=(*plates(0, spot), *plates(1, cut(pin, disc(8, 5.5, 1.5)))))


def stroke(p, q, angle):
    """A straight line, told upright, whose ends stay where they are at every pen. Those of `pen` move with the edge of the box, and there
    a line that ends on another looks out on its far side."""
    return curve(0, line(*spin([p, q], angle)))


def racket(add):
    # A long head and one string more across than along: two strings in a round head were a cross in a ring, which says close. The head
    # is as large as that needs, so there is no room for an open throat.
    head = lean(turn(oval(8, 5.875, 6.125, 7, 4.25), 90, (8, 5.875)))
    across, haft, ball = (4.25, 7.5), leaned(0, (8, 11.25), (8, 16.75)), bead(13.25, 13.25, 1.5)
    slits = ease(join(lean(bar((8, 1), (8, 10.25))), *[lean(bar((4.5, y), (11.5, y))) for y in across]), .25)
    add('tennis-racket', 'square', *shell(0, head), leaned(0, (8, .5), (8, 11.25)), *[leaned(0, (4, y), (12, y)) for y in across], haft, ball,
        pivots=[(8, 8)], solid=(*plates(0, cut(head, slits)), haft, ball))


def paddle(s):
    """One of two that cross: the blade of `canoe` with a straight end, and a grip across the shaft. With plain ends they were a pair of
    drumsticks, and with hollow blades scissors."""
    blade = turn(box(6, -.5, 10, 5, [1, 1, 2, 2]), 45*s)
    return *plates(0, blade), stroke((8, 4), (8, 15), 45*s), stroke((6.75, 15), (9.25, 15), 45*s)


def draw_roads(add):
    car_parts(add)
    others(add)
    street(add)


def draw_sports(add):
    racket(add)
    add('paddles', 'square', *paddle(1), *paddle(-1), pivots=[(8, 8)])


def draw(add):
    draw_roads(add)
    draw_sports(add)
