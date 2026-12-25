#!/usr/bin/env python3
"""Doc names gate: what the docs say of the libraries is in the code, under that name, taking those arguments.

Reads the public declarations of every package and lays each tracked `.md` beside them, and what the libraries and their
audits tell whoever uses them (`TELLS`: the names in backquotes in their strings, a fault's words). It compiles nothing.

  DOC_NAME      `package::Name` or `Type::Member` that is not there, in a block or in the prose
  DOC_ARG       a call that gives a public function an argument it does not take
  DOC_ARG_LEFT  a call in a block that leaves out an argument the function must be given (one with `...` or `…` in its
                brackets is said in part)
  DOC_SIGNATURE a declaration written out in a block, a row of a catalog (what a component must be given and what it may
                be, or an enum's variants) that is not the code's
  DOC_WORD      a name in backquotes (`ThisWay`, `this_way`, `THIS_WAY`) that is nowhere in the code
  DOC_FILE      a file named in backquotes that the repository does not have
  DOC_MISSING   a public component that a catalog said to hold every one (`WHOLE`) does not name

`--write` puts the code's own in the place of every DOC_SIGNATURE. What a doc rightly names that is not here (another
system's, one gone since the version before) is in `ELSEWHERE`, by file; what a table lists under `Before` is gone, and not
looked for.

usage: python3 scripts/check_doc_names.py [--write] [--root DIR]
"""
import argparse
import bisect
import functools
import glob
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OPEN, CLOSE = "([{", ")]}"
DECL = re.compile(r"^pub(?:\(\w+\))? +(fn|struct|enum|let|const|type|trait)\s+((?:[A-Za-z_]\w*::)?[A-Za-z_]\w*)", re.M)
PARAM = re.compile(r"\s*([a-z_]\w*)([~?]?)\s*:")
MEMBER = re.compile(r"^  (?:pub +)?(?:mut +)?([A-Za-z_]\w*)", re.M)
METHOD = re.compile(r"^(?:pub )?fn ([A-Z]\w*)::(\w+)", re.M)
CASE = re.compile(r"^  ([A-Z][^\n]*)", re.M)
STRING = re.compile(r'"(?:\\.|[^"\\\n])*"')
STRING_OR_COMMENT = re.compile(r'"((?:\\.|[^"\\\n])*)"|//[^\n]*')


class Fn:
    """A public function's arguments: those it must be given by name, those it may be, those by place; `said`: how it is
    declared, on one line."""

    def __init__(self, params, said):
        self.must, self.may, self.placed, self.said = [], [], [], said
        for p in params:
            m = PARAM.match(p)
            if m is None:
                continue
            if m.group(2) == "":
                self.placed.append(m.group(1))
            elif m.group(2) == "?" or default_of(p):
                self.may.append(m.group(1))
            else:
                self.must.append(m.group(1))

    def takes(self, name):
        return name in self.must or name in self.may


def blank(text):
    """`text` with what its strings hold and its `//` comments blanked, every character where it was."""
    text = STRING.sub(lambda m: '"' + " " * (len(m.group()) - 2) + '"', text)
    return re.sub(r"//[^\n]*", lambda m: " " * len(m.group()), text)


def without_before(text):
    """`text` with the first cell of every row under `Before` blanked, every character where it was."""
    cell = re.compile(r"^\|[^|\n]*", re.M)
    first = lambda m: "|" + " " * (len(m.group()) - 1)
    return BEFORE.sub(lambda m: m.group()[: m.start(1) - m.start()] + cell.sub(first, m.group(1)), text)


def parts_in(text, at):
    """What stands between the bracket at `at` and its own closing one, cut at its commas, and where that one is;
    `(None, None)` where it never closes."""
    out, depth, start = [], 0, at + 1
    for i in range(at, len(text)):
        c = text[i]
        if c in OPEN:
            depth += 1
        elif c in CLOSE:
            depth -= 1
            if depth == 0:
                out.append(text[start:i])
                return [p for p in out if p.strip()], i
        elif c == "," and depth == 1:
            out.append(text[start:i])
            start = i + 1
    return None, None


