"""Development, Workspace drawings on the 16-unit grid.

Each rail is (kind, part, side or clearance, points). See KINDS in the compiler.
Arc angles are radians; constructions from icon_geom take degrees. Filled names
reuse their base outline.

Shared skeleton of this shard:
- free curves are cubic chains with uneven handles (slow start, fast finish);
- solid marks (stars, bars, the urgent tile) cut their counters as even-odd
  spots, one stroke width wide.
"""
from math import atan2, degrees, dist, pi, sqrt
import icon_cut as C, icon_geom as G

from icon_bodies import ASKS, BRANCH, FAR, NEAR, TRUNK, commit
from icon_parts import behind, moored, wall
from icon_quality import HOLDS


def joined(*pieces, closed=True):
    """Join circular pieces end to start, bridging any gap with a straight run."""
    runs = []
    for piece in pieces:
        if runs and dist(runs[-1][-1], piece[0]) > 1e-7:
            runs.append(G.line(runs[-1][-1], piece[0]))
        runs.append(piece)
    if closed and dist(runs[-1][-1], runs[0][0]) > 1e-7:
        runs.append(G.line(runs[-1][-1], runs[0][0]))
    return G.chain(*runs, closed=closed)


def star(x, y, reach, hollow, tip):
    """A four-point star: four equal circles for its sides, a small one for each point. The sides lean towards each other
    all the way out. Where they run side by side the arm is a bone with a knob on it."""
    d = reach - tip
    c = (d + sqrt(2 * (hollow + tip) ** 2 - d * d)) / 2
    return G.belt(*[w for q in (0, 90, 180, 270) for w in ((*G.polar(x, y, d, q), tip), (*G.polar(x, y, c * sqrt(2), q + 45), -hollow))])


def shell(points):
    return G.clockwise_shell(points)


