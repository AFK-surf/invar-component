"""Check that every manifest and lock file pins Invar at the root pion.toml's one rev.

The tool packages (mobile_shots, mobile_films, mobile_bench) are not workspace members: each has its own pion.toml and
pion.lock. Moving the root's Invar rev without them leaves the pictures, the films or the bench built against another
Invar. Compared with the root, never with a written-down rev.
"""
from pathlib import Path
import re
import sys

root = Path(__file__).resolve().parent.parent
invar_git = "https://github.com/AFK-surf/invar.git"
manifest_rev = re.compile(r'"' + re.escape(invar_git) + r'"\s*,\s*rev\s*=\s*"([^"]*)"')
any_invar = re.compile(re.escape(invar_git))


def manifest_revs(path):
    text = path.read_text()
    revs = manifest_rev.findall(text)
    # (each mention of the Invar git a rev beside it: none left to a branch or a tag)
    if len(any_invar.findall(text)) != len(revs):
        sys.exit(f"{path.relative_to(root)}: an AFK-surf/invar dependency without a rev")
    return revs


def lock_revs(path):
    out = []
    for block in path.read_text().split("[[package]]")[1:]:
        git = re.search(r'^git\s*=\s*"([^"]*)"', block, re.M)
        if not git or git.group(1) != invar_git:
            continue
        name = re.search(r'^name\s*=\s*"([^"]*)"', block, re.M)
        rev = re.search(r'^rev\s*=\s*"([^"]*)"', block, re.M)
        ref = re.search(r'^ref\s*=\s*"([^"]*)"', block, re.M)
        out.append((name.group(1) if name else "?", rev.group(1) if rev else "", ref.group(1) if ref else ""))
    return out


root_revs = set(manifest_revs(root / "pion.toml"))
if len(root_revs) != 1 or not re.fullmatch(r"[0-9a-f]{40}", next(iter(root_revs))):
    sys.exit(f"Expected one pinned 40-hex AFK-surf/invar rev in pion.toml, found {sorted(root_revs)}")
pinned = next(iter(root_revs))

faults = []
manifests = [root / "pion.toml"] + sorted((root / "packages").glob("*/pion.toml"))
locks = [p for p in [root / "pion.lock"] + sorted((root / "packages").glob("*/pion.lock")) if p.exists()]
for path in manifests:
    for rev in manifest_revs(path):
        if rev != pinned:
            faults.append(f"{path.relative_to(root)}: invar rev {rev}, the root's {pinned}")
for path in locks:
    entries = lock_revs(path)
    if not entries:
        faults.append(f"{path.relative_to(root)}: no AFK-surf/invar package locked")
    for name, rev, ref in entries:
        if rev != pinned or ref != f"rev:{pinned}":
            faults.append(f"{path.relative_to(root)}: {name} locked at rev {rev} ({ref}), the root's {pinned}")
# (a tool package with a manifest of its own and no lock of its own: built against whatever resolves then)
for path in sorted((root / "packages").glob("*/pion.toml")):
    if manifest_revs(path) and not (path.parent / "pion.lock").exists():
        faults.append(f"{path.relative_to(root)}: pins invar itself but has no pion.lock beside it")

if faults:
    sys.exit("Invar rev differs from the root pion.toml:\n  " + "\n  ".join(faults))
print(f"invar rev {pinned[:12]} in {len(manifests)} manifest(s) and {len(locks)} lock(s)")
