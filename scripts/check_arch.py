#!/usr/bin/env python3
"""Architecture dependency and isolation gate for invar-mobile.

Reuses `scripts/check_layers.py`'s lexical comment/string stripper and atom classification.
Enforces zero-tolerance rules (no baseline waiver file):
  1. Package manifest (`pion.toml`) and source `import` dependency direction, checking production and `*_test.pion`
     files separately; plus pure-logic modules forbidden from importing UI/view/host packages.
  2. Shared foundation files (`text.pion`, `base.pion`) forbidden from reading component/business token files.
  3. Atoms (`a_*.pion`, `base.pion`, `text.pion`) forbidden from calling higher-layer `mobile_ui` functions or
     generic constructors (e.g. `pub fn SnapCarousel[T : Eq](`).
  4. Production/test isolation: zero module-level mutable `Ref`/`Signal` state (including multiline bindings) or
     undocumented test-only hooks in non-test `.pion` files.

usage: python3 scripts/check_arch.py [--root DIR]
"""
import argparse
import os
import re
import sys

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
if SCRIPT_DIR not in sys.path:
    sys.path.insert(0, SCRIPT_DIR)

import check_layers as cl

TOOL_PACKAGES = {
    "mobile_playground",
    "mobile_shots",
    "mobile_films",
    "mobile_bench",
}

PROD_FORBIDDEN_DEPS = {
    "mobile_tokens": {"mobile_ui", "mobile_pages", "mobile_audit"} | TOOL_PACKAGES,
    "mobile_ui": {"mobile_pages", "mobile_audit"} | TOOL_PACKAGES,
    "mobile_pages": {"mobile_audit"} | TOOL_PACKAGES,
}

TEST_FORBIDDEN_DEPS = {
    "mobile_tokens": {"mobile_ui", "mobile_pages"} | TOOL_PACKAGES,
    "mobile_ui": {"mobile_pages"} | TOOL_PACKAGES,
    "mobile_pages": TOOL_PACKAGES,
}

PURE_LOGIC_FORBIDDEN_IMPORTS = {
    "view",
    "ui",
    "paint",
    "motion",
    "icons",
    "nav",
    "hostapi",
}

PURE_LOGIC_NAME_RE = re.compile(
    r"^(?:amount_edit|calendar.*|.*_(?:edit|math|calc|core|logic|model))\.pion$"
)

FOUNDATION_FILES = ("text.pion", "base.pion")

CORE_TOKEN_FILES = {
    "theme.pion",
    "type.pion",
    "motion.pion",
    "platform.pion",
    "metrics.pion",
    "page.pion",
    "scroll_edge.pion",
    "title_fold.pion",
    "a_surface.pion",
}

IMPORT_RE = re.compile(r'^\s*import\s+"([^"]+)"', re.M)
TOP_DECL_RE = re.compile(
    r"^(?:pub\s+)?(fn|let|enum|struct|type)\s+([A-Za-z_][A-Za-z0-9_]*)(?:\s*\[[^\]]*\])?(?!\s*::)",
    re.S,
)
TOP_FN_RE = re.compile(
    r"^(?:pub\s+)?fn\s+([A-Za-z_][A-Za-z0-9_]*)\s*(?:\[[^\]]*\])?\s*\(",
    re.S,
)
CALL_RE = re.compile(r"(?<![:\w.])([A-Za-z_][A-Za-z0-9_]*)\s*(?:\[[^\]]*\])?\s*\(", re.S)
TOKEN_REF_RE = re.compile(r"\bmobile_tokens::([A-Za-z_][A-Za-z0-9_]*)")
LOCAL_BIND_RE = re.compile(r"\blet\s+(?:mut\s+)?([A-Za-z_][A-Za-z0-9_]*)\b")
LOCAL_TUPLE_BIND_RE = re.compile(r"\blet\s+\(([^)]+)\)")
PARAM_BIND_RE = re.compile(r"\b([a-z_][A-Za-z0-9_]*)\s*[~?]?\s*:")
GLOBAL_MUT_RE = re.compile(r"\b(?:Ref\s*\[|ref_new\s*\(|signals::signal\s*\()")
TEST_HOOK_NAME_RE = re.compile(
    r"(?:_(?:test|probe|spy|mock|debug_count|measured)\b|^reset_.*_count\b)"
)
WINDOW_SIZE_RE = re.compile(r"\.window_[wh]\s*\(")
# Explicit allowlist of non-overlay files permitted to read raw window dimensions.
# Every overlay (Sheet, ShareSheet, DateSheet, Dialog, Alert, ColorPicker, Menu,
# Popover, EditMenu, ImageViewer, Toast, FAB, Toolbar) must use `base_overlay_room`
# / `base_overlay_size` so embedded phone frames inside wide windows stay bounded.
WINDOW_SIZE_WHITELIST = {
    "base.pion",
    "page_inset.pion",
    "nav_stack.pion",
    "list.pion",
    "list_reorder.pion",
    "m_section.pion",
    "m_media_strip.pion",
    "media_picker_field.pion",
    "composer.pion",
    "swipe_tabs.pion",
    # (insets that follow the window's width, as page_inset's: what a PageInset laid in, a grey group's group_x)
    "a_surface.pion",
    "mood_pad.pion",
}


