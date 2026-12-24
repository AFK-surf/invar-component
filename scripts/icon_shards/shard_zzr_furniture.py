"""Furniture and what hangs beside it: beds for children, seats, chests, hooks for coats, a towel."""
from icon_bodies import carved
from icon_cut import box, pen, plates, poly, shell
from icon_geom import circle_arc
from icon_parts import bead, bend, curve, engraved, steady


# What rocks rolls on a circle, about its middle: it goes sideways as far as it turns, and slips nowhere.
ROLLS = 8, 1
ROCKER = curve(0, circle_arc(*ROLLS, 13.25, 62, 118))


def stroke(*points):
    """A straight line told as a bend. A plain one is kept to its box as the pen grows and a bend is not: side by side their ends are on two levels."""
    return bend(list(points), [0, *[.25]*(len(points)-2), 0] if len(points) > 2 else [])


def beds(add):
    # Two beds between one pair of posts, and one end of both is a ladder: the edges of the beds are its rungs, with one more between them, all of it
    # one line that goes round. Without pillows it is a shelf, and they lie on the bed: clear of it they float. In the solid the mattresses are masses,
    # as the quilt of `bed` is: the pen goes there and back under each, so they keep step with the posts.
    posts = [pen((x, 1.75), (x, 14.25)) for x in (1.75, 9.75, 14.25)]
    rungs = pen((9.75, 8.75), (14.25, 8.75), (14.25, 5.75), (1.75, 5.75), (1.75, 11.75), (14.25, 11.75), (14.25, 8.75))
    pillows = steady(0, *[box(3.75, y, 7.25, y+2.5, [.75, .75, .25, .25]) for y in (3.25, 9.25)])
    quilts = [pen((1.75, y+.5), (9.75, y+.5), (9.75, y+1), (1.75, y+1)) for y in (5.75, 11.75)]
    add('bunk-bed', 'square', *posts, rungs, *pillows, solid=(*posts, rungs, *quilts, *pillows), body=())
    # Bars between two posts are a fence, and with one end higher than the other the back of a chair. Both ends are as high and lean out alike, and it
    # stands on the rockers of `rocking-chair`. Two bars, or at 12 px they are grey. In the solid its three whites are slits, and the corners of the
    # basket lie under the ends.
    reach = lambda y: 6.25-1.25*(y-2)/11
    ends = [stroke((8+s*reach(2), 2), (8+s*reach(13), 13)) for s in (-1, 1)]
    rails = [stroke((8-reach(y), y), (8+reach(y), y)) for y in (4.25, 10.25)]
    basket = 'B', 0, 2, [(8-reach(3.5), 3.5), (8+reach(3.5), 3.5), (8+reach(11), 11), (8-reach(11), 11)]
    slits = carved([pen((8+x, 5.5), (8+.93*x, 9)) for x in (-3.25, 0, 3.25)], True)
    add('crib', 'square', *ends, *rails, stroke((6.2, 10.25), (6, 4.25), (10, 4.25), (9.8, 10.25)), ROCKER, pivots=[ROLLS], solid=(basket, *slits, *ends, ROCKER))


def seats(add):
    # With arms there are two whites too many. The cushion of the solid is that of `lounge-chair`.
    leg = stroke((4.5, 8.25), (3.75, 13.25))
    cushion = poly([(1.6, 1.25), (4.1, 1), (5.9, 6.5), (13.5, 6.5), (13.5, 9), (3.9, 9)], [1, 1, .5, 1, .75, .75])
    add('rocking-chair', 'square', bend([(2.5, 1.75), (4.5, 8.25), (12, 8.25), (12.5, 13.25)], [0, .75, .75, 0]), leg, ROCKER, pivots=[ROLLS],
        solid=(leg, stroke((12, 8.25), (12.5, 13.25)), *plates(0, cushion), ROCKER), body=())
    # The seat is a mass, or its legs under one line are a trestle. A round seat seen from above was a jellyfish once it was filled.
    add('stool', 'square', *plates(0, box(2.5, 1, 13.5, 4, 1.25)), pen((4.75, 3.5), (2.75, 14.25)), pen((11.25, 3.5), (13.25, 14.25)), pen((3.75, 9.75), (12.25, 9.75)))


