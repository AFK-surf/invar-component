# Sourced by tool.sh and verify.sh: the Pion toolchain the pinned Invar revision's own CI builds with, fetched once
# into ~/.cache (SHA-256 verified), and PIONC / PION_QBE / PION_RT_LIB exported for it.
export PION_SHA=${PION_SHA:-0b9d96233b226611b1c1a1b8647dab21e85706b0}
case "$(uname -s)-$(uname -m)" in
  Darwin-arm64) pion_platform=darwin-arm64 ;;
  Linux-x86_64) pion_platform=linux-x86_64 ;;
  *) echo "unsupported host $(uname -s)-$(uname -m)" >&2; return 2 ;;
esac
pion_dir=$HOME/.cache/pion-toolchain-$PION_SHA
[ -x "$pion_dir/pionc" ] || bash "$(dirname "${BASH_SOURCE[0]}")/fetch-pion.sh" "$pion_platform" "$pion_dir" > /dev/null
export PIONC=$pion_dir/pionc PION_QBE=$pion_dir/qbe PION_RT_LIB=$pion_dir/libpionrt.a
