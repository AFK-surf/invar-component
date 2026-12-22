"""Production icon checks shared by offline image audits and dependency-free tests."""
from itertools import combinations
import math

# The counts describe the drawing at rest. Separate annotation marks (e.g.
# underline, handle, second track) never justify a break in the object itself.
CONNECTED = {
    "git-branch", "git-merge", "git-commit", "share", "workflow", "network",
    "clipboard", "pencil", "pin", "mouse-pointer", "clapperboard", "printer",
    "chat", "message-circle", "message-square", "paperclip",
}
COMPONENTS = {name: 1 for name in CONNECTED}
COMPONENTS.update({name: 2 for name in ("calendar", 
    "edit", "highlighter", "git-pr", "git-pull-request", "branch-plus",
    "archive", "status-archive", "lock", "unlock", "briefcase",
)})
# These have intended junctions too, but the number of annotations is variable.
JOINTS = set(COMPONENTS) | {
    "pen", "bell", "bell-ring", "cloud-upload", "timer", "history", "gauge",
    "undo-dot", "redo", "undo", "refresh", "status-updating", "mail-check",
    "message-dots", "chat-plus", "status-wait", "status-need", "bot",
}
ALIASES = {frozenset(pair) for pair in (
    ("check-circle", "status-done"), ("filter", "list-filter"), ("more", "more-horizontal"), ("git-pr", "git-pull-request"),
)}


def contact_errors(name, areas, dots, separations=()):
    """Dots are indices of *measured* isolated marks in the component list."""
    expected = COMPONENTS.get(name)
    errors = []
    if expected is not None and len(areas) != expected:
        errors.append(f"expected {expected} components, found {len(areas)}")
        if len(areas)>expected:
            for i,j,distance in separations:
                if i not in dots and j not in dots and .3-1e-4<=distance<=1.5+1e-4:
                    errors.append(f"open seam {i}-{j} ({distance:.3f} units)")
    for i, area in enumerate(areas):
        if area < 2 and i not in dots:
            errors.append(f"fragment {i} ({area:.3f} square units)")
    return errors


def review_findings(row):
    """Split release blockers from visual findings without changing the measurements."""
    checks = {"pixels"}
    if row["hero"] and row["name"] == row["base"]:
        checks.update(("contact", "g1", "distinct"))
    failed = [k[:-3] for k,v in row.items() if k.endswith("_ok") and not v]
    blockers = [k for k in failed if k in checks]
    advisory = [k for k in failed if k not in checks]
    # Retain a taper warning even when local exclusions clear the metric.
    derived = row["stroke"] == 2 or row["corner"] == "R0Sharp"
    if derived and (not row["raw_gap"] or row["joint_samples"] or row["gap_policy"] == "warn"):
        if "gap" not in advisory:
            advisory.append("gap")
    return dict(failed=" ".join(failed), blocking=" ".join(blockers), advisory=" ".join(advisory))


def gap_policy(stroke, ok, remaining_alpha):
    """Severity for the clearance measurement. Release checks are separate."""
    if ok:
        return "pass"
    if stroke == 2 and (remaining_alpha is None or remaining_alpha <= .5):
        return "warn"
    return "block"


def collisions(masks):
    """Compare registered ink, with no per-pair shifts, resizing or alignment."""
    popcount = getattr(int, "bit_count", lambda v: bin(v).count("1"))
    for (a, x), (b, y) in combinations(masks.items(), 2):
        overlap = popcount(x & y)
        total = popcount(x | y)
        if 10*overlap > 9*total or x == y:
            yield dict(left=a, right=b, iou=overlap/total if total else 1.,
                       identical=x == y, alias=frozenset((a,b)) in ALIASES)


