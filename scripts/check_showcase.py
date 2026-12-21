#!/usr/bin/env python3
"""Showcase gate: the showcase app (`mobile_pages/src/showcase*.pion`) uses every public component.

A component counts as used where a showcase file calls it (`mobile_ui::Name(`), or where a component the showcase uses
is built of it (its file calls `Name(`): a tab bar is the shell's, a day's mark the date sheet's. A component that
nothing in the showcase reaches fails the gate, named, so a new component comes with its place in the showcase.

usage: python3 scripts/check_showcase.py [--root DIR] [--list]
"""
import argparse
import glob
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CTOR = re.compile(r"^pub fn ([A-Z]\w*)\(", re.M)
DECL = re.compile(r"pub fn ([A-Z]\w*)\(")
CALL = re.compile(r"\w+\(")


def strip(text):
    return re.sub(r"//[^\n]*", "", text)


def calls_slow(n, text):
    """The rule for one name in one file, said once: called where nothing joins it on the left (`Name(`, `x Name(`,
    not `a.Name(`) and not this file's own `pub fn Name(` at a line's start, or called after any other character once
    the file's own `pub fn Name(` is taken out."""
    return bool(
        re.search(r"(?<![\w.])" + n + r"\(", text)
        and not re.search(r"^pub fn " + n + r"\(", text, re.M)
        or re.search(r"[^\n]" + n + r"\(", text.replace("pub fn " + n + "(", ""))
    )


def file_calls(text, names):
    """The names of `names` that `calls_slow` holds for in `text`, in one pass over the file.

    Each `(` ends one run of word characters; a name calls there if it is that run, or a tail of it. A name the file
    never declares with `pub fn Name(` reads the file as it is: the whole run counts where no `.` comes before it, any
    tail counts where a character other than a line break comes before it. The few names the file does declare are put
    to `calls_slow` itself, the file changed by taking their declarations out.
    """
    declared = {m.group(1) for m in DECL.finditer(text)} & names
    found = {n for n in declared if calls_slow(n, text)}
    for m in CALL.finditer(text):
        start, run = m.start(), m.group()[:-1]
        for i in range(len(run)):
            n = run[i:]
            if n not in names or n in declared or n in found:
                continue
            at = start + i
            if i == 0 and (at == 0 or text[at - 1] != ".") or at > 0 and text[at - 1] != "\n":
                found.add(n)
    return found


def reach(root):
    """The public components of `mobile_ui` (sorted) and those the showcase reaches."""
    ui = os.path.join(root, "packages", "mobile_ui", "src")
    files = {}
    owner = {}
    for path in sorted(glob.glob(os.path.join(ui, "*.pion"))):
        if path.endswith("_test.pion"):
            continue
        text = strip(open(path, encoding="utf-8").read())
        files[path] = text
        for m in CTOR.finditer(text):
            owner[m.group(1)] = path
    names = sorted(owner)
    known = set(names)
    calls = {path: file_calls(text, known) for path, text in files.items()}
    show = ""
    for path in sorted(glob.glob(os.path.join(root, "packages", "mobile_pages", "src", "showcase*.pion"))):
        if not path.endswith("_test.pion"):
            show += strip(open(path, encoding="utf-8").read())
    seen = {n for n in names if "mobile_ui::" + n + "(" in show}
    todo = list(seen)
    while todo:
        n = todo.pop()
        for m in calls[owner[n]]:
            if m not in seen:
                seen.add(m)
                todo.append(m)
    return names, seen


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--root", default=ROOT)
    ap.add_argument("--list", action="store_true")
    a = ap.parse_args()
    names, seen = reach(a.root)
    missing = [n for n in names if n not in seen]
    if a.list:
        for n in names:
            print(("  " if n in seen else "- ") + n)
    print(f"check_showcase: {len(seen)}/{len(names)} components reached by the showcase")
    if missing:
        print("check_showcase: not reached: " + ", ".join(missing))
        sys.exit(1)


if __name__ == "__main__":
    main()
