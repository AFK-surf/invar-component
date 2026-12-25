#!/usr/bin/env python3
"""Upgrade helper: puts an app's words and lists in functions where the compiler asks for one (`docs/upgrade.md`).

Raise the pins first. Then this checks the app (`$PIONC`, or `pionc`), reads the errors, and where one says `() -> X` was
wanted and an `X` given, puts the argument, field or part of a pair as it stands in `fn() { ... }`; and again, for an
error hides others behind it, until none it knows is left. It knows no list of ours and guesses nothing: the places and
the types are the compiler's own. What is left is printed for you to do by hand. Only files under APP are written.

  --out NAMES   arguments to take out where the compiler does not know them any more (`cancel_label,close_label`). What
                they said goes with them: say the language at the root first
  --dry         write nothing, say what the first round would do

usage: python3 scripts/upgrade.py APP [--out NAMES] [--dry] [-- ARGS FOR `pionc check`]
"""
import argparse
import collections
import json
import os
import re
import subprocess
import sys

BLANK = " \n\t"
CALLED = re.compile(r"(?:call to|method|variant) `(?:\w+::)*(\w+)`")
UNKNOWN = re.compile(r"unknown named argument `(\w+)`")
NAMED = re.compile(r"(\w+)([~?]?)\s*=\s*(?!=)")
FIELD = re.compile(r"(\w+)()\s*:\s*(?!:)")
ARM = "`match` arm type mismatch"
MAYBE = re.compile(r"(\w+::)?Some\s*\(")
NOT_CALLS = {"if", "match", "while", "for", "fn"}
MOST_ROUNDS = 30


class Source:
    """A file's text, and of each character: the bracket that holds it, and whether it is in a string or a comment."""

    def __init__(self, text):
        n = len(text)
        self.text, self.held, self.quiet, self.close = text, [-1] * (n + 1), bytearray(n + 1), {}
        self.lines = [0]
        for line in text.split("\n"):
            self.lines.append(self.lines[-1] + len(line) + 1)
        open_, i = [], 0
        while i < n:
            end = self.quiet_end(i)
            if end:
                for k in range(i, end):
                    self.quiet[k], self.held[k] = 1, open_[-1] if open_ else -1
                i = end
                continue
            self.held[i] = open_[-1] if open_ else -1
            if text[i] in "([{":
                open_.append(i)
            elif text[i] in ")]}" and open_:
                self.close[open_[-1]] = i
                self.held[i] = open_.pop()
            i += 1

    def quiet_end(self, i):
        """Where the string, the character or the comment that starts at `i` ends; none starts there: 0."""
        s, n = self.text, len(self.text)
        if s.startswith("//", i) or s.startswith("#|", i):
            end = s.find("\n", i)
            return end if end >= 0 else n
        if s[i] == "'":
            m = re.compile(r"'(\\u\{[^}]*\}|\\.|[^\\'])'").match(s, i)
            return m.end() if m else 0
        if s[i] != '"':
            return 0
        j, deep = i + 1, 0
        while j < n:
            if s.startswith("\\{", j):
                deep, j = deep + 1, j + 2
            elif s[j] == "\\":
                j += 2
            elif deep and s[j] == '"':
                j = self.quiet_end(j)
            elif deep and s[j] in "{}":
                deep, j = deep + (1 if s[j] == "{" else -1), j + 1
            elif s[j] == '"':
                return j + 1
            else:
                j += 1
        return n

    def place(self, line, col):
        """The character an error's line and column (counted in bytes) say."""
        start = self.lines[line - 1]
        raw = self.text[start : self.lines[line] - 1].encode()[: col - 1]
        return start + len(raw.decode(errors="ignore"))

    def part(self, pos, called):
        """The part (from, to) round `pos` of what `called` names: a call's argument, or `{}`, a struct's field."""
        at, child = self.held[pos], pos
        while at >= 0:
            word = re.search(r"(\w+)[~?]?\s*$", self.text[:at])
            word = word.group(1) if word else ""
            if called == "{}":
                found = self.text[at] == "{"
            else:
                found = self.text[at] == "(" and (word == called if called else word and word not in NOT_CALLS)
            if found:
                a = b = child
                while a > at + 1 and not self.comma(a - 1, at):
                    a -= 1
                while b < self.close.get(at, len(self.text)) and not self.comma(b, at):
                    b += 1
                return self.trimmed(a, b)
            child, at = at, self.held[at]
        return None

    def arms(self, at):
        """The arrow of each arm of the `match` whose bracket is `at`."""
        end = self.close.get(at, at)
        return [k for k in range(at, end) if self.text.startswith("=>", k) and self.held[k] == at and not self.quiet[k]]

    def arm(self, pos):
        """The bracket of the `match` whose arm begins at `pos`, and which arm that is."""
        return self.held[pos], sum(k < pos for k in self.arms(self.held[pos]))

    def comma(self, i, at):
        return self.text[i] == "," and self.held[i] == at and not self.quiet[i]

    def trimmed(self, a, b):
        while a < b and self.text[a] in BLANK:
            a += 1
        while b > a and self.text[b - 1] in BLANK:
            b -= 1
        return a, b


