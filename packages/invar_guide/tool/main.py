"""The commands of `ui.py`, run from the invar-ui that the app is pinned to."""
import argparse, json, os, re, shutil, signal, subprocess, sys

import look, new, see
from base import *

USAGE = """ui.py new DIR --desktop|--phone    an app that runs, with pages to change   (--title "My app")
       ui.py look NAME ...                how components are called; look --for "pick a date", look --icon save
       ui.py see ["tap New; type X" ...]  compiles, checks and draws the app, and once more after each quoted run of steps
       ui.py web                          the browser build, in dist/
       ui.py guide [TOPIC [PART]]         the guide that fits this version"""

# Invar keeps nothing itself, it asks the page to: what `hostapi::app_tell(name, text)` says stays in this browser, for `app_said(name)`.
KEEPS = """<script type="module">__mbhost.appCalls = { said(n) { try { return localStorage.getItem(n) ?? "" } catch { return "" } },
  tell(n, v) { try { localStorage.setItem(n, v) } catch { } } }</script>"""


def web(a):
    folder = app()[0]
    pkg = os.path.join(folder, "web") if os.path.exists(os.path.join(folder, "web", "pion.toml")) else folder
    # (Invar's script writes beside itself and copies its files with the rights they have, and where Pion keeps Invar all is read-only:
    # so a second build would fail. It runs from a copy that is the app's own)
    invar, own = os.path.dirname(os.path.dirname(DIRS["ui"])), os.path.join(folder, "build", "invar")
    for part in ("scripts/invar", "LICENSE", "NOTICE", "THIRD_PARTY_NOTICES.md", "web", "LICENSES"):
        at = os.path.join(invar, part)
        for f in [os.path.join(part, x) for x in os.listdir(at)] if os.path.isdir(at) else [part]:
            os.makedirs(os.path.dirname(os.path.join(own, f)), exist_ok=True)
            shutil.copyfile(os.path.join(invar, f), os.path.join(own, f))
    title = re.search(r'ui::run\(\s*"([^"]*)"', "".join(read(os.path.join(pkg, "src", f)) for f in os.listdir(os.path.join(pkg, "src"))))
    out = os.path.join(folder, "dist")
    cmd = [sys.executable, os.path.join(own, "scripts", "invar"), "web", "build", "--json", "--pkg", pkg, "--out", out]
    r = subprocess.run(cmd + (["--title", title[1]] if title else []), capture_output=True, text=True, encoding="utf-8")
    got = json.loads(r.stdout) if r.stdout.startswith("{") else {}
    if not got.get("ok"):
        fail("web: " + (got.get("error") or r.stdout + r.stderr)[-3000:])
    page = read(os.path.join(out, "index.html"))
    # (the language its words are in: a browser offers to translate a page that says another, and reads it out wrong)
    said = "".join(read(os.path.join(folder, "src", f)) for f in os.listdir(os.path.join(folder, "src")) if f.endswith(".pion") and not f.endswith("_test.pion"))
    langs = set(re.findall(r"\bWords::([a-z]{2})\(\)", re.sub(r"//.*", "", said)))  # (of several none is the page's: the app says which)
    now = page.replace('<html lang="en">', f'<html lang="{langs.pop()}">', 1) if len(langs) == 1 else page
    if "appCalls" not in page:  # (a page of the app's own, in web/web/, may have its own way)
        now = now.replace("</head>", KEEPS + "</head>", 1)
    write(os.path.join(out, "index.html"), now)
    print(f"web: {out} ({got['raw_bytes'] / 1e6:.1f} MB). To see it: python3 -m http.server -d {out} 8000\n"
          "All is drawn on one canvas, and still each thing has its role and its name there: in Playwright "
          "`page.getByRole('button', { name: 'Save' }).click({ force: true })`")


def guide(a):
    """The page everybody reads, or a topic: the language's and Invar's, then those of the half."""
    topics = lambda d: {f[:-3]: os.path.join(d, f) for f in sorted(os.listdir(d)) if f.endswith(".md")}
    at = topics(os.path.join(GUIDE, "guide"))
    own = {h: topics(os.path.join(DIRS[PACKAGES[h] + "_ui"], "guide")) for h in halves(a.half)}
    if len(own) == 1:
        at.update(*own.values())
    last = "Topics (`ui.py guide NAME`): " + ", ".join(at) + "".join(f"; with --{h}: " + ", ".join(ts) for h, ts in own.items() if len(own) > 1)
    page = at.get(a.topic) if a.topic else os.path.join(GUIDE, "SKILL.md")
    if not page:
        fail(f"guide: no topic is called {a.topic}. {last}")
    text, room = re.sub(r"\A---\n.*?\n---\n", "", read(page), flags=re.S).strip(), MOST - len(last) - 2
    first, *parts = re.split(r"^## ", text, flags=re.M)
    head = lambda part: part.partition("\n")[0]
    if a.part:
        text = "\n".join("## " + p for p in parts if look.stems(" ".join(a.part)) <= look.stems(head(p))).strip()
        text = text or fail(f"guide {a.topic}: none of its parts is called that. They are: " + "; ".join(map(head, parts)))
    elif len(text) > room and a.topic == "components":  # (what is told of each is told a part at a time)
        names = lambda part: ", ".join(n for cell in re.findall(r"^\| *(\*\*.*?) *\|", part, re.M) for n in re.findall(r"`(\w+)`", cell))
        text = f"{first}What each is for: `guide components {head(parts[1]).split()[0].lower()}`, or another word of a part's name. The parts:\n\n"
        text += "\n".join(f"- {head(p)}: {names(p)}" for p in parts)
    if len(text) > room:
        text = text[: text.rfind("\n", 0, room - 300)] + f"\n\n(the rest is in {page})"
    print(f"{text}\n\n{last}")


def parser():
    p = argparse.ArgumentParser(prog="ui.py", usage=USAGE)
    s = p.add_subparsers(dest="command")
    of = {c: s.add_parser(c, usage=USAGE) for c in ("new", "look", "see", "web", "guide", "help")}
    for c in ("new", "look", "guide"):
        for h in PACKAGES:
            of[c].add_argument("--" + h, dest="half", action="store_const", const=h)
    of["new"].add_argument("folder", nargs="?")
    of["new"].add_argument("--title")
    of["look"].add_argument("names", nargs="*")
    of["look"].add_argument("--for", dest="words", nargs="*")
    of["look"].add_argument("--icon", nargs="*")
    of["see"].add_argument("steps", nargs="*")
    of["guide"].add_argument("topic", nargs="?")
    of["guide"].add_argument("part", nargs="*")
    return p


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    if hasattr(signal, "SIGPIPE"):
        signal.signal(signal.SIGPIPE, signal.SIG_DFL)  # (`ui.py look | head` ends without a word)
    cache()
    asked, run = parser().parse_args(), {"new": new.new, "look": look.look, "see": see.see, "web": web, "guide": guide}
    run.get(asked.command, lambda a: print("usage: " + USAGE))(asked)
