"""How a line ends and turns, how a move eases, signs of mathematics, and the two scales of a thermometer."""
from math import asin, degrees, sqrt

from icon_bodies import FILE
from icon_cut import PEN, apart, arc, bar, box, common, cut, disc, ease, grow, join, pen, plates, poly, rails, round_, shell, trim
from icon_geom import bearing, belt, chain, circle_arc, circle_circle_intersect, circle_line_tangent, line, polar, spin
from icon_parts import bead, bend, curve, engraved, numeral


def knot(x, y, half=2.5):
    """The point of `vector`. Inside a solid it gives half a unit on every side to the air round it."""
    return 'B', 0, 4*half-5, [(x-half, y-half), (x+half, y-half), (x+half, y+half), (x-half, y+half)]


def close_up(add, name, point, starts, wall, r, beyond=()):
    """A thick line seen so near that it has a wall, with its own axis in it. The axis comes from its `starts` to the `point` where the line ends
    or turns, which is a knot. A dot was lost in the corner, and on the end of the line it made an E of it. `r` is the round of the wall, and
    `beyond` the corner of the solid that lies outside the picture."""
    about = lambda half, corner: box(*[v+d for d in (-half, half) for v in point], corner)
    legs = [curve(0, line(p, polar(*point, 1.75, bearing(point, p)))) for p in starts]
    slots = [bar(point, polar(*point, 20, bearing(point, p))) for p in starts]
    rounds = [0]+[r]*(len(wall)-2)+[0]
    body = grow(poly([*wall, *beyond], rounds+[.5]*len(beyond)), PEN/2)
    add(name, 'square', *rails(0, trim(bend(wall, rounds)[3], about(1.75, .5))), *legs, knot(*point),
        solid=(*plates(0, *apart(ease(cut(body, join(about(3, 1.5), *slots))))), knot(*point, 2)),
        body=plates(0, poly([*wall, *beyond], rounds+[0]*len(beyond))))


def ends(add):
    # All three are of one size, so the butt one ends on its point and the others go on past theirs by half the width of the line.
    half, far = 5.25, 14.25
    for name, end, x, r in (('butt', 12.5, 12.5, .5), ('round', far, far-half, half), ('square', far, far-half, .5)):
        close_up(add, f'line-cap-{name}', (x, 8), [(1.75, 8)], [(1.75, 8-half), (end, 8-half), (end, 8+half), (1.75, 8+half)], r)


def turns(add):
    # The outer corner lies about the point as a pen of that width leaves it: the round one is a circle about it, the bevel goes from where
    # the one wall is level with it to where the other is. The line is so wide that its inner corner is out of the picture: with that in it
    # the three were a knot at 12 px.
    out, on, far = 1.75, 9, 14.25
    for name, corner, r in (('miter', [(out, out)], .5), ('round', [(out, out)], on-out), ('bevel', [(out, on), (on, out)], .75)):
        close_up(add, f'line-join-{name}', (on, on), [(on, far), (far, on)], [(out, far), *corner, (far, out)], r, [(far, far)])


def moves(add):
    # A move leaves the open ring and comes to rest in the full dot: time runs to the right, the way upwards. Two ends alike were `line` and
    # `vector`. In a frame, with nothing at its ends, the straight one was `square-slash`, and at 12 px so was the last. A round is nearly a
    # quarter of a circle, or all four are a slope there.
    start, stop, middle = (3.5, 12.5), (13, 3), (8.25, 7.75)

    def slows(p, r):
        """From p straight up to a circle of r and round it, till it is level where it stops."""
        mid = stop[0], stop[1]+r
        touch = min((circle_line_tangent(mid, r, p, side) for side in (-1, 1)), key=lambda t: t[0])
        return chain(line(p, touch), circle_arc(*mid, r, bearing(mid, touch), -90))

    turned = lambda run: spin(run[::-1], 180, middle)
    end, half = slows(start, 8.5), slows(middle, 4.5)
    for name, run in (('linear', line(start, stop)), ('in', turned(end)), ('out', end), ('in-out', chain(turned(half), half))):
        add(f'ease-{name}', 'square', curve(0, circle_arc(*start, 1.75, 0, 360)), bead(*stop, 2), *rails(1, trim(run, disc(*start, 1.75))),
            pivots=[(8, 8), start])


