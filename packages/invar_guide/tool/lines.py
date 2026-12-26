"""A copy of the app that `ui.py see` tries in the app's place, of the same lines. What it makes says where it is written, so that a fault names a
line and not only words; and what its acts do to anything outside them is counted, so that a press is known to do nothing."""
import os, re, shutil

import look, source
from base import *

DID = "see_did.pion"
COUNTS = """///| How many things the app's acts did.
pub struct SeeDid { pub mut many : Int }
pub let see_did : SeeDid = SeeDid::{ many: 0 }
pub fn see_does() -> Unit { see_did.many = see_did.many + 1 }
"""


def placed(f, name, where):
    """The text of the source `f` of the package `name`, called `where`, with that put into it."""
    put = []  # (where, which first there: what ends, the inner before the outer; what is said last in a bracket; what begins; and what)
    for c in f.calls:
        begin, end, what = c["start_byte"], c["end_byte"], source.target(c)
        pkg, _, called = what.partition("::")
        if f.code[end - 1: end] != ")" or pkg == name or c["kind"] == "closure_local":
            continue  # (what the app's own functions do is counted in them)
        line = f"{where}:{f.line(c.get('op_byte') or begin)}"
        if says_where(pkg, called) and not re.search(r"\bloc\s*=", f.code[begin: end]):
            before = f.code[: end - 1].rstrip()
            put.append((end - 1, 1, 0, ", " * (before[-1] not in "(," or "#|" in f.text[len(before): end]) + f'loc="{line}"'))
        elif c["ret_ty"] == "view::View" and pkg in look.DIRS and "::" not in called:  # (a component)
            put.append((end, 0, -begin, f'.made_for("{line}")'))
        if (c["ret_ty"] == "Unit" or re.match(r"\s*\|>\s*ignore\b", f.code[end:])) and not re.match(source.CHANGES, what):  # (there for what it does alone)
            put += [(begin, 2, -end, "{ see_does(); "), (end, 0, -begin, " }")]
    text, at, out = f.text, 0, []
    for k, *_, words in sorted(put, key=lambda x: x[:3]):
        out += [text[at: k], words]
        at = k
    return "".join(out + [text[at:]]).encode("latin-1")


@look.lru_cache(None)
def says_where(pkg, called):
    """Whether a function of Invar's asks where it is called from."""
    return pkg in look.INVAR and any(p.name == "loc" for n in look.library("invar").find(f"{pkg}::{called}") for p in n.params)


def copy(folder, to, name, files, plain=False):
    """The copy, in `to`: with what lies beside the app's sources and is no other package. `plain`: with nothing put into it."""
    shutil.rmtree(to, ignore_errors=True)
    os.makedirs(os.path.join(to, "src"))
    for f in files:
        with open(os.path.join(to, os.path.relpath(f.path, folder)), "wb") as out:
            out.write(f.text.encode("latin-1") if plain else placed(f, name, os.path.relpath(f.path).replace("\\", "/")))
    write(os.path.join(to, "src", DID), COUNTS)
    for x in os.listdir(folder):
        own = os.path.join(folder, x)
        if x[0] != "." and x not in ("src", "build", "dist", "pion.toml", "pion.lock") and os.path.isdir(own) and not os.path.exists(os.path.join(own, "pion.toml")):
            shutil.copytree(own, os.path.join(to, x))

    def needed(m):
        if m[3] is None:
            return m[1] + (pin(m[2], to) if re.match("desktop_|mobile_|invar_", m[2]) or m[2] in look.INVAR else '{ path = "%s" }' % DIRS[m[2]].replace("\\", "/"))
        return f'{m[1]}{m[3]}"{os.path.relpath(os.path.join(folder, m[4]), to)}"'.replace("\\", "/")

    toml = read(os.path.join(folder, "pion.toml"))
    write(os.path.join(to, "pion.toml"), re.sub(r'^((\w+) *= *)(?:\{ *workspace *= *true *\}|(\{[^}\n]*\bpath *= *)"([^"]*)")', needed, toml, flags=re.M))
