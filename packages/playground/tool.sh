#!/bin/bash
# tool.sh check|checkw|test [filter]|fmt|fmtcheck — run from the repository root, on macOS arm64 or Linux x86_64.
D=packages/playground
. $D/pion-env.sh || exit 2
out=$(mktemp)
cmd=$1; shift
case $cmd in
  check) $PIONC check --json $D "$@" > $out; e=$?; python3 $D/report.py $out | tail -30; echo "exit=$e" ;;
  checkw) $PIONC check --target wasm32 --json $D "$@" > $out; e=$?; python3 $D/report.py $out | tail -30; echo "exit=$e" ;;
  test) if [ -n "$1" ]; then $PIONC test $D --filter "$1" 2>&1 | grep -v '^$' | tail -${N:-200}; e=${PIPESTATUS[0]}; echo "exit=$e"; else $PIONC test --json $D > $out; e=$?; python3 $D/report.py $out > $out.txt; grep -v "^Button\|^  \|^Group" $out.txt | tail -60; echo "exit=$e"; fi ;;
  fmt) $PIONC fmt $D/src/*.pion ${D}_window/src/*.pion; e=$?; git diff --stat -- $D ${D}_window 2> /dev/null || true ;;
  fmtcheck) $PIONC fmt --check $D/src/*.pion ${D}_window/src/*.pion; e=$?; echo "exit=$e" ;;
esac
rm -f $out $out.txt
exit ${e:-0}
