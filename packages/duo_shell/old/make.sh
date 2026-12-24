#!/usr/bin/env bash
# The same shell round this repository as it stood on an earlier Invar, in $1: its showcase, the same probe, the same words
# from its stack.
set -euo pipefail
here=$(cd "$(dirname "$0")/.." && pwd)
was=981b2e7e15045936d85816bf3ba970b24a99149a
invar=205ed2d77e494cd836ade3bebc7b74fff8fd2bdf
at=$(cd "$(dirname "$1")" && pwd)/$(basename "$1")
git init -q "$at"
for n in 1 2 3; do
  git -C "$at" fetch -q --depth 1 https://github.com/AFK-surf/invar-ui.git "$was" && break
  [ "$n" -lt 3 ] || exit 1
  sleep 5
done
git -C "$at" checkout -q FETCH_HEAD
to="$at/packages/duo_shell"
mkdir -p "$to/src"
cp -R "$here/native" "$here/build.sh" "$here/Info.plist" "$here/pion.toml" "$to/"
cp "$here/old/main.pion" "$to/src/"
sed -i.was -E "s/rev = \"[0-9a-f]{40}\"/rev = \"$invar\"/; /^hostapi|^signals|^view|^nav|^mobile_tokens|^mobile_ui/d" "$to/pion.toml" && rm "$to/pion.toml.was"
python3 -I - "$at/packages/mobile_ui/src/nav_stack.pion" << 'P'
import sys
p = sys.argv[1]
s = open(p).read()
def put(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a)
    s = s.replace(a, b)
put('import "view"\n', 'import "view"\n\n///| (temporary)\nextern "C" fn nav_dbg(code : Double, a : Double, b : Double, c : Double) -> Unit = "nav_dbg"\n')
put('          nav_stack_clamp(st.at.value_at(t), w)\n        }\n        NavStackRole::Under',
    '          let x = nav_stack_clamp(st.at.value_at(t), w)\n          if st.moving {\n            nav_dbg(5.0, t, x, w)\n          }\n          x\n        }\n        NavStackRole::Under')
put('        nav_stack_moves(b, st, st.at.end())\n      }\n    } else if popped >= 1',
    '        nav_dbg(1.0, b.cause_at(), st.width, st.at.end())\n        nav_stack_moves(b, st, st.at.end())\n      }\n    } else if popped >= 1')
put('  st.settle = b.at_moment(end, fn() {\n', '  st.settle = b.at_moment(end, fn() {\n    nav_dbg(3.0, gen.to_double(), st.motion_gen.to_double(), b.cause_at())\n')
open(p, "w").write(s)
P
