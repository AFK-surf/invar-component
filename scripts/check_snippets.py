#!/usr/bin/env python3
"""Shown code gate: the code beside every demo of the playground and every `pion` block of a guide compiles as it stands,
with the imports it says and no other.

Each piece is a file of a workspace laid out in a temporary folder over the packages of the tree: the snippets are one
package, the blocks of each page another (they use one another's names). All that `pionc lint` says of it is a fault but
`L_REDUNDANT_DISCARD`: `let _ =` is how this repository writes. While something does not compile it says nothing of the
imports.

  a snippet  the code of an `entry(…)`, a `dpo_entry(…)` or the like, or a `DesktopEntry::{…}` in `packages/playground/src`:
             the imports it needs, a blank line, then what a builder does with its `parent`. The functions put the import
             of the library before it themselves. It calls the component its entry shows.
  a block    fenced as `pion` in an `.md`. One that declares nothing is what a builder does with its `root`. One without
             imports has those of the packages it names; where its page lists them in a block of their own, the list is what
             such blocks name, no more and no less. What is no code by itself (a signature, a line of a `match`) is fenced
             as `pion frag` and left out: `check_doc_names.py` holds the names in it.

The guide for those who write apps is not read here: its blocks are an app's, and `check_guide.py` compiles them in one.

usage: python3 scripts/check_snippets.py [--root DIR]     (the compiler: `PIONC`, else `pionc`)
"""
import argparse
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tempfile
import textwrap

from check_doc_names import FENCE, blank

ROOT = Path(__file__).resolve().parent.parent
# The pages `check_guide.py` holds.
GUIDE = re.compile(r"packages/\w+/(?:guide/|start/|SKILL\.md)|skills/invar-ui/")
LIBRARIES = {"mobile_ui", "desktop_ui"}
S = r'"(?:[^"\\]|\\.)*"'
# An entry with the strings it begins with: one that says them by their place, or by their name.
ENTRY = re.compile(rf'\b(?:(\w*)entry\(|DesktopEntry::\{{)((?:\s*(?:\w+: |snippet\()?{S}\)?,)+)')
PLACES = ("id", "name", "zh", "section", "summary", "summary_zh", "symbol", "snippet")
IMPORT = re.compile(r'^import "(\w+)"\n?', re.M)
DECLARES = re.compile(r"^(?:pub|fn|struct|enum|trait|test|#\w+)\b|^let \w+ :", re.M)
DEPENDENCY = re.compile(r"^(\w+) = \{.*\}$", re.M)
# What a piece without a function of its own stands in: a value, so that its file imports nothing for it.
SHOWN = 'import "view"\n\nstruct Shown {\n  build : (view::View) -> Unit\n}\n'


