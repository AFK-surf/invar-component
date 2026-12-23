"""Players, their lists and the effects of a camera; then how a battery is, how a screen is lit and turned, what is plugged in
and what a phone sends."""
from math import cos, pi, sqrt, tan

from icon_bodies import FRAME, bang, dot, note, open_frame, padlock, play_mark
from icon_cut import (HALO, PEN, apart, bar, box, common, cut, disc, ease, grow, join, mirror, pen, plates, poly, rail, rails, ribbon, round_,
                      shell, shift, trim, turn)
from icon_geom import arrowhead, circle_arc, fillet_chain, line, polar, round_arrow, stadium
from icon_parts import CORNER_MARKS, bead, bend, half, lean, leaned, marked, numeral, steady, yielding


# The clip: a solid play triangle in the middle of what holds it. Its middle of weight stands on the middle of the square.
CLIP = play_mark(5.5, 8, 5.75, 6)
# The triangle of `skip-forward`, its base at the left.
TIP = poly([(1.5, 1.5), (12.5, 8), (1.5, 14.5)], 1.25)


def shared(a, b, c):
    """What at least two of three shapes have in common."""
    return join(common(a, join(b, c)), common(b, c))


def camera(add):
    # Five blades and not six: their whites stay open at 12 px. Each blade is one side of the opening, carried on to the ring. The opening
    # is as small as this so that the whites at the rim are nearly as wide as itself: any larger, and they were dark wedges.
    rim, side = disc(8, 8, 7), 2.25
    corner = [polar(8, 8, side/cos(pi/5), 54+72*k) for k in range(5)]
    blades = lambda r: [(p, polar(*p, sqrt(r*r-side*side)+side*tan(pi/5), 180+72*k)) for k, p in enumerate(corner)]
    add('aperture', 'disc', *shell(0, rim), *[pen(*b) for b in blades(6.25)], pivots=[(8, 8)],
        solid=plates(0, *apart(ease(cut(rim, poly(corner), *[bar(*b, 1) for b in blades(9)]), .5))))
    # One figure before two grounds. It stands in the lower right, for a ground is only read as one where it has a side to itself:
    # in the middle, the same lines were rain round a head and the same cells were dirt.
    head, chest = disc(10.75, 7.75, 2), half(10.75, 15, 4.25)
    who = plates(0, head, ease(chest, .5))
    # A room out of focus: slanted lines over the whole square, which pass behind the figure.
    room = grow(join(head, chest), HALO)
    field = [trim(line((a, b), (b, a)), room) for a, b in ((5.75, 1.75), (10.25, 1.75), (14.25, 2.5))]
    add('background-blur', 'square', *who, *rails(0, sum(field, [])))
    # The ground of a picture that has none is a chequer.
    cells = [box(x, y, x+3, y+3, .5) for x, y in ((1, 1), (8, 1), (4.5, 4.5), (1, 8))]
    add('background-remove', 'square', *who, *plates(0, *cells))
    # A picture as wide as the turn it was taken in: its long sides bow inwards. One high peak and one low, and clear of the bow:
    # a ridge that went up and down with the sides was a flag.
    r, R = 1.75, 10
    top = [(1+r, 2+r, r), (8, 2+r-sqrt((R+r)**2-(7-r)**2), -R), (15-r, 2+r, r)]
    wide = round_(*top, *[(16-x, 16-y, k) for x, y, k in top])
    ridge = lambda a, b: fillet_chain([a, (5.75, 6.75), (8.75, 9.5), (10.5, 8), b], [0, 1.25, 1, 1, 0])
    add('panorama', 'tray', *shell(0, wide), ('U', 0, 0, ridge((1.75, 10.5), (14.25, 10.75))),
        solid=plates(0, *apart(ease(cut(wide, ribbon(ridge((-1.25, 13.31), (17.25, 12.95)), 1))))))
    # Three gels. Where two of them lie on each other the colour changes: ink in the outline, a window in the solid. They only just
    # overlap, or the ink is a propeller before three circles.
    gels = [disc(*polar(8, 8.75, 3.35, a), 4.25) for a in (-90, 30, 150)]
    add('color-filter', 'square', *[p for g in gels for p in shell(0, g)], *plates(1, ease(shared(*[grow(g, -.25) for g in gels]), .5)),
        pivots=[(8, 8), (8, 8.75)], seated=True, solid=(*plates(0, cut(ease(join(*gels), .5), ease(grow(shared(*gels), -.5), .5))), *plates(1)))


