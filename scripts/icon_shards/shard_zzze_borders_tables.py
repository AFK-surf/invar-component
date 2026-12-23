"""The borders of a table, and the tools of a drawing."""
from math import sqrt

from icon_bodies import Body, minus, plus
from icon_cut import box, common, cut, disc, ease, grow, join, pen, plates, poly, shell, turn
from icon_parts import bead, steady
from icon_shards.shard_r_arrows_shapes import CARET

# Four cells, by the lines that can be drawn round and between them, and five places on each line where a dot stands if it is not.
A, B = 1.75, 14.25
SPOTS = [A+i*(B-A)/4 for i in range(5)]
SIDES = {'top': ((A, A), (B, A)), 'bottom': ((A, B), (B, B)), 'left': ((A, A), (A, B)), 'right': ((B, A), (B, B))}
INNER = {'across': ((A, 8), (B, 8)), 'down': ((8, A), (8, B))}
BORDERS = {'all': (*SIDES, *INNER), 'outer': (*SIDES,), 'inner': (*INNER,), **{side: (side,) for side in SIDES}, 'none': ()}


def border(add, name, drawn):
    """The dots stay where a line is missing, so each picture says what it has and what it has not, and all eight stand on one grid. Lines in
    both looks: filled, a cell without a border has nothing to fill. The four sides together are one line that runs over its own beginning: its
    outer edge stands at every pen, as the ends of the other lines do. Its corners are smaller than those of a window, for these are cells."""
    lies = lambda spot, line: all(p <= v <= q for v, p, q in zip(spot, *line))
    lines = SIDES | INNER
    dots = [(x, y) for x in SPOTS for y in SPOTS if any(lies((x, y), run) for run in lines.values())
            and not any(lies((x, y), lines[line]) for line in drawn)]
    round_about = SIDES.keys() <= set(drawn)
    # In a wall a line ends a quarter further in, or its round end comes out on the other side under the heavy pen.
    ends = lambda run: [tuple(min(max(v, A+.25), B-.25) for v in p) for p in run] if round_about else run
    add('border-'+name, 'square', *([('A', 0, 7, [(7, 1), (15, 1), (15, 15), (1, 15), (1, 1), (9, 1)])] if round_about else []),
        *[pen(*ends(lines[line])) for line in drawn if not (round_about and line in SIDES)], *[bead(*spot) for spot in dots],
        pivots=[(8, 8)], seated=False)


def tables(add):
    for name, drawn in BORDERS.items():
        border(add, name, drawn)
    # The first row and the first column stand still and are ink. What goes by beside them is one open sheet, a gap away: with its cells drawn
    # it was a window in a dark frame. The slits run right through, as the lines of a table do. As one piece round the sheet the ink was the
    # sheet behind in `copy`.
    still = box(1, 2, 5, 5.5, [3, .5, .5, .5]), box(6, 2, 15, 5.5, [.5, 3, .5, .5]), box(1, 6.5, 5, 14, [.5, .5, .5, 3])
    add('freeze-panes', 'tray', *steady(0, *still), *shell(0, box(6, 6.5, 15, 14, [.5, .5, 3, .5])), pivots=[(8, 8)])


def tools(add):
    # Upright and far apart, so that the field between the lines is what is seen: `hash` leans and has its field cut small.
    add('frame', 'square', *[('S', 0, 0, run) for v in (3.75, 12.25) for run in ([(v, A), (v, B)], [(A, v), (B, v)])])
    # Black hides and white shows. A whole disc in a square: with the sheet half dark and half light it was the sign of contrast in a box, and
    # `vignette` is a wide picture with an oval in it.
    add('mask', 'square', *steady(0, cut(box(1.5, 1.5, 14.5, 14.5, 3.25), disc(8, 8, 4))), pivots=[(8, 8)])
    # One dark, one light, and where they lie on each other both lines are seen and the ink is gone. With both open they were two links of a
    # chain, with the shared field black `intersect`. All three fields are as wide as each other, three units.
    r, d = 5.25, 4.5/2*sqrt(.5)
    one, two = disc(8-d, 8-d, r), disc(8+d, 8+d, r)
    add('blend', 'square', *[('C', 0, 0, [(v, v), (r, 0)]) for v in (8-d, 8+d)], *steady(0, ease(cut(one, grow(two, -.75)))), pivots=[(8, 8)],
        solid=plates(0, cut(ease(join(one, two), .5), ease(grow(common(one, two), -.75), .75))))
    # The corner is cut off and lies a gap away, ink beside an open sheet. Cut in halves the two were a picture before and after (`compare`).
    sheet = poly([(1.5, 1.5), (14.5, 1.5), (14.5, 6), (6, 14.5), (1.5, 14.5)], [3.25, 3.25, 1, 1, 3.25])
    piece = poly([(14.5, 8), (14.5, 14.5), (8, 14.5)], [.75, 2.75, .75])
    add('slice', 'square', *shell(0, sheet), *steady(0, piece), pivots=[(8, 8)])


def moments(add):
    # On its time line it stands as `git-commit` does. The diamond that holds a mark is that of `checkpoint`, which has no room for a line.
    small, large = [[(8, 8-r), (8+r, 8), (8, 8+r), (8-r, 8)] for r in (4.5, 7)]
    add('keyframe', 'strip', ('B', 0, 6, small), pen((A, 8), (4.5, 8)), pen((11.5, 8), (B, 8)))
    held = Body('square', large, side=9)
    held.holds(add, 'keyframe-plus', *plus(8, 8))
    held.holds(add, 'keyframe-minus', *minus(8, 8))


def signs(add):
    # At the slope it has in `square-slash`.
    add('slash', 'square', ('S', 0, 0, [(11.125, A), (4.875, B)]))
    for name, angle in (('caret-up', 180), ('caret-left', 90)):
        add(name, 'square', *steady(0, turn(CARET, angle)), seated=False)


def draw(add):
    tables(add)
    tools(add)
    moments(add)
    signs(add)
