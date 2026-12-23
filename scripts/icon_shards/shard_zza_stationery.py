"""Paper and what works on it: more clipboards, a line drawn, a field filled in, and what lies on a desk or stands before a class."""
from icon_bodies import CLIPBOARD, FIELD, LEAF, PAD, arrow, before, carved, little_heart, open_frame, pencil
from icon_cut import apart, box, cut, disc, ease, grow, join, pen, plates, poly, round_, shell, solid, turn
from icon_geom import chain, circle_arc, polar, valley
from icon_parts import bend, engraved, lean, leaned, steady
from icon_shards.shard_zd_folders_editing import lead
from icon_shards.shard_zo_files_folders import coming_round


def boards(add):
    # As `clipboard-check`: the board of the solid gives way to its clip, so its white is lower.
    wall, clip = CLIPBOARD
    board = ease(cut(poly([(2, 2.5), (14, 2.5), (14, 15), (2, 15)], [1.5, 1.5, 2.5, 2.5]), grow(solid(clip[3]))), .25)

    def holds(name, mark, low):
        add('clipboard-'+name, 'upright', wall, clip, *carved(mark), pivots=[(8, 8), (8, 9.25)], solid=(*steady(0, board), clip, *carved(low, True)))

    # The arrow of `file-up`: any smaller it was the plus of `clipboard-plus` at 12 px. The one that lies has more room and takes it for its
    # shaft, or its head is all that is seen of it.
    holds('up', arrow(8, 9.25, -90), arrow(8, 10.5, -90))
    holds('right', arrow(8, 9.25, 0, 2.75), arrow(8, 10.25, 0, 3))
    holds('heart', plates(1, little_heart(8, 8.25, 1.5, 6.75)), plates(1, little_heart(8, 9.5, 1.5, 6.75)))
    # The arrow of `file-sync` before the board of `clipboard-clock`. What is left of its right shoulder is thin, and keeps its size.
    arrow_, ring, at = coming_round()
    walls = [(kind, part, PAD.side, pts) for kind, part, _, pts in open_frame(PAD.outline, PAD.side/2, ring)]
    left = ease(cut(poly(PAD.outline, [1.5, 1.5, 2.5, 2.5]), grow(solid(PAD.rest[0][3])), grow(ring)), .5)
    add('clipboard-sync', PAD.family, *walls, *PAD.rest, *arrow_, pivots=[(8, 8), at], solid=(*steady(0, left), *PAD.rest, *arrow_))


def drawing(add):
    # Over the whole width of its line, as in `eraser-line`: over a short one at its side it is `edit`.
    (body, band), line_ = pencil(half=3.1, band=2.9, box=(2.5, 1, 13.75, 12.25)), pen((1.75, 14.25), (14.25, 14.25))
    add('pencil-line', 'square', line_, ('B', 1, 5, body), pivots=[(8, 8), (7.25, 7.25)], solid=(line_, ('B', 1, 5, body), ('G', 1, 0, band)))


def filling_in(add):
    # The field of `form` with the pencil of `file-pen` in its corner. As there, the solid has a word in it.
    body, _, mass, slit = lead()
    before(add, 'form-pen', FIELD, [('B', 1, 5, body)], join(mass, box(11.5, 11.5, 30, 30)), (10.25, 11.5),
           [*carved([pen((4.25, 7), (6.25, 7))], True), *plates(1, *apart(ease(cut(mass, slit), .25)))])
    # A bin of its own small size: that of `trash` made smaller had walls that met. Its lid is the part that moves, and its pail a mass. The page
    # leaves half a unit more over the lid than beside it, for its corner to rise into.
    x, lid, foot = 11.25, 8.75, 15
    pail = poly([(x-2.75, lid+1.75), (x+2.75, lid+1.75), (x+2.25, foot), (x-2.25, foot)], [.25, .25, 1, 1])
    grip = box(x-1.25, lid-1.75, x+1.25, lid+.25, [.75, .75, .25, .25])
    room = box(x-3.5, lid-2.5, 20, 20, 1)
    # The turned corner of the page is cut square, as in `file-sync`, or it is a fin over the lid.
    before(add, 'file-trash', LEAF, [*plates(0, pail), pen((x-2.75, lid), (x+2.75, lid), part=1), *plates(1, grip)], room, (x-2.75, lid),
           plate=ease(cut(LEAF.shape(), grow(room), box(11.5, -4, 20, 20)), .5))