def one_line(text):
    """A declaration on one line, as a doc writes it: no comments, no comma before the closing bracket."""
    text = re.sub(r"\s+", " ", re.sub(r"//[^\n]*", "", text)).strip()
    return re.sub(r",? ?\)", ")", re.sub(r"\( ", "(", text))


def default_of(param):
    """Whether a parameter as written has a default (`= …`, not the `=` of an arrow or a comparison)."""
    return re.search(r"(?<![=<>!])=(?![=>])", param) is not None


class Package:
    """What a package declares: `fns` (a method as `Type::name`), `types` (each with its members, its methods those of
    its own files too), `cases` (an enum's variants as written) and every other public name."""

    def __init__(self, files):
        self.fns, self.types, self.cases, self.names = {}, {}, {}, set()
        for path in files:
            raw = read(path)
            text = blank(raw)
            for of, member in METHOD.findall(text):
                self.types.setdefault(of, set()).add(member)
            for m in DECL.finditer(text):
                kind, name = m.groups()
                if kind == "fn":
                    at = text.index("(", text.index("]", m.end()) if text[m.end()] == "[" else m.end())
                    params, close = parts_in(text, at)
                    end = text.index("{", close)
                    self.fns[name] = Fn(params, one_line(raw[m.start(2) : end]))
                if "::" in name:
                    continue
                self.names.add(name)
                if kind in ("struct", "enum"):
                    end = text.index("\n}", m.end()) if text[m.end() :].lstrip()[:1] in "{[" else m.end()
                    body = text[m.end() : end]
                    self.types.setdefault(name, set()).update(MEMBER.findall(body))
                    if kind == "enum":
                        self.cases[name] = [re.sub(r"\s*//.*", "", c).strip().rstrip(",") for c in CASE.findall(body)]


@functools.lru_cache(maxsize=None)
def read(path):
    with open(path, encoding="utf-8") as f:
        return f.read()


def packages(root):
    out = {}
    for d in sorted(glob.glob(os.path.join(root, "packages", "*", "src"))):
        files = [p for p in sorted(glob.glob(os.path.join(d, "*.pion"))) if not p.endswith("_test.pion")]
        out[os.path.basename(os.path.dirname(d))] = Package(files)
    return out


