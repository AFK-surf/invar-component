#!/usr/bin/env python3
"""Showcase gate: every public component is shown, a mobile one by the showcase app (`mobile_pages/src/showcase*.pion`),
a desktop one by the playground (`playground/src/*.pion`).

A component counts as shown where one of those files calls it (`mobile_ui::Name(`, `desktop_ui::Name(`), or where a
component shown is built of it (its file calls `Name(`): a tab bar is the shell's, a day's mark the date sheet's. A call
is code: a name in a comment or in a string (a demo's snippet) shows nothing, nor does a longer name that ends in it. A
component that nothing there reaches fails the gate, named, so a new component comes with its place in the showcase.

usage: python3 scripts/check_showcase.py [--root DIR] [--list]
"""
import argparse
import glob
import os
import re
import sys

from check_mobile_layers import strip_pion_source

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# (a library, the package that shows it, the files there that do)
MOBILE = ("mobile_ui", "mobile_pages", ("showcase*.pion",))
DESKTOP = ("desktop_ui", "playground", ("*.pion",))
CTOR = re.compile(r"^pub fn ([A-Z]\w*)(?:\[[^\]]*\])?\(", re.M)
# `Name(` or `Name[T](`, whole, its own library's; what declares it (`fn Name(`) is no call.
CALL = re.compile(r"(?<![\w.:])(?<!fn )([A-Z]\w*)(?:\[[^\]]*\])?\(")


def source(path):
    with open(path, encoding="utf-8") as f:
        return strip_pion_source(f.read())


def reach(root, where=MOBILE):
    """The public components of a library (sorted) and those the files that show it reach."""
    lib, shower, shows = where
    ui = os.path.join(root, "packages", lib, "src")
    files = {}
    owner = {}
    for path in sorted(glob.glob(os.path.join(ui, "*.pion"))):
        if path.endswith("_test.pion"):
            continue
        text = source(path)
        files[path] = text
        for m in CTOR.finditer(text):
            owner[m.group(1)] = path
    names = sorted(owner)
    calls = {path: {n for n in CALL.findall(text) if n in owner} for path, text in files.items()}
    shown = re.compile(r"\b" + lib + r"::([A-Z]\w*)(?:\[[^\]]*\])?\(")
    seen = set()
    for pattern in shows:
        for path in sorted(glob.glob(os.path.join(root, "packages", shower, "src", pattern))):
            if not path.endswith("_test.pion"):
                seen.update(n for n in shown.findall(source(path)) if n in owner)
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
    red = False
    for where in (MOBILE, DESKTOP):
        names, seen = reach(a.root, where)
        missing = [n for n in names if n not in seen]
        if a.list:
            for n in names:
                print(("  " if n in seen else "- ") + n)
        print(f"check_showcase: {len(seen)}/{len(names)} components of {where[0]} shown in {where[1]}")
        if missing:
            print("check_showcase: not shown: " + ", ".join(missing))
            red = True
    if red:
        sys.exit(1)


if __name__ == "__main__":
    main()
