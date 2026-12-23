"""Telephones, computers and the screens one works at: what each of them is, and how it is when it is checked, in trouble, locked, struck off
or playing."""
from icon_bodies import CORNER, FRAME, LAPTOP, MONITOR, PHONE, arrow, bang, open_frame, padlock, play_mark, plus, seat, tick
from icon_cut import SLASH, bar, box, common, cut, disc, ease, grow, pen, plates, poly, rails, shell, shift
from icon_parts import bead, behind, bend, moored, steady, yielding


def phones(add):
    # A phone is known by its bar at the lower end, as a bell is by its clapper. So a mark that has no room between the walls stands over
    # the upper right, where that of `bell-plus` does, and the bar stays where it is.
    aside = [(x-1, y) for x, y in PHONE.outline]
    home, slot = ('G', 0, 0, [(6, 11), (8, 11)]), box(5.25, 10.25, 8.75, 11.75, .75)

    def over(name, mark, turn, *room):
        bites = [seat(mark), *room]
        # In the solid the bar is a hole of its own shape: as a line, so near to the bite of the lock, it runs out through the edge.
        add(name, 'square', *open_frame(aside, PHONE.side, *bites), home, *mark, pivots=[(8, 8), turn],
            solid=(*plates(0, ease(cut(poly(aside, PHONE.side/4), *[grow(b) for b in bites], slot), .5)), *mark))
    over('smartphone-check', tick(12.25, 3.75), (12.25, 3.75))
    over('smartphone-lock', padlock(12, 4.5), (12, 4.5))
    # The arrow of `phone-incoming`. The bite is half a unit larger, because the arrow goes on into the phone.
    over('smartphone-transfer', arrow(12, 4, 135, 2.25*2**.5, 2.75), (12, 4), box(8.5, -2, 18, 7.5, .75))
    # An exclamation mark is as narrow as the pen, so it has its room inside.
    PHONE.holds(add, 'smartphone-alert', *bang(4.5, 8.25, 11.25, 1))
    # Without its bar: the strike would leave a crumb of it.
    add('smartphone-off', PHONE.family, PHONE.wall(), SLASH)


def cards(add):
    # The card of `sim-card` that has grown the legs of `cpu`: it is soldered in. One contact and not two, or they are grey between the legs.
    card, contact = poly([(3, 1), (9.25, 1), (13, 4.75), (13, 15), (3, 15)], [2, .75, .75, 2, 2]), box(6, 6.75, 10, 10.75, .75)
    legs = [pen((a, y), (b, y)) for y in (6.75, 10.75) for a, b in ((1.75, 3.5), (14.25, 12.5))]
    add('esim', 'square', *shell(0, card), *legs, *plates(1, contact), pivots=[(8, 8), (8, 8.75)],
        solid=(*plates(0, cut(card, contact)), *legs, *plates(1)))
    # The second card looks out at the upper right, as in `images`: at the upper left, as in `copy`, its cut corner would lie behind the first,
    # and it is that corner that makes it a card.
    back = poly([(6, 1), (11.75, 1), (15, 4.25), (15, 11.5), (6, 11.5)], [1.75, .75, .75, 1.75, 1.75])
    front, contact = shift(back, -5, 3.5), box(3.75, 9, 7.25, 12.5, .75)
    add('dual-sim', 'square', *rails(0, yielding(back, front)), *shell(1, front), *plates(1, contact), pivots=[(8, 8), (5.5, 9.75)],
        solid=(*plates(0, ease(cut(back, grow(front)), .5)), *plates(1, cut(front, contact))))


