"""Coins, wallets, cards and tickets, and what is kept or paid with them."""
from icon_bodies import Body, CORNER, FILE, SHIELD, arrow, carved, cross, dot, minus, open_frame, padlock, plus, seat, tick
from icon_cut import apart, bar, box, common, cut, disc, ease, grow, inked, join, pen, plates, poly, rail, rails, round_, shell, shift, turn
from icon_geom import arrowhead, belt, chain, circle_arc, line, polar, spin
from icon_parts import behind, bend, engraved, lean, moored, ring_, star, yielding
from icon_shards.shard_ze_people_hands import flesh, way


def across(points):
    """The same line turned by half a circle about the middle of the square."""
    return [(16-x, 16-y) for x, y in points]


def slotted(x, y):
    """A small coin of the solid, with the slot of `coins`. Without it, it is a ball."""
    return ring_(x, y, 3), ('Q', 0, 0, rail(bar((x, y-1.5), (x, y+1.5))[0], True))


def pocket(top, tall, corner, foot=14.5):
    """The purse of `wallet` with something in it or on it: its shape, its outline and its solid. The clasp is a tab on the wall and no
    loop, which would take the room of a mark, and in a lower purse has a pinhole for its white. In the solid it is parted from the
    purse by a slit that is a hole in the one plate, so that purse and marks keep their distance at every pen."""
    def tab(left, right, r=0.):
        return box(left, (top+foot-tall)/2, right, (top+foot+tall)/2, [1.5, r, r, 1.5])
    purse = box(1, top, 15, foot, corner)
    slit, = ease(cut(grow(tab(12.5, 15.5)), tab(12.5, 20)))
    return purse, (*shell(0, purse), *plates(0, tab(12, 14.5, .25))), (*shell(0, purse), ('Q', 0, 0, rail(slit, True)))


def wallets(add):
    # The mark stands in the white beside the clasp. Over the corner it took the clasp with it, and what was left was a box with a lid.
    # It has one place in both looks, between the middles of the two fields, because it is turned there.
    (_, purse, full), note = pocket(4.5, 3.5, 2.25), plates(0, box(3, 1.5, 13, 3.5, [1, 1, .25, .25]))
    x, y = 6.75, 9.5
    for name, mark in (('wallet-plus', plus), ('wallet-minus', minus), ('wallet-check', tick), ('wallet-x', cross)):
        add(name, 'tray', *purse, *note, *carved(mark(x, y)), pivots=[(8, 8), (x, y)], solid=(*full, *note, *carved(mark(x, y))))
    # One card, and it leans: upright it was the handle of a toolbox. A second one had no white left at 12 px, and two bars over the
    # purse are `collection`. It stands on the straight of the brim: over the round corner its foot has a spur in the solid.
    shape, purse, full = pocket(6, 3, 2, 15)
    card = turn(box(3.25, 1.75, 12.75, 11, 1.5), -14, (8, 7))
    add('wallet-cards', 'square', *purse, *rails(0, moored(card, shape)), solid=(*full, *plates(0, *behind(card, shape))))


def coins(add):
    # A cube in the coin. A bare hexagon there is the head of a screw, and a filled one a record.
    rim, edges = ring_(8, 8, 7), [bar((8, 8), polar(8, 8, 9, a), None, False) for a in (90, 210, 330)]
    def faces(r, *tools):
        return apart(ease(cut(poly([polar(8, 8, r, 60*i-90) for i in range(6)], 1), *tools), .25))
    add('token', 'disc', rim, *plates(1, *faces(4.5, *edges)), pivots=[(8, 8)]*2,
        solid=(rim, *[('Q', 1, 0, rail(f[0], True)) for f in faces(4.75, *map(inked, edges))]))
    # The sign of `currency-bitcoin` with two bowls of one height, so that each white in it is a pen high. It keeps two strokes above and
    # two below: with one it is the sign of another money.
    # One line runs through all of it, or its parts draw in one by one under a bold pen and part.
    x, r, stem = 8.75, 1.5, 5.75
    back = bend([(x, 8-2*r), (stem, 8-2*r), (stem, 8+2*r), (x, 8+2*r)], [0, .5, .5, 0])[3]
    sign = chain(line((7.5, 8), (x, 8)), circle_arc(x, 8-r, r, 90, -90), back, circle_arc(x, 8+r, r, 90, -90), line((x, 8), (stem, 8)))
    stubs = [('G', 1, 0, [(6.875, y), (6.875, z), (9.125, z), (9.125, y)]) for y, z in ((4.375, 5), (11.625, 11))]
    add('coin-bitcoin', 'disc', rim, ('Q', 1, 0, sign), *stubs, pivots=[(8, 8)]*2)
    # `arrow-left-right`, and each arrow sets out from a coin of its own. Bent from one coin to the other, the arrows were hooks at 12 px.
    way = ('L', [(9, 4.25), (13.35, 4.25)]), ('L', arrowhead((14.25, 4.25), 0, 2.5))
    arrows = [(kind, part, 0, turned(run)) for part, turned in ((1, list), (2, across)) for kind, run in way]
    add('coins-swap', 'square', ring_(4, 4.25, 3), ring_(12, 11.75, 3), *arrows, pivots=[(8, 8)]*3,
        solid=(*slotted(4, 4.25), *slotted(12, 11.75), *arrows))


