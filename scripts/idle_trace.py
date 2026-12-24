"""Each second: the cores' busy, idle and stolen time, and the processes that took the most of it."""
import os
import sys
import time

TICK = os.sysconf("SC_CLK_TCK")


def cpu():
    with open("/proc/stat") as f:
        v = [int(x) for x in f.readline().split()[1:9]]
    return {"idle": v[3], "iowait": v[4], "steal": v[7], "busy": v[0] + v[1] + v[2] + v[5] + v[6]}


def tasks():
    out = {}
    for p in os.listdir("/proc"):
        if not p.isdigit():
            continue
        try:
            with open(f"/proc/{p}/stat") as f:
                s = f.read()
            with open(f"/proc/{p}/cmdline") as f:
                c = f.read().replace("\0", " ")
        except OSError:
            continue
        r = s.rsplit(")", 1)[1].split()
        words = [os.path.basename(w) for w in c.split()[:9]]
        out[p] = (int(r[11]) + int(r[12]), " ".join(words)[:70])
    return out


start = time.time()
c0, t0 = cpu(), tasks()
while os.path.exists(f"/proc/{sys.argv[1]}"):
    time.sleep(1)
    c1, t1 = cpu(), tasks()
    d = {k: (c1[k] - c0[k]) / TICK for k in c1}
    top = sorted(((v[0] - t0.get(p, (0, ""))[0], v[1]) for p, v in t1.items()), reverse=True)[:5]
    print(f"{time.time() - start:5.0f}s " + " ".join(f"{k}={v:.2f}" for k, v in d.items()) + " | "
          + " ; ".join(f"{n / TICK:.2f} {c}" for n, c in top if n > 0), flush=True)
    c0, t0 = c1, t1
