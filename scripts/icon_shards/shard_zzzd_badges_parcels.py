"""Badges, shields, receipts, parcels, a shop and layers with a mark."""
from icon_bodies import (
    CORNER, LID, PARCEL, SEAL, SHIELD, bang, cross, dot, hours, lightning, little_heart, loupe, minus, parcel, plus, query, small_cog, tick)
from icon_cut import box, cut, disc, ease, grow, pen, plates, rails
from icon_parts import bend, dome, yielding
from icon_shards.shard_zq_money import RECEIPT, low_percent
from icon_shards.shard_zr_shopping_parcels import shop


def badges(add):
    # The hook of `shield-question`, for a smaller one has a pinhole under the bold pen, and its dot a fifth of a unit nearer: so there are three
    # quarters of a unit over it, under the dot and between the two.
    ask = query(8, 6.45, 1.75)[0], *dot(8, 11)
    # The percent sign is the high one of `receipt-percent`. That of `percent-circle` comes too near to the clefts.
    for name, mark in (('plus', plus(8, 8)), ('minus', minus(8, 8)), ('x', cross(8, 8)), ('alert', bang(5, 8, 10.75, 1)),
                       ('question', ask), ('percent', low_percent(8, 8, (2, 2.25), (1.25, 2.25)))):
        SEAL.holds(add, 'badge-'+name, *mark, seated=False, soft=True)


def guarded(add, name, mark, room, turn):
    """A thing before the lower right corner of the shield, as the lock of `shield-lock` is. The `room` runs on to the corner of the square, so all of
    the shield that is under the thing goes too: its point alone was a needle."""
    add('shield-'+name, SHIELD.family, *rails(0, yielding(SHIELD.shape(), room)), *mark, pivots=[(8, 8), turn],
        solid=(*plates(0, ease(cut(SHIELD.shape(), grow(room)), .5)), *mark))


def shields(add):
    # The figure of `file-user`, the heart of `file-heart`, and the bolt of `smartphone-charging`, a tenth smaller: whole, it had half a unit to the
    # walls and touched them under the bold pen.
    for name, mark in (('user', plates(1, disc(8, 5.5, 1.5), dome(8, 10.75, 2.75))), ('heart', plates(1, little_heart(8, 6.5, 1.5, 6.75))),
                       ('zap', lightning(8, 7.875, .9))):
        SHIELD.holds(add, 'shield-'+name, *mark, turn=(8, 7.75), seated=False)
    # The glass of `folder-search`, on its place there. Half a unit nearer to the corner its handle was so short that at 16 px it was the letter Q.
    hub, glass, hold = (11, 11), (10.75, 10.75), (14.25, 14.25)
    guarded(add, 'settings', small_cog(*hub), box(7, 7, 20, 20, 4), hub)
    guarded(add, 'search', loupe(*glass, hold=hold), box(7.5, 7.5, 20, 20, 3.25), hold)


def receipts(add):
    for name, mark in (('check', tick), ('x', cross), ('plus', plus)):
        RECEIPT.holds(add, 'receipt-'+name, *mark(*RECEIPT.middle))


def parcels(add):
    # On the ground of `package`, as all its sisters are.
    level = lambda *parts, **more: add(*parts, **{'seated': False, **more})
    # The sign of `server-alert`, under the arm of the front that its sisters have. With all of the wall gone for a taller one it was another box,
    # and its lid stood out over nothing.
    parcel(level, 'package-alert', bang(9.75, 11.25, 14, 1, CORNER[0]), box(9.75, 8, 18, 18, 1.75), box(10.75, 9.375, 17, 17, .75))
    # The heart of `file-heart`, its point as low as the foot of the plus.
    parcel(level, 'package-heart', plates(1, little_heart(12, 11.25, 1.5, 6.75)), box(8, 8, 18, 18, 1.75), box(9, 9.375, 17, 17, .75))
    # The clock reaches up to the seam, so that turns up into the tape before it, as in `package-lock`, and in so wide a bend that a unit of white
    # stays between it and the ring.
    hub = 10.75, 10.75
    level('package-clock', 'square', *rails(0, yielding(PARCEL, disc(*hub, 4.25))), bend([(1.75, 6.25), (8, 6.25), (8, 1.75)], [0, 2, 0]), *hours(*hub),
          pivots=[(8, 8), hub],
          solid=(*plates(0, *LID, ease(cut(box(1, 6, 15, 14.5, [.5, .5, 2, 2]), box(5.5, 5.5, 20, 20, 5.25)), .5)), *hours(*hub)))


def layers(add):
    # The sheet of `layers` whole, and of the one under it what the mark leaves. A strike runs nearly as the edges of a sheet do and made a scribble
    # of them, so what is off carries the cross, as `pin-off` and `map-off` do.
    for name, mark in (('plus', plus), ('off', cross)):
        add('layers-'+name, 'tray', ('B', 0, 4, [(1, 5), (8, 1), (15, 5), (8, 9)]), pen((1.75, 9.625), (7, 12.25)), *mark(*CORNER),
            pivots=[(8, 8), CORNER])


def draw(add):
    badges(add)
    shields(add)
    receipts(add)
    parcels(add)
    # Its front ends where that of `store-plus` does.
    shop(add, 'store-x', cross(*CORNER), 8.5)
    layers(add)
