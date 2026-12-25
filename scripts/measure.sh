set -uo pipefail
lscpu | grep -E 'Model name|^CPU\(s\)|Thread|L2|L3'
b=$(date +%s)
"$PIONC" test -D INVAR_LOOKS_EVERY=4 --no-run -p mobile_ui 2>&1 | tee built.txt | tail -4
echo "[at] cold build $(( $(date +%s) - b ))s"
bin="$(sed -n 's/^built mobile_ui.*: //p' built.txt)"
export PION_TEST_PKG_DIR="$PWD/packages/mobile_ui"
TIMEFORMAT='%R wall %U user %S sys'
for r in 1 2 3; do
  time { for c in 1 2 3 4; do "$bin" -2 tok $(seq $((c * 5)) 20 2585) > out$c.txt 2>&1 || echo "exit $?" & done; wait; }
done
