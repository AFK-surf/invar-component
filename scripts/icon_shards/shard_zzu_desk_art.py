"""What lies on a desk, in a studio and in a hall."""
from icon_bodies import RING, carved, envelope
from icon_cut import SLASH, bar, box, common, cut, disc, ease, pen, plates, poly, rails, shell, trim, turn
from icon_geom import circle_arc, fillet_chain, line, polar
from icon_parts import bead, bend, curve, drop, lean, leaned, ring_, steady, wisp


def hole(shape):
    """A white of its own shape in the solid."""
    return [('Q', part, 0, run) for _, part, _, run in plates(0, shape)]


def writing(add):
    # Upright, as it is looked at and not as it writes: leaning it was one more `pen`. The slit of the solid ends short of the point, or the
    # point is two.
    nib = poly([(5.5, 1), (10.5, 1), (13.5, 8.5), (8, 15.6), (2.5, 8.5)], [.25, .25, 2.5, .75, 2.5])
    collar = pen((4.75, 1.75), (11.25, 1.75))
    add('pen-nib', 'square', *shell(0, nib), collar, pen((8, 8.5), (8, 14)), bead(8, 8.5, 1.25),
        solid=(collar, *plates(0, ease(cut(nib, disc(8, 8.5, 1.25), bar((8, 8.5), (8, 12.5)), box(0, 0, 16, 3.5, 0)), .25))))
    # A slim vane on a bare shaft, and a nick in its lower edge: without the nick it was a leaf. Under the nick the edge comes back to the
    # foot of the vane on a flatter circle. The shaft begins well inside, or its round end is a knot there.
    below = turn(box(-10, 7, 40, 40, 0), 30, (11, 7))
    vane = ease(common(disc(4, -.5, 11), disc(13.25, 8.5, 8)), .75)
    vane = ease(cut(vane, cut(below, disc(-1, -2, 14))), .5)
    add('quill', 'square', pen((1.75, 14.25), (6.25, 14.25)), *shell(1, vane), pen((6.4, 9.5), (4.25, 11.5), part=1), pivots=[(8, 8), (4.25, 11.5)])
    # The body of a felt pen is as thick as two pencils, its cap and its tip are dark, and the tip is cut slanting. The body stands out by a whole
    # unit where the tip begins: by half of one its round corners left a nick there, and with none it was `pencil`.
    along = lambda *points: leaned(0, *points)
    barrel = along((4.5, -.25), (11.5, -.25), (11.5, 8), (10.75, 11.25), (5.25, 11.25), (4.5, 8))[3]
    cap = box(4.5, -.25, 11.5, 3, [1.25, 1.25, .25, .25])
    felt = poly([(6.25, 10.25), (9.75, 10.25), (9.75, 13.25), (6.25, 15.75)], [.25, .25, .5, .75])
    whole = poly([(4.5, -.25), (11.5, -.25), (11.5, 8), (10.75, 11.25), (9.75, 11.25), (9.75, 13.25), (6.25, 15.75), (6.25, 11.25), (5.25, 11.25),
                  (4.5, 8)], [1.25, 1.25, .75, .25, .25, .5, .75, .25, .25, .75])
    add('marker', 'square', ('B', 0, 3, barrel), *plates(0, lean(cap), lean(felt)), pivots=[(6.5, 9.5)],
        solid=(*plates(0, lean(whole)), *carved([along((5, 3.25), (11, 3.25)), along((6.5, 11.25), (9.5, 11.25))])))
    # The drop is what names it. Filled to half it was the darkest thing in its row, and with a line for its ink or a label it was a jar.
    glass, ink = lambda x, y: ('B', 0, 7, [(x, y), (16-x, y), (14.5, 7.5), (14.5, 14.5), (1.5, 14.5), (1.5, 7.5)]), drop(8, 10.25, 1.75, 6.25)
    neck = lambda y: plates(0, box(4.5, 1.5, 11.5, y, [1, 1, .25, .25]))
    add('ink-bottle', 'square', glass(5.25, 3), *neck(4.75), *plates(0, ink), solid=(*neck(4.5), glass(3.25, 5.5), *hole(ink)))


