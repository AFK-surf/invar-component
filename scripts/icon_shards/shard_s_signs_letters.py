"""Letters and lines and no body: keys, comparisons, currencies and the signs of code; then how a text is set, sized, found,
marked and divided."""
from math import sqrt

from icon_bodies import FRAME, cross, loupe, tick
from icon_cut import box, disc, pen, plates, poly
from icon_geom import arrowhead, belt, chain, circle_arc, circle_circle_intersect, line, polar
from icon_parts import bend, curve, numeral, rim
from icon_quality import BAR


def stroke(*points):
    """A straight stroke of a letter. Like those of the text toolbar it is a rail and no axis: as the pen grows an axis draws
    in at the edge of the square and a curve does not, and a stem would come out under its foot."""
    return 'S', 0, 0, list(points)


def ess():
    """An S of arcs that run into each other. With straight lines between its bowls it was a bent paper clip."""
    bowl = 6.75, 7.25-sqrt(1.5)  # as far from the middle of the wide arc as their radii differ
    spine = min((circle_circle_intersect(bowl, 5.25, (8, 8), 7, side)[0] for side in (1, -1)), key=lambda p: p[1])
    upper = [(8, 7.25, -3.5), (*bowl, -1.75), (*spine, -7)]
    return belt((*polar(8, 7.25, 3.5, -30), 0), *upper, *[(16-x, 16-y, -r) for x, y, r in reversed(upper)],
                (*polar(8, 8.75, 3.5, 150), 0), closed=False)


def keys(add):
    # The bar is exactly as wide as the stem. The wall is one line inside the outline: that of a shell is scaled to its box,
    # and it was wider at the stem than in the roof.
    up = [(8, .6), (16.1, 8.35), (11, 8.35), (11, 11.75), (5, 11.75), (5, 8.35), (-.1, 8.35)], [1, 1, .25, 1, 1, .25, 1]
    bar = pen((5.75, 14.25), (10.25, 14.25))
    add('caps-lock', 'square', rim(0, *up), bar, solid=(*plates(0, poly(*up)), bar))
    # A whole quarter of the ring is open. A narrow gap closed between the ring and the arms of the head at 12 px.
    add('escape', 'square', curve(0, circle_arc(9, 9, 5.25, -90, 180)), pen((9, 9), (2.4, 2.4)), ('L', 0, 0, arrowhead((1.75, 1.75), 225, 3)))
    # As high as `equal`. Any lower it was the smallest thing in a row of keys.
    add('space', 'square', bend([(1.75, 5.25), (1.75, 10.75), (14.25, 10.75), (14.25, 5.25)], 1))


def comparisons(add):
    for name, s in (('greater-or-equal', 1), ('less-or-equal', -1)):
        add(name, 'square', pen((8-s*5.25, 1.75), (8+s*5.25, 6.5), (8-s*5.25, 11.25)), stroke((2.75, 14.25), (13.25, 14.25)))
    add('not-equal', 'square', *[pen((1.75, y), (14.25, y)) for y in (5.25, 10.75)], pen((11, 1.75), (5, 14.25)))


def currencies(add):
    # Stubs only outside the S and the B: a line through the letter is a letter struck out. Two units of each are seen.
    add('currency-dollar', 'square', curve(0, ess()), stroke((8, 1.75), (8, 3.75)), stroke((8, 12.25), (8, 14.25)))
    # Two half circles and an upright between them, for the bars to cross: a whole circle was wider than the letters beside it.
    add('currency-euro', 'square', curve(0, circle_arc(9, 9, 5.25, 45, 180), line((3.75, 9), (3.75, 7)), circle_arc(9, 7, 5.25, 180, 315)),
        *[stroke((1.75, y), (9, y)) for y in (6.25, 9.75)])
    # The stem swings out to the left on one arc before it meets its foot. Straight down it was an f that stands on a line. The bar begins
    # where the foot does.
    turn = 14.25-sqrt(5**2-2.5**2)
    stem = chain(circle_arc(9.25, 5, 3.25, -20, -180), line((6, 5), (6, turn)), circle_arc(1, turn, 5, 0, 60))
    add('currency-pound', 'square', curve(0, stem), stroke((3.5, 8), (10.75, 8)), stroke((3.5, 14.25), (12.5, 14.25)))
    # The bars as far from each other as those of the euro. The upper one keeps off the fork, or it shuts the two corners under the arms.
    add('currency-yen', 'square', stroke((3.25, 1.75), (8, 6.5), (12.75, 1.75)), stroke((8, 6.5), (8, 14.25)),
        *[stroke((4, y), (12, y)) for y in (8.25, 11.75)])
    # Straight strokes, as those of the yen. The middle peak comes up through the bar, no higher than leaves the two one piece: any higher there
    # is a pinhole between them. Short of the bar it was a basket. It is wide, so that there is white in both feet at every pen, and its
    # turns are round, or square ends make spikes of them.
    add('currency-won', 'square', bend([(1.75, 1.75), (4.5, 14.5), (8, 5.25), (11.5, 14.5), (14.25, 1.75)], [0, .75, .75, .75, 0]), stroke((1.75, 7.25), (14.25, 7.25)))
    # The bowl is as large as the leg lets it be, so a row of white is left between the two bars at 12 px.
    leg = pen((5.75, 9.75), (4.25, 9.75), (9.25, 14.25))
    add('currency-rupee', 'square', curve(0, circle_arc(5.75, 5.75, 4, -90, 90)), leg, *[stroke((3.25, y), (12.75, y)) for y in (1.75, 5.75)])
    # Both prongs stand where top and foot still run straight, a pen apart: over the bend of a bowl they left a nick.
    stubs = [stroke((6, y), (6, z), (9, z), (9, y)) for y, z in ((1.75, 3.75), (14.25, 12.25))]
    add('currency-bitcoin', 'square', bend([(9.25, 3.75), (4.25, 3.75), (4.25, 12.25), (9.5, 12.25)], [0, .75, .75, 0]), *stubs,
        curve(0, circle_arc(9.25, 5.75, 2, -90, 90), line((9.25, 7.75), (4.25, 7.75))), curve(0, circle_arc(9.5, 10, 2.25, -90, 90)))


