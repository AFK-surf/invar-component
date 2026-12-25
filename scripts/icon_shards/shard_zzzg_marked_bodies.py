"""Letters, bags, parcels, windows, folders, lists and bubbles with one more mark."""
from functools import partial

from icon_bodies import (
    CHAT, CORNER, DIRECTORY, LEAF, RAISED, Body, before, crest, cross, cursor_mark, dot, hours, little_bell, little_heart, loupe, padlock, parcel, small_cog,
    small_link, low_bang, sparkle)
from icon_cut import (box, cut, disc, ease, grow, pen, plates, poly, rails, round_)
from icon_parts import bend, cloud, dome, spark, yielding
from icon_shards.shard_o_dates_talk import letter
from icon_shards.shard_q_struck_marked import RIBBON, WINDOW
from icon_shards.shard_zq_money import small_coin
from icon_shards.shard_zr_shopping_parcels import BAG, BASKET, bag_with
from icon_shards.shard_zzzc_people_homes import HOME, pencil_at


GRIP = 10.25, 11.5


def letters(add):
    small, crease, slit = (1, 1.5, 14.5, 12), (4.25, 7.5), (4, 7)
    level = lambda x, y, r: round_((x, y, r), (20, y, r))
    letter(add, 'mail-x', small, crease, slit, cross(*CORNER), level(*CORNER, 3))
    flat = (1, 1, 14.5, 11.5), (3.25, 5.5), (3.25, 4.75)
    letter(add, 'mail-settings', *flat, small_cog(11, 11), disc(11, 11, 4), turn=(11, 11))
    letter(add, 'mail-bell', *flat, little_bell(11.75, 10), box(8.75, 6.5, 20, 20, 3), turn=(11.75, 7))
    letter(add, 'mail-coin', *flat, plates(1, small_coin(12, 12)), disc(12, 12, 3), turn=(12, 12))
    # What is on its way: the speed lines stay on part 0 while the envelope surges ahead.
    wall = bend([(6, 13.25), (14.25, 13.25), (14.25, 2.75), (3.75, 2.75)], [0, 2, 2, 0], 1)
    flap = bend([(3.75, 2.75), (9, 7.5), (13.66, 3.34)], [0, 1.5, 0], 1)
    ways = pen((5, 7), (1.75, 7), part=0), pen((6.75, 10.5), (1.75, 10.5), part=0)
    add('mail-fast', 'tray', *ways, wall, flap, pivots=[(8, 8), (8, 8)])
    # The letter is open and what it holds looks out of it: a card with a heart.
    pocket = [(1.75, 7.25), (1.75, 14.25), (14.25, 14.25), (14.25, 7.25)]
    card = bend([(3.75, 7.75), (3.75, 1.75), (12.25, 1.75), (12.25, 7.75)], [0, 1.25, 1.25, 0], 0)
    fold = bend([(1.75, 7.25), (8, 11.25), (14.25, 7.25)], [0, 1.5, 0])
    V = poly([(1, 6), (8, 10.25), (15, 6), (15, 15), (1, 15)], [.75, 1.5, .75, 2.75, 2.75])
    heart = plates(1, little_heart(8, 4.5, 1.25, 5.5, .5))
    add('invitation', 'square', bend(pocket, [0, 2, 2, 0]), fold, card, *heart, pivots=[(8, 8), (8, 4.5)],
        solid=(*plates(0, ease(cut(box(3, 1, 13, 9, [2, 2, 0, 0]), grow(V), little_heart(8, 4.5, 1.25, 5.5, .5)), .25)), *plates(0, V)))


def bag_clock(add):
    clock = hours(11.25, 11.25)
    bag = Body(BAG.family, BAG.outline, BAG.middle, BAG.side, BAG.rest[:1], BAG.pivot)
    bag.yields(add, 'shopping-bag-clock', *clock, turn=(11.25, 11.25))


def bags(add):
    ribbon = poly([(6, 7.5), (10, 7.5), (10, 13), (8, 11.5), (6, 13)], [.75, .75, .5, .5, .5])
    bag_with(add, 'bookmark', *plates(1, ribbon))
    bag_with(add, 'sparkle', *plates(1, spark(8, 10, 2.25)))


def bag_pen(add):
    mark, filled, way = pencil_at()
    add('shopping-bag-pen', 'square', *rails(0, yielding(BAG.shape(), way)), *BAG.rest[:1], *mark, pivots=[BAG.pivot, GRIP],
        solid=(*plates(0, ease(cut(BAG.shape(), grow(way)), .25)), BAG.rest[0], *filled))


