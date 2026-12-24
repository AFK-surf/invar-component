"""Newer devices, keys, and what helps the body."""
from icon_bodies import CORNER, LAPTOP, MONITOR, cross, dot, loupe, minus, open_frame, padlock, play_mark, plus, seat, sparkle
from icon_cut import PEN, bar, box, common, cut, disc, ease, grow, inked, join, mirror, pen, plates, poly, rails, round_, shell, shift, turn
from icon_geom import belt, chain, circle_arc, circle_circle_intersect, fillet_chain, line, polar, stadium
from icon_parts import CORNER_MARKS, bead, behind, bend, lean, leaned, moored, steady, yielding

SHEET = [(1, 1.5), (15, 1.5), (15, 14.5), (1, 14.5)]   # the frame of `image`


def folding(add):
    # One phone in three states, all of one height. The front leaf stays at the left with the bar of `smartphone`, and what is told is where
    # the other half is: behind it, swung out, or level with it.
    def leaves(name, front, back, home, rear, hinge=(8, 8)):
        key = 'G', 0, 0, home
        add(name, 'square', *shell(0, front), *rails(1, moored(back, front)), key, pivots=[(8, 8), hinge],
            solid=(*plates(0, front), *plates(1, *rear), key))
    front, back = box(1.5, 1.5, 11.5, 14.5, 2.5), box(5, 2.5, 14.5, 13.5, 1.75)
    leaves('foldable-phone', front, back, [(5.5, 11.25), (7.5, 11.25)], behind(back, front))
    # Seen a little from above, so both of its edges rise to the right and it stands. With edges that open to the right it was a lamp.
    front, back = box(1, 2.5, 8.5, 15, 2.25), poly([(5, 3.75), (15, 1), (15, 12.25), (5, 14.5)], [0, 1.5, 1.75, 0])
    rear = poly([(9.5, 2.5125), (15, 1), (15, 12.25), (9.5, 13.4875)], [.5, 1.5, 1.75, .5])
    leaves('foldable-phone-stand', front, back, [(4.25, 11.75), (5.25, 11.75)], [rear], (8.5, 8))
    # Level, the two share a wall, and the nick at both its ends says that they are two. One frame with a crease in it is `split-view`, and
    # with no more of the crease than its ends it was no screen at all. The bar stands in the middle of its leaf, in the solid too.
    leaf, hinge = box(1, 1.5, 8.75, 14.5, 2.5), ('G', 0, 0, [(8, 2.5), (8, 13.5)])
    pair, key = ease(join(leaf, mirror(leaf)), .25), lambda x: ('G', 0, 0, [(x-.5, 11.25), (x+.5, 11.25)])
    add('foldable-phone-open', 'square', *shell(0, pair), hinge, key(4.875), solid=(*plates(0, pair), hinge, key(4.25)))


def worn(add):
    # One of `earbuds`, from the side. It is known by the soft cap that goes into the ear: a dome on a neck, wider than the neck. As a plain
    # block it was the barrel of `hair-dryer`.
    ear = 9.25, 4.75
    head = disc(*ear, 3.75)
    bud = ease(join(head, box(9, 4.75, 13, 15, [0, 0, 2, 2])), 1)
    cap = turn(ease(join(box(1, 2, 4, 7.5, [2.25, .75, .75, 2.25]), box(3.5, 3.5, 6.5, 6, 0)), .25), -15, ear)
    add('earbud', 'square', *shell(0, bud), *plates(0, cap), solid=plates(0, ease(join(bud, cap), .25)))


