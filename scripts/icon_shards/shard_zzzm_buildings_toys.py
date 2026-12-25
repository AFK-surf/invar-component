"""Buildings, tools, toys and shapes."""

import math

from icon_bodies import RING, carved, dot, spark
from icon_cut import (apart, bar, box, common, cut, disc, ease, join, oval, pen, plates, poly, rails, round_, shell, turn)
from icon_geom import arrowhead, circle_arc, ellipse_arc, line, polar, valley
from icon_parts import bead, behind, bend, curve, dome, moored, ring_, star
from icon_shards.shard_p_people_body import PROFILE
from icon_shards.shard_zw_games_signs import FOOT, SOLE


def g(*pts, part=0):
    return 'S', part, 0, list(pts)


def capitol(add):
    base = pen((1.75, 14.25), (14.25, 14.25))
    add('capitol', 'square', pen((8, 1.75), (8, 3.5)), curve(0, circle_arc(8, 7.75, 4, 180, 360)), pen((2.5, 8.25), (13.5, 8.25)), *[pen((x, 8.25), (x, 14.25)) for x in (5, 11)], base, pivots=[(8, 14)],
        solid=(pen((8, 1.75), (8, 4)), *plates(0, dome(8, 7, 4.75), box(1.75, 8, 14.25, 9.75, .5)), *[pen((x, 9.5), (x, 14.25)) for x in (5, 11)], base))


def gyroscope(add):
    # Lines in both looks: filled, it is a ball with a brim. The outer gimbal ring turns edge-on around the upright spindle.
    add('gyroscope', 'square', pen((8, 1.75), (8, 2.75)), pen((8, 13.25), (8, 14.25)), ('U', 0, 0, ellipse_arc(8, 8, 6.25, 2, 0, 359)), curve(1, circle_arc(8, 8, 5.25, 0, 359)), pivots=[(8, 8)]*2)


def intercom(add):
    body = [(3, 1), (13, 1), (13, 15), (3, 15)]
    rows = [pen((6, y), (10, y)) for y in (4.5, 7.25)]
    add('intercom', 'upright', ('B', 0, 10, body), *carved(rows), *dot(8, 11.25, 1.25), pivots=[(8, 8), (8, 11.25)])


def plugs(add):
    # USB-C plug matching `plug` silhouette (distinct from `usb-port` socket).
    body, tip = box(2.75, 5.5, 13.25, 12, 2), box(4.5, 1, 11.5, 7, [2, 2, 0, 0])
    add('usb-c', 'upright', *shell(0, body), *rails(0, moored(tip, body)), pen((8, 11.25), (8, 14.25)), pivots=[(8, 8)],
        solid=(*plates(0, body), *plates(0, *behind(tip, body)), pen((8, 11.25), (8, 14.25))))
    add('usb', 'upright', pen((8, 2.4), (8, 11.5)), ('L', 0, 0, arrowhead((8, 1.75), -90, 2.25)), bead(8, 13, 2),
        bend([(4, 6.5), (4, 8.75), (8, 11)], [0, 1, 0]), bend([(12, 6.5), (12, 8), (8, 10)], [0, 1, 0]), bead(4, 5.75, 1.25), *plates(0, box(10.75, 5, 13.25, 7.5, .5)))


def retro(add):
    case, glass = [(2, 1), (14, 1), (14, 12.5), (2, 12.5)], box(4.5, 3.5, 11.5, 7.5, 1)
    foot = pen((4, 14.25), (12, 14.25))
    add('retro-computer', 'square', ('B', 0, 9, case), *plates(0, glass), ('G', 0, 0, [(8.75, 9.5), (10.75, 9.5)]), foot,
        solid=(*plates(0, cut(poly(case, 2.25), glass)), ('G', 0, (0, 0), [(8.75, 9.5), (10.75, 9.5)]), foot))


def pump(add):
    ground = pen((1.75, 14.25), (14.25, 14.25))
    legs = [pen((8, 6.25), (5.5, 14.25)), pen((8, 6.25), (10.5, 14.25))]
    beam = pen((3, 7.75), (12.25, 4.5), part=1)
    head = curve(1, circle_arc(8, 6.25, 5.5, -45, 5))
    add('pumpjack', 'square', ground, *legs, beam, head, bead(3, 7.75, 1.75, 1), pivots=[(8, 6.25)]*2)


