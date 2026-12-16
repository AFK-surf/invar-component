#!/usr/bin/env python3
"""Layer gate: only atoms paint.

Atoms (`mobile_ui/src/a_*.pion`, `base.pion`, `text.pion`) may call `view`'s styling API. Molecules and organisms (the
rest of `mobile_ui/src`) only lay out and move what atoms drew. Pages (`mobile_pages/src`) use public components only:
neither styling nor layout calls of `view`. No raw colour literal (`0x...L`) outside `mobile_tokens` and atoms.

What each file still breaks is counted in `scripts/layers_known.txt` (`<path> <count>`); a file may break the rule at
most that many times, and the bar only falls: when a file does better, lower its line (`--update` writes the counts as
they are now, never raising one).

usage: python3 scripts/check_layers.py [--update]
"""
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KNOWN = os.path.join(ROOT, "scripts", "layers_known.txt")

STYLE = re.compile(r"\.(ground|radius|edge|shadow|lift|words_look|tint|group_tint)\(|Shadow::\{|0x[0-9A-Fa-f]{6,8}L\b")
LAYOUT = re.compile(r"\.(row|gap|padding|pad|margin|width|height|min_width|min_height|max_width|max_height|grow|shrink|"
                    r"basis|over|over_at|clips|align|justify)\(")


def is_atom(name):
    return name.startswith("a_") or name in ("base.pion", "text.pion")


def sources(rel):
    d = os.path.join(ROOT, rel)
    for name in sorted(os.listdir(d)):
        if name.endswith(".pion") and not name.endswith("_test.pion"):
            yield name, os.path.join(rel, name), os.path.join(d, name)


def code_lines(path):
    for line in open(path, encoding="utf-8"):
        s = line.split("//", 1)[0]
        if s.strip():
            yield s


def counts():
    out = {}
    for name, rel, path in sources("packages/mobile_ui/src"):
        if is_atom(name):
            continue
        out[rel] = sum(len(STYLE.findall(s)) for s in code_lines(path))
    for name, rel, path in sources("packages/mobile_pages/src"):
        out[rel] = sum(len(STYLE.findall(s)) + len(LAYOUT.findall(s)) for s in code_lines(path))
    return out


def known():
    bars = {}
    if os.path.exists(KNOWN):
        for line in open(KNOWN, encoding="utf-8"):
            line = line.strip()
            if line and not line.startswith("#"):
                path, n = line.rsplit(" ", 1)
                bars[path] = int(n)
    return bars


def main():
    now = counts()
    bars = known()
    if "--update" in sys.argv:
        with open(KNOWN, "w", encoding="utf-8") as f:
            f.write("# check_layers.py: what each file still breaks of the layer rule; only falls\n")
            for path, n in sorted(now.items()):
                if n:
                    bar = bars.get(path, n) if bars else n
                    f.write(f"{path} {min(n, bar)}\n")
        return 0
    bad = []
    for path, n in sorted(now.items()):
        bar = bars.get(path, 0)
        if n > bar:
            bad.append(f"{path}: {n} styling/layout calls past the layer rule (known {bar})")
    lower = [f"{p}: {now.get(p, 0)} < known {b}" for p, b in sorted(bars.items()) if now.get(p, 0) < b]
    for b in bad:
        print("check_layers: " + b)
    for l in lower:
        print("check_layers: better than known, lower its line: " + l)
    total = sum(now.values())
    print(f"check_layers: {total} left across {sum(1 for n in now.values() if n)} files" + (" (FAILED)" if bad else ""))
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
