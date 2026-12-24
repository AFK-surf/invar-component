"""What pictures and films are made with: film and tape, cameras and what goes on them, lights, and what is held over a speaker or read by one."""

from .shard_s_signs_letters import stroke
from icon_bodies import FRAME, carved, lightning
from icon_cut import box, cut, disc, ease, pen, plates, poly, shell, shift, turn
from icon_geom import circle_arc, clockwise_shell, fillet_chain, line, polar
from icon_parts import bead, bend, half, ring_, steady


def lens(x, back, front, end, r):
    """The lens of `video` on a wall at `x`: how far it opens there and at its front."""
    return fillet_chain([(x, 11-back), (end, 11-front), (end, 11+front), (x, 11+back)], r, r[0] > 0)


# `video`, low enough for something above it, as an outline and as a solid. The lens is an open line that ends in the wall.
BODY = 'B', 0, 8, [(1, 7), (10.5, 7), (10.5, 15), (1, 15)]
MOVIE = (BODY, ('U', 0, 0, lens(10, 1, 2.75, 14.25, [0, .75, .75, 0]))), (BODY, ('P', 0, 0, clockwise_shell(lens(11.5, 1.6, 3.5, 15, [.5, 1, 1, .5]))))


def film(add):
    # The can is a mass in both looks: as an outline it was the pole of a flag. The film runs straight, for with a step in it it was a house, and
    # it has holes along one edge, for those along both closed at 16 px.
    can, spool = [(1, 2.5), (6, 2.5), (6, 15), (1, 15)], pen((3.5, 1.75), (3.5, 3))
    add('film-roll', 'square', *plates(0, poly(can, 1.25)), spool, bend([(5.25, 5.25), (14.25, 5.25), (14.25, 12.75), (5.25, 12.75)], [0, .75, .75, 0]),
        *[bead(x, 10, 1) for x in (8, 11.5)],
        solid=(('B', 0, 5, can), *plates(0, box(7, 4.5, 15, 13.5, [.25, 1.5, 1.5, .25])), *[bead(x, 11, 1) for x in (9.25, 12.75)], spool))
    # Two reels of one size, each half behind the label. `cassette` has two hubs with the tape between them.
    reel = lambda x, a: shift(turn(ease(half(0, 0, 2.75), .5), a, (0, 0)), x, 8)
    add('videotape', 'tray', ('B', 0, 9, [(1, 2.5), (15, 2.5), (15, 13.5), (1, 13.5)]), *plates(1, reel(6.25, -90), reel(9.75, 90)), pivots=[(8, 8)]*2)


def letters(add):
    # Bare, as `sos`: a frame leaves no room for three letters.
    add('gif', 'square', ('U', 0, 0, fillet_chain([(5.5, 4.5), (1.75, 4.5), (1.75, 11.5), (5.5, 11.5), (5.5, 8.25), (4.25, 8.25)], [0, 1.75, 1.75, .5, .25, 0])),
        stroke((8.5, 4.5), (8.5, 11.5)), bend([(11.5, 11.5), (11.5, 4.5), (14.25, 4.5)], [0, .5, 0]), stroke((11.5, 8.25), (13.75, 8.25)))
    # Two letters do fit in one.
    h = [line((x, 5.25), (x, 10.75)) for x in (4.25, 6.75)]+[line((4.25, 8), (6.75, 8))]
    d = [fillet_chain([(9.25, 5.25), (12, 5.25), (12, 10.75), (9.25, 10.75)], [0, 2.25, 2.25, 0]), line((9.25, 5.25), (9.25, 10.75))]
    add('hd', 'tray', ('B', 0, 12, FRAME), *[('Q', 1, 0, r) for r in (*h, *d)], pivots=[(8, 8)]*2)


