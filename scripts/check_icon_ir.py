"""Fast data, reproducibility and evaluator checks. Does not build a consumer."""
import argparse
import csv
import re
from collections import Counter
from pathlib import Path

import icon_quality

import gen_invar_icons as icons

# Totals for the whole catalog, raised when it grew to 765 drawings and the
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


def shadowed_actions(source):
    """Read the literal patterns on the left of each motion dispatch arm."""
    for name in ("icon_motion", "icon_target", "icon_gesture"):
        header = f"pub fn {name}("
        if header not in source:
            continue
        body = source.split(header, 1)[1].split("\n}", 1)[0]
        body = re.sub(r"//[^\n]*", "", body)
        dispatch = re.search(r"\bmatch\s+name\s*\{", body)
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
                if value in seen or "_" in seen:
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
    return {name: word for names,word in re.findall(r'((?:"[^"]+"\s*\|?\s*)+)=>\s*(\w+)',table) for name in re.findall(r'"([^"]+)"',names)}


def loose_hinges(gesture, masters):
    """What rocks turns about one point. Two hinges tear the object apart, and a
    gesture of the marks needs marks to move."""
    for name,word in gestures(gesture).items():
        if name not in masters:
            continue
        drawing = masters[name]
        count = 1+max(part for _,part,*_ in drawing["parts"])
        if word == "Rock" and len(set(map(tuple,drawing["pivots"]))) > 1:
            yield f"{name}: rocks about {len(set(map(tuple,drawing['pivots'])))} hinges"
        if word in ("Nudge","Apart","Bounce","Pulse","Blink","Sweep") and count == 1:
            yield f"{name}: {word} has no mark of its own to move"
        elif word == "Pulse":
            yield from (f"{name}: {e}" for e in icon_quality.swells(drawing))


def inputs():
    points = sum(len(points) for g in icons.masters().values() for *_,points in g["parts"]+g["solid"])
    return (SRC/"data_invar.pion").read_text(), (SRC/"invar.pion").read_text(), points


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--report", type=Path, help="write per-master construction findings outside the checkout")
    parser.add_argument("--strict", action="store_true", help="reject all pending construction findings")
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
    tokens = SRC.parents[1]/"desktop_tokens/src"
    errors.extend(shadowed_actions("\n".join((tokens/f"{f}.pion").read_text() for f in ("icon_motion","icon_gesture"))))
    errors.extend(stray_gestures(*((tokens/f"{f}.pion").read_text() for f in ("icon_motion","icon_gesture")),icons.names()))
    errors.extend(loose_hinges((tokens/"icon_gesture.pion").read_text(),icons.masters()))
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
    if errors:
        raise SystemExit("check_icon_ir: "+", ".join(errors))
    print(f"check_icon_ir: {len(data.encode())}/{LIMIT_BYTES} bytes, {points}/{LIMIT_POINTS} points")