FENCE = re.compile(r"^( *)```([^\n]*)\n(.*?)^\1```", re.M | re.S)
SPAN = re.compile(r"(?<!`)(`{1,2})(?!`)((?:[^`\n]|\n(?!\s*\n))+?)\1(?!`)")
PATH = re.compile(r"(?<![\w:])([a-z_]\w*)::([A-Za-z_]\w*)(?:::([A-Za-z_]\w*))?")
OWN = re.compile(r"(?<![\w:])([A-Z]\w*)::([A-Za-z_]\w*)")
MADE = re.compile(r"(?<![\w:])((?:[a-z_]\w*::)?[A-Z]\w*)::\{")
FIELD = re.compile(r"\s*([a-z_]\w*)\s*(?::|$)")
CALL = re.compile(r"(?<![\w.:])((?:[a-z_]\w*::)?(?:[A-Z]\w*::)?[A-Za-z_]\w*)\(")
TAG = re.compile(r"<((?:[a-z_]\w*::)?[A-Z]\w*)(?=\s)")
ATTR = re.compile(r"\s*([a-z_]\w*)\s*=>?\s*(?=\{)")
SIGNED = re.compile(r"^((?:[A-Z]\w*::)?[A-Za-z_]\w*)(\(.*\)) -> .*$", re.M)
GIVEN = re.compile(r"\s*([a-z_]\w*)\s*(?:~|\?|=(?![=>]))")
SAID = re.compile(r"\s*([a-z_]\w*)\s*[~?]?\s*$")
WORD = re.compile(r"(?<![\w/#.-])(?:[A-Z]\w*[a-z]\w*|[a-z]\w*_\w*|[A-Z][A-Z0-9]*_[A-Z0-9_]+)(?!\w)")
FILE = re.compile(r"(?<![\w./*<>-])(?!_)[\w.-][\w./-]*\.(?:pion|py|sh|txt|md|mjs|cjs)(?![\w*])")
PART = re.compile(r"\.\.\.|…")
BEFORE = re.compile(r"^\| Before \|[^\n]*\n\|[-|: ]*\n((?:\|[^\n]*\n?)*)", re.M)
ROW = re.compile(r"^\| \*\*`(\w+)`\*\*[^|\n]*\| ([^|\n]*?) \| ([^|\n]*?) \|", re.M)
ALSO = re.compile(r"`([A-Z]\w+)`\((?=[a-z)])")
ENUM = re.compile(r"\| `([\w:]+)` \| ([^|\n]*?) \|\n")
SIDES = ("desktop", "mobile", "")
CODE = (".pion", ".py", ".sh", ".toml", ".yml", ".mjs", ".cjs")
NOT_OURS = {"THIRD_PARTY_NOTICES.md"}
TELLS = re.compile(r"packages/\w+_(?:ui|audit)/src/(?!\w*_test\.pion)\w+\.pion")
WHOLE = {"skills/invar-desktop/CATALOG.md": "desktop_ui", "docs/mobile/CATALOG.md": "mobile_ui"}
HAPTICS = {
    "UISelectionFeedbackGenerator", "UIImpactFeedbackGenerator", "UINotificationFeedbackGenerator",
    "TEXT_HANDLE_MOVE", "KEYBOARD_TAP", "CONTEXT_CLICK", "LONG_PRESS",
}
ELSEWHERE = {
    # (a stand-in for a component's name; the words of whichever component)
    "": {"Name", "XWords"},
    # (the systems' own names)
    "docs/mobile/GESTURES.md": HAPTICS,
    "skills/invar-mobile/TOKENS.md": HAPTICS,
    # (what 0.1 had, and what the framework had then)
    "docs/mobile/MIGRATION.md": {
        "Dot", "press_feel", "nav_fold", "nav_fold_span", "r_xl", "r_menu", "change_card_pad", "menu_words_at",
        "menu_card_out", "mood_pad_pad_y", "mood_step", "trend_ink", "knob_spring",
    },
    # (what a formula calls its terms)
    "skills/invar-desktop/TOKENS.md": {"box_c", "perceptual_c", "left_ink", "right_ink"},
    # (the reader's own app)
    "skills/invar-mobile/SKILL.md": {"my_look"},
}


def side_of(rel):
    """Which half of the repository a doc is of, `""` for one of both."""
    return next((side for side in SIDES if side and side in rel), "")