def signs(add):
    # The rows of `equal`, each one time up and one time down on two arcs of one circle. Two times it was water.
    r = 4
    a, drop = degrees(asin(3.125/r)), sqrt(r*r-3.125**2)
    add('approx-equal', 'square', *[curve(0, circle_arc(4.875, y+drop, r, -90-a, -90+a), circle_arc(11.125, y-drop, r, 90+a, 90-a)) for y in (5.25, 10.75)])
    # It leans as the f of `function` does, and its two hooks are of one circle.
    x, y, r = 11.25, 4.5, 2.75
    add('integral', 'square', curve(0, belt((*polar(x, y, r, -20), 0), (x, y, -r), (16-x, 16-y, r), (*polar(16-x, 16-y, r, 160), 0), closed=False)))
    # The brackets of `brackets`. The dots are as far from them as from each other, near enough.
    hook = lambda part, s: ('A', part, 8, [(8+s*x, 8+s*y) for x, y in ((3, 6.75), (6.5, 6.75), (6.5, -6.75), (3, -6.75))])
    add('matrix', 'tray', hook(0, -1), hook(1, 1), *[bead(x, y, 1.25, 2) for y in (5.5, 10.5) for x in (5.75, 10.25)])
    # The root of `radical` without the level start, which was one more bar under the 3. The 3 is twice as high as it is wide, or its bowls lie
    # on each other and close at 16 px.
    add('cube-root', 'square', bend([(4.5, 11.75), (6.75, 14.25), (10.25, 1.75), (14.25, 1.75)], [0, .5, .75, 0]), *numeral(3, 1.75, 8.75, 3.5, 7, 0))
    # Figures, for with dots it is `divide` and with rings `percent`. A level bar leaves each of them four units.
    add('fraction', 'square', *numeral(1, 1.75, 7.75, 3, 6, 0), pen((11.25, 1.75), (4.25, 14.25)), *numeral(2, 10.75, 14.25, 3.5, 6.5, 0))


def scales(add):
    # They take turns in one place, so both keep the box and the ring stands still.
    top, foot, r = 2.25, 13.75, 4
    ring = curve(0, circle_arc(3.5, 4, 1.75, 0, 360))
    c = chain(circle_arc(7.75+r, top+r, r, -50, -180), line((7.75, top+r), (7.75, foot-r)), circle_arc(7.75+r, foot-r, r, 180, 50))
    for name, *letter in (('celsius', curve(0, c)), ('fahrenheit', bend([(14.25, top), (8.25, top), (8.25, foot)], [0, .5, 0]), pen((8.25, 7.75), (13.25, 7.75)))):
        add(name, 'square', ring, *letter, pivots=[(8, 8)], seated=False)


def players_and_pages(add):
    # The two letters every player has. The c of `subtitles` would be two dashes: this one says that there are words, that one where they stand.
    card, letters = box(1.5, 1.5, 14.5, 14.5, 2.25), [curve(0, circle_arc(x, 8, 1.5, -50, -310)) for x in (6, 10.5)]
    add('captions', 'square', *shell(0, card), *letters, solid=plates(0, *engraved(card, *letters)))
    # `external-link` the other way: the arrow comes in where the frame is open.
    add('window-dock', 'square', ('A', 0, 11, [(4, 9.75), (4, 15), (15, 15), (15, 4), (9.75, 4)]),
        ('L', 1, 0, [(2.375, 2.375), (6.1, 6.1)]), ('L', 1, 0, [(6.75, 2.25), (6.75, 6.75), (2.25, 6.75)]))
    # The cover and the leaves of `book`, with its title in place of the ribbon.
    cover, leaves = box(2.25, 1, 13.75, 15, 2.25), box(2.25, 10.5, 13.75, 15, [2.25, .5, 2.25, 2.25])
    title = pen((5.5, 4.25), (10.5, 4.25)), pen((5.5, 7.25), (8.25, 7.25))
    add('book-text', 'upright', *shell(0, cover), *shell(0, leaves), *title, solid=plates(0, *engraved(cover, pen((4, 11.5), (15, 11.5)), *title)))
    # The letter of `parking`, a little smaller. All three letters are a grey row at 16 px.
    x, y, r = 6.25, 5.5, 1.75
    FILE.holds(add, 'file-pdf', pen((x, 11.5), (x, y), part=1),
               curve(1, line((x, y), (x+2, y)), circle_arc(x+2, y+r, r, -90, 90), line((x+2, y+2*r), (x, y+2*r))))


