"""Buildings of one kind: a church, a mosque and a pagoda, a skyscraper, two round houses, and what is built for water, oil and a view.

All but the low `igloo` stand on one ground, at 15, and reach up to 1. A wall is a line and a doorway a mass, as in `building` and `castle`.
"""
from math import asin, degrees, radians, sin

from icon_cut import box, cut, disc, ease, join, mirror, pen, plates, poly, rail, shell, trim
from icon_geom import circle_arc, fillet_chain, line
from icon_parts import bend, curve, drop, steady
from icon_shards.shard_e_world import swell

GROUND = pen((1.75, 14.25), (14.25, 14.25))
FOOT = 13.875  # where a wall ends in that line: the ground moves a little with the pen, and a wall that ended on its axis came out below


def doorway(x, top, half, floor=14.5):
    """A round doorway: how it is inked, and what it takes out of the solid, on down through the foot of the wall."""
    way = lambda foot: box(x-half, top, x+half, foot, [half, half, .25, .25])
    return steady(0, way(floor)), holes(*way(floor+2.5))


def holes(*loops):
    return [('Q', 0, 0, rail(loop, True)) for loop in loops]


def eave(y, half, r=4, lift=37):
    """A roof whose ends turn up, as the beam of `torii` does: level in the middle, and a part of one circle on either side."""
    x = half-r*sin(radians(lift))
    return curve(0, circle_arc(8+x, y-r, r, 90-lift, 90), line((8+x, y), (8-x, y)), circle_arc(8-x, y-r, r, 90, 90+lift))


def pair(top, foot):
    """The same line on either side: two posts or two legs, by where the right one begins and ends."""
    return [pen((8+s*(top[0]-8), top[1]), (8+s*(foot[0]-8), foot[1])) for s in (-1, 1)]


def faiths(add):
    # The cross stands on the ridge itself. A tower for it made three roofs of one, and the whole was `school`.
    nave, crux = ('B', 0, 5, [(8, 5), (14, 9.5), (14, 15), (2, 15), (2, 9.5)]), (pen((8, 1.75), (8, 5.5)), pen((6.25, 3.25), (9.75, 3.25)))
    way, hole = doorway(8, 10, 1.75)
    add('church', 'square', nave, *crux, *way, solid=(nave, *crux, *hole))
    # The dome is more than half a ball and stands between two minarets, which are one line with the walls of the hall. One minaret beside it
    # had to be a mass and was the darkest thing of the row. In the solid that line leaves the door open, and the hall keeps the edge it has.
    ball = lambda low: circle_arc(8, 7, 3.25, 180-low, 360+low)
    (way, hole), nib = doorway(8, 11.75, 1.5), pen((8, 1.75), (8, 3.5))
    court = lambda *run: ('A', 0, 3, list(run))
    dome, hall = curve(0, ball(degrees(asin(2.25/3.25)))), ('B', 0, (3, 0), [(1, 9.5), (15, 9.5), (15, 15), (1, 15)])
    add('mosque', 'square', court((1, 3.25), (1, 15), (15, 15), (15, 3.25)), pen((1.75, 9.25), (14.25, 9.25)), dome, nib, *way,
        solid=(court((1, 3.25), (1, 15), (5, 15)), court((11, 15), (15, 15), (15, 3.25)), hall, ('F', 0, 0, ball(12)), nib, *hole),
        body=plates(0, box(1.75, 9.25, 14.25, 14.25, 0), disc(8, 7, 3.25)))
    # Each storey is plumb and narrower than the one under it: two walls that leaned through all three roofs were a pylon. The walls are one
    # line, and its steps lie in the roofs. In the solid each roof carries the storey over it, and air parts them: all in one it was a fir tree.
    rows, wide = (4.25, 7.75, 11.25), (1.75, 2.75, 3.75)
    roofs, spire = [eave(y, half) for y, half in zip(rows, (3.5, 5, 6.25))], pen((8, 1.75), (8, 4.25))
    west = [(8-w, y) for w, top, foot in zip(wide, rows, (*rows[1:], 14.25)) for y in (top, foot)]
    storeys = [('B', 0, 1, [(8-w, top), (8+w, top), (8+w, foot), (8-w, foot)]) for w, top, foot in ((2.5, 6, 8), (3.5, 9.5, 11.5), (4.5, 13, 15))]
    add('pagoda', 'square', spire, *roofs, pen(*west, *[(16-x, y) for x, y in west[::-1]]), solid=(spire, *roofs, *storeys))


