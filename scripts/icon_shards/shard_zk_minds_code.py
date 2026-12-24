"""Robots and models, and what is done with a branch and with code."""
from math import sqrt

from icon_bodies import ASKS, BRANCH, CHAT, CORNER, FAR, FILE, NEAR, TRUNK, carved, commit, cross, loupe, minus, plus, small_cog, tick
from icon_cut import AIR, HALO, PEN, SLASH, apart, bar, cut, disc, ease, grow, join, pen, plates, poly, rails, ribbon, round_, shell, solid, trim
from icon_geom import belt, fillet_chain, four_circle_star, valley
from icon_parts import CORNER_MARKS, bead, bend, dome, moored, steady, yielding

# The left half of `brain`, from its foot to its crown.
LOBES = (5.75, 12.25, 2.75), (4.25, 8, 3.25), (5.75, 3.75, 2.75)


def cleft(a, b):
    """The small circle that eases the dent between two lobes."""
    return *valley(a[:2], a[2], b[:2], b[2], .5, -1), -.5


def lobed(lobes):
    """Lobes from the first to the last, and what eases the dents between them."""
    return [w for a, b in zip(lobes, lobes[1:]) for w in (a, cleft(a, b))]+[lobes[-1]]


def robots(add):
    # The head of `bot`, open where the strike would leave a hook of its corner, so the left wall ends straight. A closed frame is fitted to its box,
    # an open line and a plate are not: these corners stand further out and give the same head. On the strike lies the right eye, which is left out:
    # half of it would be a lump. The strike ends on the axis of the bend it runs into.
    skull, top = [(1.7, 5), (14.3, 5), (15.35, 15), (.65, 15)], (8, 2.25)
    strike, off = (*SLASH[:3], [SLASH[3][0], (13.25, 13.25)]), (PEN/2+AIR)*sqrt(2)
    # In the solid the head is two plates with air on either side of the strike. The upper one is one piece with the aerial, keeps its size at every
    # pen, or a thin one would part the two, and stops before it is a point. In the lower one the eye stands in the middle of what is left.
    upper = poly([(7.25, 2.25), (8.75, 2.25), (8.75, 5), skull[1], (14.93, 11), (11+off, 11), (7.25, 7.25-off)], [0, 0, .5, 3.5, .5, .5, .5])
    lower = ease(cut(poly(skull, [3.5, 3.5, 0, 3.5]), poly([(-9, off-9), (25, 25+off), (25, -9)], 0)), .5)
    add('bot-off', 'square', ('A', 0, 14, [(1.6, 6), skull[3], skull[2], skull[1], (5, 5)]), pen((8, 5), top), bead(*top, 1.25), bead(5.75, 10, 1.25),
        strike, solid=(*steady(0, ease(join(upper, disc(*top, 1.25)), .25), cut(lower, disc(5, 10.5, 1.25))), strike))
    # The head of `bot` with the tail of `chat`. Without the aerial it was `message-dots`.
    head = fillet_chain([(1, 4.5), (15, 4.5), (15, 12.75), (5, 12.75), (1, 15)], [3, 3, 3, 1, .75], closed=True)
    eyes = [(x, 8.625) for x in (5.5, 10.5)]
    add('chat-bot', 'square', ('V', 0, 0, head), pen((8, 4.5), (8, 2)), bead(8, 2, 1.25), *[bead(*e, 1.25, i) for i, e in enumerate(eyes, 1)],
        pivots=[(8, 8), *eyes])


def brains(add):
    # One half of `brain` as it is there, with a fold out of every cleft: loose in the white a fold was a crumb at 12 px, and without any the solid
    # is a plug. The seam is the wall that the lines come out of, and they end where the other half would.
    seam, ends = 8.5, ((3.5, 12.25), (8, 13.5), (12.5, 12.25))
    half = belt(*lobed([(5.5, 12, 3), (4, 8, 3), (5.5, 4, 3)]), (seam+.25, 1.5, .5), (seam+.25, 14.5, .5))
    leads = *[pen((seam, y), (x, y)) for y, x in ends], *[bead(x, y, 1.5) for y, x in ends]
    folds = lambda start, end: [fillet_chain([(4.75-4*start, 8-s*(2+1.5*start)), (4.75, 8-s*2), (end, 8-s*2)], [0, 3.5, 0]) for s in (1, -1)]
    add('brain-circuit', 'square', ('V', 0, 0, half), *[('U', 0, 0, run) for run in folds(.35, 5.5)], *leads,
        solid=(*plates(0, *apart(ease(cut(solid(half), *[ribbon(run) for run in folds(1, 5.75)]), .5))), *leads))
    # Only the seam is left of what is in `brain`: with the fold beside it the left half was grey at 12 px.
    mind = solid(belt(*lobed([*LOBES, *[(16-x, y, r) for x, y, r in reversed(LOBES)]]), cleft((10.25, 12.25, 2.75), LOBES[0])))
    x = y = 11.5
    room, seam = disc(x, y, 4), y-sqrt((4+HALO)**2-(x-8)**2)
    add('brain-cog', 'square', *rails(0, yielding(mind, room)), pen((8, 2.75), (8, seam)), *small_cog(x, y), pivots=[(8, 8), (x, y)],
        solid=(*plates(0, *apart(ease(cut(mind, grow(room), bar((8, -4), (8, 20), AIR, False)), .25))), *small_cog(x, y)))


