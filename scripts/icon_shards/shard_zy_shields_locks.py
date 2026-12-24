"""What is guarded and how: shields and locks with their marks, a seal, and a heart and talks behind a lock."""
from icon_bodies import CHAT, SEAL, SHIELD, Body, carved, cross, little_heart, lock_bow, minus, padlock, plus, query, tick
from icon_cut import PEN, box, common, cut, ease, grow, pen, plates, rail, rails, shell
from icon_parts import bend, steady, yielding
from icon_shards.shard_o_dates_talk import bubble


def shields(add):
    # One picture in both fills, as `contrast` and `star-half` are, and the same side is lit. Each half stops a hair short of crest and tip, where
    # the arcs of the shield are too short for its corners to be rounded.
    inked = ease(common(grow(SHIELD.shape(), -.5), box(0, 1.75, 8, 14.4, 0)))
    white = ease(common(grow(SHIELD.shape(), -PEN), box(8, 2.6, 16, 13.35, 0)))
    add('shield-half', SHIELD.family, SHIELD.wall(), *steady(0, inked), pivots=[SHIELD.pivot], seated=False,
        solid=(SHIELD.wall(), ('Q', 0, 0, rail(white[0], True))))
    # The two chevrons of `user-switch`, for the same reason: two arrows need more room than there is. With half a head each they were lines of
    # writing at 16 px, and mittens under a bold pen.
    x, y = 8, 7.75
    SHIELD.holds(add, 'shield-swap', *[pen((x-2, y-s*1.625), (x, y-s*3.375), (x+2, y-s*1.625), part=1) for s in (1, -1)], turn=(x, y), seated=False)
    # The marks have the size they have on a page. The hook of the question is that of `file-question`: the crest leaves no room for a wider one.
    for name, mark in (('x', cross(x, y)), ('plus', plus(x, y)), ('minus', minus(x, y)), ('question', query(x, 6, 1.75))):
        SHIELD.holds(add, 'shield-'+name, *mark, turn=(x, y), seated=False)
    # Without a tick the edge alone says what it is, so it is that of `badge-check` to the letter.
    add('seal', SEAL.family, SEAL.wall(), pivots=[SEAL.pivot], seated=False, soft=True)


# `lock` with a body half a unit higher, for its white has to hold a mark. Over the corner a mark took the body away and left a hook; beside the bow
# it was one lump with that under a bold pen.
LOCK = Body('upright', ((2, 5.5), (14, 5.5), (14, 15), (2, 15)), (8, 10.25), 10, (lock_bow(0),))


def alert(x, top, foot, dot):
    """The exclamation mark of `monitor-alert` for a white that is only 6.5 high: its dot is as wide as its stem at every pen, or at 12 px they
    are two dots. Under the bold pen the walls come nearer, and stem and dot draw together by as much."""
    return [('I', 1, 1.75, [(x, top), (x, foot)]*2+[(x, top+.25), (x, foot-.25)]), ('O', 1, 0, [(x, dot), (.75, 0), (x, dot-.25), (.875, 0)])]


def locks(add):
    x, y = LOCK.middle
    # Plus and minus are a quarter shorter than on a page, so the plus has the air of the cross above and below it.
    # The plus goes round and the cross does not: upright, half way, its arms are at the wall.
    for name, mark in (('alert', alert(x, 8.5, 9.75, 12)), ('check', tick(x, y-.125)), ('x', cross(x, y)), ('plus', plus(x, y, 1.75)),
                       ('minus', minus(x, y, 1.75))):
        LOCK.holds(add, 'lock-'+name, *mark, seated=False)
    # `lock` with the dashes of `square-dashed`, a pen's width apart. Bow and shoulders are one piece, for they are what a lock is known by: with a gap
    # between them it was a ghost. Its slot is left out. Over the dash in the middle of the foot it made an exclamation mark.
    left, right, top, foot = 2, 14, 6, 15
    low = [('A', 0, 10, [(x, foot-3), (x, foot), (x+u*2.5, foot)]) for x, u in ((left, 1), (right, -1))]
    add('lock-dashed', 'upright', ('A', 0, 10, [(left, top+3), (left, top), (right, top), (right, top+3)]), *low, pen((7.5, foot-PEN/2), (8.5, foot-PEN/2)),
        lock_bow(0), pivots=[(8, 8)], seated=False)


def beside_a_lock(add):
    at = x, y = 12, 11
    lock, wide = padlock(x, y), box(9, 6.75, 20, 20, 3.25)
    # Whole, as that of `heart-plus` is, and an eighth smaller, for a lock is larger than a plus. One that gave way to the lock lost a side and its
    # tip, and was a broken heart.
    r = 2.5
    heart = little_heart(1+2*r, 1+r, r, 13)
    add('heart-lock', 'square', *shell(0, heart), *lock, pivots=[(8, 8), at], seated=False, solid=(*plates(0, heart), *lock))
    add('chat-lock', CHAT.family, *rails(0, yielding(CHAT.shape(), wide)), *lock, pivots=[CHAT.pivot, at],
        solid=(*plates(0, ease(cut(CHAT.shape(), grow(wide)), .5)), *lock))


def chats(add):
    # `chats`, and the front one is so large that a mark has its air. It has the round corners of `chat` and as long a tail as there: with smaller
    # ones the two were sheets of paper. Of the one behind there is no room for a corner on the left, where its line ends straight, as that of
    # `windows`, and its plate has a small corner, or it began in a horn. Its foot turns in as there.
    front, back = bubble(1, 3.5, 11, 13, 15, 3.25), box(4.5, 1, 15, 11, [.75, 3.25, 2.25, 2.25])
    mark = alert(6, 6.5, 7.75, 10)
    add('chats-alert', 'square', bend([(5.25, 1.75), (14.25, 1.75), (14.25, 10.25), (12.75, 10.25)], [0, 2.5, 1.5, 0]), *shell(0, front), *mark,
        pivots=[(8, 8), (6, 8.25)], solid=(*plates(0, ease(cut(back, grow(front)), .5), front), *carved(mark)))


def draw(add):
    shields(add)
    locks(add)
    beside_a_lock(add)
    chats(add)
