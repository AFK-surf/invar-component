#!/usr/bin/env python3
"""Tables of a mobile_bench JSON run, as Markdown; with --compare, each number beside a baseline's.

usage: python3 packages/mobile_bench/report.py run.json [--compare baseline.json] > report.md
"""

import json
import sys

INTERACTIVE_SKIP = ("static", "idle")


def load(path):
    with open(path) as f:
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

    w(f"运行设置：{run['system']}，{'深色' if run['dark'] else '浅色'}，{run['w']:g}×{run.get('h_default', run.get('h', 0)):g}pt @{run['scale']:g}x，"
      f"{run['display_hz']} Hz（每帧预算 {budget:.2f} ms），计时钟 `{run['clock']}`，文字 `{run.get('text', 'native')}`，每个场景 {run['runs']} 轮，"
      f"GPU 计时 {'开' if run['gpu'] else '关'}。")
    w("")

    w("### 静态首帧（第 1 轮，屏幕整棵建起来的那一帧）")
    w("")
    w("| 场景 | 节点 | insts | 树建+布局 ms | paint ms | 总 ms | 占预算 | GPU ms（离屏整帧） | 各轮首帧 p50 / max ms |")
    w("|---|---:|---:|---:|---:|---:|---:|---:|---:|")
    for s in run["scenarios"]:
        f = s["first_frame"]
        if not f:
            continue
        b = base.get(s["name"])
        bf = b["first_frame"] if b else None
        again = s["first_frame_total_ms"]
        w(f"| {s['name']} | {f['alive']}{delta(f['alive'], bf['alive']) if bf else ''} | {f['insts']}{delta(f['insts'], bf['insts']) if bf else ''} "
          f"| {ms(f['tree_ms'])} | {ms(f['paint_ms'])} | {ms(f['total_ms'])}{delta(f['total_ms'], bf['total_ms']) if bf else ''} "
          f"| {pct(f['total_ms'], budget)} | {ms(f['gpu_ms'])} | {ms(again['p50'])} / {ms(again['max'])} |")
    w("")

    w("### 交互帧（所有轮合计；总 ms = 一帧从开始到交给宿主呈现的 CPU 工作）")
    w("")
    w("| 场景 / 阶段 | 出帧（每轮） | 总 ms p50 / p95 / max | p95 占预算 | paint p50 | 重排帧（每轮）/ 单帧最多 laid | 新建节点（每轮） | insts 最多 | 重绘面积 p50 | GPU p50 | >1ms 帧（每轮） |")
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
            # (more than the change's own frame laid out: the motion itself lays out)
            if laid_per_run >= 2:
                laid = f"**{laid}**"
            over = f"**{p['frames_over_1ms'] / runs:g}**" if p["frames_over_1ms"] else "0"
            w(f"| {s['name']} / {p['name']} | {p['frames_drawn']['p50']:g}{delta(p['frames_drawn']['p50'], bp['frames_drawn']['p50']) if bp else ''} "
              f"| {ms(t['p50'])} / {ms(t['p95'])} / {ms(t['max'])}{delta(t['p95'], bp['total_ms']['p95']) if bp else ''} "
              f"| {pct(t['p95'], budget)} | {ms(p['paint_ms']['p50'])} | {laid}{delta(laid_per_run, bp['frames_laid'] / bp['runs']) if bp else ''} "
              f"| {p['nodes_made'] / runs:g} | {p['insts_max']} | {p['dirty_share']['p50']:.3f} | {ms(p['gpu_ms']['p50'])} | {over} |")
    w("")

    w("### 交互后静止 2 秒（frame_as_host 实际出帧，每轮）")
    w("")
    w("| 场景 | 出帧 | 仍在要帧的原因（第 1 轮） |")
    w("|---|---|---|")
    for s in run["scenarios"]:
        frames = s["idle"]["frames"]
        mark = "**" if any(frames) else ""
        w(f"| {s['name']} | {mark}{', '.join(str(x) for x in frames)}{mark} | {s['idle']['why'] or '无'} |")
    w("")

    w("### 缓存与文本（第 1 轮各阶段合计；括号内为最后一轮，即缓存已热）")
    w("")
    w("| 场景 | CoreText 整形调用 | 整形 runs（树计） | 字形命中 / 同步光栅 / 上传 | 形状光栅 / LRU 命中 / 图集写入 | 光晕模糊 / 写入 | 字形图集页（单色/彩色） |")
    w("|---|---:|---:|---:|---:|---:|---:|")
    for s in run["scenarios"]:
        c = counts_of(s)
        c2 = counts_of(s, "counts_last_run")
        w(f"| {s['name']} | {c['text_shapes']} ({c2['text_shapes']}) | {c['meter_shape_runs']} ({c2['meter_shape_runs']}) "
          f"| {c['meter_glyph_hits']} / {c['meter_glyph_raster']} / {c['meter_glyph_uploads']} ({c2['meter_glyph_hits']} / {c2['meter_glyph_raster']} / {c2['meter_glyph_uploads']}) "
          f"| {c['shape_rasterized']} / {c['shape_lru_hits']} / {c['shape_atlas_puts']} ({c2['shape_rasterized']} / {c2['shape_lru_hits']} / {c2['shape_atlas_puts']}) "
          f"| {c['halos_blurred']} / {c['halos_put']} | {s['atlas_pages']} / {s['atlas_pages_colour']} |")
    w("")

    w("### 超过 1ms 的交互帧（第 1 轮）")
    w("")
    w("| 场景 / 阶段 | 帧时刻 ms | 总 ms | 占预算 | 树 ms | paint ms | laid | 新建 | insts | 重绘面积 |")
    w("|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|")
    for s in run["scenarios"]:
        for p in s["phases"]:
            if p["name"] in INTERACTIVE_SKIP:
                continue
            for f in p["frames"]:
                if f["total_ms"] > 1.0:
                    w(f"| {s['name']} / {p['name']} | {f['at']:.1f} | {ms(f['total_ms'])} | {pct(f['total_ms'], budget)} | {ms(f['tree_ms'])} "
                      f"| {ms(f['paint_ms'])} | {max(f['tree_laid'], f['laid'])} | {f['made']} | {f['insts']} | {f['dirty_share']:.3f} |")
    w("")
    print("\n".join(out))


if __name__ == "__main__":
    main()
