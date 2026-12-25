set -uo pipefail
mkdir -p out
( sudo apt-get update -qq; sudo apt-get install -y -qq linux-tools-common "linux-tools-$(uname -r)" libc6-dbg ) > out/apt.txt 2>&1 &
"$PIONC" test -D INVAR_LOOKS_EVERY=4 --no-run -p mobile_ui -p desktop_ui 2>&1 | tee built.txt | tail -4
wait
sudo sysctl -q kernel.perf_event_paranoid=-1 kernel.kptr_restrict=0
prof() {
  local bin
  bin="$(sed -n "s/^built $1 .*: //p" built.txt)"
  export PION_TEST_PKG_DIR="$PWD/packages/$1"
  perf record -o "$1.fp" -e cpu-clock -F 499 --call-graph fp "$bin" -2 tok $(seq 5 60 2360) > /dev/null 2>&1 &
  perf record -o "$1.dw" -e cpu-clock -F 97 --call-graph dwarf,16384 "$bin" -2 tok $(seq 35 60 2360) > /dev/null 2>&1 &
}
prof mobile_ui; prof desktop_ui; wait
for p in mobile_ui desktop_ui; do
  perf script -i $p.fp -G -F ip,sym,symoff,dso 2>/dev/null | sed '/^$/d;s/^ *//' | cut -d' ' -f2- | sort | uniq -c | sort -rn | head -3000 > out/$p.leaf.txt &
  timeout 60 perf script -i $p.dw --max-stack 8 -F ip,sym,dso 2>/dev/null | gzip > out/$p.dw.gz &
done
wait
ls -la out