def desk(add):
    # Three marks and the hole over the middle of its base. More marks are a cog at 16 px. In the solid the marks are cuts from its edge that
    # end well before the hole, so it is one body and no fan.
    x, y, r = 8, 11.5, 2.25
    body = shell(0, ease(common(disc(x, y, 7.25), box(0, 0, 16, 13, 0)), .75))
    marks = lambda end: carved([pen(polar(x, y, 4.75, a), polar(x, y, end, a)) for a in (-45, -90, -135)], True)
    arch = curve(0, line((x-r, 12.25), (x-r, y)), circle_arc(x, y, r, 180, 360), line((x+r, y), (x+r, 12.25)))
    add('protractor', 'strip', *body, *marks(6.5), arch, solid=(*body, *marks(9), *hole(ease(common(disc(x, y, 2.5), box(0, 0, 16, y, 0)), .5))))
    # From the front, its two wires one behind the other: seen from the side they were the ears of a hare. The wire is wide at its end and
    # narrow at the clip, or it is the handle of `stamp`.
    jaws = poly([(2.75, 9), (13.25, 9), (15, 14.25), (1, 14.25)], [.75, .75, 1, 1])
    add('binder-clip', 'square', *plates(0, jaws),
        bend([(4.75, 10), (7, 6.75), (3.75, 1.75), (12.25, 1.75), (9, 6.75), (11.25, 10)], [0, .5, 2.25, 2.25, .5, 0]))
    # The loose end and the roll are one line, so no pen parts them.
    x, y, r = 6.5, 7.75, 4.75
    roll = curve(0, line((14.25, y+r), (x, y+r)), circle_arc(x, y, r, 90, 449))
    add('sticky-tape', 'square', roll, ring_(x, y, 2.75), solid=(roll, *plates(0, cut(disc(x, y, r), disc(x, y, 2)))))
    # One key on a large ring, and its bow stands before the ring: two keys had no room for their bows and were hooks, or the legs of a man.
    # It hangs steeper than `key` lies, or its teeth leave the square.
    x, bow, way = 5, 2, 60
    k = polar(x, x, 4.5, 45)
    at = lambda d: polar(*k, d, way)
    ring = rails(0, trim(circle_arc(x, x, 3.5, 45, 405), disc(*k, bow+.5)))
    blade = pen(at(bow), at(7.25)), *[('S', 0, 0, [at(d), polar(*at(d), 2.25, way-90)]) for d in (4.25, 7.25)]
    add('key-ring', 'square', *ring, ring_(*k, bow+.75), *blade, solid=(*ring, *plates(0, cut(disc(*k, bow+.75), disc(*k, 1.25))), *blade))
    # The envelope of `mail`, and a round seal on the point of its flap. In the solid the seal is white: black in a white ring it was the
    # lens of a camera.
    flap, wax = ('Q', 0, 0, fillet_chain([(2, 5.25), (8, 8.75), (14, 5.25)], [0, 1.5, 0])), (8, 8.75, 2.25)
    add('wax-seal', 'tray', envelope(), flap, bead(*wax), solid=(envelope(), flap, *hole(disc(*wax))))


def studio(add):
    # The tube is folded over at its end and lets go of a drop. One line goes round it and its neck and ends on the axis of the fold, so that no
    # pen parts them; in the solid one slit stands before the fold.
    fold = leaned(0, (4.5, 2.25), (11.5, 2.25))
    tube = lambda *half: leaned(0, *half, *[(16-x, y) for x, y in reversed(half)])
    bead_ = plates(1, drop(2.5, 13.5, 1.5, 10.25))
    add('paint-tube', 'square', fold, tube((5.5, 2.25), (5.5, 8), (7.5, 9.75), (7.5, 11)), *bead_, pivots=[(8, 8), (2.5, 10.25)],
        solid=(fold, ('B', 0, 3, tube((4.75, 4), (4.75, 8.25), (6.75, 10), (6.75, 11.75))[3]), *bead_))
    # A straight can under a cone, its rim a line: with round shoulders it was a bottle of scent.
    can = lambda y: ('B', 0, 4, [(8.25, y), (12.75, y), (14.5, 7.5), (14.5, 15), (6.5, 15), (6.5, 7.5)])
    nozzle, rim = lambda y: plates(0, box(9, 1, 12, y, [.75, .75, .25, .25])), carved([pen((7, 8.25), (14, 8.25))])
    mist = [bead(x, y) for x, y in ((6, 2.25), (3, 1.75), (3.5, 4.5))]
    add('spray-can', 'square', can(4), *nozzle(4.75), *rim, *mist, solid=(*nozzle(3.5), can(4.5), *rim, *mist))