def classify_collisions(hits):
    """Only identical silhouettes in every size and scale block a release."""
    exact = {}
    for r in hits:
        if r["identical"]:
            exact.setdefault((r["left"],r["right"]),set()).add((r["size"],r["scale"]))
    complete = {(pt,z) for pt in (16,20,24) for z in ("1x","4x")}
    for r in hits:
        samples = exact.get((r["left"],r["right"]),set())
        r.update(exact_count=len(samples),policy="alias" if r["alias"] else
                 "block" if samples==complete else "warn")


def join_error(p, a, q, b):
    """Tangents a and b point away from the joint along their own segments."""
    norm = math.hypot(*a)*math.hypot(*b)
    if norm == 0:
        return None
    angle = math.degrees(math.acos(max(-1., min(1., -(a[0]*b[0]+a[1]*b[1])/norm))))
    delta = abs((p[0]-q[0])*a[1]-(p[1]-q[1])*a[0])/math.hypot(*a)
    # Parallel but offset is a step even though tangent directions agree.
    if angle > 20 or delta > .125:
        return f"{p[0]:.3f},{p[1]:.3f} {angle:.1f}deg step={delta:.3f}"
    return None


# Heads, serifs and forks meet the shaft at intentional corners.
ANGULAR = {"tulip", "cherry", "snail", "refresh", "rotate-cw", "rotate-ccw", "cycle", "status-updating",
           "history", "git-pr", "git-pull-request", "merge", "branch-plus",
           "download", "upload", "log-in", "log-out", "cloud-upload", "reply",
           "corner-down-left", "corner-up-left", "corner-up-right", "doc-bold"}


def continuity(name, rails):
    """Check emitted open curves against adjacent straight rail endpoints.

    Use the final, weight-adjusted paths so inset arcs cannot silently detach
    from a straight rail. Interior polygon vertices are declared corners.
    """
    errors = []
    lines, curves = [], []
    for path, closed in rails:
        if closed or len(path)<2:
            continue
        for edge in (path, path[::-1]):
            p, q = edge[:2]
            tangent = (q[0]-p[0], q[1]-p[1])
            if len(path)>3:
                # One-sided three-point derivative of a sampled curve.
                r = edge[2]
                tangent = tuple(4*q[j]-3*p[j]-r[j] for j in (0,1))
                curves.append((p,tangent))
            else:
                lines.append((p,tangent))
    for p, a in lines:
        for q, b in curves:
            if math.dist(p,q) > .75:
                continue
            error = join_error(p,a,q,b)
            if error and not (name in ANGULAR and math.dist(p,q)<.125):
                errors.append(error)
    return errors


# Only meridians and perspective faces may be axis-aligned ellipses.
ELLIPSES = {"database", "globe"}


def _sub(p, q):
    return p[0]-q[0], p[1]-q[1]


def _cross(a, b):
    return a[0]*b[1]-a[1]*b[0]


def _dot(a, b):
    return a[0]*b[0]+a[1]*b[1]


def _inflects(u, w, v):
    # Signed curvature has the sign of this quadratic. Check its vertex
    # as well as the endpoints, so two close roots cannot escape sampling.
    a, b, c = _cross(u,w), _cross(u,v), _cross(w,v)
    q = a-b+c
    values = [a,c]
    if q:
        t = (2*a-b)/(2*q)
        if 0 < t < 1:
            values.append(a+(b-2*a)*t+q*t*t)
    return min(values)<-1e-10 and max(values)>1e-10