def telephones(add):
    # The aerial makes it a telephone: without it a body with a screen and keys is `calculator`. It is the right wall that runs on over the top,
    # so the two are one line. In the solid it is part of the plate, and the plate keeps its size, or a light pen makes a thorn of it.
    keypad = lambda r, *rows: [disc(x, y, r) for x in (6, 10) for y in rows]
    body = poly([(3, 3), (11.5, 3), (11.5, 1), (13, 1), (13, 15), (3, 15)], [2.5, .25, .75, .75, 2.5, 2.5])
    screen, keys = box(5.25, 5.5, 10.75, 7.75, .5), keypad(.75, 9.5, 12)
    add('feature-phone', 'upright', bend([(12.25, 1.75), (12.25, 14.25), (3.75, 14.25), (3.75, 3.75), (12.25, 3.75)], [0, 1.75, 1.75, 1.75, 0]),
        *plates(0, screen), *plates(1, *keys), pivots=[(8, 8)], solid=(*steady(0, cut(body, screen, *keys)), *plates(1)))
    # Open and seen from the front: a lid that is all screen over a plate of keys. As one body with a fold it was a carton and its keys were
    # the pips of a dice. Each leaf is round towards the hinge too, so the silhouette has a waist there.
    lid, base, keys = box(3, 1, 13, 7, [2.5, 2.5, 1.25, 1.25]), box(3, 8, 13, 15, [1.25, 1.25, 2.5, 2.5]), keypad(1, 10, 13)
    add('flip-phone', 'upright', *shell(0, lid), *plates(0, cut(base, *keys)), pivots=[(8, 8)],
        solid=plates(0, cut(lid, box(5, 3, 11, 5.25, .5)), cut(base, *keys)))
    # The handset is the mass of the drawing. It lies on nothing: a fork between the two is a crumb at 12 px.
    handset = ease(cut(box(1, 1.25, 15, 6, [2.5, 2.5, 1, 1]), box(4.75, 4.25, 11.25, 9, [1, 1, 0, 0])), .75)
    desk, dial = poly([(4, 7), (12, 7), (14.25, 14.75), (1.75, 14.75)], [1, 1, 2, 2]), disc(8, 11, 1.25)
    add('telephone', 'square', *shell(0, desk), *plates(0, dial, handset), pivots=[(8, 14.25)], solid=plates(0, cut(desk, dial), handset))


def beside(add):
    # A screen and the key that plays. With a wheel in place of the key it was somebody's product, and `speaker` as well.
    body, screen, key = box(3, 1, 13, 15, 2.5), box(5.5, 3.5, 10.5, 6, .5), play_mark(6.25, 10, 4.25, 5)
    add('media-player', 'upright', *shell(0, body), *plates(0, screen), *plates(1, key), pivots=[(8, 8), (8, 10)],
        solid=(*plates(0, cut(body, screen, key)), *plates(1)))
    # A pen by itself is `pencil`, and one on a frame `compose`. This one stands beside its tablet, as long as that is.
    tablet, home = box(1, 1, 11, 15, 2.25), ('G', 0, 0, [(5, 12), (7, 12)])
    stylus = poly([(12, 1), (15, 1), (15, 10), (14.25, 15), (12.75, 15), (12, 10)], [1.5, 1.5, 1, .75, .75, 1])
    add('stylus', 'square', *shell(0, tablet), home, *plates(1, stylus), pivots=[(8, 8), (13.5, 8)])


def computers(add):
    # The tower is a mass. As an outline it is so narrow that it has no room for a mark, and without one it is a phone beside a screen.
    screen = 'B', 0, 8, [(1, 3.5), (9.5, 3.5), (9.5, 11), (1, 11)]
    stand = pen((5.25, 10.5), (5.25, 14.25)), pen((3, 14.25), (7.5, 14.25))
    tower = cut(box(10.5, 1, 15, 15, 1.25), box(11.5, 3.25, 14, 4.5, .5), disc(12.75, 11.75, .75))
    add('desktop-computer', 'square', screen, *stand, *plates(0, tower))
    # One unit of `server` on a foot shorter than itself. With a dark front it was a card, on two feet a projector, and with a second
    # mark beside the lamp it had a face.
    add('mini-pc', 'strip', ('B', 0, 8, [(1, 4), (15, 4), (15, 10), (1, 10)]), bead(11.5, 7), pen((4.25, 11.75), (11.75, 11.75)))
    # Two keys under the plate. A finger on it was a clip on a sheet, and one line by itself is a window.
    add('trackpad', 'tray', ('B', 0, 12, FRAME), ('G', 0, 0, [(1.75, 9.75), (14.25, 9.75)]), ('G', 0, 0, [(8, 9.75), (8, 13.25)]))
    # Two equal screens, one behind the other as the sheets of `copy` are. Side by side they are so narrow that they are two people.
    front, hind = box(1, 5, 11, 12, 2), box(5, 1, 15, 8, 2)
    foot = pen((6, 11.5), (6, 14.25)), pen((3.5, 14.25), (8.5, 14.25))
    add('monitors', 'square', *rails(0, yielding(hind, front)), *shell(0, front), *foot, solid=(*plates(0, *behind(hind, front), front), *foot))


