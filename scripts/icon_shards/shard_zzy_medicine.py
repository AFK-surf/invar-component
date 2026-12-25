"""What a doctor uses and looks after."""
from math import asin, degrees, sqrt

from icon_bodies import dot, knuckles, open_eye
from icon_cut import apart, bar, box, cut, disc, ease, mirror, pen, plates, rail, round_, shift, turn
from icon_geom import chain, circle_arc, circle_circle_intersect, fillet_chain, line, polar, spin, valley
from icon_parts import bend, drop, lean, leaned, skin, spokes


def aids(add):
    # The wheel hangs with its top in the line of the seat, so the two are one there, and the back stands on it. With a rest for the arm, or a
    # wheel that crossed the seat, there were two small whites over the hub.
    hub, caster = (5.75, 10.25), dot(13.25, 13.5, 1.5, 0)
    chair = bend([(1.75, 1.75), (4, 1.75), (4, 6.65)], [0, 1, 0]), bend([(5.75, 6.25), (11.75, 6.25), (13.25, 13.5)], [0, 1, 0]), skin(0, disc(*hub, 4.75))
    wheel = *hub, 4.75
    add('wheelchair', 'square', *chair, *caster, *spokes(wheel), hidden=(1,), pivots=[(8, 15), hub],
        solid=(*chair, ('Q', 0, 0, rail(disc(*hub, 1.25)[0], True)), *caster, *spokes(wheel, full=True)))
    # The pad is hollow for the arm: straight across, with the same two struts, this is a syringe.
    half, R = 3.75, 5.5
    pad = circle_arc(8, .25-sqrt(R*R-half*half), R, 90+degrees(asin(half/R)), 90-degrees(asin(half/R)))
    struts = [fillet_chain(way, rounds) for way, rounds in (
        ([(5.5, 1.25), (5.5, 7), (8, 11.25), (8, 15)], [0, 1.5, 1, 0]), ([(10.5, 1.25), (10.5, 7), (8, 11.25)], [0, 1.5, 0]))]
    add('crutch', 'square', *[('U', 0, 0, spin(run, 45)) for run in (pad, *struts)], leaned(0, (5.5, 6), (10.5, 6)))
    # Long against its crook and with a rubber on its foot, or it is a hook.
    crook = chain(line((4.5, 5.25), (4.5, 3.75)), circle_arc(7, 3.75, 2.5, 180, 360), line((9.5, 3.75), (9.5, 14)))
    add('walking-cane', 'square', ('U', 0, 0, spin(crook, 45)), *plates(0, lean(box(8.125, 13.25, 10.875, 15.25, .5))))
    # From the side, where `bed` is seen from its foot. Who lies in it sits up, and has a body: a head alone was a ball on a sledge.
    add('hospital-bed', 'square', bend([(1.75, 2.75), (1.75, 10.75), (14.25, 10.75), (14.25, 7)], [0, .75, .75, 0]),
        bend([(5, 6.5), (7.75, 8), (11.5, 8)], [0, 1.5, 0]), *dot(5.25, 3, 1.5, 0), *dot(4.25, 13.75, 1.25, 0), *dot(11.75, 13.75, 1.25, 0))


def body(add):
    # Each is one large circle on its outer side and has its hollow where the vessel leaves it.
    top, foot, R = (4.25, 3.75, 2.5), (4, 9, 2.5), 8
    side = max(circle_circle_intersect(top[:2], R-top[2], foot[:2], R-foot[2], s)[0] for s in (1, -1))
    kidney = turn(round_(top, (*max(valley(top[:2], top[2], foot[:2], foot[2], 2.5, s) for s in (1, -1)), -2.5), foot, (*side, R)), 8, (4, 6.5))
    ducts = [bend([(x, 6.75), (8, 6.75), (8, end)], [0, 1.75, 0]) for x, end in ((5.5, 14.25), (10.5, 9.5))]
    add('kidneys', 'square', skin(0, kidney), skin(0, mirror(kidney)), *ducts, soft=True)
    # One bag of two circles, with a large one under it, and a line in and a line out.
    high, low, R = (10, 6.25, 4.5), (5.5, 12, 2.5), 8.5
    under = min((circle_circle_intersect(high[:2], R-high[2], low[:2], R-low[2], s)[0] for s in (1, -1)), key=lambda p: p[0]+p[1])
    hollow = min((valley(high[:2], high[2], low[:2], low[2], 2, s) for s in (1, -1)), key=lambda p: p[0])
    add('stomach', 'square', skin(0, round_(high, (*under, R), low, (*hollow, -2))), pen((6, 1.75), (7.5, 3.45)), pen((1.75, 9.25), (4.1, 10.95)))
    # Once round it from the fist: the crook of the elbow, the muscle, the shoulder, the elbow. The forearm leans in and the muscle stands by
    # itself, or this is a boot.
    muscle = 11, 10.25, 3.25
    crook = muscle[0]-sqrt((muscle[2]+1)**2-1.75**2)-.01, 8.5, -1
    add('biceps', 'square', skin(0, round_((5.5, 2.75, 1.75), (7.75, 3, 2), (7.5, 4, 2), (7.5, 7.05, -1), crook, muscle, (13, 12.75, 2.25), (4, 12, 3))), soft=True)
    # Slimmer than `bone`, so that each half has a shaft of its own: with the knuckles of that, the halves were two hearts. They stand a
    # little askew to each other.
    bone = shift(knuckles(5.5, 2.25, 4.5, 1.5), .5)
    ends = [lean(turn(ease(cut(bone, turn(box(-10, above, 26, below, 0), -8)), 1), a)) for above, below, a in ((7.125, 30, -7), (-20, 8.875, 7))]
    add('broken-bone', 'square', *[skin(0, end) for end in ends], soft=True)
    # A film is black and the bone on it is white, and in the outline the other way round. The bone is small enough to stand clear of the frame
    # at the heavy pen.
    add('x-ray', 'square', ('B', 0, 13, [(1.5, 1.5), (14.5, 1.5), (14.5, 14.5), (1.5, 14.5)]), *plates(0, lean(knuckles(2.75, 1.25, 2, 1, .5))))


def medicine(add):
    # Two of them, or this is the sign for no entry. The small one is a mass in both looks, as half of `pill` is, and its score stands square to
    # the line between the two.
    halves = lambda x, y, r, a: plates(0, *apart(ease(cut(disc(x, y, r), bar(polar(x, y, 9, a), polar(x, y, 9, a+180))), .5)))
    small = halves(11.75, 4.25, 3.25, 45)
    add('tablets', 'square', ('C', 0, 0, [(5.5, 10.25), (4.5, 0)]), pen((1.75, 10.25), (9.25, 10.25)), *small, solid=(*halves(5.5, 10.25, 4.5, 0), *small))
    (lines, full, white), tear = open_eye(8, 10.75, 6), plates(1, drop(8, 3.5, 1.75, 1))
    add('eye-drops', 'square', *lines, *tear, pivots=[(8, 15), (8, 1)], solid=(*full, *tear), turned=[white])


def draw(add):
    aids(add)
    body(add)
    medicine(add)