def disco(add):
    # Hanging disco ball: two latitude lines, one longitude line, cord, and a separate twinkle sparkle.
    c, r = (6.75, 9.25), 5.5
    cord = pen((c[0], 1.75), (c[0], c[1]-r))
    y_up, y_dn = c[1]-1.75, c[1]+1.75
    dx = math.sqrt(r**2-1.75**2)-.25
    lat1 = ('G', 0, 0, [(c[0]-dx, y_up), (c[0]+dx, y_up)])
    lat2 = ('G', 0, 0, [(c[0]-dx, y_dn), (c[0]+dx, y_dn)])
    lon = ('G', 0, 0, [(c[0], c[1]-r+.25), (c[0], c[1]+r-.25)])
    sp = plates(1, spark(13.75, 2.75, 1.75))
    cuts_d = [bar((c[0]-r-1, y_up), (c[0]+r+1, y_up), .75), bar((c[0]-r-1, y_dn), (c[0]+r+1, y_dn), .75), bar((c[0], c[1]-r-1), (c[0], c[1]+r+1), .75)]
    add('disco-ball', 'square', cord, ring_(*c, r), lat1, lat2, lon, *sp, pivots=[(c[0], 1.75), (13.75, 2.75)],
        solid=(cord, *plates(0, *apart(ease(cut(disc(*c, r), *cuts_d), .25))), *sp))


def seats(add):
    add('director-chair', 'square', pen((3.25, 1.75), (3.25, 8.25)), pen((12.75, 1.75), (12.75, 8.25)), *plates(0, box(3, 2, 13, 5, .5)), pen((1.75, 8.25), (14.25, 8.25)),
        pen((3.25, 14.25), (12.75, 8.25)), pen((12.75, 14.25), (3.25, 8.25)), pivots=[(8, 14)])


def hanger(add):
    tag, hole = poly([(3, 1), (13, 1), (13, 15), (3, 15)], 2.5), disc(8, 5.75, 1.75)
    add('door-hanger', 'upright', *shell(0, tag), curve(0, circle_arc(8, 5.75, 1.75, 0, 359)), ('G', 0, 0, [(6.25, 11), (9.75, 11)]),
        pivots=[(8, 4.0)], solid=plates(0, ease(cut(tag, hole, bar((5.75, 11), (10.25, 11))), .25)))


def bursts(add):
    add('explosion', 'disc', *shell(0, poly([polar(8, 8, r, a) for r, a in ((7.5, -92), (4, -68), (7.25, -40), (4.25, -12), (7.25, 12), (4.25, 38), (7.5, 62), (4.25, 90), (7.25, 122), (4.25, 150), (7.25, 178), (4, -156), (7.25, -132), (4, -112))], [.5, .5]*7)))
    add('starburst', 'disc', *shell(0, star(8, 8, 7.25, .8, 12, .5)))
    lobes = [(8, 4.5, 3.5), (11.5, 8, 3.5), (8, 11.5, 3.5), (4.5, 8, 3.5)]
    add('quatrefoil', 'disc', *shell(0, round_(*[w for a, b in zip(lobes, lobes[1:]+lobes[:1]) for w in (a, (*valley(a[:2], a[2], b[:2], b[2], .5, -1), -.5))])))


def spinner(add):
    arms = [polar(8, 8.75, 4.5, a) for a in (-90, 30, 150)]
    wheels = []
    for a, b in zip(arms, arms[1:]+arms[:1]):
        wheels += [(*a, 2.75), (*valley(a, 2.75, b, 2.75, 1.5, -1), -1.5)]
    body = round_(*wheels)
    holes = [disc(*p, 1) for p in ((8, 8.75), *arms)]
    add('fidget-spinner', 'disc', *shell(0, body), pivots=[(8, 8.75)], solid=plates(0, cut(body, *holes)))