def smoking(add):
    # The filter is dark, and in the solid it is parted from the rest by a slit.
    stick, smoke = ('B', 0, 4, [(1, 9.5), (15, 9.5), (15, 14.5), (1, 14.5)]), wisp(12.75, 5.25, 1, 1.75, 48)
    add('cigarette', 'square', stick, *steady(0, box(1.5, 10, 6, 14, .5)), smoke, pivots=[(8, 8), (12.75, 9.5)],
        solid=(stick, *carved([pen((5.75, 10.25), (5.75, 13.75))]), smoke))
    # The ring and the strike of `ban`. The strike is clear of the cigarette below and one with it above, as every strike of the set. In the solid
    # it lies dark over the cigarette, as in `clock-off`: a white one was one more line of a white cross. Smoke has no room here: it was a crumb.
    ends, side = [polar(8, 8, 6, a) for a in (225, 45)], lambda a, b: turn(box(-20, a, 40, b, 0), 45)
    stick = lambda r: box(3.75, 7, 12.25, 10, [r, r, .25, r])
    add('no-smoking', 'disc', RING, ('S', 0, 0, ends),
        *plates(0, ease(common(stick(.25), side(9.75, 40)), .5), ease(common(stick(.25), side(-20, 8)), .25)),
        solid=(RING, *plates(0, stick(.5)), (*SLASH[:3], ends)))


def hall(add):
    # Two doors of a row, each with its slot and its handle on the same side: with one it was the case of a computer, and with the handles face
    # to face a wardrobe.
    add('locker', 'square', ('B', 0, 8, [(1.5, 1), (14.5, 1), (14.5, 15), (1.5, 15)]), ('G', 0, 0, [(8, 1.5), (8, 14.5)]),
        *carved([part for x in (5.125, 10.875) for part in (pen((x-.25, 4.5), (x+.25, 4.5)), pen((x+.25, 9), (x+.25, 10.75)))], True))
    # Four goods, the slot for the coin and the tray they fall in.
    wares = [pen((x, y), (x, y+.75)) for x in (5, 7.75) for y in (4.25, 7.5)]
    add('vending-machine', 'square', ('B', 0, 8, [(1.5, 1), (14.5, 1), (14.5, 15), (1.5, 15)]),
        *carved([*wares, pen((11.25, 4.25), (11.25, 6))], True), *carved([pen((2, 11.25), (14, 11.25))]))
    # The cord runs up into the nail it hangs from, so the nail is no loose dot.
    add('open-sign', 'square', ('B', 0, 9, [(1, 7), (15, 7), (15, 14.5), (1, 14.5)]), bend([(3.5, 7.5), (8, 3.25), (12.5, 7.5)], [0, .5, 0]),
        pen((8, 1.75), (8, 3.5)), *carved([pen((4.75, 10.75), (11.25, 10.75))], True), pivots=[(8, 1.75)])


def loads(add):
    # One parcel on its way, as large as the belt has room for and off its middle: in the middle, with the belt for its brim, it was `top-hat`,
    # and two small ones were the eyes of a robot. It stands off the belt alike in the outline and in the solid.
    parcel = 'B', 0, 5, [(6.5, 1), (13.5, 1), (13.5, 7.5), (6.5, 7.5)]
    add('conveyor-belt', 'square', *shell(0, box(1, 8.5, 15, 15, 3.25)), *[bead(x, 11.75) for x in (4.5, 8, 11.5)], parcel,
        ('G', 0, 0, [(10, 1.5), (10, 3.5)]))
    # A parcel with its tape, and three blocks under one deck. A board below them shut the blocks in, and it was a shelf. In the solid a slit
    # parts the load from the deck.
    deck, tape = 10.75, pen((8, 3), (8, 5.75))
    stand = pen((1.75, deck), (14.25, deck)), *[pen((x-.375, deck), (x-.375, 13.75), (x+.375, 13.75), (x+.375, deck)) for x in (2.75, 8, 13.25)]
    add('pallet', 'square', ('A', 0, 6, [(2.5, deck), (2.5, 2), (13.5, 2), (13.5, deck)]), tape, *stand,
        solid=(('B', 0, 6, [(2.5, 2), (13.5, 2), (13.5, 9), (2.5, 9)]), *carved([tape]), *stand))


def draw(add):
    writing(add)
    desk(add)
    studio(add)
    smoking(add)
    hall(add)
    loads(add)
