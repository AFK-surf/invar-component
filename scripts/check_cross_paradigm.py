#!/usr/bin/env python3
"""Zero-waiver cross-paradigm isolation gate for invar-component.

Desktop (`packages/desktop_*`) and Mobile (`packages/mobile_*`) are strictly isolated paradigms:
  - No `packages/desktop_*` manifest or `.pion` source (production or `*_test.pion`) may depend on or import any
    `mobile_*` package (`[DEP_CROSS_PARADIGM]`).
  - No `packages/mobile_*` manifest or `.pion` source (production or `*_test.pion`) may depend on or import any
    `desktop_*` package (`[DEP_CROSS_PARADIGM]`).
  - Only `packages/playground` may depend on both paradigms.
  - The root `pion.toml` must not reference external `AFK-surf/invar-mobile.git` or mix invalid paradigm paths.

usage: python3 scripts/check_cross_paradigm.py [--root DIR]
"""
import argparse
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

_LEX_RE = re.compile(
    r"//[^\n]*|/\*|\*/|\"(?:\\.|[^\"\\])*\"|'(?:\\.|[^'\\])*'",
    re.S,
)
IMPORT_RE = re.compile(r'^\s*import\s+"([^"]+)"', re.M)
TOML_DEP_KEY_RE = re.compile(r'^\s*([A-Za-z0-9_-]+)\s*=', re.M)
TOML_PATH_RE = re.compile(r'(?:path|subdir)\s*=\s*"([^"]+)"')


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


def parse_manifest_deps(text):
    """Return set of dependency package names and path/subdir targets from a pion.toml."""
    clean = strip_toml_comments(text)
    deps = set()
    section = ""
    for line in clean.splitlines():
        s = line.strip()
        if not s:
            continue
        if s.startswith("[") and s.endswith("]"):
            section = s[1:-1].strip()
            continue
        if section in ("dependencies", "dev-dependencies", "build-dependencies", "workspace.dependencies"):
            m = TOML_DEP_KEY_RE.match(s)
            if m:
                deps.add(m.group(1))
            for pm in TOML_PATH_RE.finditer(s):
                target = pm.group(1).rstrip("/").split("/")[-1]
                if target:
                    deps.add(target)
    return deps


def paradigm_of(pkg_name):
    if pkg_name.startswith("desktop_"):
        return "desktop"
    if pkg_name.startswith("mobile_"):
        return "mobile"
    return None


def cross_paradigm_faults(root=ROOT):
    faults = []
    root_manifest = os.path.join(root, "pion.toml")
    if os.path.isfile(root_manifest):
        raw = open(root_manifest, encoding="utf-8").read()
        clean = strip_toml_comments(raw)
        if "AFK-surf/invar-mobile.git" in clean:
            faults.append("[DEP_CROSS_PARADIGM] pion.toml: external AFK-surf/invar-mobile.git reference is forbidden")
        for m in re.finditer(r'^\s*(desktop_[A-Za-z0-9_-]+)\s*=\s*\{[^}]*path\s*=\s*"([^"]+)"', clean, re.M):
            if "mobile_" in m.group(2):
                faults.append(f"[DEP_CROSS_PARADIGM] pion.toml: {m.group(1)} points into {m.group(2)}")
        for m in re.finditer(r'^\s*(mobile_[A-Za-z0-9_-]+)\s*=\s*\{[^}]*path\s*=\s*"([^"]+)"', clean, re.M):
            if "desktop_" in m.group(2):
                faults.append(f"[DEP_CROSS_PARADIGM] pion.toml: {m.group(1)} points into {m.group(2)}")

    packages_dir = os.path.join(root, "packages")
    if not os.path.isdir(packages_dir):
        return faults

    for pkg_name in sorted(os.listdir(packages_dir)):
        pkg_dir = os.path.join(packages_dir, pkg_name)
        if not os.path.isdir(pkg_dir):
            continue
        side = paradigm_of(pkg_name)
        forbidden_prefix = "mobile_" if side == "desktop" else ("desktop_" if side == "mobile" else None)

        manifest = os.path.join(pkg_dir, "pion.toml")
        manifest_deps = set()
        if os.path.isfile(manifest):
            raw = open(manifest, encoding="utf-8").read()
            manifest_deps = parse_manifest_deps(raw)
            rel_m = os.path.relpath(manifest, root)
            if forbidden_prefix:
                for dep in sorted(manifest_deps):
                    if dep.startswith(forbidden_prefix):
                        faults.append(
                            f"[DEP_CROSS_PARADIGM] {rel_m}: {side} package `{pkg_name}` must not depend on `{dep}`"
                        )
            elif pkg_name != "playground":
                has_d = any(d.startswith("desktop_") for d in manifest_deps)
                has_m = any(d.startswith("mobile_") for d in manifest_deps)
                if has_d and has_m:
                    faults.append(
                        f"[DEP_CROSS_PARADIGM] {rel_m}: only `packages/playground` may depend on both desktop_* and mobile_*"
                    )

        if not forbidden_prefix and pkg_name == "playground":
            continue

        for dirpath, dirnames, filenames in os.walk(pkg_dir):
            dirnames[:] = sorted(d for d in dirnames if d not in (".pion", "target", "node_modules"))
            for fn in sorted(filenames):
                if not fn.endswith(".pion"):
                    continue
                fpath = os.path.join(dirpath, fn)
                rel = os.path.relpath(fpath, root)
                clean = strip_pion_comments(open(fpath, encoding="utf-8").read())
                imports = set(IMPORT_RE.findall(clean))
                if forbidden_prefix:
                    for imp in sorted(imports):
                        top = imp.split("/")[0]
                        if top.startswith(forbidden_prefix):
                            faults.append(
                                f"[DEP_CROSS_PARADIGM] {rel}: {side} source must not import `{imp}`"
                            )
                else:
                    has_d = any(imp.split("/")[0].startswith("desktop_") for imp in imports)
                    has_m = any(imp.split("/")[0].startswith("mobile_") for imp in imports)
                    if has_d and has_m:
                        faults.append(
                            f"[DEP_CROSS_PARADIGM] {rel}: only `packages/playground` may import both desktop_* and mobile_*"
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
