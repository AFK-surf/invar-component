"""Currencies, shopping, cards, clocks, mail, alerts and documents."""
from icon_bodies import FILE, bang, hours, low_bang, query
from icon_cut import apart, bar, box, cut, disc, ease, pen, plates, rails, ribbon, shell
from icon_geom import circle_arc, fillet_chain, line, polar
from icon_parts import CORNER_MARKS, bend, behind, curve, moored
from icon_shards.shard_o_dates_talk import letter
from icon_shards.shard_zm_dates_clocks import dial
from icon_shards.shard_zq_money import card_with
from icon_shards.shard_zr_shopping_parcels import RUN


def currencies(add):
    stroke = lambda *pts: ('S', 0, 0, list(pts))
    # Cent: a compact lowercase c with a slightly slanted slash so it reads apart from cedi at 12 px.
    add('currency-cent', 'square',
        curve(0, circle_arc(8.5, 8, 3.5, 48, 312)),
        stroke((9, 2.25), (7.5, 13.75)))
    # Cedi: a full uppercase C with a tall vertical bar running right through top to bottom.
    add('currency-cedi', 'square',
        curve(0, circle_arc(9, 8, 5, 42, 318)),
        stroke((8.25, 1.75), (8.25, 14.25)))
    # Colon: uppercase C crossed by two parallel diagonal slashes.
    add('currency-colon', 'square',
        curve(0, circle_arc(9, 8, 5, 44, 316)),
        stroke((5.25, 14), (8.5, 2)),
        stroke((8.75, 14), (12, 2)))
    # Dong: lowercase d with top crossbar across its stem and a horizontal underline below.
    add('currency-dong', 'square',
        curve(0, line((10.75, 1.75), (10.75, 11.25))),
        curve(0, circle_arc(7.5, 8.25, 3, 0, 360)),
        stroke((8, 3.75), (13.25, 3.75)),
        stroke((3.25, 14.25), (12.75, 14.25)))
    # Florin: a tall italic f sweeping from a top hook down to a low bowl, crossed by one bar.
    f_stem = fillet_chain([(12.5, 2.25), (9.75, 1.75), (6.25, 14.25), (3.5, 13.75)], [0, 2, 2, 0])
    add('currency-florin', 'square',
        ('U', 0, 0, f_stem),
        stroke((4.5, 7.25), (11.5, 7.25)))
    # Franc: capital F with a single crossbar across the lower vertical stem.
    add('currency-franc', 'square',
        stroke((5.25, 14.25), (5.25, 1.75), (12.25, 1.75)),
        stroke((5.25, 6.5), (10.75, 6.5)),
        stroke((3, 10.5), (8.25, 10.5)))
    # Guarani: capital G with a tall vertical bar running through its middle.
    add('currency-guarani', 'square',
        curve(0, circle_arc(8, 8, 5, 30, 318)),
        stroke((8.75, 8.25), (12.75, 8.25)),
        stroke((8, 1.75), (8, 14.25)))


def cart_clock(add):
    # Cart with the shared `hours` clock badge in the open basket; clean cart frame without extra floor load.
    wheels = plates(0, disc(5.75, 14, 1), disc(12.25, 14, 1))
    basket_out = bend(RUN, [0, .75, .75, 0])
    add('shopping-cart-clock', 'square',
        basket_out, *wheels, *hours(9.75, 4.75),
        pivots=[(8, 8), (9.75, 4.75)],
        solid=(basket_out, *wheels, *hours(9.75, 4.75)))


def cards_and_scans(add):
    # Credit card with exclamation mark in lower right.
    add_bang = low_bang(12.25, 11.75, stem=2.75, gap=.75)
    card_with(add, 'credit-card-alert', add_bang, box(9.75, 8, 20, 20, 1), (12.25, 11.75))
    # Viewfinder corners framing a clearly horizontal bank card with equal white above and below its stripe.
    card = box(2.5, 4.0, 13.5, 12.0, 1.5)
    stripe = ('G', 1, 0, [(3.5, 8.0), (12.5, 8.0)])
    add('scan-card', 'square', *CORNER_MARKS, *shell(1, card), stripe,
        pivots=[(8, 8), (8, 8)],
        solid=(*CORNER_MARKS, *plates(1, *apart(ease(cut(card, bar((2.0, 8.0), (14.0, 8.0))), .25)))))


def states(add):
    # Clock with question mark over its lower right corner, matching clock-plus/minus/x.
    dial(add, 'clock-question', query(12.25, 10.5, 1.5), (12.25, 11.25), 3.25)
    # Rounded square with exclamation mark, matching alert-circle, alert-triangle, alert-octagon.
    frame = ('B', 0, 13, [(1.5, 1.5), (14.5, 1.5), (14.5, 14.5), (1.5, 14.5)])
    mark = bang(4.5, 8.25, 11, 1)
    add('alert-square', 'square', frame, *mark, pivots=[(8, 8), (8, 8)])


def mail_and_docs(add):
    # Envelope with small person badge in lower right.
    small, crease, slit = (1, 1.5, 14.5, 12), (4.25, 7.5), (4, 7)
    u_head = plates(1, disc(12.25, 9.75, 1.5))
    u_sh = curve(1, circle_arc(12.25, 14.5, 2.75, 195, 345))
    letter(add, 'mail-user', small, crease, slit, (*u_head, u_sh), box(8.75, 7.25, 20, 20, 2.5), turn=(12.25, 11.75))

    # Stack of envelopes: front envelope lower-left, rear peeking L-shaped upper-right (matching `files`/`credit-cards`).
    front_m = box(1, 5.25, 12.25, 14.5, [1.5, 1.5, 2, 2])
    back_m = box(3.75, 1.5, 15, 10.75, [1.5, 1.5, 2, 2])
    flap = fillet_chain([(2, 6.75), (6.625, 10.0), (11.25, 6.75)], [0, 1.25, 0])
    slit = fillet_chain([(0, 6.25), (6.625, 10.75), (13.25, 6.25)], [0, 1.25, 0])
    add('mails', 'square',
        *shell(0, front_m), ('T', 0, 0, flap),
        *rails(1, moored(back_m, front_m)),
        pivots=[(8, 8), (8, 8)],
        solid=(*plates(0, *apart(ease(cut(front_m, ribbon(slit, 1)), .25))), *plates(1, *behind(back_m, front_m))))

    # Rich text document: page holding a small solid image block (part 0) above two text lines (part 1).
    img = box(4.75, 4, 9.25, 7.5, .75)
    lines = [pen((5, 9.75), (10.5, 9.75), part=1), pen((5, 12), (8.5, 12), part=1)]
    FILE.holds(add, 'file-richtext', *plates(0, img), *lines)


def draw(add):
    currencies(add)
    cart_clock(add)
    cards_and_scans(add)
    states(add)
    mail_and_docs(add)