def bare(expected, found):
    """Both without their `Option`: an argument that may be left out is said so on both sides. One side's alone stays."""
    if expected.startswith("Option[") and found.startswith("Option["):
        return expected[7:-1], found[7:-1], True
    return expected, found, False


def wants(expected, found):
    """Whether `expected` is a function that gives what was `found`."""
    return expected == "() -> " + found or (expected.startswith("() -> Array[") and found == "Array[<error>]")


def types_of(pair):
    """`(A, (B, C))` as `[A, (B, C)]`."""
    out, deep, last = [], 0, 1
    for i in range(1, len(pair)):
        deep += (pair[i] in "([") - (pair[i] in ")]")
        if (pair[i] == "," and deep == 0) or i == len(pair) - 1:
            out.append(pair[last:i].strip())
            last = i + 1
    return out


def wrapped(text, named):
    """`text`, an argument or a field, with what it gives in a function; `None` where that wants an eye."""
    if re.fullmatch(r"\w+~", text):
        return f"{text[:-1]}=fn() {{ {text[:-1]} }}"
    m = named.match(text)
    if re.fullmatch(r"\w+\?", text) or (m and m.group(2) == "?"):
        return None
    if named is FIELD and not m:
        return f"{text}: fn() {{ {text} }}" if re.fullmatch(r"\w+", text) else None
    head = m.end() if m else 0
    return f"{text[:head]}fn() {{ {text[head:]} }}"


def whole_match(src, part, wrong):
    """Whether `part` is a `match` with an error in every arm (`wrong`: each arm said to be wrong). One arm a function already:
    the others want it each, by hand."""
    text = src.text[part[0] : part[1]]
    m = NAMED.match(text)
    if not re.compile(r"match\b").match(text, m.end() if m else 0):
        return False
    at = next((k for k, end in src.close.items() if end == part[1] - 1), None)
    return at is not None and {i for held, i in wrong if held == at} == set(range(len(src.arms(at)))) != set()


def edits_of(src, error, out, wrong, asked):
    """What puts `error` right: `[(from, to, new text)]`, empty where it is not known. `asked`: the arguments (of what, their
    name) found to be given an `Option` themselves, not left out."""
    pos, message = src.place(error["line"], error["col"]), error["message"]
    expected, found, maybe = bare(error.get("expected") or "", error.get("found") or "")
    called = CALLED.search(message)
    called = called.group(1) if called else None
    gone = UNKNOWN.match(message)
    if gone:
        return taken_out(src, pos, called, gone.group(1)) if gone.group(1) in out else []
    field = message.startswith("field `")
    if wants(expected, found):
        part = src.part(pos, "{}" if field else called)
        text = src.text[part[0] : part[1]] if part else ""
        # (an arm of a `match` names no call: the argument the `match` is the whole of, where every arm says so)
        if part and not field and not called and not (message == ARM and whole_match(src, part, wrong)):
            return []
        # (an `Option` of a function is what is wanted itself, unless it is an argument that may be left out, given by name)
        given = NAMED.match(text)
        if maybe and (field or not given or MAYBE.match(text, given.end()) or (called, given.group(1)) in asked):
            return []
        new = part and wrapped(text, FIELD if field else NAMED)
        return [(*part, new)] if new else []
    if found.startswith("() -> Option[") and expected == f"Option[() -> {found[len('() -> Option[') :]}":
        # (put in a function a round ago, as if it might be left out: it wants the `Option`, so it stands as it was)
        part = src.part(pos, called)
        put = part and re.compile(r"(\w+)=fn\(\) \{ (.*) \}", re.S).fullmatch(src.text, *part)
        if put:
            asked.add((called, put.group(1)))
            return [(*part, f"{put.group(1)}={put.group(2)}")]
    if expected.startswith("(") and found.startswith("(") and "() -> " in expected and not field:
        return in_pair(src, src.part(pos, called), types_of(expected), types_of(found))
    return []