def code(add):
    add('regex', 'square', *plates(0, disc(2.75, 12.75, 1.5)), *[pen(polar(9.25, 7.25, 5, a), polar(9.25, 7.25, 5, a+180)) for a in (30, 90, 150)])
    # The x stands on the line of the f, a little smaller than the one of `variable`: at that size it grew into the bar. Its arms are
    # strokes, or two of the four draw in under a bold pen.
    add('function', 'square', bend([(10.25, 1.75), (7.5, 1.75), (4.75, 14.25), (2, 14.25)], [0, 2.25, 2.25, 0]),
        stroke((3, 6.75), (8.75, 6.75)), stroke((9.75, 9.75), (14.25, 14.25)), stroke((9.75, 14.25), (14.25, 9.75)))
    # Only the curve, one time up and one time down, as the sign of alternating current is. With its axis it was two closed bags,
    # and with tighter turns a bent wire. Its flanks are circles too, large ones that touch where it crosses the axis: with straight
    # ones it was stiff.
    x, y = circle_circle_intersect((4.875, 6.25), 14-2.25, (8, 8), 14, 1)[0]
    up = (9.75-x, y, 14), (4.875, 6.25, 2.25), (x, y, 14)
    add('sine-wave', 'square', curve(0, belt((1.75, 8, 0), *up, *[(16-x, 16-y, -r) for x, y, r in reversed(up)], (14.25, 8, 0), closed=False)))


# ---------------------------------------------------------------- letters: `foot` is the line they stand on
def capital_a(x, top, foot, half, beam, part=0):
    """Two straight sides and the beam between them, which lies lower than the middle, or the white over it closes at 12 px. All are
    rails, as a `stroke` is: when the sides alone move with the pen the beam comes out of them."""
    d = half*(beam-top)/(foot-top)
    return [('S', part, 0, [(x-half, foot), (x, top), (x+half, foot)]), ('S', part, 0, [(x-d, beam), (x+d, beam)])]


def capital_t(x, top, foot, half, part=0):
    return [pen((x-half, top), (x+half, top), part=part), pen((x, top), (x, foot), part=part)]


def small_a(x, foot, r=2.25, part=0):
    """One line: down the stem, once round the ring and on down to the foot. The stem is as tall as the ring at both ends: half a unit
    shorter, its cap was a lump on the shoulder."""
    side, y = x+r, foot-r
    return [curve(part, line((side, y-r), (side, y)), circle_arc(x, y, r, 0, 360), line((side, y), (side, foot)))]


def small_b(x, top, foot, r=2.25, part=0):
    """A tall stem that runs on into the ring as its tangent. It needs no foot of its own: the stem names the letter."""
    side, y = x-r, foot-r
    return [curve(part, line((side, top), (side, y)), circle_arc(x, y, r, 180, -180))]


