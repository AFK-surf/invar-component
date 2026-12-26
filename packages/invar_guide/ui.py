#!/usr/bin/env python3
"""ui.py: start, look up, check and draw an app made with invar-ui. Run it with no words to see what it can do.

It finds the invar-ui that the app is pinned to (`pionc fetch`) and runs the tool that comes with it, so what it says always fits the code
that the app compiles against. This file is the same in the skill, in the library and in every app: nothing in it needs changing."""
import json, os, shutil, subprocess, sys, tempfile

HERE = os.path.dirname(os.path.realpath(__file__))
HOME = os.environ.get("INVAR_UI_HOME") or "https://github.com/AFK-surf/invar-ui.git"
HALVES = ("desktop_ui", "mobile_ui")
NATIVE = ("film", "halt", "host", "host_web", "hostapi")  # what of Invar has C in it: Pion takes that only where a pion.toml allows it
PIONC = os.environ.get("PIONC") or shutil.which("pionc")


def app_over(folder):
    """The nearest package at or over `folder` that needs invar-ui itself (a workspace's root only lists it for others)."""
    while folder != os.path.dirname(folder):
        path = os.path.join(folder, "pion.toml")
        if os.path.isfile(path):
            with open(path, encoding="utf-8") as f:
                needs = ("\n" + f.read()).partition("\n[dependencies]")[2].partition("\n[")[0]
            if any(line.split("=")[0].strip() in HALVES for line in needs.split("\n")):
                return folder
        folder = os.path.dirname(folder)
    return ""


def fetched(folder):
    """What Pion says of the packages that `folder` needs: where each lies on this machine, and at which commit."""
    r = subprocess.run([PIONC, "fetch", "--json", folder], capture_output=True, text=True, encoding="utf-8")
    got = json.loads(r.stdout) if r.stdout.startswith("{") else {}
    if not got.get("ok"):
        sys.exit("ui.py: Pion could not get the packages of the app: " + str(got.get("error") or r.stderr or r.stdout)[-1500:])
    return got


def allowed(more=()):
    """What a pion.toml says for the packages with C in them that it may need."""
    return "\n[native]\nallow_deps = %s\n" % json.dumps(sorted({*NATIVE, *more}))


def both(line):
    """The same for both halves of the library, with no app that needs them: `line(NAME)` is what a pion.toml says of NAME."""
    with tempfile.TemporaryDirectory() as folder:
        with open(os.path.join(folder, "pion.toml"), "w", encoding="utf-8") as f:
            f.write('[package]\nname = "none"\nversion = "0.1.0"\n\n[dependencies]\n' + "".join(f"{n} = {line(n)}\n" for n in HALVES) + allowed())
        return fetched(folder)


def newest():
    """No app yet: the checkout of the library that this file lies in, else the library's newest commit."""
    for packages in (os.path.dirname(HERE), os.path.join(os.path.dirname(os.path.dirname(HERE)), "packages")):
        # (a whole checkout has both; what Pion fetched for an app is the packages alone, and is no place to name in a pion.toml)
        if not all(os.path.isfile(os.path.join(packages, *f)) for f in (("invar_guide", "tool", "main.py"), ("..", "skills", "invar-ui", "ui.py"))):
            continue
        return both(lambda name: '{ path = "%s/%s" }' % (packages.replace("\\", "/"), name))
    r = subprocess.run(["git", "ls-remote", HOME, "HEAD"], capture_output=True, text=True)
    if not r.stdout:
        sys.exit(f"ui.py: cannot reach {HOME}\n{r.stderr[-1000:]}")
    return both(lambda name: '{ git = "%s", rev = "%s", subdir = "packages/%s" }' % (HOME, r.stdout.split()[0], name))


def main():
    if not PIONC:
        sys.exit("ui.py: there is no `pionc` on the PATH, nor in $PIONC. Install Pion first: https://github.com/AFK-surf/pion")
    app = app_over(HERE) or app_over(os.getcwd())
    got = fetched(app) if app else newest()
    tool = next((os.path.join(p["dir"], "tool", "main.py") for p in got["packages"] if p["name"] == "invar_guide"), "")
    if not os.path.isfile(tool):
        sys.exit("ui.py: the invar-ui that this app is pinned to is older than these commands: name a newer commit in pion.toml" if app else
                 f"ui.py: the newest invar-ui of {HOME} has not these commands: clone one that has, and run its skills/invar-ui/ui.py")
    env = dict(os.environ, PIONC=PIONC, INVAR_UI_APP=app, INVAR_UI_GOT=json.dumps(got), PYTHONDONTWRITEBYTECODE="1")
    sys.exit(subprocess.call([sys.executable, tool, *sys.argv[1:]], env=env))


if __name__ == "__main__":
    main()