def flash(add):
    front, back = box(1, 5, 12, 15, 2.25), box(4.5, 1.5, 14.5, 10, 2)
    add('flashcards', 'square', *shell(0, front), ('G', 0, 0, [(4.25, 8.75), (8.75, 8.75)]), ('G', 0, 0, [(4.25, 11.75), (7, 11.75)]), *rails(1, moored(back, front)), pivots=[(8, 8)]*2,
        solid=(*plates(0, cut(front, bar((3.75, 8.75), (9.25, 8.75)), bar((3.75, 11.75), (7.5, 11.75)))), *plates(1, *behind(back, front))))


def vest(add):
    body = poly([(2, 4), (3.5, 1), (6, 1), (8, 5.5), (10, 1), (12.5, 1), (14, 4), (14, 15), (2, 15)], [2, 1, .75, 1, .75, 1, 2, 2.25, 2.25])
    add('life-vest', 'square', *shell(0, body), ('G', 0, 0, [(2.75, 8), (13.25, 8)]), ('G', 0, 0, [(2.75, 11.25), (13.25, 11.25)]), solid=plates(0, *apart(ease(cut(body, box(0, 7.5, 16, 8.5, 0), box(0, 10.75, 16, 11.75, 0)), .25))))


def lamps(add):
    pot, knob = round_((6.5, 9, 2.75), (10.5, 4.25, -1.75), (14.25, 4.25, .75), (9, 9, 2.75)), disc(7, 5.5, 1.25)
    rest = bend([(5, 6.75), (1.75, 6.75), (1.75, 10.25), (4.5, 10.25)], [0, 1.75, 1.75, 0]), pen((4.75, 14.25), (10.75, 14.25)), pen((7.75, 11.25), (7.75, 14.25))
    add('magic-lamp', 'square', *shell(0, pot), *plates(0, knob), *rest, pivots=[(8, 14)],
        solid=(*plates(0, ease(join(pot, knob), .25)), *rest))


def pillow(add):
    R, h, w = 20, 5.75, 7.25
    shape = ease(cut(box(8-w, 8-h, 8+w, 8+h, 0), *[disc(8, 8+t*(R+h-1.5), R) for t in (-1, 1)], *[disc(8+t*(R+w-1), 8, R) for t in (-1, 1)]), .75)
    add('pillow', 'tray', *shell(0, shape), ('G', 0, 0, [(6.5, 8), (9.5, 8)]))


def slides(add):
    add('playground-slide', 'square', bend([(1.75, 14.25), (1.75, 1.75), (6.5, 1.75), (6.5, 14.25)], [0, 2.25, 2.25, 0]), pen((1.75, 6.25), (6.5, 6.25)), pen((1.75, 10.25), (6.5, 10.25)),
        bend([(6.5, 6.25), (8.75, 6.25), (11.25, 14.25), (14.25, 14.25)], [0, 2.25, 2.25, 0]), pivots=[(8, 14)])


def buttons(add):
    base, cap = box(1.5, 9.5, 14.5, 14.5, 2), box(4, 4.5, 12, 11, [2.5, 2.5, 0, 0])
    add('push-button', 'square', *shell(0, base), *rails(1, moored(cap, base)), pivots=[(8, 14), (8, 9.5)], solid=(*plates(0, base), *plates(1, *behind(cap, base))))


def bust(add):
    # `user` head/shoulders proportions above the wide base of `chess-pawn`.
    sh = ('U', 0, 0, circle_arc(8, 10.25, 3.5, 180, 360))
    sh_solid = ease(common(disc(8, 10.25, 4.25), box(0, 0, 16, 11.25, 0)), .5)
    add('sculpture', 'upright', bead(8, 3.0, 2.25), sh, *plates(0, FOOT), pivots=[(8, 15)],
        solid=plates(0, disc(8, 3.0, 2.25), sh_solid, SOLE))


def weight(add):
    mass = poly([(4, 5.5), (12, 5.5), (14.5, 15), (1.5, 15)], [1.25, 1.25, 1.75, 1.75])
    add('weight', 'square', curve(0, circle_arc(8, 4, 2.25, 135, 405)), *shell(0, mass), ('G', 0, 0, [(6.25, 10.5), (9.75, 10.5)]))


