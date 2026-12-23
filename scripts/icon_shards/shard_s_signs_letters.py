"""Letters and lines and no body: keys, comparisons, currencies and the signs of code; then how a text is set, sized, found,
marked and divided."""
from icon_bodies import CORNER, FRAME, cross, loupe, tick
from icon_cut import box, disc, pen, plates, poly, shell
from icon_geom import arrowhead, belt, chain, circle_arc, fillet_chain, line, polar
from icon_parts import bend, curve, numeral


def stroke(*points):
    """A straight stroke of a letter. Like those of the text toolbar it is a rail and no axis: as the pen grows an axis draws
    in at the edge of the square and a curve does not, and a stem would come out under its foot."""
    return 'S', 0, 0, list(points)


def ess():
    """An S of two bowls, so close that the spine between them hardly leans. Further apart the spine was a long straight slope."""
    up, down, r = 5.75, 10.25, 2
    return belt((*polar(9.75, up, r, -30), 0), (9.75, up, -r), (6.25, up, -r), (9.75, down, r), (6.25, down, r),
                (*polar(6.25, down, r, 150), 0), closed=False)


def keys(add):
    # As wide as `shift`, the stem as long as the bar leaves it. Its wings are a little less round, or the short arrow is a house.
    up = poly([(8, 1), (15, 7.75), (11.25, 7.75), (11.25, 12), (4.75, 12), (4.75, 7.75), (1, 7.75)], [1, .5, .25, 1.25, 1.25, .25, .5])
    bar = pen((5.5, 14.25), (10.5, 14.25))
    add('caps-lock', 'square', *shell(0, up), bar, solid=(*plates(0, up), bar))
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
    # The stem swings out to the left before it meets its foot. Straight down it was an f that stands on a line.
    stem = chain(circle_arc(9.25, 5, 3.25, -15, -180), fillet_chain([(6, 5), (6, 11.25), (3.25, 14.25)], [0, 3, 0]))
    add('currency-pound', 'square', curve(0, stem), stroke((3.25, 8.25), (10.5, 8.25)), stroke((3.25, 14.25), (12.75, 14.25)))
    # The bars as far from each other as those of the euro. The upper one keeps off the fork, or it shuts the two corners under the arms.
    add('currency-yen', 'square', stroke((3.25, 1.75), (8, 6.5), (12.75, 1.75)), stroke((8, 6.5), (8, 14.25)),
        *[stroke((4, y), (12, y)) for y in (8.25, 11.75)])
    # The middle peak stays under the bar with air between them: one white and not two or four. Where they met was a blot at 12 px.
    # The arms stand clear above the bar and the bar beside the arms, each by more than a pen: with less it was a basket.
    double = belt((3, 1.75, 0), (5.25, 13.5, -.75), (8, 9, .5), (10.75, 13.5, -.75), (13, 1.75, 0), closed=False)
    add('currency-won', 'square', curve(0, double), stroke((1.75, 4.75), (14.25, 4.75)))
    # The bowl is as large as the leg lets it be, so a row of white is left between the two bars at 12 px.
    leg = pen((5.75, 9.75), (4.25, 9.75), (9.25, 14.25))
    add('currency-rupee', 'square', curve(0, circle_arc(5.75, 5.75, 4, -90, 90)), leg, *[stroke((3.25, y), (12.75, y)) for y in (1.75, 5.75)])
    stubs = [stroke((6, y), (6, z), (9.25, z), (9.25, y)) for y, z in ((1.75, 3.75), (14.25, 12.25))]
    add('currency-bitcoin', 'square', bend([(8.75, 3.75), (4.25, 3.75), (4.25, 12.25), (9.25, 12.25)], [0, .75, .75, 0]), *stubs,
        curve(0, circle_arc(8.75, 5.75, 2, -90, 90), line((8.75, 7.75), (4.25, 7.75))), curve(0, circle_arc(9.25, 10, 2.25, -90, 90)))


def code(add):
    add('regex', 'square', *plates(0, disc(2.75, 12.75, 1.5)), *[pen(polar(9.25, 7.25, 5, a), polar(9.25, 7.25, 5, a+180)) for a in (30, 90, 150)])
    # The x stands on the line of the f, a little smaller than the one of `variable`: at that size it grew into the bar.
    add('function', 'square', bend([(10.25, 1.75), (7.5, 1.75), (4.75, 14.25), (2, 14.25)], [0, 2.25, 2.25, 0]),
        pen((3, 6.75), (8.75, 6.75)), *cross(12.25, 12.25, 2, 0))
    # Only the curve, one time up and one time down, as the sign of alternating current is. With its axis it was two closed bags,
    # and with tighter turns a bent wire.
    add('sine-wave', 'square', curve(0, belt((1.75, 8, 0), (4.875, 6.25, 2.75), (11.125, 9.75, -2.75), (14.25, 8, 0), closed=False)))