def letters(add):
    add('case-sensitive', 'square', *capital_a(4.75, 2.75, 12.75, 3, 9.75), *small_a(12.25, 12.75, 2))
    add('text-size', 'square', *capital_t(10.25, 2.75, 13.25, 4), *capital_t(4.25, 7.75, 13.25, 2.5, 1))
    # The walls are clearly taller than the letter. As high as it is they were two letters more.
    walls = [pen((x, 1.75), (x, 14.25), part=i) for i, x in enumerate((1.75, 14.25))]
    add('letter-spacing', 'square', *walls, *capital_a(8, 3.25, 12.75, 3, 10, 2))
    # The arrow stands still with the middle row, and the rows above and below it are the parts that go.
    # Both are laid about 8.25, where the rows of `menu` lie, so that each head stands as far beyond its row.
    # All are strokes: an axis draws in only what lies far out as the pen grows, and the arms of a head were no longer alike, nor the ways between the rows.
    rows = [('S', i, 0, [(9.5, y), (14, y)]) for i, y in enumerate((8.25, 3.75, 12.75))]
    heads = [stroke(*arrowhead((4.25, y), way, 2.25)) for y, way in ((2.25, -90), (14.25, 90))]
    add('line-height', 'square', *rows, stroke((4.25, 3.15), (4.25, 13.35)), *heads)
    # The tick in the room that an A leaves at its side. Below the letter it made the two fall down the diagonal.
    add('spell-check', 'square', *[stroke(*run) for *_, run in capital_a(5.5, 2.75, 13.75, 3.75, 10.25)], *tick(11.875, 4.5),
        pivots=[(5.5, 8.25), (11.875, 4.5)])
    tray = bend([(1.75, 12), (1.75, 14.25), (14.25, 14.25), (14.25, 12)], 1)
    add('whole-word', 'square', *small_a(4, 9.25), *small_b(12, 1.75, 9.25), tray)
    # The head brings a piece of its line along, which lies on the bend, so that the line gets longer as it goes.
    # The bend is wider than the way from the first line, for the head has to have white over it too, and the head stands well out of it.
    bow = curve(0, line((1.75, 6.25), (11.5, 6.25)), circle_arc(11.5, 9, 2.75, -90, 90), line((11.5, 11.75), (9.5, 11.75)))
    add('text-wrap', 'square', stroke((1.75, 1.75), (14.25, 1.75)), bow, stroke((1.75, 11.75), (3.5, 11.75)), ('S', 1, 0, [(10.25, 11.75), (8.15, 11.75)]),
        ('S', 1, 0, arrowhead((7.25, 11.75), 180, 2.25)))
    # The bar is a part of its own: a product gives it the colour that is chosen. It is a third thicker than the letter, whatever the pen.
    colour = [(kind, part, BAR, run) for kind, part, _, run in plates(1, box(2, 12.5, 14, 14.5, 1))]
    add('text-color', 'square', *capital_a(8, 1.75, 10.25, 4, 7.25), *colour)
    # A plain T: what is left once the formatting is gone. The serifs of `doc-type` crowded the cross.
    # The cross stands on its line, as high as a small letter.
    add('clear-formatting', 'square', *capital_t(5.75, 2.75, 13.25, 4), *cross(12.25, 11.25, 2), pivots=[(5.75, 8), (12.25, 11.25)])
    letter = pen((1.75, 2.75), (1.75, 13.25)), pen((6.75, 2.75), (6.75, 13.25)), pen((1.75, 7.75), (6.75, 7.75))
    for n in (1, 2, 3):
        add(f'doc-heading-{n}', 'square', *letter, *numeral(n, 10 if n == 2 else 10.25, 13.25))
    # The end of what is above the rule and the beginning of what is below it. As solid blocks they were an equals sign or a menu.
    sheets = [bend([(2.75, 7.75+s*6.25), (2.75, 7.75+s*3.5), (13.25, 7.75+s*3.5), (13.25, 7.75+s*6.25)], [0, 1.5, 1.5, 0]) for s in (-1, 1)]
    add('divider', 'square', pen((1.75, 7.75), (14.25, 7.75), part=1), *sheets)
    # A wide field: in a square one the letter was a road sign, and between four loose corners it was being scanned.
    add('text-box', 'tray', ('B', 0, 12, FRAME), *[('G', 1, 0, run) for *_, run in capital_t(8, 5.75, 10.5, 3.25)], pivots=[(8, 8), (8, 8)])
    # The glass swings about the end of its handle, as that of `search` does.
    add('text-search', 'square', pen((1.75, 2.25), (14.25, 2.25)), *[pen((1.75, y), (4.75, y)) for y in (7.25, 12.25)],
        *loupe(10, 10, 2.75), pivots=[(8, 8), (14.25, 14.25)])
    # Three rows, the middle one chosen, and the beam of `cursor-text` that has passed over it. A chosen block with a grip at two corners
    # was a crop or a shape being pulled, and two grips round a letter were letter spacing. The chosen row runs up to the beam: as short
    # as the others it was a picture of its own. The beam is three straight lines: two rounds at each end closed into a wedge.
    bars = lambda *shapes: [(kind, part, BAR, run) for kind, part, _, run in plates(0, *shapes)]
    beam = stroke((12.25, 1.75), (12.25, 14.25)), *[stroke((10.25, y), (14.25, y)) for y in (1.75, 14.25)]
    add('text-select', 'square', *[pen((1.75, y), (7.25, y)) for y in (2.75, 13.25)], *bars(box(1, 6.5, 9.75, 9.5, 1)), *beam)
    # Each about half as thick again as the one above. With smaller steps they were three equal lines beside a heavy pen.
    # The two blocks follow the pen as the line does, so that all three end at one edge.
    add('line-weight', 'square', pen((1.75, 2.25), (14.25, 2.25)), *bars(box(1, 5.75, 15, 8.25, 1.25), box(1, 11, 15, 14.5, 1.75)))


def draw(add):
    keys(add)
    comparisons(add)
    currencies(add)
    code(add)
    letters(add)
