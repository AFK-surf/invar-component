#!/usr/bin/env python3
"""Zero-waiver cross-paradigm isolation gate for invar-ui.

Desktop (`packages/desktop_*`) and Mobile (`packages/mobile_*`) are strictly isolated paradigms:
  - No `packages/desktop_*` manifest or `.pion` source (production or `*_test.pion`) may depend on or import any
    `mobile_*` package, directly, via dependency rename aliases, via `[workspace.dependencies]`, or transitively
    through an intermediate package (`[DEP_CROSS_PARADIGM]`).
  - No `packages/mobile_*` manifest or `.pion` source (production or `*_test.pion`) may depend on or import any
    `desktop_*` package, directly, via aliases, or transitively (`[DEP_CROSS_PARADIGM]`).
  - Only `packages/playground` may reach both `desktop_*` and `mobile_*`, and `packages/playground_window`, its native
    entry, through it alone: a component of either side named there is a fault.
  - What people read and copy names no package of the other half, and not the word that asks `ui.py` for it, comments too: the
    guide and the starter in `packages/desktop_ui`, and those in `packages/mobile_ui` (`[DOC_CROSS_PARADIGM]`).
  - No manifest may reference the retired mobile or component repositories (with or without `.git`).

usage: python3 scripts/check_cross_paradigm.py [--root DIR]
"""
import argparse
from collections import deque
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# The one package beside the playground that shows what it shows.
PLAYGROUND_WINDOW = "playground_window"

_LEX_RE = re.compile(
    r"//[^\n]*|/\*|\*/|\"(?:\\.|[^\"\\])*\"|'(?:\\.|[^'\\])*'",
    re.S,
)
IMPORT_RE = re.compile(r'^\s*import\s+"([^"]+)"', re.M)
RETIRED_REPO_RE = re.compile(r"AFK-surf/(?:invar-mobile|invar-component)(?:\.git)?(?=$|[\s\"'/?#])", re.I)

_KV_RE = re.compile(r'^\s*([A-Za-z0-9_-]+)\s*=\s*(.+)$')
_STR_FIELD_RE = re.compile(r'\b(package|path|subdir|git)\s*=\s*"([^"]+)"')
_WORKSPACE_TRUE_RE = re.compile(r'\bworkspace\s*=\s*true\b')


def strip_pion_comments(text):
    """Strip // and /* ... */ comments while preserving string literals and newlines."""
    out = []
    pos = 0
    depth = 0
    for m in _LEX_RE.finditer(text):
        tok = m.group(0)
        if depth == 0:
            out.append(text[pos : m.start()])
        else:
            out.append("\n" * text[pos : m.start()].count("\n"))
        pos = m.end()
        if tok == "/*":
            depth += 1
        elif tok == "*/":
            if depth > 0:
                depth -= 1
        elif tok.startswith("//"):
            pass
        else:
            if depth == 0:
                out.append(tok)
            else:
                out.append("\n" * tok.count("\n"))
    if depth == 0:
        out.append(text[pos:])
    return "".join(out)


def strip_toml_comments(text):
    lines = []
    for line in text.splitlines():
        in_str = False
        esc = False
        cut = len(line)
        for i, ch in enumerate(line):
            if esc:
                esc = False
                continue
            if ch == "\\" and in_str:
                esc = True
                continue
            if ch == '"':
                in_str = not in_str
            elif ch == "#" and not in_str:
                cut = i
                break
        lines.append(line[:cut])
    return "\n".join(lines)


def _path_leaf(val):
    if not val:
        return None
    leaf = val.rstrip("/").split("/")[-1]
    return leaf or None


