#!/usr/bin/env bash
# Builds invar.style: the app (`website/app`, to wasm32) with the web runtime of the Invar this repository pins, then the
# static site round it, and holds the page to its checks.
#   INVAR_ROOT=<the pinned Invar checkout> [STUDIO_DIR=<a built packages/lg_web>] bash website/build.sh [out_dir]
# The page in a browser: node website/e2e/check_site.mjs <out_dir>
# (wasm-opt and esbuild are used where Invar's own build finds them: PION_WASM_OPT, INVAR_ESBUILD)
set -euo pipefail
cd "$(dirname "$0")/.."
: "${INVAR_ROOT:?Set INVAR_ROOT to the pinned Invar checkout}"
out="${1:-target/website}"
compiler="${PIONC:-pionc}"
pin="$(sed -n 's@^view = .*AFK-surf/invar.git", rev = "\([0-9a-f]\{40\}\)".*@\1@p' website/app/pion.toml)"
if at="$(git -C "$INVAR_ROOT" rev-parse HEAD 2>/dev/null)" && [ "$at" != "$pin" ]; then
  echo "INVAR_ROOT is at $at, this repository pins $pin" >&2
  exit 2
fi
app="$(mktemp -d)"
trap 'rm -rf "$app"' EXIT
PIONC="$compiler" python3 "$INVAR_ROOT/scripts/invar" web build --pkg "$PWD/website/app" --out "$app" --opt --json
rm -rf "$out"
bundler=("$out" --app-dir "$app" --invar-root "$INVAR_ROOT")
if [ -n "${STUDIO_DIR:-}" ]; then
  bundler+=(--studio-dir "$STUDIO_DIR")
fi
"$compiler" run website -- "${bundler[@]}"
node website/pack.mjs "$out"
node website/check_page.mjs "$out" website
