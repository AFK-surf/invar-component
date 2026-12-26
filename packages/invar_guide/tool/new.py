"""`ui.py new`: an app of one's own, a copy of the starter that a gate compiles, walks through and draws."""
import json, os, re, shutil, subprocess, sys

from base import *

# words of the language, which no package may be called
TAKEN = "as break continue else enum extern false fn for guard if impl import in is let match move mut pub return scope spawn struct trait true type val while"
BEGIN, END = "<!-- invar-ui -->", "<!-- /invar-ui -->"
POINTER = """## The user interface

It is written in Pion with Invar and invar-ui. That is not React, SwiftUI or Compose, and what you know of those will mislead you.
Before you write any of it, read the guide that fits the version it is pinned to: `python3 ui.py guide`.

- `python3 ui.py look NAME ...` prints how a component is called; `look --for "pick a date"` finds one
- `python3 ui.py see "tap New; type Milk" ...` compiles, checks and draws the app: open the pictures it names, mend what it says,
  and run it again until it says `no faults`

The commands are in the app's own folder, to be run there:
"""


def amend(path, change):
    """The file as `change` makes it of what it says ("" where there is none), its line ends kept."""
    was = Path(path).read_bytes().decode() if os.path.exists(path) else ""
    text = was.replace("\r\n", "\n")
    now = change(text)
    if now != text:
        Path(path).write_bytes((now.replace("\n", "\r\n") if "\r\n" in was else now).encode())


def tell(folder):
    """The commands in the app, and the pointer where agents begin: at the root of the repository, with a line for each app."""
    own = os.path.join(folder, "ui.py")
    if os.path.exists(own) and "invar-ui" not in read(own):
        fail(f"new: {own} is something else: give it another name first")
    write(own, read(os.path.join(GUIDE, "ui.py")))
    git = subprocess.run(["git", "rev-parse", "--show-toplevel"], cwd=folder, capture_output=True, text=True, encoding="utf-8")
    root = git.stdout.strip() or folder
    line = "- `%s`" % os.path.relpath(os.path.realpath(own), os.path.realpath(root)).replace("\\", "/")

    def pointed(s):
        before, _, rest = s.partition(BEGIN)
        block, _, after = rest.partition(END)
        apps = sorted({line, *re.findall(r"^- `.*ui\.py`$", block, re.M)})
        return "\n".join([before.rstrip() + "\n"] * bool(before.strip()) + [BEGIN, POINTER, *apps, END]) + (after or "\n")

    for name in ("AGENTS.md", "CLAUDE.md", "GEMINI.md"):  # (some agents read one of the last two, where it is there, and not the first)
        path = os.path.join(root, name)
        if name == "AGENTS.md" or os.path.exists(path) and not os.path.islink(path) and "@AGENTS.md" not in read(path):
            amend(path, pointed)


def new(a):
    if not a.folder:
        tell(app()[0])
        return print("new: the app has its ui.py, and AGENTS.md points to it")
    if not a.half:
        fail("new: is it for a window or a browser, or for a phone? Say --desktop or --phone")
    to, ours = os.path.abspath(a.folder), PACKAGES[a.half] + "_ui"
    if os.path.exists(os.path.join(to, "pion.toml")):
        if ui.app_over(to) != to:
            fail(f"new: {to} holds a package that is no app of invar-ui: name another folder")
        tell(to)
        return print(f"new: {a.folder} is an app already: its pages are as they were, and its ui.py is this one")
    got = GOT if ours in DIRS else ui.both(pin)
    packages = {p["name"]: p["dir"] for p in got["packages"]}
    start = os.path.join(packages[ours], "start")
    files = [os.path.relpath(os.path.join(d, f), start) for d, _, names in os.walk(start) for f in names if f != "pion.lock"]
    files = sorted(f for f in files if f.split(os.sep)[0] not in ("build", "dist"))
    if there := [f for f in files if os.path.exists(os.path.join(to, f))]:
        fail(f"new: nothing is written over, and {to} holds already: " + ", ".join(there[:8]))
    word = os.path.basename(to)
    name = re.sub(r"[^a-z0-9]+", "_", word.lower()).strip("_")
    if not name or name[0].isdigit() or name in TAKEN.split() or name in packages:
        name = ("app_" + name).strip("_")
    title = a.title or re.sub(r"[-_]+", " ", word).strip().capitalize()
    told = [f"new: {to} ({a.half}, {title}). It runs; make its state and its pages your own."]
    for f in files:
        path = os.path.join(to, f)
        os.makedirs(os.path.dirname(path), exist_ok=True)
        shutil.copyfile(os.path.join(start, f), path)
        if f.endswith((".pion", ".toml")):
            text = re.sub(r"\bstart_(?:desktop|phone)", name, read(path)).replace('"My app"', json.dumps(title, ensure_ascii=False))
            write(path, re.sub(r"^(\w+) = \{ workspace = true \}", lambda m: f"{m[1]} = {pin(m[1], os.path.dirname(path), got)}", text, flags=re.M))
            told += [f"  {f:<26}{line[:120]}" for line in re.findall(r"\A///[|] (.*)", text)]
    left = lambda s: "".join(line + "\n" for line in ("build/", "dist/") if line not in s.split("\n"))
    amend(os.path.join(to, ".gitignore"), lambda s: s + "\n" * (s[-1:] not in ("", "\n")) + left(s))
    tell(to)
    print("\n".join(told + ["Now it is compiled, which takes minutes the first time. Cut off? `python3 ui.py see` in its folder goes on."]), flush=True)
    sys.exit(subprocess.call([sys.executable, os.path.join(to, "ui.py"), "see"], cwd=to))
