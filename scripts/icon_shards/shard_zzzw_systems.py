"""The marks of the three desktop systems, taken over from an app that has shown them for its machines.

They are the one exception to "no company logos": people look for the mark of their system, and no other thing says it. Each
keeps the outline it had there, on a grid of 24, and takes the pen of the set.
"""
from math import atan2, cos, dist, pi, sin
import re

from icon_cut import _back, area, disc, first, grow, inked, join, last, plates, rail, ribbon, shell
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


def _shut(shape):
    """A line drawn wide, the hair's breadth its sides leave open at a slight bend closed by a line."""
    return [[x for s, t in zip(loop, loop[1:]+loop[:1]) for x in (s, *([("L", last(s), first(t))] if dist(last(s), first(t)) > 1e-6 else []))]
            for loop in inked(shape)]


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

    # The sitting penguin, line for line the one the app has shown: hood and wings, eyes, bill and feet are masses, and the belly is
    # a line between the wings.
    coat, bill, *feet = (_body(d) for d in (
        "M12 1.8C15.2 1.8 17.2 4.1 17.5 7.7C17.8 10.8 21.8 13.1 21.6 16.6C21.5 17.8 20 17.2 18.8 16.1C17.1 14.6 16.4 12.1 15.3 10.9C16.3 9.5 16 6.4 14.4 6"
        "C13.1 5.7 12.2 7 12.2 8.8C11.8 7.1 11.3 6.1 10.3 6.1C8.8 6.1 8.5 8.8 9.1 10.6C7.5 12.4 7 14.7 5.2 16.3C3.9 17.5 2.3 18 2.4 16.5C2.5 13.2 6.3 10.8 6.6 7.9"
        "C6.9 4.9 8.2 1.8 12 1.8Z",
        "M9.1 10.6Q11.8 8.7 14.9 10.3Q15.2 10.6 14.7 11Q13.5 11.8 12.3 12.2Q11.5 12.4 10.9 12L9.1 11Q8.8 10.8 9.1 10.6Z",
        "M8.1 17.2C7.5 16.3 6.5 16.5 5.9 17.3L5.1 18.2L3.4 18.8Q2.1 19.4 3.1 20.4L7.6 22Q9.9 22.6 9.6 20.5Q9.3 18.9 8.1 17.2Z",
        "M16.1 17.2Q17 15.9 18 17L19 18.1L20.7 18.6Q22 19.1 21.1 20.2L16.6 21.9Q14.3 22.6 14.5 20.6Q14.8 18.7 16.1 17.2Z"))
    eyes = [disc(x*GRID, y*GRID, r*GRID) for x, y, r in ((10.4, 8.5, .75), (14.1, 8.4, .8))]
    belly = _shut(ribbon(rail(_run("M6.3 13.6C4.9 17.8 7.8 20.4 11.8 20.5C16 20.6 19.1 18.2 17.7 13.7")), 1.75*GRID))
    add('linux-logo', 'square', *plates(0, join(coat, bill, belly, *feet), *eyes), pivots=[(8, 14)])
