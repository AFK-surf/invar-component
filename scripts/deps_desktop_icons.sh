#!/usr/bin/env bash
# Manages the icon packs in packages/desktop_icon_pack/src/.
#
#   bash scripts/deps_desktop_icons.sh                              # default: restore committed open-source Lucide slot
#   INVAR_DESKTOP_ICONS=open bash scripts/deps_desktop_icons.sh     # same (alias: lucide)
#   INVAR_DESKTOP_ICONS=central bash scripts/deps_desktop_icons.sh  # internal builds only: swap data_lucide.pion with
#                                                                   # Central Icons (never committed, skip-worktree)
#   INVAR_DESKTOP_ICONS=refresh bash scripts/deps_desktop_icons.sh  # re-fetch all 4 pinned open-source npm packages
#                                                                   # into deps/ (gitignored) and regenerate all packs
#
# Central Icons (https://iconists.co/license) are licensed for internal product builds only and must never be
# redistributed in this public repository. `central` fetches pinned packages into deps/ (gitignored), overwrites
# packages/desktop_icon_pack/src/data_lucide.pion, and marks it skip-worktree so git status/add/commit ignore it.
set -euo pipefail
cd "$(dirname "$0")/.."

SRC_DIR=packages/desktop_icon_pack/src
LUCIDE_DATA="$SRC_DIR/data_lucide.pion"
MAP_FILE=scripts/desktop_icon_map.txt

LUCIDE_VER=1.94.0
TABLER_VER=3.60.0
PHOSPHOR_VER=2.1.1
REMIX_VER=4.8.0
CENTRAL_VER=1.2.31

mode="${INVAR_DESKTOP_ICONS:-open}"
case "$mode" in
  open|lucide)
    if git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
      git update-index --no-skip-worktree "$LUCIDE_DATA" 2>/dev/null || true
      git checkout -- "$LUCIDE_DATA"
    fi
    ;;
  central)
    OPEN_CACHE="deps/open-icons/lucide-$LUCIDE_VER"
    if [ ! -d "$OPEN_CACHE/package/icons" ]; then
      rm -rf "$OPEN_CACHE" && mkdir -p "$OPEN_CACHE"
      (cd "$OPEN_CACHE" && npm pack --silent "lucide-static@$LUCIDE_VER" >/dev/null)
      tar xzf "$OPEN_CACHE"/lucide-static-"$LUCIDE_VER".tgz -C "$OPEN_CACHE"
      rm -f "$OPEN_CACHE"/*.tgz
    fi
    CACHE="deps/central-icons/$CENTRAL_VER"
    if [ ! -d "$CACHE/outlined/package" ] || [ ! -d "$CACHE/filled/package" ]; then
      rm -rf "$CACHE" && mkdir -p "$CACHE/outlined" "$CACHE/filled"
      (cd "$CACHE" && npm pack --silent \
        "@central-icons-react/round-outlined-radius-2-stroke-2@$CENTRAL_VER" \
        "@central-icons-react/round-filled-radius-2-stroke-2@$CENTRAL_VER" >/dev/null)
      tar xzf "$CACHE"/central-icons-react-round-outlined-radius-2-stroke-2-"$CENTRAL_VER".tgz -C "$CACHE/outlined"
      tar xzf "$CACHE"/central-icons-react-round-filled-radius-2-stroke-2-"$CENTRAL_VER".tgz -C "$CACHE/filled"
      rm -f "$CACHE"/*.tgz
    fi
    if git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
      git update-index --skip-worktree "$LUCIDE_DATA"
    fi
    python3 scripts/gen_desktop_icons.py \
      --out "$SRC_DIR" \
      --map "$MAP_FILE" \
      --lucide "$OPEN_CACHE/package/icons" \
      --central-outlined "$CACHE/outlined/package" \
      --central-filled "$CACHE/filled/package"
    "${PIONC:-pionc}" fmt "$LUCIDE_DATA" >/dev/null
    ;;
  refresh)
    CACHE="deps/open-icons"
    mkdir -p "$CACHE"
    fetch_pkg() {
      local dir="$1" spec="$2" tgz_glob="$3"
      if [ ! -d "$CACHE/$dir/package" ]; then
        rm -rf "$CACHE/$dir" && mkdir -p "$CACHE/$dir"
        (cd "$CACHE/$dir" && npm pack --silent "$spec" >/dev/null)
        tar xzf "$CACHE/$dir"/$tgz_glob -C "$CACHE/$dir"
        rm -f "$CACHE/$dir"/*.tgz
      fi
    }
    fetch_pkg "lucide-$LUCIDE_VER" "lucide-static@$LUCIDE_VER" "lucide-static-*.tgz"
    fetch_pkg "tabler-$TABLER_VER" "@tabler/icons@$TABLER_VER" "tabler-icons-*.tgz"
    fetch_pkg "phosphor-$PHOSPHOR_VER" "@phosphor-icons/core@$PHOSPHOR_VER" "phosphor-icons-core-*.tgz"
    fetch_pkg "remix-$REMIX_VER" "remixicon@$REMIX_VER" "remixicon-*.tgz"
    if git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
      git update-index --no-skip-worktree "$LUCIDE_DATA" 2>/dev/null || true
    fi
    python3 scripts/gen_desktop_icons.py \
      --out "$SRC_DIR" \
      --map "$MAP_FILE" \
      --lucide "$CACHE/lucide-$LUCIDE_VER/package/icons" \
      --tabler "$CACHE/tabler-$TABLER_VER/package/icons" \
      --phosphor "$CACHE/phosphor-$PHOSPHOR_VER/package/assets" \
      --remix "$CACHE/remix-$REMIX_VER/package/icons"
    "${PIONC:-pionc}" fmt "$SRC_DIR"/pack.pion "$SRC_DIR"/data_*.pion >/dev/null
    ;;
  *)
    echo "deps_desktop_icons: INVAR_DESKTOP_ICONS must be open, lucide, central, or refresh; got $mode" >&2
    exit 1
    ;;
esac
echo "deps_desktop_icons: $SRC_DIR ($mode)"
