"""What is bought, carried and handed over: ways to pay, bags, passes and records, then a few things of play and nature."""
from math import degrees

from icon_bodies import BOARD, CLIPBOARD, carved
from icon_cut import bar, box, cut, disc, ease, pen, plates, poly, rail, shell, solid
from icon_geom import arrowhead, belt, chain, circle_arc, fillet_chain, line, polar, round_arrow, spin, valley
from icon_parts import bend, curve, engraved, lean, marked, ring_


def dollar(x, y, r, part=0):
    """The sign of `coin`: two arcs that turn into each other, and a stroke above and below."""
    top, low = circle_arc(x, y-r, r, -20, -270), circle_arc(x, y+r, r, -90, 160)
    low[0] = top[-1]
    return ('Q', part, 0, chain(top, low)), *[('G', part, 0, [(x, y+s*2*r), (x, y+s*(2*r+.75))]) for s in (-1, 1)]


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
    # The head takes the upper left of the ring, so the middle of its white, where the sign stands, lies to the right. The sign is as
    # large as in `coin`: its two bays are a pen wide, or it is a knot.
    back, tip = round_arrow(arm=3.25, left=True)
    add('refund', 'disc', *dollar(8.75, 8, 1.5), ('U', 1, 0, back), ('S', 1, 0, tip), pivots=[(8, 8), (8, 8)])
    # The flap hangs well down and the seal is small: high up under a large one it was the band of a ball.
    add('red-envelope', 'upright', *shell(0, box(2, 1, 14, 15, 2.25)), ('Q', 1, 0, circle_arc(8, -3, 10.5, 121, 59)), *plates(1, disc(8, 7.5, 1.75)),
        pivots=[(8, 8), (8, 5)])


def bags(add):
    # The flap is a line and there is white in it. Filled, with its clasp, it was the weight of a kettlebell. In the solid its line
    # ends inside the bag: run out through the upper edge it leaves two points there.
    body = poly([(2.25, 6), (13.75, 6), (15, 14.5), (1, 14.5)], [2, 2, 2.25, 2.25])
    hold = curve(0, line((4.75, 6.5), (4.75, 5)), circle_arc(8, 5, 3.25, 180, 360), line((11.25, 5), (11.25, 6.5)))
    flap = lambda x, y: bend([(x, y), (4.75, 10.25), (11.25, 10.25), (16-x, y)], [0, 1.25, 1.25, 0])
    add('handbag', 'square', *shell(0, body), hold, flap(3, 6.75), pivots=[(8, 1.75)], solid=(*plates(0, *engraved(body, flap(3.75, 8.25))), hold))
    # A low handle as round as the ends of the bag, and the two straps that go round it. A tall one with straight sides ran on
    # in the straps and was one long loop.
    roll = box(1, 6, 15, 14.5, 2.75)
    hold = curve(0, circle_arc(8, 6.5, 3.25, 180, 360))
    add('gym-bag', 'square', *shell(0, roll), hold, *[pen((x, 7), (x, 13.5)) for x in (4.75, 11.25)], pivots=[(8, 3.25)],
        solid=(*plates(0, *engraved(roll, *[pen((x, 8.5), (x, 12)) for x in (4.75, 11.25)])), hold))
    # A carton whose flaps stand open, and the chopsticks in it. A bag alone was a jar, a pail is the bucket, and a cup beside a
    # bag was a bin.
    carton = poly([(1.25, 5.5), (4.25, 7.5), (11.75, 7.5), (14.75, 5.5), (13, 15), (3, 15)], [.75, .5, .5, .75, 1.75, 1.75])
    sticks = [pen((x, 7.75), (x+3.25, 1.75)) for x in (6, 9.25)]
    add('takeaway', 'square', *shell(0, carton), *sticks, solid=(*plates(0, carton), *sticks))


