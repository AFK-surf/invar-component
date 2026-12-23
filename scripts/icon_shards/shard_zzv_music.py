"""Instruments and what belongs to them. `guitar`, `piano`, `drum`, `trumpet` and `violin` stand in older files."""
from math import asin, degrees, dist, sqrt

from icon_bodies import carved, note
from icon_cut import PEN, apart, bar, box, cut, disc, ease, grow, join, oval, pen, plates, poly, round_, shell, turn
from icon_geom import belt, circle_arc, circle_circle_intersect, line, polar, spin, valley
from icon_parts import along, bead, bend, curve, lean, leaned, wall


def hole(x, y, r=1.):
    """A round hole in a plate, white in both looks. As a `bead` it would get wider with the pen, and the plate round it thinner."""
    return 'O', 0, 0, [(x, y), (r, 0)]*2


def filled(shape, x, y):
    """The wall of a body as one line about its axis, which the solid fills. A `shell` is the outline drawn smaller, so its wall stands out of
    a hollow and is uneven on what leans. A line that is filled has two ends: they meet in the middle of the straight side nearest to (x, y)."""
    run = wall(0, shape)[-1]
    middle = lambda i: ((run[i][0]+run[i+3][0])/2, (run[i][1]+run[i+3][1])/2)
    straight = [i for i in range(0, len(run)-1, 3) if abs(dist(run[i], run[i+1])+dist(run[i+1], run[i+2])+dist(run[i+2], run[i+3])-dist(run[i], run[i+3])) < 1e-6
                and dist(run[i], run[i+3]) > PEN]
    i = min(straight, key=lambda i: dist(middle(i), (x, y)))
    (a, b), (u, v) = middle(i), run[i+3]
    dx, dy = (.01*(w-m)/dist((a, b), (u, v)) for w, m in ((u, a), (v, b)))
    return 'F', 0, 0, [*line((a+dx, b+dy), run[i+3]), *run[i+4:], *run[1:i+1], *line(run[i], (a-dx, b-dy))[1:]]


def winds(add):
    # The neck comes over to the player in one line with the top of the horn, the bell opens the other way. Its two keys follow the slope of the
    # horn: as bars they were speed, and there is no room for them on a tube with walls. Without them it was a tobacco pipe.
    horn = round_((5.5, 2, 1), (7.25, 2, 1), (9, 9.75, -.75), (10.75, 6.5, 1), (14, 6.5, 1), (8.5, 10.25, 4.75))
    add('saxophone', 'square', filled(horn, 4, 6), bend([(1.75, 3.75), (1.75, 1.75), (5.75, 1.75)], [1]), bead(2, 7, 1), bead(1.75, 10.25, 1))
    # The head is a joint of its own with the hole that is blown. It is solid in both: a tube with a wall has no room for holes.
    tube = lambda top, foot, r: lean(box(6, top, 10, foot, r))
    add('flute', 'diagonal', *plates(0, tube(-1.25, 4, [2, 2, .25, .25]), tube(5, 16.75, [.25, .25, 2, 2])), *[hole(*along(y-8)) for y in (1.5, 7.75, 10.75, 13.75)])
    # A long comb with its holes, and the two covers bowed over it. Covers with walls of their own made a barrel of it, and nearer to round a burger.
    holes = [('I', 0, PEN, [(x, 7.75), (x, 8.25)]*3) for x in (3.5, 6.5, 9.5, 12.5)]
    R, y, half = 22, 4.4, degrees(asin(.25))
    add('harmonica', 'square', *plates(0, box(1, 6, 15, 10, 1)), *holes, *[('F', 0, 0, circle_arc(8, 8+s*(y-R), R, s*90-half, s*90+half)) for s in (-1, 1)])


