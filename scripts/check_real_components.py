#!/usr/bin/env python3
"""The playground shows the library's own components, never controls drawn by hand.

Every `.pion` file of `packages/playground/src` (tests apart) is read for a control made on the spot: `press(...)`,
`press_hit(...)`, `press_v(...)` (the playground's own pressables), `.on_press(...)` (a view pressed raw) and
`headless::<anything>(...)`. A page asks `desktop_ui` / `mobile_ui` for its control instead, so what it shows is what an
app gets: its look from the suite, its motion from the component. A named argument (`on_press=`) is no such call.

`scripts/playground_hand_drawn.txt` lists what stood there when this gate was written, one `<count> <file>` a line. The
list only shrinks: a file with more than its count fails, a file with fewer fails until its line is lowered (or taken
out at none), and no count may be above the one at the merge base with `origin/main`, where that is known.

A line that has to stay (a host's own surface, not a control) says why, on it or on the line above:
`// hand-drawn-ok: <reason>`.

usage: python3 scripts/check_real_components.py [--root DIR] [--count]
  --count   print the list as it would be written now, and pass.
"""
import argparse
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = "packages/playground/src"
LIST = "scripts/playground_hand_drawn.txt"

CALL = re.compile(r"(?<![\w.:])(?:press|press_hit|press_v)\s*\(|\.on_press\s*\(|\bheadless::\w+(?:::\w+)*\s*\(")
DEFINED = re.compile(r"\bfn\s+$")
WAIVED = re.compile(r"//\s*hand-drawn-ok:\s*\S+")
# a string (its escapes in it), or a comment to the line's end
QUIET = re.compile(r'"(?:\\.|[^"\\])*"|//.*')


def code_of(line):
    """`line` with its strings emptied and its comment taken off."""
    return QUIET.sub(lambda m: '""' if m.group().startswith('"') else "", line)


def found_in(text):
    """The (line number, call) of every hand-drawn control in `text`, those waived with a reason apart."""
    out = []
    before = ""
    for n, line in enumerate(text.split("\n"), 1):
        code = code_of(line)
        above = before if before.lstrip().startswith("//") else ""
        if not (WAIVED.search(line) or WAIVED.search(above)):
            for m in CALL.finditer(code):
                if not DEFINED.search(code[: m.start()]):
                    out.append((n, m.group().rstrip("( ")))
        before = line
    return out


def read_list(text):
    held = {}
    for line in text.split("\n"):
        line = line.split("#")[0].strip()
        if line:
            count, name = line.split(None, 1)
            held[name] = int(count)
    return held


def base_list(root):
    """The list at the merge base with `origin/main`; None where there is none to read."""
    def git(*args):
        r = subprocess.run(["git", "-C", root, *args], capture_output=True, text=True)
        return r.stdout if r.returncode == 0 else None

    base = git("merge-base", "HEAD", "origin/main")
    text = git("show", f"{base.strip()}:{LIST}") if base else None
    return read_list(text) if text is not None else None


def check_real_components(root=ROOT, count=False):
    src = os.path.join(root, SRC)
    found = {}
    for name in sorted(os.listdir(src)) if os.path.isdir(src) else []:
        if name.endswith(".pion") and not name.endswith("_test.pion"):
            with open(os.path.join(src, name), encoding="utf-8") as f:
                hits = found_in(f.read())
            if hits:
                found[name] = hits
    if count:
        for name in sorted(found):
            print(f"{len(found[name])} {name}")
        return 0
    path = os.path.join(root, LIST)
    held = {}
    if os.path.exists(path):
        with open(path, encoding="utf-8") as f:
            held = read_list(f.read())
    faults = []
    for name in sorted(set(found) | set(held)):
        now, most = len(found.get(name, [])), held.get(name, 0)
        if now > most:
            faults.append(f"[HAND_DRAWN] {SRC}/{name}: {now} control(s) drawn by hand, {most} listed; use the library's component:")
            faults.extend(f"    {SRC}/{name}:{n}: {what}(" for n, what in found[name])
        elif now < most:
            faults.append(f"[HAND_DRAWN_STALE] {LIST}: {name} is down to {now}, its line still says {most}; lower it")
    old = base_list(root)
    if old is not None:
        for name in sorted(held):
            if held[name] > old.get(name, 0):
                faults.append(f"[HAND_DRAWN_GREW] {LIST}: {name} says {held[name]}, {old.get(name, 0)} on main; the list only shrinks")
    for fault in faults:
        print(fault)
    if faults:
        return 1
    left = sum(len(v) for v in found.values())
    print(f"real components: nothing drawn by hand past the list ({left} left in {len(found)} file(s))")
    return 0


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--root", default=ROOT)
    parser.add_argument("--count", action="store_true")
    args = parser.parse_args()
    return check_real_components(root=os.path.abspath(args.root), count=args.count)


if __name__ == "__main__":
    sys.exit(main())