def papers(add):
    # A plane says what it is a pass for, where a line and a code said only that it is a ticket. It is three lines of the pen: its
    # body, its wings and its tail.
    slip, x, y = ease(cut(box(2, 1, 14, 15, 2.25), disc(2, 11.25, 1.25), disc(14, 11.25, 1.25)), .25), 8, 7
    wings = lambda half, tip, root: ('U', 1, 0, fillet_chain([(x-half, tip), (x, root), (x+half, tip)], [0, .25, 0]))
    plane = ('L', 1, 0, [(x, y-2.75), (x, y+2.25)]), wings(3, y+1, y-1.25), wings(1.5, y+2.75, y+2)
    add('boarding-pass', 'upright', *shell(0, slip), *carved(plane), pivots=[(8, 8), (8, 8)])
    # It lies, as a card does, and so the key has a shaft of some length.
    card = box(1, 2.5, 15, 13.5, 2.5)
    blade = carved([pen((7.5, 7.75), (11.75, 7.75)), pen((11.75, 7.75), (11.75, 10.25))])
    add('key-card', 'tray', *shell(0, card), ring_(5.75, 7.75, 2.5), *blade,
        solid=(*plates(0, card), ('Q', 0, 0, circle_arc(5.75, 7.75, 1.75, 0, 359)), *blade))
    # The heart is drawn as the board is. As solid as the clip it was the darker of two lumps.
    add('medical-record', 'upright', *CLIPBOARD, *shell(1, small_heart(8, 9.5, 1.75)), pivots=[(8, 8), (8, 9.5)],
        solid=(*plates(0, cut(solid(BOARD), small_heart(8, 9.5, 1.5))), CLIPBOARD[1], *plates(1)))
    # An A with a narrow flat top: a pointed one has a white too small for 12 px, and a round one is an arch.
    cover, leaves = (box(2.25, y, 13.75, 15, [2.25, .75, .75, 2.25]) for y in (1, 10.5))
    letter = bend([(5.25, 8.75), (7.25, 4), (8.75, 4), (10.75, 8.75)], [0, .75, .75, 0]), pen((6, 7.25), (10, 7.25))
    add('dictionary', 'upright', *shell(0, cover), *shell(0, leaves), *letter,
        solid=plates(0, *engraved(cover, pen((3.5, 11.5), (15, 11.5)), *letter)))


def play(add):
    pole = pen((2.75, 2.75), (2.75, 14.25))
    # Three white fields make a chequer, two were blocks. They stand a little apart at their corners, so the dark is one plate.
    white = [box(*f, .5) for f in ((3.5, 2.5, 6.5, 5.5), (10.5, 2.5, 13.5, 5.5), (6.75, 6, 10.25, 9))]
    add('flag-checkered', 'square', pole, ('A', 1, 6, [(2, 9.75), (2, 1), (15, 1), (15, 10.5), (3, 10.5)]),
        *plates(1, cut(box(2.25, 1.25, 14.75, 10.25, [1.25, 1.25, 1.25, .25]), *white)), pivots=[(2.75, 14.25), (2.75, 5.5)],
        solid=(pole, ('B', 1, 6, [(2, 1), (15, 1), (15, 10.5), (2, 10.5)]), *[('Q', 1, 0, rail(f[0], True)) for f in white]))
    # Six ways out of an empty middle, and the way it came up is one of them, twice as long as the rays. As short as they are,
    # it was the stem of a flower. The rays are long and begin near the middle: short ones round a wide one are loose strokes.
    core, came, near = (8.5, 6.25), 110, 2.5
    end = polar(*core, near, came)
    hub, turn_ = polar(*end, 9, came+90), degrees(6/9)
    add('fireworks', 'square', curve(0, circle_arc(*hub, 9, came-90+turn_, came-90)),
        *[('L', 1, 0, [polar(*core, near, came+a), polar(*core, 5.25, came+a)]) for a in range(60, 360, 60)], pivots=[(8, 14), core])


def nature(add):
    # Three bends round one middle, each the next one turned by a third. The bends are full and the arrows short, so there is more
    # air between them than their heads have in them.
    mid, in_ = (8, 8.75), 4.25
    top, right = polar(*mid, 2*in_, -90), polar(*mid, 2*in_, 30)
    at = lambda p, q, t: (p[0]+(q[0]-p[0])*t, p[1]+(q[1]-p[1])*t)
    tail, tip = at(top, polar(*mid, 2*in_, 150), .33), at(top, right, .5)
    turn_ = ('U', fillet_chain([tail, top, polar(*tip, -.9, 60)], 2.5)), ('L', arrowhead(tip, 60, 2.25))
    add('recycle', 'disc', *[(kind, 0, 0, spin(pts, t, mid)) for t in (0, 120, 240) for kind, pts in turn_], pivots=[mid])
    small, large = (8, 3.75, 3.75), (8, 11, 4.5)
    waist = [(*valley(small[:2], small[2], large[:2], large[2], 1.5, s), -1.5) for s in (-1, 1)]
    nut = lean(solid(belt(small, waist[0], large, waist[1])))
    # The ribs of a shell, set off from each other. One in each half was a bone.
    ribs = [lean(bar(p, q)) for p, q in (((8, 2.25), (8, 5.25)), ((6.75, 10), (6.75, 12.5)), ((9.25, 9), (9.25, 11.5)))]
    marked(add, 'peanut', 'square', nut, *ribs, pivots=[(8, 8), (8, 8)])
    # An ear, a neck and a muzzle, all of straight sides and full rounds. The one hollow is the throat.
    head = poly([(9, .75), (14.75, 3.5), (14.75, 15), (7.75, 15), (8.75, 9.75), (4.75, 13), (1.25, 9.75)], [.75, 5, .75, .75, 1, 1.75, 1.75])
    marked(add, 'horse', 'square', head, disc(8.75, 6.5, 1), pivots=[(11, 15), (8.75, 6.5)])


def draw(add):
    for part in (pay, bags, papers, play, nature):
        part(add)
