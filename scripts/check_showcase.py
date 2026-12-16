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


def strip(text):
    return re.sub(r"//[^\n]*", "", text)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--root", default=ROOT)
    ap.add_argument("--list", action="store_true")
    a = ap.parse_args()
    ui = os.path.join(a.root, "packages", "mobile_ui", "src")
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
    calls = {}
    for path, text in files.items():
        calls[path] = {n for n in names if re.search(r"(?<![\w.])" + n + r"\(", text) and not re.search(r"^pub fn " + n + r"\(", text, re.M) or re.search(r"[^\n]" + n + r"\(", text.replace("pub fn " + n + "(", ""))}
    show = ""
    for path in sorted(glob.glob(os.path.join(a.root, "packages", "mobile_pages", "src", "showcase*.pion"))):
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
