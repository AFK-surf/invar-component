"""What compiles and is wrong all the same, for `ui.py see`: neither the compiler, nor a page that runs, says anything of it.

A fault that is none is worse here than one that is missed: right code gets broken over it. So what a name means, what a call calls and of what type
a thing is is what the compiler says of it (`pionc query types`), and code is read as code: `outline` tells it from the words in it."""
import re
from functools import lru_cache

CHANGES = r"builtin::(?:Array|Map)::(?:push|insert|remove|extend|pop|clear|sort\w*|reverse|truncate|swap|set)$"  # (what such a thing does to itself)
SORTS = r"(?:ordered_)?collections::arr_sort\w*$"  # (what does it to the array that it is given first)
SIGNAL = r"signals::\w+::"


@lru_cache(None)
def outline(s):
    """`s` with blanks for its comments and the words of its strings, no shorter; what code stands in a string stays. Then where those words
    stand: (from, to); and of each bracket where its other one is."""
    out, words, pairs, open_, at = list(s), [], {}, [], 0
    token = re.compile(r"""//[^\n]*|^[ \t]*#\|[^\n]*|b?'(?:\\.|[^'\\\n])+'|["(\[{)\]}]""", re.M)
    while m := token.search(s, at):
        c, at = m[0], m.end()
        if c in ("(", "[", "{"):
            open_.append(m.start())
        elif c in (")", "]", "}") and open_:
            pairs[open_[-1]], pairs[m.start()] = m.start(), open_[-1]
            begun = open_.pop()
        elif len(c) > 1:
            out[m.start(): at] = " " * len(c)
        if c == '"' or c == "}" and at - 1 in pairs and s[begun - 1: begun] == "\\" and out[begun - 1] == " ":  # (a string begins, or goes on)
            end = re.compile(r"(?:[^\"\\\n]|\\[^{\n])*").match(s, at).end()
            words.append((at, end))
            more = s.startswith("\\{", end)
            out[at: end + more] = " " * (end + more - at)
            at = end + (not more)  # (its last quote; or on into the code that it holds)
            if more:
                open_.append(end + 1)
                at = end + 2
    return "".join(out), words, pairs


def imports(s):
    """The packages that a file names: what they are called there -> what at home."""
    code = outline(s)[0]
    return {m[2] or m[1]: m[1] for m in re.finditer(r'\bimport "(\w+)"(?:\s+as\s+(\w+))?', s) if code.startswith("import", m.start())}


class Source:
    """A file, and what the compiler says of it. (Pion counts in bytes. A `Source`'s text has a letter for each byte)"""

    def __init__(self, path, said):
        with open(path, "rb") as f:
            self.text = f.read().decode("latin-1")
        self.path, self.calls, self.names = path, said["call_targets"], {}
        self.code, self.words, self.pairs = outline(self.text)
        self.brackets = {self.code.find("(", c["op_byte"]): c for c in self.calls if re.compile(r"(?:\.\s*\w+\s*)?\(").match(self.code, c.get("op_byte", 0))}
        for b in said["bindings"]:
            self.names.setdefault(b["name"], []).append(b)
        self.closures = {}  # where it begins -> (where it ends, its type)
        types = [(e["start_byte"], e["ty"]) for e in said["expr_tys"] if "->" in e["ty"]]
        types += [(self.given(b)[0], b["ty"]) for bs in self.names.values() for b in bs if b["kind"] == "let" and "->" in b["ty"]]
        for at, ty in types:
            if self.code.startswith("fn(", at):
                self.closures[at] = (self.body(at + 2), ty)

    def line(self, at):
        return self.text.count("\n", 0, at) + 1

    def body(self, at):
        """Where the function ends whose arguments' bracket is at `at`."""
        begin = self.code.find("{", self.pairs.get(at, at))
        return self.pairs.get(begin, begin)

    def holder(self, at, of="{"):
        """The nearest bracket, one of `of`, that is open at `at`."""
        return max((a for a, b in self.pairs.items() if a < at < b and self.code[a] in of), default=-1)

    def given(self, b):
        """From where to where what a `let` gives its name stands, as far as its line goes on."""
        m = re.compile(r"[^\n=]*=\s*").match(self.code, b["end_byte"])
        return (m.end(), self.code.find("\n", m.end())) if m else (-1, -1)

    def means(self, name, at):
        """What a small-letter name means where it stands: the last that was called so, of those that reach there."""
        def reaches(b):
            begin = self.holder(b["start_byte"], "{(" if b["kind"].endswith("param") else "{")
            end = self.body(begin) if self.code[begin] == "(" else self.pairs.get(begin, len(self.code))
            return b["start_byte"] <= at <= end
        return max(filter(reaches, self.names.get(name, [])), key=lambda b: b["start_byte"], default=None)

    def around(self, at):
        """The closure that `at` stands in."""
        return max((a for a, (b, _) in self.closures.items() if a < at < b), default=None)

    def called_with(self, at):
        """What is called with the thing at `at`, and as which argument, where that has a name; nothing where it is not an argument itself."""
        bracket = self.holder(at, "([{")
        name = re.search(r"(?:(\w+)\s*=|[(,])\s*$", self.code[max(bracket, 0): at])
        return (target(self.brackets[bracket]), name[1] or "") if name and bracket in self.brackets else ("", "")


