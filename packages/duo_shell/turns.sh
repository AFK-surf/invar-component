#!/usr/bin/env bash
# A page pushed in each of several builds in turn, on simulator $1, display $2, $3 rounds, its pictures and what it said in $4.
# After it: name=DuoShell.app:way, one a build and way (`metal`: nothing of the probe's in how frames are handed over).
# A picture 3 s after the press, then one after the same frame is handed over once more, whole.
set -uo pipefail
dev=$1 display=$2 rounds=$3 out=$4; shift 4
id=com.example.duoshell
mkdir -p "$out"
last=""
for i in $(seq "$rounds"); do
  for one in "$@"; do
    name=${one%%=*} rest=${one#*=}; app=${rest%:*} way=${rest##*:}
    f="$out/$name$i"
    [ "$app" = "$last" ] || xcrun simctl install "$dev" "$app" || exit 1
    last=$app
    docs=$(xcrun simctl get_app_container "$dev" $id data)/Documents
    mkdir -p "$docs"; rm -f "$docs/tap"
    env=(SIMCTL_CHILD_DUO_APP=showcase SIMCTL_CHILD_INVAR_A11Y_SELFCHECK=1)
    [ "$way" = plain ] && env+=(SIMCTL_CHILD_DUO_PLAIN_METAL=1)
    env "${env[@]}" xcrun simctl launch --terminate-running-process --stderr="$f.txt" "$dev" $id > /dev/null
    # (the first start of a build just installed is a slow one: pressed two seconds after its first frame)
    for _ in $(seq 40); do grep -q "first frame" "$f.txt" && break; sleep 0.5; done
    sleep 2.5
    echo "!Albums" > "$docs/tap.new"; mv "$docs/tap.new" "$docs/tap"; sleep 4
    xcrun simctl io "$dev" screenshot --type=png --display="$display" --mask=black "$f.png" > /dev/null 2>&1
    echo "?again" > "$docs/tap.new"; mv "$docs/tap.new" "$docs/tap"; sleep 2
    xcrun simctl io "$dev" screenshot --type=png --display="$display" --mask=black "$f-again.png" > /dev/null 2>&1
    echo "$name$i pushed=$(grep -c 'NAV .* #1' "$f.txt") settled=$(grep -c 'NAV .* #3' "$f.txt") slow=$(awk '/^DRAWABLE/ && $5 > 100' "$f.txt" | wc -l | tr -d ' ') differs=$(cmp -s "$f.png" "$f-again.png" && echo 0 || echo 1) handed=$(grep -c ^HANDED "$f.txt") cb=$(grep -c ^CB "$f.txt") | $(grep 'NAV .* #5' "$f.txt" | tail -1)" | tee -a "$out/trials.txt"
  done
done
