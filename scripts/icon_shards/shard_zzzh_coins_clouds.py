"""Maps, dates, people, cards, cameras, clouds, shields and coins."""
from functools import partial

from icon_bodies import (
    CHAT, CORNER, MONITOR, RING, SHIELD, Body, carved, cross, cursor_mark, hours, little_bell, little_heart, open_frame, plus)
from icon_cut import (apart, bar, box, cut, disc, ease, grow, pen, plates, poly, rail, rails, shell)
from icon_geom import arrowhead, circle_arc, fillet_chain, line, round_arrow
from icon_parts import behind, cloud, curve, engraved, moored
from icon_shards.shard_n_files_stores import SKY
from icon_shards.shard_ze_people_hands import before as over_shoulder
from icon_shards.shard_zm_dates_clocks import bitten, gives_way
from icon_shards.shard_zq_money import CARD, RECEIPT, small_coin
from icon_shards.shard_zt_maps import globe_with
from icon_shards.shard_zzzc_people_homes import pencil_at

GRIP = 10.25, 11.5


def refilled(add, mark, filled):
    """The pencil has another picture when it is filled."""
    def run(name, family, *parts, solid, **more):
        add(name, family, *parts, solid=(*solid[:len(solid)-len(mark)], *filled), **more)
    return run


def turning(x, y, r=3.75):
    """The arrow of `status-updating` about a point."""
    return [(kind, 1, 0, [(u+x-8, v+y-8) for u, v in run]) for kind, run in zip('US', round_arrow(r, 36, 12, 3.25))]


def globe(add):
    globe_with(add, 'globe-cursor', cursor_mark(9.25, 9.25), (9.75, 9.75), box(8.75, 8.75, 20, 20, .75), box(7.75, 8, 16, 16, 0), box(0, 13.25, 16, 16, 0))


def date_pen(add):
    mark, filled, way = pencil_at()
    gives_way(refilled(add, mark, filled), 'calendar-pen', mark, GRIP, way, sheet=ease(cut(box(1.5, 6.75, 14.5, 15, [.25, .25, 2.75, 2.75]), grow(way)), .5))


def date_repeat(add):
    at = 10.75, 11.25
    gives_way(add, 'calendar-repeat', turning(*at, 3.25), at, disc(*at, 4), sheet=bitten(*at))


def user_coin(add):
    over_shoulder(add, 'user-coin', plates(1, small_coin(12, 12)), disc(12, 12, 3), (12, 12))


def sims(add):
    card = [(2, 1), (8.25, 1), (12, 4.75), (12, 14), (2, 14)]
    body = Body('upright', rail(poly(card, [2, .75, .75, 2, 2])[0], True), (7, 8))
    for name, mark in (('plus', plus(*CORNER)), ('x', cross(*CORNER))):
        body.yields(add, 'sim-card-'+name, *mark)


def cards(add):
    card = box(1, 3, 15, 13, 2.5)
    add('credit-card-chip', 'strip', ('B', 0, 10, FRAME_), *plates(0, box(4, 5.75, 7.5, 8.75, .75)), pen((9.75, 10), (11.75, 10)),
        solid=plates(0, cut(card, box(4, 5.75, 7.5, 8.75, .75), bar((9, 10), (12.5, 10)))))


def pair_of_cards(add):
    front, back = box(1, 6, 12.5, 14.5, 2.25), box(3.5, 1.5, 15, 10, 2.25)
    add('credit-cards', 'tray', *shell(0, front), ('G', 0, 0, [(2, 9.5), (11.5, 9.5)]), *rails(1, moored(back, front)), pivots=[(8, 8), (8, 8)],
        solid=(*plates(0, *apart(ease(cut(front, box(0, 9, 16, 10, 0)), .25))), *plates(1, *behind(back, front))))


def card_tap(add):
    waves = [curve(i+1, circle_arc(9.5, 11.75, r, -30, 30)) for i, r in enumerate((2.25, 4.75))]
    room = box(9, 8.5, 20, 20, .75)
    slit, row = bar((-2, 5.5), (18, 5.5)), pen((4.75, 8.25), (6.75, 8.25))
    lines = (*open_frame(CARD, 11, room), pen((2, 5.25), (14, 5.25)))
    halves = apart(cut(ease(cut(poly(CARD, 2.75), grow(room), slit), .5), bar((4, 8.5), (7, 8.5))))
    add('credit-card-tap', 'square', *lines, row, *waves, pivots=[(8, 8), (9.5, 11.75), (9.5, 11.75)],
        solid=(*plates(0, *halves), *waves))


FRAME_ = [(1, 3), (15, 3), (15, 13), (1, 13)]
CASE = Body('tray', fillet_chain([(1, 3.5), (4.75, 3.5), (6.25, 2), (9.75, 2), (11.25, 3.5), (15, 3.5), (15, 14), (1, 14)],
                                           [2.75, .75, 1, 1, .75, 2.75, 2.75, 2.75], True), (8, 8.25))


def cameras(add):
    CASE.holds(add, 'camera-heart', *plates(1, little_heart(8, 7.25, 1.5, 6.75)))
    CASE.holds(add, 'camera-auto', ('S', 1, 0, [(5.25, 10.75), (8, 5), (10.75, 10.75)]), ('S', 1, 0, [(6, 9.25), (10, 9.25)]))


def clouds(add):
    x, y = SKY.middle
    add('cloud-code', SKY.family, SKY.wall(), *carved([('S', i+1, 0, [(x+s*1.125, y-1.5), (x+s*2.375, y), (x+s*1.125, y+1.5)]) for i, s in enumerate((-1, 1))]), pivots=[SKY.pivot, (x-2.5, y), (x+2.5, y)])


