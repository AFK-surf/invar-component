"""Telephones, computers and the screens one works at: what each of them is, and how it is when it is checked, in trouble, locked, struck off
or playing."""
from dataclasses import replace
from icon_bodies import CORNER, FRAME, LAPTOP, MONITOR, PHONE, arrow, bang, cross, open_frame, padlock, play_mark, plus, seat, tick
from icon_cut import SLASH, bar, box, common, cut, disc, ease, grow, pen, plates, poly, rails, shell, shift
from icon_parts import bead, behind, bend, engraved, moored, steady, yielding


def over(add, name, mark, turn, *room, outline=tuple((x-1, y) for x, y in PHONE.outline), wide=1):
    """A phone, or what else is known by the bar at its lower end as a bell is by its clapper. So a mark that has no room between the walls
    stands over the upper right, where that of `bell-plus` does, and the bar stays where it is, `wide` to either side of its middle."""
    bites, x = [seat(mark), *room], (outline[0][0]+outline[1][0])/2
    # In the solid the bar is a hole of its own shape: as a line, so near to the bite of the lock, it runs out through the edge.
    home, slot = ('G', 0, 0, [(x-wide, 11), (x+wide, 11)]), box(x-wide-.75, 10.25, x+wide+.75, 11.75, .75)
    add(name, 'square', *open_frame(outline, PHONE.side, *bites), home, *mark, pivots=[(8, 8), turn],
        solid=(*plates(0, ease(cut(poly(outline, PHONE.side/4), *[grow(b) for b in bites], slot), .5)), *mark))


def phones(add):
    # Half a unit more room than its seat, or the bold tick comes within half a unit of both ends of the wall.
    over(add, 'smartphone-check', tick(12.25, 3.75), (12.25, 3.75), box(8.625, -2, 18, 6.875, .75))
    over(add, 'smartphone-lock', padlock(12, 4.5), (12, 4.5))
    # The arrow of `phone-incoming`. The bite is half a unit larger, because the arrow goes on into the phone.
    over(add, 'smartphone-transfer', arrow(12, 4, 135, 2.25*2**.5, 2.75), (12, 4), box(8.5, -2, 18, 7.5, .75))
    # An exclamation mark is as narrow as the pen, so it has its room inside.
    PHONE.holds(add, 'smartphone-alert', *bang(4.5, 8.25, 11.25, 1))
    # Without its bar: the strike would leave a crumb of it.
    # The case is a unit narrower, so that the strike crosses both walls on their straights and not at a corner. Below it the wall is a line
    # of its own, or it would end in the bend.
    add('smartphone-off', 'square', bend([(4.25, 7.5), (4.25, 14.25), (10, 14.25)], [0, 1.75, 0]),
        bend([(4.25, 4.25), (4.25, 1.75), (11.75, 1.75), (11.75, 11.75)], [0, 1.75, 1.75, 0]), ('X', 0, SLASH[2], [(2, 2), (14, 14)]),
        solid=(('B', 0, 10, [(3.5, 1), (12.5, 1), (12.5, 15), (3.5, 15)]), ('X', 0, SLASH[2], [(2, 2), (14, 14)])))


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
    # The case is wide enough for white all round, and the screen and its keys keep their size, or they fill it under the bold pen.
    body = poly([(2.5, 3), (12, 3), (12, 1), (13.5, 1), (13.5, 15), (2.5, 15)], [2.5, .25, .75, .75, 2.5, 2.5])
    screen, keys = box(5.5, 5.5, 10.5, 7.5, .5), [disc(x, y, .75) for x in (6.25, 9.75) for y in (9.5, 11.75)]
    add('feature-phone', 'upright', bend([(12.75, 1.75), (12.75, 14.25), (3.25, 14.25), (3.25, 3.75), (12.75, 3.75)], [0, 1.75, 1.75, 1.75, 0]),
        *steady(0, screen), *steady(1, *keys), pivots=[(8, 8)], solid=(*steady(0, cut(body, screen, *keys)), *plates(1)))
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
    # A screen and the key that plays. With a wheel in place of the key it was somebody's product, and `speaker` as well, and with a line under
    # the screen a window. Both marks keep their size, so there is white round them under the bold pen too.
    body, screen, key = box(2.5, 1, 13.5, 15, 2.5), box(5.25, 4, 10.75, 6, .5), play_mark(6.25, 10, 4, 4.5)
    add('media-player', 'upright', *shell(0, body), *steady(0, screen), *steady(1, key), pivots=[(8, 8), (8, 10)],
        solid=(*plates(0, cut(body, screen, key)), *plates(1)))
    # A pen by itself is `pencil`, and one on a frame `compose`. This one stands beside its tablet, as long as that is, slim and with a short
    # cone. Without the home bar the tablet is any box. The bar stands clear of the floor and keeps its size, as the pen does.
    tablet, home = box(1, 1, 11, 15, 2.25), box(4.25, 10.75, 7.75, 12.25, .75)
    stylus = poly([(12.5, 1), (15, 1), (15, 12), (13.75, 16), (12.5, 12)], [1.25, 1.25, .75, .5, .75])
    add('stylus', 'square', *shell(0, tablet), *steady(0, home), *steady(1, stylus), pivots=[(8, 8), (13.75, 8)],
        solid=plates(0, cut(tablet, home))+plates(1, stylus))


