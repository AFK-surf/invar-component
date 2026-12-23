"""Offline verification of contours and native pictures from desktop_shots.

Needs numpy, OpenCV and shapely. All lengths below use a 16-unit em.
"""
from collections import Counter, defaultdict
import csv
from statistics import mean
from pathlib import Path

import cv2 as cv
import numpy as np
from shapely import LineString, Point, Polygon
from shapely.ops import polygonize, unary_union

import gen_invar_icons as gen
import icon_quality as quality
from itertools import combinations

cv.setNumThreads(1)
BARE = {n for n,g in gen.masters().items() if g["family"] in {"arrow","chevron","cross","tick","diagonal"}}
CORNERS = ["R0Sharp", "R0Round", "R1", "R2", "R3"]
STROKES = [2., 1.5, 1.]
LEVEL = [0., 0., .10, .17, .25]
SS = 24


class Contours(list):
    winding = False


def load_paths(path):
    paths = defaultdict(lambda: defaultdict(Contours))
    with open(path) as f:
        for fields in csv.reader(f):
            if not fields or fields[0] not in ("path","winding"):
                continue
            _, name, size, slot, layer, stroke, closed, *values = fields
            factor = 16 / int(size)
            points = np.array(values, float).reshape(-1, 2) * (factor / 65536)
            runs = paths[name, int(size), int(slot)][int(layer), float(stroke)*factor]
            runs.winding = fields[0] == "winding"
            runs.append(
                (points, closed == "true"))
    return paths


def region(runs):
    if not runs.winding:
        area = Polygon()
        for points, _ in runs:
            area = area.symmetric_difference(Polygon(points).buffer(0))
        # A seam is cut flush with the plate's edge. Exact arithmetic leaves a
        # crumb of no width along it, which is not ink.
        return area.buffer(-1e-4,join_style=2).buffer(1e-4,join_style=2)
    # Split self-crossings into faces. A horizontal ray through an interior
    # witness point counts upward and downward crossings with opposite signs.
    edges = [np.vstack([p,p[0]]) for p,_ in runs]
    def inside(face):
        point = face.representative_point()
        x,y = point.x, point.y
        winding = 0
        for edge in edges:
            a,b = edge[:-1],edge[1:]
            cross = (b[:,0]-a[:,0])*(y-a[:,1])-(x-a[:,0])*(b[:,1]-a[:,1])
            winding += np.count_nonzero((a[:,1]<=y) & (y<b[:,1]) & (cross>0))
            winding -= np.count_nonzero((b[:,1]<=y) & (y<a[:,1]) & (cross<0))
        return winding != 0
    faces = polygonize(unary_union([LineString(e) for e in edges]))
    return unary_union([face for face in faces if inside(face)])


def shape(layers):
    parts, strokes, holes = [], [], []
    for (_, width), runs in layers.items():
        if width:
            for pts, closed in runs:
                line = LineString(np.vstack([pts, pts[0]]) if closed else pts)
                rail = line.buffer(width/2)
                strokes.append(rail)
                parts.append(rail)
        else:
            area = region(runs)
            # The renderer can partition a counter into non-overlapping
            # trapezoids. Measure the reconstructed hole, never its slabs.
            for polygon in getattr(area,"geoms",[area]):
                holes.extend(Polygon(ring) for ring in polygon.interiors)
            if not area.is_empty:
                parts.append(area)
    return unary_union(parts), strokes, holes


def mask(area):
    image = np.zeros((18*SS, 18*SS), np.uint8)
    for poly in getattr(area, "geoms", [area]):
        if not isinstance(poly, Polygon) or poly.is_empty:
            continue
        contours = [np.rint((np.asarray(r.coords)+1)*SS).astype(np.int32)
                    for r in [poly.exterior, *poly.interiors]]
        cv.fillPoly(image, contours, 1)
    return image


