#!/usr/bin/env bash
# The one list of gates for invar-component (Desktop + Mobile + Playground), run before every commit and by CI.
#
# usage: bash scripts/gates.sh [--commits BASE] [--native-only] [--scope all|desktop|mobile|playground] [--changed-from BASE]
#   --commits BASE       also look over the commits since BASE (scripts/check_hygiene.py --commits).
#   --native-only        only what depends on the machine: the native checks and the tests. A second CI platform runs
#                        this, the format, wasm32 and script gates being the same on every machine.
#   --scope SCOPE        limit gates to all (default), desktop, mobile, or playground.
#   --changed-from BASE  derive the minimal safe scope from `git diff --name-only BASE...HEAD` (fail-open to all).
set -euo pipefail
cd "$(dirname "$0")/.."

native_only=0
scope=""
changed_from=""
hygiene=()

while [ "$#" -gt 0 ]; do
  case "$1" in
    --native-only) native_only=1; shift ;;
    --commits)
      [ "$#" -ge 2 ] || { echo "gates.sh: --commits needs a base" >&2; exit 2; }
      hygiene+=(--commits "$2"); shift 2 ;;
    --commits=*) hygiene+=("$1"); shift ;;
    --scope)
      [ "$#" -ge 2 ] || { echo "gates.sh: --scope needs a value" >&2; exit 2; }
      scope="$2"; shift 2 ;;
    --scope=*) scope="${1#--scope=}"; shift ;;
    --changed-from)
      [ "$#" -ge 2 ] || { echo "gates.sh: --changed-from needs a base" >&2; exit 2; }
      changed_from="$2"; shift 2 ;;
    --changed-from=*) changed_from="${1#--changed-from=}"; shift ;;
    *) echo "gates.sh: unknown argument $1" >&2; exit 2 ;;
  esac
done

if [ "$native_only" = 1 ] && [ "${#hygiene[@]}" -gt 0 ]; then
  echo "gates.sh: --commits is a script gate, not run with --native-only" >&2
  exit 2
fi

if [ -n "$scope" ]; then
  case "$scope" in
    all|desktop|mobile|playground) ;;
    *) echo "gates.sh: invalid --scope '$scope' (expected all|desktop|mobile|playground)" >&2; exit 2 ;;
  esac
fi

