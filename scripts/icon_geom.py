"""Construction on a y-down grid. Angles are degrees, clockwise positive.

Chains contain a start followed by triples (control, control, end). Centres,
intersections and tangencies are analytic. Cubics approximate circular arcs
with the tangent-matched kappa formula in sweeps of at most 90 degrees.
For side=+1 take the clockwise normal of the directed baseline, -1 the other.
"""
from math import acos, atan2, ceil, cos, degrees, dist, hypot, isfinite, pi, radians, sin, sqrt, tan

EPS = 1e-9


def _positive(*values):
    if not all(isfinite(x) and x > 0 for x in values):
        raise ValueError("expected positive finite dimensions")


def _basis(a, b):
    length = dist(a, b)
    _positive(length)
    return ((b[0]-a[0])/length, (b[1]-a[1])/length)


def _step(p, v, s):
    return (p[0]+s*v[0], p[1]+s*v[1])


def _normal(v):
    return -v[1], v[0]


def polar(cx, cy, r, angle):
    a = radians(angle)
    return cx+r*cos(a), cy+r*sin(a)


def bearing(c, p):
    return degrees(atan2(p[1]-c[1], p[0]-c[0]))


def line(a, b):
    if dist(a, b) <= EPS:
        raise ValueError("zero length line")
    return [a, ((2*a[0]+b[0])/3, (2*a[1]+b[1])/3),
            ((a[0]+2*b[0])/3, (a[1]+2*b[1])/3), b]


def chain(*segments, closed=False):
    """Join exact endpoints. Never bridge an unintended gap."""
    out = []
    for segment in segments:
        if len(segment) < 4 or len(segment) % 3 != 1:
            raise ValueError("invalid cubic chain")
        if out and dist(out[-1], segment[0]) > EPS:
            raise ValueError("disconnected segments")
        out.extend(segment[1:] if out else segment)
    if closed:
        if not out or dist(out[-1], out[0]) > EPS:
            raise ValueError("open contour")
        out[-1] = out[0]
    return out


def clockwise_shell(points):
    """Orient a closed cubic for the outer side of the sharp stroke on a y-down grid."""
    if len(points)<4 or len(points)%3 != 1 or dist(points[0], points[-1]) > EPS:
        raise ValueError("expected a closed cubic shell")
    # Integrate x dy - y dx exactly over each cubic, scaled by ten.
    def cross(p, q):
        return p[0]*q[1]-p[1]*q[0]

    area = 0.
    for i in range(0,len(points)-1,3):
        a,b,c,d = points[i:i+4]
        area += 6*(cross(a,b)+cross(c,d))+3*(cross(a,c)+cross(b,c)+cross(b,d))+cross(a,d)
    if abs(area) < EPS or not isfinite(area):
        raise ValueError("degenerate cubic shell")
    return points if area > 0 else points[::-1]


def ellipse_arc(cx, cy, rx, ry, a0_deg, a1_deg):
    """Axis-aligned perspective ellipse, parameter angles in the unit circle."""
    _positive(rx, ry)
    sweep = a1_deg-a0_deg
    if not EPS < abs(sweep) <= 360+EPS:
        raise ValueError("expected a nonzero sweep of at most one turn")
    n = max(1, ceil(abs(sweep)/90 - 1e-12))
    step = radians(sweep)/n
    h = (4/3)*tan(step/4)

    def point(a, k=0):
        return cx+rx*(cos(a)-k*sin(a)), cy+ry*(sin(a)+k*cos(a))

    a = radians(a0_deg)
    out = [point(a)]
    for i in range(n):
        b = radians(a0_deg)+(i+1)*step
        out.extend((point(a, h), point(b, -h), point(b)))
        a = b
    if abs(abs(sweep)-360) < EPS:
        out[-1] = out[0]
    return out


def circle_arc(cx, cy, r, a0_deg, a1_deg):
    return ellipse_arc(cx, cy, r, r, a0_deg, a1_deg)