def desk(add):
    # Open as a hand holds it: closed it was a box. The base turns up at the back and ends in the arm, where its hinge is, so the two are one
    # line. The arm is round in front, where the hand strikes it, and flat below.
    hub = 12.25, 8.75
    base, arm = bend([(1.75, 14.25), (hub[0], 14.25), hub], [0, 2, 0]), poly([(1, 2.5), (15, 5.75), (15, 10.5), (1, 7.5)], [3.25, 2, 2.25, .75])
    add('stapler', 'square', base, *shell(1, arm), pivots=[(8, 8), hub], solid=(base, *plates(1, arm)))
    # The waist where two fingers hold it, and on it the blade with its screw. The blade stands askew, as it does to the pencil, and is as
    # large as the block has room for: a smaller one was a leaf on a card at 16 px.
    top, foot = (13, 2.5, 1.5), (13, 13.5, 1.5)
    waist = max((valley(top[:2], top[2], foot[:2], foot[2], 14, side) for side in (1, -1)), key=lambda p: p[0])
    back = lambda p: (16-p[0], *p[1:])
    block = round_(top, (*waist, -14), foot, back(foot), back((*waist, -14)), back(top))
    blade, screw = turn(box(5.75, 4, 10.25, 12, .75), 20, (8, 8)), disc(8, 8, 1.25)
    add('sharpener', 'square', *shell(0, block), *plates(0, cut(blade, screw)), solid=plates(0, cut(block, blade), screw))
    # A blunt cone nearly as wide as its paper, and two bands round that, each as far from its end. With a narrow tip it was a marker, with one
    # band `highlighter`, and with a point it is `pencil`.
    end, shoulder, tip, bands = -1, 11.5, 16.25, (3, 7.75)
    paper = poly([(4.75, end), (11.25, end), (11.25, shoulder), (4.75, shoulder)], [1, 1, .75, .75])
    wax = lambda y: poly([(5.5, y), (10.5, y), (9.25, tip), (6.75, tip)], [.25, .25, 1, 1])
    add('crayon', 'square', *shell(0, lean(paper)), *plates(0, lean(wax(shoulder-.75))), *[leaned(0, (5.5, y), (10.5, y)) for y in bands],
        pivots=[(6.5, 9.5)], solid=plates(0, *engraved(lean(paper), *[leaned(0, (3, y), (13, y)) for y in bands]), lean(wax(shoulder+1))))
    # It stands on a shelf and shows its back, with the label and the hole for a finger, and its side runs away from the eye. The back alone, seen
    # from the front, was a switch, and beside a flat cover it was `book-closed`.
    case, label, hole = poly([(1, 1), (9, 1), (14, 2.5), (14, 13.5), (9, 15), (1, 15)], [1.5, .5, 1.5, 1.5, .5, 1.5]), box(3.5, 4, 6.5, 7.5, .5), disc(5, 10.75, 1)
    add('binder', 'square', *shell(0, case), pen((8.25, 1.75), (8.25, 14.25)), *plates(0, label, hole),
        solid=plates(0, *engraved(cut(case, label, hole), pen((8.75, -1), (8.75, 17)))))


