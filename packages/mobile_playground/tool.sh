#!/bin/bash
# Remote helper: tool.sh check|checkw|test [filter]|fmt|fmtcheck  (run from the invar-mobile root)
export PION_SHA=7f48b0a8e9f928e2113240dda13ac2cf67b6d0f1
T=$HOME/.cache/pion-toolchain-$PION_SHA
[ -x $T/pionc ] || bash scripts/ci-fetch-pion-prebuilt.sh darwin-arm64 $T >/dev/null
export PIONC=$T/pionc PION_QBE=$T/qbe PION_RT_LIB=$T/libpionrt.a
D=packages/mobile_playground
out=$(mktemp)
cmd=$1; shift
case $cmd in
  check) $PIONC check --json $D "$@" > $out; e=$?; python3 $D/report.py $out | tail -30; echo "exit=$e" ;;
  checkw) $PIONC check --target wasm32 --json $D "$@" > $out; e=$?; python3 $D/report.py $out | tail -30; echo "exit=$e" ;;
  test) if [ -n "$1" ]; then $PIONC test $D --filter "$1" 2>&1 | grep -v '^$' | tail -${N:-200}; echo "exit=${PIPESTATUS[0]}"; else $PIONC test --json $D > $out; e=$?; python3 $D/report.py $out > $out.txt; grep -v "^Button\|^  \|^Group" $out.txt | tail -60; echo "exit=$e"; fi ;;
  fmt) $PIONC fmt $D/src/*.pion; git diff --stat ;;
  fmtcheck) $PIONC fmt --check $D/src/*.pion; echo "exit=$?" ;;
esac
rm -f $out $out.txt