def cubic_kind(segment, allow_ellipse=False):
    """Validate unquantized controls. Return the construction or a diagnostic."""
    a,b,c,d = segment
    u,w,v = _sub(b,a), _sub(c,b), _sub(d,c)
    chord = _sub(d,a)
    span = math.hypot(*chord)
    if span < 1e-8 or not all(math.isfinite(x) for p in segment for x in p):
        return "degenerate"
    if max(abs(_cross(chord,t)) for t in (u,v)) < 1e-7*span:
        return "line" if min(_dot(chord,t) for t in (u,w,v))>=-1e-9 else "backtracking"
    if _inflects(u,w,v):
        return "inflection"
    l, r = math.hypot(*u), math.hypot(*v)
    if min(l,r)<1e-8:
        return "zero handle"
    left = math.atan2(_cross(u,chord), _dot(u,chord))
    right = math.atan2(_cross(chord,v), _dot(chord,v))
    sweep = abs(left+right)
    error = abs(left-right)
    ratio = max(l,r)/min(l,r)
    k = (4/3)*math.tan(sweep/4)
    inv_radius = 2*math.sin(sweep/2)/span
    # Relative kappa error also catches shallow, symmetric elliptical bends.
    dk = max(abs(length*inv_radius-k) for length in (l,r))
    if (1e-6 < sweep <= math.pi/2+1e-4 and error < .04 and ratio < 1.05 and dk < .05*k
            and left*right>0):
        return "circle"
    if allow_ellipse:
        # Undo a y scale only if it restores the equal tangent angles of
        # a circle. A permitted drawing still has to pass the circle test.
        x,y = chord
        m,n = _cross(u,chord), _cross(v,chord)
        den = y*(m*v[1]+n*u[1])
        scale2 = 0.
        if abs(den)>1e-12:
            scale2 = -x*(m*v[0]+n*u[0])/den
        elif abs(x*y)<1e-12:
            # For a symmetric sweep the two angles agree at any scale.
            # The handle sum divided by the chord is 4 cos(t)/(3+3 cos(t)),
            # where t is half the sweep. Recover the scale from one tangent.
            fraction = _dot(chord, (u[0]+v[0],u[1]+v[1]))/(span*span)
            if 0 < fraction < 2/3 and u[0] and u[1]:
                cosine = 3*fraction/(4-3*fraction)
                tan2 = 1/(cosine*cosine)-1
                scale2 = (u[0]/u[1])**2 * (tan2 if abs(x)>abs(y) else 1/tan2)
        if scale2>0:
            scaled = [(i,j*math.sqrt(scale2)) for i,j in segment]
            if cubic_kind(scaled)=="circle":
                return "ellipse"
    return f"angle={error:.4f} ratio={ratio:.4f} kappa={dk:.4f}/{k:.4f} sweep={math.degrees(sweep):.2f}"


def construction(name, drawing):
    """Classify the visible master. Audit hidden motion rails for defects too."""
    errors, kinds = [], set()
    for index, (op, part, _, pts) in enumerate(drawing["parts"]):
        visible = part not in drawing.get("hidden", ())
        prefix = f"{op}{index}"
        if op in "PVUTFQ":
            if len(pts)<4 or (len(pts)-1)%3:
                errors.append(f"{prefix} malformed")
            for j in range(0,len(pts)-3,3):
                tag = cubic_kind(pts[j:j+4], name in ELLIPSES)
                if tag not in ("circle","line","ellipse"):
                    errors.append(f"{prefix}.{j//3} {tag}")
                elif visible and tag!="line":
                    kinds.add(tag)
        elif op in "BL" and len(pts)>8:
            # A pointed star alternates convex and reflex corners throughout.
            sequence = pts + pts[:2] if op=="B" else pts
            turns = [_cross(_sub(b,a),_sub(c,b)) for a,b,c in
                     zip(sequence,sequence[1:],sequence[2:])]
            # Real corners, a gear's teeth among them, turn by 45 degrees or more.
            # No closed convex run of over eight points can, so a faked round fails.
            sharp = all(abs(math.atan2(_cross(_sub(b,a),_sub(c,b)),_dot(_sub(b,a),_sub(c,b)))) >= math.pi/4-1e-9
                        for a,b,c in zip(sequence,sequence[1:],sequence[2:]))
            if not sharp and not all(a*b<0 for a,b in zip(turns,turns[1:])):
                errors.append(f"{prefix} polygon approximation ({len(pts)} vertices)")
        elif op in "EYM":
            for i in range(int(op=="Y")+1,len(pts)-1,3):
                x,y = pts[i]
                if x!=y and name not in ELLIPSES:
                    errors.append(f"{prefix} undeclared ellipse")
                if visible:
                    kinds.add("circle" if x==y else "ellipse")
        elif visible and (op in "CH" or op in "DKO" and pts[1][0]>=2):
            kinds.add("circle")
    category = "review" if errors else "circular" if kinds else "grid"
    return dict(name=name, category=category, evidence=" ".join(sorted(kinds)),
                violations=len(errors), details=" | ".join(errors))


