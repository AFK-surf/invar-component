#!/usr/bin/env python3
"""A node drawn by a motion of its own that does not say so: `[MOTION_NOT_OWNED]`, desktop and mobile alike.

A node takes one say of where it is drawn (`View::drawn_off`) and one of its ground (`View::ground_drawn`): a second takes
the first's place. What moves round a card that changes shape (`m_reshape`) binds both on any node it finds, so one whose
own motion bound them first and did not say so (`motion_owns`) is let go of by it: a name that stood at its plot's end
goes to the middle of it as a sidebar folds.

Faulted: `.drawn_off(...)` or `.ground_drawn(...)` on a node that no `motion_owns(...)` over it in the same top-level
function names, neither in the same chain (`motion_owns(v).drawn_off(...)`) nor before it (`let _ = motion_owns(v)`); and
`.drawn_off(...)` on one said to own its ground alone (`placed=false`), which is then moved as well.
A shift that adds to wherever a node is drawn is `View::moved_by`, which takes nobody's place.

Not looked at: `m_reshape.pion`, which reads what the others say; a node named otherwise where it is said than where it
is bound.

usage: python3 scripts/check_motion_owned.py [--root DIR]
"""
import argparse
import os
import re
import sys

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
if SCRIPT_DIR not in sys.path:
    sys.path.insert(0, SCRIPT_DIR)

import check_mobile_layers as cl

ROOT = os.path.dirname(SCRIPT_DIR)
BINDS_RE = re.compile(r"\.\s*(drawn_off|ground_drawn)\s*\(")
OWNS_RE = re.compile(r"\bmotion_owns\s*\(")
TOP_RE = re.compile(r"^(?=\S).*\bfn\b", re.M)
OPENS = {")": "(", "]": "["}


def _chain(text, at):
    """Where the chain of calls that ends just before `at` starts."""
    i = at
    while True:
        while i > 0 and text[i - 1].isspace():
            i -= 1
        # (a call's or an index's brackets, whole)
        while i > 0 and text[i - 1] in OPENS:
            depth = 0
            while i > 0:
                i -= 1
                if text[i] in ")]}":
                    depth += 1
                elif text[i] in "([{":
                    depth -= 1
                    if depth == 0:
                        break
        while i > 0 and (text[i - 1].isalnum() or text[i - 1] in "_:"):
            i -= 1
        j = i
        while j > 0 and text[j - 1].isspace():
            j -= 1
        if j == 0 or text[j - 1] != ".":
            return i
        i = j - 1


def _owns(text, at):
    """The node a `motion_owns(` that ends at `at` names, and whether its place is said its own too."""
    depth, end = 1, at
    while end < len(text) and depth:
        depth += {"(": 1, ")": -1}.get(text[end], 0)
        end += 1
    said = text[at:end - 1]
    return said.split(",")[0].strip(), not re.search(r"\bplaced\s*=\s*false\b", said)


def owned_faults(root=ROOT):
    faults = []
    packages = os.path.join(root, "packages")
    for package in sorted(os.listdir(packages)) if os.path.isdir(packages) else []:
        if not package.startswith(("desktop_", "mobile_")):
            continue
        for name, rel, path in cl.sources(f"packages/{package}/src", root=root):
            if os.path.basename(path) == "m_reshape.pion" or path.endswith("_test.pion"):
                continue
            with open(path, encoding="utf-8") as f:
                text = cl.strip_pion_source(f.read())
            tops = [m.start() for m in TOP_RE.finditer(text)]
            for m in BINDS_RE.finditer(text):
                start = _chain(text, m.start())
                chain = text[start:m.start()]
                node = re.match(r"\w+", chain)
                top = max([t for t in tops if t <= start], default=0)
                # (one said in a closure of the chain's is another node's)
                said = [_owns(text, o.end()) for o in OWNS_RE.finditer(text, start, m.start()) if text.count("{", start, o.start()) == text.count("}", start, o.start())]
                if not said and node:
                    said = [s for s in (_owns(text, o.end()) for o in OWNS_RE.finditer(text, top, start)) if s[0] == node.group()]
                if any(placed or m.group(1) == "ground_drawn" for _node, placed in said):
                    continue
                line = text.count("\n", 0, m.start(1)) + 1
                faults.append(
                    f"[MOTION_NOT_OWNED] {rel}:{line}: `{m.group(1)}` on a node not said to be drawn by a motion of its own: "
                    f"`motion_owns(v)` (its ground alone: `placed=false`), or `moved_by` for a shift that only adds"
                )
    return faults


def check_motion_owned(root=ROOT):
    faults = owned_faults(root)
    for fault in faults:
        print(fault, file=sys.stderr)
    return 1 if faults else 0


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--root", default=ROOT)
    return check_motion_owned(root=os.path.abspath(parser.parse_args().root))


if __name__ == "__main__":
    sys.exit(main())
