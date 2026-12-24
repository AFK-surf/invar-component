#!/usr/bin/env bash
# DuoShell.app ($1) on simulator $2 in each pose, its pictures and what it said in $3. `HINGE`: the program that folds and
# turns a foldable's simulator (one command a line); without it the device is seen as it is.
set -uo pipefail
app=$1 dev=$2 out=$3
id=com.example.duoshell
mkdir -p "$out"
out=$(cd "$out" && pwd)
xcrun simctl install "$dev" "$app" || exit 1
xcrun simctl ui "$dev" appearance light
xcrun simctl status_bar "$dev" override --time 9:41 || true
xcrun simctl io "$dev" enumerate > "$out/displays.txt" 2>&1
if [ -n "${HINGE:-}" ]; then
  mkfifo "$out/hinge.in"
  xcrun simctl spawn "$dev" "$HINGE" < "$out/hinge.in" > "$out/hinge.txt" 2>&1 &
  hinge=$!
  exec 9> "$out/hinge.in"
  for _ in $(seq 60); do grep -q READY "$out/hinge.txt" && break; sleep 1; done
fi
hinge_say() { [ -z "${HINGE:-}" ] || { echo "$1" >&9; sleep "$2"; }; }
pose() {
  case $1 in
    outer) hinge_say "orientation 1" 1; hinge_say "sweep 180 0 800" 5 ;;
    # (unfolded, the inner screen lies on its side while the device's orientation says portrait)
    inner-side) hinge_say "sweep 0 180 800" 4; hinge_say "orientation 1" 4 ;;
    inner-upright) hinge_say "angle 180" 2; hinge_say "orientation 3" 4 ;;
  esac
}
shoot() { # name
  local d
  for d in ${DISPLAYS:-internal}; do
    xcrun simctl io "$dev" screenshot --type=png --display="$d" --mask=black "$out/$1-d$d.png" >> "$out/shots.txt" 2>&1
  done
}
here=$(cd "$(dirname "$0")" && pwd)
for p in ${POSES:-outer inner-side inner-upright}; do
  pose "$p"
  d=${D:-3}; [ -z "${D:-}" ] && [ "$p" = outer ] && d=1
  # (TURNS: builds pushed in turn, ROUNDS times, and the control under a load; no other pictures)
  if [ -n "${TURNS:-}" ]; then
    # shellcheck disable=SC2086
    bash "$here/turns.sh" "$dev" "$d" "${ROUNDS:-8}" "$out/$p" $TURNS
    KINDS=heavy WAIT=20 bash "$here/bare.sh" "$(dirname "$app")/Bare.app" "$dev" "$out/$p" "$d" "$p" "${HEAVY:-6}"
    continue
  fi
  for what in showcase-0 panes-0; do
    SIMCTL_CHILD_INVAR_A11Y_SELFCHECK=1 SIMCTL_CHILD_DUO_APP=${what%-*} SIMCTL_CHILD_DUO_STATE=${what#*-} \
      xcrun simctl launch --terminate-running-process --stderr="$out/$p-$what.txt" "$dev" $id > /dev/null
    sleep 5
    shoot "$p-$what"
    docs=$(xcrun simctl get_app_container "$dev" $id data)/Documents
    echo "?dots" > "$docs/tap.new"; mv "$docs/tap.new" "$docs/tap"; sleep 1.5
    shoot "$p-$what-dots"
  done
  bash "$here/bare.sh" "$(dirname "$app")/Bare.app" "$dev" "$out/stall" "$d" "$p" "${EACH:-2}"
  bash "$here/stall.sh" "$app" "$dev" "$out/stall" "$d" "$p" "${EACH:-2}"
  APP=panes ROW="Morning run" TRIALS="reader finger" bash "$here/stall.sh" "$app" "$dev" "$out/stall" "$d" "$p-panes" 1
done
if [ -n "${HINGE:-}" ]; then exec 9>&-; wait "$hinge" || true; rm -f "$out/hinge.in"; cat "$out/hinge.txt"; fi
ls -l "$out"