class Shown:
    """The workspace under `out`. `at`: by a file's name, where in the tree a line of it stands. `faults`: what is wrong
    before anything is compiled. `read`: the libraries a snippet was read of."""

    def __init__(self, root, out):
        self.root, self.out, self.at, self.faults, self.read = root, out, {}, [], set()
        both = "".join((root / "packages" / p / "pion.toml").read_text(encoding="utf-8") for p in ("playground", "playground_window"))
        self.deps = {m[1]: m[0].replace('"../', f'"{root}/packages/') for m in DEPENDENCY.finditer(both)}
        del self.deps["invar_playground"]
        self.native = re.findall(r"^allow_deps = .*$", both, re.M)[-1]

    def put(self, package, code, at, imports=(), view=""):
        """`code` as a file of `package`, under `view` as what a builder does with a view of that name. What is added
        stands before a line's words or after the last line, so each line keeps its number."""
        name = f"shown_{len(self.at)}"
        if view:
            own = code.find("\n\n") + 1 if code.startswith('import "') else 0
            code = f"{code[:own]}let {name} : Shown = Shown::{{ build: fn({view}) {{ {code[own:]}\n}} }}"
        file = self.out / package / "src" / f"{name}.pion"
        self.at[file.name] = at
        file.parent.mkdir(parents=True, exist_ok=True)
        file.write_text("\n".join([code, *(f'import "{p}"' for p in imports), ""]), encoding="utf-8")
        for font in re.findall(r'include_bytes\("([^"]+)"\)', code):
            # (an app's own: empty here)
            beside = Path(os.path.normpath(file.parent / font))
            beside.parent.mkdir(parents=True, exist_ok=True)
            beside.touch()

    def snippets(self, path):
        text = path.read_text(encoding="utf-8")
        for m in ENTRY.finditer(text):
            at = f"{path.relative_to(self.root)}:{text.count(chr(10), 0, m.start()) + 1}"
            said = {name or place: re.sub(r"\\(.)", lambda c: {"n": "\n", "t": "\t"}.get(c[1], c[1]), string[1:-1])
                    for (name, string), place in zip(re.findall(rf"(?:(\w+): )?({S})", m[2]), PLACES)}
            if not {"symbol", "snippet"} <= said.keys():
                self.faults.append(f"{at}: `{said.get('id')}`: not every string of it is a plain one, so its code is not read")
                continue
            library = "mobile_ui" if m[1] == "" else "desktop_ui"
            self.read.add(library)
            if f"{library}::{said['symbol']}(" not in blank(said["snippet"]):
                self.faults.append(f"{at}: `{said['id']}` shows `{said['symbol']}`, and its code does not call it")
            self.put("snippets", said["snippet"], lambda n, at=at, id=said["id"]: f"{at}: `{id}`, line {n} of its code", [] if m[1] is None else [library], "parent")

    def page(self, rel):
        text = (self.root / rel).read_text(encoding="utf-8")
        listed, named = {}, set()
        for m in FENCE.finditer(text):
            if not re.match(r"pion\b(?! frag)", m[2]):
                continue
            line, code = text.count("\n", 0, m.start(3)) + 1, textwrap.dedent(m[3])
            if not IMPORT.sub("", code).strip():
                listed = dict.fromkeys(IMPORT.findall(code), line)
                continue
            imports = set() if IMPORT.search(code) else self.deps.keys() & set(re.findall(r"\b(\w+)::", blank(code)))
            named |= imports
            self.put(re.sub(r"\W+", "_", rel[:-3]).lower(), code, lambda n, line=line: f"{rel}:{line + n - 1}", sorted(imports), "" if DECLARES.search(code) else "root")
        for p in sorted(listed.keys() ^ named) if listed else ():
            self.faults.append(f"{rel}:{min(listed.values())}: the page's imports: `{p}` is {'named by no block' if p in listed else 'named by a block and not here'}")

    def lint(self):
        """What the linter says of all that is laid out, each at its place in the tree."""
        members = sorted(p.parent.name for p in self.out.glob("*/src"))
        for p in members:
            (self.out / p / "src/shown.pion").write_text(SHOWN, encoding="utf-8")
            of = "".join(f"{d} = {{ workspace = true }}\n" for d in self.deps)
            (self.out / p / "pion.toml").write_text(f'[package]\nname = "{p}"\nversion = "0.1.0"\n\n[dependencies]\n{of}\n[render_thread]\nenabled = true\n', encoding="utf-8")
        of = "\n".join(self.deps.values())
        (self.out / "pion.toml").write_text(f"[workspace]\nmembers = {json.dumps(members)}\n\n[workspace.dependencies]\n{of}\n\n[native]\n{self.native}\n", encoding="utf-8")
        shutil.copy(self.root / "packages/playground_window/pion.lock", self.out)
        said = subprocess.run([os.environ.get("PIONC", "pionc"), "lint", "--json", "--workspace"], cwd=self.out, capture_output=True, text=True)
        try:
            found = json.loads(said.stdout)["diagnostics"]
        except (ValueError, KeyError):
            return [f"the compiler gives no answer:\n{(said.stdout + said.stderr)[-4000:]}"]
        place = lambda file, line: self.at[Path(file).name](line) if Path(file).name in self.at else f"{file}:{line}"
        inside = lambda words: re.sub(r"[^\s`]*/(shown_\w+\.pion)(?::(\d+))?", lambda m: place(m[1], int(m[2] or 1)), words)
        # (what does not parse is said once a piece: the rest of it follows from that)
        broken = {d["file"]: d for d in reversed(found) if d["code"] == "E_PARSE"}
        told = [d for d in found if d["code"] != "L_REDUNDANT_DISCARD" and broken.get(d["file"], d) is d]
        return [f"{place(d['file'], d['line'])}: {d['code']} {inside(d['message'])}" for d in told]


def faults_of(root, files):
    """Every fault of the code shown in `files`, and how many pieces of it were read."""
    with tempfile.TemporaryDirectory() as out:
        shown = Shown(Path(root), Path(out))
        for rel in sorted(files):
            if rel.endswith(".md"):
                if not GUIDE.match(rel):
                    shown.page(rel)
            elif rel.startswith("packages/playground/src/") and rel.endswith(".pion") and not rel.endswith("_test.pion"):
                shown.snippets(shown.root / rel)
        unread = [f"packages/playground/src: no entry of `{library}` is read" for library in sorted(LIBRARIES - shown.read)]
        return unread + shown.faults + shown.lint(), len(shown.at)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--root", default=ROOT)
    a = ap.parse_args()
    ls = ["git", "ls-files", "-z", "-co", "--exclude-standard"]
    files = subprocess.run(ls, cwd=a.root, capture_output=True, text=True, check=True).stdout.split("\0")
    faults, count = faults_of(a.root, [f for f in files if f and os.path.exists(os.path.join(a.root, f))])
    for f in faults:
        print("check_snippets: " + f)
    print(f"check_snippets: {len(faults)} violation(s) (FAILED)" if faults else f"check_snippets: passed ({count} pieces of shown code, 0 violations)")
    return 1 if faults else 0


if __name__ == "__main__":
    sys.exit(main())
