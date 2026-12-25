"""The small tools of hand, yard and house, and what lies in the drawer beside them."""
from icon_cut import apart, bar, box, common, cut, disc, ease, grow, join, mirror, pen, plates, poly, rail, rails, round_, shell, turn
from icon_geom import circle_circle_intersect, fillet_chain, polar
from icon_parts import bend, engraved, lean, leaned, moored, ring_, spokes, steady


def workshop(add):
    # Each jaw is one piece with the grip across from it, so they can open like `scissors`. The eye is the bite for a pipe: with the slit
    # alone they are a peg, and for a bolt in a ring there is no room at 16 px.
    left = ease(cut(poly([(7.5, 1), (5.75, 1), (4.25, 5.25), (6.25, 8.1), (7.5, 7.15)], [.25, .75, 2, .25, .25]), disc(8, 4.5, 1.25)), .25)
    half = lambda part, side, jaw: (*plates(part, jaw), bend([(8-side*1.9, 5.5), (8+side*4.25, 10.25), (8+side*4.25, 14.25)], [0, 3, 0], part))
    add('pliers', 'square', *half(0, 1, left), *half(1, -1, mirror(left)), pivots=[(8, 7)]*2)
    # The frame is the letter, and the screw comes through the open end of it.
    frame = bend([(11.25, 3.75), (11.25, 1.75), (2.25, 1.75), (2.25, 10.75), (13.75, 10.75)], [0, .75, 2.75, 2.75, 0])
    screw = [pen(a, b, part=1) for a, b in (((11.25, 7.25), (11.25, 14.25)), ((9.25, 7.25), (13.25, 7.25)), ((8.75, 14.25), (13.75, 14.25)))]
    add('clamp', 'square', frame, *screw, pivots=[(8, 8), (11.25, 10.75)])
    # The haft of `screwdriver`, and a narrow blade that ends in one full slant: with a blade as wide as the haft and less of a slant it was
    # a paint brush.
    haft, neck = lean(box(5.25, -1.5, 10.75, 5.5, [2.5, 2.5, 1, 1])), leaned(0, (8, 4.75), (8, 9))
    edge = lean(poly([(6.25, 7.5), (9.75, 7.5), (9.75, 13.25), (6.25, 16.75)], [.75, .75, .5, .75]))
    add('chisel', 'square', *shell(0, haft), neck, *plates(0, edge), pivots=[(8, 8)])
    # A blade as wide as a brick and a haft for one hand: `shovel` has a narrow blade and a stick.
    blade, haft = lean(poly([(3.25, 7.75), (12.75, 7.75), (8, 17.5)], 1.25)), lean(box(6.25, -2, 9.75, 4.25, [1.5, 1.5, .75, .75]))
    neck = leaned(0, (8, 4), (8, 8.5))
    add('trowel', 'square', *shell(0, blade), neck, *plates(0, haft), pivots=[(8, 8)], solid=(*plates(0, blade, haft), neck))


def yard(add):
    # Four tines, as long as they are apart: longer or more of them are a comb.
    add('rake', 'square', leaned(0, (8, -2.5), (8, 9.75)), leaned(0, (3, 9.75), (13, 9.75)),
        *[leaned(0, (x, 9.75), (x, 13.75)) for x in (3, 6.33, 9.67, 13)], pivots=[(8, 8)])
    # The tub stands on its handle and the wheel is let into its floor. Filled, the tub gives way to the wheel. With the handle at the rim it
    # was a desk, or a cart that had lost a wheel.
    # All of it is lines about their middle, so handle, floor and leg are one line at every pen.
    hub, r, floor = (11.75, 11.75), 3.25, 9.25
    tub, tyre = poly([(3.5, 1.5), (15, 1.5), (11.5, floor+.5), (5, floor+.5)], [1, 1, 1, .25]), disc(*hub, r)
    rim = 'U', 0, 0, fillet_chain([(4.5, 2.25), (14, 2.25), (11, floor), (5.75, floor)], [.25]*4, True)
    hold, leg = pen((1.75, floor), (5.75, floor)), pen((5.75, floor), (5.75, 14.25))
    add('wheelbarrow', 'square', rim, hold, leg, ring_(*hub, r), *spokes((*hub, r)), hidden=(1,), pivots=[(8, 8), hub],
        solid=(*plates(0, ease(cut(tub, grow(tyre)), .25), tyre), ('Q', 0, 0, rail(disc(*hub, .75)[0], True)), hold, leg, *spokes((*hub, r), full=True)))


