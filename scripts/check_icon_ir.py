"""Fast data, reproducibility and evaluator checks. Does not build a consumer."""
import argparse
import csv
import re
from collections import Counter
from pathlib import Path

import icon_quality

import gen_invar_icons as icons

LIMIT_BYTES = 65536
LIMIT_POINTS = 6144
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
    allowed = {"0.0","0.1","0.10","0.17","0.26","0.5","1.0","2.0","2.25",
               "3.0","12.0","13.5","14.0","256.0","1920.0","3.141592653589793"}
    for number in sorted(set(re.findall(r'\b\d+\.\d+\b',draw))-allowed):
        yield "coordinate in evaluator: " + number
    match = re.search(r'enum InvarPrimitive\s*\{([^}]*)}',code)
    if not match or tuple(re.findall(r'\w+',match[1])) != icons.PRIMITIVES:
        yield "primitive alphabet"


def shadowed_actions(source):
    """Read the literal patterns on the left of each motion dispatch arm."""
    for name in ("icon_motion", "icon_target"):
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


def inputs():
    points = sum(len(points) for g in icons.masters().values() for *_,points in g["parts"])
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
    errors.extend(shadowed_actions((SRC.parents[1]/"desktop_tokens/src/icon_motion.pion").read_text()))
    if args.strict:
        errors.extend(r["name"]+": "+r["details"] for r in records if r["violations"])
    if errors:
        raise SystemExit("check_icon_ir: "+", ".join(errors))
    print(f"check_icon_ir: {len(data.encode())}/{LIMIT_BYTES} bytes, {points}/{LIMIT_POINTS} points")