def screens(add):
    # The mark of `smart-speaker`, in the same place. The foot is broad and close under the screen: with a post it is `monitor`.
    star = 12.25, 3.75
    screen, bay = lambda r: box(1, 2, 14.5, 12, r), box(8.5, -2, 18, 7.5, [0, 0, 0, 3.25])
    foot = poly([(4.5, 11), (11, 11), (12, 14.75), (3.5, 14.75)], [.25, .25, 1, 1])
    sole = poly([(4.25, 13), (11.25, 13), (11.75, 15), (3.75, 15)], .75)
    add('smart-display', 'square', *rails(0, yielding(screen(2.25), disc(*star, 2.75))), *plates(0, foot), *plates(1, sparkle(*star)),
        pivots=[(8, 8), star], solid=(*plates(0, ease(cut(screen(2), bay), .5), sole), *plates(1, sparkle(*star))))
    # The light on a clean pane, a long line and a short one: two of one length are a sign. A sparkle there is what a model does.
    LAPTOP.holds(add, 'laptop-clean', *[pen(*run, part=1) for run in ([(5.5, 7.25), (8.25, 4.5)], [(9, 8), (10.5, 6.5)])])
    # As far from each other as from the walls.
    tiles = [box(x, 9.75, x+2, 11.75, .5) for x in (3.75, 7, 10.25)]
    add('dock', 'square', ('B', 0, 12, SHEET), *steady(0, *tiles), solid=plates(0, cut(poly(SHEET, 3.25), *tiles)))
    # What is opened stands under the point where the pointer is, so the menu gives way to it at that corner.
    pointer = poly([(1, 1), (7.75, 3.5), (4.875, 4.875), (3.5, 7.75)], [.75, .5, .5, .5])
    menu, rows = box(5, 5, 15, 15, 2.25), [bar((7.5, y), (12.5, y)) for y in (8.5, 11.5)]
    add('context-menu', 'square', *rails(0, yielding(menu, pointer)), *plates(0, pointer, *rows),
        solid=plates(0, cut(ease(cut(menu, grow(pointer)), .25), *rows), pointer))


def pictures(add):
    # The picture of `image`, and its sun sends.
    sun, hill = (11, 5), fillet_chain([(2, 11.25), (4.5, 8.75), (9.25, 13.5)], [0, 1.25, 0])
    live = bead(*sun, 1.25), *[('U', 1, 0, circle_arc(*sun, 3.25, a-45, a+45)) for a in (0, 180)]
    add('live-photo', 'square', *open_frame(SHEET, 13, disc(*sun, 4.25)), ('U', 0, 0, hill), *live, pivots=[(8, 8), sun],
        solid=(*plates(0, ease(cut(poly(SHEET, 3.25), disc(*sun, 5.25)), .5)), ('Q', 0, 0, hill), *live))
    # The body of `images`, with the clip of `video-player`.
    front, back, clip = box(1, 4, 15, 14.5, 2.75), pen((4.25, 1.75), (11.75, 1.75), part=2), play_mark(5.75, 9.25, 5.25, 5.5)
    add('slideshow', 'square', ('B', 0, 11, [(1, 4), (15, 4), (15, 14.5), (1, 14.5)]), *plates(1, clip), back, pivots=[(8, 8)]*3,
        solid=(*plates(0, cut(front, clip)), *plates(1), back))
    # The line of `compare` as a grip, with the two ways it is drawn.
    go = play_mark(10.25, 8, 4.5, 5.5)
    add('before-after', 'square', pen((8, 1.75), (8, 14.25)), *plates(1, mirror(go)), *plates(2, go), pivots=[(8, 8), (3.75, 8), (12.25, 8)])


def finders(add):
    # The ring of `slow-motion` and the hands of `clock`.
    runs = (-90, 90), *[(a-13.5, a+13.5) for a in (128, 180, 232)]
    hands = pen((8, 8), (9.95, 9.125), part=1), pen((8, 8), (8, 4.5), part=2)
    add('timelapse', 'disc', *[('U', 0, 0, circle_arc(8, 8, 6.25, *run)) for run in runs], *hands)
    # The corners are a part of their own: they close in on the point.
    add('focus', 'square', *dot(8, 8, 1.75, 0), *[(kind, 1, side, run) for kind, _, side, run in CORNER_MARKS], pivots=[(8, 8), (8, 8)])
    # The glass is the subject, and its handle stands where the fourth corner was.
    grip = 14.25, 14.25
    add('visual-search', 'square', *[CORNER_MARKS[i] for i in (0, 1, 3)], *loupe(7.5, 7.5, 3, grip), pivots=[(8, 8), grip])