def strings(add):
    # The pillar, the neck in its one long curve and the soundboard are one closed line, and the foot says that it stands.
    left, right = (4.75, 3.75, 2), (12.75, 4.75, 1.5)
    frame = belt(left, (*valley(left[:2], 2, right[:2], 1.5, 8, -1), -8), right, (3.25, 13.75, .5))
    add('harp', 'square', ('U', 0, 0, frame), pen((6.25, 2.5), (6.25, 11.75)), pen((9.75, 3.5), (9.75, 9)), pen((1.75, 14.25), (8, 14.25)))
    # A drum on a long neck. The strings run on over the skin to a wide bridge: without them it was a pan or a key, and with a short one a tick.
    skin, y, head = disc(8, 11, 5), 12.25, plates(0, lean(box(6.25, -1.25, 9.75, 1.5, .5)))
    slot = ease(join(bar((8, 8), (8, y)), bar((5.5, y), (10.5, y))), .25)
    add('banjo', 'diagonal', wall(0, lean(skin)), leaned(0, (8, 0), (8, y)), leaned(0, (6.25, y), (9.75, y)), *head,
        solid=(*plates(0, lean(cut(skin, slot))), leaned(0, (8, 0), (8, 7)), *head))
    # Two horns beside the neck, one longer than the other. Its wall is a line about its axis, open where the neck ends on it, and the solid
    # is the same line filled. The wall of a shell bulged into the bay of the neck.
    bay = box(6.5, -4, 9.5, 7.75, [0, 0, 1, 1])
    body = ease(cut(join(round_((4.25, 6.75, 2), (11.75, 7.5, 1.75), (8, 11, 3.5)), disc(8, 12, 4.5)), bay), 1)
    head = plates(0, lean(box(6.25, -1, 9.75, 1.75, [.5, 1.25, .5, .5])))
    add('electric-guitar', 'diagonal', filled(lean(body), *along(.5)), leaned(0, (8, .25), (8, 8.25)), *head, leaned(0, (7, 12.25), (9, 12.25), kind='G'))
    # A pick is a triangle all of whose sides are full. The note says what it is for: with a dot it was a pin, with a bar a shield.
    left, right, tip = (4.25, 5, 3.25), (11.75, 5, 3.25), (8, 12.75, 2)
    flank = lambda p, q, r: (*min((circle_circle_intersect(p[:2], r-p[2], q[:2], r-q[2], s)[0] for s in (1, -1)), key=lambda c: abs(c[0]-8)+abs(c[1]-7)), r)
    pick, mark = round_(left, flank(left, right, 14), right, flank(right, tip, 10), tip, flank(tip, left, 10)), note(7.75, 8.5, 4.25, 1.75)
    add('guitar-pick', 'square', *shell(0, pick), *mark, solid=(*plates(0, pick), *carved(mark)))


def beaten(add):
    # Three bars from long to short in one frame, and a mallet over them. Four, solid in both looks, were a black wedge at 16 px.
    top, foot = lambda x: 5.5+(x-1)*2.75/14, lambda x: 15.25-(x-1)*2.75/14
    bars = lambda a, b, side: ('B', 0, side, [(a, top(a)), (b, top(b)), (b, foot(b)), (a, foot(a))])
    seams, mallet = [('G', 0, 0, [(x, top(x)+PEN/2), (x, foot(x)-PEN/2)]) for x in (5.75, 10.25)], (pen((14.25, 1.75), (8, 3.25), part=1), bead(7.25, 3.25, 1.5, 1))
    add('xylophone', 'square', bars(1, 15, 4), *seams, *mallet, pivots=[(8, 8), (14.25, 1.75)], solid=(bars(1, 5, 3), bars(6, 10, 3), bars(11, 15, 3), *mallet))
    # A band round each head: with plain ones the pair was `scissors`. In the solid it stays inside: a cut from edge to edge runs on into the other head.
    hub, egg, y = (8, 11.75), round_((8, 4, 3.25), (8, 6.75, 2.25)), 5
    pair = lambda half: [part for a in (-32, 32) for part in (
        filled(turn(egg, a, hub), *hub), ('G', 0, (0, 0), [polar(*polar(*hub, hub[1]-y, a-90), x, a) for x in (-half, half)]), ('L', 0, 0, [polar(*hub, r, a-90) for r in (3, -2.75)]))]
    add('maracas', 'square', *pair(2.25), pivots=[(8, 14)], solid=pair(1.5))
    # The hoop is one dark band with its jingles in it, and the skin is open. It is tilted, as a hand holds it. With dots in a white wall it was a
    # cheese, and from the front, a ring with beads, a virus or a sign of waiting.
    rim, tall = (8, 5, 6.75, 8.5, 2), 4.5
    skin, hoop = oval(*rim), oval(*rim, tall)
    front = lambda x: rim[1]-sqrt((rim[3]-rim[4])**2-(rim[2]-rim[4])**2)+sqrt(rim[3]**2-(x-8)**2)  # the near edge of the skin
    jingles = lambda down: [hole(*spin([(x, front(x)+down-abs(x-8)*.04)], -20)[0]) for x in (4.4, 8, 11.6)]
    tilt = lambda shape: turn(shape, -20)
    add('tambourine', 'square', *plates(0, tilt(cut(hoop, grow(skin, -PEN)))), *jingles(1.6), pivots=[(2, 11)],
        solid=(*plates(0, tilt(skin), tilt(ease(cut(hoop, grow(skin)), .5))), *jingles(2.75)))
    # A disc hung on two cords in its frame. Under a beam with a beater beside it, it was `turntable`.
    add('gong', 'square', ('A', 0, 5, [(1, 15), (1, 1), (15, 1), (15, 15)]), ('C', 0, 0, [(8, 9), (4.25, 0)]), pen((5, 2), (6.25, 5.75)), pen((11, 2), (9.75, 5.75)), bead(8, 9, 1.25))


