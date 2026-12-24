"""Writes motion.json.gz: the page's moving icons, as `animated_glyph_svg` draws them.

The npm package draws still icons. Those that move here come from the engine itself: a test is put beside desktop_ui
for as long as this runs, and writes each icon of picks.json at the size it is shown at: the band's each in its own
manner, the others in all six.
Run it after a drawing or a gesture of one of them changes, with PIONC set to the compiler this repository pins:

    . packages/playground/pion-env.sh && python3 npm/icons/site/motion.py
"""
import gzip
import json
import os
from pathlib import Path
import re
import subprocess
import tempfile

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
SIZES = {'band': 120, 'motion': 56}

TEST = '''import "desktop_tokens"

extern "C" fn write(fd : Int, p : Ptr, n : Int64) -> Int64 = "write"

extern "C" fn creat(p : Ptr, mode : Int) -> Int = "creat"

%(line)s
fn site_motion_out(fd : Int, s : String) -> Unit {
  let _ = write(fd, str_data_ptr(s), s.length().to_int64())
}

test "site motion" {
  let path = "%(out)s\\u{0}"
  let fd = creat(str_data_ptr(path), 420)
  let mut moves = 0
  for name in %(all)s {
    if desktop_tokens::icon_motion(name) != desktop_tokens::IconMotion::Still { moves = moves + 1 }
  }
  site_motion_out(fd, "@@moves \\{moves}\\n")
  for pick in %(picks)s {
    let (name, size, only) = pick
    if desktop_tokens::icon_motion(name) == desktop_tokens::IconMotion::Still { continue }
    for manner in desktop_tokens::icon_manners {
      if only != "" && manner.name() != only { continue }
      let line = icons_line(name, feel=manner.feel())
      site_motion_out(fd, "@@\\{size.to_int()} \\{name} \\{manner.name()}\\n")
      site_motion_out(fd, animated_glyph_svg(name, size~, ms=line.whole, progress=fn(k) { line.progress(k) }, variant=manner.variant(), feel=manner.feel()))
    }
  }
}
'''


def main():
    picks = json.loads((HERE / 'picks.json').read_text())
    rows = (ROOT / 'scripts/invar_icons.txt').read_text().splitlines()
    names = [r.split()[0].rstrip('*') for r in rows if r.strip() and r[0] not in '#[']
    catalog = (ROOT / 'packages/playground/src/icons_catalog.pion').read_text()
    line = catalog[catalog.index("///| An icon's motion on a line of time"):catalog.index("///| What an icon's motion is like")]
    wanted = [(name, SIZES['band'], manner) for name, manner, _ in picks['band']] + [(n, SIZES['motion'], '') for n in picks['motion']]
    pairs = [f'("{name}", {size}.0, "{manner.capitalize()}")' for name, size, manner in wanted]
    test = ROOT / 'packages/desktop_ui/src/site_motion_test.pion'
    with tempfile.TemporaryDirectory() as tmp:
        out = Path(tmp) / 'motion.txt'
        quoted = ', '.join(f'"{n}"' for n in names)
        test.write_text(TEST % {'line': line, 'out': out, 'all': f'[{quoted}]', 'picks': f'[{", ".join(pairs)}]'})
        try:
            subprocess.run([os.environ.get('PIONC', 'pionc'), 'test', str(ROOT / 'packages/desktop_ui'), '--release',
                            '--filter', 'site motion'], check=True, cwd=ROOT)
        finally:
            test.unlink()
        text = out.read_text()
    head, *parts = re.split(r'^@@(\d+) (\S+) (\S+)\n', text, flags=re.M)
    data = {'total': len(names), 'moves': int(head.split()[1]), 'svg': {}}
    for size, name, manner, svg in zip(*[iter(parts)] * 4):
        svg = re.sub(r' onmouseenter="[^"]*"', '', svg)
        svg = re.sub(r'>\s+<', '><', svg.strip())
        data['svg'][f'{name} {manner.lower()} {size}'] = svg
    packed = gzip.compress(json.dumps(data, separators=(',', ':'), sort_keys=True).encode(), 9, mtime=0)
    (HERE / 'motion.json.gz').write_bytes(packed)
    print(f'{len(data["svg"])} drawings, {data["moves"]} of {data["total"]} icons move, {len(packed)} bytes')


if __name__ == '__main__':
    main()