def controls(add):
    # What stands on its two keys, and the line between them, as in `before-after` and as high as the keys. In a frame there is no room for all
    # three, and without the line the marks are a sum, or `car-battery`. The solid is the two keys.
    key, less = box(1, 3.5, 7.5, 12.5, [3, .5, .5, 3]), box(2, 7.25, 6.5, 8.75, .75)
    more = ease(join(mirror(less), box(11, 5.75, 12.5, 10.25, .75)), .25)
    add('stepper', 'square', pen((8, 4.25), (8, 11.75)), *minus(3.5, 8, 1.75, 0), *plus(12.5, 8, 1.75), pivots=[(8, 8), (12.5, 8)],
        solid=(*plates(0, cut(key, less)), *plates(1, cut(mirror(key), more))), body=())
    # The scale is a line, as that of `gauge` is: with dots round it the knob was `brightness-low`. The knob is a mass, and its mark is cut out
    # of it as wide as the pen, for the usual cut is lost between so much ink.
    knob = cut(disc(8, 8, 4), inked(bar(polar(8, 8, .25, -45), polar(8, 8, 3, -45))))
    add('knob', 'disc', ('U', 0, 0, circle_arc(8, 8, 6.25, 135, 405)), *plates(1, knob), pivots=[(8, 8), (8, 8)])


def keys(y):
    """The keys of `keyboard` in its case, whose top is at `y`: four and the long one, and none grows with the pen."""
    return *[('O', 0, 0, [(x, y+3.25), (.75, 0)]*2) for x in (4.25, 6.75, 9.25, 11.75)], ('I', 0, PEN, [(5.25, y+5.75), (10.75, y+5.75)]*3)


def caret(y):
    """The caret of the control key, by its tip. It is two units narrower than the keys beside it, for it is nothing but two arms."""
    return pen((2.75, y+5.25), (8, y), (13.25, y+5.25))


def egg(y0, r0, y1, r1, side):
    """Two rounds on the upright through the middle, inside two equal wide circles that touch both: full where straight sides make
    a kite of it."""
    x, y = max(circle_circle_intersect((8, y0), side-r0, (8, y1), side-r1, s)[0] for s in (1, -1))
    return round_((8, y0, r0), (16-x, y, side), (8, y1, r1), (x, y, side))


def mirrored(points, radii):
    """A plate from its right side alone, told downwards; the left is its mirror about the upright through the middle."""
    return poly(points+[(16-x, y) for x, y in reversed(points)], radii+radii[::-1])


def ward(add):
    # The bag of `blood-bag`, smaller, on its stand. A bag with an eye and a drop in it was a lens, and the blood of the other one.
    bag, level = box(1.25, 4, 9.25, 12, [1.5, 1.5, 3, 3]), box(1.5, 7.75, 9, 11.75, [.25, .25, 2.75, 2.75])
    stand = bend([(5.25, 4.5), (5.25, 1.75), (12.25, 1.75), (12.25, 13.75)], [0, 1, 1, 0]), pen((10.25, 14.25), (14.25, 14.25)), \
        pen((5.25, 11.5), (5.25, 14.25))
    upper, lower = [ease(common(bag, box(0, y0, 10, y1, 0)), .25) for y0, y1 in ((0, 6.75), (7.75, 13))]
    add('iv-bag', 'square', *shell(0, bag), *stand, *plates(0, level), solid=(*plates(0, upper, lower), *stand))
    # The one with a display, for the glass one is `thermometer`. A long cone to the tip made a felt pen of it: the case is parted from its
    # probe by two short shoulders, and the button behind the window says that it is a device. All of it is one mass, so the probe thins with
    # the walls. In the solid the window is a little less.
    case, button = mirrored([(11, -1.5), (11, 9), (9, 11.5), (9, 17.5)], [3, 1.5, 1.5, 1]), disc(8, 1.5, 1)
    whole, shut = [lean(cut(case, button, box(8-w, 3.75, 8+w, foot, .5))) for w, foot in ((1.5, 8.75), (1.25, 8.5))]
    add('clinical-thermometer', 'square', *plates(0, whole), solid=plates(0, shut))
    # Upright, or the two are a pair of drumsticks. One is empty and one is filled: two that are alike are a pause. A little in the first was
    # only a thick floor. Each is one line that hangs from its lip, for a wall under the lip was a second one. The solid is that of
    # `test-tube`, its light as long as the glass is empty. Parted at the level, as `blood-bag` is, they were two lipsticks.
    vials = [bend([(x, 2), (x, 14.25), (x+4, 14.25), (x+4, 2)], [0, 2, 2, 0]) for x in (2.25, 9.75)]
    lips = [pen((x, 1.75), (x+5, 1.75)) for x in (1.75, 9.25)]
    full = [cut(box(x, 1.25, x+5.5, 15, [.25, .25, 2.75, 2.75]), box(x+2, 4.25, x+3.5, y, .75)) for x, y in ((1.5, 12.5), (9, 9.25))]
    add('test-tubes', 'square', *vials, *lips, *plates(0, box(9.75, 9.75, 13.75, 14.25, [.25, .25, 2, 2])), solid=(*plates(0, *full), *lips),
        turned=[(4.25, 8)])