def boxes(add):
    # `piano` with a panel over its keys: two knobs and a display. Three knobs in a row were `keyboard`. As there they keep their size under
    # the bold pen, which has the row full from wall to wall.
    add('synthesizer', 'square', ('B', 0, 8, [(1, 2), (15, 2), (15, 14), (1, 14)]), *[hole(x, 5, .75) for x in (4.5, 7)], ('I', 0, PEN, [(9.75, 5), (11.75, 5)]*3),
        ('G', 0, 0, [(1.75, 7.25), (14.25, 7.25)]), *[('G', 0, 0, [(x, 7.75), (x, 10.25)]) for x in (5, 8, 11)])
    # Two loudspeakers under one long window. A short one between them was the nose of a face.
    grip, cones = bend([(4.25, 4.5), (4.25, 1.75), (11.75, 1.75), (11.75, 4.5)], [1.25, 1.25]), [(5, 10.75), (11, 10.75)]
    add('boombox', 'square', ('B', 0, 8, [(1, 4), (15, 4), (15, 15), (1, 15)]), ('I', 0, PEN, [(4, 7.25), (12, 7.25)]*3), *[bead(x, y, 1.75, i+1) for i, (x, y) in enumerate(cones)], grip,
        pivots=[(8, 8), *cones])


def reading(add):
    # One line, as it is written: the foot, the stem, the loop, the wide bowl round the stem and the small one inside it, which goes level into the
    # stem. Between loop and curl there is air at every pen, or the curl is not seen; a loop nearly as wide as the bowl made it an ampersand.
    x, y, r, small, loop = 7.5, 8.25, 3.75, 1.5, 1.5
    add('treble-clef', 'square', curve(0, belt((x-2.25, 14.5, 0), (x-1.25, 13.25, -1.25), (x+loop, y-r-loop, loop), (x-.25, y, -r), (x-.25+r-small, y, -small), (x, y-small, 0), closed=False)))
    # An open score on its ledge. A board on legs is `easel` or `presentation`.
    score = bend([(3, 8.25), (3, 1.75), (6.25, 1.75), (8, 3.25), (9.75, 1.75), (13, 1.75), (13, 8.25)], [1, 1, .25, 1, 1])
    stand = pen((1.75, 8.25), (14.25, 8.25)), bend([(4.25, 14.25), (8, 11.25), (11.75, 14.25)], [.25])
    page = poly([(2.25, 1), (6.5, 1), (8, 2.25), (9.5, 1), (13.75, 1), (13.75, 8.75), (2.25, 8.75)], [1.75, 1.75, .25, 1.75, 1.75, .25, .25])
    add('music-stand', 'square', score, pen((8, 3.25), (8, 11.25)), *stand, solid=(*plates(0, *apart(ease(cut(page, bar((8, 0), (8, 7.5))), .25))), pen((8, 8.25), (8, 11.25)), *stand))


def draw(add):
    winds(add)
    strings(add)
    beaten(add)
    boxes(add)
    reading(add)
