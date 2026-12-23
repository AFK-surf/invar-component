"""Fast data, reproducibility and evaluator checks. Does not build a consumer."""
import argparse
import csv
import re
import subprocess
from collections import Counter
from pathlib import Path

import icon_catalog
import icon_draw
import icon_geom
import icon_quality

import gen_invar_icons as icons

# Totals for the whole catalog, raised when it grew to 768 drawings and the
# everyday ones were cut as plates. The first 288 average 22 points a drawing;
# the rest 150, because both variants carry every corner as a real arc and the
# outline of an object is never its solid.
LIMIT_BYTES = 380928
LIMIT_POINTS = 71680
SRC = icons.ROOT / "packages/desktop_icon_pack/src"


def issues(source, engine, points):
    if len(source.encode()) > LIMIT_BYTES:
        yield "source budget"
    if points > LIMIT_POINTS:
        yield "rail budget"
    if source != icons.source():
        yield "stale drawing stream"
    code = re.sub(r"//[^\n]*", "", engine)
    # IDs may locate a record or request the fallback, never select geometry.
    if re.search(r'(^\s*(?!import\b).*?"|\b(?:flags?|mode)\b|\b(?:match|if)\s+(?:id|slot)\s*(?:==|!=|\{))',
                 code, re.M):
        yield "drawing dispatch"
    if re.search(r'\b(?:invar_table_\d+|Ref|Signal)\b|\[\s*-?\d+\.\d+\s*,\s*-?\d+\.\d+\s*,',code):
        yield "embedded geometry"
    # Keep the hot loop limited to dimensionless geometry and grid/codec constants.
    draw = code.split("pub fn invar_draw(",1)[-1]
    allowed = {"0.0","0.1","0.10","0.17","0.25","0.5","1.0","2.0","2.25",
               "3.0","12.0","13.5","14.0","256.0","1920.0","3.141592653589793"}
    for number in sorted(set(re.findall(r'\b\d+\.\d+\b',draw))-allowed):
        yield "coordinate in evaluator: " + number
    match = re.search(r'enum InvarPrimitive\s*\{([^}]*)}',code)
    if not match or tuple(re.findall(r'\w+',match[1])) != icons.PRIMITIVES:
        yield "primitive alphabet"


def listed(browsing, before=None, catalog=icons.CATALOG):
    """`before` is the list of the branch this one goes into. What was there then may be asked for by name."""
    if browsing != icons.browsing():
        yield "stale list, run scripts/gen_invar_icons.py"
    for name in icon_catalog.unsaid(catalog):
        yield f"{name}: give it at least {icon_catalog.WORDS_LEAST} search words"
    for name in icon_catalog.gone(catalog, before or []):
        yield f"{name}: a public name is never taken out or renamed, give it search words instead"


def list_at(base):
    """The list as it was where this branch left `base`. Nothing if there was none yet."""
    git = lambda *a: subprocess.run(["git", *a], cwd=icons.ROOT, capture_output=True, text=True)
    fork = git("merge-base", base, "HEAD")
    if fork.returncode:
        raise SystemExit(f"check_icon_ir: no common commit with {base}: {fork.stderr.strip()}")
    old = git("show", f"{fork.stdout.strip()}:scripts/{icon_catalog.LIST.name}")
    return icon_catalog.read(old.stdout).icons if old.returncode == 0 else []


def shadowed_actions(source):
    """Read the literal patterns on the left of each motion dispatch arm."""
    for name in ("icon_motion", "icon_target", "icon_gesture"):
        header = f"pub fn {name}("
        if header not in source:
            continue
        body = source.split(header, 1)[1].split("\n}", 1)[0]
        body = re.sub(r"//[^\n]*", "", body)
        dispatch = re.search(r"\bmatch\s+(name|icon_outlined\(name\))\s*\{", body)
        if not dispatch:
            yield f"{name}: missing literal dispatch"
            continue
        # Ignore inner matches (for example the shackle’s optional master).
        depth = 1
        arms = []
        for line in body[dispatch.end():].splitlines():
            if depth == 1:
                arms.append(line)
            depth += line.count("{") - line.count("}")
            if not depth:
                break
        body = "\n".join(arms)
        seen = set()
        for pattern in re.findall(r'(?:^|;)[ \t]*((?:"[^"]+"|_)(?:\s*\|\s*"[^"]+")*)\s*=>', body, re.M):
            for key in re.findall(r'"([^"]+)"|(_)', pattern):
                value = key[0] or key[1]
                # A solid sister answers with the word of its outline.
                if value in seen or "_" in seen or value.endswith("-filled") and dispatch[1] != "name":
                    yield f"{name}: unreachable action {value}"
                seen.add(value)


