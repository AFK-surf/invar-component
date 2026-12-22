#!/usr/bin/env python3
"""Measure optical masters and verify the native offscreen specimens.

Optional local references use INVAR_REF_{1,2}_<name> and INVAR_REF_{1,2}_LABEL.
Geometry stays in the caller's environment. Metrics JSON carries numbers only.
"""
import argparse
import csv
import json
import math
import os
from pathlib import Path
import subprocess

import check_icon_geometry as geometry
from gen_invar_icons import ROOT, names


def metrics(r):
    unit = 1.5
    return dict(ink=r["ink"]*unit**2, density=r["ink"]*100/256,
                live=(r["u"]-r["x"])*(r["v"]-r["y"])*100/196,
                dx=r["cx"]*unit-12,dy=r["cy"]*unit-12,
                x0=r["x"]*unit,y0=r["y"]*unit,x1=r["u"]*unit,y1=r["v"]*unit,
                shift_x=r["optical_dx"]*unit,shift_y=0)


def write_rows(path, rows):
    with path.open("w", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=list(dict.fromkeys(k for row in rows for k in row)))
        writer.writeheader()
        writer.writerows(rows)


def report(out, drawings, references):
    rows = []
    values = {}
    for name, parts in drawings.items():
        values[name] = {"invar": metrics(parts), **references.get(name, {})}
    for name, group in values.items():
        row = dict(name=name)
        for col, value in group.items():
            tag = "invar" if col == "invar" else "ref_"+col
            row.update({tag+"_"+k: v for k, v in value.items()})
            if name.endswith("-filled"):
                base = values.get(name[:-7], {}).get(col)
                if base:
                    row[tag+"_edge_error"] = max(abs(value[k]-base[k]) for k in ("x0","x1","y0","y1"))
                    row[tag+"_mass_error"] = math.hypot(value["dx"]-base["dx"], value["dy"]-base["dy"])
            if col == "invar":
                continue
            for k in ("ink","density","live","dx","dy"):
                row[tag+"_delta_"+k] = group["invar"][k]-value[k]
            if value["ink"] > 0:
                row[tag+"_ink_delta_pct"] = row[tag+"_delta_ink"]*100/value["ink"]
        if "1" in group or "2" in group:
            row["primary"] = "1" if "1" in group else "2"
            row["ink_delta_pct"] = row["ref_"+row["primary"]+"_ink_delta_pct"]
            row["outlier"] = abs(row["ink_delta_pct"]) > 15
            if "1" in group and "2" in group:
                lo, hi = sorted(group[key]["ink"] for key in ("1","2"))
                row["incompatible_15pct"] = hi*.85 > lo*1.15
        rows.append(row)
    write_rows(out/"optics.csv", rows)
    for column in ("ink_delta_pct", "ref_1_ink_delta_pct", "ref_2_ink_delta_pct"):
        errors = [abs(row[column]) for row in rows if column in row]
        if errors:
            print(column, len(errors), "mean absolute %", sum(errors)/len(errors), "max", max(errors))
    for column in ("invar_edge_error","invar_mass_error"):
        print(column, [(row["name"], round(row[column],3)) for row in rows if row.get(column,0) >= .5])