def _direction(c1, c2, projection, side):
    if side not in (-1, 1) or abs(projection) > 1+EPS:
        raise ValueError("invalid side or no real solution")
    u = _basis(c1, c2)
    h = max(-1., min(1., projection))
    return _step((h*u[0], h*u[1]), _normal(u), side*sqrt(max(0., 1-h*h)))


def circle_circle_intersect(c1, r1, c2, r2, side):
    """Return (point, angle between the outward radii in degrees)."""
    d = dist(c1, c2)
    _positive(r1, r2, d)
    v = _direction(c1, c2, (r1*r1-r2*r2+d*d)/(2*r1*d), side)
    angle = acos(max(-1., min(1., (r1*r1+r2*r2-d*d)/(2*r1*r2))))
    return _step(c1, v, r1), degrees(angle)


def circle_line_tangent(c, r, pt, side):
    """Return the contact on the circle of a tangent through pt."""
    d = dist(c, pt)
    _positive(d, r)
    return _step(c, _direction(c, pt, r/d, side), r)


def two_circle_tangent(c1, r1, c2, r2, side, *, inner=False):
    """Return the contacts in centre order. Inner tangents cross the baseline."""
    d = dist(c1, c2)
    _positive(d, r1, r2)
    b = -r2 if inner else r2
    v = _direction(c1, c2, (r1-b)/d, side)
    return _step(c1, v, r1), _step(c2, v, b)


def fillet_chain(pts, radii, closed=False):
    """Round each vertex with its actual radius. A zero radius declares a corner.

    For open chains the first and last vertices are endpoints. Reject overlapping
    trims so a short edge cannot silently distort adjacent circles.
    """
    n = len(pts)
    rr = [radii]*n if isinstance(radii, (float, int)) else list(radii)
    if not closed and len(rr) == n-2:
        rr = [0, *rr, 0]
    if n < (3 if closed else 2) or len(rr) != n or any(not isfinite(r) or r<0 for r in rr):
        raise ValueError("expected one nonnegative radius per vertex")
    edges = [_basis(pts[i], pts[(i+1)%n]) for i in range(n if closed else n-1)]
    corners = []
    for i, (p, r) in enumerate(zip(pts, rr)):
        if not closed and i in (0, n-1) or r == 0:
            corners.append([p])
            continue
        u, v = edges[i-1], edges[i]
        a = atan2(u[0]*v[1]-u[1]*v[0], u[0]*v[0]+u[1]*v[1])
        if abs(a) < EPS:
            corners.append([p])
            continue
        if abs(a) >= pi-EPS:
            raise ValueError("reversed edge")
        start = _step(p, u, -r*tan(abs(a)/2))
        c = _step(start, _normal(u), r if a>0 else -r)
        t = bearing(c, start)
        corners.append(circle_arc(*c, r, t, t+degrees(a)))
    parts = []
    for i, corner in enumerate(corners):
        if len(corner)>1:
            parts.append(corner)
        if i < len(edges):
            a, b = corner[-1], corners[(i+1)%n][0]
            if dist(a,b)>EPS:
                if (b[0]-a[0])*edges[i][0]+(b[1]-a[1])*edges[i][1]<0:
                    raise ValueError("overlapping fillets")
                parts.append(line(a,b))
    return chain(*parts, closed=closed)