class Docs:
    def __init__(self, root, files, elsewhere, write=False):
        self.root, self.files, self.elsewhere, self.write = root, files, elsewhere, write
        self.pkgs, self.faults, self.read = packages(root), [], 0
        self.paths = {f[i:] for f in files for i in [0] + [m.end() for m in re.finditer("/", f)]}
        words = {side: set() for side in SIDES}
        # (what stands in the code itself, and not in a string of it alone)
        self.coded = {side: set() for side in SIDES}
        for f in files:
            if not f.endswith(CODE) or f.startswith("scripts/") and os.path.basename(f) == os.path.basename(__file__):
                continue
            text = read(os.path.join(root, f))
            if f.endswith("_test.pion"):
                # (of a test, what it is called, what it declares and the `-D` it reads: not a name gone from the libraries
                # it still says)
                here = set(re.findall(r"^(?:fn|let) (\w+)", text, re.M)) | set(re.findall(r'build_define\("(\w+)"\)', text))
            else:
                here = set(re.findall(r"\w+", re.sub(r"//[^\n]*", "", text) if f.endswith(".pion") else text))
                if f.endswith(".pion"):
                    for side in {side_of(f), ""}:
                        self.coded[side].update(re.findall(r"\w+", blank(text)))
            here.add(os.path.basename(f).split(".")[0])
            for side in SIDES:
                if side_of(f) in ("", side) or side == "":
                    words[side] |= here
        self.words = {side: sorted(w) for side, w in words.items()}
        self.known = words

    def fault(self, code, at, words, end=0, new=None):
        """A fault at `at`; `new`: what the code says, for what stands from there to `end`."""
        if new is not None and self.write:
            self.edits.append((at, end, new))
        else:
            self.faults.append(f"{code} {self.rel}:{self.text.count(chr(10), 0, at) + 1}: {words}")

    def holders(self, pkg=""):
        """The packages a name is looked for in: the one it is said of, else those of the doc's own half."""
        if pkg:
            return [self.pkgs[pkg]] if pkg in self.pkgs else []
        side = side_of(self.rel)
        return [p for n, p in self.pkgs.items() if side and n.startswith(side)]

    def fn(self, name):
        pkg, rest = name.split("::", 1) if re.match(r"[a-z_]\w*::", name) else ("", name)
        return next((p.fns[rest] for p in self.holders(pkg) if rest in p.fns), None)

    def names(self, text, base):
        """Every name in `text` said of a package or of a type (`thing_`: whatever begins so)."""
        for m in PATH.finditer(text):
            pkg, name, member = m.groups()
            if pkg not in self.pkgs or name in self.elsewhere:
                continue
            p = self.pkgs[pkg]
            if name not in p.names and not (name.endswith("_") and any(n.startswith(name) for n in p.names)):
                self.fault("DOC_NAME", base + m.start(), f"`{pkg}` has no public `{name}`")
            elif member and name in p.types and member not in p.types[name]:
                self.fault("DOC_NAME", base + m.start(), f"`{pkg}::{name}` has no `{member}`")
        for m in OWN.finditer(text):
            of = [p.types[m.group(1)] for p in self.holders() if m.group(1) in p.types]
            if of and not any(m.group(2) in t for t in of):
                self.fault("DOC_NAME", base + m.start(), f"`{m.group(1)}` has no `{m.group(2)}`")
        for m in MADE.finditer(text):
            pkg, _, name = m.group(1).rpartition("::")
            of = [p.types[name] for p in self.holders(pkg) if name in p.types]
            for f in filter(None, map(FIELD.match, parts_in(text, m.end() - 1)[0] or [])):
                if of and not any(f.group(1) in t for t in of):
                    self.fault("DOC_NAME", base + m.start(), f"`{name}` has no `{f.group(1)}`")

    def calls(self, text, base, whole):
        """The calls in `text` beside what they call; `whole`: a block's, which give all they must."""
        for m in CALL.finditer(text):
            fn, (parts, end) = self.fn(m.group(1)), parts_in(text, m.end() - 1)
            if fn is None or parts is None or text[: m.start()].endswith("fn "):
                continue
            inside = text[m.end() : end]
            if not whole and ";" in inside and "{" not in inside:
                self.halves(m.group(1), fn, base + m.end(), inside)
                continue
            self.given(m.group(1), fn, [g.group(1) for g in map(GIVEN.match, parts) if g], base + m.start(), whole and not PART.search(inside))
        for m in TAG.finditer(text) if whole else ():
            fn, given, at = self.fn(m.group(1)), [], m.end()
            while a := ATTR.match(text, at):
                given.append(a.group(1))
                at = (parts_in(text, a.end())[1] or a.end()) + 1
            if fn is not None:
                held = not text[at:].lstrip().startswith("/>")
                self.given(m.group(1), fn, [g for g in given if g != "in"] + ["children"] * held, base + m.start(), True)

    def given(self, name, fn, given, at, whole):
        for g in given:
            if g not in fn.must and g not in fn.may:
                self.fault("DOC_ARG", at, f"`{name}` takes no `{g}`")
        left = [n for n in fn.must if n not in given]
        if whole and left:
            self.fault("DOC_ARG_LEFT", at, f"`{name}` must be given `{'`, `'.join(left)}`")

    def halves(self, name, fn, at, inside):
        """`Name(must~; may, …)`, as the mobile skill's catalog says a call."""
        must, _, may = inside.partition(";")
        said = [[re.sub(r"[~?].*", "", n.strip()) for n in half.split(",") if n.strip()] for half in (must, may)]
        part = PART.search(may) is not None
        said[1] = [n for n in said[1] if not PART.search(n)]
        by_place = [n for n in said[0] if n in fn.placed]
        said[0] = [n for n in said[0] if n not in by_place]
        may = ", ".join(in_order(said[1], fn.may, part) + ["…"] * part)
        new = ", ".join(by_place + [n + "~" for n in fn.must]) + ("; " + may if may else "")
        self.lists(name, [(said[0], fn.must, False), (said[1], fn.may, part)], at, at + len(inside), new)

    def lists(self, name, halves, at, end, new):
        """What a catalog lists of `name`, each of `halves`: what it says, what there is, whether it says it leaves some out."""
        wrong = "".join(
            "".join(f" -{n}" for n in said if n not in there) + "".join(f" +{n}" for n in there if n not in said and not part)
            for said, there, part in halves
        )
        if wrong:
            self.fault("DOC_SIGNATURE", at, f"`{name}` as listed, against the code:{wrong}", end, new)

    def tables(self):
        """The desktop catalog's rows of components and of enums."""
        for m in ROW.finditer(self.text):
            name, fn = m.group(1), self.fn(m.group(1))
            if fn is None:
                self.fault("DOC_NAME", m.start(), f"no public component `{name}`")
                continue
            for cell, there in ((2, fn.must), (3, fn.may)):
                said = re.findall(r"`(\w+)`", m.group(cell))
                new = ", ".join(f"`{n}`" for n in in_order(said, there)) or "none"
                self.lists(name, [(said, there, False)], *m.span(cell), new)
        for m in ALSO.finditer(self.text):
            fn, (parts, end) = self.fn(m.group(1)), parts_in(self.text, m.end() - 1)
            if fn is None or parts is None:
                self.fault("DOC_NAME", m.start(), f"no public component `{m.group(1)}`")
                continue
            there = [n for n in fn.placed if n not in ("parent", "self")] + fn.must
            said = [w for p in parts for w in re.findall(r"^\s*(\w+)", p.split(";")[0])]
            self.lists(m.group(1), [(said, there, False)], m.end(), end, ", ".join(there))
        for m in re.finditer(r"^\| Enum \| Variants \|\n\|[-|]*\n((?:\|[^\n]*\n)*)", self.text, re.M):
            for r in ENUM.finditer(self.text, m.start(1), m.end(1)):
                pkg, _, name = r.group(1).rpartition("::")
                there = next((p.cases[name] for p in self.holders(pkg) if name in p.cases), [])
                said = re.findall(r"`([^`]+)`", re.sub(r" \([^)|]*\)(?= ·| *$)", "", r.group(2)))
                self.lists(r.group(1), [(said, there, "…" in r.group(2))], *r.span(2), " · ".join(f"`{c}`" for c in there))

    def words_in(self, text, base):
        known, words = self.known[side_of(self.rel)], self.words[side_of(self.rel)]
        for m in WORD.finditer(text):
            w = m.group()
            i = bisect.bisect_left(words, w)
            if w not in known and w not in self.elsewhere and not (w.endswith("_") and words[i : i + 1] and words[i].startswith(w)):
                self.fault("DOC_WORD", base + m.start(), f"`{w}` is nowhere in the code")
        for m in FILE.finditer(text):
            if m.group().lstrip("./") not in self.paths and m.group() not in self.elsewhere:
                self.fault("DOC_FILE", base + m.start(), f"no file `{m.group()}`")

    def look_over_told(self, rel):
        """What a source tells its reader in its strings."""
        self.rel, self.text, self.edits = rel, read(os.path.join(self.root, rel)), []
        coded = self.coded[side_of(rel)]
        for s in STRING_OR_COMMENT.finditer(self.text):
            for m in SPAN.finditer(s.group(1) or ""):
                self.read += 1
                span, at = m.group(2), s.start(1) + m.start(2)
                self.names(span, at)
                self.calls(span, at, False)
                for w in WORD.finditer(span):
                    if w.group() not in coded:
                        self.fault("DOC_WORD", at + w.start(), f"`{w.group()}` is nowhere in the code")

    def look_over(self, rel):
        path = os.path.join(self.root, rel)
        self.rel, self.text, self.edits = rel, read(path), []
        for m in FENCE.finditer(self.text):
            if not m.group(2).startswith("pion"):
                continue
            block = m.group(3)
            for d in SIGNED.finditer(block):
                fn = self.fn(d.group(1))
                if fn is None:
                    self.fault("DOC_NAME", m.start(3) + d.start(), f"no public function `{d.group(1)}`")
                elif fn.said != d.group():
                    self.fault("DOC_SIGNATURE", m.start(3) + d.start(), f"the code says `{fn.said}`", m.start(3) + d.end(), fn.said)
            block = blank(SIGNED.sub(lambda d: " " * len(d.group()), block))
            self.names(block, m.start(3))
            self.calls(block, m.start(3), True)
        for m in SPAN.finditer(FENCE.sub(lambda m: re.sub(r"[^\n]", " ", m.group()), without_before(self.text))):
            self.read += 1
            span = blank(m.group(2))
            self.names(span, m.start(2))
            self.calls(span, m.start(2), False)
            self.words_in(span, m.start(2))
        self.tables()
        pkg = self.pkgs.get(WHOLE.get(rel))
        for name in sorted(n for n, fn in pkg.fns.items() if n[0].isupper() and "::" not in n and fn.placed[:1] == ["parent"]) if pkg else ():
            if not re.search(rf"\b{name}\b", self.text):
                self.fault("DOC_MISSING", 0, f"`{name}` is public and not in the catalog")
        if self.edits:
            text = self.text
            for at, end, new in sorted(self.edits, reverse=True):
                text = text[:at] + new + text[end:]
            with open(path, "w", encoding="utf-8") as f:
                f.write(text)
            print(f"check_doc_names: {rel}: {len(self.edits)} written")


