"""More currencies, coins, geometric signs, shield, rosette and yield sign."""
from math import cos, pi, radians, sin, sqrt

from icon_bodies import RING, SHIELD, carved
from icon_cut import PEN, apart, bar, box, common, cut, disc, ease, grow, join, pen, plates, poly, rail, shell, shift
from icon_geom import belt, chain, circle_arc, fillet_chain, line, polar, valley
from icon_parts import bend, curve, ring_, steady


def g(*pts, part=0):
    return 'S', part, 0, list(pts)


def currencies(add):
    # Ruble: vertical stem, upper bowl resting on middle bar, lower cross-bar.
    add('currency-ruble', 'square',
        g((5.75, 14.25), (5.75, 1.75)),
        curve(0, line((5.75, 1.75), (10.0, 1.75)), circle_arc(10.0, 5.0, 3.25, -90, 90), line((10.0, 8.25), (3.25, 8.25))),
        g((3.25, 11.25), (10.5, 11.25)))
    # Shekel: left open hook descending to the right, interlocking with right open hook rising to the left.
    add('currency-shekel', 'square',
        bend([(2.5, 14.25), (2.5, 2.5), (9.5, 2.5), (9.5, 10.5)], [0, 1.25, 2.5, 0]),
        bend([(13.5, 1.75), (13.5, 13.5), (6.5, 13.5), (6.5, 5.5)], [0, 1.25, 2.5, 0]))
    # Tenge: two horizontal bars at top over a centered vertical stem.
    add('currency-tenge', 'square',
        g((2.5, 2.25), (13.5, 2.25)),
        g((2.5, 5.5), (13.5, 5.5)),
        g((8, 5.5), (8, 14.25)))
    # Tugrik: top bar and central stem crossed by two slanted bars.
    add('currency-tugrik', 'square',
        g((2.5, 2.25), (13.5, 2.25)),
        g((8, 2.25), (8, 14.25)),
        g((4, 8), (12, 6)),
        g((4, 11.25), (12, 9.25)))
    # Krona: kr letterform.
    add('currency-krona', 'square',
        pen((2.5, 2.25), (2.5, 13.75)),
        pen((2.5, 9.25), (6.75, 5.75)),
        pen((4.5, 7.75), (7.0, 13.75)),
        pen((10.25, 6.0), (10.25, 13.75)),
        curve(0, circle_arc(12.25, 7.75, 2.0, -180, -35)),
        pivots=[(8, 8)])
    # Singapore dollar: S$ with short stubs matching currency-dollar.
    s_arc = curve(0, line((6.0, 4.25), (3.5, 4.25)), circle_arc(3.5, 6.0, 1.75, -90, -270),
                  line((3.5, 7.75), (4.25, 7.75)), circle_arc(4.25, 9.75, 2.0, -90, 90), line((4.25, 11.75), (1.75, 11.75)))
    d_arc = curve(0, line((14.0, 4.25), (11.5, 4.25)), circle_arc(11.5, 6.0, 1.75, -90, -270),
                  line((11.5, 7.75), (12.25, 7.75)), circle_arc(12.25, 9.75, 2.0, -90, 90), line((12.25, 11.75), (9.75, 11.75)))
    add('currency-singapore-dollar', 'square',
        s_arc, d_arc, pen((12.0, 1.75), (12.0, 3.75)), pen((12.0, 12.25), (12.0, 14.25)), pivots=[(8, 8)])