def gear_from_circles(cx, cy, n, r_out, r_in, r_tooth, r_valley):
    """Outer and root radii, convex shoulder and concave cut radii."""
    _positive(r_out, r_in, r_tooth, r_valley)
    if n<3 or not 0 < r_tooth < r_out or not r_in < r_out:
        raise ValueError("invalid gear")
    pitch = 360/n
    c = (cx,cy)
    cut = r_in+r_valley
    fillet = r_out-r_tooth
    p, _ = circle_circle_intersect(c, fillet, (cx+cut,cy), r_tooth+r_valley, 1)
    alpha = bearing(c,p)
    beta = 180-bearing((cx+cut,cy),p)
    if not 0<alpha<pitch/2 or not 0<beta<90:
        raise ValueError("overlapping teeth or reentrant valley")
    parts = []
    for i in range(n):
        a = -90 + (i+.5)*pitch
        parts.extend((
            circle_arc(*polar(*c,fillet,a-alpha),r_tooth,a-alpha,a+beta),
            circle_arc(*polar(*c,cut,a),r_valley,a+180+beta,a+180-beta),
            circle_arc(*polar(*c,fillet,a+alpha),r_tooth,a-beta,a+alpha),
            circle_arc(cx,cy,r_out,a+alpha,a+pitch-alpha)))
    return chain(*parts,closed=True)


def four_circle_star(cx, cy, r, tip_r):
    """Four equal concave circles tangent to four small tip circles."""
    _positive(r,tip_r)
    if tip_r>=r/2:
        raise ValueError("oversized tips")
    d = r-tip_r
    a = degrees(atan2(tip_r,r))
    cut = hypot(r,tip_r)-tip_r
    parts = []
    for i in range(4):
        t = i*90
        parts.append(circle_arc(*polar(cx,cy,d,t),tip_r,t-90+a,t+90-a))
        c = polar(cx,cy,r*sqrt(2),t+45)
        parts.append(circle_arc(*c,cut,t+270-a,t+180+a))
    return chain(*parts, closed=True)


def stadium(p0, p1, r):
    """Capsule with cap centres p0, p1."""
    _positive(r)
    _basis(p0,p1)
    a = bearing(p0,p1)
    left = circle_arc(*p0,r,a+90,a+270)
    right = circle_arc(*p1,r,a-90,a+90)
    return chain(left,line(left[-1],right[0]),right,line(right[-1],left[0]),closed=True)


def concentric_clip(cx, cy, gap, half_run, *, angle=-45, inner_end=None, tail=None, outer_end=None):
    """Equally spaced runs with optional third return concentric to the first.

    When outer_end is set the final run goes back from the left to outer_end.
    Its turn shares the first centre. In that case omit tail.
    """
    _positive(gap,half_run)
    x = half_run if inner_end is None else inner_end
    y = -half_run if tail is None else tail
    if not -half_run < x <= half_run or y>=half_run:
        raise ValueError("end outside clip")
    a = circle_arc(-half_run,-gap/2,gap/2,90,270)
    b = circle_arc(half_run,0,gap,-90,90)
    runs = [line((x,0),a[0]),a,line(a[-1],b[0]),b,line(b[-1],(y,gap))]
    if outer_end is not None:
        if tail is not None or outer_end<=-half_run:
            raise ValueError("outer return needs a common centre and a forward end")
        c = circle_arc(-half_run,-gap/2,1.5*gap,90,270)
        runs.extend((c,line(c[-1],(outer_end,-2*gap))))
    path = chain(*runs)
    u = polar(0,0,1,angle)
    return [(cx+i*u[0]-j*u[1],cy+i*u[1]+j*u[0]) for i,j in path]


def valley(c1, r1, c2, r2, f, side=1):
    """Centre of the circle of radius f that touches two circles from outside.

    With side=1 it lies on the clockwise normal of the line from c1 to c2.
    """
    return circle_circle_intersect(c1, r1+f, c2, r2+f, side)[0]