def people_and_colours(add):
    # Somebody, not a feeling: without the ring it is not `smile`. It is shown small, so eyes and mouth are plates and not lines of the pen.
    eyes = [box(8+x-1.25, 1, 8+x+1.25, 7.75, 1.25) for x in (-3, 3)]
    add('face', 'upright', *plates(0, *eyes, arc(8, 5.25, 8.5, 124, 56, 2.5)))
    # An artist's brush in three pieces: a round tuft whose tip is drawn out by the stroke, the band that holds it, and a handle that is widest there.
    # Band and handle are cut by circles about the tuft. The tip hangs between two more: one runs on from its belly, one is the hollow over it.
    (x, y), r, tip = (5, 11.5), 2.75, (1, 12.5)
    (belly, _), (hollow, _) = [min((circle_circle_intersect((x, y), a, tip, b, k) for k in (1, -1)), key=lambda c: c[0][1]) for a, b in ((4.5-r, 4.5), (r+3, 3))]
    low, top = [(x+(c[0]-x)*k, y+(c[1]-y)*k) for c, k in ((belly, -r/(4.5-r)), (hollow, r/(r+3)))]
    drawn = common(disc(*belly, 4.5), poly([(.5, 12.5), top, (x, y), low, (low[0], 16), (.5, 16)], 0))
    tuft = ease(join(disc(x, y, r), cut(drawn, disc(*hollow, 3))), .25)

    def along(*points):
        return [(x+(a+b)*sqrt(.5), y+(b-a)*sqrt(.5)) for a, b in points]

    band = ease(common(cut(disc(x, y, 5.75), disc(x, y, 3.75)), poly(along((0, -2.5), (9, -2.5), (9, 2.5), (0, 2.5)), 0)), .25)
    cone = cut(round_((*along((12.25, 0))[0], 1.25), (*along((6.5, 0))[0], 2.5)), disc(x, y, 6.75))
    handle = ease(common(cone, poly(along((4.75, -9), (20, -9), (20, 9), (4.75, 9)), 0)), .5)
    add('paintbrush-round', 'square', *plates(0, band, handle), *plates(1, tuft), pivots=[(14, 2), (7, 9.5)])


def draw(add):
    ends(add)
    turns(add)
    moves(add)
    signs(add)
    scales(add)
    players_and_pages(add)
    people_and_colours(add)

    # As in smartphone-off the strike meets a straight wall, leaving its
    # lower bend out. The seam runs only from the strike to the right wall.
    from icon_cut import SLASH

    strike = (*SLASH[:3], [(2, 2), (14, 14)])
    parcel = poly([(5, 1), (11, 1), (13.5, 5.5), (13.5, 15), (2.5, 15), (2.5, 5.5)], [1, 1, .75, 2, 2, .75])
    seam = ('G', 0, 0, [(6.25, 6.25), (12.75, 6.25)])
    tape = ('G', 0, 0, [(8, 1.75), (8, 8)])
    add('package-out-of-stock', 'square', bend([(3.25, 7), (3.25, 14.25), (10.5, 14.25)], [0, 1.25, 0]),
        bend([(4.25, 4.25), (5.5, 1.75), (10.5, 1.75), (12.75, 6.25), (12.75, 12.75)], [0, .5, .5, .5, 0]),
        seam, tape, strike, solid=(*shell(0, parcel), seam, tape, strike))

    # `user` with a ring for its head: the shoulders are the same, whole. The ring is half a unit wider than that disc, so that it is
    # nearly as heavy and its white stays open at 16 pt. The solid keeps the ring, or it was `user` over again.
    from icon_bodies import person
    from icon_parts import ring_

    shoulders = person(8, 2.75, 2.75, 13.25)[1]
    add('user-hollow', 'upright', ring_(8, 4, 3, part=1), shoulders,
        solid=(('U', 1, 0, circle_arc(8, 4, 2.25, 0, 360)), shoulders))
