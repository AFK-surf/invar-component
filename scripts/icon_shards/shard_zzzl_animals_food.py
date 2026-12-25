"""Animals, faces, hands, food and plants."""
from math import sqrt

from icon_bodies import PHONE, RING, SEAL, carved, lightning
from icon_cut import (PEN, apart, arc, bar, box, common, cut, disc, ease, grow, join, mirror, pen, plates, poly, rails, round_, shell, turn)
from icon_geom import belt, circle_arc, fillet_chain, valley
from icon_parts import bead, bend, cloud, curve, dome, ring_, star, yielding
from icon_shards.shard_zzza_faces_hands import HEAD, face, way as hand_way


def g(*pts, part=0):
    return 'S', part, 0, list(pts)


def goat(add):
    # `cow` head and ears, swapped to long backward-curving horns and a goatee beard.
    cheek = lambda y: (4.25-.1875*(y-4.75), y)
    far = lambda pts: [(16-x, y) for x, y in reversed(pts)]
    lug = [cheek(6.25), (1.375, 6.75), (1.625, 6.0), cheek(5.5)]
    half, frame = [cheek(4.75), *lug, cheek(12.25)], [cheek(5.0), cheek(12.25)]
    skull, ear = grow(poly(frame+far(frame), [1.5, 3, 3, 1.5]), .75), grow(poly(lug, [0, .25, .25, 0]), .75)
    pair = lambda dx, y: [disc(8+s*dx, y, .75) for s in (-1, 1)]
    eyes, nose = pair(1.75, 7.0), pair(1.25, 10.0)
    horns = bend([(1.75, 2.25), (3.5, 1.75), (5.5, 4.75), (10.5, 4.75), (12.5, 1.75), (14.25, 2.25)], [0, 1.5, 2.0, 2.0, 1.5, 0])
    beard = pen((8, 12.25), (8, 14.25))
    add('goat', 'square', ('U', 0, 0, fillet_chain(half+far(half), [1.5, *[.25]*4, 3, 3, *[.25]*4, 1.5], True)),
        horns, beard, *plates(0, *nose), *plates(1, *eyes), pivots=[(8, 14), (8, 7.0)],
        solid=(*plates(0, cut(ease(join(skull, ear, mirror(ear)), .25), *nose, *eyes)), horns, beard, *plates(1)))


def unicorn(add):
    head = poly([(9.75, 2), (15, 4.5), (15, 15), (8.5, 15), (9.25, 10.5), (5.75, 13.25), (2.5, 10.25)], [.75, 4.5, .75, .75, 1, 1.5, 1.5])
    eye = disc(9.5, 7.25, 1)
    horn = pen((5.75, 5.75), (2.25, 1.75))
    add('unicorn', 'square', *shell(0, head), *plates(1, eye), horn, pivots=[(11, 15), (9.5, 7.25)], solid=(*plates(0, cut(head, eye)), *plates(1), horn))


def mask(add):
    glass = poly([(1, 4), (11.5, 4), (11.5, 12), (8.25, 12), (6.25, 9.5), (4.25, 12), (1, 12)], [2.5, 2.5, 2.5, 1, 1, 1, 2.5])
    tube = bend([(14.25, 1.75), (14.25, 14.25), (8, 14.25)], [0, 2.5, 0])
    add('scuba-mask', 'square', *shell(0, glass), tube, pivots=[(8, 8)])


def poop(add):
    # Three plump rounded tiers stacked with concave waists, a curved tip, and two round dot eyes.
    val = lambda a, b: (*valley(a[:2], a[2], b[:2], b[2], .5, -1), -.5)
    l1, r1 = (3.5, 12.0, 2.5), (12.5, 12.0, 2.5)
    l2, r2 = (4.75, 8.5, 1.75), (11.25, 8.5, 1.75)
    l3, r3 = (6.5, 5.5, 1.5), (9.5, 5.5, 1.5)
    pile = round_(r1, l1, val(l1, l2), l2, val(l2, l3), l3, (8.75, 2.25, .75), r3, val(r3, r2), r2, val(r2, r1))
    eyes = [disc(6.25, 10.75, .75), disc(9.75, 10.75, .75)]
    add('poop', 'square', *shell(0, pile), *plates(1, *eyes), pivots=[(8, 14.5), (8, 10.75)],
        solid=(*plates(0, cut(pile, *eyes)), *plates(1)))