def belt(*wheels, closed=True):
    """Cut an outline from true circles, joined only by common tangents.

    A wheel is (x, y, r). A positive radius is turned clockwise and makes a
    convex round, a negative one is turned the other way and makes a hollow.
    A zero radius is a declared corner. Wheels that touch pass straight from
    one arc to the next, so no joint can break its tangent. An open belt
    starts and ends at wheels of zero radius.
    """
    if len(wheels) < 2 or not closed and (wheels[0][2] or wheels[-1][2]):
        raise ValueError("an open belt ends on points")
    contacts = []
    pairs = list(zip(wheels, wheels[1:]+wheels[:1] if closed else wheels[1:]))
    for (x, y, r), (u, v, s) in pairs:
        gap, k = complex(u-x, v-y), s-r
        run = abs(gap)**2-k*k
        if run < -1e-6:
            raise ValueError(f"wheel inside its neighbour: {(x, y, r)} {(u, v, s)}")
        way = gap/complex(sqrt(max(0., run)), k)
        n = way*1j
        a = (x-r*n.real, y-r*n.imag)
        contacts.append((a, a if run < 1e-6 else (u-s*n.real, v-s*n.imag)))
    parts = []
    for i, (a, b) in enumerate(contacts):
        if dist(a, b) > EPS:
            parts.append(line(a, b))
        j = (i+1) % len(wheels)
        if not closed and j == len(wheels)-1:
            break
        x, y, r = wheels[j]
        if r == 0:
            continue
        nxt = contacts[j][0]
        t = bearing((x, y), b)
        turn = (bearing((x, y), nxt)-t) % 360
        turn = turn if r > 0 else turn-360
        if min(abs(turn), 360-abs(turn)) < 1e-6:
            continue
        arc = circle_arc(x, y, abs(r), t, t+turn)
        # Both contacts are analytic. Share the exact end so chains meet.
        arc[0], arc[-1] = b, nxt
        parts.append(arc)
    return chain(*parts, closed=closed)


def spin(points, angle, about=(8, 8)):
    """Points of a pen line turned about a centre, in degrees."""
    c, s = cos(radians(angle)), sin(radians(angle))
    return [(about[0]+(x-about[0])*c-(y-about[1])*s, about[1]+(x-about[0])*s+(y-about[1])*c) for x, y in points]


def rising(points):
    """A drawing told along the rising diagonal, about the middle: u runs to the top right, v to the lower right."""
    return [(8+(u+v)/sqrt(2), 8+(v-u)/sqrt(2)) for u, v in points]


def fit_box(shells, rails=(), box=(1.0, 1.0, 15.0, 15.0), anchor=(0.5, 0.5)):
    """Scale outer boundaries and centrelines into a box by their ink, keeping proportions:
    a round cap stays half a stroke past its centreline whatever the scale. `anchor` places
    the drawing where the box has room to spare."""
    for _ in range(4):
        xs = [x for q in shells for x, _ in q] + [x + d for q in rails for x, _ in q for d in (-0.75, 0.75)]
        ys = [y for q in shells for _, y in q] + [y + d for q in rails for _, y in q for d in (-0.75, 0.75)]
        w, h = max(xs) - min(xs), max(ys) - min(ys)
        k = min((box[2] - box[0]) / w, (box[3] - box[1]) / h)
        ox = box[0] + (box[2] - box[0] - w * k) * anchor[0]
        oy = box[1] + (box[3] - box[1] - h * k) * anchor[1]
        x0, y0 = min(xs), min(ys)
        shells = [[(ox + (x - x0) * k, oy + (y - y0) * k) for x, y in q] for q in shells]
        rails = [[(ox + (x - x0) * k, oy + (y - y0) * k) for x, y in q] for q in rails]
    return shells, rails


def arrowhead(tip, way, reach=2.75):
    """The head of an arrow whose line arrives at `tip` in the direction `way`, in degrees (0 right, 90 down).

    One rule for every arrow of the set: the arms stand at 45 degrees to the line, and their ends lie `reach` away from
    it, from axis to axis. What is left of that beside a pen is the white at the mouth of the head, and it is the only
    thing that says head and not wedge. 2.5 leaves one unit, the air between any two lines. An arrow that has the room
    takes 2.75, a bare one 3.25. Under 2.25 the two sides are plates that touch, and `heads` refuses it. The line itself
    ends .6 or more before the tip, or its square end pokes out beside the point in the sharp setting.
    """
    u, v = cos(radians(way)), sin(radians(way))
    back = (tip[0]-reach*u, tip[1]-reach*v)
    return [(back[0]-reach*v, back[1]+reach*u), tuple(tip), (back[0]+reach*v, back[1]-reach*u)]


