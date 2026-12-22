#!/usr/bin/env python3
"""A playground test waits as a host does: it draws the frames asked for, not every one.

`Tester::frames(n)` draws `n` frames whether anything moved or not, each held to every check of the Tester: over the
playground's whole pages that was most of the time its tests took. A test there waits with `mobile_audit::walk_on(t, n)`
(or `pg_test_wait`), and looks at something on its way with `pg_test_frames`, a few frames at a time.

Every `packages/playground/src/*_test.pion` is read for a call of `.frames(`. A line that has to draw every frame says why,
on it or on the line above: `// every-frame-ok: <reason>`.

usage: python3 scripts/check_playground_waits.py [--root DIR]
"""
import argparse
import os
import re
import sys

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
if SCRIPT_DIR not in sys.path:
    sys.path.insert(0, SCRIPT_DIR)

import check_real_components as real

ROOT = os.path.dirname(SCRIPT_DIR)
CALL = re.compile(r"\.\s*frames\s*\(|\bTester::frames\b")
WAIVED = re.compile(r"//\s*every-frame-ok:\s*\S+")


def found_in(text):
    """The line numbers of `text` that draw every frame, those waived with a reason apart."""
    out = []
    before = ""
    for n, line in enumerate(text.split("\n"), 1):
        above = before if before.lstrip().startswith("//") else ""
        if CALL.search(real.code_of(line)) and not (WAIVED.search(line) or WAIVED.search(above)):
            out.append(n)
        before = line
    return out


def check_playground_waits(root=ROOT):
    src = os.path.join(root, real.SRC)
    faults = 0
    for name in sorted(os.listdir(src)) if os.path.isdir(src) else []:
        if name.endswith("_test.pion"):
            with open(os.path.join(src, name), encoding="utf-8") as f:
                for n in found_in(f.read()):
                    faults += 1
                    print(f"[EVERY_FRAME] {real.SRC}/{name}:{n}: Tester::frames draws every frame; wait with mobile_audit::walk_on, look on the way with pg_test_frames")
    if faults:
        return 1
    print("playground waits: every test there draws only the frames a host would")
    return 0


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--root", default=ROOT)
    return check_playground_waits(root=os.path.abspath(parser.parse_args().root))


if __name__ == "__main__":
    sys.exit(main())
