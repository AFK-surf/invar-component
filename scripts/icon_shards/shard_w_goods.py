"""What is bought, carried and handed over: ways to pay, bags, passes and records, then a few things of play and nature."""
from math import degrees, sqrt

from icon_bodies import BOARD, CLIPBOARD, carved
from icon_cut import box, cut, disc, ease, pen, plates, poly, rail, ribbon, shell, solid
from icon_geom import arrowhead, belt, circle_arc, circle_circle_intersect, fillet_chain, line, polar, spin, valley
from icon_parts import bend, curve, engraved, lean, marked, ring_, steady, wall


def money_back(x, tip):
    """The sign of `currency-dollar` about x. The lower end of its S runs on, level, into an arrow that goes back to `tip`."""
    bowl = x-1.25, 7.25-sqrt(1.5)
    spine = min((circle_circle_intersect(bowl, 5.25, (x, 8), 7, side)[0] for side in (1, -1)), key=lambda p: p[1])
    upper = [(x, 7.25, -3.5), (*bowl, -1.75), (*spine, -7)]
    letter = belt((*polar(x, 7.25, 3.5, -30), 0), *upper, *[(2*x-u, 16-v, -r) for u, v, r in reversed(upper)], (tip+.9, 12.25, 0), closed=False)
    return curve(0, letter), pen((x, 1.75), (x, 3.75)), pen((x, 12.25), (x, 14.25)), ('L', 0, 0, arrowhead((tip, 12.25), 180, 2.5))


def small_heart(x, y, r):
    """A heart as a mark: its middle at (x, y), its lobes of radius r."""
    left, right = (x-r, y-.75*r, r), (x+r, y-.75*r, r)
    return solid(belt(left, (*valley(left[:2], r, right[:2], r, .5, -1), -.5), right, (x, y+1.75*r-.5, .5)))


def pay(add):
    # The nearest arc is the source and stands, the two beyond it are the rings that leave it.
    add('contactless', 'square', *[curve(i, circle_arc(1, 8, r, -34, 34)) for i, r in enumerate((3.5, 7.5, 11.5))], pivots=[(1, 8)]*3)
    # The ribbon stands well off the middle and the box has no lid: that is what parts it from a present. The short line is that
    # of the credit card, in its place.
    card, line_, x = box(1, 5, 15, 14.5, 2.25), pen((4.25, 11), (6.75, 11)), 10.25
    bow = [bend([(x, 5.75), (x+s*1.5, 1.75), (x+s*3.75, 1.75), (x+s*3.75, 5.5), (x+s*1.5, 5.5)], [0, 1, 1.5, 1.5, 0]) for s in (-1, 1)]
    add('gift-card', 'square', *shell(0, card), pen((x, 6), (x, 13.5)), line_, *bow,
        solid=(*plates(0, *engraved(card, pen((x, 0), (x, 20)), line_)), *bow))
    # Money and the way back in one line. A dollar inside a ring with an arrow on it was a knot: there is no room for its two bays.
    add('refund', 'square', *money_back(10, 1.5), pivots=[(8, 8)])
    # The flap hangs well down: high up it was the band of a ball. A unit wider it was a purse.
    add('red-envelope', 'upright', *shell(0, box(2.5, 1, 13.5, 15, 2.25)), ('Q', 1, 0, circle_arc(8, -3, 10.5, 118, 62)), *plates(1, disc(8, 7.5, 2)),
        pivots=[(8, 8), (8, 5)])


