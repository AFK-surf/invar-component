"""People, homes, links, waves and pictures with a mark."""
from math import pi

from icon_bodies import (
    BESIDE, Body, CORNER, HOUSE, bow, cross, dot, little_heart, loupe, open_frame, padlock, person, plus, seat, small_cog, tick)
from icon_cut import HALO, apart, box, cut, disc, ease, grow, plates, poly, rails, shell, trim
from icon_geom import circle_arc
from icon_parts import bead, star
from icon_shards.shard_a_nav_edit import _hooks
from icon_shards.shard_q_struck_marked import PICTURE, SHEET, near_hill, pictured
from icon_shards.shard_zd_folders_editing import lead
from icon_shards.shard_ze_people_hands import CROWN, REACH, TORSO
from icon_shards.shard_zt_maps import pin

# The house of `home-energy`. A mark takes the place of the door: over a corner it took a wall and the eave with it, and what was left was a tent.
HOME = Body('square', HOUSE[3], (8, 8.75), HOUSE[2])


def pencil_at(*at):
    """The pencil of `file-pen` as a mark, filled, and what a body keeps clear of: the way it comes, straight down under its point. A body that
    followed the point round had a toe there."""
    body, (tip, left, *_), mass, slit = lead(*at)
    return [('B', 1, 5, body)], plates(1, *apart(ease(cut(mass, slit), .25))), poly(
        [tip, left, (left[0]+20, left[1]-20), (30, 30), (tip[0], 30)], [0, 1, 0, 0, 0])


def people(add):
    # Free, where the plus of `user-plus` is, and the figure of `user-sparkle` whole. Over the shoulder the star left it a hook.
    figure = person(5.75, 2.25, 1.75, 9.75, base=14, legs=1)
    for name, mark, at in (('star', star(12, 4.25, 3.75, .5), (12, 4.25)), ('heart', little_heart(12, 3, 1.5, 6.75), (12, 4))):
        add('user-'+name, 'square', *figure, *plates(1, mark), pivots=[(8, 8), at])
    # The figure of `user-key`, whose shoulder ends before the pencil.
    pen_, filled, room = pencil_at()
    add('user-pen', 'square', *plates(0, CROWN), *rails(0, trim(REACH, grow(room, HALO))[:1]), *pen_, pivots=[(8, 8), (10.25, 11.5)],
        solid=(*plates(0, CROWN, *apart(ease(cut(TORSO, grow(room)), .5))[:1]), *filled))


def homes(add):
    HOME.holds(add, 'home-plus', *plus(8, 8.75))
    HOME.holds(add, 'home-check', *tick(8, 9), turn=(8, 9))
    HOME.holds(add, 'home-heart', *plates(1, little_heart(8, 7.75, 1.5, 6.75)))
    # Lower than `padlock` by three quarters: that has the height of the white, and touched the roof with its shoulders.
    HOME.holds(add, 'home-lock', *plates(1, box(5, 8.75, 11, 12.5, 1.25)), bow(8, 9.75, 1.75, 2))
    # The glass of `file-search`, under the ridge of the roof as far as its ring has air there.
    hold = 10.75, 11.75
    HOME.holds(add, 'home-search', *loupe(7.5, 8.5, 2, hold), turn=hold)


def waves(add):
    # The bars of `signal`, each in its place. One that is missing is a stub on the ground, as in `priority-low`.
    sides = 1, 5, 9, 13
    bars = lambda full: [('A', i, 0, [(x, 13.25), (x, 10.75-3*i if i < full else 12.75)]) for i, x in enumerate(sides)]
    feet = [(x+.75, 14) for x in sides]
    for name, full in (('low', 1), ('medium', 2)):
        add('signal-'+name, 'square', *bars(full), pivots=feet, seated=False)
    # A strike runs along the tallest two and makes an N of them. The bars leave the upper left free, and there stands the cross, a quarter
    # further out than they reach: in line with them it came up to the second bar under a bold pen.
    away = 3.25, 3.25
    add('signal-off', 'square', *bars(4), *cross(*away, part=4), pivots=[*feet, away], seated=False)

    # The dot of `wifi` and its near wave as they are there. Of the far one, on its own circle, there are three dashes, as of nobody's shoulders
    # in `user-unassigned`.
    source = 8, 11.75
    near = 'E', 0, 8, [source, (5, 5), (-.778*pi, .556*pi)]
    add('wifi-low', 'strip', near, *[('U', 0, 0, circle_arc(*source, 8, a, a+16)) for a in (219, 262, 305)],
        bead(*source, 1.25), seated=False)
    # The waves of `wifi-lock`, and the gear where the lock is.
    gear = 8, 11
    add('wifi-settings', 'square', *[('U', 0, 0, circle_arc(8, 12, r, 232.5, 307.5)) for r in (10.25, 7.25)], *small_cog(*gear),
        pivots=[(8, 8), gear])


def links(add):
    # The link of `link-off`, that leaves the same corner to its mark.
    one, two = _hooks(2, 4.25, .5, -3.85, middle=6.75)
    for name, mark, at in (('plus', plus, CORNER), ('check', tick, (11.875, 12.25))):
        add('link-'+name, 'square', ('U', 0, 0, one), ('U', 0, 0, two), *mark(*at), pivots=[(8, 8), at], seated=False)


def pictures(add):
    # A tick is wider than a plus, so it stands a little further in and ends over the wall. That of `globe-check` does, and so does `link-check`.
    for name, mark, at in (('x', cross, BESIDE), ('check', tick, (11.875, 4.25))):
        pictured(add, 'image-'+name, mark(*at), seat(mark(*at)), at)
    pictured(add, 'image-heart', plates(1, little_heart(12, 3, 1.5, 6.75)), box(9, 1.5, 15, 7), (12, 4))
    # A lock is two units higher than a plus, and of the wall under it only the corner is left. That stays, and the picture is shut.
    at, room, hill = (12, 4.5), box(9, -4, 20, 8.5, 1.25), near_hill(4.5, 8, 5.5)
    walls = [(kind, part, 13, pts) for kind, part, _, pts in open_frame(PICTURE, 6.5, room)]
    add('image-lock', 'square', *walls, ('U', 0, 0, hill), *padlock(*at), pivots=[(8, 8), at],
        solid=(*plates(0, ease(cut(SHEET, grow(room)), .5)), ('Q', 0, 0, hill), *padlock(*at)))
    # The pin of `map-pin-search`, a quarter shorter, and a pencil half a unit shorter than elsewhere: whole, one lay against the other.
    eye, (pen_, filled, _) = (5.25, 5.25), pencil_at(7.25, 15, 7.75)
    body = pin(*eye, 4.25, 11.5)
    add('map-pin-pen', 'square', *shell(0, body), *dot(*eye, 1.25, 0), *pen_, pivots=[(8, 8), (10.75, 11.5)],
        solid=(*plates(0, cut(body, disc(*eye, 1.25))), *filled))


def draw(add):
    people(add)
    homes(add)
    waves(add)
    links(add)
    pictures(add)