# The hand that offers: the line of `hand-heart` and `hand-wash`, and the plate of their solid.
OFFER = way([(9.5, 11.25), (7.75, 11.25), (5.5, 9), (1.75, 9), (1.75, 14.25), (10, 14.25), (14.25, 10)], .75, 1, 1, 1, 2)
OFFERED = round_((2.5, 9.75, 1.5), (5.25, 9.25, 1), (8, 10, -.5), (9.5, 11.25, .75), (8.25, 12.5, -.5), (9.75, 12.5, -.5), (14.25, 10, .75),
                 (9.75, 13, 2), (2.5, 13.5, 1.5))
# `banknote`, two units higher, so that a mark has the corner under it.
NOTE = [(1, 1), (15, 1), (15, 11), (1, 11)]


def small_coin(x, y, r=3):
    """The front one of `coins` as a mark, 6 across where it is free and half a unit less in a body, and solid: drawn as a ring it was a ball. Its
    slot is a quarter wider than the air of the set, or it is grey at 12 px."""
    return cut(disc(x, y, r), box(x-.625, y-r/2, x+.625, y+r/2, .5))


def note_with(add, name, mark):
    """A banknote with a mark over its corner. The seal is a disc as there, and stands alone: with a dot on either side of it there was
    more ink than paper at 12 px. The bay is as round as the three marks are."""
    x, y, room = 8, 6, box(9, 9, 20, 20, 3.25)
    add(name, 'square', *open_frame(NOTE, 8, room), *plates(0, disc(x, y, 2)), *mark, pivots=[(8, 8), CORNER],
        solid=(*plates(0, cut(ease(cut(poly(NOTE, 2), grow(room)), .5), disc(x, y, 2.5))), *mark))


# The slip of `ticket` without its stub, and that of `receipt` without its rows. The bites and the torn edge name them.
TICKET = Body('tray', rail(ease(cut(box(1, 3, 15, 13, 1.5), disc(1, 8, 1.5), disc(15, 8, 1.5)), .25)[0], True))
RECEIPT = Body('upright', rail(poly([(2.5, 1), (13.5, 1), (13.5, 15), (10.75, 13), (8, 15), (5.25, 13), (2.5, 15)],
                                    [1.5, 1.5, .5, .75, .75, .75, .5])[0], True), (8, 7))
# `credit-card`, two units higher, so that a mark has the corner under it.
CARD = [(1, 1), (15, 1), (15, 12), (1, 12)]


def low_percent(x, y, dot=(2.25, 1.75), end=(1, 2), part=1):
    """`percent` for a white that is no higher than a plus, or no wider than a receipt: how far from its middle a `dot` lies, and an `end` of the
    stroke. The stroke is steep: at 45 degrees it had the dots so near that the sign was a cross at 12 px."""
    (u, v), (a, b) = dot, end
    return [('L', part, 0, [(x+a, y-b), (x-a, y+b)]), *plates(part, *[disc(x+s*u, y+s*v, 1) for s in (-1, 1)])]


def tag(x, y, k):
    """The corners of `tag`, of any size, from its upper left."""
    return [(x+k*u, y+k*v) for u, v in ((0, 0), (7, 0), (14, 7), (7, 14), (0, 7))]


