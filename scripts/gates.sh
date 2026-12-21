#!/usr/bin/env bash
# The one list of gates for invar-component, run before every commit and by CI.
#
# usage: bash scripts/gates.sh [--commits BASE] [--native-only]
#   --commits BASE  also look over the commits since BASE (scripts/check_hygiene.py --commits).
#   --native-only   only what depends on the machine: the native checks and the tests. A second CI platform runs this,
#                   the format, wasm32 and script gates being the same on every machine and run in full on the first.
set -euo pipefail
cd "$(dirname "$0")/.."
native_only=0
hygiene=()
while [ "$#" -gt 0 ]; do
  case "$1" in
    --native-only) native_only=1; shift ;;
    --commits)
      [ "$#" -ge 2 ] || { echo "gates.sh: --commits needs a base" >&2; exit 2; }
      hygiene+=(--commits "$2"); shift 2 ;;
    --commits=*) hygiene+=("$1"); shift ;;
    *) echo "gates.sh: unknown argument $1" >&2; exit 2 ;;
  esac
done
if [ "$native_only" = 1 ] && [ "${#hygiene[@]}" -gt 0 ]; then
  echo "gates.sh: --commits is a script gate, not run with --native-only" >&2
  exit 2
fi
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
printed = False
for d in result.get("diagnostics", []):
    printed = True
    print(f"  {d.get('file', '')}:{d.get('line')}: {d.get('code')} {d.get('message', '')[:400]}")
for t in result.get("tests", []):
    if not t.get("ok"):
        printed = True
        print(f"  FAIL {t.get('name')}\n{t.get('output', '')[:3000]}")
for key in ("error", "message", "stderr"):
    val = result.get(key)
    if val:
        printed = True
        print(f"  {key}: {str(val)[:3000]}")
rc = int(sys.argv[3])
if result.get("ok") is not True or rc != 0:
    if not printed:
        print(raw[-4000:])
    sys.exit(f"Compiler gate failed (exit={rc}, ok={result.get('ok')})")
with open("pion.toml") as manifest:
    invar_revs = set(re.findall(r'AFK-surf/invar\.git",\s*rev\s*=\s*"([0-9a-f]{40})"', manifest.read()))
if len(invar_revs) != 1:
    sys.exit(f"Expected one pinned AFK-surf/invar rev in pion.toml, found {sorted(invar_revs)}")
invar_rev12 = next(iter(invar_revs))[:12]
# The pinned Invar facades import their namesakes from pion-packages.
facade_revisions = {"dmath": "0b95a828c11f", "utf16": "e8fb46d3bda3"}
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

if [ "$native_only" = 1 ]; then
  gate check --json
  gate check --json packages/desktop_shots
  gate check --json packages/desktop_bench
  if [ -d packages/desktop_films ]; then
    gate check --json packages/desktop_films
  fi
  gate test --json
  if [ -d packages/playground ]; then
    gate check --json packages/playground
    if [ "$(uname -s)" = Darwin ] || [ -f /usr/include/gtk-4.0/gtk/gtk.h ]; then
      gate test --deps --json packages/playground
    else
      echo "note: skipping packages/playground native test link (missing GTK4 headers for invar host)"
    fi
  fi
  exit 0
fi

gate fmt --check --json
gate check --json
for package in desktop_tokens desktop_icon_pack desktop_ui desktop_audit; do
  gate check --target wasm32 --json "packages/$package"
done
if [ -d packages/desktop_pages ]; then
  gate check --target wasm32 --json packages/desktop_pages
fi
# The picture and benchmark programs link the native renderer: type-checked here, run by hand.
gate check --json packages/desktop_shots
gate check --json packages/desktop_bench
if [ -d packages/desktop_films ]; then
  gate check --json packages/desktop_films
  gate check --target wasm32 --json packages/desktop_films
fi
# Every manifest and lock (including tool packages outside the workspace) pins the root pion.toml's Invar rev.
python3 scripts/check_invar_rev.py
gate test --json

# Comment-stripped, JSX-aware static gates: public hygiene, strict layer direction & atom-only painting
# (including zero painting/upward imports in desktop_tokens and desktop_icon_pack), and design-language architecture
# (single glass atom, zero bare colors/radius/spacing/weight, motion, hover/cursor, optical alignment).
python3 scripts/check_hygiene.py ${hygiene[@]+"${hygiene[@]}"}
python3 scripts/check_layers.py
python3 scripts/check_arch.py
# Red/green counterexample selftest for layering, architecture, hygiene, Invar rev, and gates.sh CLI.
python3 scripts/selftest_gates.py
# Strict Playground gate when packages/playground is present.
if [ -d packages/playground ]; then
  if [ -f packages/playground/registry.py ]; then
    echo "+ python3 packages/playground/registry.py"
    python3 packages/playground/registry.py
  fi
  gate fmt --check --json packages/playground/src/*.pion
  gate check --json packages/playground
  echo "+ python3 scripts/check_snippets.py"
  python3 scripts/check_snippets.py
  gate check --target wasm32 --json packages/playground
  if [ "$(uname -s)" = Darwin ] || [ -f /usr/include/gtk-4.0/gtk/gtk.h ]; then
    gate test --deps --json packages/playground
  else
    echo "note: skipping packages/playground native test link (missing GTK4 headers for invar host)"
  fi
fi