def controls(add):
    # As wide as the bar under it, once its corners are round.
    lid, slot = poly([(-.5, 10.25), (8, 1.25), (16.5, 10.25)], 1.25), pen((1.75, 13.25), (14.25, 13.25))
    add('eject', 'square', *shell(1, lid), slot, pivots=[(8, 13), (8, 7)], solid=(*plates(1, lid), slot))
    # The bar is what one steps away from, so it stands behind the triangle. In `skip-forward` it is what one skips to.
    for name, side in (('step-forward', lambda s: s), ('step-back', mirror)):
        tip, post = side(shift(TIP, 3)), plates(0, side(bar((2.25, 2.5), (2.25, 13.5))))
        add(name, 'square', *shell(1, tip), *post, pivots=[(8, 8), (8, 8)], solid=(*plates(1, tip), *post), seated=True)
    # The upper half of `rotate-ccw`, with ten standing where the lower half was. The digits are the same in both.
    ten = *numeral(1, 2.75, 14.25, 3, 6, 0), ('U', 0, 0, stadium((9.75, 10.25), (9.75, 12.25), 2))
    for name, left in (('back-10', True), ('forward-10', False)):
        run, head = round_arrow(start=188, left=left)
        add(name, 'disc', *ten, ('U', 1, 0, run), ('S', 1, 0, head), pivots=[(8, 8), (8, 8)])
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
    add('play-next', 'square', pen((8.5, 3.75), (14.25, 3.75)), pen((1.75, 9.25), (14.25, 9.25)), pen((1.75, 13.75), (9.5, 13.75)),
        *steady(1, play_mark(1, 3.75, 4.75, 5)), pivots=[(8, 8), (3, 3.75)])
    add('playlist', 'square', pen((1.75, 2.75), (14.25, 2.75)), pen((1.75, 7.25), (8.5, 7.25)), pen((1.75, 11.75), (6, 11.75)),
        *note(11.75, 12.75, 7, 2.25, 0))


def voices(add):
    # Two waves of one angle about one point, level with the letter: as they spread, each comes to lie where the next one stood.
    add('read-aloud', 'square', bend([(1.75, 13.25), (5, 2.75), (8.25, 13.25)], [0, .5, 0]), pen((3, 9.75), (7, 9.75)),
        *[('U', i, 0, circle_arc(4.75, 8, r, -a, a)) for i, r, a in ((1, 6.5, 27), (2, 9.25, 32))], pivots=[(8, 8), (4.75, 8), (4.75, 8)])
    # The band round the grille makes it a microphone. Without it a ring on a grip is a magnifier.
    ball = lean(ease(common(disc(8, 4.75, 4.75), box(0, -5, 16, 8, 0)), .75))
    grip = lambda y, r: lean(poly([(6, y), (10, y), (9, 17), (7, 17)], [r, r, 1, 1]))
    add('stage-mic', 'square', *shell(0, ball), leaned(0, (4.1, 4.25), (11.9, 4.25)), *plates(0, grip(7.25, .25)), pivots=[(1.75, 14.25)],
        solid=plates(0, *apart(ease(cut(ball, lean(bar((2, 4), (14, 4)))), .5)), grip(9, .5)))


