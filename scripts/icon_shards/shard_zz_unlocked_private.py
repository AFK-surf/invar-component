"""What stands open beside what is locked, keys and what is done with them, private mail, and what follows one about or fishes for one."""
from icon_bodies import FILE, RAISED, before, crest, cross, open_frame, padlock, plus, query
from icon_cut import SLASH, box, common, cut, disc, ease, grow, pen, plates, poly, round_, shell
from icon_geom import circle_arc, polar
from icon_parts import bend, curve
from icon_shards.shard_e_world import BISCUIT
from icon_shards.shard_f_things import foot
from icon_shards.shard_o_dates_talk import letter
from icon_shards.shard_u_media_devices import rotation
from icon_shards.shard_za_phones_screens import LOCKED, locked, over


def about(x, y):
    """The room of a small lock before a lower right corner: round about its bow, and down on its left to the ground."""
    return round_((x, y-1, 3), (20, 20, .5), (x-2.5, 20, .5))


def opened(add):
    """Each is its locked sister with the bow cut open and nothing else moved, so that one is seen to turn into the other by its lock alone."""
    rotation(add, 'rotation-unlock', opened=True)
    for name, how in LOCKED.items():
        locked(add, name+'-unlock', *how, opened=True)
    x, y = 12, 11
    before(add, 'folder-unlock', RAISED, padlock(x, y, opened=True), about(x, y), (x, y))
    FILE.holds(add, 'file-unlock', *padlock(8, 8.25, opened=True), seated=False)
    over(add, 'smartphone-unlock', padlock(12, 4.5, opened=True), (12, 4.5))


def tablet(add, name, opened=False):
    """As wide as `tablet` is, and with its bar, by which it is no page and no safe: with the lock in its middle it was `file-lock`."""
    over(add, name, padlock(12, 4.5, opened=opened), (12, 4.5), outline=((1, 1), (13, 1), (13, 15), (1, 15)), wide=1.5)


def smartwatch(add, name, opened=False):
    """The watch stands to the left, so that its lower strap is whole beside the lock: by its two straps it is a watch. The crown would come out
    of the wall where the lock takes it away."""
    x, y, mid = 12, 11, 5.5
    face = [(1, 3.5), (10, 3.5), (10, 12.5), (1, 12.5)]
    strap = poly([(mid-2, 1), (mid+2, 1), (mid+2.5, 3.5), (mid+2.5, 12.5), (mid+2, 15), (mid-2, 15), (mid-2.5, 12.5), (mid-2.5, 3.5)],
                 [.75, .75, 0, 0, .75, .75, 0, 0])
    ends = [ease(common(strap, box(0, top, 16, top+4.5, 0)), .25) for top in (0, 11.5)]
    lock = padlock(x, y, opened=opened)
    walls = [(kind, part, 10, pts) for kind, part, _, pts in open_frame(face, 5, about(x, y))]
    body, rest = ease(cut(poly(face, 2.5), grow(about(x, y))), .5), ease(cut(strap, box(0, 2.5, 16, 13.5, 0)), .25)
    add(name, 'square', *walls, *plates(0, *ends), *lock, pivots=[(8, 8), (x, y)], solid=(*plates(0, body, rest), *lock))


def keys(add):
    """`key` with a ring of half a unit less, so that a mark has room over its back, where it has no teeth. Below them, a plus was a third tooth.
    What is off has a cross there, as `pin-off` has: struck through between the ring and the teeth, it was a pair of scissors."""
    x, y, r = 11.5, 4.5, 3.5
    blade = ('S', 0, 0, [polar(x, y, r-.5, 135), (1.75, 14.25)]), *[('S', 0, 0, [(a, 16-a), (a+1.75, 17.75-a)]) for a in (3.5, 5.75)]
    for name, mark, at in (('plus', plus(3.75, 3.75), (3.75, 3.75)), ('question', query(3.5, 3.5, 1.75), (3.5, 5.25)),
                           ('off', cross(3.5, 3.5), (3.5, 3.5))):
        add('key-'+name, 'square', ('C', 0, 0, [(x, y), (r, 0)]), *blade, *mark, pivots=[(x, y), at],
            solid=(*plates(0, cut(disc(x, y, r), disc(x, y, 1.5))), *blade, *mark))
    # It stands, and sends from its head to one side, as `user-voice` does. Leaning with the waves over it, it was `car-key`; with a wave on either
    # side, `antenna`; lying under both, the password of a network.
    x, y = 5.25, 6
    blade = pen((x, y+r-.75), (x, 14.25)), *[pen((x, a), (x+2, a)) for a in (11.5, 14.25)]
    waves = [curve(i, circle_arc(x, y, out, -29, 29)) for i, out in ((1, 5.5), (2, 8.5))]
    add('key-wireless', 'square', ('C', 0, 0, [(x, y), (r, 0)]), *blade, *waves, pivots=[(x, y)]*3,
        solid=(*plates(0, cut(disc(x, y, r), disc(x, y, 1.5))), *blade, *waves))


def mail(add):
    # The letter of `mail-clock`, whose flat flap stays whole over a mark that is this high.
    frame, crease, slit = (1, 1, 14.5, 11.5), (3.25, 5.5), (3.25, 4.75)
    x, y = 12, 11
    letter(add, 'mail-lock', frame, crease, slit, padlock(x, y), about(x, y), turn=(x, y))
    # The shield of `file-shield`, and its room.
    x, y = 11.75, 11
    letter(add, 'mail-shield', frame, crease, slit, shell(1, crest(x, 7.5, 15)),
           round_((x-2, y-2, 1.75), (20, y-2, 1.75), (20, 20, 1), (x-2, 20, 1.75)), turn=(x, y))


def followed(add):
    # The strike goes past the bite, by which it is a cookie. There is room for one chip under it, in the middle of the white; in the solid, where
    # the field reaches to the edge, it stands further out. Two of them ran into the slit there at 16 px.
    chip, hole = disc(5.75, 10.25, 1), disc(5, 11, 1)
    add('cookie-off', 'disc', *shell(0, BISCUIT), *plates(0, chip), SLASH, pivots=[(8, 8)], solid=(*plates(0, cut(BISCUIT, hole)), SLASH))
    # They go along the diagonal of the strike. With one foot on either side of it they were a percent sign, so both stay whole, a little shorter,
    # and the cross stands where they leave the room, as beside a person.
    x, y = 12.5, 3.25
    left, right = [foot(a, b, out, 1.5, 4.25, 2.5) for a, b, out in ((3.5, 3.25, -6), (10, 9.25, 6))]
    add('footprints-off', 'square', *plates(0, *left, *right), *cross(x, y), pivots=[(8, 8), (x, y)])


def phishing(add):
    """A fish hook, by its eye and its barb. With a letter on it, it was a letter with a pipe, and the barb a blot under it. Eye and hook are lines, so
    that the one ends on the axis of the other at every pen."""
    x, r, top, low, tip, barb = 12, 4.25, 1.75, 14.25, 6.75, 2.75
    left, eye = x-2*r, (x, top+1.75)
    add('phishing', 'square', curve(0, circle_arc(*eye, 1.75, 90, 450)),
        bend([(x, top+3.5), (x, low), (left, low), (left, tip), (left+barb, tip+barb)], [0, r, r, .25, 0]), pivots=[eye])


def draw(add):
    opened(add)
    for name, opens in (('lock', False), ('unlock', True)):
        tablet(add, 'tablet-'+name, opens)
        smartwatch(add, 'smartwatch-'+name, opens)
    keys(add)
    mail(add)
    followed(add)
    phishing(add)