def senses(add):
    # The ear of `hearing-aid`, half a unit narrower, and the tone it is tested with, on the side where it is open: behind it the two bars were a
    # wall. There is no room for the whole fold of `ear`: half a ring in the middle of the rim was a lid under it at 12 px. So it is a hook, and
    # it hangs lower than the rim's own middle.
    add('hearing', 'square', ('T', 0, 0, belt((7.25, 6.25, 0), (10.75, 6, 3.5), (10.75, 11.5, 2.25), (8, 12.25, 0), closed=False)),
        ('U', 0, 0, circle_arc(10.75, 7.5, 1.5, 180, 300)), *[pen((x, 8-h), (x, 8+h), part=i) for i, x, h in ((1, 1.75, 3), (2, 4.5, 1.25))],
        pivots=[(8, 8), (1.75, 8), (4.5, 8)])
    # The voice of `message-voice`, on the screen of `monitor-check`. Not `holds`: each bar has a middle of its own.
    x, y = MONITOR.middle
    said = [('G', i, 0, [(x+d, y-h), (x+d, y+h)]) for i, d, h in ((1, -3, .75), (2, 0, 2), (3, 3, 1.25))]
    add('screen-reader', MONITOR.family, MONITOR.wall(), *MONITOR.rest, *said, pivots=[MONITOR.pivot, (x-3, y), (x, y), (x+3, y)])
    # Three letters as tall as the capital of `case-sensitive`, the O half a unit wider: it is the one with a white to lose. The S turns at
    # its head and at its foot by the circle of the O, or it is a digit beside a letter.
    ess = lambda x: bend([(x+2.25, 3.5), (x, 3.5), (x, 8), (x+2.25, 8), (x+2.25, 12.5), (x, 12.5)], [0, 1.5, 1, 1, 1.5, 0])
    add('sos', 'square', ess(1.75), ('U', 0, 0, stadium((8, 5), (8, 11), 1.5)), ess(12))