def in_order(said, there, part=False):
    """The names of `there`, those a row lists already in the order it has them, then what it leaves out."""
    return [n for n in said if n in there] + [n for n in there if n not in said and not part]


def faults_of(root, files, elsewhere=None, write=False):
    """Every fault of the docs among `files` and of what the libraries tell, and how many names in backquotes were read."""
    elsewhere = ELSEWHERE if elsewhere is None else elsewhere
    docs = Docs(root, files, set(), write)
    for rel in files:
        if rel.endswith(".md") and rel not in NOT_OURS:
            docs.elsewhere = elsewhere.get("", set()) | elsewhere.get(rel, set())
            docs.look_over(rel)
        elif TELLS.fullmatch(rel):
            docs.look_over_told(rel)
    return docs.faults, docs.read


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--root", default=ROOT)
    ap.add_argument("--write", action="store_true")
    a = ap.parse_args()
    ls = ["git", "ls-files", "-z", "-co", "--exclude-standard"]
    files = subprocess.run(ls, cwd=a.root, capture_output=True, text=True, check=True).stdout.split("\0")
    faults, count = faults_of(a.root, [f for f in files if f and os.path.exists(os.path.join(a.root, f))], write=a.write)
    for f in faults:
        print("check_doc_names: " + f)
    print(f"check_doc_names: {len(faults)} violation(s) (FAILED)" if faults else f"check_doc_names: passed ({count} passages in backquotes, 0 violations)")
    return 1 if faults else 0


if __name__ == "__main__":
    sys.exit(main())