def faces(add):
    # Match `smile`/`meh`/`tongue` in shard_f_things: eyes on parts 1 and 2 so Blink shuts only the eyes, not the head or mouth.
    for name, eye_pts, mouth in (
        ('speechless', ((5.5, 7.5), (10.5, 7.5)), ()),
        ('smirk', ((5.5, 6), (10.5, 6)), (arc(8.5, 7.25, 3.5, 100, 25, PEN),)),
    ):
        eyes = [disc(*p, 1) for p in eye_pts]
        dots = [('K', i, 0, [p, (1, 0)]) for i, p in enumerate(eye_pts, 1)]
        add(name, 'disc', RING, *dots, *plates(0, *mouth), pivots=[(8, 8), *eye_pts],
            solid=(*plates(0, cut(HEAD, *eyes, *mouth)), *plates(1)))
    # Match `wink` in shard_f_things: features on part 1 so Hinge tilts the face inside the still head ring.
    wink = [disc(5.5, 6, 1), bar((8.5, 6), (11.75, 6), PEN)]
    lick = ease(join(bar((4.5, 9), (11.5, 9), PEN), box(7.25, 9, 10, 12, [0, 0, 1.25, 1.25])))
    add('wink-tongue', 'disc', RING, ('K', 1, 0, [(5.5, 6), (1, 0)]), *plates(1, wink[1], lick), pivots=[(8, 8), (8, 8)],
        solid=plates(0, cut(HEAD, *wink, lick)))


def hands(add):
    kn = [hand_way([(x, 9), (x, 5), (x+3.25, 5), (x+3.25, 7.5)], 1.5, 1.5) for x in (4.75, 8)]
    line_ = plates(0, *kn, hand_way([(11.25, 9), (11.25, 1.75), (14.25, 1.75), (14.25, 14.25), (5.75, 14.25), (1.75, 6.5)], 1.5, 1.5, 3, 3))
    ball = (11.25, 11.25, 3.75), (6, 11.25, 3.75)
    add('hand-shaka', 'square', *line_, pivots=[(8, 14)],
        solid=plates(0, round_((12.75, 3.25, 2.25), *ball, (1.75, 6.5, .75), (3.625, 8, -.5), (5.25, 6, 1), (6.75, 8.5, -.5), (8.25, 6, 1), (9.875, 8.5, -.5))))


def cereal(add):
    # Reuse the bowl and foot of `rice-bowl`.
    dish = ease(box(1, 7.5, 15, 14, [.75, .75, 5.75, 5.75]), .5)
    foot = box(5.25, 13.25, 10.75, 15, [.25, .25, .5, .5])
    bits = [bead(x, y, 1.25, 1) for x, y in ((4.5, 5), (8, 3), (11.5, 5))]
    add('cereal', 'square', *shell(0, dish), *plates(0, foot), *bits, pivots=[(8, 8), (8, 5)],
        solid=(*plates(0, ease(join(dish, box(5.25, 12, 10.75, 15, [.25, .25, .5, .5])))), *bits))


