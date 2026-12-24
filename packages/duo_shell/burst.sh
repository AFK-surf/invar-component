#!/usr/bin/env bash
# TURNS turns of each way on simulator $1: a picture a turn, and what was said, in $2. After them: name:VAR=x,VAR=y
set -uo pipefail
dev=$1 out=$(cd "$2" && pwd); shift 2
id=com.example.bare
for one in "$@"; do
  name=${one%%:*}; IFS=, read -ra vars <<< "${one#*:}"
  env=(); for v in "${vars[@]}"; do env+=("SIMCTL_CHILD_$v"); done
  docs=$(xcrun simctl get_app_container "$dev" $id data)/Documents; mkdir -p "$docs"; rm -f "$docs/next"
  f="$out/$name"
  env "${env[@]}" xcrun simctl launch --terminate-running-process --stderr="$f.txt" "$dev" $id > /dev/null || exit 1
  for i in $(seq 0 $((TURNS - 1))); do
    for _ in $(seq 60); do grep -q "TURN $i over" "$f.txt" && break; sleep 0.25; done
    grep -q "TURN $i over" "$f.txt" || { echo "$name: turn $i never came"; break; }
    sleep 0.8
    xcrun simctl io "$dev" screenshot --type=png --display="${D:-internal}" --mask=ignored "$f-$i.png" > /dev/null 2>&1
    sips -Z 60 "$f-$i.png" --out "$f-$i.png" > /dev/null
    touch "$docs/next"
  done
done
