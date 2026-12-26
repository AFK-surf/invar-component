#!/usr/bin/env bash
# Before raising Invar or Pion, and before publishing. Run on macOS for the Playground.
# Pion erases debug_assert and its arguments in release, including actions such as a tap.
# Keep those checks in test sources alone, leaving the code under test in release mode.
set -euo pipefail
# Resolve a caller's local toolchain before entering the copy. Leave PATH lookups alone.
for tool in PIONC PION_QBE PION_RT_LIB; do
  case "${!tool:-}" in
    /*) ;;
    */*) export "$tool=$PWD/${!tool}" ;;
  esac
done
cd "$(dirname "$0")/.."
if [ -z "${PIONC:-}" ]; then
  . packages/playground/pion-env.sh
fi
python3 -B scripts/test_release_tests.py
# (the whole of the guide for app authors: a pull request that raises a pin only compiles it; then as a person meets it, an
# app pinned to this commit, made, seen and built for the web by one who may write in no folder but the app's)
PIONC="$PIONC" python3 -B scripts/check_guide.py
PIONC="$PIONC" python3 -B scripts/release_guide.py
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
python3 -B scripts/release_tests.py "$work/src"
cd "$work/src"
"$PIONC" test --release
"$PIONC" test --release --only-pkg packages/playground
