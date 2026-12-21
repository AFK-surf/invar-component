#!/usr/bin/env bash
# Chooses the icon pack packages/mobile_icon_pack draws from (mobile_ui looks a glyph up there first).
#
#   bash scripts/deps_mobile_icons.sh                             # default: the committed Lucide pack (https://lucide.dev/, ISC)
#   INVAR_MOBILE_ICONS=lucide bash scripts/deps_mobile_icons.sh   # same (alias: open)
#   INVAR_MOBILE_ICONS=central bash scripts/deps_mobile_icons.sh  # AFK's own builds: Central Icons by Iconists, outlined and
#                                                          # filled in pairs, for the names in scripts/icon_map.txt
#
# Central Icons are licensed to AFK for its products (https://iconists.co/license): they may be drawn in its own builds,
# but the icons themselves must not be handed on, and this repository is public. So they are never committed: central
# fetches the pinned npm packages into deps/ (gitignored), writes the generated pack over
# packages/mobile_icon_pack/src/pack.pion and marks that file skip-worktree, so git status, git add and git commit -a
# pass it by; scripts/check_hygiene.py fails any commit or index whose pack is not the committed Lucide one. The
# default mode puts the committed file back.
set -euo pipefail
cd "$(dirname "$0")/.."
PACK=packages/mobile_icon_pack/src/pack.pion
VER=1.2.31
mode=${INVAR_MOBILE_ICONS:-lucide}
case "$mode" in
  open|lucide)
    git update-index --no-skip-worktree "$PACK"
    git checkout -- "$PACK"
    ;;
  central)
    CACHE=deps/central-icons/$VER
    if [ ! -d "$CACHE/outlined/package" ] || [ ! -d "$CACHE/filled/package" ]; then
      rm -rf "$CACHE" && mkdir -p "$CACHE/outlined" "$CACHE/filled"
      (cd "$CACHE" && npm pack --silent \
        "@central-icons-react/round-outlined-radius-2-stroke-2@$VER" \
        "@central-icons-react/round-filled-radius-2-stroke-2@$VER" >/dev/null)
      tar xzf "$CACHE"/central-icons-react-round-outlined-radius-2-stroke-2-$VER.tgz -C "$CACHE/outlined"
      tar xzf "$CACHE"/central-icons-react-round-filled-radius-2-stroke-2-$VER.tgz -C "$CACHE/filled"
      rm -f "$CACHE"/*.tgz
    fi
    git update-index --skip-worktree "$PACK"
    python3 scripts/gen_icon_pack.py "$PACK" "$CACHE/outlined/package" "$CACHE/filled/package"
    # (the workspace's formatter, so `pionc fmt --check` holds in either mode)
    "${PIONC:-pionc}" fmt "$PACK" >/dev/null
    ;;
  *)
    echo "deps_icons: INVAR_MOBILE_ICONS must be lucide, open, or central, got $mode" >&2
    exit 1
    ;;
esac
echo "deps_icons: $PACK ($mode)"