def turned(add, name, sound, text, back):
    """Sound and text beside each other, read from the left: what it is first, then what it becomes, and that is the part that acts. The sound is
    mirrored in the partner. The text is not: its rows begin on the left wherever they stand."""
    said = sorted((sound+(6-x if back else x), h) for x, h in ((0, 1.5), (3, 5.5), (6, 3.25)))
    rows = (3.75, 3.5), (8, 3.5), (12.25, 1.5)
    add(name, 'square', *[pen((x, 8-h), (x, 8+h), part=i*back) for i, (x, h) in enumerate(said, 1)],
        *[pen((text, y), (text+w, y), part=i*(not back)) for i, (y, w) in enumerate(rows, 1)])


def brackets(x, y):
    """The brackets of `code-block` as a mark, 8 x 5.5. Each is a part of its own, for they go apart."""
    return [('L', i, 0, [(x+s*1.75, y-2), (x+s*3.25, y), (x+s*1.75, y+2)]) for i, s in ((1, -1), (2, 1))]


def draw_git(add):
    # The bends of `git-branch` on both sides of one commit. It has no arrow heads: those are `split`.
    add('git-fork', 'square', *[commit(*spot) for spot in ((NEAR, NEAR), (FAR, NEAR), (8, FAR))],
        bend([(NEAR, 5.5), (NEAR, 7.75), (FAR, 7.75), (FAR, 5.5)], [0, 2, 2, 0]), pen((8, 7.75), (8, 10.25)))
    # The arrow of `git-pull-request`, and the same one turned half round about the middle.
    # With an arrow at the top and one at the bottom the heads would make it taller than the rings do, so both come in a little.
    ask = [(kind, part, side, [(x, y+.25 if y < 8 else y) for x, y in run]) for kind, part, side, run in ASKS]
    add('git-compare', 'square', commit(NEAR, NEAR), commit(FAR, FAR), *ask,
        *[(k, part, side, [(16-x, 16-y) for x, y in run]) for k, part, side, run in ask])
    # A branch that leaves one commit and comes back at the next, with one of its own on the way. Two slanted lines to that commit are
    # `git-merge` twice, and at 12 px a triangle.
    add('git-graph', 'square', commit(NEAR, NEAR), commit(NEAR, FAR), commit(FAR, 8), TRUNK,
        *[bend([(5.5, y), (FAR, y), (FAR, 8+s*2)], [0, 2, 0]) for y, s in ((NEAR, -1), (FAR, 1))])
    # The line of `git-merge`, stopped before the cross that stands where the two would be one. Two commits over a cross in the middle
    # say it as well, and are a pair of scissors.
    out = NEAR+sqrt(2)
    way = trim(fillet_chain([(out, out), (8, 8), (10.25, 8)], [0, 3, 0]), disc(FAR, 8, 3.75))[0]
    add('git-conflict', 'square', commit(NEAR, NEAR), commit(NEAR, FAR), TRUNK, ('U', 0, 0, way), *cross(FAR, 8), pivots=[(8, 8), (FAR, 8)])
    # A plus reaches down where a cross is open, so the line under it is shorter than in `git-pull-request-closed`.
    add('git-pull-request-plus', 'square', *[commit(*spot) for spot in ((NEAR, NEAR), (NEAR, FAR), (FAR, FAR))], TRUNK,
        pen((FAR, 8.25), (FAR, 10.5)), *plus(FAR, NEAR), pivots=[(8, 8), (FAR, NEAR)])
    # `git-branch` whole, and the mark in the corner that it leaves free. In the place of the second commit it left the branch no room to
    # come round, and what was left of it was a hook.
    for name, mark in (('plus', plus(FAR, FAR)), ('minus', minus(FAR, FAR)), ('check', tick(12, FAR))):
        add('branch-'+name, 'square', commit(NEAR, NEAR), commit(FAR, NEAR), commit(NEAR, FAR), TRUNK, BRANCH, *mark, pivots=[(8, 8), (FAR, FAR)])


