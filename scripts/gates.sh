#!/usr/bin/env bash
# The one list of gates, run before every commit and by CI.
#
# usage: bash scripts/gates.sh [--commits BASE]
#   --commits BASE  also look over the commits since BASE (scripts/check_hygiene.py --commits).
#
# This is the minimal set the desktop foundation lands with: format, check (native and wasm32), every test, glass in
# one place, hygiene. The layer and architecture gates (check_layers / check_arch and their self-test) join this list
# as they land; keep it the only list CI runs.
set -euo pipefail
cd "$(dirname "$0")/.."
hygiene=()
while [ "$#" -gt 0 ]; do
  case "$1" in
    --commits)
      [ "$#" -ge 2 ] || { echo "gates.sh: --commits needs a base" >&2; exit 2; }
      hygiene+=(--commits "$2"); shift 2 ;;
    --commits=*) hygiene+=("$1"); shift ;;
    *) echo "gates.sh: unknown argument $1" >&2; exit 2 ;;
  esac
done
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
if sys.argv[1] == "test" and (result.get("failed") != 0 or result.get("deps_skipped") != 0 or result.get("passed") != result.get("total")):
    sys.exit("Workspace has failing or skipped tests")
PY
}

gate fmt --check --json
gate check --json
for package in desktop_tokens desktop_icon_pack desktop_ui; do
  gate check --target wasm32 --json "packages/$package"
done
gate test --json
# Glass is drawn in one place, the liquid glass atom (`desktop_ui/src/a_liquid_glass.pion`), behind the material switch;
# nothing imports Invar's `lg` or `glass` packages.
if grep -rn --include='*.pion' -E 'import "lg"|import "glass"' packages/; then
  echo "lg or glass package imported by the library" >&2
  exit 1
fi
if grep -rn --include='*.pion' -E 'Glass::|\.glass\(' packages/ | grep -v '^packages/desktop_ui/src/a_liquid_glass\.pion:'; then
  echo "glass drawn outside packages/desktop_ui/src/a_liquid_glass.pion" >&2
  exit 1
fi
# Only atoms paint: no molecule or organism file of desktop_ui sets a ground, an ink, a radius, an edge or a shadow.
if grep -ln --include='*.pion' -E '\.(ground|ink|radius|edge|shadow|corners|tint)\(' packages/desktop_ui/src/ \
  | grep -v -E '/(a_[a-z_]+|text|base)(_test)?\.pion$|/test_support_test\.pion$'; then
  echo "painting outside the atoms (a_*.pion, text.pion, base.pion) of desktop_ui" >&2
  exit 1
fi
# The layer below never reaches up: tokens import no desktop_ui.
if grep -rn --include='*.pion' 'import "desktop_ui"' packages/desktop_tokens packages/desktop_icon_pack; then
  echo "a lower layer imports desktop_ui" >&2
  exit 1
fi
python3 scripts/check_hygiene.py ${hygiene[@]+"${hygiene[@]}"}