def bags(add):
    # A wide low handle and one clasp that hangs from the edge. Under a narrow handle it is a padlock, the more so with a line in the middle, and
    # a flap from wall to wall is a stripe with a slit over it. In the solid a white line goes round the clasp and ends under the edge: run
    # out through it, the clasp was a loose pill in the white of the handle.
    body = poly([(2, 6), (14, 6), (15, 14.5), (1, 14.5)], [2, 2, 2.25, 2.25])
    hold = curve(0, line((3.75, 6.5), (3.75, 6.25)), circle_arc(8, 6.25, 4.25, 180, 360), line((12.25, 6.25), (12.25, 6.5)))
    clasp, seam = box(6.5, 6.5, 9.5, 9.75, [.25, .25, 1, 1]), ribbon(fillet_chain([(5.5, 7.5), (5.5, 10.5), (10.5, 10.5), (10.5, 7.5)], [1.5, 1.5]))
    add('handbag', 'square', wall(0, body), hold, *plates(0, clasp), pivots=[(8, 2)], solid=(*plates(0, cut(body, seam)), hold))
    # A low handle as round as the ends of the bag, and the two straps that go round it. A tall one with straight sides ran on
    # in the straps and was one long loop.
    roll = box(1, 6, 15, 14.5, 2.75)
    hold = curve(0, circle_arc(8, 6.5, 3.25, 180, 360))
    add('gym-bag', 'square', *shell(0, roll), hold, *[pen((x, 7), (x, 13.5)) for x in (4.75, 11.25)], pivots=[(8, 3.25)],
        solid=(*plates(0, *engraved(roll, *[pen((x, 8.5), (x, 12)) for x in (4.75, 11.25)])), hold))
    # A box under a rim that is a little wider, and the chopsticks in it. With its flaps open it had two ears and was a crown. A bag
    # alone was a jar, a pail is the bucket, and a cup beside a bag was a bin. Tall and with small corners, or it is a bowl.
    lip, sticks = pen((1.75, 6.25), (14.25, 6.25)), [pen((x, 6.25), (x+2.75, 1.75)) for x in (5.25, 9)]
    add('takeaway', 'square', lip, bend([(2.75, 6.25), (3.75, 14.25), (12.25, 14.25), (13.25, 6.25)], [0, 1, 1, 0]), *sticks,
        solid=(lip, *plates(0, poly([(2.25, 8), (13.75, 8), (13, 15), (3, 15)], [.25, .25, 1.75, 1.75])), *sticks))


def papers(add):
    # A plane says what it is a pass for, where a line and a code said only that it is a ticket. It is three lines of the pen: its
    # body, its wings and its tail.
    slip, x, y = ease(cut(box(2, 1, 14, 15, 2.25), disc(2, 11.25, 1.25), disc(14, 11.25, 1.25)), .25), 8, 7
    wings = lambda half, tip, root: ('U', 1, 0, fillet_chain([(x-half, tip), (x, root), (x+half, tip)], [0, .25, 0]))
    plane = ('L', 1, 0, [(x, y-2.75), (x, y+2.25)]), wings(3, y+1, y-1.25), wings(1.5, y+2.75, y+2)
    add('boarding-pass', 'upright', *shell(0, slip), *carved(plane), pivots=[(8, 8), (8, 8)])
    # It lies, as a card does, and so the key has a shaft of some length. A unit of white and more stands round it. A keyhole was a lock.
    card = box(1, 2.5, 15, 13.5, 2.5)
    blade = carved([pen((8, 7.75), (11.25, 7.75), (11.25, 10.25))])
    add('key-card', 'tray', *shell(0, card), ring_(6.25, 7.75, 2.5), *blade,
        solid=(*plates(0, card), ('Q', 0, 0, circle_arc(6.25, 7.75, 1.75, 0, 359)), *blade))
    # The heart is drawn as the board is. As solid as the clip it was the darker of two lumps.
    add('medical-record', 'upright', *CLIPBOARD, *shell(1, small_heart(8, 9.5, 1.75)), pivots=[(8, 8), (8, 9.5)],
        solid=(*plates(0, cut(solid(BOARD), small_heart(8, 9.5, 1.5))), CLIPBOARD[1], *plates(1)))
    # An A with a flat top: a pointed one has a white too small for 12 px, and a round one is an arch. Its bar is low, for the white over it is
    # what makes it a letter. The pages are one line from wall to wall. As a body of their own they had a second wall beside that of the cover,
    # and the two parted at every pen but one.
    cover = box(2.25, 1, 13.75, 15, [2.25, .75, .75, 2.25])
    letter = bend([(5.25, 8.75), (6.875, 4.25), (9.125, 4.25), (10.75, 8.75)], [0, .75, .75, 0]), pen((6, 7.5), (10, 7.5))
    add('dictionary', 'upright', *shell(0, cover), pen((3, 11.25), (13, 11.25)), *letter,
        solid=plates(0, *engraved(cover, pen((3.5, 11.5), (15, 11.5)), *letter)))