def stray_gestures(motion, gesture, catalog):
    """A gesture must name a real icon, and one without a scene of its own."""
    literal = lambda text, name: set(re.findall(r'"([^"]+)"', text.split(f"pub fn {name}(",1)[1].split("\n}",1)[0]))
    scenes, named = literal(motion,"icon_motion"), literal(gesture,"icon_gesture")
    for name in sorted(named-set(catalog)):
        yield f"icon_gesture: no icon called {name}"
    for name in sorted(named&scenes):
        yield f"icon_gesture: {name} already has a scene"


def gestures(gesture):
    """Which gesture each icon names."""
    table = gesture.split("pub fn icon_gesture(",1)[1].split("\n}",1)[0]
    # What floats without rolling has no hinge to speak of: it only goes up and down.
    table = re.sub(r"Float\(([^)]*),\s*0(?:\.0)?\)", "Drift", table)
    return {name: word for names,word in re.findall(r'((?:"[^"]+"\s*\|?\s*)+)=>\s*(\w+)',table) for name in re.findall(r'"([^"]+)"',names)}


# How many parts an act needs before it has anything to move against the rest.
PARTS = {"Apart": 2, "Pass": 2, "Gape": 2, "Mark": 2, "Snip": 2, "Catch": 2, "Round": 2, "Globe": 4, "Knobs": 6, "Fold": 2, "Slosh": 2, "Breathe": 2, "Widen": 2, "Press": 2, "Scan": 2, "Signal": 3, "Twirl": 3, "Banks": 3}
# Acts of marks one after the other: only these ask whether part zero is a frame.
STAGGERED = {"Twinkle", "Emit", "Write", "Rise", "Grow", "Flow", "Shake", "Spray"}
# What swings or tilts does it about a point that is written down. The middle of the box is nobody's hinge.
HINGED = {"Talk", "Rock", "Slosh", "Sway", "Ring", "Dangle", "Tap", "Lid", "Strike", "Open", "Widen"}


def pen_lines(drawing, part):
    """The lines a part is drawn with at the usual pen. The renderer stretches a frame with round corners back to the
    reach of its points, so the points alone do not say whether a wheel lies on itself after a turn."""
    for op,q,side,pts in drawing["parts"]:
        if q == part:
            frame = icon_draw.wall(op,side,pts,icon_draw.PEN)
            yield frame+frame[:1] if frame else icon_quality.trace(op,pts)


def loose_hinges(gesture, masters):
    """What rocks turns about one point. Two hinges tear the object apart, and an
    act of the marks needs marks to move."""
    words = gestures(gesture)
    turns = {name: angle for names,angle in re.findall(r'((?:"[^"]+"\s*\|?\s*)+)=>\s*Spin\(([-0-9.]+)\)',gesture) for name in re.findall(r'"([^"]+)"',names)}
    for name,word in words.items():
        if name not in masters:
            continue
        drawing = masters[name]
        count = 1+max(part for _,part,*_ in drawing["parts"])
        if word in ("Rock","Sway","Ring","Rattle","Float") and len(set(map(tuple,drawing["pivots"]))) > 1:
            yield f"{name}: {word} about {len(set(map(tuple,drawing['pivots'])))} hinges"
        if count < PARTS.get(word,1):
            yield f"{name}: {word} needs {PARTS[word]} parts, not {count}"
        elif word in HINGED and not drawing["pivots"]:
            yield f"{name}: {word} without a hinge"
        elif word in ("Twist","Spin"):
            # What turns back onto itself must lie on itself.
            angle = 90.0 if word == "Twist" else float(turns[name])
            for part in range(1 if count > 1 else 0,count):
                off,miss = icon_geom.wheel(pen_lines(drawing,part),(drawing["pivots"] or [(8,8)]*count)[part],angle)
                if miss > .1:
                    yield f"{name}: turned by {angle:g} it is {miss:.2f} beside itself"
                elif off > .02 and angle % 360:
                    yield f"{name}: its hinge is {off:.2f} beside the middle of what turns"
        elif word == "Pulse":
            yield from (f"{name}: {e}" for e in icon_quality.swells(drawing))
    if "pub fn icon_framed(" not in gesture:
        return
    framed = re.findall(r'"([^"]+)"',gesture.split("pub fn icon_framed(",1)[1].split("=> true",1)[0])
    for name in framed:
        if words.get(name) not in STAGGERED:
            yield f"{name}: a frame for {words.get(name,'Rest')}, which does not ask for one"
        elif name in masters and max(part for _,part,*_ in masters[name]["parts"]) == 0:
            yield f"{name}: a frame with nothing in it"