def draw(add):
    add('chart-bar', 'tray',
        ('A', 0, 8, [(1, 1.75), (1, 15), (14.25, 15)]),
        ('L', 1, 0, [(5.25, 11), (5.25, 8.25)]),
        ('L', 2, 0, [(8.75, 11), (8.75, 2.75)]),
        ('L', 3, 0, [(12.25, 11), (12.25, 5.5)]),
    )
    add('chart-line', 'tray',
        ('A', 0, 8, [(1, 1.75), (1, 15), (14.25, 15)]),
        ('L', 1, 0, [(5, 10.25), (7.5, 6.25), (10, 9), (13.75, 3.5)]),
    )
    # A three-quarter disc and a smaller quarter pulled out along the
    # diagonal, both cut from true circles.
    def sector(c, r, a0, a1, f):
        """A slice whose two rim corners are eased by circles inside the rim."""
        run = (r - f) ** 2 - f * f
        lean = degrees(atan2(f, sqrt(run)))
        return G.belt((*c, r), (*G.polar(*c, r - f, a1 - lean), f), (*c, 0) if a1 - a0 > 180 else
                      (*G.polar(*c, f * sqrt(2), (a0 + a1) / 2), f), (*G.polar(*c, r - f, a0 + lean), f))
    add('hash', 'square',
        ('L', 0, 0, [(6, 1.75), (4, 14.25)]),
        ('L', 0, 0, [(12, 1.75), (10, 14.25)]),
        ('L', 0, 0, [(1.75, 4.75), (14.25, 4.75)]),
        ('L', 0, 0, [(1.75, 11.25), (14.25, 11.25)]),
    )
    add('code', 'tray',
        ('L', 0, 0, [(5, 4.25), (1.75, 8), (5, 11.75)]),
        ('L', 1, 0, [(11, 4.25), (14.25, 8), (11, 11.75)]),
    )
    add('terminal', 'tray',
        ('B', 0, 11, [(1, 2), (15, 2), (15, 14), (1, 14)]),
        ('G', 0, 0, [(4.75, 6), (6.75, 8), (4.75, 10)]),
        ('G', 1, 0, [(8.75, 10), (11.25, 10)]),
        pivots=[(8, 8), (10, 10)],
    )
    # A shell, a head and three pairs of legs, all in the pen. The head is a circle that the shell covers half: with feelers in
    # its place the bug was a tick. Solid, it is a plate a unit off the shell, or it is the bow of a padlock. The legs spread
    # as they go out, or their whites close with a heavy pen.
    back, face = C.round_((8, 9.25, 4), (8, 11, 4)), C.disc(8, 4.75, 3.5)
    limbs = [('L', part, 0, [(8 + s * a, y), (8 + s * 6.25, z)]) for part, s in ((1, -1), (2, 1))
             for a, y, z in ((3.5, 7.75, 5.5), (3.75, 10, 10), (3.5, 12.5, 14.25))]
    add('bug', 'square', *C.shell(0, back), *C.rails(0, moored(face, back)), *limbs, seated=True,
        solid=(*C.plates(0, C.ease(C.cut(back, C.bar((8, 9.25), (8, 16))), .25), *behind(face, back)), *limbs))
    add('git-branch', 'square', commit(NEAR, NEAR, 1), commit(NEAR, FAR), commit(FAR, NEAR, 2), TRUNK, BRANCH)
    # The request: the head on the right rises from its commit and turns back towards the branch it targets.
    pr = (commit(NEAR, NEAR), commit(NEAR, FAR), TRUNK, commit(FAR, FAR), *ASKS)
    # Two names, one drawing, so they move alike as well.
    for name in ('git-pull-request', 'git-pr'):
        add(name, 'square', *((k, (1 if i == 0 else 2) if k == 'C' else part, side, pts)
                              for i, (k, part, side, pts) in enumerate(pr)))
    add('workflow', 'square',
        ('B', 0, 9, [(1, 1), (7, 1), (7, 7), (1, 7)]),
        ('B', 0, 9, [(9, 9), (15, 9), (15, 15), (9, 15)]),
        ('U', 1, 0, G.fillet_chain([(4, 6.5), (4, 12), (9.5, 12)], [2.0])),
    )
    add('network', 'square',
        ('K', 0, 0, [(8, 2.75), (1.75, 0)]),
        ('L', 0, 0, [(8, 2.75), (8, 8)]),
        ('U', 0, 0, G.fillet_chain([(2.75, 13.25), (2.75, 8), (13.25, 8), (13.25, 13.25)], [1.75, 1.75])),
        ('K', 0, 0, [(2.75, 13.25), (1.75, 0)]),
        ('K', 0, 0, [(13.25, 13.25), (1.75, 0)]),
    )
    add('bot', 'square',
        ('B', 0, 14, [(2, 5), (14, 5), (15, 15), (1, 15)]),
        ('L', 0, 0, [(8, 5), (8, 2.25)]),
        ('K', 0, 0, [(8, 2.25), (1.25, 0)]),
        ('K', 1, 0, [(5.75, 10), (1.25, 0)]),
        ('K', 2, 0, [(10.25, 10), (1.25, 0)]),
        pivots=[(8, 8), (5.75, 10), (10.25, 10)],
    )
    # Two halves, each three equal circles, and in every cleft between two of them a fold that runs in from the wall. Loose in
    # the middle of a half a fold is an eye, and one to a half is a brow.
    def brain():
        half = [(10.5, 4, 3), (12, 8, 3), (10.5, 12, 3)]
        lobes = half + [(16 - x, y, r) for x, y, r in reversed(half)]
        return C.round_(*[w for p, q in zip(lobes, lobes[1:] + lobes[:1]) for w in (p, (*G.valley(p[:2], p[2], q[:2], q[2], .5, -1), -.5))])

    def folds(start, end):
        # Along the line on which the two circles meet, then level.
        run = G.fillet_chain([(11.25 + 4 * start, 6 - 1.5 * start), (11.25, 6), (end, 6)], [3.5])
        return [[(8 + s * (x - 8), 8 + t * (y - 8)) for x, y in run] for s in (1, -1) for t in (1, -1)]
    add('brain', 'square', wall(0, brain()), ('L', 0, 0, [(8, 3.25), (8, 12.75)]), *[('U', 0, 0, run) for run in folds(.35, 10.5)],
        solid=C.plates(0, *C.apart(C.ease(C.cut(brain(), C.box(7.5, 0, 8.5, 16, 0), *[C.ribbon(run) for run in folds(1, 10.25)]), .5))))
    # Two pins a side. The die is one solid square: a ring there has no core. It is two pens wide and leaves as much air
    # round it as the frame is thick with a heavy pen: a wider one and its frame ran into a knot.
    add('cpu', 'square',
        ('B', 0, 10, [(3, 3), (13, 3), (13, 13), (3, 13)]),
        ('P', 1, 0, shell(G.fillet_chain([(6.5, 6.5), (9.5, 6.5), (9.5, 9.5), (6.5, 9.5)], .75, closed=True))),
        *[('L', 0, 0, p) for q in (6, 10) for p in (
            [(q, 1.75), (q, 3)], [(q, 14.25), (q, 13)], [(1.75, q), (3, q)], [(14.25, q), (13, q)])],
    )
    # An open-end spanner: a round head, a jaw at 45 degrees and a handle not half as wide, one closed line.
    def wrench(head=5, grip=2.25, neck=2, tip=1, open=40):
        """The sides of the jaw point at the middle of the head, so its tips are square ends. Between parallel sides they are
        hooks, and the white in them a needle."""
        fork = -((head + neck) ** 2 - (grip + neck) ** 2) ** 0.5
        wheels = [(0, 0, head), (fork, grip + neck, -neck), ((grip - 9) * sqrt(2), 0, grip), (fork, -grip - neck, -neck),
                  (0, 0, head), (*G.polar(0, 0, head - tip, -open), tip), (1.5, 0, -1), (*G.polar(0, 0, head - tip, open), tip)]
        u = 1 / sqrt(2)
        return C.round_(*[(10 + (x + y) * u, 6 + (y - x) * u, r) for x, y, r in wheels])
    # It turns about its head, which holds the nut.
    add('wrench', 'square', wall(0, wrench()), pivots=[(11.75, 4.25)], solid=C.plates(0, wrench()))
    # A piece with a knob on one side and the hole for the next one's knob on the other. Two knobs with a corner between them were a
    # thumb and a finger. A knob is wider than the neck it stands on: half a disc is a wart on a box.
    blank = C.ease(C.cut(C.box(1, 2, 11, 14, 2), C.disc(2.5, 8, 2)), 1)
    piece = C.ease(C.join(blank, C.disc(12.5, 8, 2.5)), .5)
    add('puzzle', 'square', wall(0, piece), solid=C.plates(0, piece))
    add('sparkles', 'square',
        ('V', 0, 0, shell(star(6.75, 9.25, 5.75, 5.75, .75))),
        ('P', 1, HOLDS, shell(star(12.75, 3.25, 2.25, 2.25, .5))),
        pivots=[(6.75, 9.25), (12.75, 3.25)],
    )
    # Each wave is held to its declared width, square ends included. Dot and
    # waves stand evenly apart.
    wifi = (
        ('E', 0, 14, [(8, 11.75), (8.75, 8.75), (-0.778 * pi, 0.556 * pi)]),
        ('E', 0, 8, [(8, 11.75), (5, 5), (-0.778 * pi, 0.556 * pi)]),
        ('K', 0, 0, [(8, 11.75), (1.25, 0)]),
    )
    add('wifi', 'strip', *wifi)
    add('bluetooth', 'narrow',
        # Two runs that never cross themselves, so a mitred outline stays solid.
        ('L', 0, 0, [(3.75, 4.5), (12, 11.25), (8, 14.25), (8, 8)]),
        ('L', 0, 0, [(8, 8), (8, 1.75), (12, 4.75), (3.75, 11.5)]),
    )
    # Two waves open at the bottom around a source point, and the device
    # below them in the opening.
    add('airdrop', 'disc',
        ('E', 1, 0, [(8, 8), (4, 4), (0.75 * pi, 1.5 * pi)]),
        ('E', 2, 0, [(8, 8), (7, 7), (0.75 * pi, 1.5 * pi)]),
        ('K', 0, 0, [(8, 8), (1.25, 0)]),
        ('P', 0, HOLDS, shell(G.belt((8, 12.25, .75), (9.75, 14.25, .75), (6.25, 14.25, .75)))),
        pivots=[(8, 8)],
    )
    # One trunk between two commits. The branch leaves it on its tangent and comes round a quarter of a circle into the
    # commit on the right, so that one line goes into the upper ring and not two.
    add('git-merge', 'square',
        commit(NEAR, NEAR, 1), commit(NEAR, FAR), commit(FAR, 8, 2), TRUNK,
        ('U', 0, 0, G.chain(G.circle_arc(6.75, 4.75, 3.25, 166, 90), G.line((6.75, 8), (FAR-2, 8)))),
    )
    add('git-commit', 'strip',
        ('C', 0, 0, [(8, 8), (2.5, 0)]),
        ('L', 0, 0, [(1.75, 8), (8 - 2.0, 8)]),
        ('L', 0, 0, [(8 + 2.0, 8), (14.25, 8)]),
    )
    add('diff', 'upright',
        ('L', 0, 0, [(8, 2.25), (8, 10.25)]),
        ('L', 0, 0, [(4, 6.25), (12, 6.25)]),
        ('L', 0, 0, [(4, 13.75), (12, 13.75)]),
    )
    add('sparkle-wand', 'square',
        ('L', 0, 0, [(1.75, 14.25), (8, 8)]),
        ('P', 1, HOLDS, shell(star(11.25, 4.75, 3.5, 3.5, .5))),
        ('P', 2, HOLDS, shell(star(3.75, 3.5, 2.25, 2.25, .5))),
        pivots=[(8, 8), (11.25, 4.75), (3.75, 3.5)],
    )
    # The waves of `wifi` whole, half a unit higher and a little to the left, and the cross of `network-off` a unit from the dot. A
    # strike left crumbs of them on its one side and barbs on the other.
    add('wifi-off', 'square',
        *[('U', 0, 0, G.circle_arc(7.75, 11.25, r, 226.5, 313.5)) for r in (8.75, 5)],
        ('K', 0, 0, [(7.75, 11.25), (1.25, 0)]),
        ('L', 1, 0, [(10.75, 10.75), (14.25, 14.25)]),
        ('L', 1, 0, [(10.75, 14.25), (14.25, 10.75)]),
        pivots=[(8, 8), (FAR, FAR)],
    )
    add('code-xml', 'tray',
        ('L', 0, 0, [(4.25, 5), (1.75, 8), (4.25, 11)]),
        ('L', 1, 0, [(11.75, 5), (14.25, 8), (11.75, 11)]),
        ('L', 2, 0, [(9.4, 3.25), (6.6, 12.75)]),
    )
    add('brackets', 'tray',
        ('A', 0, 8, [(5, 1.25), (1.5, 1.25), (1.5, 14.75), (5, 14.75)]),
        ('A', 1, 8, [(11, 14.75), (14.5, 14.75), (14.5, 1.25), (11, 1.25)]),
    )

    # Each half of a brace is two equal quarters of a circle, one for its end and one that turns out into the point. The
    # two halves meet there end to end, so the point is as thick as the line.
    half = joined(G.circle_arc(5.75, 3.75, 2, 270, 180), G.circle_arc(1.75, 6, 2, 0, 90), closed=False)
    add('braces', 'tray', *[('U', part, 0, [(8 + s * (8 - x), 8 + t * (8 - y)) for x, y in half])
                            for part, s in ((0, -1), (1, 1)) for t in (-1, 1)], soft=True)
    add('variable', 'tray',
        ('E', 0, 0, [(8, 8), (7, 7), (0.75 * pi, 0.5 * pi)]),
        ('E', 1, 0, [(8, 8), (7, 7), (-0.25 * pi, 0.5 * pi)]),
        ('L', 2, 0, [(5.75, 5.75), (10.25, 10.25)]),
        ('L', 2, 0, [(5.75, 10.25), (10.25, 5.75)]),
    )
    def merge_arm(side):
        c = (8 - side * 3, 7.5)
        a0, a1 = (0, 45) if side > 0 else (180, 135)
        bend = G.circle_arc(*c, 3, a0, a1)
        end = bend[-1]
        k = 14.25 - end[1]
        return joined(bend, G.line(end, (end[0] - side * k, 14.25)), closed=False)
    add('merge', 'square',
        ('L', 0, 0, [(8, 2.65), (8, 7.5)]),
        ('L', 0, 0, G.arrowhead((8, 1.75), -90)),
        ('U', 0, 0, merge_arm(1)),
        ('U', 0, 0, merge_arm(-1)),
    )
    add('network-off', 'square',
        ('K', 0, 0, [(8, 2.75), (1.75, 0)]),
        ('L', 0, 0, [(8, 2.75), (8, 8)]),
        # The line is the one of `network`, taken back to where its bend begins: an end in the bend is a stump that hangs.
        ('U', 0, 0, G.fillet_chain([(2.75, 13.25), (2.75, 8), (11.5, 8)], [1.75])),
        ('K', 0, 0, [(2.75, 13.25), (1.75, 0)]),
        ('L', 1, 0, [(10.75, 10.75), (14.25, 14.25)]),
        ('L', 1, 0, [(10.75, 14.25), (14.25, 10.75)]),
    )
    # Three columns hung from one top line, each its own part. They are lines
    # of the pen, as in `list`, with which the board shares a switch: a third
    # thicker they made it the bold one of the two. The short ones end two units
    # apart, so that the board does not hang from its upper half.
    add('kanban', 'square', *[C.pen((x, 2.25), (x, y), part=i) for i, (x, y) in enumerate(((2.25, 13.75), (8, 9.75), (13.75, 11.75)))])
    # Not started: the ring alone in eight dashes, the count and the share of a
    # list's own mark. The air between two is a pen and a quarter wide.
    add('backlog', 'disc', *[
        ('E', 0, 0, [(8, 8), (7, 7), (q * pi / 4 - 0.125, 0.25)]) for q in range(8)
    ])
    # A centre dot tells the cycle from refresh, so it is wider than the lines about it.
    add('cycle', 'disc',
        *[('U', 1, 0, arc) for arc in G.chase()[0]],
        *[('S', 1, 0, head) for head in G.chase()[1]],
        ('K', 0, 0, [(8, 8), (1.5, 0)]),
    )
    # A funnel open at the spout, and what has passed through it. Closed, its neck
    # was two walls with no white between them.
    add('triage', 'tray',
        ('F', 0, 0, G.fillet_chain([(6.25, 10.25), (6.25, 8.5), (1.75, 3.75), (1.75, 2.25), (14.25, 2.25), (14.25, 3.75), (9.75, 8.5), (9.75, 10.25)],
                                   [0, 1, .75, .75, .75, .75, 1, 0])),
        ('K', 1, 0, [(8, 13.5), (1.0, 0)]),
        pivots=[(8, 8), (8, 11.25)],
    )
    # A card of the board: its state and its title. As a ticket with a bite at
    # each end it was a bone, and with a dot in it a socket.
    add('issue', 'tray',
        ('B', 0, 10, [(1, 3), (15, 3), (15, 13), (1, 13)]),
        ('K', 1, 0, [(5.25, 8), (1.25, 0)]),
        ('G', 0, 0, [(8.75, 8), (11.25, 8)]),
    )
    # Priority: one baseline, one column width, even steps. An idle step
    # keeps its slot as a low stub on the baseline. The same twelve units the
    # list's own mark has: columns as tall as the box are the loudest of a menu.
    cols = (3, 8, 13)
    tops = (7.5, 4.5, 1.5)

    def slab(x, top):
        return shell(G.fillet_chain([(x - 1.5, top), (x + 1.5, top), (x + 1.5, 13.5), (x - 1.5, 13.5)], 1, closed=True))

    def column(i):
        return ('P', 0, 0, slab(cols[i], tops[i]))

    def idle(i):
        return ('P', 0, 0, slab(cols[i], 11))
    # Urgent: a bold exclamation in the rounded diamond shared with the
    # checkpoint, so it never reads as a square stop.
    add('priority-urgent', 'square',
        ('B', 0, 9, [(8, 1), (15, 8), (8, 15), (1, 8)]),
        ('P', 0, 0, shell(G.stadium((8, 5.625), (8, 7.625), 0.75))),
        ('K', 0, 0, [(8, 10.25), (1, 0)]),
    )
    add('priority-high', 'square', column(0), column(1), column(2))
    add('priority-medium', 'square', column(0), column(1), idle(2))
    add('priority-low', 'square', column(0), idle(1), idle(2))
    # None set: a dash in each column's place, on the middle of the square.
    add('priority-none', 'square', *(('L', 0, 0, [(x - 0.75, 8), (x + 0.75, 8)]) for x in cols))
    # A box seen from the front and above: three edges meet in a Y; filled,
    # they become the grooves between its three faces. Each groove stops
    # where a heavier stroke would carry it past the silhouette.
    # The bare box. A package is the same box with its tape.
    add('project', 'square',
        ('B', 0, 7, [(8, 1), (14.5, 4.5), (14.5, 11.5), (8, 15), (1.5, 11.5), (1.5, 4.5)]),
        ('G', 0, 0, [(3.125, 5.375), (8, 8), (12.875, 5.375)]),
        ('G', 0, 0, [(8, 8), (8, 13.75)]),
    )
    # An office block: two rows of three windows and an arched door cut
    # into its base.
    # An office block: two pairs of windows over an open door.
    # A tower and the wing beside it. Its floors are the only marks. The wing's
    # ground line runs on under the tower and fills the notch at its round corner.
    add('workspace', 'upright',
        ('B', 0, 8, [(1.5, 1), (10, 1), (10, 15), (1.5, 15)]),
        ('A', 0, 8, [(9.25, 6.5), (14.5, 6.5), (14.5, 15), (5, 15)]),
        *[('G', 0, 0, [(5, y), (6.5, y)]) for y in (5.75, 10.25)],
        solid=(('B', 0, 8, [(1.5, 1), (9, 1), (9, 15), (1.5, 15)]),
               ('B', 0, 6, [(10, 6.5), (14.5, 6.5), (14.5, 15), (10, 15)]),
               *[('G', 0, 0, [(4.625, y), (6.125, y)]) for y in (5.75, 10.25)]),
    )
    # A team of three on the same bones as the single figure: a round head
    # over an open shoulder arch (seven points: feet, shoulders, crown);
    # the two behind show a smaller round head and an open outer shoulder,
    # a clear gap from the one in front. The front shoulders close along the
    # outside of the stroke when filled.
    def arch(left, right, top=8.75, base=14.25):
        mid, w = (left + right) / 2, (right - left) / 2
        return joined(G.line((left, base), (left, top + w)), G.circle_arc(mid, top + w, w, 180, 360),
                      G.line((right, top + w), (right, base)), closed=False)
    # The one in front whole; beside them a head and the outer shoulder each, turned in no further than leaves a unit
    # of air to the one in front at every pen. Filled, all three are bodies, as in `users`.
    front = [('K', 1, 0, [(8, 3.5), (2.5, 0)]),
             ('F', 0, 0, joined(G.line((4.75, 14.25), (4.75, 11.75)), G.circle_arc(8, 11.75, 3.25, 180, 360),
                              G.line((11.25, 11.75), (11.25, 14.25)), closed=False)),
             ('K', 2, 0, [(3, 6.5), (1.75, 0)]), ('K', 3, 0, [(13, 6.5), (1.75, 0)])]
    bust = lambda x, y, r, foot: C.join(C.disc(x, y, r), C.box(x-r, y, x+r, foot, [0, 0, .75, .75]))
    beside = C.ease(C.cut(bust(3.75, 12, 2.75, 15), C.grow(bust(8, 11.75, 4, 18))), .5)
    add('team', 'square', *front,
        ('T', 0, 0, joined(G.line((1.75, 14.25), (1.75, 12)), G.circle_arc(3.75, 12, 2, 180, 215), closed=False)),
        ('T', 0, 0, joined(G.circle_arc(12.25, 12, 2, 325, 360), G.line((14.25, 12), (14.25, 14.25)), closed=False)),
        solid=(*front, *C.plates(0, beside, C.mirror(beside))),
    )
    add('target', 'disc',
        ('C', 0, 0, [(8, 8), (5.5, 0)]),
        ('K', 0, 0, [(8, 8), (1.5, 0)]),
        ('L', 0, 0, [(8, 1.75), (8, 3.25)]),
        ('L', 0, 0, [(8, 14.25), (8, 12.75)]),
        ('L', 0, 0, [(1.75, 8), (3.25, 8)]),
        ('L', 0, 0, [(14.25, 8), (12.75, 8)]),
    )
    add('sprint', 'tray',
        ('L', 0, 0, [(5.75, 8), (13.35, 8)]),
        ('L', 0, 0, G.arrowhead((14.25, 8), 0, 3)),
        # Air that is left behind, from the arrow backwards.
        ('L', 1, 0, [(5.25, 5.25), (1.75, 5.25)]),
        ('L', 2, 0, [(6.5, 10.75), (2.75, 10.75)]),
    )
    # A diamond with the tick centred inside it, a clear gap all round.
    add('checkpoint', 'square',
        ('B', 0, 9, [(8, 1), (15, 8), (8, 15), (1, 8)]),
        ('G', 1, 0, [(5.875, 8.25), (7.375, 9.75), (9.875, 6.75)]),
    )
    add('diamond', 'square',
        ('B', 0, 9, [(8, 1), (15, 8), (8, 15), (1, 8)]),
    )
    # From one end to the other by two even turns.
    add('route', 'square',
        commit(NEAR, FAR), commit(FAR, NEAR),
        ('U', 1, 0, joined(G.line((5.5, 12.5), (12, 12.5)), G.circle_arc(12, 10.25, 2.25, 90, -90),
                           G.line((12, 8), (4, 8)), G.circle_arc(4, 5.75, 2.25, 90, 270),
                           G.line((4, 3.5), (10.5, 3.5)), closed=False)),
        pivots=[(3.5, 12.5), (12.5, 3.5)],
    )
