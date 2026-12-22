"""Production icon checks shared by offline image audits and dependency-free tests."""
from itertools import combinations
import math

# The counts describe the drawing at rest. Separate annotation marks (e.g.
# underline, handle, second track) never justify a break in the object itself.
CONNECTED = {
    "git-branch", "git-merge", "git-commit", "share", "workflow", "network",
    "clipboard", "pencil", "pin", "mouse-pointer", "printer",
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
           "corner-down-left", "corner-up-left", "corner-up-right", "doc-bold",
           # Forks, serifs and rings on a line; an outline that starts at its strike.
           "network", "anchor", "parking", "omega", "voicemail", "crane", "spray-bottle", "chat-off"}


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
MANY = {"baseball": "stitches", "soccer": "seams", "volleyball": "seams", "loader": "spokes", "helicopter": "rotor, tail and skid", "corn": "kernels", "laurel": "leaves", "comb": "teeth", "blinds": "slats", "octopus": "arms", "bee": "wings and feelers", "crab": "limbs", "fire-hydrant": "caps", "status-waiting": "dashes", "status-stalled": "dashes",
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
HEAVIEST = 2.  # the pen of the bold setting
TIP = .5
AIR = .75  # between two plates
RIM = .75  # between a mark and the frame around it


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


REACH = 12.5, 14.75
SQUARE = 13.3


def crossed(one, two):
    """Do two lines cut each other?"""
    side = lambda a,b,p: _cross(_sub(b,a),_sub(p,a)) > 0
    return any(side(a,b,c) != side(a,b,d) and side(c,d,a) != side(c,d,b)
               for a,b in zip(one,one[1:]) for c,d in zip(two,two[1:]))


def outline(op, pts):
    """Points on the outside of one run of ink."""
    if op in "CHDKO":
        return [(pts[0][0]+pts[1][0]*math.cos(a*math.pi/12),pts[0][1]+pts[1][0]*math.sin(a*math.pi/12)) for a in range(24)]
    if op == "E":  # the outside of an open ring, with its round ends
        (cx,cy),(r,_),(start,sweep) = pts[:3]
        pts = [(cx+(r-PEN/2)*math.cos(start+sweep*a/24),cy+(r-PEN/2)*math.sin(start+sweep*a/24)) for a in range(25)]
    if op in "PVUTQF":
        pts = [cubic(pts[i:i+4],t/6) for i in range(0,len(pts)-1,3) for t in range(6)]+[pts[-1]]
    reach = PEN/2 if op in "LGQUTFE" else 0
    return [(x+reach*math.cos(a*math.pi/4),y+reach*math.sin(a*math.pi/4)) for x,y in pts for a in range(8 if reach else 1)]


def carved(rows):
    """The filled icon carves the lines on an object out of whatever they cross. A line
    with nothing under it would vanish, so there it is drawn with the pen."""
    plates,shells = [],[]
    for op,_,_,pts in rows:
        if op == "P":
            plates.append([cubic(pts[i:i+4],t/4) for i in range(0,len(pts)-1,3) for t in range(4)])
        elif op in "VCH":
            shells.append(outline(op,pts))
        elif op == "B":
            shells.append(list(pts))
        elif op not in "LAGSUTQEKD":
            return list(rows)  # a kind whose body is not known here
    out = []
    for op,part,side,pts in rows:
        if op in "GQ" and tuple(pts[0]) != tuple(pts[-1]):
            path = [cubic(pts[i:i+4],t/8) for i in range(0,len(pts)-1,3) for t in range(9)] if op == "Q" else \
                [(a[0]+(b[0]-a[0])*t/8,a[1]+(b[1]-a[1])*t/8) for a,b in zip(pts,pts[1:]) for t in range(9)]
            on = sum(sum(within(p,loop) for loop in plates)%2 or any(within(p,loop) for loop in shells) for p in path)
            if 2*on < len(path):
                op = {"G":"L","Q":"U"}[op]
        out.append((op,part,side,pts))
    return out


def hull(cloud):
    """Area of the tightest band around a cloud of points."""
    pts = sorted(set(cloud))
    chain = []
    for sweep in (pts,pts[::-1]):
        side = []
        for p in sweep:
            while len(side) > 1 and ((side[-1][0]-side[-2][0])*(p[1]-side[-2][1])
                                     -(side[-1][1]-side[-2][1])*(p[0]-side[-2][0])) <= 0:
                side.pop()
            side.append(p)
        chain += side[:-1]
    return abs(sum(a[0]*b[1]-b[0]*a[1] for a,b in zip(chain,chain[1:]+chain[:1])))/2


def stature(name, drawing):
    """An object reaches 12.5 to 14.75 units on its long side, and a full square
    frame stops at 13, since four corners weigh more than a circle as wide.
    Signs (arrows, letters, levels) take the size of the sign beside them, and
    a frame drawn with fitted rails is measured on the render instead."""
    runs = drawing["parts"]
    if any(op not in "BVPCKLGUQ" for op,*_ in runs) or all(op in "LGK" for op,*_ in runs):
        return []
    size = lambda cloud: [max(axis)-min(axis) for axis in zip(*cloud)]
    errors = []
    reach = max(size([p for op,_,_,pts in runs for p in outline(op,pts)]))
    if not REACH[0] <= round(reach,2) <= REACH[1]:
        errors.append(f"reaches {reach:.2f}, not {REACH[0]:g} to {REACH[1]:g}")
    for op,_,_,pts in runs:
        if op in "BV":
            cloud = outline(op,pts)
            w,h = size(cloud)
            if min(w,h) > SQUARE and hull(cloud) > .93*w*h:
                errors.append(f"a full square of {w:.2f} by {h:.2f}, at most 13")
    return errors


# Outlines that hold a large solid because the solid is what they say.
SOLID = {"stop": "a filled key", "status-alert": "a lit lamp", "pill": "the full half", "eclipse": "the shadow", "sunglasses": "dark glass",
         "status-online": "a lit lamp", "picture-in-picture": "the window on top"}
SLAB = 2.75


def slab(name, drawing):
    """An outline is drawn with lines: no solid in it takes a disc wider than a head."""
    if name in SOLID:
        return []
    errors = [f"a solid disc of radius {pts[1][0]:g}, at most {SLAB:g}" for op,_,_,pts in drawing["parts"]
              if op in "KD" and pts[1][0] > SLAB]
    loops = [outline("P",pts) for op,_,_,pts in drawing["parts"] if op == "P"]
    edges = [(a,b) for loop in loops for a,b in zip(loop,loop[1:]+loop[:1])]
    for loop in loops:
        xs,ys = zip(*loop)
        if min(max(xs)-min(xs),max(ys)-min(ys)) <= 2*SLAB:
            continue
        for i in range(int(min(xs)*2)+1,int(max(xs)*2)+1):
            for j in range(int(min(ys)*2)+1,int(max(ys)*2)+1):
                x,y = i/2,j/2+1e-6
                inside = sum((a[1] > y) != (b[1] > y) and x < a[0]+(y-a[1])*(b[0]-a[0])/(b[1]-a[1]) for a,b in edges)%2
                if inside and min(math.dist(p,(x,y)) for p,_ in edges) > SLAB:
                    return errors+[f"a solid of radius over {SLAB:g} at {x:g},{y:.3g}; draw its outline"]
    return errors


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
                for loop in [[cubic(pts[i:i+4],t/9) for i in range(0,len(pts)-1,3) for t in range(9)]]]
        for _,p,_ in plates:
            for edge,loop in rims:
                if not all(within(v,loop) for v in p):
                    continue
                gap = min(segment(v,*e) for v in p for e in zip(edge,edge[1:]))-PEN
                if .02 < gap < RIM-.06:
                    errors.append(f"{gap:.2f} between a mark and its frame near {p[0][0]:.1f},{p[0][1]:.1f}")
    return errors