def orbits(motion, masters):
    """The marks of running work go round for as long as it runs: `IconTrack::pose` turns the whole of one, or one part."""
    pose = motion.split("pub fn IconTrack::pose(",1)[-1].split("\n}",1)[0]
    turned = re.findall(r'((?:"[^"]+"\s*\|?\s*)+)(?:if i==(\d+)\s*)?=>\s*icon_pose\(angle=',pose)
    if not turned:
        yield "icon_motion: no mark goes round, or its pose is written differently"
    for names,part in turned:
        for name in re.findall(r'"([^"]+)"',names):
            yield from (f"{name}: goes round: {e}" for e in icon_quality.orbit(masters[name],[int(part)] if part else None))


def inputs():
    points = sum(len(points) for g in icons.masters().values() for *_,points in g["parts"]+g["solid"])
    return (SRC/"data_invar.pion").read_text(), (SRC/"invar.pion").read_text(), points


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--report", type=Path, help="write per-master construction findings outside the checkout")
    parser.add_argument("--strict", action="store_true", help="reject all pending construction findings")
    parser.add_argument("--commits", metavar="BASE", help="also reject names that BASE has and the list has not")
    args = parser.parse_args()
    records = [icon_quality.construction(name, g) for name,g in icons.masters().items()]
    print("Construction", dict(Counter(r["category"] for r in records)))
    if args.report:
        if icons.ROOT in args.report.resolve().parents:
            parser.error("write reports outside the checkout")
        with args.report.open("w", newline="") as f:
            table = csv.DictWriter(f, fieldnames=records[0].keys())
            table.writeheader()
            table.writerows(records)
    data, engine, points = inputs()
    errors=list(issues(data,engine,points))
    errors.extend(listed((SRC/"data_invar_list.pion").read_text(),list_at(args.commits) if args.commits else None))
    tokens = SRC.parents[1]/"desktop_tokens/src"
    errors.extend(shadowed_actions("\n".join((tokens/f"{f}.pion").read_text() for f in ("icon_motion","icon_gesture"))))
    errors.extend(stray_gestures(*((tokens/f"{f}.pion").read_text() for f in ("icon_motion","icon_gesture")),icons.names()))
    errors.extend(loose_hinges((tokens/"icon_gesture.pion").read_text(),icons.masters()))
    errors.extend(orbits((tokens/"icon_motion.pion").read_text(),icons.masters()))
    if args.strict:
        errors.extend(r["name"]+": "+r["details"] for r in records if r["violations"])
        for name,g in icons.masters().items():
            errors.extend(f"{name}: craft: {e}" for e in icon_quality.craft(name,g))
            errors.extend(f"{name}: cut: {e}" for e in icon_quality.cut(name,g))
            errors.extend(f"{name}: air: {e}" for e in icon_quality.air(g))
            errors.extend(f"{name}: stand: {e}" for e in icon_quality.stand(g))
            errors.extend(f"{name}: seam: {e}" for e in icon_quality.seam(g))
            errors.extend(f"{name}: tips: {e}" for e in icon_quality.tips(g))
            errors.extend(f"{name}: specks: {e}" for e in icon_quality.specks(name,g))
            errors.extend(f"{name}: badges: {e}" for e in icon_quality.badges(name,g))
            errors.extend(f"{name}: weight: {e}" for e in icon_quality.weight(g))
            errors.extend(f"{name}: pokes: {e}" for e in icon_quality.pokes(g))
            errors.extend(f"{name}: clash: {e}" for e in icon_quality.clash(g))
            errors.extend(f"{name}: slab: {e}" for e in icon_quality.slab(name,g))
            errors.extend(f"{name}: stature: {e}" for e in icon_quality.stature(name,g))
            errors.extend(f"{name}: strike: {e}" for e in icon_quality.struck(g))
            errors.extend(f"{name}: pen: {e}" for e in icon_quality.thicker(g))
            errors.extend(f"{name}: arrow: {e}" for e in icon_quality.heads(g))
    if errors:
        raise SystemExit("check_icon_ir: "+", ".join(errors))
    print(f"check_icon_ir: {len(data.encode())}/{LIMIT_BYTES} bytes, {points}/{LIMIT_POINTS} points")
