#!/usr/bin/env bash
# A page pushed again and again on simulator $2 by DuoShell.app ($1), to see whether its slide comes to its end: what each
# trial said, and its picture, in $3. $4: the display. $5: what the trials are called. $6: how many of
# each. TRIALS: the ways to press it.
set -uo pipefail
app=$1 dev=$2 out=$3 display=$4 tag=$5 n=${6:-3}
row=${ROW:-Albums}
id=com.example.duoshell
mkdir -p "$out"; out=$(cd "$out" && pwd)
docs=$(xcrun simctl get_app_container "$dev" $id data)/Documents
mkdir -p "$docs"
say() { echo "$1" > "$docs/tap.new"; mv "$docs/tap.new" "$docs/tap"; }
for way in ${TRIALS:-reader finger plain}; do
  for i in $(seq "$n"); do
    f="$out/$tag-$way$i"
    # reader: pressed as a screen reader does, what stands on screen said; finger: touched; plain: touched, nothing read
    env=(SIMCTL_CHILD_DUO_APP="${APP:-showcase}" SIMCTL_CHILD_INVAR_MAC_FRAME_TRACE=1)
    [ "$way" = plain ] && env+=(SIMCTL_CHILD_DUO_QUIET=1) || env+=(SIMCTL_CHILD_INVAR_A11Y_SELFCHECK=1)
    rm -f "$docs/tap"
    env "${env[@]}" xcrun simctl launch --terminate-running-process --stderr="$f.txt" "$dev" $id > /dev/null
    sleep 4
    case $way in
      reader) say "$row" ;;
      finger) say "!$row" ;;
      # (nothing is read, so where the row stands is what the touch before it said)
      plain) say "@$(sed -n 's/^PROBE touch \([0-9.]*\) \([0-9.]*\)$/\1,\2/p' "$out/$tag-finger1.txt" | head -1)" ;;
    esac
    sleep 3
    xcrun simctl io "$dev" screenshot --type=png --display="$display" --mask=black "$f.png" > /dev/null 2>&1
    # (something of the system's own put on screen, no frame of the app's)
    say "?ca"; sleep 1.5
    xcrun simctl io "$dev" screenshot --type=png --display="$display" --mask=black "$f-system.png" > /dev/null 2>&1
    # (touched where nothing is, its top edge, and seen again: whether it goes on from where it stood)
    say "@300,8"; sleep 1.5
    xcrun simctl io "$dev" screenshot --type=png --display="$display" --mask=black "$f-touched.png" > /dev/null 2>&1
    echo "$tag-$way$i pushed=$(grep -c 'NAV .* #1' "$f.txt") settled=$(grep -c 'NAV .* #3' "$f.txt") slow=$(awk '/^DRAWABLE/ && $5 > 100' "$f.txt" | wc -l | tr -d ' ') nil=$(grep -c 'got=0' "$f.txt") | $(grep 'NAV .* #5' "$f.txt" | tail -1) | $(grep HOST "$f.txt" | tail -1)" | tee -a "$out/trials.txt"
  done
done
