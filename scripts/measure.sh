set -uo pipefail
lscpu | grep -E 'Model name|^CPU\(s\)|Thread|L2|L3'; uname -r
cat /sys/kernel/mm/transparent_hugepage/{enabled,defrag,shmem_enabled}
"$PIONC" test -D INVAR_LOOKS_EVERY=4 --no-run -p mobile_ui 2>&1 | tee built.txt | tail -4
bin="$(sed -n 's/^built mobile_ui.*: //p' built.txt)"
export PION_TEST_PKG_DIR="$PWD/packages/mobile_ui"
ls -la "$bin"; readelf -lW "$bin" | grep -E 'LOAD|Type'
sudo mkdir -p /mnt/huge && sudo mount -t tmpfs -o huge=always,size=2g,mode=1777 tmpfs /mnt/huge
cp "$bin" /mnt/huge/t; chmod +x /mnt/huge/t
thp() { echo "$1" | sudo tee /sys/kernel/mm/transparent_hugepage/enabled > /dev/null; }
once() { # binary
  for c in 1 2 3 4; do "$1" -2 tok $(seq $((c * 5)) 20 2585) > "out$c.txt" 2>&1 & done
  wait
}
TIMEFORMAT='%R wall %U user %S sys'
once "$bin"
"$bin" -2 tok $(seq 3 40 2500) > /dev/null 2>&1 & sleep 1.5
pid=$!; ps -o rss,min_flt -p $pid; thp madvise
kill $pid; wait
for round in 1 2 3; do
  thp madvise; echo -n "base      "; time once "$bin"
  thp always;  echo -n "heap      "; time once "$bin"
  echo -n "heap+text "; time once /mnt/huge/t
  thp madvise; echo -n "text      "; time once /mnt/huge/t
done
thp always
/mnt/huge/t -2 tok $(seq 3 40 2500) > /dev/null 2>&1 & pid=$!
sleep 1.5; grep -E 'Rss|AnonHuge|ShmemPmd|FilePmd' /proc/$pid/smaps_rollup; ps -o rss,min_flt -p $pid; grep -A24 'r-xp.*huge/t' /proc/$pid/smaps | grep -E 'r-xp|Rss|Pmd|KernelPage'; kill $pid