def target(call):
    """What a call calls, by the name that its package has at home."""
    return re.sub(r"__[0-9a-f]{8}(?=::)", "", call.get("target_canon") or call["target"])


def held(f):
    """An array that a signal holds, changed where it is and given back to the signal: that has the same one as before, and tells nobody."""
    for c in f.calls:
        if re.match(SORTS, target(c)):
            name = re.compile(r"[^(]*\(\s*([a-z_]\w*)(?:\.\w+)*\s*[,)]").match(f.code, c["start_byte"])
        else:
            name = re.match(CHANGES, target(c)) and re.fullmatch(r"([a-z_]\w*)(?:\.\w+)*\s*", f.code[c["start_byte"]: c.get("op_byte", 0)])
        b = name and f.means(name[1], c["start_byte"])
        if not b:
            continue
        same = lambda at: f.means(name[1], at) is b
        if b["kind"] == "let":
            begin, end = f.given(b)
            for g in f.calls:
                if g["start_byte"] == begin and re.match(SIGNAL + "(get|untracked)$", target(g)) and not re.match(r"\s*\.", f.code[g["end_byte"]:]):
                    back = rf"{re.escape(f.code[begin: g['op_byte']].strip())}\s*\.\s*set\(\s*({name[1]})\s*\)"
                    if any(same(m.start(1)) for m in re.compile(back).finditer(f.code, c["end_byte"])):
                        yield b["start_byte"], "the array that the signal holds is changed and set again, which is no change: begin with `.get().copy()`"
        elif b["kind"] == "closure_param":
            bracket = f.holder(b["start_byte"], "(")  # (that of the closure's arguments)
            given = re.compile(rf"(?<![\w.])({name[1]})\s*\}}").finditer(f.code, c["end_byte"], f.body(bracket) + 1)
            if re.match(SIGNAL + "update$", f.called_with(bracket - 2)[0]) and any(same(m.start(1)) for m in given):
                yield f.brackets[f.holder(bracket, "(")]["op_byte"], ("the array that the signal holds is changed and given back, which is no change: "
                      "change a `.copy()` of it, and give that")


def stale(f, files):
    """Signals read in what builds a page. That runs once, so what it shows stays as it was."""
    for c in f.calls:
        if re.match(SIGNAL + "get$", target(c)) and builds(f, c["start_byte"], files, set()):
            yield c["start_byte"], (f"`{re.sub(chr(92) + 's+', '', f.text[c['start_byte']: c['end_byte']])}` is read once, as the page is built: what it shows "
                                    "never changes. Read it inside the closure that shows it (`.untracked()` where once is meant)")