def chest(half, y, foot, spread=0):
    """A chest, `half` its width to the middle of its walls, under a board at height `y` that stands out over it, or it is a bus. What is seen of it in
    the outline, the front of the solid, and what the solid has beside it. All of it is lines that keep their middle at every pen: as a frame the body
    keeps its outer edge, and its feet and its drawers come out of it. The feet are one line that runs along the floor."""
    board, toes = stroke((7-half, y), (9+half, y)), [[(8+s*foot, 12.75), (8+s*(foot+spread), 14.25)] for s in (-1, 1)]
    body = bend([(8-half, y), (8-half, 12.75), (8+half, 12.75), (8+half, y)], [0, 1, 1, 0])
    x0, x1, top = 7.25-half, 8.75+half, y+1.75
    return (board, body, stroke(*toes[0][::-1], *toes[1])), ('B', 0, (7, 0), [(x0, top), (x1, top), (x1, 13.5), (x0, 13.5)]), (board, *[stroke(*t) for t in toes])


def chests(add):
    # Narrower than it is high. In the middle of its door a knob has white all round.
    seen, front, stand = chest(4.75, 1.75, 3.25)
    add('wardrobe', 'square', *seen, stroke((8, 1.75), (8, 12.75)), bead(5.625, 7.25), bead(10.375, 7.25),
        solid=(front, ('G', 0, 0, [(8, 4), (8, 13)]), bead(5.75, 8), bead(10.25, 8), *stand))
    # Two wide drawers with the pulls of `filing-cabinet`. A third leaves no room for a pull, and two small ones over a wide one are a face.
    seen, front, stand = chest(5.25, 1.75, 3.5, .5)
    pulls = lambda *rows: [pen((6.75, y), (9.25, y)) for y in rows]
    add('dresser', 'square', *seen, stroke((2.75, 7.25), (13.25, 7.25)), *pulls(4.5, 10),
        solid=(front, ('G', 0, 0, [(2.5, 8.5), (13.5, 8.5)]), *carved(pulls(5.75, 11.25), True), *stand))
    # The same chest, lower, with one drawer. The shade of `lamp` over it is so small that it is solid.
    seen, front, stand = chest(5.25, 6.25, 3.75)
    lamp = *plates(0, poly([(6.5, 1), (9.5, 1), (10.75, 4.25), (5.25, 4.25)], .75)), stroke((8, 4), (8, 6.25))
    add('nightstand', 'square', *lamp, *seen, *pulls(9.5), solid=(front, *carved(pulls(10.75), True), *lamp, *stand))


def hung(add):
    # A stand with hooks to both sides is a cactus, with straight pegs a tree, with a coat on it a scarecrow. So it is the one on the wall. Two hooks, or
    # none has white in it.
    board = 'B', 0, 6, [(1, 1.5), (15, 1.5), (15, 6.5), (1, 6.5)]
    add('coat-rack', 'square', board, *[bend([(x, 5.75), (x, 13.75), (x+3, 13.75), (x+3, 11.5)], [0, 1.5, 1.5, 0]) for x in (3.25, 9.75)])
    # It lies round over its rail, which looks out on both sides. Straight from the rail it is `roller-shade`.
    cloth, rod = box(3.5, 1, 12.5, 15, [2.25, 2.25, .75, .75]), (pen((1.75, 3.25), (4, 3.25)), pen((12, 3.25), (14.25, 3.25)))
    add('towel', 'square', *rod, *shell(0, cloth), pen((4.25, 10.75), (11.75, 10.75)), solid=(*rod, *plates(0, *engraved(cloth, pen((0, 10.75), (16, 10.75))))))


def draw(add):
    for part in (beds, seats, chests, hung):
        part(add)