def monitor_cloud(add):
    MONITOR.holds(add, 'monitor-cloud', *plates(1, cloud((5.75, 7.25, 1.5), (7.75, 5.75, 2), (10, 7, 1.75), nick=.5)))


def shields(add):
    add('shield-code', SHIELD.family, SHIELD.wall(), *SHIELD.rest,
        *carved([('S', i+1, 0, [(8+s*1.5, 5.75), (8+s*3, 7.75), (8+s*1.5, 9.75)]) for i, s in enumerate((-1, 1))]),
        pivots=[SHIELD.pivot, (5.75, 7.75), (10.25, 7.75)])
    at = 11.25, 11.25
    SHIELD.yields(add, 'shield-clock', *hours(*at), turn=at)


def shield_broken(add):
    crack = ease(cut(SHIELD.shape(), poly([(6.75, -1), (6, 5.5), (8.5, 8), (6.5, 17), (8, 17), (10.25, 7.5), (7.75, 5), (8.5, -1)], [0]*8)), .5)
    halves = apart(crack)
    add('shield-broken', 'upright', *[p for i, half in enumerate(halves) for p in shell(i, half)], pivots=[(8, 8)]*2,
        solid=[p for i, half in enumerate(halves) for p in plates(i, half)])


def bubbles(add):
    still = partial(add, seated=False)
    CHAT.yields(still, 'chat-clock', *hours(11.25, 11.25), turn=(11.25, 11.25))
    CHAT.yields(still, 'chat-bell', *little_bell(11.75, 10), turn=(11.75, 7), room=[box(8.75, 6.5, 20, 20, 3)])


def coins(add):
    two, plus_ = (disc(5.25, 8.75, 4.25), disc(9.5, 5.25, 4.25)), plus(12.25, 12.25)
    one, back = two
    slot = pen((5.25, 7.5), (5.25, 10))
    add('coins-plus', 'square', *shell(0, one), slot, *rails(0, moored(back, one)), *plus_, pivots=[(5.25, 8.75), CORNER],
        solid=(*plates(0, *engraved(one, slot)), *plates(0, *behind(back, one)), *plus_))


def give_back(add):
    RECEIPT.holds(add, 'receipt-return', pen((6.4, 7), (10.5, 7), part=1), ('S', 1, 0, arrowhead((5.5, 7), 180, 2.25)))


def money(add):
    g = lambda *pts: ('S', 1, 0, list(pts))
    signs = {
        'dollar': [curve(1, line((10, 5), (7.5, 5)), circle_arc(7.5, 6.5, 1.5, -90, -270), line((7.5, 8), (8.5, 8)),
                         circle_arc(8.5, 9.5, 1.5, -90, 90), line((8.5, 11), (6, 11))), g((8, 4), (8, 5)), g((8, 11), (8, 12))],
        'euro': [curve(1, circle_arc(8.5, 8, 3.5, -58, -302)), g((4.25, 6.75), (8.25, 6.75)), g((4.25, 9.25), (8.25, 9.25))],
        'pound': [curve(1, circle_arc(9, 6.25, 2, -20, -180), line((7, 6.25), (7, 11))), g((5.75, 8.25), (9.25, 8.25)), g((5.75, 11), (10.25, 11))],
        'yen': [g((5.75, 5), (8, 7.5), (10.25, 5)), g((8, 7.5), (8, 12)), g((6, 9.5), (10, 9.5))],
        'rupee': [g((5.75, 4.75), (10.25, 4.75)), g((5.75, 7), (10.25, 7)), curve(1, line((5.75, 4.75), (7, 4.75)), circle_arc(7, 6.75, 2, -90, 90), line((7, 8.75), (6, 8.75))), g((6, 8.75), (9.25, 11.75))],
        'lira': [g((7, 4.25), (7, 11.75)), curve(1, circle_arc(7, 8, 3.75, 90, 5)), g((5, 7.5), (9.5, 5.5))],
        'peso': [g((6.5, 11.75), (6.5, 4.5)), curve(1, line((6.5, 4.5), (8.25, 4.5)), circle_arc(8.25, 6.5, 2, -90, 90), line((8.25, 8.5), (6.5, 8.5))), g((4.5, 6.5), (6.5, 6.5)), g((10.25, 6.5), (11.75, 6.5))],
        'rand': [g((6.25, 11.25), (6.25, 4.75)), curve(1, line((6.25, 4.75), (8, 4.75)), circle_arc(8, 6.75, 2, -90, 90), line((8, 8.75), (6.25, 8.75))), g((8, 8.75), (9.75, 11.25))],
    }
    for name, lines in signs.items():
        add('coin-'+name, 'disc', RING, *carved(lines, True), pivots=[(8, 8)]*2)


def signs(add):
    g = lambda *pts: ('S', 0, 0, list(pts))
    add('currency-lira', 'square', g((5.75, 1.75), (5.75, 14.25)), curve(0, circle_arc(5.75, 6.75, 7.5, 90, 12)), g((2.25, 7.25), (10.5, 3.75)), g((2.25, 11), (10.5, 7.5)))
    add('currency-peso', 'square', g((4.5, 14.25), (4.5, 1.75)), curve(0, line((4.5, 1.75), (8, 1.75)), circle_arc(8, 5.75, 4, -90, 90), line((8, 9.75), (4.5, 9.75))),
        g((1.75, 5.75), (14.25, 5.75)))


def draw(add):
    parts = (
        globe, date_pen, date_repeat, user_coin, sims, cards, pair_of_cards, card_tap, cameras, clouds, monitor_cloud,
        shields, shield_broken, bubbles, coins, give_back, money, signs)
    for part in parts:
        part(add)
