#!/usr/bin/env python3
"""Unified architecture gate orchestrator for invar-ui (Desktop + Mobile).

Always runs `scripts/check_cross_paradigm.py` (zero-waiver Desktop/Mobile isolation),
`scripts/check_followed_size.py` (no size read where only what is followed may be) and `scripts/check_motion_owned.py`
(a node drawn by a motion of its own says so), then dispatches to
`scripts/check_desktop_arch.py` and/or `scripts/check_mobile_arch.py` according to `--scope`. What both libraries are
held to alike is here, once: the system is read in one file of each, `platform.pion` of its tokens (`PLATFORM_READ`: any
other `ui::platform` or `ui::keys_system` in tokens, components or pages; a component asks `platform_now`), and no byte
of a word is taken for a letter of it (`BYTE_AS_CHAR`: a `String` counts bytes of UTF-8, so in a component
`code_unit_at(i).unsafe_to_char()` and `.slice(0, 1)` break every letter past ASCII). Markdown editors translate field offsets (UTF-16)
to document positions (bytes) at the field boundary (`FIELD_PLACE`). A function made in a counting loop
(`for i = 0; …; …`) does not read its counter (`LOOP_COUNTER`): all of them would see the last. The two apps
`ui.py new` copies (`packages/<side>_ui/start`) are held to what holds for any page (`starter_faults`): no colour,
corner, spacing or weight written as a number, no left and right where a start and an end are meant, no control drawn by
hand, a look for the finger wherever there is one for the pointer.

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
import check_real_components as real

ROOT = os.path.dirname(SCRIPT_DIR)
PLATFORM_READ_RE = re.compile(r"\bui::(?:platform|keys_system)\b")

# (a byte written back as a letter, or cut off a word as one)
BYTE_AS_CHAR_RE = re.compile(
    r"\bcode_unit_at\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*\)\s*\.\s*unsafe_to_char\(\)|\.\s*slice\(\s*0\s*,\s*1\s*\)"
)


def byte_as_char_faults(root, side):
    faults = []
    for pkg in (f"{side}_ui", f"{side}_ui/start"):
        for name, rel, path in d_arch.cl.sources(f"packages/{pkg}/src", root=root):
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
    for pkg in (f"{side}_tokens", f"{side}_ui", f"{side}_pages", f"{side}_ui/start"):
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


COUNTED_RE = re.compile(r"\bfor (\w+) = [^;{}]*;[^;]*;[^{]*\{")
CLOSURE_RE = re.compile(r"\bfn\s*\([^)]*\)[^{]*\{")


def loop_counter_faults(root, side):
    faults = []
    for pkg in (f"{side}_tokens", f"{side}_ui", f"{side}_pages"):
        for name, rel, path in d_arch.cl.sources(f"packages/{pkg}/src", root=root):
            stripped = d_arch.cl.read_stripped(path)
            for m in COUNTED_RE.finditer(stripped):
                body = d_arch._balanced_block(stripped, m.end() - 1)
                for f in CLOSURE_RE.finditer(body):
                    if re.search(rf"(?<![\w.]){m.group(1)}\b", d_arch._balanced_block(body, f.end() - 1)):
                        lineno = stripped[: m.start()].count("\n") + 1
                        faults.append(
                            f"[LOOP_COUNTER] {rel}:{lineno}: a function made in this loop reads its counter `{m.group(1)}`, which is past the last by the "
                            f"time it is called: `for {m.group(1)} in 0..<n`, whose every round has its own"
                        )
                        break
    return faults


# What holds for any page, on the desktop and on a phone alike.
PAGE_RULES = (
    d_arch.check_raw_colors, d_arch.check_raw_measures, d_arch.check_weight_literals, d_arch.check_way_bypass,
    d_arch.check_pointer_still, d_arch.check_logical_sides, d_arch.check_one_direction, d_arch.check_curves_and_presses,
)


def starter_faults(root, side):
    """The app `ui.py new` copies (`packages/<side>_ui/start`): who begins with it writes on the way it is written."""
    where = f"packages/{side}_ui/start/src"
    faults = [f.replace("desktop_tokens", f"{side}_tokens") for rule in PAGE_RULES for f in rule(root, (where,))]
    for _name, rel, path in d_arch.cl.sources(where, root=root):
        with open(path, encoding="utf-8") as f:
            for lineno, call in real.found_in(f.read()):
                faults.append(f"[HAND_DRAWN] {rel}:{lineno}: `{call}(` is a control drawn by hand; use the library's component")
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
            for f in (*platform_read_faults(root, side), *byte_as_char_faults(root, side), *field_place_faults(root, side),
                      *loop_counter_faults(root, side), *starter_faults(root, side)):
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
