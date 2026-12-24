"""More faces and more hands."""
from math import sqrt

from icon_bodies import RING, carved, little_heart
from icon_cut import (PEN, arc, bar, box, common, cut, disc, ease, grow, mirror, pen, plates, poly, rails, ribbon, round_, solid, trim, turn)
from icon_geom import chain, circle_arc, fillet_chain, line
from icon_parts import bead


# ---------------------------------------------------------------- faces
HEAD = disc(8, 8, 7)
OPEN = (5.5, 6), (10.5, 6)          # the eyes of `smile`


def face(add, name, *marks, dots=OPEN, pivot=None):
    """The head of `smile` with its open eyes in `dots`, and its `marks`, which move round `pivot` if there is one."""
    part, eyes = 1 if pivot else 0, [disc(*p, 1) for p in dots]
    add(name, 'disc', RING, *[bead(*p, 1) for p in dots], *plates(part, *marks), pivots=[(8, 8), *([pivot] if pivot else [])],
        solid=plates(0, cut(HEAD, *eyes, *marks)))


def shut(x, y=5.25):
    """An eye that is shut in peace: a line that hangs. With a smaller radius it was a heart at the boldest pen."""
    return arc(x, y, 1.75, 132, 48, PEN)


def faces(add):
    # Two streams from eyes that are shut. The streams end in the chin: a single tear had no room beside a mouth, and was a second mouth at 16 px.
    x, y = 2.75, 6.5
    lids = [bar((8+s*.75, y), (8+s*4.375, y), PEN) for s in (-1, 1)]
    runs = [[(8+s*x, y), (8+s*x, 8+sqrt(6.25**2-x*x))] for s in (-1, 1)]
    mouth = disc(8, 11, 1.25)
    streams, out = [[pen(eye, (eye[0], end or low), part=i) for i, (eye, (_, low)) in enumerate(runs, 1)] for end in (0, 15)]
    add('cry', 'disc', RING, *plates(0, *lids, mouth), *streams, pivots=[(8, 8), *[eye for eye, _ in runs]],
        solid=(*plates(0, cut(HEAD, mouth)), *carved(plates(0, *lids)), *carved(out, whole=True)))
    # Its eyes are out of level and its mouth wavers. Two crosses had no room in the ring for arms that leave white between them: they were blots.
    face(add, 'dizzy', ribbon(fillet_chain([(5, 10.5), (6.5, 9), (9.5, 10.75), (11, 9.25)], [0, 1, 1, 0]), PEN), dots=[(5.5, 6.25), (10.5, 5.5)])
    # The glasses are held by the ring where those of `cool` are. At the middle of the lenses the two lines were the strap of a diver, and
    # smaller lenses had no white left at 16 px. They hang low, so that the white over them ends blunt and not in a needle.
    r, level, brow = 2, 7, 5.75
    reach = r+sqrt(r*r-(level-brow)**2)
    lenses = [circle_arc(8+s*r, level, r, 0, 359) for s in (-1, 1)]
    temples = [bar((8+s*6.25, brow), (8+s*(reach-.5), brow)) for s in (-1, 1)]
    grin = arc(8, 7.75, 4, 118, 62, PEN)
    add('nerd', 'disc', RING, *plates(0, grin), *rails(0, lenses), *plates(0, *temples), pivots=[(8, 8)],
        solid=(*plates(0, cut(HEAD, grin)), *carved(rails(0, lenses)), *carved(plates(0, *temples))), turned=[(6, 7), (10, 7)])
    # The kiss has left the face and stands where a body carries its mark. As the mouth itself the heart was an open laugh at 16 px.
    x, y, r = 12.25, 11.25, 1.5
    room = grow(round_((x-r, y, r), (x+r, y, r), (x, y+2.5*r-.75, .75)))
    dots, lid, kiss = [(5.25, 6), (6.75, 10.25)], plates(0, bar((8.25, 6), (11.5, 6), PEN)), plates(1, little_heart(x, y, r, 7))
    add('kissing', 'disc', *rails(0, trim(circle_arc(8, 8, 6.25, 0, 360), grow(room, PEN/2))), *[bead(*p, 1) for p in dots], *lid, *kiss,
        pivots=[(8, 8), (x, 12.5)], solid=(*plates(0, cut(ease(cut(HEAD, room), .5), *[disc(*p, 1) for p in dots])), *carved(lid, whole=True), *kiss))
    face(add, 'confused', arc(9.5, 14, 5, 220, 280, PEN))
    # Three teeth and no line round them: in a frame the white of each was a pinhole.
    eyes, mouth = [(x, 5.75) for x, _ in OPEN], (4.25, 8.5, 11.75, 11.75)
    row = (4.25, 6.125, [1.5, .25, .25, 1.5]), (7.0625, 8.9375, .25), (9.875, 11.75, [.25, 1.5, 1.5, .25])
    teeth = [box(a, mouth[1], b, mouth[3], rounds) for a, b, rounds in row]
    add('grimace', 'disc', RING, *[bead(*p, 1) for p in eyes], *plates(0, *teeth), pivots=[(8, 8)],
        solid=(*plates(0, cut(HEAD, *[disc(*p, 1) for p in eyes], box(*mouth, 1.5))), *[pen((x, 8.25), (x, 12)) for x in (6.5, 9.5)]))
    face(add, 'relieved', shut(5.5), shut(10.5), arc(8, 8.25, 2.75, 145, 35, PEN), dots=(), pivot=(8, 8))
    # The eyes of `angry` turned over, and a mask from wall to wall. A thermometer was a match, and one that is long enough broke the ring.
    # In the solid the mask is white, as the glasses of `cool` are.
    low, high = 9.75, 8.25
    weary = [bar((8+s*1.25, 4.75), (8+s*3.625, 5.875), PEN) for s in (-1, 1)]
    hem = [(5, low), (6.5, high), (9.5, high), (11, low)]
    mask, fold = common(disc(8, 8, 5.5), poly([(-1, low), *hem, (17, low), (17, 17), (-1, 17)], [0, 1, 1, 1, 1, 0, 0, 0])), bar((6, 11.25), (10, 11.25), PEN)
    add('sick', 'disc', RING, *plates(0, *weary, ribbon(fillet_chain([(2, low), *hem, (14, low)], [0, 1, 1, 1, 1, 0])), fold), pivots=[(8, 8)],
        solid=(*plates(0, cut(HEAD, *weary, ease(mask, .5))), *plates(0, fold)))


