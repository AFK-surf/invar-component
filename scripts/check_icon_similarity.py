"""Triage a complete numeric IoU report. Reference artwork remains external."""

import argparse
import csv
import math
from pathlib import Path

import gen_invar_icons as gen
from icon_quality import STRAIGHT


def constrained(name, drawing):
    """Only classify the specified constructions while their rails still match."""
    parts = drawing["parts"]
    ops = "".join(p[0] for p in parts)
    if name in ("status-online", "info") and parts[0][0] == "C":
        center, radius = parts[0][3][:2]
        if tuple(center) == (8,8) and radius[0] == 7:
            if name == "status-online" and ops == "CK" and tuple(parts[1][3][0]) == (8,8):
                return "14-unit ring and concentric status dot"
            if name == "info" and ops == "CKI" and parts[1][3][0][0] == 8 and all(x == 8 for x,_ in parts[2][3]):
                return "14-unit ring with an axial information stem and dot"
    if name=="status-online" and ops=="EK":
        center,radius,arc=parts[0][3]
        if (center==(8,8) and radius==(7,7) and abs(abs(arc[1])-math.tau)<1e-6
                and parts[1][3]==[(8,8),(3.5,0)]):
            return "14-unit circular rail around a concentric 7-unit disk"
    if name == "clock" and ops == "CGGG" and parts[0][3] == [(8,8),(7,0)] and all(math.dist(p,(8,8))<.1 for p in parts[3][3]):
        # Each hand turns about the centre, so each is a line that begins there, and the dot between them stays.
        (center, hour), (axle, minute) = parts[1][3], parts[2][3]
        dx, dy = hour[0]-8, hour[1]-8
        if (tuple(center) == tuple(axle) == (8,8) and minute[0] == 8 and dx > 0 and dy > 0
                and math.hypot(dx,dy) < 8-minute[1] < 7
                and abs(math.atan2(dy,dx)-math.pi/6) < math.radians(1)):
            return "14-unit dial with a longer minute hand at twelve and a shorter hour hand at four"
    if name == "history" and ops == "USSS":
        # The line of the dial is a circle as far as the last joint, and from there it runs straight towards its head.
        *dial,tip = parts[0][3][::3]
        arrow,(near,hour),(axle,minute) = parts[1][3],parts[2][3],parts[3][3]
        if (all(abs(math.dist(p,(8,8))-6.25)<.01 for p in dial) and math.dist(tip,arrow[1])<1
                and all(x<8 and y<8 for x,y in arrow) and tuple(near)==tuple(axle)==(8,8)
                and minute[0]==8 and minute[1]<8 and hour[0]>8 and hour[1]>8):
            return "dial about the centre, open at the lower left, with an upper left return arrow and twelve/four hands"
    if name == "status-alert" and ops == "KP" and parts[0][3]==[(8,8),(7,0)]:
        # The four diagonal arms have quarter-turn symmetry about the disk.
        points={(round(x-8,3),round(y-8,3)) for x,y in parts[1][3]}
        if all((-y,x) in points for x,y in points) and any(x>2 and y>2 for x,y in points):
            return "status disk convention, 14-unit disk with a symmetric cross counter"
    if name == "diff" and len(ops) == 3 and set(ops) <= set(STRAIGHT):
        stem, plus, minus = [p[3] for p in parts]
        if (len(stem) == len(plus) == len(minus) == 2 and
                stem[0][0] == stem[1][0] == 8 and
                plus[0][0] == minus[0][0] and plus[1][0] == minus[1][0] and
                plus[0][0] < 8 < plus[1][0] and sum(p[0] for p in plus)==16 and
                plus[0][1] == plus[1][1] and minus[0][1] == minus[1][1] and
                stem[0][1] < plus[0][1] < stem[1][1] < minus[0][1]):
            return "aligned orthogonal plus and minus on a shared axis"
    return ""


LIBRARIES = ("lucide","tabler","phosphor","remixicon")