def verify(out, names):
    import numpy as np
    from PIL import Image
    rows = []
    for size in (16,20,24):
        a, b = [np.array(Image.open(out/f"{key}-{size}.png").convert("RGBA"), dtype=np.int16)
                for key in ("table","geometry")]
        if a.shape != b.shape or a.shape != (((len(names)+9)//10)*128,1280,4):
            raise ValueError("Unexpected probe dimensions")
        delta = np.abs(a-b).max(axis=2)
        for i, name in enumerate(names):
            y, x = (i//10)*128, (i%10)*128
            tile = delta[y:y+128,x:x+128]
            if a[y:y+128,x:x+128,0].min() >= 255:
                raise ValueError("Missing ink for "+name)
            rows.append(dict(size=size,name=name,lsb_max=int(tile.max()),over_one=int((tile>1).sum())))
    write_rows(out/"pixels.csv", rows)
    peak = max(row["lsb_max"] for row in rows)
    print("RGBA maximum", peak, "LSB across", len(rows), "comparisons")
    resting = []
    for size in (16,20,24):
        for i,name in enumerate(names):
            if i%11 == 0:
                view, rest = [np.asarray(Image.open(out/f"{kind}-{size}-{i//11}.png").convert("RGBA"), dtype=np.int16)
                              for kind in ("view","rest")]
                delta = np.abs(view-rest).reshape(11,112,30,112,4).max(axis=(1,3,4))
            for slot, error in enumerate(delta[i%11]):
                resting.append(dict(name=name,size=size,slot=slot,lsb_max=int(error)))
    write_rows(out/"resting.csv",resting)
    if any(row["lsb_max"] for row in resting):
        raise ValueError("Resting parts differ from Glyph")
    samples = []
    pixels = 255-np.asarray(Image.open(out/"ink.png").convert("L"))
    states = ["copy","eye","eye-off","play","pause","bell","bell-off","lock","unlock","sun","moon","mic","mic-off","video","video-off","wifi","wifi-off","status-done","link","link-off","pin","pin-off","network","network-off","chat","chat-off"]
    if pixels.shape!=(128*len(states),128*11):
        raise ValueError("Incomplete motion sheet")
    for name, row in zip(states, np.split(pixels,len(states))):
        mass = [tile.sum()/255/16 for tile in np.split(row,11,axis=1)]
        low = min(mass[0],mass[-1])
        if not low:
            raise ValueError("Empty state "+name)
        for i, area in enumerate(mass):
            samples.append(dict(name=name,progress=i/10,ink=area,ratio=area/low))
    write_rows(out/"motion-ink.csv", samples)
    # The analytic lock has two unbroken vertical walls and a solid
    # bottom rail. Erode the known boundaries by one device pixel to
    # exclude intended edge coverage. Inspect both states at every stop.
    locks=[]
    for idx in (states.index("lock"),states.index("unlock")):
        for j in range(11):
            cell = pixels[128*idx:128*(idx+1),128*j:128*(j+1)]
            wall = np.zeros_like(cell,dtype=bool)
            wall[72:91,30:36]=wall[72:91,92:98]=True
            wall[98:104,49:79]=True
            holes=int(np.count_nonzero(cell[wall]<254))
            locks.append(dict(name=states[idx],progress=j/10,inspected=int(wall.sum()),defects=holes))
    write_rows(out/"lock-scan.csv",locks)
    print("Lock internal defects",sum(r["defects"] for r in locks))
    print("Motion samples",len(samples),"minimum ink fraction",min(r["ratio"] for r in samples))
    if peak or any(l["defects"] for l in locks) or any(s["ratio"] < .6 for s in samples):
        raise ValueError("Raster or motion regression")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--out", type=Path, required=True)
    parser.add_argument("--shots", type=Path)
    parser.add_argument("--film", action="store_true")
    parser.add_argument("--verify", action="store_true")
    parser.add_argument("--metrics", type=Path)
    args = parser.parse_args()
    out = args.out.resolve()
    if (args.metrics or os.getenv("INVAR_REFS")=="1") and (out==ROOT or ROOT in out.parents):
        raise SystemExit("Choose an output directory outside the checkout.")
    out.mkdir(parents=True,exist_ok=True)
    if args.shots:
        env = dict(os.environ, DESKTOP_SHOTS_ONLY="icons", DESKTOP_SHOTS_OUT=str(out),
                   INVAR_FILM="")
        if args.film:
            subprocess.run([args.shots.resolve()],env=dict(env,INVAR_FILM="1"),check=True)
        for mode in ("paths","1","rest","0"):
            with (out/("paths.csv" if mode=="paths" else f"shots-{mode}.log")).open("w") as log:
                subprocess.run([args.shots.resolve()],env=dict(env,INVAR_AUDIT=mode),check=True,
                               stdout=log,stderr=subprocess.STDOUT)
    rows = geometry.run(out,write_rows)
    drawings = {r["name"]:r for r in rows if r["size"]==24 and
                r["slot"]==18+int(r["name"].endswith("-filled"))}
    if list(drawings)!=names() or len(rows)!=len(names())*90:
        raise SystemExit("Incomplete icon audit")
    report(out, drawings, json.loads(args.metrics.read_text()) if args.metrics else {})
    if args.verify:
        verify(out, drawings)
        if any(r["failed"] for r in rows):
            raise SystemExit("Geometry failures recorded in geometry.csv")


if __name__ == "__main__":
    main()