# The craft audit. Construction asks whether a curve is true. This asks whether
# the drawing is good at 16 points: one object, one idea, soft and open.
MARKS = 6           # separate marks a reader can still count as one object
DOT = .75           # smallest solid dot, in the 16-unit em
CORNER = .30        # least softness: corner reach as a part of a frame's short edge
# Objects that are a set of equal things, or a letter form built from strokes.
MANY = {"loader": "spokes", "status-waiting": "dashes", "status-stalled": "dashes",
        "backlog": "dashes", "sun": "rays", "bug": "legs", "cpu": "pins",
        "grip-vertical": "grip", "move": "four heads", "keyboard": "keys",
        "workspace": "windows", "smile-plus": "face", "airdrop": "waves",
        "target": "ticks", "doc-list-ordered": "numerals", "languages": "glyphs",
        "network": "nodes", "list": "bullets", "team": "people", "git-pull-request": "nodes",
        "git-pr": "nodes", "branch-plus": "nodes", "library": "books", "command": "loops",
        "qr-code": "modules", "snowflake": "branches",
        "bike": "frame", "scale": "pans", "face-id": "face", "dice": "pips", "party": "confetti",
        "bank": "columns", "lifebuoy": "bands", "cloud-sun": "rays", "dog": "face",
        "donut": "sprinkles", "masked": "face", "bus": "mirrors", "taxi": "sign", "bandage": "holes", "calculator": "keys", "bricks": "bricks",
        "grapes": "berries", "virus": "spikes", "ferris-wheel": "spokes",
        "bounding-box": "handles", "abacus": "beads", "ladybug": "spots", "spider": "legs"}


def frame_radius(points, side, ratio=.25):
    """Reach of the default corner on the short edge of a four-sided frame."""
    short = min(math.dist(a,b) for a,b in zip(points,points[1:]+points[:1]))
    return 2*min(ratio*side,.45*short)/short


def craft(name, drawing):
    """Rules read from the declared master, so a drawing fails before it is painted."""
    errors = []
    parts = [p for p in drawing["parts"] if p[1] not in drawing.get("hidden", ())]
    marks = [p for p in parts if p[0] not in "XZJ"]
    if len(marks) > MARKS and name not in MANY:
        errors.append(f"{len(marks)} marks, at most {MARKS}")
    for i,(op,_,side,pts) in enumerate(marks):
        if op in "KD" and pts[1][0] < DOT-1e-6:
            errors.append(f"{op}{i} dot radius {pts[1][0]:g} under {DOT:g}")
        # A ring needs a counter as wide as its wall, or it is a blurred dot.
        if op in "CH" and pts[1][0] < 2.25:
            errors.append(f"{op}{i} ring radius {pts[1][0]:g} has no counter, draw a solid dot")
        if op == "B" and len(pts) == 4:
            short = min(math.dist(a,b) for a,b in zip(pts,pts[1:]+pts[:1]))
            if short < 4 and not name.startswith(("pause","clapperboard")):
                errors.append(f"{op}{i} box {short:g} wide has no counter, draw it solid")
            if short >= 9 and frame_radius(pts,side) < CORNER:
                errors.append(f"{op}{i} hard corner ({frame_radius(pts,side):.2f} of the short edge)")
    return errors


