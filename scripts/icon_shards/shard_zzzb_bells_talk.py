"""Bells, bookmarks and what a bubble holds."""
from math import radians, sin

from icon_bodies import CHAT, cross, dot, little_heart, minus, small_cog
from icon_cut import AIR, box, common, cut, disc, ease, grow, plates, rails, solid
from icon_geom import belt, circle_arc, line
from icon_parts import bend, bowl, curve, steady, yielding
from icon_shards.shard_b_agent_state_comm import CLAPPER
from icon_shards.shard_c_files_ui_media_type import _quote
from icon_shards.shard_o_dates_talk import OPEN_BELL, zed
from icon_shards.shard_q_struck_marked import RIBBON


def small_tick(x, y, h=2):
    """The tick of `cloud-check`, and with `h` a quarter less one for a white that is seven wide. The usual one takes the shoulder of a bell."""
    return [('S', 1, 0, [(x-h, y+.125), (x-.5, y+h-.375), (x+h, y-1.375)])]


def bells(add):
    # `bell-plus` with another mark. What gives way to a mark is round, as there: so a cross turns in it and comes near nothing, and the bell
    # keeps its shoulder. `r` is the reach of the mark. A wall ends no nearer to a small one than to that plus, so `bell-minus` is its bell.
    dome = solid(OPEN_BELL)
    for name, sign, at, r in (('check', small_tick(12.25, 3), (12.25, 3), 2.75), ('minus', minus(12.75, 3.25, 1.5), (12.75, 3.25), 2.25),
                              ('x', cross(12.5, 3.5), (12.5, 3.5), 3.25), ('sleep', [zed('U', 1, 12.5, 3.75, 1.75, 2)], (12.5, 3.75), 3.25)):
        clapper = [(kind, 0, *rest) for kind, _, *rest in CLAPPER]
        add('bell-'+name, 'upright', *rails(0, yielding(dome, disc(*at, max(r, 2.5)))), *clapper, *sign, pivots=[(8, 1.75), at], seated=False,
            solid=(*plates(0, ease(cut(dome, disc(*at, r+AIR)), .75)), *clapper, *sign))

    # A cog in the upper right takes the dome and leaves a hat. So the bell is smaller, as the dial of `clock-settings` is, and stands to the
    # left, as large as leaves its clapper whole beside the cog: without it this was a helmet.
    x, axle = 6, (11.75, 11.5)
    side = [(x+7.5, 6, -3.25), (x+3.75, 9, 1.5)]
    small = solid(belt((x, 5, 4.25), *side, *[(2*x-u, v, r) for u, v, r in reversed(side)]))
    clapper, cog, room = steady(0, bowl(x, 11.5, 1.5)), small_cog(*axle), disc(*axle, 4)
    add('bell-settings', 'square', *rails(0, yielding(small, room)), *clapper, *cog, pivots=[(8, 8), axle], seated=False,
        solid=(*plates(0, ease(cut(small, grow(room)), .5)), *clapper, *cog))


def bookmarks(add):
    x, y = RIBBON.middle
    RIBBON.holds(add, 'bookmark-check', *small_tick(x, y, 1.75), seated=False)
    RIBBON.holds(add, 'bookmark-minus', *minus(x, y, 1.5), seated=False)


def asked(x, y, r):
    """`query` for a white that is 8.5 high: a smaller hook, that begins a little later, or a heavy pen shuts its mouth, and a dot as wide as
    its stem at every pen."""
    hook = circle_arc(x, y, r, -140, 60)
    end = x, y+r/sin(radians(60))
    return [curve(1, hook, line(hook[-1], end)), ('O', 1, 0, [(x, end[1]+2.25), (.75, 0), (x, end[1]+2.25), (.875, 0)])]


def bubbles(add):
    x, y = CHAT.middle

    def holds(name, *mark):
        CHAT.holds(add, 'chat-'+name, *mark, seated=False)

    holds('x', *cross(x, y))
    holds('minus', *minus(x, y))
    holds('heart', *plates(1, little_heart(x, y-1, 1.5, 6.75)))
    holds('question', *asked(x, 5.5, 1.5))
    # The bust of `file-user`, a quarter less high at its foot, so that a heavy pen leaves white over the head.
    holds('user', *plates(1, disc(x, 5, 1.5), ease(common(disc(x, 10.25, 2.75), box(0, 0, 16, 10, 0)), .5)))
    # The hill and the sun of `folder-image`. The hill leaves the wall high over the tail, so that the white under it is one field with the
    # tail in its corner. Lower, a heavy pen left a splinter there.
    holds('image', bend([(2.25, 9.25), (5.25, 6.25), (10.5, 11.5)], [0, 1.25, 0]), *dot(10.75, 5.25, 1.25))
    # The two marks of `doc-quote`, at two thirds of their size.
    holds('quote', *[row for at in (6, 10.5) for row in steady(1, _quote(at, 5.75, 1.5, 3))])


def draw(add):
    bells(add)
    bookmarks(add)
    bubbles(add)
