#!/usr/bin/env python3
"""Layer gate: only atoms paint.

Atoms (`mobile_ui/src/a_*.pion`, `base.pion`, `text.pion`) may call `view`'s styling API. Molecules and organisms (the
rest of `mobile_ui/src`) only lay out and move what atoms drew. Pages (`mobile_pages/src`) use public components only:
neither styling nor layout calls of `view`. No raw colour literal (`0x...L`) outside `mobile_tokens` and atoms.

What each file still breaks is counted in `scripts/mobile_layers_known.txt` (`<path> <count>`); a file may break the rule at
most that many times, and the bar only falls: when a file does better, lower its line (`--update` writes the counts as
they are now, never raising one).

usage: python3 scripts/check_layers.py [--update] [--root DIR]
"""
import argparse
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

STYLE = re.compile(
    r"\.(ground|radius|edge|shadow|lift|words_look|tint|group_tint|shapes|lines)\(|Shadow::\{|0x[0-9A-Fa-f]{6,8}L\b"
)
LAYOUT = re.compile(
    r"\.(row|gap|padding|pad|margin|width|height|min_width|min_height|max_width|max_height|grow|shrink|"
    r"basis|over|over_at|clips|align|justify)\("
)


def is_atom(name):
    return name.startswith("a_") or name in ("base.pion", "text.pion", "words.pion")


_LEX_RE = re.compile(
    r"//[^\n]*|/\*|\*/|\"(?:\\.|[^\"\\])*\"|'(?:\\.|[^'\\])*'",
    re.S,
)


def strip_pion_source(text, keep_strings=False):
    """Strip line comments (`//`), block comments (`/* ... */`, nestable), and optionally string/char literal bodies.

    Preserves newlines so line numbers stay 1:1. When `keep_strings=False` (default), string/char bodies are stripped
    to `""` / `''` so patterns inside literals never match. Shared by `check_layers.py` and `check_arch.py`.
    """
    out = []
    pos = 0
    block_depth = 0
    for m in _LEX_RE.finditer(text):
        s, e = m.span()
        tok = m.group(0)
        if block_depth > 0:
            if tok == "/*":
                out.append("\n" * text[pos:s].count("\n"))
                block_depth += 1
            elif tok == "*/":
                out.append("\n" * text[pos:s].count("\n"))
                block_depth -= 1
                if block_depth == 0:
                    out.append(" ")
            else:
                out.append("\n" * text[pos:e].count("\n"))
            pos = e
            continue
        out.append(text[pos:s])
        if tok.startswith("//"):
            pass
        elif tok == "/*":
            block_depth = 1
        elif tok == "*/":
            out.append(tok)
        elif tok[0] in ('"', "'"):
            if keep_strings:
                out.append(tok)
            else:
                q = tok[0]
                out.append(q + ("\n" * tok.count("\n")) + q)
        pos = e
    if block_depth > 0:
        out.append("\n" * text[pos:].count("\n"))
    else:
        out.append(text[pos:])
    return "".join(out)


def sources(rel, root=ROOT, include_tests=False):
    d = os.path.join(root, rel)
    if not os.path.isdir(d):
        return
    for name in sorted(os.listdir(d)):
        if not name.endswith(".pion"):
            continue
        if not include_tests and name.endswith("_test.pion"):
            continue
        yield name, os.path.join(rel, name), os.path.join(d, name)


def code_lines(path):
    with open(path, encoding="utf-8") as f:
        stripped = strip_pion_source(f.read())
    for line in stripped.splitlines():
        if line.strip():
            yield line


def counts(root=ROOT):
    out = {}
    for name, rel, path in sources("packages/mobile_ui/src", root=root):
        if is_atom(name):
            continue
        out[rel] = sum(len(STYLE.findall(s)) for s in code_lines(path))
    for name, rel, path in sources("packages/mobile_pages/src", root=root):
        out[rel] = sum(len(STYLE.findall(s)) + len(LAYOUT.findall(s)) for s in code_lines(path))
    return out


def known(root=ROOT):
    known_path = os.path.join(root, "scripts", "mobile_layers_known.txt")
    bars = {}
    if os.path.exists(known_path):
        for line in open(known_path, encoding="utf-8"):
            line = line.strip()
            if line and not line.startswith("#"):
                path, n = line.rsplit(" ", 1)
                bars[path] = int(n)
    return bars


def check_layers(root=ROOT, update=False):
    now = counts(root=root)
    bars = known(root=root)
    known_path = os.path.join(root, "scripts", "mobile_layers_known.txt")
    if update:
        with open(known_path, "w", encoding="utf-8") as f:
            f.write("# check_mobile_layers.py: what each mobile file still breaks of the layer rule; only falls\n")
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


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--update", action="store_true")
    parser.add_argument("--root", default=ROOT)
    args = parser.parse_args()
    return check_layers(root=os.path.abspath(args.root), update=args.update)


if __name__ == "__main__":
    sys.exit(main())