def coins(add):
    s = lambda *pts: ('S', 1, 0, list(pts))
    signs = {
        'won': [
            s((5.0, 5.75), (6.25, 10.25), (8.0, 6.75), (9.75, 10.25), (11.0, 5.75)),
            s((4.25, 8.25), (11.75, 8.25)),
        ],
        'ruble': [
            s((6.75, 11.5), (6.75, 4.75)),
            curve(1, line((6.75, 4.75), (8.75, 4.75)), circle_arc(8.75, 6.5, 1.75, -90, 90), line((8.75, 8.25), (5.25, 8.25))),
            s((5.25, 10.25), (9, 10.25)),
        ],
        'shekel': [
            bend([(5.5, 10.75), (5.5, 5.25), (8.75, 5.25), (8.75, 9)], [0, .75, 1.5, 0], part=1),
            bend([(10.5, 5.25), (10.5, 10.75), (7.25, 10.75), (7.25, 7)], [0, .75, 1.5, 0], part=1),
        ],
        'tenge': [
            s((5.75, 5.25), (10.25, 5.25)),
            s((5.75, 7.5), (10.25, 7.5)),
            s((8, 7.5), (8, 11.25)),
        ],
        'tugrik': [
            s((5.75, 5.25), (10.25, 5.25)),
            s((8, 5.25), (8, 11.25)),
            s((5.75, 8.5), (10.25, 7.25)),
            s((5.75, 10.25), (10.25, 9)),
        ],
        'krona': [
            s((4.75, 5.75), (4.75, 10.25)),
            s((4.75, 8.5), (6.75, 6.75)),
            s((5.75, 7.75), (7.0, 10.25)),
            s((9.75, 6.75), (9.75, 10.25)),
            curve(1, circle_arc(11.0, 7.75, 1.25, -180, -50)),
        ],
    }
    for name, lines in signs.items():
        add('coin-'+name, 'disc', RING, *carved(lines, True), pivots=[(8, 8)]*2)


def yield_sign(add):
    # Inverted road yield triangle; outline keeps outer frame only, solid cuts inner triangle.
    outer = poly([(0.5, 1.0), (15.5, 1.0), (8.0, 15.0)], 1.25)
    inner = poly([(4.75, 4.25), (11.25, 4.25), (8.0, 10.25)], .5)
    add('yield-sign', 'triangle', *shell(0, outer),
        solid=plates(0, cut(outer, inner)))


def rosette(add):
    # Scalloped 8-lobe badge above two rounded ribbon tails.
    cy = 6
    lobes = [(*polar(8, cy, 4, a-22.5), 1.5) for a in range(-90, 270, 45)]
    clefts = [(*valley(a[:2], 1.5, b[:2], 1.5, 1.75, -1), -1.75) for a, b in zip(lobes, lobes[1:]+lobes[:1])]
    badge = belt(*[w for pair in zip(lobes, clefts) for w in pair])
    tail_l = pen((6.25, 10.75), (4.5, 14.25), part=0)
    tail_r = pen((9.75, 10.75), (11.5, 14.25), part=0)
    inner = disc(8, cy, 2)
    add('rosette', 'upright', ('V', 0, 0, badge), tail_l, tail_r,
        pivots=[(8, cy)],
        solid=(('V', 0, 0, badge), *plates(0, inner), tail_l, tail_r))


def shield_checkered(add):
    # Shield divided into 2x2 quadrants clipped cleanly to SHIELD inner wall with even cross gap.
    inner_body = grow(SHIELD.shape(), -PEN / 2)
    quads = apart(cut(inner_body, box(0, 7.25, 16, 8.25, 0), box(7.5, 0, 8.5, 16, 0)))

    def ctr(sh):
        pts = [p for seg in sh[0] for p in seg[1:] if isinstance(p, tuple)]
        return sum(p[0] for p in pts) / len(pts), sum(p[1] for p in pts) / len(pts)

    tl_br = [ease(q, .25) for q in quads if (ctr(q)[0] < 8) == (ctr(q)[1] < 7.75)]
    tr_bl = [ease(q, .25) for q in quads if (ctr(q)[0] < 8) != (ctr(q)[1] < 7.75)]
    add('shield-checkered', SHIELD.family, *steady(0, *tl_br), SHIELD.wall(),
        pivots=[SHIELD.pivot], seated=False,
        solid=(SHIELD.wall(), *[('Q', 0, 0, rail(q[0], True)) for q in tr_bl]))


def right_triangle_split(add):
    # Right triangle split cleanly into two smaller triangles by an altitude line.
    tri = poly([(1.0, 1.0), (1.0, 15.0), (15.0, 15.0)], .75)
    t1 = poly([(1.0, 1.0), (1.0, 13.0), (7.5, 7.5)], [.75, .5, .5])
    t2 = poly([(3.0, 15.0), (15.0, 15.0), (9.0, 9.0)], [.5, .75, .5])
    split = pen((1.75, 14.25), (8.0, 8.0))
    add('right-triangle-split', 'square', *shell(0, tri), split,
        pivots=[(8, 8)],
        solid=plates(0, t1, t2))


def draw(add):
    for part in (currencies, coins, yield_sign, rosette, shield_checkered, right_triangle_split):
        part(add)
