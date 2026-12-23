"""Players, their lists and the effects of a camera; then how a battery is, how a screen is lit and turned, what is plugged in
and what a phone sends."""
from math import cos, pi, sqrt, tan

from icon_bodies import CELL, FRAME, POLE, bow, charged, dot, open_frame, play_mark
from icon_cut import (PEN, apart, bar, box, common, cut, disc, ease, grow, join, mirror, pen, plates, poly, rail, rails, ribbon,
                      round_, shell, shift, turn)
from icon_geom import arrowhead, circle_arc, fillet_chain, line, polar, round_arrow, stadium
from icon_parts import bead, bend, curve, half, lean, leaned, marked, numeral, steady


# The clip: a solid play triangle in the middle of what holds it. Its middle of weight stands on the middle of the square.
CLIP = play_mark(5.5, 8, 5.75, 6)
# The triangle of `skip-forward`, its base at the left.
TIP = poly([(1.5, 1.5), (12.5, 8), (1.5, 14.5)], 1.25)


def camera(add):
    # Five blades and not six: their whites stay open at 12 px. Each blade is one side of the opening, carried on to the ring. The opening
    # is as large as leaves the whites at the rim as wide as itself: any larger, and they are dark wedges, any smaller, and it is a speck in
    # a dark knot. The blades are curves by kind, for the ends of straight lines are drawn towards the box as the pen changes, each by
    # another amount.
    rim, side = disc(8, 8, 7), 2.5
    corner = [polar(8, 8, side/cos(pi/5), 54+72*k) for k in range(5)]
    blades = lambda r: [(p, polar(*p, sqrt(r*r-side*side)+side*tan(pi/5), 180+72*k)) for k, p in enumerate(corner)]
    add('aperture', 'disc', *shell(0, rim), *[('U', 0, 0, line(*b)) for b in blades(6.25)], pivots=[(8, 8)],
        solid=plates(0, *apart(ease(cut(rim, poly(corner), *[bar(*b, 1) for b in blades(9)]), .5))))
    # One figure before two grounds. It stands in the lower right, for a ground is only read as one where it has a side to itself:
    # in the middle, the same lines were rain round a head.
    who = plates(0, disc(10.5, 7.25, 2.25), ease(half(10.5, 15, 4.5), .75))
    # A room out of focus: slanted lines at one distance over the whole square. The third passes behind the figure and is seen on either
    # side of it by the same length: cut off wherever the figure stood, they were a hatch, and in one corner alone a streak.
    field = ((1.75, 5.5), (5.5, 1.75)), ((1.75, 9.75), (9.75, 1.75)), ((1.75, 14), (3.5, 12.25)), ((12.25, 3.5), (14, 1.75))
    add('background-blur', 'square', *who, *rails(0, [line(*ends) for ends in field]))
    # Of the ground that was taken away the dashed edge is left. As a chequer it was loose squares about a head.
    add('background-remove', 'square', *who, bend([(1.75, 5), (1.75, 1.75), (5, 1.75)], [0, 2.5, 0]),
        *rails(0, [line((8, 1.75), (11.25, 1.75)), line((1.75, 8), (1.75, 11.25))]))
    # A picture as wide as the turn it was taken in: its long sides bow inwards. The ridge is that of `image`, two hills of one round and
    # nearly one height that leave both walls alike, clear of the bow above and below. In the solid all its ends are round.
    r, R = 1.75, 10
    top = [(1+r, 2+r, r), (8, 2+r-sqrt((R+r)**2-(7-r)**2), -R), (15-r, 2+r, r)]
    wide = round_(*top, *[(16-x, 16-y, k) for x, y, k in top])
    ridge = lambda a, b: fillet_chain([a, (5.25, 6.75), (8.5, 9.5), (11.25, 7.25), b], [0, 1.5, 1.5, 1.5, 0])
    add('panorama', 'tray', *shell(0, wide), ('T', 0, 0, ridge((1.75, 10), (14.25, 9.75))),
        solid=plates(0, *apart(ease(cut(wide, ribbon(ridge((-2, 13.5), (18, 12.875)), 1)), .75))))
    # Three gels, each on top of the next one round, so none is the first and each is seen as a disc. A line begins in the middle, where
    # the three meet, and ends on the ring that covers it: with every line drawn there were seven whites, and with the shared ones filled
    # a propeller. In the solid they stand further apart, so that no more than a sliver of each is under the next.
    turns, r = (-90, 30, 150), 3.25
    gels = [disc(*polar(8, 8.75, 4, a), 3.5) for a in turns]
    add('color-filter', 'square', *rails(0, [circle_arc(*polar(8, 8.75, r, a), r, a+180, a-120) for a in turns]), seated=True,
        solid=plates(0, *[ease(cut(gels[k], grow(gels[k-1])), .5) for k in range(3)]))