def machines(add):
    # The drive is that of `backup`. More than half of the disc stands out of it, or it is a sun that sets.
    base, face = box(1, 9, 15, 15, 2), disc(8, 6.75, 5.75)
    add('disc-drive', 'square', *shell(0, base), *rails(0, moored(face, base)), *plates(0, disc(8, 6.25, 1.25)), bead(11.5, 12),
        solid=plates(0, cut(base, disc(11.5, 12, .75)), cut(ease(cut(face, grow(base)), .5), disc(8, 5.5, 1.25))))
    # The lid stands open, and the light runs along under the glass. Lid and bed are one line, or the lid's foot is a nub on the round
    # corner of the bed. Filled, the same line goes round a plate, so the two are flush at every pen.
    light = bar((3.75, 11.75), (6.25, 11.75))
    case = bend([(12.5, 1.75), (1.75, 7.25), (1.75, 14.25), (14.25, 14.25), (14.25, 9.25), (1.75, 9.25)], [0, 1.25, 1.5, 1.5, 1.5, 0])
    add('scanner', 'square', case, *plates(1, light), pivots=[(8, 8), (5, 11.75)],
        solid=(case, *plates(0, cut(box(1.25, 8.75, 14.75, 14.75, 1.5), light))))
    # The handset is that of `telephone`, upright, its hollow towards the machine. The sheet hangs in its slot by its lower edge.
    handset = ease(cut(box(1, 4, 4.75, 15, [2, 1, 1, 2]), box(3.25, 7, 7, 12, .75)), .5)
    body, page, keys = box(2, 6, 15, 15, 2), box(7.75, 1, 13.25, 9, 1.25), [disc(x, 10.5, .75) for x in (7.5, 9.75, 12)]
    walls = *rails(0, yielding(body, box(1, 4, 4.75, 15, 1.75))), *rails(1, moored(page, body))
    add('fax-machine', 'square', *walls, *plates(0, handset, *keys), pivots=[(8, 8), (10.5, 6)],
        solid=(*plates(0, handset, cut(box(5.75, 6, 15, 15, [.75, 2, 2, .75]), *keys)), *plates(1, box(7.75, 1, 13.25, 5, [1.25, 1.25, .25, .25]))))


def drives(add):
    """The body of `hard-drive`, one unit higher, so that a mark over its corner keeps clear of its edge. Below the edge the front
    is parted straight down, as that of `package-check` is: round the mark it would leave a tongue at the right."""
    whole = poly([(3.75, 1), (12.25, 1), (15, 6.75), (15, 13), (1, 13), (1, 6.75)], [1.5, 1.5, 1, 2, 2, 1])
    top, front = ease(common(whole, box(0, 0, 16, 6.25, 0))), cut(whole, box(0, 0, 16, 7.25, 0))
    for name, mark, x in (('check', tick(*CORNER), 9.125), ('plus', plus(*CORNER), 9.5), ('alert', bang(9.5, 11.25, 14, 1, 12.25), 11.25)):
        add('hard-drive-'+name, 'square', *rails(0, yielding(whole, box(x, 9, 17, 17, .75))), pen((2, 7.25), (14, 7.25)), *mark,
            pivots=[(8, 8), CORNER], solid=(*plates(0, top, ease(cut(front, box(x-1, 0, 18, 18, 0)), .5)), *mark))