def round_arrow(r=6.25, start=36, tip=14, arm=3.5, left=False):
    """An arrow that comes round the middle with the clock from `start` degrees, and its head at the upper right.

    The line leaves the circle at the upper right on its tangent and runs straight into the tip. A line that is still
    bending there comes nearer to one arm than to the other, and that side of the head fills up first. The head stands on
    the grid, so both of its arms are sharp. The line stops short of the point: its square end, in the sharp setting,
    would come out beside it. It stands no further out than the circle does: a head that leaves the box of its circle turns
    a round sign into a square one with two loud corners. `left` turns the arrow against the clock.
    """
    turn = circle_arc(8, 8, r, start, 315)
    x, y = turn[-1]
    end = (tip, y+tip-x)
    stop = .9/sqrt(2)
    run, head = chain(turn, line((x, y), (end[0]-stop, end[1]-stop))), arrowhead(end, 45, arm/sqrt(2))
    return tuple([(16-x, y) for x, y in run] for run in (run, head)) if left else (run, head)


def chase():
    """Two arrows chasing each other round the middle, each the other turned by half a circle: the lines, then the heads."""
    one = round_arrow(start=193)
    two = [[(16-x, 16-y) for x, y in run] for run in one]
    return tuple(zip(one, two))


def reaching(points, side):
    """The points of a box that is a wheel or a star, with the reach its shape has once its corners are round.

    The renderer rounds the corners by a quarter of `side` and stretches the shape until it reaches as far as its points
    do. A tooth that stands level on the page keeps its reach and one that leans loses some, so a wheel came out wider
    than high and lay beside itself after a turn. With these points nothing is left to stretch.
    """
    edge = fillet_chain(points, side/4, True)
    dots = [_cubic(edge[i:i+4], t/16) for i in range(0, len(edge)-1, 3) for t in range(17)]
    out = [list(p) for p in points]
    for k in (0, 1):
        lo, hi = min(p[k] for p in points), max(p[k] for p in points)
        a, b = min(p[k] for p in dots), max(p[k] for p in dots)
        for p in out:
            p[k] = a+(p[k]-lo)*(b-a)/(hi-lo)
    return [tuple(p) for p in out]


def _cubic(p, t):
    a, b, c, d = (1-t)**3, 3*t*(1-t)**2, 3*t*t*(1-t), t**3
    return tuple(a*p[0][k]+b*p[1][k]+c*p[2][k]+d*p[3][k] for k in (0, 1))


def wheel(lines, hinge, angle):
    """How well what turns by `angle` degrees about `hinge` can turn: how far the middle of its lines lies from the hinge,
    and how far they lie beside themselves after the turn. `lines` are runs of points close to each other."""
    lines = [list(run) for run in lines]
    runs = [[(*a, *b, dist(a, b)) for a, b in zip(run, run[1:])] for run in lines]
    whole = sum(d for run in runs for *_, d in run)
    middle = [sum((e[k]+e[k+2])/2*e[4] for run in runs for e in run)/whole for k in (0, 1)]
    turned = spin([p for run in lines for p in run], angle, hinge)
    return dist(middle, hinge), max(min(_from(p, e) for run in runs for e in run) for p in turned)


def _from(p, edge):
    x, y, u, v, d = edge
    t = 0 if d < EPS else min(1, max(0, ((p[0]-x)*(u-x)+(p[1]-y)*(v-y))/d**2))
    return hypot(p[0]-x-t*(u-x), p[1]-y-t*(v-y))
