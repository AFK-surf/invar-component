#!/usr/bin/env python3
"""Doc colour gate: every colour and `Lc` the docs quote is what the code works out.

`scripts/doc_colors.txt` says, for each file it names, which Pion expression stands behind each figure. The expressions
are put into one small program over `desktop_tokens` and `mobile_tokens`, run, and laid beside the docs.

  DOC_COLOR_STALE    a figure the list places differs from what the code gives (`--write` puts the code's in its place)
  DOC_COLOR_UNKNOWN  a colour the list does not place that the code gives nowhere in the list for that file, and that is
                     no `given` one (a brand's seed, a colour of a product matched); or an `Lc` that is no floor
                     and no reading the list works out for that file
  DOC_COLOR_LOST     words the list looks for that the doc no longer says

  DOC_COLOR_RATIO    `contrast(...)`, WCAG 2's ratio, held to a floor said in `Lc`

The list, a line each (`#` a comment):
  [pion] ... [end]        Pion kept as it is at the head of the program (`D::` is desktop_tokens, `M::` mobile_tokens)
  @ path                  the doc the lines after it are of
  given #RRGGBB ...       colours of that doc that are given, not worked out
  floor expr; ...         `Lc` floors that doc may quote
  also expr; ...          values that doc may quote anywhere in its prose
  words => expr; ...      from `words` on (looked for after the line before; any run of blanks matches any other), the
                          figures that follow, in order. Words that start with `|` are a table's row: that line alone
  for X in A B: line      the line once for each, `$X` put in

What an expression gives says which figure it is:
  lc(a, b), ratio(a, b), level(c), share(c), num(x)   the next number (a reading, WCAG 2's ratio, an 8-bit grey, an
                          opacity in per cent, a token), to as many places as the doc says
  word(c)                 the next `white`, `near black`, `black` or colour: what the ink `c` is called
  anything else           the next colour: `#RRGGBB`, `#RRGGBBAA` or `0xRRGGBBAAL`, as the doc writes it

usage: python3 scripts/check_doc_colors.py [--write] [--list FILE]
"""
import argparse
import bisect
import os
import re
import shutil
import subprocess
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LIST = os.path.join(ROOT, "scripts", "doc_colors.txt")
HEX = re.compile(r"#[0-9A-Fa-f]{8}\b|#[0-9A-Fa-f]{6}\b|\b0x[0-9A-Fa-f]{8}L\b")
NUMBER = re.compile(r"(?<![#\w.])\d+(?:\.\d+)?(?![\w]|\.\d)")
WORD = re.compile(r"near[ -]black|\bblack\b|\bwhite\b|`#[0-9A-Fa-f]{6}`")
RATIO = re.compile(r"\bcontrast\([^\n]*\) >=? [\w:]*_least\b|\bcontrast\([^\n]*\) >=? [\w:]*\b(?:contrast_\w+|lc_\w+)")
READING = re.compile(r"\bLc (\d+(?:\.\d+)?)")
NUMBERS = ("num(", "lc(", "lc_line(", "lc_solids(", "ratio(", "level(", "share(")
REACH = 700


def split_exprs(text):
    """`a(b; c); d` cut at the semicolons outside brackets."""
    out, depth, cur = [], 0, ""
    for ch in text:
        depth += (ch in "([{") - (ch in ")]}")
        if ch == ";" and depth == 0:
            out.append(cur.strip())
            cur = ""
        else:
            cur += ch
    return [e for e in out + [cur.strip()] if e]


def read_list(path):
    """The Pion at the head, and for each doc its rows: (kind, words, expressions, line of the list)."""
    pion, docs, doc, in_pion = [], {}, None, False
    with open(path, encoding="utf-8") as f:
        lines = f.read().split("\n")
    for n, raw in enumerate(lines, 1):
        line = raw.strip()
        if line == "[pion]" or line == "[end]":
            in_pion = line == "[pion]"
            continue
        if in_pion:
            pion.append(raw)
            continue
        if not line or line.startswith("# "):
            continue
        if line.startswith("@ "):
            doc = docs.setdefault(line[2:].strip(), [])
            continue
        if doc is None:
            sys.exit(f"check_doc_colors: {path}:{n}: a line before any `@ path`")
        said = [line]
        loop = re.match(r"for (\w+) in ([^:]+): (.*)$", line)
        if loop:
            said = [loop[3].replace("$" + loop[1], x) for x in loop[2].split()]
        for one in said:
            head = one.split(" ", 1)[0]
            if head == "given":
                doc.append(("given", "", [c.upper() for c in one.split()[1:]], n))
            elif head in ("floor", "also"):
                doc.append((head, "", split_exprs(one.split(" ", 1)[1]), n))
            elif " => " in one:
                words, exprs = one.split(" => ", 1)
                doc.append(("at", words.strip(), split_exprs(exprs), n))
            else:
                sys.exit(f"check_doc_colors: {path}:{n}: not understood: {one}")
    return pion, docs