# Match independently reported keys, not high scores from unrelated shapes.
# A variant from the same library cannot supply a second vote.
PROTOTYPES = (
    ("speech bubble", "chat message-square message-circle message-dots chat-plus chat-off",
     "chat chat-circle chat-centered chat-centered-dots chat-dots chat-3 message message-2 message-circle message-square message-dots message-square-plus message-circle-plus message-square-off message-off chat-off"),
    ("clock face", "clock", "clock clock-4 clock-8 clock-hour-4 time"),
    ("open jaw", "wrench", "wrench tool"),
    ("interlocking piece", "puzzle", "puzzle puzzle-piece"),
    ("lidded box", "archive status-archive", "archive archive-box archive-2"),
    ("folded envelope", "mail mail-check mail-open", "mail mail-check mail-open envelope envelope-simple envelope-open envelope-simple-open"),
    ("three-node share", "share", "share-2 share-network share"),
    ("shackle", "lock unlock", "lock lock-open lock-key lock-simple lock-key-open lock-simple-open lock-unlock"),
    ("bell", "bell bell-ring bell-off", "bell bell-ring bell-off bell-slash bell-simple notification notification-off notification-3"),
    ("pencil", "pencil edit", "pencil pencil-line pencil-simple edit edit-2"),
    ("branch", "git-branch branch-plus", "git-branch git-branch-minus git-branch-plus git-fork"),
    ("merge", "git-merge", "git-merge"),
    ("commit", "git-commit", "git-commit"),
    ("pull request", "git-pr git-pull-request", "git-pull-request"),
)


def convention(name, row):
    for label, family, keys in PROTOTYPES:
        if name not in family.split():
            continue
        sources = []
        for library in LIBRARIES:
            key = row.get(library+"_key","").split("/")[-1]
            if library=="remixicon":
                key=key.removesuffix("-line").removesuffix("-fill")
            if library=="phosphor":
                key=key.removesuffix("-fill")
            if key in keys.split() and float(row.get(library,0))>0:
                sources.append(library)
        return (label if len(sources)>=3 else ""), sources
    return "", []


def triage(rows, names=None):
    """`rows`: one for each of `names`, those of the whole set where nothing is said."""
    if [r["name"] for r in rows] != (names or gen.names()):
        raise ValueError("Missing, duplicate or out-of-order names")
    for row in rows:
        name = row["name"].removesuffix("-filled")
        reason = constrained(name, gen.master(name))
        score = float(row["private"])
        values = [float(row[k]) for k in LIBRARIES if k in row]
        if values and len(values)!=len(LIBRARIES):
            raise ValueError("Incomplete library scores: "+name)
        baseline = max(values) if values else float(row["oss"])
        if not all(math.isfinite(x) and 0 <= x <= 1 for x in (score,baseline,*values)):
            raise ValueError(name)
        limit = baseline+.10
        old = max(.6, float(row["oss"])+.1)
        row.update(raw_passed=row.get("passed",score<=old), raw_limit=row.get("limit",old),
                   raw_generic=row["generic"], raw_oss=row["oss"],
                   raw_bucket=row["bucket"], raw_construction=row["construction"])
        shared, sources = convention(name,row)
        if reason:
            row.update(bucket="spec-primitive",generic=True,construction=reason)
        elif shared:
            row.update(bucket="shared-convention",generic=True,construction=shared)
        # A score cannot establish whether a particular detail is proprietary.
        # Keep unexplained deltas visible, and require affirmative evidence for
        # a review. A documented unique detail overrides even a common shell.
        feature = row.get("private_feature","").strip()
        exceeds = score > limit
        pending = exceeds and not feature and str(row["generic"])!="True"
        row.update(oss_max=baseline, convention=shared, oss_support=" ".join(sources),
                   limit=limit, passed=not exceeds, feature_pending=pending,
                   review_required=exceeds and bool(feature))
    return rows


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("raw", type=Path)
    parser.add_argument("out", type=Path)
    args = parser.parse_args()
    with args.raw.open(newline="") as f:
        rows = triage(list(csv.DictReader(f)))
    with args.out.open("w",newline="") as f:
        writer = csv.DictWriter(f,fieldnames=list(rows[0]))
        writer.writeheader()
        writer.writerows(rows)
    pending = [r["name"] for r in rows if r["review_required"]]
    print(len(rows),"names,",sum(str(r["raw_passed"])=="False" for r in rows),"raw crossings,",
          sum(r["feature_pending"] for r in rows),"unresolved deltas,",
          len(pending),"requiring review")
    if pending:
        raise SystemExit(", ".join(pending))