def power(add):
    """The case of `battery` and `battery-low`, to the letter."""
    cell, pole = box(1, 3.75, 12.75, 12.25, 2), pen((14.25, 6.75), (14.25, 9.25))
    # As much ink in the case as white behind it: half way by the numbers alone, it was read as nearly empty.
    # In the solid of this family the charge is the window.
    add('battery-medium', 'strip', *shell(0, cell), pole, *plates(1, box(3.5, 6.25, 8, 9.75, .5)), pivots=[(8, 8), (3.5, 8)],
        solid=(*plates(0, cut(cell, box(3, 5.75, 8, 10.25, .5))), pole, *plates(1)))

    # The case is too low for a mark that reads at 12 px, so a mark takes its whole height and the case parts for it, no further than
    # the mark asks: a wide mouth makes two brackets of it.
    case = [(1, 3.75), (12.75, 3.75), (12.75, 12.25), (1, 12.25)]

    def parted(name, mark, seat, room):
        add(name, 'strip', *open_frame(case, 8, seat), pole, *mark, pivots=[(8, 8), (6.875, 8)],
            solid=(*plates(0, *apart(ease(cut(cell, grow(room)), .5))), pole, *mark))
    top, left, right, foot = (7.75, 3), (4.25, 8.75), (9.5, 7.25), (6, 13)
    bolt = poly([top, left, (6.5, 8.75), foot, right, (7.25, 7.25)], .5)
    parted('battery-charging', plates(1, bolt), bolt, poly([top, left, foot, right], 0))
    # This mark ends level with the case, so the case keeps its outline.
    parted('battery-alert', bang(4.5, 7.75, 11.25, 1, 6.875), box(6.125, 0, 7.625, 16, 0), box(5.875, 0, 7.875, 16, 0))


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
    # The renderer draws a leaning wall a third of a unit further out, so this one is 5.25 wide. It is short, so that the arrows
    # have a way to come: a head with a stub behind it does not turn.
    phone = turn(box(5.75, 3.25, 10.25, 12.75, 1.5), -45)
    run, head = round_arrow(r=6.75, start=255, tip=14.25, arm=3.2)
    back = [[(16-x, 16-y) for x, y in points] for points in (run, head)]
    add('screen-rotate', 'square', *shell(0, phone), *[('U', 0, 0, r) for r in (run, back[0])], *[('S', 0, 0, h) for h in (head, back[1])],
        pivots=[(8, 8)])
    # The head of the arrow takes the inside of the ring, so the lock stands over the corner.
    run, head = round_arrow(start=98)
    add('rotation-lock', 'square', ('U', 0, 0, run), ('S', 0, 0, head), *padlock(12, 11), pivots=[(8, 8), (12, 11)])
    # The arrow leaves the small window for the corner of the large one. A slit parts them: drawn as one, they were a flag on a box.
    screen, inset = box(1, 2, 15, 14, 2.5), box(10.75, 10.25, 15, 14, 1.25)
    x, y = 5, 5.75
    way = pen((x+.55, y+.55), (8.5, 9.25), part=1), ('L', 1, 0, arrowhead((x, y), 225, 2.25))
    # The same arrow as air, as wide and as round as the pen draws it: its two arms and its shaft.
    white = [('Q', 1, 0, rail(bar(p, q, PEN)[0], True)) for p, q in (((x-.75, y), (8.93, y)), ((x, y-.75), (x, 9.68)), ((x-.25, y-.25), (9, 9.75)))]
    add('picture-in-picture-exit', 'tray', *open_frame([(1, 2), (15, 2), (15, 14), (1, 14)], 10, inset), *steady(0, inset), *way, pivots=[(8, 8), (6, 7)],
        solid=(*plates(0, ease(cut(screen, box(9.75, 9.25, 18, 17, [2.25, 0, 0, 0])), .5)), *white, *plates(0, inset)))
    # As large as the marks leave room for: only so do the three sides of the cube keep a white of their own.
    ways = [polar(8, 8, 8, a) for a in (-150, -30, 90)]
    six = lambda r, c: poly([polar(8, 8, r, -90+60*i) for i in range(6)], c)
    cube = cut(six(5.5, 0), *[bar((8, 8), p, 1, False) for p in ways], disc(8, 8, .5))
    add('view-in-ar', 'square', *CORNER_MARKS, *shell(1, six(5.5, .75)), *[pen((8, 8), polar(8, 8, 4.25, a), part=1) for a in (-150, -30, 90)],
        pivots=[(8, 8), (8, 8)], solid=(*CORNER_MARKS, *plates(1, *apart(ease(cube, .5)))))