def card_with(add, name, mark, room=None, turn=CORNER, lines=()):
    """A bank card with a mark over its corner. The stripe is a line of the pen as in `credit-card`, and whole: a mark that took a bite out of it left
    a hook at the wall. In the solid the slit parts the card in two. It and the short row lie on whole units, or they are grey at 16 px. `lines` is
    the card where its wall does not end as the others do."""
    room = room or seat(mark)
    slit, row = bar((-2, 5.5), (18, 5.5)), pen((4.75, 8.25), (6.75, 8.25))
    lines = lines or (*open_frame(CARD, 11, room), pen((2, 5.25), (14, 5.25)))
    halves = apart(cut(ease(cut(poly(CARD, 2.75), grow(room), slit), .5), bar((4, 8.5), (7, 8.5))))
    add(name, 'square', *lines, row, *mark, pivots=[(8, 8), turn],
        solid=(*plates(0, *halves), *mark))


def draw_wallets_and_coins(add):
    # Two blocks that hold each other, each over the other once. In a row with lines between them they were a diagram, and with a bar
    # through both a window that is made larger. Every end stops one unit short of the wall it goes under.
    lo, hi, r = 5.75, 10.25, 1.5
    *_, block = bend([(hi+2.5, hi), (14.25, hi), (14.25, 1.75), (lo, 1.75), (lo, hi), (hi-2.5, hi)], [0, r, r, r, r, 0])
    add('blockchain', 'square', ('U', 0, 0, block), ('U', 1, 0, across(block)), pivots=[(8, 8)]*2)
    # `pickaxe` with a shorter head and more upright: it is raised over the coin, and the coin lies where its point comes down.
    head = ease(common(ease(cut(disc(8, 11, 11), disc(8, 14, 11.5)), .25), box(2.5, -1, 13.5, 8, 0)), .25)
    tool = shift(turn(ease(join(head, box(7.25, 2, 8.75, 14, [0, 0, .75, .75])), .25), 27), -3.875, 1.25)
    add('mining', 'square', ring_(12, 12, 3), *plates(1, tool), pivots=[(8, 8), (1.75, 14)], solid=(*slotted(12, 12), *plates(1, tool)))
    wallets(add)
    coins(add)