def controls(add):
    # As wide as the bar under it, once its corners are round.
    lid, slot = poly([(-.5, 10.25), (8, 1.25), (16.5, 10.25)], 1.25), pen((1.75, 13.25), (14.25, 13.25))
    add('eject', 'square', *shell(1, lid), slot, pivots=[(8, 13), (8, 7)], solid=(*plates(1, lid), slot))
    # The bar is what one steps away from, so it stands behind the triangle. In `skip-forward` it is what one skips to.
    for name, side in (('step-forward', lambda s: s), ('step-back', mirror)):
        tip, post = side(shift(TIP, 3)), plates(0, side(bar((2.25, 2.5), (2.25, 13.5))))
        add(name, 'square', *shell(1, tip), *post, pivots=[(8, 8), (8, 8)], solid=(*plates(1, tip), *post), seated=True)
    # The upper half of `rotate-ccw`, with ten standing where the lower half was. The digits are the same in both. The room they stand in is
    # mirrored with the arrow: they keep away from its tail and go under its head.
    for name, left, x in (('back-10', True, 2.75), ('forward-10', False, 3.75)):
        run, head = round_arrow(start=188, left=left)
        add(name, 'disc', *numeral(1, x, 14.25, 3, 6, 0), ('U', 0, 0, stadium((x+7, 10.25), (x+7, 12.25), 2)), ('U', 1, 0, run), ('S', 1, 0, head),
            pivots=[(8, 8), (8, 8)])
    # Two signs and not three marks: the bars are nearer to each other than to the triangle.
    add('play-pause', 'strip', ('B', 0, 5, [(1, 2.75), (8, 8), (1, 13.25)]), *[pen((x, 3.75), (x, 12.25)) for x in (11, 14.25)])
    # The two arrows of `repeat`. In the loop there is room for a speck, so the figure stands where the lower arrow would turn up.
    add('repeat-one', 'square', *numeral(1, 11.625, 14.25, 3, 5.25, 0),
        bend([(1.75, 7.25), (1.75, 4.25), (13.5, 4.25)], [0, 2, 0], 1), ('L', 1, 0, arrowhead((14.25, 4.25), 0, 2.5)),
        pen((9.5, 11.75), (2.5, 11.75), part=2), ('S', 2, 0, arrowhead((1.75, 11.75), 180, 2.5)),
        pivots=[(8, 8), (8, 4), (8, 12)])
    # Half of the ring runs, the other half is drawn out into a few long steps.
    runs = (-90, 90), *[(a-13.5, a+13.5) for a in (128, 180, 232)]
    add('slow-motion', 'disc', *[('U', 0, 0, circle_arc(8, 8, 6.25, *run)) for run in runs], *plates(1, CLIP), pivots=[(8, 8), (8, 8)])


def clips(add):
    screen = box(1, 2, 15, 14, 3)
    add('video-player', 'tray', ('B', 0, 12, FRAME), *plates(1, CLIP), pivots=[(8, 8), (8, 8)], solid=(*plates(0, cut(screen, CLIP)), *plates(1)))
    # The two angles of `crop`, further apart for the clip between them. Two grips at its sides were brackets, and those hold anything.
    add('trim', 'square', bend([(3.75, 1.75), (3.75, 12.25), (14.25, 12.25)], [0, 2, 0]),
        bend([(1.75, 3.75), (12.25, 3.75), (12.25, 14.25)], [0, 2, 0], 1), *plates(2, play_mark(6, 8)), pivots=[(8, 8), (8, 8), (8, 8)])
    # The screen of `screen-share`, and the lamp of a recorder on it. Over the corner of a window the same disc was a badge.
    add('screen-record', 'square', ('B', 0, 10, [(1, 1), (15, 1), (15, 11.5), (1, 11.5)]), pen((8, 11), (8, 14.25)),
        pen((5.25, 14.25), (10.75, 14.25)), *dot(8, 6.25, 2.25), pivots=[(8, 8), (8, 6.25)])


