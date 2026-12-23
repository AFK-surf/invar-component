"""Marks in a bubble and in a ring, wands, what is selected, a sheet that is turned and a thing that is scaled."""
from icon_bodies import CHAT, carved, dot, sparkle
from icon_cut import AIR, bar, box, cut, disc, ease, grow, pen, plates, rails
from icon_geom import polar
from icon_parts import DASHED_SQUARE, bend, yielding
from icon_shards.shard_a_nav_edit import _quill
from icon_shards.shard_zn_arrows import quarter_arrow


def written(add, name, body, tip=-3.6, pivot=(8, 8)):
    """The language of `compose`: the wall is open at its upper right, and one slim solid pencil goes in through the gap, two units from either
    end of the wall as it is there. Only its barrel makes the gap: its point stands in the white and would take a bite of the wall beyond. The
    bay of the solid runs on past the end of the pencil, or a rest of the corner stays before it."""
    quill, barrel = _quill(tip=tip), grow(bar((9, 7), (16, 0), 2.5, False), 2-AIR)
    add(name, 'square', *rails(0, yielding(body, barrel)), *plates(1, quill), pivots=[pivot, (9, 7)],
        solid=(*plates(0, ease(cut(body, grow(_quill(tip=tip, end=12), 1.25)), .5)), *plates(1, quill)), seated=False)


def marks_and_wands(add):
    # The bubble of every chat, so that it stands in a row with them. It is not as high as the sheet of `compose`, so the pencil is shorter.
    written(add, 'chat-pen', CHAT.shape(), -2.25, CHAT.pivot)
    hub, r = (7.5, 8.5), 6.5
    written(add, 'circle-pen', disc(*hub, r))
    # The star in the gap and not a pencil, where it stands in `chat-sparkle` and with the same bay. The wand is as long as the ring leaves room for:
    # short, it was the hand of a dial. It stays clear of the ring: with its end through the ring it was a magnifying glass, and right across
    # the ring it was a strike. In the solid it ends sooner, or its slot runs into the bay of the star.
    ring, star, stick = disc(*hub, r), (12.25, 3.75), lambda x: [('L', 0, 0, [(5.25, 10.75), (x, 16-x)])]
    add('circle-wand', 'square', *rails(0, yielding(ring, disc(*star, 3))), *stick(9.25), *plates(1, sparkle(*star)), pivots=[(8, 8), star],
        solid=(*plates(0, ease(cut(ring, disc(*star, 3.75)), .5)), *carved(stick(8.25), True), *plates(1, sparkle(*star))), seated=False)
    # The rays begin so far from the tip that a whole unit of white lies between two of them, and two thirds of one under the heavy pen. They
    # are one part, as those of `fireworks`.
    tip = 9, 7
    add('wand-rays', 'square', pen((1.75, 14.25), tip), *[pen(polar(*tip, 3.5, a), polar(*tip, 5.25, a), part=1) for a in range(-135, 46, 45)],
        pivots=[(8, 8), tip])


def selections(add):
    # What is chosen, in the frame of `square-dashed`. All of it fills the frame but for two units of white, and the half is the left half of that
    # very block: smaller, the whole was a stop in the middle of the frame, and lower than its own half. There is no ring of dashes about a
    # disc: that is `status-waiting`.
    a, b = 4.5, 11.5
    for name, right, r in (('select-all', b, 1.25), ('select-half', 8, [1.25, .5, .5, 1.25])):
        add(name, 'square', *DASHED_SQUARE, *plates(1, box(a, a, right, b, r)), pivots=[(8, 8), (8, 8)])
    # Each pin runs on into one long side of the piece, so that nothing ends beside a line. The piece is as low as a line of words: as high as
    # it can be, it was `crop` at 12 px, and the heads sat on it without a neck.
    x, y, r = 2.75, 5.75, 1.75
    pins = [bend([(a, b), (a, c), (d, c)], [0, 1, 0]) for a, b, c, d in ((x, 1+r, 16-y, 16-x), (16-x, 15-r, y, x))]
    heads = [*dot(x, 1+r, r, 0), *dot(16-x, 15-r, r, 0)]
    add('selection-pins', 'square', *pins, *heads, solid=(*plates(0, box(x, y, 16-x, 16-y, [.25, 1, .25, 1])), *pins, *heads), pivots=[(8, 8)])


def changes(add):
    # One sheet, upright and lying, under the arrow of `rotate-right`. An arrow at the corner across from it as well leaves the sheet two and a
    # half units: that is `screen-rotate`, whose phone leans to have room.
    for name, (w, h), start in (('rotate-portrait', (7, 11), 250), ('rotate-landscape', (11, 7), 225)):
        run, head, hub = quarter_arrow(start)
        add(name, 'square', ('B', 0, 9, [(1, 15-h), (1+w, 15-h), (1+w, 15), (1, 15)]), ('U', 1, 0, run), ('L', 1, 0, head), pivots=[(8, 8), hub])
    # The lines of `axis` and the grips of `bounding-box`. Discs for grips made a molecule of it.
    o, ends = (5.75, 10.25), ((5.75, 2.75), (13.25, 10.25), (2.75, 13.25))
    add('scale-3d', 'square', *[('S', 0, 0, [o, end]) for end in ends], *plates(1, *[box(a-1.75, b-1.75, a+1.75, b+1.75, 1) for a, b in ends]),
        pivots=[(8, 8), (8, 8)])


def draw(add):
    marks_and_wands(add)
    selections(add)
    changes(add)
