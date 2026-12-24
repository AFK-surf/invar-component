#!/usr/bin/env bash
# The pinned Pion release whole (its compiler finds the runtime's source beside it), in $1.
set -euo pipefail
sha=$(sed -n 's/^export PION_SHA=.*:-\([0-9a-f]*\)}$/\1/p' "$(dirname "$0")/../playground/pion-env.sh")
url="https://github.com/AFK-surf/pion/releases/download/ci-toolchains-${sha:0:1}/pion-$sha-darwin-arm64.tar.gz"
mkdir -p "$1"
curl -fsSL --retry 3 "$url" -o "$1/pion.tar.gz"
echo "$(curl -fsSL --retry 3 "$url.sha256" | awk 'NR == 1 { print $1 }')  $1/pion.tar.gz" | shasum -a 256 -c -
tar -xzf "$1/pion.tar.gz" --strip-components=1 -C "$1"
