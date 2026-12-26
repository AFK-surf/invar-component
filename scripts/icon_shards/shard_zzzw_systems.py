"""The marks of the three desktop systems, taken over from an app that has shown them for its machines.

They are the one exception to "no company logos": people look for the mark of their system, and no other thing says it. The
apple and the panes keep the outline they had there, on a grid of 24, and take the pen of the set. The penguin keeps its pose:
it is the same on both sides now, and its eyes and its bill have air around them.
"""
from math import atan2, cos, dist, pi, sin
import re

from icon_cut import _back, area, disc, ease, grow, plates, rail, shell
from icon_geom import _step

GRID = 16/24      # the drawings were made on 24 units
KEPT = .5         # half the pen they were drawn with, on the ladder of the radii: the outside of a line stays where it was
NEAR = .012       # no circle lies farther than this from the bend it stands for


def _way(p, q):
    return atan2(q[1]-p[1], q[0]-p[0])


def _circle(p, a, q):
    """The circle that leaves p in the direction a and ends in q, or the line where it is straight."""
    turn = 2*((_way(p, q)-a+pi) % (2*pi)-pi)
    if abs(turn) < 1e-4:
        return "L", p, q
    r, k = dist(p, q)/2/sin(abs(turn)/2), 1 if turn > 0 else -1
    o = p[0]-k*r*sin(a), p[1]+k*r*cos(a)
    return "A", o, r, _way(o, p), turn


def _two(p, a, q, b):
    """Two circles that leave p in the direction a and come to q in the direction b, one tangent where they meet."""
    u, v = (cos(a), sin(a)), (cos(b), sin(b))
    w, t = (q[0]-p[0], q[1]-p[1]), (u[0]+v[0], u[1]+v[1])
    m, n = w[0]*t[0]+w[1]*t[1], 2*(1-(u[0]*v[0]+u[1]*v[1]))
    s = w[0]**2+w[1]**2
    d = s/(2*m) if n < 1e-9 else ((m*m+n*s)**.5-m)/n
    i, j = _step(p, u, d), _step(q, v, -d)
    mid = (i[0]+j[0])/2, (i[1]+j[1])/2
    return [_circle(p, a, mid), _circle(mid, _way(i, j), q)]


def _bend(*c):
    """A cubic as circles."""
    def at(t):
        return tuple(sum(k*p[i] for k, p in zip(((1-t)**3, 3*t*(1-t)**2, 3*t*t*(1-t), t**3), c)) for i in (0, 1))

    def way(t):
        return atan2(*(sum(k*(q[i]-p[i]) for k, p, q in zip(((1-t)**2, 2*t*(1-t), t*t), c, c[1:])) for i in (1, 0)))

    def off(s, x):
        if s[0] == "L":
            return abs((s[2][0]-s[1][0])*(x[1]-s[1][1])-(s[2][1]-s[1][1])*(x[0]-s[1][0]))/dist(s[1], s[2])
        return abs(dist(s[1], x)-s[2])
    n = 1
    while True:
        ts = [i/n for i in range(n+1)]
        pieces = [(t, u, _two(at(t), way(t), at(u), way(u))) for t, u in zip(ts, ts[1:])]
        if all(min(off(s, at(t+(u-t)*i/8)) for s in two) < NEAR for t, u, two in pieces for i in range(9)):
            return [s for *_, two in pieces for s in two]
        n += 1


def _run(d):
    """One path of lines and bends, in absolute capitals, as segments of the set's grid."""
    out, p = [], None
    for op, rest in re.findall(r'([MLHVCQZ])([^MLHVCQZ]*)', d):
        n = [float(x)*GRID for x in rest.split()]
        if op == "M":
            p = start = n[0], n[1]
            continue
        if op == "Z":
            points = [start]
        else:
            points = {"H": lambda: [(n[0], p[1])], "V": lambda: [(p[0], n[0])]}.get(op, lambda: list(zip(n[::2], n[1::2])))()
        size = {"C": 3, "Q": 2}.get(op, 1)
        for i in range(0, len(points), size):
            c = points[i:i+size]
            if size == 1 and dist(p, c[0]) > 1e-6:
                out.append(("L", p, c[0]))
            elif size == 2:
                q, e = c
                out += _bend(p, *(tuple(a+(q[k]-a)*2/3 for k, a in enumerate(x)) for x in (p, e)), e)
            elif size == 3:
                out += _bend(p, *c)
            p = c[-1]
    return out