def computers(add):
    # The screen before its tower, as the two of `monitors` stand. Side by side the tower is so narrow that it is a black post, or, drawn as an
    # outline, a phone. The slot has the middle of what is seen of it.
    front, tower, room = box(1, 6, 10, 12.25, 1.75), box(6.5, 1, 15, 15, 1.75), box(-2, 6, 10, 18, 1.75)
    foot = pen((5.5, 11.75), (5.5, 14.25)), pen((3.25, 14.25), (7.75, 14.25))
    add('desktop-computer', 'square', *rails(0, yielding(tower, room)), pen((10.25, 4.5), (11.75, 4.5)), *shell(0, front), *foot,
        solid=(*plates(0, *engraved(ease(cut(tower, grow(room)), .5), pen((10.25, 3.5), (11.75, 3.5))), front), *foot))
    # One unit of `server` on a foot shorter than itself. With a dark front it was a card, on two feet a projector, and with a second
    # mark beside the lamp it had a face.
    add('mini-pc', 'strip', ('B', 0, 8, [(1, 3.5), (15, 3.5), (15, 10.5), (1, 10.5)]), bead(11.5, 7), pen((4.25, 12.25), (11.75, 12.25)))
    # Two keys under the plate. A finger on it was a clip on a sheet, and one line by itself is a window.
    add('trackpad', 'tray', ('B', 0, 12, FRAME), ('G', 0, 0, [(1.75, 9.25), (14.25, 9.25)]), ('G', 0, 0, [(8, 9.25), (8, 13.25)]),
        solid=plates(0, ease(cut(box(1, 2, 15, 14, 3), bar((-2, 9.25), (18, 9.25)), bar((8, 9.25), (8, 18))), .5)))
    # Two equal screens, one behind the other as the sheets of `copy` are. Side by side they are so narrow that they are two people.
    # The second is seen far enough for its walls to run on straight behind their corners.
    front, hind = box(1, 5.75, 10, 12.25, 1.75), box(4.5, 1, 15, 9, 1.75)
    foot = pen((5.5, 11.75), (5.5, 14.25)), pen((3.25, 14.25), (7.75, 14.25))
    add('monitors', 'square', *rails(0, yielding(hind, front)), *shell(0, front), *foot, solid=(*plates(0, *behind(hind, front), front), *foot))


