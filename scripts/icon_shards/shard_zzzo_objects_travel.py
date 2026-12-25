"""Vehicles, doors, home sensors, geometry, weather, nature and clothes."""
from icon_bodies import TYRE, bang, carved
from icon_cut import apart, bar, box, common, cut, disc, ease, grow, join, pen, plates, poly, rail, rails, round_, shell, turn
from icon_geom import chain, circle_arc, fillet_chain, line, polar
from icon_parts import behind, bend, curve, drop, moored, ring_, spokes
from icon_shards.shard_z_traffic import SPOTS, TYRES, WHEELS, car_seat, on_tyres


def travel(add):
    # Long, low open-top convertible roadster profile facing right (matching `car-side` wheels & baseline):
    # low sweeping beltline, long hood, short deck, short raked windshield and seat-back hint.
    c_hull = poly([
        (1.0, 12.5), (1.0, 5.75), (10.5, 5.75), (15.0, 6.25), (15.0, 12.5),
    ], [1.0, 1.0, 0.5, 1.5, 1.0])
    c_ws = pen((10.25, 5.75), (8.25, 2.5))
    c_seat = pen((5.25, 5.75), (4.5, 3.75))
    c_walls = moored(c_hull, *TYRES)
    add('convertible', 'square', *rails(0, c_walls), *[ring_(*p, TYRE) for p in SPOTS],
        c_ws, c_seat, *spokes(*WHEELS),
        hidden=(1, 2), pivots=[(8, 8), *SPOTS],
        solid=(*plates(0, *on_tyres(c_hull)), c_ws, c_seat, *spokes(*WHEELS, full=True)))

    # Headlight low beam: same lamp housing as `headlight`, rays angled downward.
    lamp = poly([(8, 2.5), (15, 2.5), (15, 13.5), (8, 13.5)], [1, 5.5, 5.5, 1])
    low_rays = [pen((5.25, y), (1.75, y + 1.5), part=1) for y in (3.5, 7.5, 11.5)]
    add('headlight-low', 'tray', *shell(0, lamp), *low_rays, pivots=[(8, 8), (4, 8)])

    # Headlight fog: exact `headlight-low` ray positions & spacing crossed by one gentle vertical wave.
    fog_wave = curve(0, fillet_chain([(3.75, 2.25), (3.0, 5.0), (4.5, 10.5), (3.75, 13.75)], [0, 1.5, 1.5, 0]))
    add('headlight-fog', 'tray', *shell(0, lamp), *low_rays, fog_wave, pivots=[(8, 8), (4, 8)])

    # Ventilated car seat: standard car_seat with a crisp 3-blade fan spinning on its hub.
    s_body, s_head, _ = car_seat()
    hub = (11.75, 5.25)
    vanes = ease(join(disc(*hub, .75), *[turn(round_((hub[0], hub[1] - 1.75, .75), (*hub, .5)), a, hub) for a in (0, 120, 240)]))
    add('seat-fan', 'square', *shell(0, s_body), *plates(0, s_head), *plates(1, vanes),
        pivots=[(8, 8), hub], solid=(*plates(0, s_body, s_head), *plates(1, vanes)))


def home_and_doors(add):
    # French doors: one outer frame, center seam, two tall glass panes and handles beside the seam.
    fd_frame = box(1.5, 1.5, 14.5, 14.5, 1.5)
    fd_mid = pen((8.0, 2.25), (8.0, 13.75))
    fd_gl = [box(3.75, 3.75, 5.75, 8.5, 0.5), box(10.25, 3.75, 12.25, 8.5, 0.5)]
    fd_kn = [disc(5.75, 11.25, 0.75), disc(10.25, 11.25, 0.75)]
    fd_sol = apart(ease(cut(fd_frame, bar((8.0, 0.5), (8.0, 15.5), 1.0), *fd_gl, *fd_kn), 0.25))
    add('french-door', 'square', *shell(0, fd_frame), fd_mid,
        *[r for g in fd_gl for r in shell(0, g)], *plates(0, *fd_kn),
        solid=plates(0, *fd_sol))

    # Sliding door: top and bottom track rails, fixed right panel (part 0),
    # overlapping front left sliding panel (part 1) with vertical handle line.
    tracks = [pen((1.75, 1.75), (14.25, 1.75)), pen((1.75, 14.25), (14.25, 14.25))]
    rear = box(8.0, 3.5, 14.25, 12.5, 1.0)
    front = box(1.75, 3.5, 9.0, 12.5, 1.0)
    handle = pen((4.0, 6.75), (4.0, 9.25), part=1)
    add('sliding-door', 'square',
        *tracks,
        *rails(0, moored(rear, front)),
        *shell(1, front), handle,
        pivots=[(8, 8), (5.375, 8)],
        solid=(*tracks, *plates(0, *behind(rear, front)), *plates(1, cut(front, bar((4.0, 6.25), (4.0, 9.75))))))

    # Closed curtains: top rod + two scalloped, pleated hanging drapes meeting at center.
    # Shared center seam gives 4 equal pleats across 1.75..14.25 (1.625 white per pleat).
    rod = curve(0, line((1.75, 1.75), (14.25, 1.75)))

    def half_curtain(part, x0, x1):
        xm = (x0 + x1) / 2
        hem = fillet_chain([(x0, 1.75), (x0, 14.0), (xm, 12.25), (x1, 14.0), (x1, 1.75)],
                           [0, 1.25, 1.0, 1.25, 0])
        pleat = curve(part, line((xm, 1.75), (xm, 11.0)))
        return curve(part, hem), pleat

    l_out, l_pleat = half_curtain(1, 1.75, 8.0)
    r_out, r_pleat = half_curtain(2, 8.0, 14.25)
    # Solid panels sit with 1.0 air gap at center (x=7.5 vs 8.5) and 1.0 below the rod (y=3.5).
    sl = poly([(1.0, 3.5), (7.5, 3.5), (7.5, 14.5), (4.25, 12.75), (1.0, 14.5)], [0.25, 0.25, 1.25, 1.0, 1.25])
    sr = poly([(8.5, 3.5), (15.0, 3.5), (15.0, 14.5), (11.75, 12.75), (8.5, 14.5)], [0.25, 0.25, 1.25, 1.0, 1.25])
    add('curtains-closed', 'square', rod, l_out, l_pleat, r_out, r_pleat,
        pivots=[(8, 2), (1.75, 1.75), (14.25, 1.75)],
        solid=(rod,
               *plates(1, ease(cut(sl, bar((4.25, 2.5), (4.25, 10.75))), 0.25)),
               *plates(2, ease(cut(sr, bar((11.75, 2.5), (11.75, 10.75))), 0.25))))