def in_pair(src, part, expected, found):
    """The parts of a pair written out in the argument `part`, each put in a function where one is wanted."""
    if not part:
        return []
    m = NAMED.match(src.text[part[0] : part[1]])
    at = part[0] + (m.end() if m else 0)
    if src.text[at] != "(" or src.close.get(at) != part[1] - 1 or len(expected) != len(found):
        return []
    cuts = [at] + [k for k in range(at + 1, part[1]) if src.comma(k, at)] + [part[1] - 1]
    if len(cuts) != len(found) + 1:
        return []
    out = []
    for i, (e, f) in enumerate(zip(expected, found)):
        if wants(e, f):
            a, b = src.trimmed(cuts[i] + 1, cuts[i + 1])
            out.append((a, b, f"fn() {{ {src.text[a:b]} }}"))
    return out


def taken_out(src, pos, called, name):
    """The argument `name` of the call round `pos`, out with one of its commas."""
    said = re.compile(rf"\b{name}\s*(=(?!=)|[~?])")
    near = [m.start() for m in said.finditer(src.text) if not src.quiet[m.start()]]
    for at in sorted(near, key=lambda k: abs(k - pos)):
        part = src.part(at, called)
        if part and part[0] == at and abs(src.text.count("\n", 0, at) - src.text.count("\n", 0, pos)) <= 14:
            a, b = part
            after = re.compile(r"\s*,\s*").match(src.text, b)
            if after:
                return [(a, after.end(), "")]
            before = re.compile(r"\s*,?\s*$").search(src.text[:a])
            return [(before.start(), b, "")]
        # (a tag's, told of where it stands: no comma, out with the blank before it)
        tag = at == pos and re.compile(rf"{name}\s*=>?\s*(?=\{{)").match(src.text, at)
        if tag:
            return [(len(src.text[:at].rstrip()), src.close[tag.end()] + 1, "")]
    return []


def put_right(text, errors, out, asked):
    """`text` with what is known of `errors` put right, how many places, and the errors left."""
    src, edits, left = Source(text), {}, []
    wrong = {src.arm(src.place(e["line"], e["col"])) for e in errors if e["message"] == ARM}
    for error in errors:
        found = edits_of(src, error, out, wrong, asked)
        if not found:
            left.append(error)
        for a, b, new in found:
            edits[(a, b)] = new
    # (what lies within another waits for the next round)
    kept, end = [], -1
    for a, b in sorted(edits, key=lambda k: (k[0], -k[1])):
        if a >= end:
            kept.append((a, b))
            end = b
    for a, b in reversed(kept):
        text = text[:a] + edits[(a, b)] + text[b:]
    return text, len(kept), left


def check(app, more):
    run = subprocess.run([os.environ.get("PIONC", "pionc"), "check", "--json", "--include-tests", *more, "."], cwd=app, capture_output=True, text=True)
    try:
        said = json.loads(run.stdout)
    except ValueError:
        sys.exit(f"the compiler did not run: {(run.stderr or run.stdout)[-2000:]}")
    if not said.get("ok") and not said.get("diagnostics"):
        sys.exit(f"the compiler said no error of a line: {said.get('error') or run.stderr[-2000:]}")
    return [d for d in said.get("diagnostics", []) if d.get("code", "").startswith("E_")]


def upgrade(app, out=(), dry=False, more=()):
    """`app` checked and put right until nothing known is left: how many places, and the errors left."""
    app, total, asked = os.path.realpath(app), 0, set()
    for _ in range(MOST_ROUNDS):
        by_file, left, done = collections.defaultdict(list), [], 0
        for error in check(app, more):
            path = os.path.realpath(os.path.join(app, error["file"]))
            (by_file[path] if path.startswith(app + os.sep) else left).append(error)
        for path, errors in by_file.items():
            with open(path, encoding="utf-8", newline="") as f:
                text = f.read()
            new, n, rest = put_right(text, errors, set(out), asked)
            left, done = left + rest, done + n
            if new != text and not dry:
                with open(path, "w", encoding="utf-8", newline="") as f:
                    f.write(new)
        total += done
        if not done or dry:
            return total, left
    # (still at it after so many rounds: what is left is what the compiler says now)
    return total, check(app, more)


def main():
    args, more = sys.argv[1:], []
    if "--" in args:
        args, more = args[: args.index("--")], args[args.index("--") + 1 :]
    ap = argparse.ArgumentParser(usage=__doc__.split("usage: ")[1].strip())
    ap.add_argument("app")
    ap.add_argument("--out", default="")
    ap.add_argument("--dry", action="store_true")
    a = ap.parse_args(args)
    done, left = upgrade(a.app, [n for n in a.out.split(",") if n], a.dry, more)
    for e in left:
        want = f" (wanted `{e['expected']}`, given `{e['found']}`)" if e.get("expected") else ""
        print(f"{e['file']}:{e['line']}:{e['col']}: {e['message']}{want}")
    print(f"{done} {'to put' if a.dry else 'put'} right, {len(left)} left for you")
    return 1 if left else 0


if __name__ == "__main__":
    sys.exit(main())
