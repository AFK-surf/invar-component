#!/usr/bin/env python3
"""Compare two equivalent release consumers. Build in private temporary copies."""
import argparse
import json
import os
from pathlib import Path
import statistics
import subprocess
import sys
import tempfile
import time

ROOT = Path(__file__).resolve().parents[1]
PROBE = """import "desktop_tokens"
import "desktop_icon_pack"
import "icons"
import "hostapi"

pub fn main() -> Int {
  let mode=hostapi::process_env("ICON_PROBE")
  if mode=="" { return 0 }
  let mut count=0
  for style in desktop_tokens::icon_styles {
    if mode=="legacy" && style!=desktop_tokens::IconStyle::Lucide {continue}
    for name in desktop_icon_pack::pack_names() {
      count=count+text_glyph_shapes_opt(style,name,16.0,icons::IconWeight::Medium,desktop_tokens::Optical::Auto,desktop_tokens::OpticalStrength::Balanced).length()
    }
  }
  if count==0 {1}else{0}
}
"""


def build(tree, base, target, stem):
    git = ["git", "-C", ROOT]
    if base:
        data = subprocess.check_output([*git, "archive", base])
    else:
        files = subprocess.check_output([*git, "ls-files", "-co", "--exclude-standard", "-z"])
        data = subprocess.check_output(["tar", "--null", "-cf", "-", "-T", "-"], input=files, cwd=ROOT)
    subprocess.run(["tar", "-xf", "-"], cwd=tree, input=data, check=True)
    (tree/"packages/desktop_ui/src/size.pion").write_text(PROBE)
    result = {}
    for arch in ("wasm32", target):
        cmd = [os.environ["PIONC"], "build", "--release", "--json", "--target", arch,
               "packages/desktop_ui", "-o", str(stem)]
        proc = subprocess.run(cmd, cwd=tree, capture_output=True, text=True)
        if proc.returncode:
            sys.exit(proc.stdout + proc.stderr)
        result[arch] = Path(json.loads(proc.stdout)["targets"][0]["path"])
    return result


def sample(path, mode):
    start = time.perf_counter_ns()
    with subprocess.Popen([path], env=dict(os.environ, ICON_PROBE=mode)) as child:
        _, status, usage = os.wait4(child.pid, 0)
        child.returncode = os.waitstatus_to_exitcode(status)
        if child.returncode:
            raise RuntimeError((path, child.returncode))
    return [(time.perf_counter_ns()-start)/1e6, usage.ru_utime*1000,
            usage.ru_maxrss*(1 if sys.platform=="darwin" else 1024)/1000]


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--base", required=True)
    parser.add_argument("--native", required=True)
    parser.add_argument("--out", type=Path, required=True)
    args = parser.parse_args()
    args.out.mkdir(parents=True, exist_ok=True)
    files = {}
    for tag, ref in [("base",args.base),("candidate",None)]:
        with tempfile.TemporaryDirectory() as tmp:
            files[tag] = build(Path(tmp),ref,args.native,args.out.resolve()/tag)
    sizes = {}
    for arch in files["base"]:
        a,b = [files[k][arch].stat().st_size for k in files]
        sizes[arch] = dict(base=a,candidate=b,bytes=b-a,percent=(b-a)*100/a)
    report = dict(sizes=sizes)
    for mode in ("", "legacy", "all"):
        samples = {k:[] for k in files}
        for i in range(32):
            for k in list(files)[::1 if i%2==0 else -1]:
                row = sample(files[k][args.native], mode)
                if i>=1:
                    samples[k].append(row)
        name = mode or "unused"
        (args.out/(name+".json")).write_text(json.dumps(samples))
        report[name] = {k:dict(zip(("wall_ms","user_ms","peak_rss_kb"),map(statistics.median,zip(*v))))
                        for k,v in samples.items()}
    print(json.dumps(report,indent=2))
    (args.out/"budget.json").write_text(json.dumps(report,indent=2))
    if sizes["wasm32"]["bytes"]>120000:
        sys.exit("Wasm growth exceeds 120 KB")
    idle = report["unused"]
    if idle["candidate"]["user_ms"]>idle["base"]["user_ms"]+0.1:
        sys.exit("Median idle process startup grew by more than 100 microseconds")


if __name__ == "__main__":
    main()
