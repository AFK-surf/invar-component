"""Check that every manifest and lock file pins Invar at the root pion.toml's one rev,
that no manifest or lock file still references the retired mobile or component repository, and that
every CI workflow, the playground's tools and the guide's manifest name one Pion compiler (`PION_SHA`).

The tool packages (desktop_shots, desktop_bench, mobile_shots, mobile_films, mobile_bench, playground,
playground_window) are not workspace members: each has its own pion.toml and pion.lock. Moving the root's Invar rev
without them leaves tools built against another Invar. Compared with the root, never with a written-down rev.

usage: python3 scripts/check_invar_rev.py [--root DIR]
"""
import argparse
from pathlib import Path
import re
import sys

INVAR_GIT = "https://github.com/AFK-surf/invar.git"
RETIRED_REPO_RE = re.compile(r"AFK-surf/(?:invar-mobile|invar-component)(?:\.git)?(?=$|[\s\"'/?#])", re.I)
MANIFEST_REV = re.compile(r'"' + re.escape(INVAR_GIT) + r'"\s*,\s*rev\s*=\s*"([^"]*)"')
PION_SHA = re.compile(r"\bPION_SHA(?::\s*|=\$\{PION_SHA:-)([0-9a-f]{40})\b")
ANY_INVAR = re.compile(re.escape(INVAR_GIT))


def manifest_revs(path, root):
    text = path.read_text(encoding="utf-8")
    revs = MANIFEST_REV.findall(text)
    # (each mention of the Invar git a rev beside it: none left to a branch or a tag)
    if len(ANY_INVAR.findall(text)) != len(revs):
        raise ValueError(f"{path.relative_to(root)}: an AFK-surf/invar dependency without a rev")
    return revs


def lock_revs(path):
    out = []
    for block in path.read_text(encoding="utf-8").split("[[package]]")[1:]:
        git = re.search(r'^git\s*=\s*"([^"]*)"', block, re.M)
        if not git or git.group(1) != INVAR_GIT:
            continue
        name = re.search(r'^name\s*=\s*"([^"]*)"', block, re.M)
        rev = re.search(r'^rev\s*=\s*"([^"]*)"', block, re.M)
        ref = re.search(r'^ref\s*=\s*"([^"]*)"', block, re.M)
        out.append((name.group(1) if name else "?", rev.group(1) if rev else "", ref.group(1) if ref else ""))
    return out


def check_invar_rev(root=None):
    root = Path(root).resolve() if root else Path(__file__).resolve().parent.parent
    try:
        root_revs = set(manifest_revs(root / "pion.toml", root))
    except ValueError as e:
        print(str(e), file=sys.stderr)
        return 1
    if len(root_revs) != 1 or not re.fullmatch(r"[0-9a-f]{40}", next(iter(root_revs))):
        print(f"Expected one pinned 40-hex AFK-surf/invar rev in pion.toml, found {sorted(root_revs)}", file=sys.stderr)
        return 1
    pinned = next(iter(root_revs))

    faults = []
    manifests = [root / "pion.toml"] + sorted((root / "packages").glob("*/pion.toml")) + sorted((root / "website").glob("**/pion.toml"))
    root_lock = root / "pion.lock"
    if not root_lock.exists():
        faults.append("pion.lock: missing root lock file")
    locks = [p for p in [root_lock] + sorted((root / "packages").glob("*/pion.lock")) + sorted((root / "website").glob("**/pion.lock")) if p.exists()]
    for path in manifests:
        text = path.read_text(encoding="utf-8")
        if retired := RETIRED_REPO_RE.search(text):
            faults.append(f"{path.relative_to(root)}: still references retired external {retired.group()} (use local path)")
        try:
            revs = manifest_revs(path, root)
        except ValueError as e:
            faults.append(str(e))
            continue
        for rev in revs:
            if rev != pinned:
                faults.append(f"{path.relative_to(root)}: invar rev {rev}, the root's {pinned}")
    for path in locks:
        text = path.read_text(encoding="utf-8")
        if retired := RETIRED_REPO_RE.search(text):
            faults.append(f"{path.relative_to(root)}: still locks retired external {retired.group()} (regenerate lock)")
        entries = lock_revs(path)
        if not entries:
            faults.append(f"{path.relative_to(root)}: no AFK-surf/invar package locked")
        for name, rev, ref in entries:
            if rev != pinned or ref != f"rev:{pinned}":
                faults.append(f"{path.relative_to(root)}: {name} locked at rev {rev} ({ref}), the root's {pinned}")
    # (a tool package with a manifest of its own and no lock of its own: built against whatever resolves then)
    for path in sorted((root / "packages").glob("*/pion.toml")) + sorted((root / "website").glob("**/pion.toml")):
        try:
            has_invar = bool(manifest_revs(path, root))
        except ValueError:
            has_invar = False
        if has_invar and not (path.parent / "pion.lock").exists():
            faults.append(f"{path.relative_to(root)}: pins invar itself but has no pion.lock beside it")

    compilers = {
        str(path.relative_to(root)): set(PION_SHA.findall(path.read_text(encoding="utf-8")))
        for path in [*sorted((root / ".github" / "workflows").glob("*.yml")), root / "packages/playground/pion-env.sh", root / "packages/invar_guide/pion.toml"]
        if path.exists()
    }
    if len(set().union(*compilers.values())) > 1:
        named = "\n  ".join(f"{name}: {', '.join(sorted(shas))}" for name, shas in compilers.items() if shas)
        print(f"More than one Pion compiler (PION_SHA):\n  {named}", file=sys.stderr)
        return 1

    if faults:
        print("Invar rev differs from the root pion.toml:\n  " + "\n  ".join(faults), file=sys.stderr)
        return 1
    print(f"invar rev {pinned[:12]} in {len(manifests)} manifest(s) and {len(locks)} lock(s)")
    return 0


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--root", default=None)
    args = parser.parse_args()
    return check_invar_rev(root=args.root)


if __name__ == "__main__":
    raise SystemExit(main())