def machines(add):
    # The whole disc over the open drive. Half of it on a box was a siren.
    face, hub = disc(8, 6.25, 5.25), disc(8, 6.25, 1.25)
    drive = bend([(1.75, 11), (1.75, 14.25), (14.25, 14.25), (14.25, 11)], [0, 2, 2, 0])
    add('disc-drive', 'square', drive, *shell(0, face), *plates(0, hub), solid=(drive, *plates(0, cut(face, hub))))
    # The lid stands open, and the light runs along under the glass. Lid and bed are one line, or the lid's foot is a nub on the round
    # corner of the bed. Filled, the same line goes round a plate, so the two are flush at every pen.
    light = bar((3.75, 11.75), (6.25, 11.75))
    case = bend([(12.5, 1.75), (1.75, 7.25), (1.75, 14.25), (14.25, 14.25), (14.25, 9.25), (1.75, 9.25)], [0, 1.25, 1.5, 1.5, 1.5, 0])
    add('scanner', 'square', case, *plates(1, light), pivots=[(8, 8), (5, 11.75)],
        solid=(case, *plates(0, cut(box(1.25, 8.75, 14.75, 14.75, 1.5), light))))
    # The handset is that of `telephone`, upright, its hollow towards the machine, and stands clear of it: a machine open on that side had two
    # loose ends. The sheet hangs in its slot by its lower edge. It is wide and its corners are tight, or machine and sheet are a padlock.
    handset = ease(cut(box(1, 5, 4.25, 15, [2, 1, 1, 2]), box(3, 7.75, 7, 12.25, .75)), .5)
    body, page, slot = box(5.25, 7, 15, 15, 2), lambda foot, r: box(6.5, 1.5, 13.75, foot, [.75, .75, r, r]), box(8, 10.25, 12.25, 11.75, .75)
    add('fax-machine', 'square', *plates(0, handset), *shell(0, body), *steady(0, slot), *rails(1, moored(page(10, 1), body)),
        pivots=[(8, 8), (10, 7)], solid=(*plates(0, handset, cut(body, slot)), *plates(1, page(6, .25))))


def drives(add):
    """The body of `hard-drive`, higher up, so that a mark over its corner leaves the right wall a stub below the edge. Its lamp stands on the
    other side, clear of the mark: without it the drive is a parcel."""
    whole = poly([(3.5, 1), (12.5, 1), (15, 5), (15, 12), (1, 12), (1, 5)], [1.5, 1.5, 1, 2.5, 2.5, 1])
    lid, front = ease(common(whole, box(0, 0, 16, 5.75, 0)), .5), cut(whole, box(0, 0, 16, 6.75, 0))
    lamp, eye = ('O', 0, 0, [(4.5, 8.625), (1, 0)]*2), disc(4.5, 9.5, 1)
    # An arrow is a quarter shorter at either end than elsewhere: it points straight at the edge of the drive, and goes that way.
    for name, mark in (('check', tick(*CORNER)), ('plus', plus(*CORNER)), ('up', arrow(*CORNER, -90, 2.25)), ('down', arrow(*CORNER, 90, 2.25))):
        room = seat(mark)
        # A quarter more room beside the lines, for they come nearer under the bold pen.
        add('hard-drive-'+name, 'square', *rails(0, yielding(whole, grow(room, .25))), pen((2.25, 6), (13.75, 6)), lamp, *mark,
            pivots=[(8, 8), CORNER], solid=(*plates(0, lid, ease(cut(front, grow(room), eye), .5)), *mark))
    # An exclamation mark stands beside its drive, as tall as that is, as it does in `clock-alert`. Over the corner it was a crumb, and inside
    # it took the place of the edge and the lamp, which make it a drive. The lamp is on the side away from it, as with the other marks.
    whole, mark = poly([(3, 3), (9.5, 3), (11.5, 6.25), (11.5, 13), (1, 13), (1, 6.25)], [1.5, 1.5, 1, 2.25, 2.25, 1]), bang(3.75, 9.25, 12, 1, 14)
    add('hard-drive-alert', 'square', *shell(0, whole), pen((1.75, 7.25), (10.75, 7.25)), ('O', 0, 0, [(4.5, 9.75), (1, 0)]*2), *mark,
        pivots=[(8, 8), (14, 8)], solid=(*plates(0, ease(cut(whole, bar((0, 7.5), (16, 7.5)), disc(4.5, 10.5, 1)), .5)), *mark))


def alert(y):
    """An exclamation mark for a white that is 8 high. `bang` has a dot of 2, which beside a stem so short was the larger half of the sign.
    This one is as wide as the stem, and under the bold pen the mark gets shorter and not wider than its white has room for."""
    return (('I', 1, 1.75, [(8, y-2.375), (8, y-.125)]*2+[(8, y-1.875), (8, y-.625)]), ('O', 1, 0, [(8, y+2.375), (.75, 0), (8, y+1.875), (.875, 0)]))