def stand(drawing):
    """Two things that do not touch stand three quarters apart, whatever they
    are drawn with. A narrower slit closes at 16 pt and reads as a mistake."""
    near = 2.25  # two pen halves and the slit between them
    hidden = drawing.get("hidden",())
    errors = []
    for runs in {id(r): r for r in (drawing["parts"], drawing["solid"])}.values():
        items = []
        for op,part,_,pts in runs:
            if part in hidden:
                continue
            if op not in "PBVACKLGSUQE":
                items = []
                break
            if op in "CK":
                r = pts[1][0]-(PEN/2 if op == "C" else 0)
                path = [(pts[0][0]+r*math.cos(a*math.pi/16),pts[0][1]+r*math.sin(a*math.pi/16)) for a in range(33)]
            elif op == "E":
                (cx,cy),(r,_),(start,sweep) = pts[:3]
                path = [(cx+(r-PEN/2)*math.cos(start+sweep*a/32),cy+(r-PEN/2)*math.sin(start+sweep*a/32)) for a in range(33)]
            elif op in "PVUQ":
                path = [cubic(pts[i:i+4],t/8) for i in range(0,len(pts)-1,3) for t in range(8)]+[pts[-1]]
            else:
                path = [tuple(p) for p in pts]+([tuple(pts[0])] if op == "B" else [])
            dense = [(a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n)
                     for a,b in zip(path,path[1:]) for n in [math.ceil(math.dist(a,b)/.4) or 1] for k in range(n)]+path[-1:]
            items.append((op,path,dense))
        # Where any two of them come nearest.
        grid = {}
        for i,(_,_,dense) in enumerate(items):
            for x,y in dense:
                grid.setdefault((int(x//near),int(y//near)),{}).setdefault(i,[]).append((x,y))
        best = {}
        for (u,v),cell in grid.items():
            for du,dv in ((0,0),(1,0),(0,1),(1,1),(1,-1)):
                other = grid.get((u+du,v+dv),{})
                for i,a in cell.items():
                    for j,b in other.items():
                        if i == j or (du == dv == 0 and i > j):
                            continue
                        d,p,q = min((math.dist(p,q),p,q) for p in a for q in b)
                        key = (i,j) if i < j else (j,i)
                        if d < best.get(key,(near,))[0]:
                            best[key] = (d,p,q) if i < j else (d,q,p)
        # An edge's ink lies on its inner side, a pen's on both.
        def ink(i,p):
            op,path,_ = items[i]
            if op == "Q" and math.dist(path[0],path[-1]) < .01:  # a hole of its own shape
                return 0
            return {"P":0,"K":0,"C":PEN/2}.get(op, PEN*within(p,path) if op in "BVA" else PEN/2)
        home = list(range(len(items)))
        def root(i):
            while home[i] != i:
                i = home[i]
            return i
        solid = [i for i,(op,*_) in enumerate(items) if op in "PK"]
        slits = []
        for (i,j),(d,p,q) in best.items():
            gap = d-ink(i,q)-ink(j,p)
            held = any(b in solid and items[a][0] not in "PK" and within(items[a][1][0],items[b][1]) for a,b in ((i,j),(j,i)))
            if items[i][0] == items[j][0] == "P":  # a hole belongs to its plate
                held = within(items[i][1][0],items[j][1]) != within(items[j][1][0],items[i][1]) and \
                    sum(within(items[i if within(items[i][1][0],items[j][1]) else j][1][0],items[k][1]) for k in solid if items[k][0] == "P" and k not in (i,j))%2 == 0
            if gap < .05 or held or (d < .4 and crossed(items[i][1],items[j][1])):
                home[root(i)] = root(j)
            elif gap < AIR-.06:
                slits.append((gap,i,j,p))
        errors += [f"a slit of {gap:.2f} near {p[0]:.1f},{p[1]:.1f}" for gap,i,j,p in slits if root(i) != root(j)]
    return errors


def swells(drawing, grown=1.22):
    """A mark that swells stays inside its frame: one that stood clear of the
    line does not run into it, and one that is fixed to it does not come out."""
    frames = [[cubic(pts[i:i+4],t/8) for i in range(0,len(pts)-1,3) for t in range(8)]
              for op,part,_,pts in drawing["parts"] if op == "V" and part == 0]
    errors = []
    for part in sorted({r[1] for r in drawing["parts"]}-{0}):
        ink = [p for op,k,_,pts in drawing["parts"] if k == part for p in outline(op,pts)]
        x,y = drawing["pivots"][part] if part < len(drawing["pivots"]) else (8,8)
        peak = [(x+grown*(a-x),y+grown*(b-y)) for a,b in ink]
        for loop in frames:
            depth = lambda cloud: min((1 if within(p,loop) else -1)*min(segment(p,*e) for e in zip(loop,loop[1:]+loop[:1])) for p in cloud)
            rest,out = depth(ink),depth(peak)
            if (rest >= PEN+.4 and out < PEN+.1) or (0 <= rest < PEN and out < -.1):
                errors.append(f"part {part} swells through its frame: {rest:.2f} from its edge at rest, {out:.2f} at the peak")
    return errors


def trace(op, pts):
    """The line a part's edge or pen follows, as points close together."""
    if op in "CHDKO":
        path = [(pts[0][0]+pts[1][0]*math.cos(a*math.pi/12),pts[0][1]+pts[1][0]*math.sin(a*math.pi/12)) for a in range(25)]
    elif op == "E":
        (cx,cy),(r,_),(start,sweep) = pts[:3]
        path = [(cx+(r-PEN/2)*math.cos(start+sweep*a/24),cy+(r-PEN/2)*math.sin(start+sweep*a/24)) for a in range(25)]
    elif op in "PVUTQF":
        path = [cubic(pts[i:i+4],t/6) for i in range(0,len(pts)-1,3) for t in range(6)]+[pts[-1]]
    else:
        path = [tuple(p) for p in pts]+([tuple(pts[0])] if op == "B" else [])
    out = []
    for a,b in zip(path,path[1:] or path):
        n = math.ceil(math.dist(a,b)/.4) or 1
        out.extend((a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n) for k in range(n))
    return out+[tuple(path[-1])]


def lands(drawing, part, angle):
    """Whether a part turned about its hinge by this angle lies on itself again, and how far off it is if not."""
    points = [p for op,q,_,pts in drawing["parts"] if q == part for p in trace(op,pts)]
    cx,cy = (drawing["pivots"] or [(8,8)]*(part+1))[part]
    c,s = math.cos(math.radians(angle)),math.sin(math.radians(angle))
    turned = [(cx+(x-cx)*c-(y-cy)*s,cy+(x-cx)*s+(y-cy)*c) for x,y in points]
    return max(min(math.dist(p,q) for q in points) for p in turned)


def _within(p, rim):
    x,y = p
    crossings = [a[0]+(y-a[1])*(b[0]-a[0])/(b[1]-a[1]) for a,b in zip(rim,rim[1:]+rim[:1]) if (a[1]>y) != (b[1]>y)]
    return sum(x < c for c in crossings)%2 == 1


def owned(drawing):
    """The rows of a solid drawing, each hole in a plate with the part whose mark it is in the line drawing.
    Shards cut their plates with everything that is on them, so every hole arrives as a piece of the plate."""
    solid = drawing["solid"]
    rims = [trace(op,pts) if op == "P" else None for op,_,_,pts in solid]
    marks = {}
    for op,part,_,pts in drawing["parts"]:
        if part and part not in drawing["hidden"]:
            marks.setdefault(part,[]).extend(trace(op,pts))
    out = []
    for i,(op,part,side,pts) in enumerate(solid):
        rim = rims[i]
        if rim and any(j != i and other and _within(rim[0],other) for j,other in enumerate(rims)):
            edge = AIR/4
            box = min(x for x,_ in rim)-edge,max(x for x,_ in rim)+edge,min(y for _,y in rim)-edge,max(y for _,y in rim)+edge
            for own,points in marks.items():
                inside = [p for p in points if box[0] <= p[0] <= box[1] and box[2] <= p[1] <= box[3]]
                # Its ink lies in the hole, and covers it from side to side.
                if len(inside) > 2 and sum(_within(p,rim) or min(math.dist(p,q) for q in rim) < edge for p in inside) > .75*len(inside) and \
                        max(max(p[k] for p in inside)-min(p[k] for p in inside) for k in (0,1)) > .4*max(box[1]-box[0],box[3]-box[2])-PEN/2:
                    part = own
                    break
        out.append((op,part,side,pts))
    return out


def carries(drawing):
    """Whether the filled icon has marks of one part on a plate of another, so that they are cuts in it and all is one piece."""
    rows = drawing["solid"] or drawing["parts"]
    plates = [(part,trace(op,pts)) for op,part,_,pts in rows if op in "BACVMPKHD"]
    return any(part and any(part != other and any(_within(p,rim) for p in trace(op,pts)) for other,rim in plates)
               for op,part,_,pts in rows if op in "GQPKDOC")


def loose(drawing):
    """The parts with white all round them. One of these may come a beat behind the body it belongs to,
    as a thing that is carried does; a part that is joined to another would tear off."""
    rows, near = drawing["parts"], 2.25
    parts = {part for _,part,*_ in rows}-set(drawing.get("hidden",()))
    if len(parts) < 2 or any(op in "XZJ" for op,*_ in rows):
        return []
    grid = {}
    for op,part,_,pts in rows:
        # An edge's ink lies on its inner side, a pen's on both. A mark outside a shell is that much freer.
        ink = PEN if op in "BVAC" else PEN/2 if op in "LGQUTFES" else 0
        for x,y in trace(op,pts):
            grid.setdefault((int(x//near),int(y//near)),{}).setdefault(part,[]).append((x,y,ink))
    joined = set()
    for (u,v),cell in grid.items():
        for du,dv in ((0,0),(1,0),(0,1),(1,1),(1,-1)):
            for one,a in cell.items():
                for two,b in grid.get((u+du,v+dv),{}).items():
                    if one != two and not {one,two} <= joined and \
                            min(math.dist(p[:2],q[:2])-p[2]-q[2] for p in a for q in b) < AIR-.1:
                        joined |= {one,two}
    return sorted(parts-joined)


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


def tips(drawing):
    """How far ink runs out past the last place half a pen wide fits, and where.

    A tail that narrows to nothing is one grey pixel at 16 px. Ink ends the way
    a pen ends: in a circle. The size is measured at every outward corner from
    its radius and the angle it turns through."""
    found = []
    for index,(op,_,_,pts) in enumerate(drawing["parts"]+list(drawing.get("solid",[]))):
        if op not in "BVP" or math.dist(pts[0],pts[-1]) > 1e-6:
            continue
        runs = [pts[j:j+4] for j in range(0,len(pts)-3,3)]
        runs = [r for r in runs if math.dist(r[0],r[3]) > 1e-6]
        way = 1 if sum(_cross(a[0],a[3]) for a in runs) > 0 else -1
        corners = []  # turn, radius, place, position in the loop
        for i,r in enumerate(runs):
            u,v = _sub(r[1],r[0]),_sub(r[3],r[2])
            bend = way*math.atan2(_cross(u,v),_dot(u,v))
            radius = math.dist(r[0],r[3])/2/max(math.sin(abs(bend)/2),1e-9) if abs(bend) > .02 else 99
            corners.append((bend,radius,cubic(r,.5)) if radius < TIP and bend > 0 else None)
            w = _sub(runs[(i+1)%len(runs)][1],runs[(i+1)%len(runs)][0])
            hard = way*math.atan2(_cross(v,w),_dot(v,w))
            corners.append((hard,0.,r[3]) if hard > .1 else (0,0,None))
        # Neighbouring small arcs are one end.
        n,start = len(corners),next((i for i,c in enumerate(corners) if c is None),0)
        run = []
        for k in range(1,n+1):
            c = corners[(start+k)%n]
            if c is not None:
                run.append(c)
                continue
            total = sum(c[0] for c in run)
            if total > .1:
                rho = min((c[1] for c in run if c[0] > .1),default=TIP)
                reach = (TIP-rho)*(1/max(math.cos(min(total,3.1)/2),.02)-1)
                if reach > .21:
                    x,y = max(run,key=lambda c:c[0])[2]
                    found.append(f"{op}{index} ends in a point {reach:.2f} long at {x:.2f},{y:.2f}")
            run = []
    return found


# The arms of a mark in a corner, from end to end of the pen's path.
BADGES = {"plus": 3, "cross": 3.5}


def badges(name, drawing):
    """A plus or a cross whose arms are too short to leave white between them is a blot at 12 px."""
    small = []
    for solid in ("parts", "solid"):
        lines = [pts for op,_,_,pts in drawing.get(solid) or () if op in "LG" and len(pts)==2]
        for a, b in combinations(lines, 2):
            if math.dist(*[[(p[i]+q[i])/2 for i in (0,1)] for p,q in (a,b)]) > .02:
                continue
            kind = "cross" if all(abs(p[0]-q[0])>.02 and abs(p[1]-q[1])>.02 for p,q in (a,b)) else "plus"
            reach = max(max(abs(p[i]-q[i]) for i in (0,1)) for p,q in (a,b))
            if reach < BADGES[kind]-.02:
                small.append(f"a {kind} with arms of {reach:.2f}, at least {BADGES[kind]:g}")
    return small


def weight(drawing):
    """Every line of an outline is one pen wide, also a line that is drawn as a
    plate. Area and rim give the width of a run with round ends (Steiner), and
    no plate is thinner than they say (Bonnesen): only a suspect is measured."""
    thin, plates = [], []
    for index,(op,_,_,pts) in enumerate(drawing["parts"]):
        if op != "P":
            continue
        loop = [cubic(pts[i:i+4],t/8) for i in range(0,len(pts)-1,3) for t in range(8)]
        edges = list(zip(loop,loop[1:]+loop[:1]))
        around = [shape for shape in plates if within(loop[0],shape) or within(shape[0],loop)]
        plates.append(loop)
        rim, room = sum(math.dist(*e) for e in edges), abs(sum(_cross(*e) for e in edges))/2
        width = (rim-math.sqrt(max(0,rim*rim-4*math.pi*room)))/math.pi
        if around:  # a plate and its hole are a ring where the wall is thin all round
            width = min(max(min(math.dist(p,q) for q in shape) for p in loop) for shape in around)
        elif width < PEN-.1:
            x0,y0,x1,y1 = box(loop)
            grid = [(x0+i/8,y0+j/8) for i in range(int((x1-x0)*8)+2) for j in range(int((y1-y0)*8)+2)]
            width = 2*max((min(segment(p,*e) for e in edges) for p in grid if within(p,loop)),default=0)
        if width < PEN-.1:
            thin.append(f"P{index} is a line of {width:.2f}, the pen draws {PEN:g}")
    return thin


def pokes(drawing):
    """A line that ends in the wall around it stops inside that wall at every pen.
    Its round end is half a pen long, so nearer the edge it comes out as a bump.
    One that meets the wall from outside stops in it too, and is no nub in the white."""
    from icon_draw import Wall  # the wall as it is drawn, which builds on this module
    out = []
    # Filled, a line on the object is a gap, and a gap may run through the edge.
    for runs,ink in ((drawing["parts"],"LGUQA"),(drawing["solid"],"LUA")):
        walls = [Wall(op,side,pts) for op,_,side,pts in runs if op in "VBC"]
        for index,(op,_,_,pts) in enumerate(runs):
            if op not in ink or pts[0] == pts[-1]:
                continue
            crossing = sum(math.dist(p,q) for p,q in zip(pts,pts[1:])) > PEN+1.05  # shorter is a tick across the wall
            for run in (pts,pts[::-1]):
                end,near = run[-1],run[-2]
                for wall in walls:
                    inner = all(within(p,wall.edge) for p in run[:-1])
                    left,goal = wall.deep(end,inner),wall.goal(end,near,inner)
                    if left <= 0:
                        continue
                    if inner:
                        if left < goal-.15:
                            out.append(f"{op}{index} comes {goal-left:.2f} through its frame at {end[0]:.1f},{end[1]:.1f}")
                        continue
                    run_in = math.dist(near,end)*sum(within((near[0]+(end[0]-near[0])*k/32,near[1]+(end[1]-near[1])*k/32),wall.edge) for k in range(32))/32
                    if crossing and not within(near,wall.edge) and goal+.15 < left < PEN+1 and run_in < 1.5*left+.3:
                        out.append(f"{op}{index} looks {left-goal:.2f} out on the inside of the wall at {end[0]:.1f},{end[1]:.1f}")
    return out


def clash(drawing):
    """Two plates that partly lie on each other. The overlap is filled even-odd, so it comes out white: join them."""
    out = []
    for runs in (drawing["parts"], drawing.get("solid", ())):
        plates = [(i,part,outline(op,pts)) for i,(op,part,_,pts) in enumerate(runs) if op == "P"]
        for k,(i,part,a) in enumerate(plates):
            for j,other,b in plates[k+1:]:
                if part != other or any(max(p[n] for p in x) <= min(p[n] for p in y) for n in (0,1) for x,y in ((a,b),(b,a))):
                    continue
                deep = [sum(within(p,y) and min(segment(p,u,v) for u,v in zip(y,y[1:]+y[:1])) > .05 for p in x)/len(x) for x,y in ((a,b),(b,a))]
                if any(0 < d < 1 for d in deep):
                    out.append(f"P{i} and P{j} lie on each other in part")
    return out


def specks(name, drawing):
    """Dots smaller than the end of a pen: gone at 16 px."""
    small = []
    for index,(op,_,_,pts) in enumerate(drawing["parts"]+list(drawing.get("solid",[]))):
        if op in "BVPCK":
            size = max(max(axis)-min(axis) for axis in zip(*outline(op,pts)))
            if size < PEN-.02:
                small.append(f"{op}{index} is a dot of {size:.2f}, at least {PEN:g}")
    return small
