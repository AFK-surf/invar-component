#!/usr/bin/env python3
"""How big a thing is, read where it may not be: `[SIZE_NOT_FOLLOWED]`, `[SIZE_LAID_AGAIN]`, `[SIZE_LAID_LATE]`,
`[SIZE_AS_DRAWN]`, desktop and mobile alike, the two apps `ui.py new` copies (`packages/<side>_ui/start`) too.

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
done placed: `placed_window_now()`, or `laid_size()`, which there reads the size just placed.

`[SIZE_LAID_LATE]`: `laid_window_now()` or `laid_place_now()` written straight in what `.reacts(...)` does. It lays the
window out in the middle of the change, and what else goes by that change, not told yet, is asked for a row that is gone.
Take there what is of that moment (`cause_at()`, `placed_window_now()`) and measure once the change is told whole:
`base_after_change(v, fn() { ... })` in a library, else `signals::after_flush`. What reacts to a size as it is laid out
(`laid_size_told()`) is told after the change, and may ask.

`[SIZE_AS_DRAWN]`: a number `.on_layout(...)` tells, taken. All four are where and how big the thing is drawn: 96 of the
120 it is laid out in on a card drawn at 80 %, so what is laid out by them is wrong there and right everywhere else. That
it was laid out is what `on_layout` is for. How big: `base_sized(v, fn(w, h) { ... })` in a library, or `laid_size()`
there. Where: `placed_window_now()`, or where a finger meets it, as drawn and meant so, `rect()`.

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
REACTS_RE = re.compile(r"\.\s*reacts\s*(?=\()")
AFTER_RE = re.compile(r"\b(?:after_flush|base_after_change|after_layout|at_moment)\s*(?=\()")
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
    held = sorted(p for p in os.listdir(packages) if p.startswith(("desktop_", "mobile_"))) if os.path.isdir(packages) else []
    # (an app's pages too: the two apps `ui.py new` copies)
    for package in (*held, "desktop_ui/start", "mobile_ui/start"):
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
                    f"that asks: `placed_window_now()`, or `laid_size()` for how big"
                )
            late = set()
            for m in REACTS_RE.finditer(text):
                end = _end(text, m.end())
                if "laid_size_told" in text[m.end():end]:
                    continue
                later = [(a.end(), _end(text, a.end())) for a in AFTER_RE.finditer(text, m.end(), end)]
                late.update(
                    (r.start(), r.group(1))
                    for r in LAYS_RE.finditer(text, m.end(), end)
                    if not any(a < r.start() < b for a, b in later)
                )
            for at, read in sorted(late):
                line = text.count("\n", 0, at) + 1
                faults.append(
                    f"[SIZE_LAID_LATE] {rel}:{line}: `{read}()` in `reacts` lays the window out in the middle of the change: "
                    f"measure in `base_after_change(v, fn() {{ ... }})` (`signals::after_flush`), what is of the moment taken before"
                )
            for m in TOLD_RE.finditer(text):
                names = [one.split(":")[0].strip() for one in m.group(1).split(",")]
                if not all(n.startswith("_") for n in names):
                    line = text.count("\n", 0, m.start()) + 1
                    faults.append(
                        f"[SIZE_AS_DRAWN] {rel}:{line}: what `on_layout` tells is as drawn, smaller in what is drawn smaller: "
                        f"`laid_size()` there or `base_sized(v, fn(w, h) {{ ... }})` for how big, `placed_window_now()` for where"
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