def builds(f, at, files, seen):
    """Whether what stands there runs as a page is built. One and the same `fn(v : view::View)` may be there to build in, or to do something
    with a place that is built: that is told by where it is used."""
    c = f.around(at)
    if c is not None:
        if not re.search(r"\bView\b.*\) -> (?:Unit|(?:\w+::)?View)$", f.closures[c][1]):
            return False
        let = next((b for bs in f.names.values() for b in bs if b["kind"] == "let" and f.given(b)[0] == c), None)
        return given(f, c, files, seen) if not let else used(let["name"], [f], files, seen, let)
    for m in re.finditer(r"^(?:pub )?fn (\w+)(?:\[[^\n(]*\])?(\()", f.code, re.M):
        if m.end() < at < f.body(m.start(2)):
            says = f.code[m.end(): f.code.find("{", f.pairs[m.start(2)])]
            return bool(re.search(r":\s*(?:\w+::)?View\b.*->\s*(?:Unit|(?:\w+::)?View)\s*$", says, re.S)) and used(m[1], files, files, seen)
    return False  # (a type's own, `Type::does`, a test)


def given(f, at, files, seen):
    """Whether the function that stands there, given to something, is called as a page is built."""
    what, name = f.called_with(at)
    does = re.search(r"\bon_\w+$", name or what) or what.startswith("headless::")  # (the parts of `headless` may read what is so then)
    return bool(what) and not does and builds(f, at, files, seen)


def used(name, where, files, seen, let=None):
    """Whether a function is called, anywhere, as a page is built. One that nobody calls is the app's root, or its page."""
    if (name, id(let)) in seen:
        return False
    seen.add((name, id(let)))
    uses = [(f, m) for f in where for m in re.finditer(rf"(?<![\w.]){name}\b(?!\s*=[^=])", f.code)
            if f.means(name, m.start()) is let and not re.search(r"\b(?:fn|let) $", f.code[max(0, m.start() - 4): m.start()])]
    return not uses or any((builds if f.code.startswith("(", m.end()) else given)(f, m.start(), files, seen) for f, m in uses)


def literal(f):
    for begin, end in f.words:
        for m in re.finditer(r"(?<!\\)(?:\\\\)*(?:\\\(([^()\"]*)|\$\{([^{}\"]*))", f.text[begin: end]):
            if any(f.means(n, begin) for n in re.findall(r"(?<![\w.])[a-z_]\w*", m[1] or m[2] or "")):
                yield begin + m.start(), 'this is shown as it is written: a value in a text is `"\\{name}"`' + ' (meant as it stands: `"$" + "{name}"`)' * (m[2] is not None)


def matches_all(f):
    """A name in a pattern is a new one, whatever else is called so."""
    for b in (b for bs in f.names.values() for b in bs if b["kind"] == "pattern"):
        at, end = b["start_byte"], b["end_byte"]
        if re.search(r"\b(?:if|while) let $", f.code[max(0, at - 10): at]):
            yield at, "always true, `None` too: `if found is Some(x) {`"
        arrow = re.compile(r"\s*=>").match(f.code, end)
        if arrow and re.search(r"[{},\n]\s*$", f.code[: at]):
            block, at_ = f.holder(at), arrow.end()
            while 0 <= at_ < f.pairs.get(block, 0):  # (one after it is never come to; as the last it is what "all else" is written as)
                if f.code.startswith("=>", at_):
                    yield at, "this matches everything: a small first letter makes a new name. An enum's value begins with a capital or a point"
                    break
                at_ = f.pairs[at_] + 1 if f.code[at_] in "([{" else at_ + 1


def traps(files, lint):
    """What compiles and is wrong all the same: file, line, words."""
    for f in files:
        for found in (held(f), stale(f, files), literal(f), matches_all(f)):
            yield from ((f.path, f.line(at), words) for at, words in found)
    for d in lint.get("diagnostics", []):
        if d["code"] == "L_UNUSED_RESULT":
            with open(d["file"], encoding="utf-8") as f:
                begins = f.read().split("\n")[d["line"] - 1].lstrip()[:1]
            yield d["file"], d["line"], d["message"] + (": call it, with `()`" if "-> Unit`" in d["message"] else " (a line that begins with `-` is one of its own)" * (begins == "-"))