def alert(y):
    """An exclamation mark for a white that is 7.5 high. It stands an eighth above the middle y, for the dot and the floor both grow with
    the pen."""
    return bang(y-2.25, y-.75, y+1.75, 1)


def before(add, name, body, base, y, room, front, solid):
    """A screen and what stands before its lower right corner, about (12, y), both on one ground. The screen gives way as that of `devices`
    does, and what carries it is over where its own wall is."""
    add(name, body.family, *open_frame(body.outline, body.side, room), *base, *front, pivots=[(8, 8), (12, y)],
        solid=(*plates(0, ease(cut(body.shape(), grow(room)), .5)), *base, *solid))


def locked(add, name, body, base, y):
    """A lock is half a unit higher than the white of a screen, so it stands before the corner. Its room is as wide as the phone, and round
    about its bow."""
    before(add, name, body, base, y, box(9, y-4.25, 18, 18, 3.25), padlock(12, y), padlock(12, y))


def screens(add):
    for name, body in (('laptop', LAPTOP), ('monitor', MONITOR)):
        x, y = body.middle
        body.holds(add, name+'-check', *tick(x, y))
        body.holds(add, name+'-alert', *alert(y))
    # The triangle of `video-player`, here and in the television.
    clip = lambda y: play_mark(5.75, y, 5.25, 5.5)
    MONITOR.holds(add, 'monitor-play', *plates(1, clip(6.25)))
    keys = pen((1.75, 13.75), (7.25, 13.75)),
    locked(add, 'laptop-lock', LAPTOP, keys, 10.5)
    locked(add, 'monitor-lock', MONITOR, (pen((4.75, 11), (4.75, 14.25)), pen((2.75, 14.25), (6.75, 14.25))), 11)
    phone = box(9, 5.5, 15, 14.5, 1.5)   # that of `devices`
    before(add, 'laptop-phone', LAPTOP, keys, 10, phone, shell(1, phone), plates(1, phone))
    # From well outside the screen, or its end is a nub on the corner, to where the keys end. Their last piece is left out: with it the
    # strike ended in a knot.
    add('laptop-off', 'tray', ('B', 0, 9, [(2.5, 2), (13.5, 2), (13.5, 11), (2.5, 11)]), pen((1.75, 13.25), (12, 13.25)),
        ('X', 0, SLASH[2], [(2.25, 1.75), (14.125, 13.625)]))

    # The case of `tv` without its dials: a mark has their room, a strike goes through them, and it is the aerial that names it.
    case, aerial = box(1, 4.5, 15, 14.75, 2.25), bend([(5, 1.75), (8, 4.75), (11, 1.75)], .25)
    add('tv-play', 'square', *shell(0, case), aerial, *plates(1, clip(9.625)), pivots=[(8, 8), (8, 9.625)],
        solid=(*plates(0, cut(case, clip(9.625))), aerial, *plates(1)))
    # Lower than elsewhere, or the strike is a third arm of the aerial. The wall is an open line that begins below its bend, or it would end
    # in a hook. The strike runs into the floor. In the solid it goes on through it, or the case keeps a horn round its end.
    across = lambda x: ('X', 0, SLASH[2], [(1.75, 3.25), (x, x+1.5)])
    add('tv-off', 'square', bend([(1.75, 7), (1.75, 14), (14.25, 14), (14.25, 5.25), (3.75, 5.25)], [0, 1.5, 1.5, 1.5, 0]), aerial, across(12.5),
        solid=(*shell(0, case), aerial, across(13)))


def draw(add):
    phones(add)
    cards(add)
    telephones(add)
    beside(add)
    computers(add)
    machines(add)
    drives(add)
    screens(add)
