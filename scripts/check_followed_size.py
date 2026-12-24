#!/usr/bin/env python3
"""How big a thing is, read where it may not be: `[SIZE_NOT_FOLLOWED]`, `[SIZE_LAID_AGAIN]`, `[SIZE_AS_DRAWN]`, desktop and
mobile alike.

`View::laid_size()`, `rect()`, `placed_window_now()` and `laid_place_now()` say how a thing is laid out at the moment they
are asked, and tell nobody when that changes: right in an event's handler, wrong in what is asked again only as what it
read changes. A least height read so stays what it was when the box was made (before what comes after it in its column
was), whatever its window, its detent or its foot do next.

Faulted: such a reading written straight in a followed function: `view::Live::By(fn() { ... })`, the first argument of
`.reacts(...)`, `memo_by(...)`, `signals::computed...(...)`, `ink_by=fn() { ... }`. Say instead what the layout works out
by itself (`grow`, `min_height_share`), the room given (`by_room`: `Room::width`, `Room::height`), or `laid_size_told()`.
A reading of one moment, meant so, is said so: `signals::untracked(fn() { v.laid_size() })`.

`[SIZE_LAID_AGAIN]`: `laid_window_now()` or `laid_place_now()` written straight in what `.on_layout(...)` is told by. Each
lays the tree out as it is now, so once another's `on_layout` has set what the layout reads, each that asks lays the whole
tree out again: a page of a hundred, a hundred layouts. `untracked` is no way round it. Say instead what the layout just
done placed: what `on_layout` is told, `placed_window_now()`, or `laid_size()`, which there reads the size just placed.

`[SIZE_AS_DRAWN]`: a width or a height `.on_layout(...)` tells, taken without the place it comes with. It is how big the
thing is drawn: 96 of the 120 it is laid out in on a card drawn at 80 %, so what is laid out by it is too short there and
right everywhere else. Say instead `base_sized(v, fn(w, h) { ... })`, told how big it is laid out, or read `laid_size()`
there. With the place it is where the thing stands in the window, beside another's `rect()`: as drawn, and meant so.

Not seen: a reading in a closure or a function that a followed one calls (nothing in the text says who calls it).

usage: python3 scripts/check_followed_size.py [--root DIR]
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
FOLLOWED_RE = re.compile(
    r"(?:\bLive::By\s*\(|\.\s*reacts\s*\(|\bmemo_by\s*\(|\bsignals::computed\w*\s*\(|\bink_by\s*=)\s*(?=fn\s*\()"
)
READ_RE = re.compile(r"\.\s*(laid_size|rect|placed_window_now|laid_place_now)\s*\(\s*\)")
ON_LAYOUT_RE = re.compile(r"\.\s*on_layout\s*\(\s*(?=fn\s*\()")
LAYS_RE = re.compile(r"\.\s*(laid_window_now|laid_place_now)\s*\(\s*\)")
UNTRACKED_RE = re.compile(r"\buntracked\s*\(")
TOLD_RE = re.compile(r"\.\s*on_layout\s*\(\s*fn\s*\(([^()]*)\)")
PAIRS = {"(": ")", "[": "]", "{": "}"}


def _end(text, at):
    """Just past what closes the bracket at `at`."""
    depth = 0
    for i in range(at, len(text)):
        if text[i] in PAIRS:
            depth += 1
        elif text[i] in PAIRS.values():
            depth -= 1
            if depth == 0:
                return i + 1
    return len(text)


def size_faults(root=ROOT):
    faults = []
    packages = os.path.join(root, "packages")
    for package in sorted(os.listdir(packages)) if os.path.isdir(packages) else []:
        if not package.startswith(("desktop_", "mobile_")):
            continue
        for _name, rel, path in cl.sources(f"packages/{package}/src", root=root):
            with open(path, encoding="utf-8") as f:
                text = cl.strip_pion_source(f.read())
            found = set()
            for m in FOLLOWED_RE.finditer(text):
                body = text.find("{", _end(text, text.index("(", m.end())))
                if body < 0:
                    continue
                end = _end(text, body)
                moments = [(u.end() - 1, _end(text, u.end() - 1)) for u in UNTRACKED_RE.finditer(text, body, end)]
                for r in READ_RE.finditer(text, body, end):
                    if not any(a < r.start() < b for a, b in moments):
                        found.add((r.start(), r.group(1)))
            for at, read in sorted(found):
                line = text.count("\n", 0, at) + 1
                faults.append(
                    f"[SIZE_NOT_FOLLOWED] {rel}:{line}: `{read}()` in a followed function is never told again as it changes: "
                    f"`grow` / `min_height_share`, `by_room`, or `laid_size_told()` (one moment's, meant so: `signals::untracked`)"
                )
            again = set()
            for m in ON_LAYOUT_RE.finditer(text):
                body = text.find("{", _end(text, text.index("(", m.end())))
                if body >= 0:
                    again.update((r.start(), r.group(1)) for r in LAYS_RE.finditer(text, body, _end(text, body)))
            for at, read in sorted(again):
                line = text.count("\n", 0, at) + 1
                faults.append(
                    f"[SIZE_LAID_AGAIN] {rel}:{line}: `{read}()` in `on_layout` lays the whole tree out again, once for each "
                    f"that asks: what `on_layout` is told, `placed_window_now()`, or `laid_size()` for how big"
                )
            for m in TOLD_RE.finditer(text):
                names = [one.split(":")[0].strip() for one in m.group(1).split(",")]
                if len(names) == 4 and all(n.startswith("_") for n in names[:2]) and not all(n.startswith("_") for n in names[2:]):
                    line = text.count("\n", 0, m.start()) + 1
                    faults.append(
                        f"[SIZE_AS_DRAWN] {rel}:{line}: the size `on_layout` tells is as drawn, smaller in what is drawn smaller: "
                        f"`base_sized(v, fn(w, h) {{ ... }})`, or `laid_size()` there"
                    )
    return faults


def check_followed_size(root=ROOT):
    faults = size_faults(root)
    for fault in faults:
        print(fault, file=sys.stderr)
    return 1 if faults else 0


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--root", default=ROOT)
    return check_followed_size(root=os.path.abspath(parser.parse_args().root))


if __name__ == "__main__":
    sys.exit(main())