def ices(add):
    # Wavy piled ice top like `rice-bowl` in a tapered cup with a spoon.
    cup_w = bend([(3.75, 9.25), (4.75, 14.25), (11.25, 14.25), (12.25, 9.25)], [0, 1.25, 1.25, 0])
    rim_l = pen((2.5, 9.25), (13.5, 9.25))
    low, high, rim_y = (4.5, 7.0, 2.0), (8.0, 4.25, 3.0), 8.5
    dip = (*valley(low[:2], low[2], high[:2], high[2], .75, -1), -.75)
    start = low[0]-sqrt(low[2]**2-(rim_y-low[1])**2)
    over = lambda w: (16-w[0], *w[1:])
    heap = curve(1, belt((start, rim_y, 0), low, dip, high, over(dip), over(low), (16-start, rim_y, 0), closed=False))
    spoon = pen((11.0, 3.5), (13.0, 1.75), part=1)
    cup_s = poly([(3.5, 10.0), (12.5, 10.0), (11.5, 14.75), (4.5, 14.75)], [.25, .25, 1.25, 1.25])
    add('shaved-ice', 'upright', spoon, heap, rim_l, cup_w, pivots=[(8, 14.25), (8, 8.5)],
        solid=(spoon, heap, rim_l, *plates(0, cup_s)))


def toast(add):
    waist = 5+sqrt(5**2-3.25**2)
    crust = round_((4.5, 5, 3.5), (11.5, 5, 3.5), (14.75, waist, -1.5), (11.5, 13.25, 1.75), (4.5, 13.25, 1.75), (1.25, waist, -1.5))
    pat = turn(box(6, 6.25, 10, 10.25, .75), 12)
    add('toast', 'square', *shell(0, crust), *plates(1, pat), pivots=[(8, 8)]*2, solid=(*plates(0, cut(crust, pat)), *plates(1)))


def tapas(add):
    skewer = pen((1.75, 14.25), (14.25, 1.75))
    b1, b2, b3 = disc(4.25, 11.75, 2.0), turn(box(6.0, 6.0, 10.0, 10.0, 1.0), -45, (8.0, 8.0)), disc(11.75, 4.25, 2.0)
    add('tapas', 'square', skewer, *shell(0, b1), *shell(0, b2), *shell(0, b3), pivots=[(8, 8)],
        solid=(skewer, *plates(0, b1, b2, b3)))


def grass(add):
    flip = lambda run: [(16-x, y) for x, y in run]
    add('grass', 'square', pen((8, 3), (8, 14.25)), curve(0, circle_arc(-1.25, 14.25, 7, 0, -58)), curve(0, flip(circle_arc(-1.25, 14.25, 7, 0, -58))), pivots=[(8, 14.25)])


def leafy(add):
    # `leaf` silhouette with the lower right cleared for the `zap` corner badge.
    bolt = lightning(12.25, 11)
    small = poly([(2.5, 1), (13.5, 1), (13.5, 12), (2.5, 12)], [7.5, .75, 7.5, .75])
    room = box(9.25, 6.25, 20, 20, 1)
    stem = ('L', 0, 0, [(1.75, 14.25), (8.0, 8.0)])
    add('leaf-zap', 'square', *rails(0, yielding(small, room)), stem, *bolt, pivots=[(1.75, 14.25), (12.25, 11)],
        solid=(*plates(0, ease(cut(small, grow(room), bar((4.25, 11.5), (8.75, 7.0))), .25)), ('L', 0, 0, [(1.75, 14.25), (3.5, 12.5)]), *bolt))


def marks(add):
    SEAL.holds(add, 'badge-star', *plates(1, star(8, 8.25, 3.5, .5)))
    PHONE.holds(add, 'smartphone-island', pen((7, 4.25), (9, 4.25), part=1), turn=(8, 4.25))
    add('claw', 'square', *[curve(i, circle_arc(x+13, y, 13, 180+t, 180)) for i, (x, y, t) in enumerate(((1.75, 11.5, 48), (5.5, 13.25, 55), (9.75, 14.25, 45)))], pivots=[(8, 8)]*3)


def thought(add):
    puff = shell(0, cloud((4.5, 7, 3.25), (8.25, 4.75, 3.75), (11.75, 7, 3.25)))[0][3]
    add('thought-bubble', 'square', ('V', 0, 0, puff), bead(5, 12.25, 1.25, 1), bead(2.25, 14.25, 1, 2), pivots=[(8, 7), (5, 12.25), (2.25, 14.25)])


def draw(add):
    for part in (goat, unicorn, mask, poop, faces, hands, cereal, ices, toast, tapas, grass, leafy, marks, thought):
        part(add)