def lists(add):
    add('play-next', 'square', pen((8.5, 3.75), (14.25, 3.75)), pen((1.75, 8.75), (14.25, 8.75)), pen((1.75, 13.75), (9.5, 13.75)),
        *steady(1, play_mark(1, 3.75, 4.75, 5)), pivots=[(8, 8), (3, 3.75)])
    # The first row runs on into the stem of the note, as the beam does in `music`. A flag has no room beside the rows and was a hook.
    add('playlist', 'square', bend([(1.75, 2.75), (14.25, 2.75), (14.25, 12)], [0, 2, 0]), curve(0, circle_arc(12.75, 12, 1.5, 0, 359)), *dot(12.75, 12, 1.5, 0),
        *rails(0, [line((1.75, 7.25), (10, 7.25)), line((1.75, 11.75), (7.5, 11.75))]))


def voices(add):
    # Two waves of one angle about one point, level with the letter and no taller: as they spread, each comes to lie where the next
    # one stood.
    add('read-aloud', 'square', bend([(1.75, 13), (5, 2.25), (8.25, 13)], [0, .5, 0]), pen((3, 9.5), (7, 9.5)),
        *[('U', i, 0, circle_arc(5, 8, r, -a, a)) for i, r, a in ((1, 6.25, 27), (2, 9.25, 32))], pivots=[(8, 8), (5, 8), (5, 8)])
    # The ball and the grip are one body, and the band goes round the middle of the ball, where that of a stage microphone is. With the band
    # at the neck the ball was the glass of a bulb. The grip is hollow and gets thinner towards its end: solid, or a line, it was the
    # handle of a magnifier.
    y, band = 8-2.5*sqrt(2), .25
    mic = ease(join(disc(8, y, 4.5), round_((5.5, y+1, .5), (10.5, y+1, .5), (8, 8+5.25*sqrt(2), 1.75))), 1.5)
    w = sqrt(3.75**2-band**2)
    add('stage-mic', 'square', *shell(0, lean(mic)), leaned(0, (8-w, y+band), (8+w, y+band)), pivots=[(1.75, 14.25)],
        solid=plates(0, *[lean(ease(common(mic, side), .5)) for side in (box(0, -9, 16, y+band-.5, 0), box(0, y+band+.5, 16, 25, 0))]))


def power(add):
    charged(add, 'battery-medium', .5)

    # A bolt that reads at 12 px is higher than the white of the case, so the case opens for it, as far above as below.
    bolt = poly([(6.75+.875*x, 8+.875*y) for x, y in ((1.25, -6), (-3, 1), (-.25, 1), (-1.25, 6), (3, -1), (.25, -1))], .5)
    add('battery-charging', 'strip', *[('A', 0, 10, [(x, 3.5), (w, 3.5), (w, 12.5), (x, 12.5)]) for x, w in ((4, 1), (9.5, 12.5))],
        *POLE, *steady(1, bolt), pivots=[(8, 8), (6.75, 8)], solid=(CELL, *POLE, *[('Q', 1, 0, rail(loop, True)) for loop in bolt]))
    # This mark stands inside, and the case is a unit higher for it. In a gap of the wall its dot was one more dash of that.
    add('battery-alert', 'strip', ('B', 0, 10, [(1, 3), (12.5, 3), (12.5, 13), (1, 13)]), *POLE,
        ('I', 1, 1.75, [(6.75, 5.875), (6.75, 7.625)]*2+[(6.75, 6.375), (6.75, 7.375)]), ('O', 1, 0, [(6.75, 10), (.75, 0), (6.75, 9.75), (.875, 0)]),
        pivots=[(8, 8), (6.75, 8)])


def rotation(add, name, opened=False):
    """The head of the arrow takes the inside of the ring, so the lock stands over the corner. Its bow is lower and narrower than that of
    `padlock`: it stays clear of the arrow, and the body has shoulders beside it, or the lock is a bottle."""
    run, head = round_arrow(start=104)
    add(name, 'square', ('U', 0, 0, run), ('S', 0, 0, head), *plates(1, box(8.75, 10.5, 15, 15, 1.25)), bow(11.875, 11.25, 1.5, 1.75, opened),
        pivots=[(8, 8), (11.875, 11)], seated=False)