def parse_manifest_deps(toml_path):
    """Return `(prod_deps, dev_deps)` sets parsed from a `pion.toml` file."""
    prod = set()
    dev = set()
    if not os.path.exists(toml_path):
        return prod, dev
    section = None
    with open(toml_path, encoding="utf-8") as f:
        for raw in f:
            line = raw.split("#", 1)[0].strip()
            if not line:
                continue
            if line.startswith("[") and line.endswith("]"):
                section = line[1:-1].strip()
                continue
            if section in ("dependencies", "dev-dependencies") and "=" in line:
                dep = line.split("=", 1)[0].strip().strip('"')
                if dep:
                    if section == "dependencies":
                        prod.add(dep)
                    else:
                        dev.add(dep)
    return prod, dev


def top_level_statements(stripped_text, include_bodies=False):
    """Yield `(start_line, statement_text)` for each top-level (brace-depth 0) statement.

    Properly accumulates multiline bindings (e.g. `let\\n  x : Ref[Int] =\\n  ref_new(0)`) and ignores `{...}` inside
    parameter lists (e.g. default closure `on_laid~ = fn() { () }`). When `include_bodies=True`, retains the full body
    inside `{...}` so callers can scope local bindings and multiline calls per top-level function.
    """
    lines = stripped_text.splitlines()
    depth = 0
    paren_depth = 0
    buf = []
    start_line = 1
    top_starter = re.compile(r"^(?:pub\s+)?(?:fn|let|enum|struct|type|import|test)\b")

    def flush():
        nonlocal buf
        if buf:
            text = "\n".join(buf).strip()
            if text:
                yield start_line, text
            buf = []

    for lineno, line in enumerate(lines, 1):
        s = line.strip()
        if depth == 0 and paren_depth == 0:
            if not s or s.startswith("#"):
                continue
            if top_starter.match(s) and buf:
                yield from flush()
            if not buf:
                start_line = lineno
            buf.append(line)
        elif (include_bodies or paren_depth > 0) and buf:
            buf.append(line)
        # Update paren and brace depth across the line
        for ch in line:
            if ch == "(":
                paren_depth += 1
            elif ch == ")":
                paren_depth = max(0, paren_depth - 1)
            elif ch == "{":
                depth += 1
            elif ch == "}":
                depth = max(0, depth - 1)
                if depth == 0 and paren_depth == 0 and buf:
                    yield from flush()
    if depth == 0 and paren_depth == 0:
        yield from flush()


def check_package_deps(root):
    faults = []
    for pkg in ("mobile_tokens", "mobile_ui", "mobile_pages"):
        toml_path = os.path.join(root, "packages", pkg, "pion.toml")
        prod_deps, dev_deps = parse_manifest_deps(toml_path)
        for dep in sorted(prod_deps & PROD_FORBIDDEN_DEPS[pkg]):
            faults.append(f"[DEP_MANIFEST] packages/{pkg}/pion.toml: [dependencies] forbids {dep}")
        for dep in sorted(dev_deps & TEST_FORBIDDEN_DEPS[pkg]):
            faults.append(f"[DEP_MANIFEST] packages/{pkg}/pion.toml: [dev-dependencies] forbids {dep}")

        rel_dir = f"packages/{pkg}/src"
        for name, rel, path in cl.sources(rel_dir, root=root, include_tests=True):
            is_test = name.endswith("_test.pion")
            with open(path, encoding="utf-8") as f:
                no_comments = cl.strip_pion_source(f.read(), keep_strings=True)
            imports = IMPORT_RE.findall(no_comments)
            forbidden = TEST_FORBIDDEN_DEPS[pkg] if is_test else PROD_FORBIDDEN_DEPS[pkg]
            for imp in imports:
                if imp in forbidden:
                    kind = "test" if is_test else "prod"
                    faults.append(f"[DEP_IMPORT] {rel} ({kind}): forbidden import \"{imp}\"")
            if not is_test and PURE_LOGIC_NAME_RE.match(name):
                for imp in imports:
                    if imp in PURE_LOGIC_FORBIDDEN_IMPORTS:
                        faults.append(f"[DEP_PURE_LOGIC] {rel}: pure logic module forbids import \"{imp}\"")
    return faults