def play(add):
    pole = pen((2.75, 2.75), (2.75, 14.25))
    # Three white fields make a chequer, two were blocks. One stands over two: the other way about they are a face. They go up to the wall, which
    # is one with the pole, and stand a little apart at their corners, so the dark is one plate.
    white = lambda edge: [box(*f, .5) for f in ((6.75, 2.5-edge, 10.25, 5.625), (3.5-edge, 5.875, 6.5, 9+edge), (10.5, 5.875, 13.5+edge, 9+edge))]
    add('flag-checkered', 'square', pole, ('A', 1, 6, [(2, 9.75), (2, 1), (15, 1), (15, 10.5), (3, 10.5)]),
        *steady(1, ease(cut(box(2.5, 1.5, 14.5, 10, [1, 1, 1, .25]), *white(3)))), pivots=[(2.75, 14.25), (2.75, 5.5)],
        solid=(pole, ('B', 1, 6, [(2, 1), (15, 1), (15, 10.5), (2, 10.5)]), *[('Q', 1, 0, rail(f[0], True)) for f in white(0)]))
    # Six ways out of an empty middle, and the way it came up is one of them, twice as long as the rays. As short as they are,
    # it was the stem of a flower. The rays are long and begin near the middle: short ones round a wide one are loose strokes.
    core, came, near = (8.5, 6.25), 110, 2.5
    end = polar(*core, near, came)
    hub, turn_ = polar(*end, 9, came+90), degrees(6/9)
    add('fireworks', 'square', curve(0, circle_arc(*hub, 9, came-90+turn_, came-90)),
        *[('L', 1, 0, [polar(*core, near, came+a), polar(*core, 5.25, came+a)]) for a in range(60, 360, 60)], pivots=[(8, 14), core])


def nature(add):
    # Three bends round one middle, each the next one turned by a third. The bends are full and the arrows short, so there is more
    # air between them than their heads have in them. The heads are `S`, which stays where it is drawn: an `L` this far out moves as the
    # pen grows, and one head of the three was lopsided.
    mid, in_ = (8, 8.75), 4.25
    top, right = polar(*mid, 2*in_, -90), polar(*mid, 2*in_, 30)
    at = lambda p, q, t: (p[0]+(q[0]-p[0])*t, p[1]+(q[1]-p[1])*t)
    tail, tip = at(top, polar(*mid, 2*in_, 150), .275), at(top, right, .5)
    turn_ = ('U', fillet_chain([tail, top, polar(*tip, -.9, 60)], 2.25)), ('S', arrowhead(tip, 60, 2.25))
    add('recycle', 'disc', *[(kind, 0, 0, spin(pts, t, mid)) for t in (0, 120, 240) for kind, pts in turn_], pivots=[mid])
    small, large = (8, 3.75, 3.75), (8, 11, 4.5)
    waist = [(*valley(small[:2], small[2], large[:2], large[2], 1.5, s), -1.5) for s in (-1, 1)]
    nut = lean(solid(belt(small, waist[0], large, waist[1])))
    # One rib in each half, a plate that keeps its size: three lines grew into the wall with the pen and were a snout.
    ribs = [lean(box(7.25, y-1.125, 8.75, y+1.125, .75)) for y in (3.75, 11)]
    marked(add, 'peanut', 'square', nut, *ribs, pivots=[(8, 8), (8, 8)])
    # An ear, a neck and a muzzle, all of straight sides and full rounds. The one hollow is the throat.
    head = poly([(9, .75), (14.75, 3.5), (14.75, 15), (7.75, 15), (8.75, 9.75), (4.75, 13), (1.25, 9.75)], [.75, 5, .75, .75, 1, 1.75, 1.75])
    marked(add, 'horse', 'square', head, disc(8.75, 6.5, 1), pivots=[(11, 15), (8.75, 6.5)])


def draw(add):
    for part in (pay, bags, papers, play, nature):
        part(add)
