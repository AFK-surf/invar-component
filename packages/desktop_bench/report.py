#!/usr/bin/env python3
"""Markdown tables for a desktop_bench JSON run; with --compare, each metric beside a baseline's.

usage: python3 packages/desktop_bench/report.py run.json [--compare baseline.json] > report.md
"""

import json
import sys

INTERACTIVE_SKIP = ("static", "idle")


def load(path):
    with open(path, encoding="utf-8") as f:
        return json.load(f)


def ms(x):
    return "n/a" if x is None or x < 0 else f"{x:.3f}"


def pct(x, budget):
    return "n/a" if x is None or x < 0 else f"{100.0 * x / budget:.1f}%"


def delta(now, was):
    if now is None or was is None or now < 0 or was < 0:
        return ""
    if was == 0:
        return f" ({now:+.3g})" if now else " (=)"
    return f" ({100.0 * (now - was) / was:+.0f}%)"


def index(run):
    out = {}
    for s in run["scenarios"]:
        out[s["name"]] = s
        for p in s["phases"]:
            out[(s["name"], p["name"])] = p
    return out


def counts_of(s, key="counts"):
    total = {}
    for p in s["phases"]:
        for k, v in p[key].items():
            total[k] = total.get(k, 0) + v
    return total


def main():
    args = sys.argv[1:]
    if not args:
        sys.exit(__doc__)
    run = load(args[0])
    base = index(load(args[args.index("--compare") + 1])) if "--compare" in args else {}
    budget = run["budget_ms"]
    out = []
    w = out.append

    w(
        f"Run config: {run['system']}, {'dark' if run['dark'] else 'light'}, "
        f"{run['w']:g}x{run.get('h_default', run.get('h', 0)):g}pt @{run['scale']:g}x, "
        f"{run['display_hz']} Hz (frame budget {budget:.3f} ms), clock `{run['clock']}`, "
        f"text `{run.get('text', 'native')}`, {run['runs']} run(s)/scenario, "
        f"GPU timing {'on' if run['gpu'] else 'off'}."
    )
    w("")

    w("### Static first frame (run 1)")
    w("")
    w("| Scenario | Nodes | insts | tree ms | paint ms | total ms | % budget | GPU ms | first-frame p50 / max ms |")
    w("|---|---:|---:|---:|---:|---:|---:|---:|---:|")
    for s in run["scenarios"]:
        f = s["first_frame"]
        if not f:
            continue
        b = base.get(s["name"])
        bf = b["first_frame"] if b else None
        again = s["first_frame_total_ms"]
        w(
            f"| {s['name']} | {f['alive']}{delta(f['alive'], bf['alive']) if bf else ''} "
            f"| {f['insts']}{delta(f['insts'], bf['insts']) if bf else ''} "
            f"| {ms(f['tree_ms'])} | {ms(f['paint_ms'])} "
            f"| {ms(f['total_ms'])}{delta(f['total_ms'], bf['total_ms']) if bf else ''} "
            f"| {pct(f['total_ms'], budget)} | {ms(f['gpu_ms'])} "
            f"| {ms(again['p50'])} / {ms(again['max'])} |"
        )
    w("")

    w("### Interactive frames (all runs combined)")
    w("")
    w("| Scenario / phase | frames/run | total p50 / p95 / max ms | p95 % budget | paint p50 | laid frames/run / max laid | made/run | max insts | dirty p50 | GPU p50 | >budget/run |")
    w("|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|")
    for s in run["scenarios"]:
        for p in s["phases"]:
            if p["name"] in INTERACTIVE_SKIP:
                continue
            t = p["total_ms"]
            bp = base.get((s["name"], p["name"]))
            runs = p["runs"]
            laid_per_run = p["frames_laid"] / runs
            laid = f"{laid_per_run:g} / {p['laid_max']}"
            if laid_per_run >= 2:
                laid = f"**{laid}**"
            over = f"**{p['frames_over_budget'] / runs:g}**" if p.get("frames_over_budget") else "0"
            w(
                f"| {s['name']} / {p['name']} "
                f"| {p['frames_drawn']['p50']:g}{delta(p['frames_drawn']['p50'], bp['frames_drawn']['p50']) if bp else ''} "
                f"| {ms(t['p50'])} / {ms(t['p95'])} / {ms(t['max'])}{delta(t['p95'], bp['total_ms']['p95']) if bp else ''} "
                f"| {pct(t['p95'], budget)} | {ms(p['paint_ms']['p50'])} "
                f"| {laid}{delta(laid_per_run, bp['frames_laid'] / bp['runs']) if bp else ''} "
                f"| {p['nodes_made'] / runs:g} | {p['insts_max']} | {p['dirty_share']['p50']:.3f} "
                f"| {ms(p['gpu_ms']['p50'])} | {over} |"
            )
    w("")

    w("### Idle 2s after interaction (`idle_2s == 0`)")
    w("")
    w("| Scenario | frames/run | wanted_why (run 1) |")
    w("|---|---|---|")
    for s in run["scenarios"]:
        frames = s["idle"]["frames"]
        mark = "**" if any(frames) else ""
        w(f"| {s['name']} | {mark}{', '.join(str(x) for x in frames)}{mark} | {s['idle']['why'] or 'none'} |")
    w("")

    w("### Caches & text (run 1 total; last warm run in parentheses)")
    w("")
    w("| Scenario | CoreText shapes | tree shape runs | glyph hit / sync / upload | shape raster / LRU / atlas | halos blur / put | atlas pages (mono/color) |")
    w("|---|---:|---:|---:|---:|---:|---:|")
    for s in run["scenarios"]:
        c = counts_of(s)
        c2 = counts_of(s, "counts_last_run")
        w(
            f"| {s['name']} | {c['text_shapes']} ({c2['text_shapes']}) | {c['meter_shape_runs']} ({c2['meter_shape_runs']}) "
            f"| {c['meter_glyph_hits']} / {c['meter_glyph_raster']} / {c['meter_glyph_uploads']} ({c2['meter_glyph_hits']} / {c2['meter_glyph_raster']} / {c2['meter_glyph_uploads']}) "
            f"| {c['shape_rasterized']} / {c['shape_lru_hits']} / {c['shape_atlas_puts']} ({c2['shape_rasterized']} / {c2['shape_lru_hits']} / {c2['shape_atlas_puts']}) "
            f"| {c['halos_blurred']} / {c['halos_put']} | {s['atlas_pages']} / {s['atlas_pages_colour']} |"
        )
    w("")
    print("\n".join(out))


if __name__ == "__main__":
    main()