def parse_toml_dep_entries(text, target_sections):
    """Parse dependency entries from target sections (both inline tables and `[section.<alias>]` subtables).

    Returns dict: alias -> {"package": str|None, "path": str|None, "subdir": str|None, "git": str|None, "workspace": bool}.
    """
    clean = strip_toml_comments(text)
    entries = {}
    section = ""
    subtable_alias = None

    def ensure(alias):
        if alias not in entries:
            entries[alias] = {"package": None, "path": None, "subdir": None, "git": None, "workspace": False}
        return entries[alias]

    for raw in clean.splitlines():
        s = raw.strip()
        if not s:
            continue
        if s.startswith("[") and s.endswith("]"):
            hdr = s[1:-1].strip()
            section = hdr
            subtable_alias = None
            for base in target_sections:
                prefix = base + "."
                if hdr.startswith(prefix):
                    sub = hdr[len(prefix) :].strip().strip('"').strip("'")
                    if sub and "." not in sub:
                        section = base
                        subtable_alias = sub
                        ensure(sub)
                    break
            continue

        if section not in target_sections:
            continue

        m = _KV_RE.match(s)
        if not m:
            continue
        key, rhs = m.group(1), m.group(2).strip()

        if subtable_alias is not None:
            ent = ensure(subtable_alias)
            if key in ("package", "path", "subdir", "git"):
                sm = re.match(r'^"([^"]*)"$', rhs)
                if sm:
                    ent[key] = sm.group(1)
            elif key == "workspace" and rhs == "true":
                ent["workspace"] = True
        else:
            ent = ensure(key)
            for fm in _STR_FIELD_RE.finditer(rhs):
                ent[fm.group(1)] = fm.group(2)
            if _WORKSPACE_TRUE_RE.search(rhs):
                ent["workspace"] = True

    return entries


def resolve_entry_targets(alias, entry, ws_deps):
    """Resolve a single dependency entry (plus workspace.dependencies lookup) into real target package names."""
    targets = set()
    pkg = entry.get("package")
    if pkg:
        targets.add(pkg)
    for field in ("path", "subdir"):
        leaf = _path_leaf(entry.get(field))
        if leaf:
            targets.add(leaf)
    if entry.get("workspace"):
        ws_key = pkg or alias
        ws_ent = ws_deps.get(ws_key)
        if ws_ent:
            if ws_ent.get("package"):
                targets.add(ws_ent["package"])
            for field in ("path", "subdir"):
                leaf = _path_leaf(ws_ent.get(field))
                if leaf:
                    targets.add(leaf)
        targets.add(ws_key)
    if not targets:
        targets.add(alias)
    return targets


def paradigm_of(pkg_name):
    if pkg_name.startswith("desktop_"):
        return "desktop"
    if pkg_name.startswith("mobile_"):
        return "mobile"
    return None


def _bfs_find(graph, start, pred):
    """Return shortest path list [start, ..., target] where pred(target) holds (target != start), else None."""
    visited = {start}
    q = deque([(start, [start])])
    while q:
        cur, path = q.popleft()
        for nxt in sorted(graph.get(cur, ())):
            if nxt in visited:
                continue
            npath = path + [nxt]
            if pred(nxt):
                return npath
            visited.add(nxt)
            q.append((nxt, npath))
    return None


def doc_faults(root):
    """The guide and the starter of a half that name the other one."""
    faults = []
    for own, other in (("desktop", "mobile_\\w+|--phone"), ("mobile", "desktop_\\w+|--desktop")):
        for part in ("guide", "start"):
            for folder, dirs, files in os.walk(os.path.join(root, "packages", own + "_ui", part)):
                dirs[:] = sorted(d for d in dirs if d not in ("build", "dist"))
                for path in (os.path.join(folder, f) for f in sorted(files) if f.endswith((".md", ".pion", ".toml"))):
                    for at, line in enumerate(open(path, encoding="utf-8"), 1):
                        for named in re.findall(rf"(?<!\w)(?:{other})", line):
                            faults.append(f"[DOC_CROSS_PARADIGM] {os.path.relpath(path, root)}:{at}: names `{named}`, which is the other half's")
    return faults