def ridge(binary):
    # Local maxima normal to a stroke or to a channel between two strokes.
    # Exclude convex tips and ends by requiring support on opposite sides.
    y0,x0=0,0
    if not binary[0,0]:
        x0,y0,w,h=cv.boundingRect(binary)
        x0=max(0,x0-2)
        y0=max(0,y0-2)
        binary=binary[y0:y0+h+4,x0:x0+w+4]
    d = cv.distanceTransform(binary, cv.DIST_L2, cv.DIST_MASK_PRECISE)
    # A channel has opposing boundary normals. The diagonal bisector
    # of a corner cannot measure the distance between separate rails.
    gx = cv.Sobel(d,cv.CV_32F,1,0,ksize=3,scale=.125)
    gy = cv.Sobel(d,cv.CV_32F,0,1,ksize=3,scale=.125)
    good = (gx*gx+gy*gy < .4) & (d>=1.5)
    y,x = np.nonzero(good)
    keep = np.zeros(len(x),bool)
    for dy,dx in [(0,1),(1,0),(1,1),(1,-1)]:
        a=(np.clip(y-dy,0,d.shape[0]-1),np.clip(x-dx,0,d.shape[1]-1))
        b=(np.clip(y+dy,0,d.shape[0]-1),np.clip(x+dx,0,d.shape[1]-1))
        peak=(d[y,x]>=d[a]) & (d[y,x]>=d[b])
        # Sample the two slopes, never the ambiguous centre of a plateau.
        a=(np.clip(y-2*dy,0,d.shape[0]-1),np.clip(x-2*dx,0,d.shape[1]-1))
        b=(np.clip(y+2*dy,0,d.shape[0]-1),np.clip(x+2*dx,0,d.shape[1]-1))
        dot=gx[a]*gx[b]+gy[a]*gy[b]
        keep |= peak & (dot < -.94)
    y,x=y[keep],x[keep]
    # Foreground includes its boundary in fillPoly. The complementary
    # background excludes it, so measure to the boundary pixel centre.
    adjustment = 0 if binary[0,0] else 1
    return y+y0,x+x0,(2*d[y,x]-adjustment)/SS


def profile(parts):
    widths = []
    for part in parts:
        if part.is_empty:
            continue
        _,_,w = ridge(mask(part))
        widths.extend(w)
    return tuple(np.percentile(widths, [10,50])) if widths else (None,None)