def screens(add):
    # The disc of `sun`, with dots where its rays are: the two ends of one slider.
    add('brightness-low', 'disc', ('C', 0, 0, [(8, 8), (3.25, 0)]), *[bead(*polar(8, 8, 6, a), 1, 1) for a in range(0, 360, 45)],
        pivots=[(8, 8), (8, 8)])
    # A laptop, and a phone before its corner. Under a monitor the phone left no room for the foot.
    screen, phone = [(2, 1.5), (14.5, 1.5), (14.5, 11), (2, 11)], box(9.5, 6.5, 15, 14.5, 1.5)
    base = pen((1.75, 13.75), (6.75, 13.75))
    add('devices', 'tray', *open_frame(screen, 8, phone), base, *shell(1, phone), pivots=[(8, 8), (12.25, 10.5)],
        seated=True, solid=(*plates(0, ease(cut(poly(screen, 2), grow(phone)), .5)), base, *plates(1, phone)))
    # Half a turn brings it back onto itself, so the phone has no home bar.
    # The renderer draws a leaning wall a third of a unit further out, so this one is 5 wide. It is short, so that both arrows
    # come a quarter of the way round it on one circle: a head with a stub behind it does not turn.
    phone = turn(box(5.875, 3.75, 10.125, 12.25, 1.5), -45)
    run, head = round_arrow(r=6.5, start=228, tip=14.25, arm=3.2)
    back = [[(16-x, 16-y) for x, y in points] for points in (run, head)]
    add('screen-rotate', 'square', *shell(0, phone), *[('U', 0, 0, r) for r in (run, back[0])], *[('S', 0, 0, h) for h in (head, back[1])],
        pivots=[(8, 8)])
    rotation(add, 'rotation-lock')
    # The arrow leaves the small window for the corner of the large one. A slit parts them: drawn as one, they were a flag on a box.
    screen, inset = box(1, 2, 15, 14, 2.5), box(10.75, 10.25, 15, 14, 1.25)
    x, y = 5, 5.75
    way = pen((x+.55, y+.55), (8.5, 9.25), part=1), ('L', 1, 0, arrowhead((x, y), 225, 2.25))
    # The same arrow as air, as wide and as round as the pen draws it: its two arms and its shaft.
    white = [('Q', 1, 0, rail(bar(p, q, PEN)[0], True)) for p, q in (((x-.75, y), (8.93, y)), ((x, y-.75), (x, 9.68)), ((x-.25, y-.25), (9, 9.75)))]
    add('picture-in-picture-exit', 'tray', *open_frame([(1, 2), (15, 2), (15, 14), (1, 14)], 10, inset), *steady(0, inset), *way, pivots=[(8, 8), (6, 7)],
        solid=(*plates(0, ease(cut(screen, box(9.75, 9.25, 18, 17, [2.25, 0, 0, 0])), .5)), *white, *plates(0, inset)))
    # The cube is as large as its three sides need for a white of their own, and the marks are half a unit shorter than those of
    # `scan`, to stay clear of it.
    marks = [('A', 0, 11, [(x, y+(8-y)/2), (x, y), (x+(8-x)/2, y)]) for x in (1, 15) for y in (1, 15)]
    ways = [polar(8, 8, 8, a) for a in (-150, -30, 90)]
    six = lambda r, c: poly([polar(8, 8, r, -90+60*i) for i in range(6)], c)
    cube = cut(six(5.25, 0), *[bar((8, 8), p, 1, False) for p in ways], disc(8, 8, .5))
    add('view-in-ar', 'square', *marks, *shell(1, six(5.25, .75)), *[pen((8, 8), polar(8, 8, 4, a), part=1) for a in (-150, -30, 90)],
        pivots=[(8, 8), (8, 8)], solid=(*marks, *plates(1, *apart(ease(cube, .5)))))