def safe(add):
    # The shoulders of `user`, a little squarer. The belt comes from one of them and ends at the hip, and never leaves the body: beyond it, it
    # is the strike of `user-off`. Led to the foot of the other side it shut the drawing to a triangle.
    head = bead(8, 3.25, 2.25)
    build = chain(line((2.75, 14.25), (2.75, 11.25)), circle_arc(6.75, 11.25, 4, 180, 270), line((6.75, 7.25), (9.25, 7.25)),
                  circle_arc(9.25, 11.25, 4, 270, 360), line((13.25, 11.25), (13.25, 14.25)))
    add('seatbelt', 'upright', head, ('F', 0, 0, build), pen((4.5, 8.25), (10.25, 14.25), part=1), pivots=[(8, 8), (4.5, 8.25)],
        solid=(head, ('F', 0, 0, build), ('G', 1, 0, [(2.75, 6.42), (12.5, 16.6)])), soft=True)
    # A child is a large head over a body no higher than that, and its lock stands on the same ground. `user-lock` is the grown one behind its
    # lock. The arms are held out: hanging, they ran into the legs at 12 px, and higher up it was someone who cheers.
    kid = (bead(4.5, 4.75, 2.75), bend([(1.75, 9.5), (4.5, 10), (7.25, 9.5)], [0, 4, 0]), pen((4.5, 10), (4.5, 12)),
           bend([(2.75, 14.25), (4.5, 12), (6.25, 14.25)], [0, .5, 0]))
    add('child-lock', 'square', *kid, *padlock(12, 11), pivots=[(8, 8), (12, 11)])


def day(add):
    # A case with a grip and a round back, or it is `first-aid`, and in it the head of `cat`. One shape: a paw was five specks, or a face with
    # two eyes and a mouth. A grille of three bars is a suitcase. The ears are longer than those of `cat`: shorter, the head was a pocket.
    case, grip = box(1, 4, 15, 15, [4.5, 4.5, 2.5, 2.5]), bend([(5.25, 4.5), (5.25, 1.75), (10.75, 1.75), (10.75, 4.5)], [0, 1, 1, 0])
    head = poly([(4.5, 6.5), (7, 8.75), (9, 8.75), (11.5, 6.5), (11.5, 12.5), (4.5, 12.5)], [.5, .5, .5, .5, 2.75, 2.75])
    add('pet-carrier', 'square', *shell(0, case), grip, *plates(0, head), pivots=[(8, 1.75)], solid=(*plates(0, cut(case, head)), grip))
    # The bowl is widest at its handle and narrower at the lip. The other way round, running out into the handle, it was a drumstick.
    bowl = lean(egg(.25, 2.25, 5.5, 3, 14))
    add('spoon', 'square', *shell(0, bowl), leaned(0, (8, 7.75), (8, 16.75)), solid=(*plates(0, bowl), leaned(0, (8, 7.5), (8, 16.75))))
    # Seat and desk are one piece on one rail. That is what a school has: a desk by itself is `desk`, with a chair to it `dining-table`.
    add('student-desk', 'square', bend([(1.75, 1.75), (2.75, 8.75), (8, 8.75)], [0, 1, 0]), pen((5.25, 8.75), (5.25, 14.25)),
        *plates(0, box(7.5, 4.25, 15, 6.5, .75)), pen((12, 5.75), (12, 14.25)), pen((1.75, 14.25), (14.25, 14.25)))


def draw_newer_devices(add):
    folding(add)
    worn(add)
    screens(add)
    pictures(add)
    finders(add)
    controls(add)


