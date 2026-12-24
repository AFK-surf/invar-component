#!/usr/bin/env bash
# DuoShell.app for the simulator, in $1. Needs PIONC with its whole release round it (share/pion/runtime).
set -euo pipefail
cd "$(dirname "$0")"
app="$1/DuoShell.app"
rm -rf "$app" && mkdir -p "$app"
export IPHONEOS_DEPLOYMENT_TARGET=17.0
# (a dependency's fetch can time out: again, twice at most)
for n in 1 2 3; do
  "$PIONC" build --release --target ios_sim_arm64 --sysroot "$(xcrun --sdk iphonesimulator --show-sdk-path)" . -o "$app/DuoShell" && break
  [ "$n" -lt 3 ] || exit 1
  sleep 5
done
cp Info.plist "$app/"
codesign -s - --force "$app"
xcrun vtool -show-build "$app/DuoShell" | grep -E "minos|sdk"

# (the control: a Metal layer and nothing else of ours)
bare="$1/Bare.app"
rm -rf "$bare" && mkdir -p "$bare"
sed -e 's/com.example.duoshell/com.example.bare/; s/<string>DuoShell</<string>Bare</; s/MBSceneDelegate/BareScene/' Info.plist > "$bare/Info.plist"
xcrun --sdk iphonesimulator clang -arch arm64 -mios-simulator-version-min=18.0 -fobjc-arc -fmodules -framework UIKit -framework Metal \
  -framework QuartzCore -Wl,-adhoc_codesign -o "$bare/Bare" native/bare.m
codesign -s - --force "$bare"