def things(add):
    def plug(x, y, way):
        """Its body, and the tip that goes into the socket, up (-1) or down (1) from y."""
        lie = lambda a, b: sorted((y+way*a, y+way*b))
        (top, foot), (near, far) = lie(0, 4.25), lie(3.75, 6)
        return ease(join(box(x-2, top, x+2, foot, 1), box(x-1, near, x+1, far, .5)), .25)
    cord = bend([(3, 5), (3, 13.25), (8, 13.25), (8, 2.75), (13, 2.75), (13, 11)], 2.5)
    add('cable', 'square', cord, *steady(1, plug(3, 7, -1), plug(13, 9, 1)), pivots=[(8, 8), (8, 8)])
    # Two drives over the button. With one it was an old telephone.
    drives = [bar((5.75, y), (10.25, y)) for y in (4.5, 7.5)]
    marked(add, 'computer-tower', 'upright', box(3, 1, 13, 15, 1.75), *drives, disc(8, 11, 1), pivots=[(8, 8)])
    port = poly([(1, 3.5), (15, 3.5), (15, 8.75), (11.5, 12.5), (4.5, 12.5), (1, 8.75)], [2, 2, 1.5, 1.5, 1.5, 1.5])
    marked(add, 'hdmi-port', 'strip', port, bar((4.5, 7.75), (11.5, 7.75)), pivots=[(8, 8)])
    # The keys of `keyboard`, all of them: one row with the bar in its middle was a password. This body is lower, so they keep their size
    # under the bold pen.
    keys = *[('O', 0, 0, [(x, 4.25), (.75, 0)]*2) for x in (4.25, 6.75, 9.25, 11.75)], ('I', 0, 1.5, [(5.25, 6.75), (10.75, 6.75)]*3)
    add('keyboard-hide', 'square', ('B', 0, 9, [(1, 1), (15, 1), (15, 10), (1, 10)]), *keys,
        ('L', 1, 0, [(5.5, 11.75), (8, 14.25), (10.5, 11.75)]), pivots=[(8, 8), (8, 13)])
    # The strap is a mass: open at its ends, like that of `watch`, it was a chip with legs. It is short, for the face is the watch.
    # The crown is one line, end on. In the solid the case stands before its strap, as in `watch`.
    face, crown = box(2.5, 3.5, 12, 12.5, 2.5), pen((11.25, 6.75), (12.5, 6.75))
    strap = poly([(5.25, 1), (9.25, 1), (9.75, 3.5), (9.75, 12.5), (9.25, 15), (5.25, 15), (4.75, 12.5), (4.75, 3.5)], [.75, .75, 0, 0, .75, .75, 0, 0])
    ends = [ease(common(strap, box(0, y, 16, y+4.5, 0)), .25) for y in (0, 11.5)]
    add('smartwatch', 'upright', *shell(0, face), *plates(0, *ends), crown, pivots=[(8, 8)], seated=True,
        solid=(*plates(0, face, ease(cut(strap, box(0, 2.5, 16, 13.5, 0)), .25)), crown))


def signals(add):
    # The sign of `wifi` on a phone. With the waves over it the phone was so small that it was a remote control. A unit wider than
    # `smartphone`, for the white beside the wave. There is one: a second as wide open as the first would run into the walls.
    phone, source = ('B', 0, 11, [(2.5, 1), (13.5, 1), (13.5, 15), (2.5, 15)]), (8, 10)
    wave = 'Q', 1, 0, circle_arc(*source, 3.5, 230, 310)
    add('hotspot', 'upright', phone, *dot(*source, 1, 0), wave, pivots=[(8, 8), source])
    # The phone gives up its width to the buzz: a shallow one is a wobbly line at 12 px.
    phone, buzz = ('B', 0, 8, [(4.5, 1), (11.5, 1), (11.5, 15), (4.5, 15)]), [(1.75, 4.5), (2.75, 6.75), (1.75, 9.25), (2.75, 11.5)]
    add('vibrate', 'square', phone, *[bend(run, .5) for run in (buzz, [(16-x, y) for x, y in buzz])], pivots=[(8, 8)])
    # Lines of the pen: as solid columns they were a priority. Four units apart they all fall alike on the pixels, at 12 px as at 16. Each
    # is given by its left side and stays there at every pen: as a sign of lines the four were drawn apart by a thin one, and one stood on
    # a pixel and the next between two.
    add('signal', 'square', *[('A', i, 0, [(x, 13.25), (x, 10.75-3*i)]) for i, x in enumerate((1, 5, 9, 13))],
        pivots=[(x+.75, 14) for x in (1, 5, 9, 13)])


def draw(add):
    camera(add)
    controls(add)
    clips(add)
    lists(add)
    voices(add)
    power(add)
    screens(add)
    things(add)
    signals(add)
