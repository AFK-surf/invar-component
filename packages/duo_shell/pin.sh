#!/usr/bin/env bash
# Every Invar pin of this checkout set to $1 (a build to look at, never committed).
set -euo pipefail
cd "$(dirname "$0")/../.."
was=$(sed -n 's/^host = .*rev = "\([0-9a-f]\{40\}\)".*/\1/p' packages/duo_shell/pion.toml)
grep -rl "$was" --include=pion.toml --include=pion.lock . | while read -r f; do sed -i.was "s/$was/$1/g" "$f" && rm "$f.was"; done
grep -c "$1" pion.toml packages/duo_shell/pion.toml