# ---------------------------------------------------------------- hands
# A hand is seen from the palm, as `hand` is, and has its thumb. A finger that is bent over is a knuckle, and two that are neighbours share one
# line. Beside a long finger and a thumb there is room for two of them at 12 px.
FOOT = 14.25


def way(points, *radii):
    """An open line of the pen, every bend a circle of its own."""
    return ribbon(fillet_chain(points, [0, *radii, 0]))


def heel(x, lip, *thumb):
    """The last knuckle, from its line at `x` on, and in one line with it the side of the hand, its heel and the thumb."""
    return way([(x, lip), (14.25, lip), (14.25, FOOT), *thumb], 1.5, 3, 3, *[2]*(len(thumb)-2))


BALL = (11.25, 11.25, 3.75), (6, 11.25, 3.75)   # the same heel as a plate


def hands(add):
    # Four fingers over the thumb. In the solid three of them lie loose on it, and it is round: with slits from above alone they were a fork.
    knuckles = [way([(x, 7 if i else 7.75), (x, 2.5), (x+3, 2.5), (x+3, 4)], 1.5, 1.5) for i, x in enumerate((2, 5, 8))]
    fingers = [box(x, 1.75, x+2.5, 8.5, 1.25) for x in (1.5, 5, 8.5)]
    add('hand-fist', 'square', *plates(0, *knuckles, way([(11, 7), (11, 2.5), (14, 2.5), (14, FOOT), (2, FOOT), (2, 10.75), (8.5, 10.75)], 1.5, 1.5, 3.5, 1.5, 1.5)),
        solid=plates(0, *fingers, round_((13.25, 3, 1.25), (10.25, 10.75, 4.25), (4.25, 12.25, 2.75), (11.5, 9, -.5))),
        body=plates(0, solid(chain(*[circle_arc(x, 4, 1.5, 180, 360) for x in (3.5, 6.5, 9.5, 12.5)], line((14, 4), (14, FOOT-3.5)), circle_arc(10.5, FOOT-3.5, 3.5, 0, 90),
                                   line((10.5, FOOT), (3.5, FOOT)), circle_arc(3.5, FOOT-1.5, 1.5, 90, 180), line((2, FOOT-1.5), (2, 4)), closed=True))))
    # The same fingers half shut, all of one height: a middle one that stood out was a rude sign.
    thumb = (5.75, FOOT), (1.75, 9.25)
    knuckles = [way([(x, low), (x, 3.75), (x+3.25, 3.75), (x+3.25, 5.25)], 1.5, 1.5) for x, low in ((4.75, 8), (8, 7.25))]
    add('hand-grab', 'square', *plates(0, *knuckles, way([(11.25, 7.25), (11.25, 3.75), (14.25, 3.75), (14.25, FOOT), *thumb], 1.5, 1.5, 3, 3)),
        solid=plates(0, round_((5.5, 4.5, 1.5), (7.5, 6, -.5), (9.5, 4.5, 1.5), (11.5, 6, -.5), (13.5, 4.5, 1.5), *BALL, (1.75, 9.25, .75), (3.5, 8.75, -.5))))
    # One hand in four turns, left and right in a mirror. It has a thumb that stands off and a round heel: a square fist was an L, a P and an F.
    lines = [way([(4.75, 9), (4.75, 1.75), (7.75, 1.75), (7.75, 9)], 1.5, 1.5), way([(7.75, 6.5), (11, 6.5), (11, 9)], 1.5), heel(11, 7.5, *thumb)]
    plate = round_((6.25, 3.25, 2.25), (9, 9, -.5), (10.5, 6.75, 1), (12, 9, -.5), (13.75, 8, 1.25), *BALL, (1.75, 9.25, .75), (3.5, 9.25, -.5))
    for name, put in (('up', lambda s: s), ('down', lambda s: turn(s, 180)), ('left', lambda s: mirror(turn(s, 90))), ('right', lambda s: turn(s, 90))):
        add(f'hand-point-{name}', 'square', *plates(0, *map(put, lines)), pivots=[(8, 8)], solid=plates(0, put(plate)))
    # These two stand free, as the fingers of `hand` do. As strips they closed up where they meet. The thumb is that of `hand-fist`.
    palm = round_((3.75, 2, 1), (7.25, 7, -.5), (10.75, 2, 1), (10.6, 7.25, -.5), (11.75, 7.75, .75), (12.5, 9, 2), (10.25, 10.75, 4.25), (4.75, 12.5, 2.5),
                  (9.25, 9.5, -.5), (5, 8.5, .5))
    add('hand-peace', 'square', pen((3.75, 1.75), (5.75, 8.25)), pen((10.75, 1.75), (8.75, 8.25)),
        *plates(0, way([(11.5, 7.75), (13.75, 7.75), (13.75, FOOT), (3.25, FOOT), (3.25, 10.75), (8.5, 10.75)], 1.5, 3.5, 1.5, 1.5)),
        solid=plates(0, palm), body=plates(0, poly([(5.5, 7.75), (13.75, 7.75), (13.75, FOOT), (3.25, FOOT), (3.25, 10.75)], [0, 1.5, 3.5, 1.5, .5])))
    # The hand that points, its finger leant to the thumb, and between the two tips the grain they pick up.
    grain, finger = bead(2, 2.25, 1), turn(way([(5.75, 9.25), (5.75, 3), (8.75, 3), (8.75, 9.25)], 1.5, 1.5), -20, (7.25, 9.25))
    add('hand-pinch', 'square', *plates(0, finger, way([(8, 6.75), (11.5, 6.75), (11.5, 9)], 1.5), heel(11.5, 7.5, (6.25, FOOT), (2.25, 9.75), (1.75, 6))), grain,
        solid=(*plates(0, round_((5.625, 4.75, 2.25), (9.5, 9, -.5), (11, 7, 1), (12.5, 9, -.5), (14, 8, 1), *BALL, (1.75, 6, .75), (3.75, 8.5, -.5))), grain))


def draw(add):
    faces(add)
    hands(add)