# ---------------------------------------------------------------- letters: `foot` is the line they stand on
def capital_a(x, top, foot, half, beam, part=0):
    """Two straight sides and the beam between them, which lies lower than the middle, or the white over it closes at 12 px."""
    d = half*(beam-top)/(foot-top)
    return [pen((x-half, foot), (x, top), (x+half, foot), part=part), pen((x-d, beam), (x+d, beam), part=part)]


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
    add('case-sensitive', 'square', *capital_a(4.75, 2.75, 12.75, 3, 9.75), *small_a(12, 12.75))
    add('text-size', 'square', *capital_t(10.25, 2.75, 13.25, 4), *capital_t(4.25, 7.75, 13.25, 2.5, 1))
    # The walls are hardly taller than the letter. At full height they were louder than it.
    walls = [pen((x, 2.75), (x, 13.25), part=i) for i, x in enumerate((1.75, 14.25))]
    add('letter-spacing', 'square', *walls, *capital_a(8, 3.25, 12.75, 3.25, 9.75, 2))
    # The arrow stands still with the middle row, and the rows above and below it are the parts that go.
    # Both are laid about 8.25, where the rows of `menu` lie, so that each head stands as far beyond its row.
    rows = [pen((9.25, y), (14.25, y), part=i) for i, y in enumerate((8.25, 3.75, 12.75))]
    heads = [('L', 0, 0, arrowhead((4.25, y), way, 2.25)) for y, way in ((2.25, -90), (14.25, 90))]
    add('line-height', 'square', *rows, pen((4.25, 3.15), (4.25, 13.35)), *heads)
    # The tick in the room that an A leaves at its side. Below the letter it made the two fall down the diagonal.
    add('spell-check', 'square', *capital_a(5.75, 2.75, 13.75, 4, 10.25), *tick(11.875, 3.75), pivots=[(5.75, 8.25), (11.875, 3.75)])
    tray = bend([(1.75, 12), (1.75, 14.25), (14.25, 14.25), (14.25, 12)], 1)
    add('whole-word', 'square', *small_a(4, 9.25), *small_b(12, 1.75, 9.25), tray)
    # The head brings a piece of its line along, which lies on the bend, so that the line gets longer as it goes.
    # The bend is wider than the way from the first line, for the head has to have white over it too.
    bow = curve(0, line((1.75, 6.25), (11.5, 6.25)), circle_arc(11.5, 9, 2.75, -90, 90), line((11.5, 11.75), (10.75, 11.75)))
    add('text-wrap', 'square', pen((1.75, 1.75), (14.25, 1.75)), bow, pen((1.75, 11.75), (4.75, 11.75)), pen((11.25, 11.75), (9.15, 11.75), part=1),
        ('L', 1, 0, arrowhead((8.25, 11.75), 180, 2.5)))
    # The bar is a part of its own: a product gives it the colour that is chosen.
    add('text-color', 'square', *capital_a(8, 1.75, 10.25, 4, 7.25), *plates(1, box(2, 12.25, 14, 14.75, 1.25)))
    # A plain T: what is left once the formatting is gone. The serifs of `doc-type` crowded the cross.
    add('clear-formatting', 'square', *capital_t(6.25, 2.75, 13.25, 4.5), *cross(*CORNER), pivots=[(6.25, 8), CORNER])
    letter = pen((1.75, 2.75), (1.75, 13.25)), pen((6.75, 2.75), (6.75, 13.25)), pen((1.75, 7.75), (6.75, 7.75))
    for n in (1, 2, 3):
        add(f'doc-heading-{n}', 'square', *letter, *numeral(n, 10.25, 13.25))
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
    # as the others it was a picture of its own.
    beam = [bend([(12.25+k, 1.75), (12.25, 1.75), (12.25, 14.25), (12.25+k, 14.25)], [0, 1.5, 1.5, 0]) for k in (-2, 2)]
    add('text-select', 'square', *[pen((1.75, y), (7.25, y)) for y in (2.75, 13.25)], *plates(0, box(1, 6.5, 9.75, 9.5, 1)), *beam)
    # Each about half as thick again as the one above. With smaller steps they were three equal lines beside a heavy pen.
    add('line-weight', 'square', pen((1.75, 2.25), (14.25, 2.25)), *plates(0, box(1, 5.75, 15, 8.5, 1.25), box(1, 11, 15, 15, 2)))


def draw(add):
    keys(add)
    comparisons(add)
    currencies(add)
    code(add)
    letters(add)