def standing(add):
    # On two feet, where `presentation` hangs from its rail and stands on spread legs. The line is one that a hand drew, and ends no higher than
    # it began: rising it was a chart.
    x, y = polar(0, 0, 2.5, 40)
    ink = 'Q', 1, 0, chain(circle_arc(8-x, 6.5+y, 2.5, 220, 320), circle_arc(8+x, 6.5-y, 2.5, 140, 40))
    add('whiteboard', 'square', ('B', 0, 7, [(1, 1.5), (15, 1.5), (15, 11.5), (1, 11.5)]), ink,
        *[p for x in (4, 12) for p in (pen((x, 11), (x, 14.25)), pen((x-1.5, 14.25), (x+1.5, 14.25)))], pivots=[(8, 8)]*2)
    # The canvas is wider than high and stands on a ledge that is wider still, and the mast looks out over it. A narrow one on a long ledge was
    # a bag on a bench. In the solid it is one with its ledge: with air between them, and a third leg, it was a grill.
    left, top, ledge = 2.5, 3, 10.25
    legs = [pen((8, 1.75), (8, top+.75)), pen((1.75, ledge), (14.25, ledge)), *[pen((8-s*3, ledge), (8-s*4.75, 14.25)) for s in (1, -1)]]
    canvas = bend([(left+.75, ledge), (left+.75, top+.75), (15.25-left, top+.75), (15.25-left, ledge)], [0, .5, .5, 0])
    add('easel', 'square', canvas, *legs, solid=(*plates(0, box(left, top, 16-left, ledge+.5, [1.25, 1.25, .25, .25])), *legs))


def written(add):
    # The knobs at the ends of the roller say typewriter: without them sheet and roller were a hat. The case leaves the roller a whole unit
    # inside them, or there is a needle of white under each. Two rows of keys, set off as they are in life: one row over a space bar was a
    # face under that hat. As in `keyboard` they keep their size under the bold pen.
    roll, keys = 5.75, [(x, y) for y, row in ((8.75, (6.75, 9.25)), (11.25, (5.5, 8, 10.5))) for x in row]
    roller = [pen((1.75, roll), (14.25, roll)), *[pen((x, roll-.75), (x, roll+.75)) for x in (1.75, 14.25)]]
    sheet = bend([(5, roll), (5, 1.75), (11, 1.75), (11, roll)], [0, .5, .5, 0], 1)
    front = poly([(3.75, roll+1.75), (12.25, roll+1.75), (14.5, 15), (1.5, 15)], [.25, .25, 1.75, 1.75])
    add('typewriter', 'square', *roller, bend([(4.5, roll), (2.25, 14.25), (13.75, 14.25), (11.5, roll)], [0, 1.5, 1.5, 0]),
        *[('O', 0, 0, [key, (.75, 0)]*2) for key in keys], sheet, pivots=[(8, 8), (8, roll)],
        solid=(*plates(0, cut(front, *[disc(x, y+1, .75) for x, y in keys])), *roller, sheet),
        body=plates(0, poly([(4.5, roll), (11.5, roll), (13.75, 14.25), (2.25, 14.25)], [0, 0, 1.5, 1.5])))
    # The stamp in its corner, and what is written beside and under it. With the line down its middle, as it is printed, it was `dashboard`.
    add('postcard', 'square', ('B', 0, 9, [(1, 2), (15, 2), (15, 14), (1, 14)]), *plates(0, box(9, 4.5, 12.5, 8, .5)),
        *[('G', 0, 0, [(4.25, y), (end, y)]) for end, y in ((6.5, 7.25), (9.5, 10.75))])
    # The bites are as wide as the teeth between them, and a pixel each at 16. Drawn with the pen they were a cog. The edge is a mass that
    # keeps its size, since its inner side is straight, and in the mean it is as thick as the pen.
    places = [(x, y) for x in (4.5, 8, 11.5) for y in (1, 15)]+[(x, y) for x in (2, 14) for y in (4.5, 8, 11.5)]
    paper, heart = ease(cut(box(2, 1, 14, 15, .75), *[disc(x, y, 1) for x, y in places]), .25), little_heart(8, 7, 1.5, 6.75)
    add('postage-stamp', 'upright', *steady(0, cut(paper, box(4, 3, 12, 13, .5))), *plates(0, heart), solid=plates(0, cut(paper, heart)))


def draw(add):
    def kept(name, *parts, **more):
        """In the box of the clipboard, the page and the field they stand beside, wherever their mark draws the middle to."""
        add(name, *parts, seated=False, **more)

    for part in (boards, filling_in):
        part(kept)
    for part in (drawing, desk, standing, written):
        part(add)