def draw_code(add):
    # The brackets of `code`, small enough to stay a whole pair in the corner across from the glass. Larger, the right one lost its lower arm to
    # it, and what was left of that was a hook.
    c, grip = 11, (14.25, 14.25)
    add('code-search', 'square', *[('L', 0, 0, [(6.25+s*x, y) for x, y in ((2.25, 1.75), (4.5, 4.25), (2.25, 6.75))]) for s in (-1, 1)],
        *loupe(c, c, hold=grip), pivots=[(8, 8), grip])
    # The prompt of `terminal`, a little narrower: as much white between the two as beside them. The cursor is a part of its own.
    prompt = [(5, 6.5), (6.75, 8.25), (5, 10)], [(9.25, 10), (10.75, 10)]
    FILE.holds(add, 'file-terminal', *[('L', i, 0, run) for i, run in enumerate(prompt)], turn=(10, 10))
    x, y = CHAT.middle
    add('chat-code', CHAT.family, CHAT.wall(), *carved(brackets(x, y)), pivots=[CHAT.pivot, (x-2.5, y), (x+2.5, y)], seated=False)

    # The bug is struck by a cross: its legs lie along a strike and are lost beside it, or the strike is one leg more. It is `bug` at three
    # quarters, and the cross stands where its last leg would be. As large as `bug` and stopped short of the cross, its back was an open hook
    # with a stump on it. The legs spread as they do there, or they are bristles at 12 px, and without the middle ones it was someone with his
    # arms up. The solid goes without the line down its back: the halves would be as narrow as two legs.
    x, back, face = 6, round_((6, 7.5, 3), (6, 9.25, 3)), disc(6, 3.75, 2.75)
    fan = (-1, 6.5, 5), (-1, 8.25, 8.25), (-1, 10.25, 11.75), (1, 6.5, 5), (1, 8.25, 8.25)
    legs = [pen((x+s*2.5, y), (x+s*4.25, z)) for s, y, z in fan]
    add('bug-off', 'square', *shell(0, back), *rails(0, moored(face, back)), *legs, *cross(*CORNER), pivots=[(8, 8), CORNER],
        solid=(*plates(0, back, ease(cut(face, grow(back)))), *legs, *cross(*CORNER)))

    # Two noughts and two ones, two units from row to row. The counter of a nought is as wide as the pen.
    nought = lambda x, y: ('U', 0, 0, fillet_chain([(x-1.5, y), (x+1.5, y), (x+1.5, y+4.5), (x-1.5, y+4.5)], 1.5, True))
    one = lambda x, y: ('L', 0, 0, [(x-1.75, y+1.125), (x, y), (x, y+4.5)])
    add('binary', 'square', nought(4.75, 1.75), one(11.75, 1.75), one(5.25, 9.75), nought(11.25, 9.75))


def draw_minds(add):
    # The large one of `sparkles`, as wide as `star`. Its tips are a little rounder, or the white in them ended in four needles.
    add('sparkle', 'square', *shell(0, solid(four_circle_star(8, 8, sqrt(7**2-1.25**2), 1.25))), pivots=[(8, 8)])
    robots(add)
    brains(add)

    # Three layers, and each node is joined to its neighbours in the next. With every line there is it was a grey patch at 12 px. The middle
    # layer stands wide, so each line turns in its node: with lines that ran straight on it was an arrow head. The nodes are those of `network`.
    left, right, top, foot, over, under = 2.75, 13.25, 2.75, 13.25, 4, 12
    add('neural-network', 'square', pen((left, top), (8, over), (right, 8), (8, under), (left, foot)), pen((8, over), (left, 8), (8, under)),
        *[bead(x, y, 1.75) for x, y in ((left, top), (left, 8), (left, foot), (8, over), (8, under), (right, 8))])

    turned(add, 'speech-to-text', 1.75, 10.75, False)
    turned(add, 'text-to-speech', 8.25, 1.75, True)
    # The bars of `message-voice`, a little further apart and higher: they have the room here.
    add('voice-id', 'square', *CORNER_MARKS, *[pen((x, 8-h), (x, 8+h), part=i) for i, x, h in ((1, 4.75, 1.25), (2, 8, 3.25), (3, 11.25, 2))])

    # It is known by its joints and its two fingers. A square fork was an excavator, and without a wrist it was a lamp. The arm above the elbow goes
    # with the grip.
    elbow, (x, y) = (5.75, 3), (11.75, 6)
    grip = bend([(x-2, y+6), (x-2.5, y+2.5), (x, y), (x+2.5, y+2.5), (x+2, y+6)], [0, 1, .5, 1, 0], 1)
    add('robot-arm', 'square', *plates(0, dome(4.25, 15, 3.25, .75)), pen((4.25, 13), elbow), bead(*elbow, 1.75),
        pen(elbow, (x, y), part=1), bead(x, y, 1.5, 1), grip, pivots=[(8, 8), elbow])


def draw_branches(add):
    draw_git(add)
    draw_code(add)


def draw(add):
    draw_minds(add)
    draw_branches(add)
