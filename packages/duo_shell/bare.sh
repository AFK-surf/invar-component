#!/usr/bin/env bash
# The control ($1, Bare.app) on simulator $2, display $4: its last frame's picture and what it said in $3. $5: its name. $6: how
# many of each.
set -uo pipefail
app=$1 dev=$2 out=$3 display=$4 tag=$5
mkdir -p "$out"; out=$(cd "$out" && pwd)
xcrun simctl install "$dev" "$app" || exit 1
for kind in ${KINDS:-plain tabs}; do
  for i in $(seq "${6:-3}"); do
    f="$out/$tag-bare-$kind$i"
    SIMCTL_CHILD_BARE=$kind xcrun simctl launch --terminate-running-process --stderr="$f.txt" "$dev" com.example.bare > /dev/null
    sleep "${WAIT:-6}"
    xcrun simctl io "$dev" screenshot --type=png --display="$display" --mask=black "$f.png" > /dev/null 2>&1
    echo "$tag-bare-$kind$i frames=$(grep -c ' frame ' "$f.txt") done=$(grep -c ' done ' "$f.txt") nil=$(grep -c 'drawable=0' "$f.txt") slow=$(awk '/ frame / && $NF > 100' "$f.txt" | wc -l | tr -d ' ')" | tee -a "$out/trials.txt"
  done
done
xcrun simctl terminate "$dev" com.example.bare