def towers(add):
    # Slim, on a wide ground: that it is tall is told by what lies beside it. The panes are those of `building`. Its wall is a line that ends on
    # the ground's own: a closed one looked out under it at a thin pen.
    block = lambda foot: [(4.25, foot), (4.25, 6.25), (6.25, 6.25), (6.25, 3.75), (9.75, 3.75), (9.75, 6.25), (11.75, 6.25), (11.75, foot)]
    add('skyscraper', 'upright', ('F', 0, 0, fillet_chain(block(FOOT), [0, .25, 1, .25, .25, 1, .25, 0])), pen((8, 1.75), (8, 3.75)), GROUND,
        *steady(0, *[box(7, y, 9, y+2, .5) for y in (7.25, 10.25)]), body=plates(0, poly(block(14.25), 0)))
    # Two steps and a stone. The stone of the solid stands clear of them, as wide as its line is. The lines of the outline are bends, which stay
    # where they are at every pen: the stone looked out under its step.
    steps = bend([(3.75, 11.25), (12.25, 11.25)], []), bend([(1.75, 14.25), (14.25, 14.25)], [])
    stone = poly([(8, .5), (10.25, 3.5), (10.75, 9.5), (5.25, 9.5), (5.75, 3.5)], [.75, .5, .5, .5, .5])
    sides = bend([(5.75, 11.25), (6.5, 3.75), (8, 1.5), (9.5, 3.75), (10.25, 11.25)], [0, .5, .25, .5, 0])
    add('monument', 'upright', sides, *steps, solid=(*plates(0, stone), *steps))
    # The drop says what is in the tank. Without it the thing was a stool, a lantern or a grill, whatever form its roof and its legs had.
    tank = poly([(8, .5), (13.25, 3.5), (13.25, 9.25), (2.75, 9.25), (2.75, 3.5)], [2, 1, 2.25, 2.25, 1])
    legs = *pair((11.25, 8.75), (12.75, 14.25)), pen((4, 12.25), (12, 12.25))
    add('water-tower', 'upright', *shell(0, tank), *steady(0, drop(8, 5.5, 1.25, 3.25, .5)), *legs)


def round_houses(add):
    # Half a ball, low and wide. One joint each way: with a row more it was the window of a church, and the solid fell into five plates.
    snow, (way, hole) = poly([(1, 2.5), (15, 2.5), (15, 13.5), (1, 13.5)], [7, 7, 1, 1]), doorway(8, 9, 2, 13)
    joints = [('G', 0, 0, [(2, 7.25), (14, 7.25)]), ('G', 0, 0, [(8, 3.5), (8, 7.25)])]
    add('igloo', 'tray', *shell(0, snow), *way, *joints, solid=(*shell(0, snow), *hole, *joints))
    # Glass is told by its bars, and those are in the roof alone: the plant has the room below. Its leaves are those of `sprout`, one mass from
    # tip to tip. The roof of the solid is two plates with ends of their own: a seam left the eaves as points.
    glass, leaf = ('B', 0, 5, [(8, 1), (15, 6), (15, 15), (1, 15), (1, 6)]), box(7.75, 8.5, 11.5, 12.25, [3.25, .5, 3.25, .5])
    leaves, stem = ease(join(leaf, mirror(leaf))), ('G', 0, 0, [(8, 11.25), (8, 14.25)])
    bars = [('G', 0, 0, list(b)) for b in (((2, 6.25), (14, 6.25)), ((8, 2), (8, 6.25)))]
    room = 'B', 0, (5, 0), [(1, 7.5), (15, 7.5), (15, 15), (1, 15)]
    panes = *[('B', 0, 1, [(8+s*.5, 1.25), (8+s*7, 6.5), (8+s*.5, 6.5)]) for s in (-1, 1)], room
    add('greenhouse', 'square', glass, *bars, *steady(0, leaves), stem, solid=(*panes, *holes(*leaves), stem))
    # The low rail runs from each post to the way in between them: from side to side it was a table, and four posts down to the ground were a
    # brush. It comes up along its post, so that in the solid it is a low wall. The line of the roof is open where the posts' own lies on it.
    crown = ease(cut(disc(8, 11, 8), box(0, 6.25, 16, 20, 0)))
    roof, knob = ('F', 0, 0, trim(rail(crown[0], True), box(7.5, 6, 8.5, 6.5))[0]), pen((8, 1.75), (8, 3))
    posts = pen((3.25, FOOT), (3.25, 6.25), (12.75, 6.25), (12.75, FOOT))
    rails = [('F', 0, 0, fillet_chain([(8+s*4.75, FOOT), (8+s*4.75, 10.25), (8+s*1.75, 10.25), (8+s*1.75, FOOT)], [0, .5, .5, 0])) for s in (-1, 1)]
    add('gazebo', 'square', roof, knob, posts, *rails, GROUND)


def works(add):
    # The legs stop short of the sea: joined to it they made a pot of the two. What burns beside the derrick says what comes up in it: the
    # derrick alone was a tent on a table, and with a brace the letter A.
    derrick = 'F', 0, 0, fillet_chain([(2.75, 7.25), (5, 1.75), (6.5, 1.75), (8.75, 7.25)], [0, .5, .5, 0])
    burner, flame, sea = pen((12.25, 5.75), (12.25, 7.25)), steady(1, drop(12.25, 2.75, 1.25, .75, .5)), ('U', 0, 0, swell(12.75))
    legs, deck = pen((3.75, 10), (3.75, 7.25), (12.25, 7.25), (12.25, 10)), pen((1.75, 7.25), (14.25, 7.25))
    add('oil-rig', 'square', legs, deck, derrick, burner, sea, *flame, pivots=[(8, 8), (12.25, 4)])
    # A trough of stone, wider than the posts that stand on it, and the pail in the white between them.
    gable, posts = bend([(1.75, 5.5), (8, 1.75), (14.25, 5.5)], [0, .5, 0]), pair((12.25, 4.5), (12.25, 10.25))
    rope, pail = bend([(8, 2.25), (8, 5.5)], [], 1), steady(1, poly([(5.75, 4.75), (10.25, 4.75), (9.75, 7.5), (6.25, 7.5)], [.25, .25, .75, .75]))
    add('water-well', 'square', gable, *posts, ('B', 0, 7, [(1.5, 9.5), (14.5, 9.5), (14.5, 15), (1.5, 15)]), rope, *pail, pivots=[(8, 8), (8, 2.25)])


def draw(add):
    faiths(add)
    towers(add)
    round_houses(add)
    works(add)