# The circle audit. A shape is cut from true circles of one ladder of radii,
# and a round leaves its neighbour on a tangent. These corners are drawn on purpose.
RUNG = .25
CORNERS = {
    "home": "door sill", "save": "slot sill", "trash": "handle on its lid", "clipboard": "clip seat",
    "status-alert": "crossing bars", "calendar": "header edge", "credit-card": "stripe",
    "file": "turned corner", "sidebar-left": "pane edge",
    "sidebar-right": "pane edge", "chart-pie": "centre of the disc", "braces": "point",
    "doc-quote": "point", "doc-list-ordered": "foot of the numeral", "status-busy": "half disc",
    "status-stalled": "half disc", "circle-user": "shoulders on the rim", "square-user": "shoulders on the rim",
    "tent": "open door", "pill": "two halves", "backpack": "pocket on the floor", "calendar-plus": "header edge",
    "calendar-check": "header edge", "gift": "knot of the ribbon", "calendar-minus": "header edge",
}


PEN = 1.5
AIR = .75  # between two plates
RIM = .5   # between a mark and the frame around it


def box(loop):
    xs,ys = zip(*loop)
    return min(xs),min(ys),max(xs),max(ys)


def cubic(run, t):
    a,b,c,d = (1-t)**3,3*t*(1-t)**2,3*t*t*(1-t),t**3
    return tuple(a*p+b*q+c*r+d*s for p,q,r,s in zip(*run))


def within(p, loop):
    odd = False
    for (a,b),(c,d) in zip(loop,loop[1:]+loop[:1]):
        if (b > p[1]) != (d > p[1]) and p[0] < a+(p[1]-b)*(c-a)/(d-b):
            odd = not odd
    return odd


def segment(p, a, b):
    """Distance from a point to a segment."""
    u,v = _sub(b,a),_sub(p,a)
    t = max(0,min(1,_dot(u,v)/_dot(u,u))) if _dot(u,u) else 0
    return math.dist(p,(a[0]+t*u[0],a[1]+t*u[1]))


def air(drawing):
    """Plates stand one unit apart, or three quarters where a mark is tight.
    Closer they fuse at 16 pt, and two that overlap cancel each other, since the fills of a part are even-odd."""
    errors = []
    for runs in {id(r): r for r in (drawing["parts"], drawing["solid"])}.values():
        plates = []
        for op,part,_,pts in runs:
            if op == "P":
                loop = [cubic(pts[i:i+4],t/4) for i in range(0,len(pts)-1,3) for t in range(4)]
                plates.append((part,loop,box(loop)))
        for i,(a,p,(px,py,pX,pY)) in enumerate(plates):
            for b,q,(qx,qy,qX,qY) in plates[i+1:]:
                if px-AIR > qX or qx-AIR > pX or py-AIR > qY or qy-AIR > pY:
                    continue
                inner = sum(within(v,q) for v in p), sum(within(v,p) for v in q)
                if len(p) == inner[0] or len(q) == inner[1]:
                    continue  # a hole
                if any(inner):
                    errors.append(f"two plates overlap near {p[0][0]:.1f},{p[0][1]:.1f}")
                    continue
                gap = min(min(segment(v,*e) for v in one for e in zip(two,two[1:]+two[:1]))
                          for one,two in ((p,q),(q,p)))
                if .02 < gap < AIR-.06:
                    errors.append(f"{gap:.2f} between two plates near {q[0][0]:.1f},{q[0][1]:.1f}")
        # A mark inside a frame either joins its line or keeps clear of it.
        rims = [(loop+loop[:1],loop) for op,_,_,pts in runs if op == "V"
                for loop in [[cubic(pts[i:i+4],t/4) for i in range(0,len(pts)-1,3) for t in range(4)]]]
        for _,p,_ in plates:
            for edge,loop in rims:
                if not all(within(v,loop) for v in p):
                    continue
                gap = min(segment(v,*e) for v in p for e in zip(edge,edge[1:]))-PEN
                if .02 < gap < RIM-.02:
                    errors.append(f"{gap:.2f} between a mark and its frame near {p[0][0]:.1f},{p[0][1]:.1f}")
    return errors


