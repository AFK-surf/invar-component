#!/usr/bin/env python3
"""Unified architecture gate orchestrator for invar-component (Desktop + Mobile).

Always runs `scripts/check_cross_paradigm.py` (zero-waiver Desktop/Mobile isolation),
`scripts/check_followed_size.py` (no size read where only what is followed may be) and `scripts/check_motion_owned.py`
(a node drawn by a motion of its own says so), then dispatches to
`scripts/check_desktop_arch.py` and/or `scripts/check_mobile_arch.py` according to `--scope`. What both libraries are
held to alike is here, once: the system is read in one file of each, `platform.pion` of its tokens (`PLATFORM_READ`: any
other `ui::platform` or `ui::keys_system` in tokens, components or pages; a component asks `platform_now`), and no byte
of a word is taken for a letter of it (`BYTE_AS_CHAR`: a `String` counts bytes of UTF-8, so in a component
`code_unit_at(i).unsafe_to_char()` and `.slice(0, 1)` break every letter past ASCII). Markdown editors translate field offsets (UTF-16)
to document positions (bytes) at the field boundary (`FIELD_PLACE`).

usage: python3 scripts/check_arch.py [--scope all|desktop|mobile] [--part all|desktop|mobile] [--root DIR]
"""
import argparse
import os
import re
import sys

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
if SCRIPT_DIR not in sys.path:
    sys.path.insert(0, SCRIPT_DIR)

import check_cross_paradigm as cross
import check_desktop_arch as d_arch
import check_followed_size as followed
import check_mobile_arch as m_arch
import check_motion_owned as owned

ROOT = os.path.dirname(SCRIPT_DIR)
PLATFORM_READ_RE = re.compile(r"\bui::(?:platform|keys_system)\b")

# (a byte written back as a letter, or cut off a word as one)
BYTE_AS_CHAR_RE = re.compile(
    r"\bcode_unit_at\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*\)\s*\.\s*unsafe_to_char\(\)|\.\s*slice\(\s*0\s*,\s*1\s*\)"
)


def byte_as_char_faults(root, side):
    faults = []
    for name, rel, path in d_arch.cl.sources(f"packages/{side}_ui/src", root=root):
        stripped = d_arch.cl.read_stripped(path)
        for m in BYTE_AS_CHAR_RE.finditer(stripped):
            lineno = stripped[: m.start()].count("\n") + 1
            faults.append(
                f"[BYTE_AS_CHAR] {rel}:{lineno}: `{m.group(0)}` takes a byte for a letter; cut the text where it is "
                f"(`slice`), a letter whole by `text::next_grapheme_utf8`, small letters by `headless_core::ascii_lower`"
            )
    return faults


def platform_read_faults(root, side):
    faults = []
    for pkg in (f"{side}_tokens", f"{side}_ui", f"{side}_pages"):
        for name, rel, path in d_arch.cl.sources(f"packages/{pkg}/src", root=root):
            if pkg == f"{side}_tokens" and name == "platform.pion":
                continue
            stripped = d_arch.cl.read_stripped(path)
            for m in PLATFORM_READ_RE.finditer(stripped):
                lineno = stripped[: m.start()].count("\n") + 1
                faults.append(
                    f"[PLATFORM_READ] {rel}:{lineno}: `{m.group(0)}` read here; the system is `{side}_tokens::platform_now(v)` "
                    f"(read in `{side}_tokens/src/platform.pion` alone)"
                )
    return faults


FIELD_PLACE_RE = re.compile(
    r"\.(?:caret|caret_pos|selection|selection_range|set_selection)\s*\(|\bWordsSet::\{|\.place\s*\((?!\s*markdown_editor_place\()"
)
# (what turns one into the other: each whole function, to the brace at its line's start)
FIELD_PLACE_OWN_RE = re.compile(r"^fn markdown_editor_(?:place|caret|put_caret|counted)\(.*?^\}", re.M | re.S)


def field_place_faults(root, side):
    faults = []
    for name, rel, path in d_arch.cl.sources(f"packages/{side}_ui/src", root=root):
        if name != "markdown_editor.pion":
            continue
        stripped = FIELD_PLACE_OWN_RE.sub(lambda m: re.sub(r"[^\n]", " ", m.group(0)), d_arch.cl.read_stripped(path))
        for m in FIELD_PLACE_RE.finditer(stripped):
            lineno = stripped[: m.start()].count("\n") + 1
            faults.append(
                f"[FIELD_PLACE] {rel}:{lineno}: `{m.group(0)}`: a field counts UTF-16 and the document bytes; go through "
                f"`markdown_editor_caret`, `_put_caret`, `_place` or `_counted`"
            )
    return faults


def check_arch(root=ROOT, scope="all", part="all"):
    rc = 0
    if part == "all":
        if cross.check_cross_paradigm(root=root) != 0:
            rc = 1
    if part in ("all", "mobile"):
        if followed.check_followed_size(root=root) != 0:
            rc = 1
        if owned.check_motion_owned(root=root) != 0:
            rc = 1
    if part in ("all", "desktop") and scope in ("all", "desktop"):
        if d_arch.check_arch(root=root) != 0:
            rc = 1
    if part in ("all", "mobile") and scope in ("all", "mobile"):
        if m_arch.check_arch(root=root) != 0:
            rc = 1
    for side in ("desktop", "mobile"):
        if part in ("all", side) and scope in ("all", side):
            for f in platform_read_faults(root, side) + byte_as_char_faults(root, side) + field_place_faults(root, side):
                print("check_arch: " + f)
                rc = 1
    return rc


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--scope", choices=("all", "desktop", "mobile"), default="all")
    parser.add_argument("--part", choices=("all", "desktop", "mobile"), default="all",
                        help="Run one parallel slice of the gate (desktop or mobile; default all).")
    parser.add_argument("--root", default=ROOT)
    args = parser.parse_args()
    return check_arch(root=os.path.abspath(args.root), scope=args.scope, part=args.part)


if __name__ == "__main__":
    sys.exit(main())
