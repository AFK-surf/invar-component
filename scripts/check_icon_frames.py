"""Gate the five-run desktop_bench icons report and export frame statistics."""
import csv
import json
from pathlib import Path
import sys


def verify(path):
    data = json.loads(path.read_text())
    cols = data["frame_cols"]
    limit = 1000 / 240
    rows = {}
    failures = []
    for scene in data["scenarios"]:
        name = scene["name"]
        if not name.startswith("icons_"):
            continue
        if any(not check[3] for check in scene["checks"]):
            failures.append(name+" scene assertion")
        for phase in scene["phases"]:
            tag = phase["name"]
            if tag == "idle":
                continue
            frames = [frame for run in phase["runs_frames"] for frame in run]
            row = dict(scene=name, phase=tag, frames=len(frames), laid_max=phase["laid_max"],
                       idle_2s=max(scene["idle"]["frames"]))
            rows[name,tag] = row
            for key in ("build_ms","layout_ms","paint_ms","total_ms","gpu_ms"):
                for stat in ("p50","p95","max"):
                    row[key+"_"+stat] = phase[key][stat]
            for key in ("shape_rasterized","shape_atlas_puts","shape_lru_hits"):
                total = sum(run[key] for run in phase["runs_counts"])
                row[key+"_all_runs"] = total
                row[key+"_per_run"] = total/len(phase["runs_counts"])
            for title, field in [("cpu","total_ms"),("gpu","gpu_ms")]:
                times = [frame[cols.index(field)] for frame in frames]
                row["over_"+title] = sum(value >= limit for value in times)
                if not times or any(not 0 <= value < float("inf") for value in times):
                    failures.append(name+" missing "+field)
            if row["idle_2s"] or (tag != "static" and row["laid_max"]):
                failures.append(name+" "+tag+" idle or layout")
            if tag=="animate" and (len(frames)!=1930 or row["over_cpu"] or row["over_gpu"]):
                failures.append(name+" frame budget")
            if tag=="animate" and ("lock" in name or "rigid" in name) and row["shape_rasterized_all_runs"]:
                failures.append(name+" repeated rasterization")
            if tag=="animate" and ("mixed" in name or "stress" in name) and not row["shape_rasterized_all_runs"]:
                failures.append(name+" cache replay")
            if tag=="animate" or "mount" in name:
                print(name, "CPU p50/p95/max", *(row["total_ms_"+k] for k in ("p50","p95","max")),
                      "GPU p95/max", row["gpu_ms_p95"],row["gpu_ms_max"],
                      "over CPU/GPU",row["over_cpu"],row["over_gpu"],"of",len(frames),
                      "raster/run",row["shape_rasterized_per_run"])
    with path.with_name("frames.csv").open("w",newline="") as stream:
        writer=csv.DictWriter(stream,next(iter(rows.values())))
        writer.writeheader()
        writer.writerows(rows.values())
    for label in ("mixed","rigid","lock","stress64"):
        if ("icons_"+label+"_240hz","animate") not in rows:
            failures.append(label+" missing")
    if rows["icons_stress64_240hz","animate"]["total_ms_p95"]>1.5:
        failures.append("64 icon CPU p95")
    if rows["icons_mixed_240hz","static"]["total_ms_p50"] >= limit:
        failures.append("mixed mount")
    for key in ("shape_rasterized_per_run","total_ms_p50"):
        if rows["icons_mount_invar","static"][key] > rows["icons_mount_lucide","static"][key]:
            failures.append("matched mount "+key)
    if failures:
        raise SystemExit(", ".join(failures))


if __name__ == "__main__":
    verify(Path(sys.argv[1]))