def check_foundation_tokens(root):
    faults = []
    tok_defs = {}
    for name, _rel, path in cl.sources("packages/mobile_tokens/src", root=root):
        with open(path, encoding="utf-8") as f:
            stripped = cl.strip_pion_source(f.read())
        for _ln, stmt in top_level_statements(stripped):
            if stmt.startswith("pub "):
                m = TOP_DECL_RE.match(stmt)
                if m:
                    tok_defs[m.group(2)] = name

    for fname in FOUNDATION_FILES:
        path = os.path.join(root, "packages", "mobile_ui", "src", fname)
        if not os.path.exists(path):
            continue
        with open(path, encoding="utf-8") as f:
            stripped = cl.strip_pion_source(f.read())
        for lineno, line in enumerate(stripped.splitlines(), 1):
            for sym in TOKEN_REF_RE.findall(line):
                def_file = tok_defs.get(sym)
                if def_file and def_file not in CORE_TOKEN_FILES:
                    faults.append(
                        f"[DEP_FOUNDATION_TOKEN] packages/mobile_ui/src/{fname}:{lineno}: "
                        f"foundation file reads business token mobile_tokens::{sym} (defined in {def_file})"
                    )
    return faults


def check_atom_ui_calls(root):
    faults = []
    non_atom_fns = {}
    for name, _rel, path in cl.sources("packages/mobile_ui/src", root=root):
        if cl.is_atom(name):
            continue
        with open(path, encoding="utf-8") as f:
            stripped = cl.strip_pion_source(f.read())
        for _ln, stmt in top_level_statements(stripped):
            m = TOP_FN_RE.match(stmt)
            if m:
                non_atom_fns[m.group(1)] = name

    for name, rel, path in cl.sources("packages/mobile_ui/src", root=root):
        if not cl.is_atom(name):
            continue
        with open(path, encoding="utf-8") as f:
            stripped = cl.strip_pion_source(f.read())
        own_syms = set()
        stmts = list(top_level_statements(stripped, include_bodies=True))
        for _ln, stmt in stmts:
            m = TOP_DECL_RE.match(stmt)
            if m:
                own_syms.add(m.group(2))
        for start_line, stmt in stmts:
            local_syms = set(LOCAL_BIND_RE.findall(stmt)) | set(PARAM_BIND_RE.findall(stmt))
            for grp in LOCAL_TUPLE_BIND_RE.findall(stmt):
                local_syms.update(re.findall(r"\b([a-z_][A-Za-z0-9_]*)\b", grp))
            for m in CALL_RE.finditer(stmt):
                sym = m.group(1)
                if sym in own_syms or sym in local_syms:
                    continue
                src_file = non_atom_fns.get(sym)
                if src_file:
                    lineno = start_line + stmt[: m.start()].count("\n")
                    faults.append(
                        f"[DEP_ATOM_UI_CALL] {rel}:{lineno}: atom calls higher-layer UI symbol {sym} (defined in {src_file})"
                    )
    return faults


def check_test_isolation(root):
    faults = []
    for pkg in ("mobile_tokens", "mobile_ui", "mobile_pages"):
        for _name, rel, path in cl.sources(f"packages/{pkg}/src", root=root):
            with open(path, encoding="utf-8") as f:
                stripped = cl.strip_pion_source(f.read())
            for lineno, stmt in top_level_statements(stripped):
                m = TOP_DECL_RE.match(stmt)
                if not m:
                    continue
                kind, sym = m.group(1), m.group(2)
                if kind == "let" and GLOBAL_MUT_RE.search(stmt):
                    faults.append(
                        f"[TEST_ISO_GLOBAL_REF] {rel}:{lineno}: production file declares module-level mutable ref/signal `{sym}`"
                    )
                if not stmt.startswith("pub ") and kind in ("fn", "let") and TEST_HOOK_NAME_RE.search(sym):
                    faults.append(
                        f"[TEST_ISO_HOOK] {rel}:{lineno}: production file declares undocumented test hook `{sym}`"
                    )
    return faults


def check_window_size_usage(root):
    faults = []
    for name, rel, path in cl.sources("packages/mobile_ui/src", root=root):
        if name in WINDOW_SIZE_WHITELIST:
            continue
        with open(path, encoding="utf-8") as f:
            stripped = cl.strip_pion_source(f.read())
        for m in WINDOW_SIZE_RE.finditer(stripped):
            lineno = stripped[: m.start()].count("\n") + 1
            faults.append(
                f"[OVERLAY_WINDOW_SIZE] {rel}:{lineno}: direct `{m.group(0).strip()}` call outside WINDOW_SIZE_WHITELIST (use `base_overlay_room` / `base_overlay_size`)"
            )
    return faults


def check_arch(root=cl.ROOT):
    faults = []
    faults.extend(check_package_deps(root))
    faults.extend(check_foundation_tokens(root))
    faults.extend(check_atom_ui_calls(root))
    faults.extend(check_test_isolation(root))
    faults.extend(check_window_size_usage(root))
    for f in faults:
        print("check_arch: " + f)
    if faults:
        print(f"check_arch: {len(faults)} violation(s) (FAILED)")
        return 1
    print("check_arch: passed (0 violations)")
    return 0


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", default=cl.ROOT)
    args = parser.parse_args()
    return check_arch(root=os.path.abspath(args.root))


if __name__ == "__main__":
    sys.exit(main())