def set_gear(add):
    # `mic` turned over, at the end of a long pole that comes down from the side: its cradle says what hangs there. As a bare capsule it was the
    # head of a hammer, and over a small person a shower or a lamp. The capsule is longer than that of `mic`: as short as there, it was an @
    # with its cradle at 16 px.
    tip = 3.75, 12.25
    capsule = shift(turn(box(-2.5, -2.5, 2.5, 6.5, 2.5), 225, (0, 0)), *tip)
    held = ('U', 0, 0, circle_arc(*polar(*tip, 4.75, -45), 4.75, -120, 30)), pen(polar(*tip, 9.5, -45), polar(*tip, 15, -45))
    add('boom-mic', 'square', *shell(0, capsule), *held, solid=(*plates(0, capsule), *held))
    # The telephone that is held in its middle tells it from `mirror` and `webcam`. With rays it was a sun on a stick, and the ring was small.
    ring, stand = (8, 6.75), (pen((8, 11.75), (8, 14.25)), pen((4.75, 14.25), (11.25, 14.25)))
    phone = lambda w, h: plates(1, box(8-w, 6.75-h, 8+w, 6.75+h, .75))
    add('ring-light', 'upright', ('C', 0, 0, [ring, (5.75, 0)]), *phone(1.75, 3), *stand, pivots=[(8, 8), ring],
        solid=(*plates(0, cut(disc(*ring, 5.75), disc(*ring, 3.75))), *phone(1.5, 2.5), *stand))
    # From the side: a box that opens towards its wide front, and light. Without rays it was a loudspeaker.
    cloth, back = poly([(1, 4.25), (9.75, 1), (9.75, 11.5), (1, 8.25)], [1, 1.25, 1.25, 1]), (1, 6.25)
    more = (*[pen(polar(*back, 11.25, a), polar(*back, 12.75, a), part=1) for a in (-22, 0, 22)], pen((6.25, 9.5), (6.25, 14.25)), pen((3.75, 14.25), (8.75, 14.25)))
    add('softbox', 'square', *shell(0, cloth), *more, pivots=[(8, 8), back], solid=(*plates(0, cloth), *more))
    # What reads: the lines to say, over the camera that is looked into.
    rows = pen((1.75, 1.75), (14.25, 1.75), part=1), pen((1.75, 4.75), (8.75, 4.75), part=2)
    add('teleprompter', 'square', *MOVIE[0], *rows, solid=(*MOVIE[1], *rows))


def cameras(add):
    # What stands on the foot of a mount: a wide head with a bolt, and a small camera with a large lens beside its lamp. In the solid the foot is
    # a plate of its own. The bolt has a unit of white over it and under it.
    foot = lambda y, w: box(8-w, y, 8+w, 15, [.25, .25, 1, 1])
    head, bolt = ('B', 0, 10, [(1, 1), (15, 1), (15, 12), (1, 12)]), carved(lightning(8, 6.5, .65), True)
    add('camera-flash', 'square', head, *bolt, *steady(0, foot(11.25, 2.75)), pivots=[(8, 8), (8, 6.5)], solid=(head, *bolt, *plates(0, foot(13, 2.75))))
    body, eye, lamp = ('B', 0, 10, [(1.5, 1), (14.5, 1), (14.5, 12), (1.5, 12)]), (9, 6.5), bead(4.75, 4.25)
    add('action-camera', 'square', body, ('C', 1, 0, [eye, (3, 0)]), lamp, *steady(0, foot(11.25, 2.5)), pivots=[(8, 8), eye],
        solid=(body, ('C', 1, 0, [eye, (3, 0)]), lamp, *plates(0, foot(13, 2.5))))
    # The reels stand clear of the body: joined to it they ran into one another under the bold pen.
    reels = (3.5, 3.5), (9.5, 3.5)
    add('film-camera', 'square', *MOVIE[0], *[ring_(*c, 2.5) for c in reels], solid=(*MOVIE[1], *[p for c in reels for p in (ring_(*c, 2.5), bead(*c, 1))]))


def pictures(add):
    # The wide lower rim tells it from `image`.
    card, window = [(2, 1), (14, 1), (14, 15), (2, 15)], box(4, 3, 12, 10.75, .75)
    sky = ease(cut(window, poly([(-2.75, 16), (6.5, 6.75), (15.75, 16)], [0, 1.25, 0])), .25)
    add('instant-photo', 'upright', ('B', 0, 8, card), pen((2.75, 10.75), (13.25, 10.75)), bend([(3, 9), (5.75, 6.25), (10.25, 10.75)], [0, 1.25, 0]), bead(10.25, 5, 1.25),
        solid=(*plates(0, cut(poly(card, 2), sky)), bead(9.75, 5.25, 1.25)), turned=[(4.5, 3.5)])
    # The rings of `notebook` with the hill and the sun of `image` on the page, the other way round: on the side of the rings the slit of the
    # solid ran into one of them.
    add('photo-album', 'square', ('B', 0, 8, [(2.5, 1.5), (15, 1.5), (15, 14.5), (2.5, 14.5)]), *[pen((1.75, y), (3.25, y)) for y in (5, 11)],
        ('Q', 0, 0, fillet_chain([(14, 10.5), (11.75, 8.25), (6.5, 13.5)], [0, 1.25, 0])), bead(6.75, 5.75, 1.25, 1), pivots=[(8, 8)]*2)
    # Card, so its brow is straight and its lenses square, and one of the two is dark. The other hangs from the same line.
    frame = [(5.75, 5.25), (5.75, 10.75), (1.75, 10.75), (1.75, 5.25), (14.25, 5.25), (14.25, 10.75), (10.25, 10.75), (10.25, 5.25)]
    add('stereo-glasses', 'strip', bend(frame, [0, 1, 1, .25, .25, 1, 1, 0]), *steady(0, box(1.75, 5.25, 5.75, 10.75, [.25, .25, 1, 1])))


def draw(add):
    film(add)
    letters(add)
    set_gear(add)
    cameras(add)
    pictures(add)