def house(add):
    # Half a ball of rubber on its lip, under a stick as long as the cup is high. With a short stick it is a dish cover, without the lip a bell.
    cup = ease(join(box(2.5, 11.5, 13.5, 15, 0), common(disc(8, 11.5, 4.25), box(0, 0, 16, 12.5, 0))), .75)
    add('plunger', 'upright', pen((8, 1.75), (8, 7.25)), *shell(0, cup), pivots=[(8, 15)])
    # From the side: the ramp, the wall behind it that runs on into the handle, and the crumbs on their way up. It lies flat: a steep ramp is a
    # hill. From above a pan on a handle is `shovel` or `brush`.
    ramp = [(11.5, 8), (1.75, 11.5), (1.75, 14.25), (12, 14.25)]
    pan, crumbs = bend([*ramp, (12, 6.75), (14.25, 2.75)], [0, .75, .5, 1.25, 2.5, 0]), plates(0, disc(3.25, 7.75, 1.25), disc(6.75, 5.25, 1))
    add('dustpan', 'square', pan, *crumbs, solid=(pan, *plates(0, poly([(12, 7.75), *ramp[1:]], [.25, .75, .5, 1.25])), *crumbs))
    # A soft block on its scouring pad, and the suds over it. Three holes and no pad were a face, and with a waist it was `gamepad`. The two
    # holes are unlike and not level, or they are eyes, and each look has them in the middle of what is left over the pad.
    block, pores = box(1.25, 6, 14.75, 14.75, 2.5), lambda y: [disc(6, y, 1), disc(10.25, y-.5, .75)]
    pad, foam = box(1.25, 11.75, 14.75, 14.75, [.25, .25, 2.5, 2.5]), box(1.25, 6, 14.75, 10.75, [2.5, 2.5, .25, .25])
    suds = plates(0, disc(11, 2.75, 1.75), disc(7, 3.75, 1))
    add('sponge', 'square', *suds, *shell(1, block), *plates(1, pad, *pores(9.75)), pivots=[(8, 3), (8, 10.5)],
        solid=(*suds, *plates(1, cut(foam, *pores(8.5)), pad)))
    # Two slats with the coil of the spring between them.
    coil = disc(8, 6.25, 1.75)
    slat = cut(poly([(4.75, 1), (7.5, 1), (7.5, 8), (5.5, 15), (2.75, 15), (3.75, 5)], [.75, .25, .5, .75, .75, 3]), grow(coil))
    add('clothespin', 'upright', *plates(0, *[p for side in (slat, mirror(slat)) for p in apart(ease(side, .5))], coil), pivots=[(8, 6.25)])


def drawer(add):
    # Half out, so blade and handle are seen each for itself. The handle is dark and carries the pin: hollow, it has no room for one. Filled,
    # the blade lies over it.
    # The pin lies so far in that the back of the blade leaves the handle on its flat: on its round it leaves a hump.
    handle, pin = box(1, 9.75, 15, 14.75, 2.25), (4.25, 12.25)
    blade = turn(poly([(1.75, 14.75), (1.75, 9.75), (11.75, 9.75), (16.25, 13.25), (15.5, 14.75)], [2.5, 2.5, 4, .75, .5]), -45, pin)
    grip = poly([(6.75, 14.75), (11.75, 9.75), (15, 9.75), (15, 14.75)], [.5, .25, 2.25, 2.25])
    add('pocket-knife', 'square', *plates(0, cut(handle, disc(*pin, .75))), *rails(1, moored(blade, handle)), pivots=[(8, 8), pin],
        solid=(*plates(0, grip), *plates(1, cut(blade, disc(*pin, .75)))))
    # The flame of `campfire`, larger, stands upright over the head while the stick slants. Leaning along the stick it was a leaf on its stem.
    # The head stays dark in the light of its flame. A match beside its box is two small things.
    x, y, r, tip, hollow = 9.75, 7.5, 4, (11.25, 1.5, .5), 3
    flank = *circle_circle_intersect(tip[:2], 8-tip[2], (x, y), 8-r, -1)[0], 8
    flame, head = round_(tip, (*polar(x, y, r+hollow+.02, -44), -hollow), (x, y, r), flank), disc(x, y, 1.5)
    add('matches', 'square', pen((x-6.5, y+6.5), (x, y)), *plates(0, head), *shell(1, flame), pivots=[(8, 8), (x, y+r)],
        solid=(pen((x-6.5, y+6.5), (x-2.5, y+2.5)), *plates(1, cut(flame, head))))
    # The beam and three short rays round the place where it falls: one long arm of a burst is the sign for a laser. With the rays further off, it
    # was a wand. A dot or a star at its end is `sparkle-wand`.
    tube, spot = cut(lean(box(6, 9.75, 10, 16.5, [.75, .75, 1.75, 1.75])), lean(disc(8, 12.75, .75))), 2.25
    rays = [leaned(0, (8+2.5*u, spot+2.5*v), (8+3.25*u, spot+3.25*v)) for u, v in ((0, -1), (1, 0), (-1, 0))]
    add('laser-pointer', 'square', *plates(0, tube), leaned(0, (8, 8), (8, spot+2.5)), *rays)
    # `feature-phone` has a screen and keys. This one has a stout aerial, a knob, and the slots of its loudspeaker.
    body, slots = box(3, 4.5, 13, 15, 1.75), [pen((6.5, y), (9.5, y)) for y in (8.25, 11.25)]
    horns = lambda foot: (box(4.75, 1, 7, foot, [1, 1, .25, .25]), box(9, 2.5, 11.25, foot, [.75, .75, .25, .25]))
    add('walkie-talkie', 'upright', *shell(0, body), *plates(0, *horns(5.25)), *slots,
        solid=plates(0, *engraved(ease(join(body, *horns(7)), .25), *slots)))


def music(add):
    # Cut in at the waist where `guitar` is only drawn in, upright, and never without its bow. The one line down it is the board under the
    # strings: without it the body is a gourd.
    x = 5.75
    bouts = join(disc(x, 10.75, 4.25), disc(x, 7.5, 3.5), box(x-2.5, 7.5, x+2.5, 10.75, 0))
    body = ease(cut(bouts, *[disc(x+s*4.75, 8.75, 1.75) for s in (-1, 1)]), .25)
    scroll, bow = plates(0, box(x-1.25, 1, x+1.25, 2.75, .75)), (pen((13.75, 1.75), (13.75, 14.25)), *steady(0, box(11.75, 10.25, 13.75, 13, [.5, .25, .25, .5])))
    add('violin', 'square', *shell(0, body), pen((x, 2), (x, 9.25)), *scroll, *bow, solid=(*plates(0, cut(body, bar((x, 6), (x, 10.5)))), pen((x, 2), (x, 5)), *scroll, *bow))


def draw(add):
    workshop(add)
    yard(add)
    house(add)
    drawer(add)
    music(add)