def draw_savings(add):
    # ------------------------------------------------------------ The coin
    at = 10.25, 4
    add('hand-coin', 'square', OFFER, *plates(1, small_coin(*at)), pivots=[(8, 8), (at[0], 1)], solid=plates(0, OFFERED)+plates(1, small_coin(*at)), body=plates(0, flesh(OFFER)))
    # One large circle over two smaller ones, so that it is round and still stands on something. The cloth above the knot is in one with it: a slit
    # there made a lid of it.
    sack = round_((8, 9.5, 5.5), (10.5, 11, 4), (5.5, 11, 4))
    cloth = round_((5.75, 2, 1), (8, -.5, -2.25), (10.25, 2, 1), (9.25, 4.75, .25), (6.75, 4.75, .25))
    held = small_coin(8, 9.75, 2.75)
    add('money-bag', 'square', *shell(0, sack), *plates(0, cloth, held), pivots=[(8, 15)], solid=plates(0, cut(ease(join(sack, cloth), .25), held)))
    # `jar`, with a coin where that has its band, and a unit wider, so that the coin lies in it. Its lid is nearly as wide as itself: with a narrow
    # one and a disc on its front it was a bottle of pills.
    pot, lid, held = box(2, 4, 14, 15, [3.25, 3.25, 2.5, 2.5]), box(3.5, 1, 12.5, 6, .75), small_coin(8, 9.5, 2.75)
    add('savings-jar', 'upright', *shell(0, pot), *plates(0, held), *rails(0, moored(lid, pot)), pivots=[(8, 15)],
        solid=plates(0, cut(pot, held), box(3.5, 1, 12.5, 3, .75)))
    # A pile of coins under a lock is a database that is locked, and two coins that give way to it are five arcs. One coin is known by its slot,
    # which stands in its middle as in `coins`: moved into the white that the lock leaves, it was the hand of a clock.
    coin, slot = disc(6.5, 6.5, 5.5), pen((6.5, 5), (6.5, 8))
    lock, room = padlock(12, 11), box(9, 6.75, 20, 20, 3.25)
    add('stake', 'square', *rails(0, yielding(coin, room)), slot, *lock, pivots=[(8, 8), (12, 11)],
        solid=(*plates(0, *engraved(ease(cut(coin, grow(room)), .5), slot)), *lock))

    # ------------------------------------------------------------ The note
    for name, mark in (('up', arrow(*CORNER, -90)), ('down', arrow(*CORNER, 90)), ('x', cross(*CORNER))):
        note_with(add, 'banknote-'+name, mark)

    # ------------------------------------------------------------ The keys
    # The plug of `usb-drive`, and what the stick has to show and to ask. The stick is longer and its plug shorter than there, so that screen and
    # button have more than a unit of white between them at 12 px.
    stick, plug = box(3, 4, 13, 15, [.75, .75, 2, 2]), ('A', 0, 3, [(5.25, 4.5), (5.25, 1), (10.75, 1), (10.75, 4.5)])
    screen, button = box(5.5, 6.75, 10.5, 9.25, .5), disc(8, 11.5, 1)
    add('hardware-wallet', 'upright', plug, *shell(0, stick), *plates(0, screen, button), pivots=[(8, 8)],
        solid=plates(0, box(5.25, 1, 10.75, 3, [.75, .75, .25, .25]), cut(stick, screen, button)))
    # It leans as `key` does, its head up and what goes into the lock down. A ring in the round end was a second ring.
    head, tongue = lean(box(3.75, -.25, 12.25, 12, [4.25, 4.25, 1, 1])), lean(box(5.5, 11.5, 10.5, 16.75, [0, 0, .75, .75]))
    spot = lean(disc(8, 4, 1.5))
    add('security-key', 'square', *shell(0, head), *rails(0, moored(tongue, head)), *plates(0, spot), pivots=spin([(8, 4)], 45),
        solid=plates(0, *behind(tongue, head), cut(head, spot)))
    # It stands, for a shield is higher than wide: lying as in `key-card`, its bow had a pinhole and no white round it. One tooth, half way
    # up the shaft: nearer to the foot the two were a lump at 16 px, and the shield is narrow there.
    x, y = 8, 6.25
    blade = carved([pen((x, y+2), (x, 11.75)), pen((x, 10.25), (x+2, 10.25))])
    add('shield-key', SHIELD.family, SHIELD.wall(), ring_(x, y, 2.5), *blade, pivots=[SHIELD.pivot],
        solid=(SHIELD.wall(), ('Q', 0, 0, circle_arc(x, y, 1.75, 0, 359)), *blade))

    # ------------------------------------------------------------ The page
    # A name over its line: one hump and one hollow, each as wide open as the pen is thick. It begins low and runs out under the cut corner: two even
    # waves that rise were a chart, or `file-pulse`. With a row of text over the two there were three rows, and no white between them.
    name = belt((5, 8.75, 0), (6.625, 7.25, 1.5), (9.5, 6.25, -1.5), (11, 7.25, 0), closed=False)
    FILE.holds(add, 'contract', pen((5.25, 11.25), (10.75, 11.25)), ('U', 1, 0, name))