def work_out(pion, exprs):
    """What each expression gives, by one program run once."""
    names = lambda s: re.sub(r"\bM::", "mobile_tokens::", re.sub(r"\bD::", "desktop_tokens::", s))
    body = [
        'import "desktop_tokens"', 'import "mobile_tokens"', "",
        "fn lc(words : Int64, ground : Int64) -> Double { desktop_tokens::apca_min(words, ground) }",
        "fn ratio(a : Int64, b : Int64) -> Double { desktop_tokens::contrast(a, b) }",
        "fn level(c : Int64) -> Double { ((c >> 24) & 0xFFL).to_double() }",
        "fn share(c : Int64) -> Double { (c & 0xFFL).to_double() / 2.55 }",
        "fn num(x : Double) -> Double { x }",
        "fn word(c : Int64) -> Int64 { c }",
    ] + [names(line) for line in pion]
    size = 80
    for k in range(0, len(exprs), size):
        body.append(f"fn said_{k // size}(world : World) -> Unit {{")
        body += [f'  io_println(world, "\\{{{names(e)}}}")' for e in exprs[k:k + size]]
        body.append("}")
    body.append("fn main(world : World) -> Unit {")
    body += [f"  said_{k}(world)" for k in range((len(exprs) + size - 1) // size)]
    body.append("}")
    with tempfile.TemporaryDirectory(prefix="doc_colors_") as tmp:
        os.mkdir(os.path.join(tmp, "src"))
        with open(os.path.join(tmp, "pion.toml"), "w", encoding="utf-8") as f:
            f.write('[package]\nname = "doc_colors"\nversion = "0.1.0"\nlicense = "MIT"\n\n[dependencies]\n')
            for p in ("desktop_tokens", "mobile_tokens"):
                f.write(f'{p} = {{ path = "{os.path.join(ROOT, "packages", p)}" }}\n')
            f.write('\n[native]\nallow_deps = ["halt", "hostapi"]\n')
        with open(os.path.join(tmp, "src", "main.pion"), "w", encoding="utf-8") as f:
            f.write("\n".join(body) + "\n")
        # (the revisions the workspace has pinned: without them each tag is asked of the network)
        shutil.copy(os.path.join(ROOT, "pion.lock"), tmp)
        out = os.path.join(tmp, "doc_colors")
        built = subprocess.run([os.environ.get("PIONC", "pionc"), "build", ".", "-o", out], cwd=tmp,
                               capture_output=True, text=True)
        if built.returncode != 0 or not os.path.exists(out):
            sys.exit("check_doc_colors: the program did not build\n" + (built.stdout + built.stderr)[-4000:])
        ran = subprocess.run([out], capture_output=True, text=True)
        got = ran.stdout.split("\n")[:-1]
        if ran.returncode != 0 or len(got) != len(exprs):
            sys.exit(f"check_doc_colors: the program stopped ({len(got)} of {len(exprs)} said)\n" + ran.stderr[-2000:])
        return dict(zip(exprs, got))


def is_number(expr):
    return expr.startswith(NUMBERS)


def as_said(expr, value, was):
    """`value` written as the doc writes `was`."""
    if is_number(expr):
        places = len(was.split(".")[1]) if "." in was else 0
        return f"{float(value) + 1e-9:.{places}f}"
    c = f"{int(value) & 0xFFFFFFFF:08X}"
    if expr.startswith("word("):
        if c == "FFFFFFFF":
            return "white"
        if c == "000000FF":
            return "black"
        if c == "0D0D0DFF":
            return was if was in ("near-black", "`#0D0D0D`") else "near black"
        return f"`#{c[:6]}`"
    if was.startswith("0x"):
        return f"0x{c}L"
    return "#" + (c if len(was) == 9 else c[:6])


def rgb(token):
    return "#" + (token[2:8] if token.startswith("0x") else token[1:7]).upper()


def look_over(rel, rows, values, write):
    """The faults of one doc; with `write`, the placed figures put right in it."""
    path = os.path.join(ROOT, rel)
    with open(path, encoding="utf-8") as f:
        text = f.read()
    starts = [0] + [m.end() for m in re.finditer("\n", text)]
    line_of = lambda at: bisect.bisect_right(starts, at)
    faults, edits, held = [], [], []
    known, readings = set(), set()
    cursor = 0
    for kind, words, exprs, n in rows:
        if kind == "given":
            known.update(exprs)
            continue
        for e in exprs:
            if is_number(e):
                if e.startswith("lc") or kind == "floor":
                    readings.add(f"{float(values[e]) + 1e-9:.0f}")
            elif kind == "floor":
                readings.add(f"{float(values[e]):.0f}")
            else:
                known.add(rgb("#" + f"{int(values[e]) & 0xFFFFFFFF:08X}"))
        if kind != "at":
            continue
        found = re.compile(r"\s+".join(re.escape(w) for w in words.split())).search(text, cursor)
        if not found:
            faults.append(f"DOC_COLOR_LOST {rel}: `{words}` (doc_colors.txt:{n}) not found after line {line_of(cursor)}")
            continue
        at = found.end()
        end = text.find("\n", at) if words.startswith("|") else at + REACH
        for e in exprs:
            pattern = NUMBER if is_number(e) else WORD if e.startswith("word(") else HEX
            m = pattern.search(text, at, end if end >= 0 else len(text))
            if not m:
                faults.append(f"DOC_COLOR_LOST {rel}:{line_of(at)}: no figure left for `{e}` (doc_colors.txt:{n})")
                break
            now = as_said(e, values[e], m[0])
            if now.upper() != m[0].upper():
                edits.append((m.start(), m.end(), now))
                if not write:
                    faults.append(f"DOC_COLOR_STALE {rel}:{line_of(m.start())}: says {m[0]}, the code gives {now} (`{e}`)")
            held.append((m.start(), m.end()))
            at = m.end()
        cursor = at
    held.sort()
    begins = [h[0] for h in held]

    def is_held(at):
        i = bisect.bisect_right(begins, at) - 1
        return i >= 0 and at < held[i][1]

    for m in HEX.finditer(text):
        if not is_held(m.start()) and rgb(m[0]) not in known:
            faults.append(f"DOC_COLOR_UNKNOWN {rel}:{line_of(m.start())}: {m[0]} is no colour the code gives")
    for m in READING.finditer(text):
        if not is_held(m.start(1)) and m[1] not in readings:
            faults.append(f"DOC_COLOR_UNKNOWN {rel}:{line_of(m.start())}: Lc {m[1]} is no floor and no reading worked out")
    for m in RATIO.finditer(text):
        faults.append(f"DOC_COLOR_RATIO {rel}:{line_of(m.start())}: WCAG 2's ratio held to an `Lc` floor: say `apca`")
    if write and edits:
        for start, stop, now in sorted(edits, reverse=True):
            text = text[:start] + now + text[stop:]
        with open(path, "w", encoding="utf-8") as f:
            f.write(text)
        print(f"check_doc_colors: {rel}: {len(edits)} figure(s) written")
    return faults, len(held)


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--write", action="store_true", help="put the code's figures into the docs")
    parser.add_argument("--list", default=LIST)
    args = parser.parse_args()
    pion, docs = read_list(args.list)
    exprs = list(dict.fromkeys(e for rows in docs.values() for kind, _, es, _ in rows if kind != "given" for e in es))
    values = work_out(pion, exprs)
    faults, held = [], 0
    for rel, rows in docs.items():
        found, n = look_over(rel, rows, values, args.write)
        faults += found
        held += n
    for f in faults:
        print("check_doc_colors: " + f)
    print(f"check_doc_colors: {len(faults)} violation(s) (FAILED)" if faults else
          f"check_doc_colors: passed ({held} figures in {len(docs)} docs, 0 violations)")
    return 1 if faults else 0


if __name__ == "__main__":
    sys.exit(main())