def channel(rx,ry,clear,tile,size):
    gap = float(np.percentile(clear,2)) if len(clear) else None
    alpha = alpha_first = cx = cy = None
    if len(clear):
        # Choose the middle of a flat channel, not the cap of the stroke.
        # Keep the original scan-order value as a diagnostic. The location
        # depends only on geometry, never on the Metal pixel values.
        distance = abs(clear-gap)
        tied = np.flatnonzero(distance == distance.min())
        xs,ys = rx[tied],ry[tied]
        def coverage(i):
            px,py = [int(14+(v[i]/SS-9)*size/16) for v in (xs,ys)]
            return float(tile[py,px]/255)
        alpha_first = coverage(0)
        # Preserve scan order across distinct gaps at the same width.
        # For a straight run all samples lie on the same ridge.
        end = 1
        while end<len(xs) and max(abs(xs[end]-xs[end-1]), abs(ys[end]-ys[end-1]))<=1:
            end += 1
        alpha = coverage(end//2)
        cx,cy = (float(v[end//2]/SS-1) for v in (xs,ys))
    # Return the exact design-space witness for reproducing a failed channel.
    return gap,alpha,alpha_first,cx,cy


def pieces(layers):
    """Separate painted primitives, after cuts and stroke expansion."""
    for (_, width), runs in layers.items():
        area, strokes, _ = shape({(0,width):runs})
        if width:
            yield from strokes
        else:
            yield from getattr(area, "geoms", [area])


def contacts(name, layers, ink, parts):
    islands = list(getattr(ink,"geoms",[ink]))
    # A small component must actually contain an authored dot centre.
    centers = [Point(points[0]) for kind,_,_,points in parts if kind in "KDO"]
    # A plate drawn on its own is a mark, however small. Crumbs have no author.
    centers.extend(Polygon(p[::3]).representative_point() for kind,_,_,p in parts if kind == "P")
    # An intentionally cap-only rail is also a dot.
    centers.extend(Point(p[0]) for kind,_,_,p in parts if kind in "GLS"
                   and len(p)==2 and np.linalg.norm(np.subtract(*p))<=1/64)
    dots = {i for i,p in enumerate(islands) if any(p.covers(q) for q in centers)}
    pairs = [(i,j,islands[i].distance(islands[j])) for i,j in combinations(range(len(islands)),2)]
    errors = quality.contact_errors(name,[p.area for p in islands],dots,pairs)
    distances = [d for i,j,d in pairs]
    # Secondary marks must not mask a detached lid or a severed rail.
    runs = list(pieces(layers))
    if name in {"archive","status-archive","printer"} and len(runs)>=2:
        a,b = sorted(runs, key=lambda p:p.convex_hull.area, reverse=True)[:2]
        if not a.intersects(b):
            errors.append(f"body separation {a.distance(b):.3f}")
    return len(islands),min(distances,default=None),"; ".join(errors)


def joint_samples(name, layers, ink, x, y, widths, stroke):
    """Only discard the taper between two surfaces which already meet.

    A real counter or a separate rail near a junction remains measurable.
    Even at a crossing both sides of the sample must be incident on the
    measured joint, not merely within the bounding box of the same glyph.
    """
    skip = np.zeros(len(x),bool)
    if name not in quality.JOINTS or stroke!=2:
        return skip
    surfaces = list(pieces(layers))
    holes = [Polygon(h) for island in getattr(ink,"geoms",[ink]) for h in island.interiors]
    joints = [(a,b,a.intersection(b)) for a,b in combinations(surfaces,2) if a.intersects(b)]
    for i in np.flatnonzero(widths < stroke/2):
        q = Point(x[i]/SS-1,y[i]/SS-1)
        if any(h.covers(q) for h in holes):
            continue
        radius = widths[i]/2 + 2/SS
        for a,b,node in joints:
            if node.distance(q)>stroke or max(a.distance(q),b.distance(q))>radius:
                continue
            if not any(p is not a and p is not b and p.distance(q)<=radius for p in surfaces):
                skip[i]=True
                break
    return skip


def sample(paths, key, master, tile):
    name, size, j = key
    s, c = STROKES[j//10], j%10//2
    filled = j%2 == 1
    master = dict(master,parts=[r for r in master["parts"] if r[1] not in master["hidden"]])
    family = master["family"]
    bare = name in BARE
    closed = any(t in "BCMVF" for t,*_ in master["parts"])
    is_solid = filled and closed
    kind = "bare" if bare else "solid" if is_solid else "line" if not closed else "outline"
    # Disconnected rays, tracks and broken frames enclose intentional air
    # between separate silhouettes. Report density against the same raw hull.
    composite = (any(t in "JXZ" for t,*_ in master["parts"]) or name in {
        "sun","layers","sliders","square-plus","compose","sparkles","git-branch","bell-off",
        "user","user-plus","users","team","loader","status-waiting","backlog","scissors",
        "network","workflow","git-pull-request","git-pr","git-merge","branch-plus","git-commit",
        "chart-bar","kanban","priority-high","priority-medium","priority-low","align-horizontal",
        "align-vertical","more","more-vertical","more-horizontal","grip-vertical","list","timeline",
        "doc-checklist","doc-checklist-rtl","doc-list-ordered","doc-list-ordered-rtl","doc-indent","doc-outdent","code","code-xml","brackets",
        "braces","variable","volume","volume-low","volume-high","airdrop","headphones","music",
        "sparkle-wand","fast-forward","rewind","wifi","diff","maximize","minimize","mic"})
    if composite:
        kind = "composite-" + kind
    shape_ink, strokes, holes = shape(paths[key])
    if shape_ink.is_empty:
        raise ValueError(key)
    dx = master["dx"] * .5 if filled else 0  # Balanced, like the native audit
    x,y,u,v = shape_ink.bounds
    span = max(u-x,v-y)
    offset = max(abs((x+u)/2-8-dx), abs((y+v)/2-8))
    goal = 13.5 if family=="square" and c<3 else max(np.ptp(master["parts"][0][-1],axis=0)) if family=="triangle" else 14
    bounds_ok = (9.5-1e-4<=span<=10.5+1e-4 if bare else abs(span-goal)<=.25)
    hull = shape_ink.convex_hull
    density = shape_ink.area/hull.area
    scale = s/1.5
    low, high = (.58,1) if is_solid else (.36*scale, min(1,.65*scale))
    linear_high = high
    rim = symbols = theoretical_high = None
    if family=="triangle" and not filled and s!=1.5:
        # The area of an inward parallel frame is P*s - sum(cot(A/2))*s²
        # until an edge collapses. A mitered offset also handles concave folds.
        _, _, _, outline = master["parts"][0]
        outer = Polygon(outline)
        if c==0:
            rim = outer.area - outer.buffer(-s, join_style="mitre",mitre_limit=4).area
        else:
            # For rounded corners Steiner's perimeter bound uses the
            # actual projected boundary, including any concave tail fold.
            rim = s*(hull.length+outer.length-outer.convex_hull.length)-np.pi*s*s
        symbols = 0.
        for op, _, _, pts in master["parts"][1:]:
            if op in ("G","I"):
                if op=="I": pts=pts[:2]
                symbols += LineString(pts).buffer(s/2,cap_style="square" if c==0 else "round").area
            elif op in ("K","O"):
                symbols += np.pi*pts[1][0]**2
        theoretical_high = min(1.,(rim+symbols)/hull.area)
        high = theoretical_high
    # Sharp strokes have already been converted to rings by the renderer.
    if c==0:
        # A filled shape emitted before the expanded strokes contains the
        # solid shells and independent dots. Neither is an expanded stroke.
        painted = is_solid or any(t in "PDKO" for t,*_ in master["parts"])
        for (layer,width), runs in paths[key].items():
            if layer==0 and painted:
                continue
            if not width:
                outline = region(runs)
                if not is_solid or outline.area < hull.area/2:
                    strokes.append(outline)
    # The first two rings of a batched winding mask are the frame.
    # Preserve the width measurement even when there is no stroke draw call.
    if not filled and not strokes and gen.dotted_frame(master["parts"]):
        for runs in paths[key].values():
            if runs.winding and len(runs)>=2:
                strokes.append(Polygon(runs[0][0],[runs[1][0]]))
    p10, median = profile(strokes)
    hero = j == 18
    count = separation = None
    contact = g1 = ""
    if hero:
        count,separation,contact = contacts(name,paths[key],shape_ink,master["parts"])
        rails = [run for (_,w),runs in paths[key].items() if w for run in runs]
        g1 = "; ".join(quality.continuity(name,rails))
    glyph = mask(shape_ink)
    ry,rx,clear = ridge(1-glyph)
    inside = mask(hull)[ry,rx].astype(bool)
    rx,ry,clear=rx[inside],ry[inside],clear[inside]
    gap,alpha,alpha_first,raw_x,raw_y = channel(rx,ry,clear,tile,size)
    # Rule 6 applies only to ridges inside a measured counter. A narrow
    # exterior channel on the same mark must still fail the usual check.
    keep = np.ones(len(clear),dtype=bool)
    if is_solid and holes and len(clear):
        for hole in holes:
            hit = mask(hole)[ry,rx] != 0
            if hit.any():
                width = profile([hole])[1]
                if width is not None and abs(width-s)<=.25:
                    keep[hit]=False
    counter_samples = int((~keep).sum())
    joints = joint_samples(name,paths[key],shape_ink,rx,ry,clear,s) if not filled else np.zeros(len(clear),bool)
    keep &= ~joints
    adjusted,coverage,gap_x,gap_y = gap,alpha,raw_x,raw_y
    if not keep.all():
        adjusted,coverage,_,gap_x,gap_y=channel(rx[keep],ry[keep],clear[keep],tile,size)
    cut = profile(holes)[1] if is_solid and any(t in "GQ" for t,*_ in master["parts"]) else None
    # The broken frame and its badge must be entirely disconnected.
    badge_gap = None
    if name=="square-plus":
        components = list(getattr(shape_ink,"geoms",[shape_ink]))
        badge_gap = components[0].distance(components[1]) if len(components)==2 else 0.
    # Compare only like constructions at the same corner, stroke and fill.
    # Two unconnected bars, for example, do not share a class with a
    # container and lid. Aliases never give a design extra votes.
    parts = master["parts"]
    # Separate arcs, rounded containers, dots and line constructions. An
    # organic shell and an empty rectangle need not carry equal ink.
    topology = ("".join(sorted(t for t,*_ in parts)),len({p[1] for p in parts}),
                sum(len(run) for _,_,_,run in parts))
    cohort = "-".join(map(str,(family,kind,*topology)))
    if name.startswith("doc-"):
        cohort = "type-"+cohort
    edge = min(x,y,16-u,16-v)
    raw_gap = gap is None or gap>=max(.75,s*.5) and round(alpha*255)<=128
    return dict(base=name, size=size, slot=j, corner=CORNERS[c], stroke=s,
                fill="Filled" if filled else "Outlined", family=family, group=kind,
                cohort=cohort,badge_gap=badge_gap,x=x,y=y,u=u,v=v,span=span,edge=edge,offset=offset,optical_dx=dx,
                ink=shape_ink.area,hull=hull.area,density=density,low=low,high=high,linear_high=linear_high,
                linear_pass=low<=density<=linear_high+1e-6,frame_area=rim,
                symbol_area=symbols,geometric_high=theoretical_high,
                p10=p10,median=median,clearance_p2=gap,alpha_1x=alpha,alpha_scan_first=alpha_first,cut=cut,
                outer_ratio=LEVEL[c],cap=s/2 if c else 0,
                frame_ok=bounds_ok and edge>=.75-1e-4,
                width_ok=median is None or abs(median-s)<=.1 and p10>=.9*s,
                gap_exemption="",gap_raw_pass=raw_gap,negative_samples=counter_samples,
                joint_samples=int(joints.sum()),hero=hero,components=count,min_separation=separation,
                connection_error=contact,g1_error=g1,contact_ok=not contact,g1_ok=not g1,
                remaining_p2=adjusted,remaining_alpha=coverage,raw_gap_x=raw_x,raw_gap_y=raw_y,
                gap_x=gap_x,gap_y=gap_y,
                gap_ok=(raw_gap
                        and (badge_gap is None or badge_gap>=s-1e-4)),
                center_ok=offset<=.2501,ink_ok=bare or composite or low<=density<=high+1e-6,
                corner_ok=(s>0 and all(abs(w-s)<1e-5 for _,w in paths[key] if w)
                           and (c!=0 or not any(w for _,w in paths[key]))),
                cx=shape_ink.centroid.x,cy=shape_ink.centroid.y)


def triage(row, cache, paths, master):
    """Classify geometry by construction and retain every unadjusted result."""
    name,size,slot = row["base"],row["size"],row["slot"]
    ops = {op for op,part,*_ in master["parts"] if part not in master["hidden"]}
    raw = {key[:-3]: value for key,value in row.items() if key.endswith("_ok")}
    row.update({"raw_"+key: value for key,value in raw.items()})
    row["raw_failed"] = " ".join(key for key,value in raw.items() if not value)
    row.update(width_rule="ridge", pair_rule="hull", ink_rule="container",
               frame_rule="ink bounds", pair_uncut_ratio=None, pair_strike_error=None)
    # A disk or solid bar has no centreline. A mixed drawing retains
    # the width test on its actual rails, including any exposed stroke.
    if ops <= set("KDP"):
        row.update(width_rule="solid mark",width_ok=True)
    if row["negative_samples"] or row["joint_samples"]:
        gap = row["remaining_p2"]
        passed = gap is None or (gap>=max(.75,row["stroke"]*.5) and round(row["remaining_alpha"]*255)<=128)
        row.update(gap_ok=passed and (row["badge_gap"] is None or row["badge_gap"]>=row["stroke"]-1e-4),
                   gap_exemption="measured counter" if row["negative_samples"] else "measured joint")
    policy = quality.gap_policy(row["stroke"],row["gap_ok"],row["remaining_alpha"])
    row.update(gap_policy=policy, gap_ok=policy!="block")
    if name in ("stop","status-alert","priority-urgent") and ops <= set("KDP"):
        row.update(ink_rule="solid construction",ink_ok=.58<=row["density"]<=1.0+1e-6)
    if name=="volume-low":
        # The single wave sits close to its speaker. Register the pair
        # within its ten-unit keyline instead of widening their separation.
        contained=(row["edge"]>=.75-1e-4 and abs(row["span"]-10)<=.5)
        row.update(frame_rule="compact speaker",frame_ok=contained,
                   center_ok=contained and row["offset"]<=.2501)
    if name in ("priority-medium","priority-low"):
        # These levels replace the inactive columns by dots on the shared
        # baseline. Reserve the high level's box even when its top is empty.
        frame=cache["priority-high",size,slot]
        registered=all(abs(frame[k]-row[k])<=.1 for k in ("x","u","v"))
        contained=registered and row["y"]>=frame["y"]-.1 and row["edge"]>=.75-1e-4
        row.update(frame_rule="three-column priority scale",
                   center_ok=contained and frame["center_ok"],frame_ok=contained and frame["frame_ok"])
    if name.startswith("doc-"):
        # A letter's counters and whitespace are part of its metrics. Use
        # the corresponding type specimen at the reference size, scaled to
        # the same em, with a separate cohort check on like constructions.
        ref=cache[name,24,slot]
        row.update(ink_rule="type specimen",ink_ok=ref["ink"]>0 and
                   abs(row["ink"]/ref["ink"]-1)<=.01 and row["family_ok"])
    base=name.removesuffix("-off")
    if base!=name and (base,size,slot) in cache and ops.intersection("XZ"):
        j=slot&~1
        a,b=cache[base,size,j],cache[base,size,j+1]
        ratio=b["hull"]/a["hull"]
        # A strike changes the convex hull where it severs the underlying
        # outline. Check the uncut silhouette and the actual terminal stroke.
        def strike(index):
            layers=paths[name,size,index]
            for (_,width),runs in reversed(layers.items()):
                if (width and not runs[-1][1]) or (runs.winding and len(runs[-1][0])==4):
                    return runs[-1][0]
            return None
        left,right=strike(j),strike(j+1)
        err=None
        if left is not None and right is not None and left.shape==right.shape:
            err=float(np.max(np.abs(left-right)))
        if err is not None:
            box=max(abs(a[k]-b[k]-(a["optical_dx"]-b["optical_dx"] if k in "xu" else 0))
                    for k in ("x","y","u","v"))
            row.update(pair_rule="uncut silhouette and strike",pair_uncut_ratio=ratio,
                       pair_strike_error=err,pair_ok=.99<=ratio<=1.01 and box<=.1 and err<=.1
                       and (b["cut"] is None or abs(b["cut"]-b["stroke"])<=.25))


def run(out, save):
    paths = load_paths(out/"paths.csv")
    drawings = gen.masters()
    rows, cache, similar = [], {}, []
    for size in (16,20,24):
        masks = {"1x":{}, "4x":{}}
        for i,label in enumerate(gen.names()):
            if i%11==0:
                def read(kind):
                    return cv.imread(str(out/f"{kind}-{size}-{i//11}.png"),cv.IMREAD_UNCHANGED)
                view = read("view")
                delta = cv.absdiff(view,read("ir"))
                one = 255-read("one")[:,:,0]
            name = label.removesuffix("-filled")
            for j in range(30):
                x,y = j*28,i%11*28
                if j==18 and label==name:
                    for key, image in (("1x",one[y:y+28,x:x+28]),("4x",255-view[4*y:4*y+112,4*x:4*x+112,0])):
                        masks[key][name] = int.from_bytes(np.packbits(image>=128).tobytes(),"little")
                key = name,size,j
                if key not in cache:
                    cache[key] = sample(paths,key,drawings[name],one[y:y+28,x:x+28])
                diff = int(delta[4*y:4*y+112,4*x:4*x+112].max())
                rows.append(dict(name=label,**cache[key],lsb=diff,pixels_ok=diff==0))
        for scale,images in masks.items():
            if set(images)!=set(drawings):
                raise ValueError("Incomplete base-name image set")
            similar.extend(dict(size=size,scale=scale,**hit) for hit in quality.collisions(images))
    quality.classify_collisions(similar)
    with (out/"collisions.csv").open("w",newline="") as stream:
        writer=csv.DictWriter(stream,fieldnames="size scale left right iou identical alias exact_count policy".split())
        writer.writeheader()
        writer.writerows(similar)
    alerts = [r for r in similar if not r["alias"]]
    print("Non-alias collision alerts",len(alerts),"across",
          len({(r["left"],r["right"]) for r in alerts}),"pairs")
    duplicates = defaultdict(list)
    for hit in alerts:
        if hit["policy"]=="block" and hit["size"]==16 and hit["scale"]=="1x":
            a,b=hit["left"],hit["right"]
            duplicates[a].append(b)
            duplicates[b].append(a)
    groups=defaultdict(list)
    for (name,size,j),sample_row in cache.items():
        groups[size,j,sample_row["cohort"]].append(sample_row["density"])
    for row in rows:
        name,size,j = row["base"],row["size"],row["slot"]
        cohort=groups[size,j,row["cohort"]]
        deviation=row["density"]/mean(cohort)-1
        row.update(peers=len(cohort)-1,cohort_delta=deviation,
                   family_ok=name in BARE or abs(deviation)<=.15)
        a,b = cache[name,size,j&~1],cache[name,size,j|1]
        ratio = b["hull"]/a["hull"]
        bbox = max(abs(a[k]-b[k]-(a["optical_dx"]-b["optical_dx"] if k in "xu" else 0))
                   for k in ("x","y","u","v"))
        ok = .99<=ratio<=1.01 and bbox<=.1 and (b["cut"] is None or abs(b["cut"]-b["stroke"])<=.25)
        if name in BARE:
            ok &= abs(a["ink"]-b["ink"])<1e-6
        row.update(pair_ratio=ratio,bbox_error=bbox,pair_ok=ok)
        twins = duplicates[name] if row["hero"] and name==row["name"] else []
        row.update(identical_to=" ".join(twins),distinct_ok=not twins)
        triage(row,cache,paths,drawings[name])
        row.update(quality.review_findings(row))
    save(out/"geometry.csv",rows)
    print("Release blockers",sum(bool(r["blocking"]) for r in rows),
          "advisory rows",sum(bool(r["advisory"]) for r in rows))
    heroes = [r for r in rows if r["hero"] and r["name"]==r["base"]]
    save(out/"hero.csv",heroes)
    print("Hero measurement flags",sum(bool(r["failed"]) for r in heroes),"of",len(heroes))
    s2 = [r for r in rows if r["stroke"]==2 and r["fill"]=="Outlined"]
    save(out/"outlined-s2.csv",s2)
    print("Outlined S2 gap measurements",Counter(r["gap_policy"] for r in s2),
          "all samples above half coverage",sum((r["remaining_alpha"] or 0)>.5 for r in s2))
    with (out/"alpha-boundary.csv").open("w",newline="") as stream:
        writer=csv.DictWriter(stream,fieldnames=list(rows[0]))
        writer.writeheader()
        writer.writerows(r for r in rows if r["alpha_1x"] is not None and round(255*r["alpha_1x"])==128)
    save(out/"geometry-summary.csv",[
        dict(test=k[:-3],raw_failed=sum(not r["raw_"+k[:-3]] for r in rows),passed=sum(bool(r[k]) for r in rows),
             failed=sum(not r[k] for r in rows),total=len(rows))
        for k in rows[0] if k.endswith("_ok")])
    print("Geometry",len(rows),"failures",sum(bool(r["failed"]) for r in rows),
          Counter(k for r in rows for k in r["failed"].split()))
    return rows


if __name__=="__main__":
    import sys
    def write(path,rows):
        with open(path,"w",newline="") as f:
            w=csv.DictWriter(f,rows[0]);w.writeheader();w.writerows(rows)
    measured = run(Path(sys.argv[1]), write)
    if any(row["failed"] for row in measured):
        sys.exit(1)