def things(add):
    def plug(x, y, way):
        """Its body, and the tip that goes into the socket, up (-1) or down (1) from y."""
        lie = lambda a, b: sorted((y+way*a, y+way*b))
        (top, foot), (near, far) = lie(0, 4.25), lie(3.75, 6)
        return ease(join(box(x-2.25, top, x+2.25, foot, 1), box(x-1.25, near, x+1.25, far, .5)), .25)
    cord = bend([(3.25, 5), (3.25, 13.25), (8, 13.25), (8, 2.75), (12.75, 2.75), (12.75, 11)], 2.25)
    add('cable', 'square', cord, *plates(1, plug(3.25, 7, -1), plug(12.75, 9, 1)), pivots=[(8, 8), (8, 8)])
    # Two drives over the button. With one it was an old telephone.
    drives = [bar((5.5, y), (10.5, y)) for y in (4.75, 7.5)]
    marked(add, 'computer-tower', 'upright', box(3, 1, 13, 15, 1.75), *drives, disc(8, 11, 1.25), pivots=[(8, 8)])
    port = poly([(1, 3.5), (15, 3.5), (15, 8.75), (11.5, 12.5), (4.5, 12.5), (1, 8.75)], [2, 2, 1.5, 1.5, 1.5, 1.5])
    marked(add, 'hdmi-port', 'strip', port, bar((4.5, 7.75), (11.5, 7.75)), pivots=[(8, 8)])
    # The keys of `keyboard`, all of them: one row with the bar in its middle was a password.
    keys = box(1, 1, 15, 10, 2.25)
    add('keyboard-hide', 'square', *shell(0, keys), *[bead(x, 4.25) for x in (4.25, 6.75, 9.25, 11.75)], ('G', 0, 0, [(5.25, 6.75), (10.75, 6.75)]),
        ('L', 1, 0, [(5.5, 11.75), (8, 14.25), (10.5, 11.75)]), pivots=[(8, 8), (8, 13)])
    # The strap is a mass: open at its ends, like that of `watch`, it was a chip with legs. It is short, for the face is the watch.
    face, crown = box(2.25, 3, 12.25, 13, 3), box(11.5, 6.5, 13.75, 9.5, .75)
    strap = poly([(5, 1), (9.5, 1), (10.25, 5), (10.25, 11), (9.5, 15), (5, 15), (4.25, 11), (4.25, 5)], [.75, .75, 0, 0, .75, .75, 0, 0])
    ends = [ease(common(strap, box(0, y, 16, y+4.25, 0)), .25) for y in (0, 11.75)]
    # In the solid nothing parts them: a slit would leave a sliver of strap.
    add('smartwatch', 'upright', *shell(0, face), *plates(0, *ends, crown), pivots=[(8, 8)], seated=True,
        solid=plates(0, ease(join(face, crown, strap), .25)))


def signals(add):
    # The sign of `wifi` on a phone. With the waves over it the phone was so small that it was a remote control. A unit wider than
    # `smartphone`, for the white beside the waves.
    phone, source = ('B', 0, 11, [(2.5, 1), (13.5, 1), (13.5, 15), (2.5, 15)]), (8, 11)
    waves = [('Q', i, 0, circle_arc(*source, r, 270-w, 270+w)) for i, r, w in ((1, 3.25, 43), (2, 6, 24))]
    add('hotspot', 'upright', phone, *dot(*source, 1, 0), *waves, pivots=[(8, 8), source, source])
    # The phone gives up its width to the buzz: a shallow one is a wobbly line at 12 px.
    phone, buzz = ('B', 0, 8, [(4.5, 1), (11.5, 1), (11.5, 15), (4.5, 15)]), [(1.75, 4.5), (2.75, 6.75), (1.75, 9.25), (2.75, 11.5)]
    add('vibrate', 'square', phone, *[bend(run, .5) for run in (buzz, [(16-x, y) for x, y in buzz])], pivots=[(8, 8)])
    # Lines of the pen: as solid columns they were a priority. Four units apart they all fall alike on the pixels, at 12 px as at 16.
    add('signal', 'square', *[pen((x, 13.75), (x, 11.25-3*i), part=i) for i, x in enumerate((1.75, 5.75, 9.75, 13.75))],
        pivots=[(x, 14.5) for x in (1.75, 5.75, 9.75, 13.75)], seated=True)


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