def draw_keys(add):
    # `option` turned over: the same rails, the same bend, and the line goes up where that one goes down. The short piece is the same kind of
    # line as the long one, or the two rails part by a hair under a heavy pen.
    add('alt', 'square', bend([(1.75, 12.5), (5.25, 12.5), (10.75, 3.5), (14.25, 3.5)], [0, 1.5, 1.5, 0]),
        bend([(10.75, 12.5), (14.25, 12.5)], [0, 0]), seated=False)
    # Half a unit above the middle, as on the cap, which also tells it from `chevron-up`. Any higher and it floats beside a word and falls out of
    # a round button. A disc with a hinge is not brought to its frame, so it stays where it is.
    add('control', 'disc', caret(5), pivots=[(8, 7.5)], seated=False)
    add('projective', 'disc', pen((2.75, 3.75), (13.25, 3.75)), caret(7), pivots=[(8, 8)], seated=False)
    # `delete-left` in a mirror.
    add('delete-right', 'tray', ('B', 0, 8, [(1, 2), (10, 2), (15, 8), (10, 14), (1, 14)]),
        ('G', 0, 0, [(5, 6.25), (8.5, 9.75)]), ('G', 0, 0, [(5, 9.75), (8.5, 6.25)]), seated=False)
    # The triangle of `eject` turned over above the same bar: what went up comes down. A point needs less air than a side, so it hangs lower.
    lid, slot = poly([(-.5, 2.25), (16.5, 2.25), (8, 11.25)], 1.25), pen((1.75, 13.25), (14.25, 13.25))
    add('mount', 'square', *shell(1, lid), slot, pivots=[(8, 13), (8, 7)], solid=(*plates(1, lid), slot), seated=False)

    # The keyboard of `keyboard-hide`, and its light where the chevron was: dots or rays on the same three spots, as in `brightness-low` and
    # `sun`. Over a single key they were an alarm lamp, and over a bare bar the lashes of an eye. Neither is seated: they are one slider.
    low = *shell(0, box(1, 6, 15, 15, 2.25)), *keys(6)
    spots = [(8+5*i, -90+33*i) for i in (-1, 0, 1)]
    add('keyboard-light-low', 'square', *low, *[bead(x, 2.75, 1) for x, _ in spots], seated=False)
    add('keyboard-light-high', 'square', *low, *[pen(polar(x, 2.5, -.75, a), polar(x, 2.5, .75, a)) for x, a in spots], seated=False)

    # The keyboard of `keyboard-hide` where it stands there, whole, and the small cross over its corner, as in `hotspot-off`. The strike took
    # three keys of four and most of the bar, and what was left was `image-off`.
    high, mark = [(1, 1), (15, 1), (15, 10), (1, 10)], cross(*CORNER)
    plate = ease(cut(poly(high, 2.25), grow(seat(mark))), .5)
    add('keyboard-off', 'square', *open_frame(high, 9, seat(mark)), *keys(1), *mark, pivots=[(8, 8), CORNER],
        solid=(*plates(0, cut(plate, *[disc(x, 4.25, .75) for x in (4.25, 6.75, 9.25, 11.75)], bar((4.5, 6.75), (11.5, 6.75), PEN))), *mark), seated=False)

    # The keys keep to one side of the case, and what pushes them there stands in the row of the long one, where a keyboard has its arrows. In
    # the middle of the side it left the keys no white. Two rows of two were a die, two keys and a bar a face, and a smaller case with the arrow
    # outside it was a video camera.
    case = 'B', 0, 10, [(1, 3), (15, 3), (15, 13), (1, 13)]
    for name, at in (('keyboard-left', lambda x: x), ('keyboard-right', lambda x: 16-x)):
        push = play_mark(3.5, 9, 3, 3.5)
        add(name, 'strip', case, *[bead(at(x), 6.25) for x in (4.25, 6.75, 9.25)], ('G', 0, 0, [(at(4.25), 9.25), (at(6.75), 9.25)]),
            *plates(0, mirror(push) if name == 'keyboard-left' else push), pivots=[(8, 8)], seated=False)

    # Known by its two long keys: the nought lies, and the enter key stands. The white between the keys is the white round them.
    a, b, c = 5, 8, 11
    add('number-pad', 'square', *shell(0, box(1.5, 1.5, 14.5, 14.5, 3)), *[bead(x, y) for y in (a, b) for x in (a, b)],
        ('G', 0, 0, [(a, c), (b, c)]), ('G', 0, 0, [(c, a), (c, c)]))
    # What is printed on the caps, and not the caps: four plain tiles in this order are a piece of `tetromino`. Two units between any two of
    # them: with less, the upper and the lower one are a diamond at 12 px.
    sign = play_mark(6.25, 8, 3.5, 4.5)
    spots = (-90, 8, 5.25), (180, 2.5, 10.75), (90, 8, 10.75), (0, 13.5, 10.75)
    add('arrow-keys', 'square', *plates(0, *[shift(turn(sign, way), x-8, y-8) for way, x, y in spots]))


def draw_care(add):
    ward(add)
    senses(add)
    safe(add)
    day(add)


def draw(add):
    draw_newer_devices(add)
    draw_keys(add)
    draw_care(add)