def cross_paradigm_faults(root=ROOT):
    faults = doc_faults(root)
    ws_deps = {}
    root_manifest = os.path.join(root, "pion.toml")
    if os.path.isfile(root_manifest):
        raw = open(root_manifest, encoding="utf-8").read()
        clean = strip_toml_comments(raw)
        if retired := RETIRED_REPO_RE.search(clean):
            faults.append(f"[DEP_CROSS_PARADIGM] pion.toml: retired external {retired.group()} reference is forbidden")
        ws_deps = parse_toml_dep_entries(raw, ("workspace.dependencies",))
        for dep_key, ent in sorted(ws_deps.items()):
            targets = resolve_entry_targets(dep_key, ent, {})
            key_side = paradigm_of(dep_key)
            if key_side == "desktop" and any(paradigm_of(t) == "mobile" for t in targets):
                faults.append(f"[DEP_CROSS_PARADIGM] pion.toml: {dep_key} points into mobile target {sorted(targets)}")
            elif key_side == "mobile" and any(paradigm_of(t) == "desktop" for t in targets):
                faults.append(f"[DEP_CROSS_PARADIGM] pion.toml: {dep_key} points into desktop target {sorted(targets)}")

    packages_dir = os.path.join(root, "packages")
    if not os.path.isdir(packages_dir):
        return faults

    graph = {}  # pkg_name -> set of target pkg names
    pkg_names = sorted(d for d in os.listdir(packages_dir) if os.path.isdir(os.path.join(packages_dir, d)))

    for pkg_name in pkg_names:
        pkg_dir = os.path.join(packages_dir, pkg_name)
        edges = set()
        alias_map = {}

        manifest = os.path.join(pkg_dir, "pion.toml")
        if os.path.isfile(manifest):
            raw = open(manifest, encoding="utf-8").read()
            clean = strip_toml_comments(raw)
            rel_m = os.path.relpath(manifest, root)
            if retired := RETIRED_REPO_RE.search(clean):
                faults.append(f"[DEP_CROSS_PARADIGM] {rel_m}: retired external {retired.group()} reference is forbidden")
            entries = parse_toml_dep_entries(raw, ("dependencies", "dev-dependencies", "build-dependencies"))
            for alias, ent in sorted(entries.items()):
                targets = resolve_entry_targets(alias, ent, ws_deps)
                alias_map[alias] = targets
                edges.update(targets)

        if pkg_name != "playground":
            for dirpath, dirnames, filenames in os.walk(pkg_dir):
                dirnames[:] = sorted(d for d in dirnames if d not in (".pion", "target", "node_modules"))
                for fn in sorted(filenames):
                    if not fn.endswith(".pion"):
                        continue
                    fpath = os.path.join(dirpath, fn)
                    clean = strip_pion_comments(open(fpath, encoding="utf-8").read())
                    for imp in IMPORT_RE.findall(clean):
                        top = imp.split("/")[0]
                        if top in alias_map:
                            edges.update(alias_map[top])
                        else:
                            edges.add(top)

        edges.discard(pkg_name)
        graph[pkg_name] = edges

    # Evaluate direct and transitive paradigm reachability across the whole package graph.
    for pkg_name in pkg_names:
        if pkg_name == "playground":
            continue
        side = paradigm_of(pkg_name)
        if side == "desktop":
            bad = _bfs_find(graph, pkg_name, lambda t: paradigm_of(t) == "mobile")
            if bad:
                faults.append(
                    f"[DEP_CROSS_PARADIGM] desktop package `{pkg_name}` reaches mobile package via {' -> '.join(bad)}"
                )
        elif side == "mobile":
            bad = _bfs_find(graph, pkg_name, lambda t: paradigm_of(t) == "desktop")
            if bad:
                faults.append(
                    f"[DEP_CROSS_PARADIGM] mobile package `{pkg_name}` reaches desktop package via {' -> '.join(bad)}"
                )
        else:
            if pkg_name == PLAYGROUND_WINDOW:
                own = dict(graph)
                own[pkg_name] = graph[pkg_name] - {"playground"}
                if bad := _bfs_find(own, pkg_name, paradigm_of):
                    faults.append(
                        f"[DEP_CROSS_PARADIGM] `{pkg_name}` may reach components through `playground` alone, not via {' -> '.join(bad)}"
                    )
                continue
            d_path = _bfs_find(graph, pkg_name, lambda t: paradigm_of(t) == "desktop")
            m_path = _bfs_find(graph, pkg_name, lambda t: paradigm_of(t) == "mobile")
            if d_path and m_path:
                faults.append(
                    f"[DEP_CROSS_PARADIGM] non-playground package `{pkg_name}` bridges both paradigms "
                    f"({' -> '.join(d_path)} and {' -> '.join(m_path)})"
                )

    return faults


def check_cross_paradigm(root=ROOT):
    faults = cross_paradigm_faults(root=root)
    for f in faults:
        print("check_cross_paradigm: " + f)
    if faults:
        print(f"check_cross_paradigm: {len(faults)} violation(s) (FAILED)")
        return 1
    print("check_cross_paradigm: passed (0 violations)")
    return 0


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--root", default=ROOT)
    args = parser.parse_args()
    return check_cross_paradigm(root=os.path.abspath(args.root))


if __name__ == "__main__":
    sys.exit(main())