def stage(add):
    add('stage', 'square', pen((1.75, 1.75), (14.25, 1.75)), *[pen((x, 1.75), (x, 11.5)) for x in (1.75, 14.25)],
        curve(1, circle_arc(1.75, 1.75, 6.25, 0, 90)), curve(2, circle_arc(14.25, 1.75, 6.25, 180, 90)),
        pen((1.75, 14.25), (14.25, 14.25)), pivots=[(8, 1.75), (1.75, 1.75), (14.25, 1.75)])


def brief(add):
    beams = [('L', i, 0, [polar(8, 8, 5.75, a), polar(8, 8, 6.25, a)]) for i, a in enumerate((-140, -90, -40, 40, 90, 140), 1)]
    add('morning-brief', 'square', curve(0, circle_arc(8, 8, 3.25, 180, 360)), *beams,
        pen((1.75, 10.25), (14.25, 10.25)), pen((1.75, 13.75), (9, 13.75)),
        hidden=(4, 5, 6), pivots=[(8, 8)])


def bells(add):
    # Handle on top so it reads unmistakably as a hand-bell; clapper swings on part 1.
    cup = round_((8, 9.25, 3.25), (13, 12.75, .75), (3, 12.75, .75))
    add('hand-bell', 'upright', *plates(0, box(6.75, .75, 9.25, 6, 1.25)), *shell(0, cup), bead(8, 14.25, 1, 1), pivots=[(8, 2)]*2)


def nail(add):
    # Angled like `screwdriver` with distinct head, thick shank, and tapered tip.
    lean_pt = lambda p: (8+(p[0]-8)*math.cos(math.radians(45))-(p[1]-8)*math.sin(math.radians(45)),
                         8+(p[0]-8)*math.sin(math.radians(45))+(p[1]-8)*math.cos(math.radians(45)))
    n_head = ('L', 0, 0, [lean_pt((4.75, 1.0)), lean_pt((11.25, 1.0))])
    n_shank = ('L', 0, 0, [lean_pt((8, 1.25)), lean_pt((8, 12.75))])
    n_tip = turn(poly([(6.75, 11.75), (9.25, 11.75), (8.0, 15.75)], [.25, .25, .25]), 45)
    add('nail', 'diagonal', n_head, n_shank, *plates(0, n_tip), solid=(n_head, n_shank, *plates(0, n_tip)))


def discs(add):
    # Oval flying disc on part 1 with `mail-fast` style speed lines staying still on part 0.
    plate = turn(oval(9, 6, 6, 9, 2.5), -20, (9, 6))
    ways = pen((1.75, 11.25), (5.25, 11.25), part=0), pen((4.25, 14.25), (9.25, 14.25), part=0)
    add('frisbee', 'square', *ways, *shell(1, plate), pivots=[(6, 12), (9, 6)])
    # Minimal disc-golf target: pole, top bar, two curved chains, basket, base.
    c_l = curve(1, circle_arc(8.75, 4.75, 4.5, 217, 130))
    c_r = curve(1, circle_arc(7.25, 4.75, 4.5, -37, 50))
    basket = bend([(3.25, 8.75), (3.75, 11.75), (12.25, 11.75), (12.75, 8.75)], [0, 1.25, 1.25, 0])
    add('disc-golf', 'upright', pen((3.5, 2.0), (12.5, 2.0)), pen((8, 2.0), (8, 14.25)), c_l, c_r, basket,
        pen((5.5, 14.25), (10.5, 14.25)), pivots=[(8, 14), (8, 2.0)])


def balls(add):
    # Staggered diamond dimples on a larger ball with a connected tee.
    dimples, ball, tee = [disc(x, y, .75) for x, y in ((8.0, 3.5), (5.75, 5.75), (10.25, 5.75), (8.0, 8.0))], disc(8, 5.75, 5.25), ('G', 0, 0, [(8.0, 11.25), (8.0, 14.25)])
    add('golf-ball', 'upright', *shell(0, ball), *plates(1, *dimples), tee, pivots=[(8, 14.25), (8, 5.75)], solid=(*plates(0, cut(ball, *dimples)), tee, *plates(1)))
    # Angled paddle matching `table-tennis` beside a perforated ball.
    pad = turn(ease(join(box(2.5, 1.0, 9.5, 9.0, 2.5), box(4.75, 8.25, 7.25, 15.0, [0, 0, 1.25, 1.25])), .25), 35, (6.0, 8.5))
    p_ball, p_holes = disc(12.5, 12.0, 2.75), [disc(11.6, 11.1, .75), disc(13.4, 12.9, .75)]
    add('pickleball', 'square', *shell(0, pad), *shell(1, p_ball), pivots=[(4.5, 13.5), (12.5, 12.0)], solid=(*plates(0, pad), *plates(1, cut(p_ball, *p_holes))))