def basket_x(add):
    BASKET.holds(add, 'basket-x', *cross(8, 9.75))


def parcels(add):
    level = lambda *parts, **more: add(*parts, **{'seated': False, **more})
    parcel(level, 'package-shield', plates(1, crest(12, 9, half=2.75)), box(8, 8, 18, 18, 1.25), box(8.75, 8.75, 17, 17, 1))
    parcel(level, 'package-sparkle', plates(1, sparkle(12, 12)), box(8, 8, 18, 18, 2.75), box(8.75, 9, 17, 17, 2))


def windows(add):
    still = partial(add, seated=False)
    WINDOW.yields(still, 'window-x', *cross(*CORNER))
    before(still, 'window-lock', WINDOW, padlock(12, 11.25), box(9, 7.5, 20, 20, .75), (12, 11.25))
    before(still, 'window-shield', WINDOW, plates(1, crest(12, 7.75, half=2.75)), box(9.25, 7.75, 20, 20, 1.5), (12, 11))


def window_clock(add):
    two = Body(WINDOW.family, WINDOW.outline, WINDOW.middle, WINDOW.side, WINDOW.rest[:2], WINDOW.pivot)
    before(partial(add, seated=False), 'window-clock', two, hours(11.25, 11.25), disc(11.25, 11.25, 4.25), (11.25, 11.25))


def window_cursor(add):
    before(partial(add, seated=False), 'window-cursor', WINDOW, cursor_mark(8.5, 8.25), box(8, 7.75, 20, 20, .75), (9, 9))


def folders(add):
    DIRECTORY.holds(add, 'folder-text', *[pen((a, v), (b, v), part=1) for a, b, v in ((5, 11, 7.5), (5, 8.75, 10.5))])
    DIRECTORY.holds(add, 'folder-bookmark', *plates(1, poly([(9, 4.25), (12, 4.25), (12, 10.75), (10.5, 9.5), (9, 10.75)], [.25, .25, .5, .5, .5])))


def clouded(add):
    puff = cloud((9.5, 12.75, 2.25), (12, 11.25, 2.5), (13.5, 13.25, 1.75))
    before(add, 'folder-cloud', RAISED, plates(1, puff), box(7.25, 8.5, 20, 20, 2.5), (12, 12))
    before(add, 'file-cloud', LEAF, plates(1, puff), box(7.25, 8.5, 20, 20, 2.5), (12, 12))


def lists(add):
    short = [pen((1.75, y), (x, y)) for x, y in ((14.25, 2.75), (6.5, 7.25), (5.75, 11.75))]
    add('list-search', 'square', *short, *loupe(10.75, 9.75, 2.5), pivots=[(8, 8), (14.25, 14.25)])
    add('list-bell', 'square', *short, *little_bell(11.5, 9.75), pivots=[(8, 8), (11.5, 7)])
    add('list-sparkle', 'square', *short, *plates(1, sparkle(11.75, 10.75)), pivots=[(8, 8), (11.75, 10.75)])
    link, _ = small_link(10.75, 11.25)
    add('list-link', 'square', *[pen((1.75, y), (x, y)) for x, y in ((14.25, 2.75), (7, 7), (4, 11.25))], *link, pivots=[(8, 8), (10.75, 11.25)])
    add('list-cursor', 'square', *short, *cursor_mark(8.75, 7.75), pivots=[(8, 8), (9, 8)])


def bubbles(add):
    x, y = CHAT.middle
    hold = partial(CHAT.holds, add, seated=False)
    hold('chat-text', *[pen((a, v), (b, v), part=1) for a, b, v in ((4.75, 11.25, 5.5), (4.75, 8.75, 8.25))])
    hold('chat-alert', *low_bang(8, 6.75))
    hold('chat-info', *dot(8, 4.25, 1), pen((8, 7.25), (8, 9.75), part=1))


def others(add):
    RIBBON.holds(add, 'bookmark-x', *cross(8, 6), seated=False)
    HOME.holds(add, 'home-user', *plates(1, disc(8, 7, 1.5), dome(8, 12.25, 2.75)))


def draw(add):
    parts = (
        letters, bag_clock, bags, bag_pen, basket_x, parcels, windows, window_clock, window_cursor, folders, clouded, lists, bubbles, others)
    for part in parts:
        part(add)