def draw_tickets_and_cards(add):
    # ------------------------------------------------------------ Tags
    # The tag of `tag-off`, a little smaller, and a second one behind it. Both hang from one string, so they swing about one hole. Of the one
    # behind a bit of its upper edge is seen: with its point alone it was the sign for going on. A unit of white is between them all the way.
    add('tags', 'square', ('B', 0, 6, tag(1, 1, .66)), *dot(4.5, 4.5, part=0), ('A', 0, 6, [(9.25, 1), *tag(6.25, 1, .66)[1:3], (11.25, 9.875)]),
        pivots=[(4.5, 4.5)])
    # The sister of `tag-off`: the same tag, and the plus where that has its cross.
    add('tag-plus', 'square', ('B', 0, 6, tag(1, 1, .74)), *dot(4.75, 4.75, part=0), *plus(*CORNER), pivots=[(8, 8), CORNER])

    # ------------------------------------------------------------ Coupons
    for name, mark in (('percent', low_percent), ('check', tick), ('x', cross), ('plus', plus)):
        TICKET.holds(add, 'ticket-'+name, *mark(8, 8))
    # Higher than on a ticket and narrower, with a unit from each dot to the wall.
    RECEIPT.holds(add, 'receipt-percent', *low_percent(*RECEIPT.middle, (2, 2.25), (1.25, 2.25)))

    # ------------------------------------------------------------ Bank cards
    for name, mark in (('plus', plus), ('check', tick), ('x', cross)):
        card_with(add, 'credit-card-'+name, mark(*CORNER))
    # The lock reaches up to the stripe, so the wall turns into that: with an end of its own it looked out below at some pens.
    card_with(add, 'credit-card-lock', padlock(12, 11), box(9, 6.5, 20, 20, 0), (12, 11),
              (('A', 0, 11, [(15, 4.75), (15, 1), (1, 1), (1, 12), (7.25, 12)]), ('A', 0, 2, [(15, 4), (15, 6), (2.25, 6)])))
    # A star is what is collected on it. Two rows of stamps were a domino.
    card, prize = [(1, 2.5), (15, 2.5), (15, 13.5), (1, 13.5)], star(8, 8.25, 3.75, .5)
    add('loyalty-card', 'tray', ('B', 0, 11, card), *plates(1, prize), pivots=[(8, 8), (8, 8.25)],
        solid=(*plates(0, cut(poly(card, 2.75), prize)), *plates(1)))

    # ------------------------------------------------------------ Machines
    # A bank card goes into its side, and is known by its stripe. With the card or a slip at its foot or its head it was a meter and a fax machine.
    # Two keys: with four it was grey at 12 px. The screen is low, for a square one was the darkest spot of its row.
    case, card, x = [(1, 1), (10, 1), (10, 15), (1, 15)], box(3, 3, 15, 13, 1.75), 10
    face = box(3.5, 4.5, 7.5, 7, .5), disc(4.25, 10.5, .75), disc(6.75, 10.5, .75)
    halves = apart(ease(cut(card, box(0, 0, x+1, 16, 0), bar((x-2, 7.25), (18, 7.25))), .25))
    add('card-terminal', 'square', ('B', 0, 8, case), *plates(0, *face), *rails(1, moored(card, poly(case, 2))),
        pen((x, 7.25), (14, 7.25), part=1), pivots=[(8, 8), (x, 8)], solid=(*plates(0, cut(poly(case, 2), *face)), *plates(1, *halves)))
    # Three keys, for two were the eyes of a face. In the solid they stand higher: the slit over the drawer takes the foot of their field.
    front, desk = [(1, 10), (15, 10), (15, 15), (1, 15)], poly([(3, 4.75), (13, 4.75), (13.75, 14), (2.25, 14)], [1.5, 1.5, 0, 0])
    drawer = poly(front, 1.5)
    keys = lambda y: [disc(x, y, .75) for x in (5.75, 8, 10.25)]
    sign = ease(join(box(7.5, 1, 13, 3.5, .75), box(9.5, 2, 11, 5.5, 0)), .25)
    add('cash-register', 'square', ('B', 0, 6, front), *rails(0, moored(desk, drawer)), *plates(0, *keys(8.25), sign), pivots=[(8, 8)],
        solid=plates(0, *engraved(drawer, pen((7, 12.5), (9, 12.5))), cut(ease(join(*behind(desk, drawer), sign), .25), *keys(7))))
    # The note hangs out of its slot. The slot is half a unit wider than the air of the set, or it is grey at 12 px, and as long as leaves its two
    # lips as thin as a line. A ring on a note as small as this had a pinhole, so its seal is a dot.
    front, note, seal = box(1, 1, 15, 5, 1.5), box(3, 4, 13, 15, 1.25), disc(8, 9.5, 1.75)
    slot = plates(0, cut(front, box(3.5, 2.25, 12.5, 3.75, .75)))
    add('atm', 'square', *slot, *rails(1, moored(note, front)), *plates(1, seal), pivots=[(8, 8), (8, 5)],
        solid=(*slot, *plates(1, *[cut(p, seal) for p in behind(note, front)])))

    # ------------------------------------------------------------ Perfume
    # Low and wide, where the soap and the spray bottle stand upright. The cap is a part of its own and slides down over its stem when it is
    # pressed. The drops rest, as those of `inhaler` do: three that fly out of one small face run into each other.
    flask, x = [(4.5, 7), (15, 7), (15, 15), (4.5, 15)], 9.75
    stem, cap = pen((x, 3), (x, 7.5)), plates(1, box(x-1.75, 1, x+1.75, 4.25, .75))
    mist = plates(0, *[disc(u, v, 1) for u, v in ((5.5, 3.25), (2, 2), (2.25, 5.25))])
    add('perfume', 'square', ('B', 0, 9, flask), stem, *mist, *cap, pivots=[(8, 8), (x, 4.25)],
        solid=(*plates(0, poly(flask, 2.25)), stem, *mist, *cap))


def draw(add):
    draw_wallets_and_coins(add)
    draw_savings(add)
    draw_tickets_and_cards(add)