def _body(d):
    """A closed path as a shape, its outside on the side the kit wants."""
    loop = _run(d)
    return [loop if area(loop) > 0 else [_back(s) for s in reversed(loop)]]


def draw(add):
    # An apple with a bite and its leaf: the outside of both lines is where it was.
    fruit, leaf = (grow(_body(d), KEPT) for d in (
        "M19.4 8.9C18.4 7.5 16.9 6.9 15.4 7.1C14 7.2 12.9 8.1 12 8.1C11 8.1 9.9 7.2 8.5 7.3C5.8 7.4 4 9.6 4 12.6C4 15.5 5.6 18.7 7.3 20.4C8.2 21.3 9 21.5"
        " 10.2 21C11.6 20.4 12.6 20.2 14.1 20.9C15.4 21.5 16.4 21.2 17.4 20.1C18.5 18.9 19.4 17.4 19.9 16C16.2 14.6 15.9 11 19.4 8.9Z",
        "M12.3 5.3C12.4 3.6 13.9 2.3 15.8 2C15.6 3.8 14.2 5.2 12.3 5.3Z"))
    add('apple-logo', 'square', *shell(0, fruit), *plates(0, leaf), pivots=[(8, 8)], solid=plates(0, fruit, leaf))

    # Four panes that recede.
    panes = [grow(_body(d), KEPT) for d in ("M3.5 5.7L9.4 4.8V10.4H3.5Z", "M13 4.2L20.5 3V10.4H13Z", "M3.5 13.6H9.4V19.2L3.5 18.3Z", "M13 13.6H20.5V21L13 19.8Z")]
    add('windows-logo', 'square', *(x for pane in panes for x in shell(0, pane)), pivots=[(8, 8)], solid=plates(0, *panes))

    # The sitting penguin, the same on both sides: hood and wings, eyes, bill and feet are masses, and the belly is a line between the wings.
    coat, bill, *feet = (_body(d) for d in (
        "M12 1.5C15.6 1.5 18 4 18.1 7.6C18.2 10.6 21.7 12.9 21.7 16.4C21.7 17.7 20.2 17.5 19 16.3C18 15 17.6 12.8 15.9 11.2"
        "C17 9.6 17 5.6 14.4 5.3C13.3 5.2 12.4 5.7 12 6.5C11.6 5.7 10.7 5.2 9.6 5.3C7 5.6 7 9.6 8.1 11.2C6.4 12.8 6 15 5 16.3"
        "C3.8 17.5 2.3 17.7 2.3 16.4C2.3 12.9 5.8 10.6 5.9 7.6C6 4 8.4 1.5 12 1.5Z",
        "M12 9.9C12.9 9.9 13.7 10.2 14.2 10.6C14.7 11 14.6 11.3 14.2 11.6C13.6 12.1 12.8 12.6 12 12.6"
        "C11.2 12.6 10.4 12.1 9.8 11.6C9.4 11.3 9.3 11 9.8 10.6C10.3 10.2 11.1 9.9 12 9.9Z",
        "M8.5 17.7C9.1 18.4 9.6 19.2 9.7 20.2C9.8 21.6 8.8 22.4 7.2 21.9L3.2 20.5C2.1 20.1 2 19.3 3.1 18.8"
        "C3.8 18.5 4.6 18.4 5.3 17.5C6.2 16.4 7.6 16.4 8.5 17.7Z",
        "M15.5 17.7C16.4 16.4 17.8 16.4 18.7 17.5C19.4 18.4 20.2 18.5 20.9 18.8C22 19.3 21.9 20.1 20.8 20.5L16.8 21.9"
        "C15.2 22.4 14.2 21.6 14.3 20.2C14.4 19.2 14.9 18.4 15.5 17.7Z"))
    eyes = [disc(x*GRID, 8*GRID, .75) for x in (9.9, 14.1)]
    belly = 'U', 0, 0, rail(_run("M7.1 11.9C6.2 13 5.8 14.5 5.9 16C6.1 19 8.7 20.6 12 20.6C15.3 20.6 17.9 19 18.1 16C18.2 14.5 17.8 13 16.9 11.9"))
    add('linux-logo', 'square', *plates(0, ease(coat, .5), bill, *eyes, *feet), belly, pivots=[(8, 14)])