def shapes_and_media(add):
    # Checkerboard: 3x3 alternating black/white tiles touching corner-to-corner inside a 13x13 frame.
    cf = box(1.5, 1.5, 14.5, 14.5, 2.0)
    cs = 3.5
    ox, oy = 8.0 - 1.5 * cs, 8.0 - 1.5 * cs
    pad = 0.25
    dark_cells = [box(ox + c * cs - pad, oy + r * cs - pad, ox + (c + 1) * cs + pad, oy + (r + 1) * cs + pad, 0.25)
                  for r in range(3) for c in range(3) if (r + c) % 2 == 0]
    dark_lattice = ease(common(join(*dark_cells), grow(cf, -0.75)), 0.25)
    light_cells = [box(ox + c * cs + pad, oy + r * cs + pad, ox + (c + 1) * cs - pad, oy + (r + 1) * cs - pad, 0.25)
                   for r in range(3) for c in range(3) if (r + c) % 2 == 1]
    add('checkerboard', 'square', *shell(0, cf), *plates(1, dark_lattice), pivots=[(8, 8), (8, 8)],
        solid=plates(0, ease(cut(cf, *light_cells), 0.25)))

    # Direct current electrical symbol: solid bar over three dashed segments.
    add('direct-current', 'strip',
        pen((1.75, 5.5), (14.25, 5.5)),
        pen((1.75, 10.5), (4.25, 10.5)),
        pen((6.75, 10.5), (9.25, 10.5)),
        pen((11.75, 10.5), (14.25, 10.5)))

    # Field of view wide: upward-facing closed 70° sector (no origin dot), matched with ultrawide (120°).
    fov_w_pts = [(8.0, 13.75)] + [polar(8.0, 13.75, 11.75, -125 + (70.0 * i / 16)) for i in range(17)]
    fov_w = ease(poly(fov_w_pts, [1.0] + [0.0] * 17), 0.5)
    add('field-of-view-wide', 'square', *shell(0, fov_w), soft=True, solid=plates(0, fov_w))


def weather_nature_clothes(add):
    # Half-filled droplet: same silhouette as `droplet`, divided across its belly; solid cuts top white cleanly.
    body = drop(8, 9.75, 5.25, 1, .75)
    upper = ease(common(grow(body, -1.5), box(0, 0, 16, 8.75, 0)), .5)
    waterline = curve(0, line((3.5, 9.25), (12.5, 9.25)))
    add('droplet-half', 'upright', *shell(0, body), waterline,
        solid=(*shell(0, body), ('Q', 0, 0, rail(upper[0], True))))

    # Wide-brim sun hat: wide low curved brim under a lower rounded crown with ribbon band.
    brim = curve(0, circle_arc(8, 2.0, 11.5, 56, 124))
    crown = bend([(3.75, 11.75), (3.75, 6.0), (12.25, 6.0), (12.25, 11.75)], [0, 3.25, 3.25, 0])
    band = pen((3.75, 9.5), (12.25, 9.5))
    crown_solid = poly([(3.0, 11.75), (3.0, 6.0), (13.0, 6.0), (13.0, 11.75)], [0.5, 4.0, 4.0, 0.5])
    add('sun-hat', 'tray', crown, band, brim, soft=True,
        solid=(*plates(0, *apart(ease(cut(crown_solid, bar((0, 9.5), (16, 9.5))), 0.25))), brim))


def draw(add):
    travel(add)
    home_and_doors(add)
    shapes_and_media(add)
    weather_nature_clothes(add)