def before(add, name, body, base, y, room, front, solid):
    """A screen and what stands before its lower right corner, about (12, y), both on one ground. The screen gives way as that of `devices`
    does, and what carries it is over where its own wall is."""
    add(name, body.family, *open_frame(body.outline, body.side, room), *base, *front, pivots=[(8, 8), (12, y)],
        solid=(*plates(0, ease(cut(body.shape(), grow(room)), .5)), *base, *solid))


# A screen that is locked or unlocked: its body, what carries it, and the height of the lock.
LOCKED = {'laptop': (LAPTOP, (pen((1.75, 13.75), (7.25, 13.75)),), 10.5),
          'monitor': (MONITOR, (pen((4.75, 11), (4.75, 14.25)), pen((2.75, 14.25), (6.75, 14.25))), 11)}


def locked(add, name, body, base, y, opened=False):
    """A lock is half a unit higher than the white of a screen, so it stands before the corner. Its room is as wide as the phone, and round
    about its bow."""
    lock = padlock(12, y, opened=opened)
    before(add, name, body, base, y, box(9, y-4.25, 18, 18, 3.25), lock, lock)


def screens(add):
    for name, body in (('laptop', LAPTOP), ('monitor', MONITOR)):
        x, y = body.middle
        body.holds(add, name+'-check', *tick(x, y))
        # Half a unit taller, for the stem of the mark.
        replace(body, outline=[(u, 12 if v > 1 else 1) for u, v in body.outline], middle=(x, y+.25)).holds(add, name+'-alert', *alert(y+.25))
    # The triangle of `video-player`, here and in the television.
    clip = lambda y: play_mark(5.75, y, 5.25, 5.5)
    MONITOR.holds(add, 'monitor-play', *plates(1, clip(6.25)))
    for name, how in LOCKED.items():
        locked(add, name+'-lock', *how)
    phone = box(9.5, 6.5, 15, 14.5, 1.5)   # that of `devices`
    before(add, 'laptop-phone', LAPTOP, LOCKED['laptop'][1], 10, phone, shell(1, phone), plates(1, phone))
    # The strike comes in and goes out through the straights of the screen, far from its corners. The walls are open lines, or they would
    # end in the bend of one.
    off = 'X', 0, SLASH[2], [(2, 1.25), (13.25, 12.5)]
    keys = pen((1.75, 13.25), (10.5, 13.25))
    add('laptop-off', 'tray', bend([(2.75, 5.5), (2.75, 10.25), (7.75, 10.25)], [0, 1.5, 0]),
        bend([(4, 3.25), (13.25, 3.25), (13.25, 10.25), (11, 10.25)], [0, 1.5, 1.5, 0]), keys, off,
        solid=(('B', 0, 9, [(2, 2.5), (14, 2.5), (14, 11), (2, 11)]), keys, off))

    # The case of `tv` without its dials: a mark has their room, a strike goes through them, and it is the aerial that names it.
    case, aerial = box(1, 4.5, 15, 14.75, 2.25), bend([(5, 1.75), (8, 4.75), (11, 1.75)], .25)
    add('tv-play', 'square', *shell(0, case), aerial, *plates(1, clip(9.625)), pivots=[(8, 8), (8, 9.625)],
        solid=(*plates(0, cut(case, clip(9.625))), aerial, *plates(1)))
    # A strike is a third arm of the aerial and dies in the lower corner. So the set stays whole and gives that corner to a cross, as `hotspot-off` does.
    mark = cross(*CORNER)
    add('tv-off', 'square', *open_frame([(1, 4.5), (15, 4.5), (15, 14.75), (1, 14.75)], 9, seat(mark)), aerial, *mark, pivots=[(8, 8), CORNER],
        solid=(*plates(0, ease(cut(case, grow(seat(mark))), .5)), aerial, *mark))


def draw(add):
    phones(add)
    cards(add)
    telephones(add)
    beside(add)
    computers(add)
    machines(add)
    drives(add)
    screens(add)
