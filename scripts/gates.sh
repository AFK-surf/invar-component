#!/usr/bin/env bash
# The one list of gates, run before every commit and by CI.
set -euo pipefail
cd "$(dirname "$0")/.."
compiler="${PIONC:-pionc}"
result="$(mktemp)"
trap 'rm -f "$result"' EXIT

gate() {
  echo "+ pionc $*"
  local rc=0
  "$compiler" "$@" > "$result" || rc=$?
  python3 - "$1" "$result" "$rc" <<'PY'
import json
import re
import sys
with open(sys.argv[2]) as stream:
    raw = stream.read()
try:
    result = json.loads(raw)
except ValueError:
    sys.exit("Compiler gate printed no JSON:\n" + raw[-4000:])
for d in result.get("diagnostics", []):
    print(f"  {d.get('file', '')}:{d.get('line')}: {d.get('code')} {d.get('message', '')[:400]}")
for t in result.get("tests", []):
    if not t.get("ok"):
        print(f"  FAIL {t.get('name')}\n{t.get('output', '')[:3000]}")
rc = int(sys.argv[3])
if result.get("ok") is not True or rc != 0:
    sys.exit(f"Compiler gate failed (exit={rc}, ok={result.get('ok')})")
with open("pion.toml") as manifest:
    invar_revs = set(re.findall(r'AFK-surf/invar\.git",\s*rev\s*=\s*"([0-9a-f]{40})"', manifest.read()))
if len(invar_revs) != 1:
    sys.exit(f"Expected one pinned AFK-surf/invar rev in pion.toml, found {sorted(invar_revs)}")
invar_rev12 = next(iter(invar_revs))[:12]
# The pinned Invar facades import their namesakes from pion-packages.
facade_revisions = {"dmath": "1810d97be2f8", "utf16": "e8fb46d3bda3"}
for warning in result.get("warnings", []):
    if warning.get("code") != "W_DUPLICATE_PACKAGE":
        continue
    package = warning.get("package")
    if package not in facade_revisions:
        sys.exit(f"Unexpected duplicate package {package}")
    expected = [
        f"git https://github.com/AFK-surf/invar.git@{invar_rev12} (subdir packages/{package})",
        f"git https://github.com/AFK-surf/pion-packages.git@{facade_revisions[package]} (subdir packages/{package})",
    ]
    if sorted(warning.get("sources", [])) != sorted(expected):
        sys.exit(f"Unexpected duplicate sources for {package}")
if sys.argv[1] == "test" and (result.get("failed") != 0 or result.get("deps_skipped") != 0 or result.get("passed") != result.get("total")):
    sys.exit("Workspace has failing or skipped tests")
PY
}

gate fmt --check --json
gate check --json
for package in mobile_tokens mobile_ui mobile_audit mobile_pages; do
  gate check --target wasm32 --json "packages/$package"
done
# The picture program links the native renderer: type-checked here, run by hand (see README).
gate check --json packages/mobile_shots
gate check --json packages/mobile_bench
# The film program (its own package, as the two above): type-checked native and for wasm32, as the library is.
gate check --json packages/mobile_films
gate check --target wasm32 --json packages/mobile_films
# The tool packages lock Invar themselves: every manifest and lock at the root pion.toml's rev.
python3 scripts/check_invar_rev.py
gate test --json
# Glass is drawn in one place, the liquid glass atom (`mobile_ui/src/a_liquid_glass.pion`), behind the material
# switch; nothing imports Invar's `lg` or `glass` packages.
if grep -rn --include='*.pion' -E 'import "lg"|import "glass"' packages/; then
  echo "lg or glass package imported by the library" >&2
  exit 1
fi
if grep -rn --include='*.pion' -E 'Glass::|\.glass\(' packages/ | grep -v '^packages/mobile_ui/src/a_liquid_glass\.pion:'; then
  echo "glass drawn outside packages/mobile_ui/src/a_liquid_glass.pion" >&2
  exit 1
fi
python3 scripts/check_hygiene.py "$@"
# Only atoms paint: styling past atoms (and layout in pages) only falls (scripts/layers_known.txt).
python3 scripts/check_layers.py
# Real dependency direction, foundation isolation, and production/test isolation (zero waivers).
python3 scripts/check_arch.py
# Every public component reached by the showcase app (mobile_pages/src/showcase*.pion).
python3 scripts/check_showcase.py
# Red/green counterexample selftest for layering, architecture, and Playground strict gates.
python3 scripts/selftest_gates.py
# Strict Playground gate when packages/mobile_playground is present (never --partial).
if [ -d packages/mobile_playground ]; then
  echo "+ python3 packages/mobile_playground/registry.py"
  python3 packages/mobile_playground/registry.py
  gate check --json packages/mobile_playground
  gate check --target wasm32 --json packages/mobile_playground
  gate test --deps --json packages/mobile_playground
else
  echo "skip mobile_playground gate: packages/mobile_playground not present"
fi