derive_scope() {
  local base="$1"
  local files
  if ! files="$(git diff --name-only "${base}...HEAD" 2>/dev/null)"; then
    echo "all"
    return
  fi
  if [ -z "$files" ]; then
    echo "all"
    return
  fi
  local has_desktop=0 has_mobile=0 has_playground=0 force_all=0
  while IFS= read -r f; do
    [ -n "$f" ] || continue
    case "$f" in
      packages/desktop_*|skills/invar-desktop|skills/invar-desktop/*)
        has_desktop=1 ;;
      packages/mobile_*|skills/invar-mobile|skills/invar-mobile/*|docs/mobile|docs/mobile/*)
        has_mobile=1 ;;
      packages/playground|packages/playground/*)
        has_playground=1 ;;
      *)
        force_all=1 ;;
    esac
  done <<< "$files"
  if [ "$force_all" = 1 ]; then
    echo "all"
  elif [ "$has_desktop" = 1 ] && [ "$has_mobile" = 1 ]; then
    echo "all"
  elif [ "$has_desktop" = 1 ]; then
    echo "desktop"
  elif [ "$has_mobile" = 1 ]; then
    echo "mobile"
  elif [ "$has_playground" = 1 ]; then
    echo "playground"
  else
    echo "all"
  fi
}

if [ -z "$scope" ]; then
  if [ -n "$changed_from" ]; then
    scope="$(derive_scope "$changed_from")"
    echo "[gates] derived scope from ${changed_from}...HEAD: ${scope}"
  else
    scope="all"
  fi
fi

compiler="${PIONC:-pionc}"
TOTAL_START="$(date +%s)"
tmpdir="$(mktemp -d)"
trap 'rm -rf "$tmpdir"' EXIT

gate() {
  echo "+ pionc $*"
  local out
  out="$(mktemp)"
  local rc=0
  local only_pkg=0
  local arg
  for arg in "$@"; do
    if [ "$arg" = "--only-pkg" ]; then
      only_pkg=1
    fi
  done
  "$compiler" "$@" > "$out" || rc=$?
  local py_rc=0
  python3 - "$1" "$out" "$rc" "$only_pkg" <<'PY' || py_rc=$?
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
only_pkg = len(sys.argv) > 4 and sys.argv[4] == "1"
if sys.argv[1] == "test" and (result.get("failed") != 0 or (not only_pkg and result.get("deps_skipped") != 0) or result.get("passed") != result.get("total")):
    sys.exit("Workspace has failing or skipped tests")
PY
  rm -f "$out"
  return "$py_rc"
}

P_PIDS=()
P_LOGS=()
P_NAMES=()

spawn_task() {
  local name="$1"
  shift
  local log="$tmpdir/task_${#P_PIDS[@]}.log"
  ( "$@" ) > "$log" 2>&1 &
  P_PIDS+=("$!")
  P_LOGS+=("$log")
  P_NAMES+=("$name")
}

wait_tasks() {
  local failed=0
  local i
  for i in "${!P_PIDS[@]}"; do
    local rc=0
    wait "${P_PIDS[$i]}" || rc=$?
    if [ -s "${P_LOGS[$i]}" ]; then
      cat "${P_LOGS[$i]}"
    fi
    if [ "$rc" -ne 0 ]; then
      echo "[gates] FAILED task: ${P_NAMES[$i]} (exit=$rc)" >&2
      failed=1
    fi
  done
  P_PIDS=()
  P_LOGS=()
  P_NAMES=()
  if [ "$failed" -ne 0 ]; then
    exit 1
  fi
}

check_mobile_glass_and_blur() {
  if grep -rn --include='*.pion' -E 'import "lg"|import "glass"' packages/; then
    echo "lg or glass package imported by the library" >&2
    return 1
  fi
  if grep -rn --include='*.pion' -E 'Glass::|\.glass\(' packages/mobile_* | grep -v '^packages/mobile_ui/src/a_liquid_glass\.pion:'; then
    echo "glass drawn outside packages/mobile_ui/src/a_liquid_glass.pion" >&2
    return 1
  fi
  if grep -rn --include='*.pion' -E '\.blur\(' packages/mobile_* | grep -v -E '_test\.pion:|^packages/mobile_ui/src/(a_backdrop_blur|a_run_screen|amount_display)\.pion:|^packages/mobile_pages/'; then
    echo "blur outside a_backdrop_blur.pion, a_run_screen.pion and amount_display.pion" >&2
    return 1
  fi
}

run_playground_native_test() {
  local mode="${1:-deps}"
  if [ -d packages/playground ]; then
    if [ "$(uname -s)" = Darwin ] || [ -f /usr/include/gtk-4.0/gtk/gtk.h ]; then
      if [ "$mode" = "only-pkg" ]; then
        gate test --only-pkg --json packages/playground
      else
        gate test --deps --json packages/playground
      fi
    else
      echo "note: skipping packages/playground native test link (missing GTK4 headers for invar host)"
    fi
  fi
}

if [ "$native_only" = 1 ]; then
  t0="$(date +%s)"
  case "$scope" in
    all)
      gate check --json
      spawn_task "desktop_shots" gate check --json packages/desktop_shots
      spawn_task "desktop_bench" gate check --json packages/desktop_bench
      spawn_task "mobile_shots" gate check --json packages/mobile_shots
      spawn_task "mobile_bench" gate check --json packages/mobile_bench
      spawn_task "mobile_films" gate check --json packages/mobile_films
      if [ -d packages/playground ]; then
        spawn_task "playground_check" gate check --json packages/playground
      fi
      wait_tasks
      echo "[gates] native-check: $(( $(date +%s) - t0 ))s"
      t1="$(date +%s)"
      spawn_task "workspace_test" gate test --json
      spawn_task "playground_test" run_playground_native_test only-pkg
      wait_tasks
      echo "[gates] native-test: $(( $(date +%s) - t1 ))s"
      ;;
    desktop)
      gate check --json
      spawn_task "desktop_shots" gate check --json packages/desktop_shots
      spawn_task "desktop_bench" gate check --json packages/desktop_bench
      if [ -d packages/playground ]; then
        spawn_task "playground_check" gate check --json packages/playground
      fi
      wait_tasks
      echo "[gates] native-check: $(( $(date +%s) - t0 ))s"
      t1="$(date +%s)"
      spawn_task "desktop_test" gate test --json -p desktop_tokens -p desktop_icon_pack -p desktop_ui -p desktop_audit
      spawn_task "playground_test" run_playground_native_test only-pkg
      wait_tasks
      echo "[gates] native-test: $(( $(date +%s) - t1 ))s"
      ;;
    mobile)
      gate check --json
      spawn_task "mobile_shots" gate check --json packages/mobile_shots
      spawn_task "mobile_bench" gate check --json packages/mobile_bench
      spawn_task "mobile_films" gate check --json packages/mobile_films
      if [ -d packages/playground ]; then
        spawn_task "playground_check" gate check --json packages/playground
      fi
      wait_tasks
      echo "[gates] native-check: $(( $(date +%s) - t0 ))s"
      t1="$(date +%s)"
      spawn_task "mobile_test" gate test --json -p mobile_tokens -p mobile_icon_pack -p mobile_ui -p mobile_audit -p mobile_pages
      spawn_task "playground_test" run_playground_native_test only-pkg
      wait_tasks
      echo "[gates] native-test: $(( $(date +%s) - t1 ))s"
      ;;
    playground)
      gate check --json packages/playground
      echo "[gates] native-check: $(( $(date +%s) - t0 ))s"
      t1="$(date +%s)"
      run_playground_native_test deps
      echo "[gates] native-test: $(( $(date +%s) - t1 ))s"
      ;;
  esac
  echo "[gates] total (native-only, scope=${scope}): $(( $(date +%s) - TOTAL_START ))s"
  exit 0
fi

# --- Batch 1: fast preflight (format, invar rev, cross-paradigm, native workspace check) ---
t1="$(date +%s)"
if [ "$scope" = "playground" ]; then
  python3 scripts/check_invar_rev.py
  python3 scripts/check_cross_paradigm.py
  python3 scripts/check_hygiene.py ${hygiene[@]+"${hygiene[@]}"}
  gate fmt --check --json packages/playground/src/*.pion
  gate check --json packages/playground
else
  gate fmt --check --json
  python3 scripts/check_invar_rev.py
  python3 scripts/check_cross_paradigm.py
  gate check --json
fi
echo "[gates] batch-1 (preflight, scope=${scope}): $(( $(date +%s) - t1 ))s"

# --- Batch 2: parallel read-only gates (static python gates, wasm32 checks, tool packages, playground checks) ---
t2="$(date +%s)"
if [ "$scope" = "all" ] || [ "$scope" = "desktop" ]; then
  spawn_task "desktop_wasm_and_tools" bash -ceu '
    set -euo pipefail
    '"$(declare -f gate)"'
    compiler="'"$compiler"'"
    for package in desktop_tokens desktop_icon_pack desktop_ui desktop_audit; do
      gate check --target wasm32 --json "packages/$package"
    done
    gate check --json packages/desktop_shots
    gate check --json packages/desktop_bench
  '
fi

if [ "$scope" = "all" ] || [ "$scope" = "mobile" ]; then
  spawn_task "mobile_wasm_and_tools" bash -ceu '
    set -euo pipefail
    '"$(declare -f gate)"'
    compiler="'"$compiler"'"
    for package in mobile_tokens mobile_icon_pack mobile_ui mobile_audit mobile_pages; do
      gate check --target wasm32 --json "packages/$package"
    done
    gate check --json packages/mobile_shots
    gate check --json packages/mobile_bench
    gate check --json packages/mobile_films
    gate check --target wasm32 --json packages/mobile_films
  '
fi

if [ "$scope" = "all" ]; then
  spawn_task "static_gates" bash -ceu '
    set -euo pipefail
    '"$(declare -f check_mobile_glass_and_blur)"'
    check_mobile_glass_and_blur
    python3 scripts/check_hygiene.py '"${hygiene[*]+"${hygiene[*]}"}"'
    python3 scripts/check_layers.py --scope all
    python3 scripts/check_arch.py --scope all
    python3 scripts/check_showcase.py
    python3 scripts/selftest_gates.py
  '
elif [ "$scope" = "desktop" ]; then
  spawn_task "static_gates_desktop" bash -ceu '
    set -euo pipefail
    python3 scripts/check_hygiene.py '"${hygiene[*]+"${hygiene[*]}"}"'
    python3 scripts/check_layers.py --scope desktop
    python3 scripts/check_arch.py --scope desktop
    python3 scripts/selftest_desktop_gates.py
  '
elif [ "$scope" = "mobile" ]; then
  spawn_task "static_gates_mobile" bash -ceu '
    set -euo pipefail
    '"$(declare -f check_mobile_glass_and_blur)"'
    check_mobile_glass_and_blur
    python3 scripts/check_hygiene.py '"${hygiene[*]+"${hygiene[*]}"}"'
    python3 scripts/check_layers.py --scope mobile
    python3 scripts/check_arch.py --scope mobile
    python3 scripts/check_showcase.py
    python3 scripts/selftest_mobile_gates.py
  '
fi

if [ -d packages/playground ]; then
  if [ "$scope" = "playground" ]; then
    spawn_task "playground_checks" bash -ceu '
      set -euo pipefail
      '"$(declare -f gate)"'
      compiler="'"$compiler"'"
      if [ -f packages/playground/registry.py ]; then
        echo "+ python3 packages/playground/registry.py"
        python3 packages/playground/registry.py
      fi
      echo "+ python3 scripts/check_snippets.py"
      python3 scripts/check_snippets.py
      gate check --target wasm32 --json packages/playground
    '
  elif [ "$scope" = "mobile" ]; then
    spawn_task "playground_checks" bash -ceu '
      set -euo pipefail
      '"$(declare -f gate)"'
      compiler="'"$compiler"'"
      gate fmt --check --json packages/playground/src/*.pion
      gate check --json packages/playground
      gate check --target wasm32 --json packages/playground
    '
  else
    spawn_task "playground_checks" bash -ceu '
      set -euo pipefail
      '"$(declare -f gate)"'
      compiler="'"$compiler"'"
      if [ -f packages/playground/registry.py ]; then
        echo "+ python3 packages/playground/registry.py"
        python3 packages/playground/registry.py
      fi
      gate fmt --check --json packages/playground/src/*.pion
      gate check --json packages/playground
      echo "+ python3 scripts/check_snippets.py"
      python3 scripts/check_snippets.py
      gate check --target wasm32 --json packages/playground
    '
  fi
fi

wait_tasks
echo "[gates] batch-2 (parallel checks, scope=${scope}): $(( $(date +%s) - t2 ))s"

# --- Batch 3: workspace and playground unit tests ---
t3="$(date +%s)"
case "$scope" in
  all)
    spawn_task "workspace_test" gate test --json
    spawn_task "playground_test" run_playground_native_test only-pkg
    wait_tasks
    ;;
  desktop)
    spawn_task "desktop_test" gate test --json -p desktop_tokens -p desktop_icon_pack -p desktop_ui -p desktop_audit
    spawn_task "playground_test" run_playground_native_test only-pkg
    wait_tasks
    ;;
  mobile)
    spawn_task "mobile_test" gate test --json -p mobile_tokens -p mobile_icon_pack -p mobile_ui -p mobile_audit -p mobile_pages
    spawn_task "playground_test" run_playground_native_test only-pkg
    wait_tasks
    ;;
  playground)
    run_playground_native_test deps
    ;;
esac
echo "[gates] batch-3 (tests, scope=${scope}): $(( $(date +%s) - t3 ))s"
echo "[gates] total (scope=${scope}): $(( $(date +%s) - TOTAL_START ))s"