def seam(drawing):
    """A pen line whose straight edge lies on the edge of a plate it overlaps.
    Both antialias the same row, so that stretch comes out darker than the rest."""
    def straight(loop):
        return [(a,b) for a,b in zip(loop,loop[1:]) if math.dist(a,b) > .5]

    errors = []
    for runs in {id(r): r for r in (drawing["parts"], drawing["solid"])}.values():
        lines = []
        for op,_,_,pts in runs:
            if op in "LS":
                lines += straight(pts)
            elif op == "U":
                lines += straight([p for i in range(0,len(pts)-1,3) if cubic_kind(pts[i:i+4]) == "line" for p in (pts[i],pts[i+3])])
        for op,_,_,pts in runs:
            if op != "P":
                continue
            loop = [cubic(pts[i:i+4],t/4) for i in range(0,len(pts)-1,3) for t in range(4)]
            for i in range(0,len(pts)-1,3):
                a,b = pts[i],pts[i+3]
                size = math.dist(a,b)
                if size < .5 or cubic_kind(pts[i:i+4]) != "line":
                    continue
                ux,uy = (b[0]-a[0])/size,(b[1]-a[1])/size
                for p,q in lines:
                    along = sorted((v[0]-a[0])*ux+(v[1]-a[1])*uy for v in (p,q))
                    off = [(v[1]-a[1])*ux-(v[0]-a[0])*uy for v in (p,q)]
                    lap = min(along[1],size)-max(along[0],0)
                    if lap < .5 or abs(off[0]-off[1]) > .01 or abs(abs(off[0])-PEN/2) > .01:
                        continue
                    m = max(along[0],0)+lap/2
                    if within((a[0]+m*ux-off[0]*uy*.5,a[1]+m*uy+off[0]*ux*.5),loop):
                        errors.append(f"an edge painted twice near {a[0]+m*ux:.1f},{a[1]+m*uy:.1f}")
    return errors


def cut(name, drawing):
    """Radii off the ladder, and joints that are neither tangent nor declared."""
    errors = []
    for index,(op,_,_,pts) in enumerate(drawing["parts"]+drawing.get("solid",[])):
        radii = []
        if op in "PVUTFQ":
            runs = [pts[j:j+4] for j in range(0,len(pts)-3,3)]
            for a,b,c,d in runs:
                if cubic_kind([a,b,c,d]) == "circle":
                    turn = abs(math.atan2(_cross(_sub(b,a),_sub(d,c)),_dot(_sub(b,a),_sub(d,c))))
                    radii.append(math.dist(a,d)/2/math.sin(turn/2))
            joints = list(zip(runs,runs[1:]))
            if math.dist(pts[0],pts[-1]) < 1e-6 and len(runs)>1:
                joints.append((runs[-1],runs[0]))
            for p,q in joints:
                u,v = _sub(p[3],p[2]),_sub(q[1],q[0])
                turn = abs(math.degrees(math.atan2(_cross(u,v),_dot(u,v))))
                if turn > .5 and (turn < 40 or name not in CORNERS):
                    errors.append(f"{op}{index} breaks its tangent by {turn:.1f} at {p[3][0]:.2f},{p[3][1]:.2f}")
        elif op in "EYM" and name not in ELLIPSES:
            radii = [pts[j][0] for j in range(int(op=="Y")+1,len(pts)-1,3)]
        elif op in "CHDKO":
            radii = [pts[1][0]]
        errors.extend(f"{op}{index} radius {r:.3f} is off the {RUNG:g} ladder" for r in radii
                      if abs(r/RUNG-round(r/RUNG)) > .05)
    return errors