def cabins(add):
    frame = box(2, 1, 14, 15, 5)
    add('airplane-window', 'upright', *shell(0, frame), ('G', 1, 0, [(6, 8.5), (8.5, 5)]), ('G', 1, 0, [(8, 11), (10, 8.25)]), pivots=[(8, 8)]*2)
    # Closed cabin window: same tall oval bezel with the blank shade all the way down and a short horizontal pull bar near the bottom edge.
    add('airplane-window-closed', 'upright', *shell(0, frame), ('G', 0, 0, [(6.25, 11.25), (9.75, 11.25)]), pivots=[(8, 8)])


def people(add):
    add('aura', 'square', *plates(0, disc(8, 7.25, 2)), curve(0, circle_arc(8, 14.25, 3, 180, 360)), curve(1, circle_arc(8, 8, 6.25, 150, 390)), pivots=[(8, 14), (8, 8)])
    add('head', 'square', ('F', 0, 14, PROFILE))


def coins(add):
    # Shrunk `flame` silhouette inside the ring.
    flame = round_((8.5, 4.5, .5), (8.0, 9.0, 2.75), (5.5, 6.5, .5), (7.0, 6.75, -.5))
    add('token-burn', 'disc', RING, *plates(1, flame), pivots=[(8, 8), (8, 11)])


def screw(add):
    blade = ease(cut(round_((9, 3.25, 2.25), (8, 8, .75)), disc(8, 8, 2.75)), .25)
    add('propeller', 'disc', *plates(0, *[turn(blade, a) for a in (0, 120, 240)]), bead(8, 8, 1.75), pivots=[(8, 8)])


def hook(add):
    add('fish-hook', 'upright', curve(0, circle_arc(10.5, 3.25, 1.5, 90, 449)), curve(0, line((10.5, 4.75), (10.5, 10.5)), circle_arc(7, 10.5, 3.5, 0, 180), line((3.5, 10.5), (3.5, 7.5))) , pen((3.5, 7.5), (6, 9.75)), pivots=[(10.5, 3)])


def park(add):
    # Scaled `tree` crown and shrunk `bench`, seated on the same ground line (y=14.25).
    lobes = [(3.0, 7.5, 2.25), (4.75, 5.5, 2.5), (6.5, 7.5, 2.25)]
    crown = round_(*[w for a, b in zip(lobes, lobes[1:]+lobes[:1]) for w in (a, (*valley(a[:2], a[2], b[:2], b[2], .5, -1), -.5))])
    trunk = pen((4.75, 8.25), (4.75, 14.25), part=1)
    b_back = bend([(10.0, 11.75), (10.0, 8.75), (14.25, 8.75), (14.25, 11.75)], [0, .75, .75, 0])
    b_seat = pen((9.25, 11.75), (14.5, 11.75))
    b_legs = (pen((10.5, 11.75), (10.5, 14.25)), pen((13.75, 11.75), (13.75, 14.25)))
    add('park', 'square', b_back, b_seat, *b_legs, *shell(1, crown), trunk, pivots=[(12, 14.25), (4.75, 14.25)],
        solid=(*plates(0, box(9.25, 8.0, 14.75, 10.25, [1, 1, .25, .25])), b_seat, *b_legs,
               *plates(1, ease(cut(crown, box(3.5, 7.75, 6.0, 18, [.5, .5, 0, 0])), .5)), trunk))


def draw(add):
    parts = (
        capitol, gyroscope, intercom, plugs, retro, pump, disco, seats, hanger, bursts, spinner, flash, vest, lamps, pillow, slides,
        buttons, bust, weight, stage, brief, bells, nail, discs, balls, cabins, people, coins, screw, hook, park)
    for part in parts:
        part(add)
