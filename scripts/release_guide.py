#!/usr/bin/env python3
"""The guide's commands as a person meets them, before a release (scripts/release_tests.sh; not in CI: it takes minutes, and may
fetch Invar). The library is a bare clone of the commit that is checked out; `ui.py` alone, as a skill brings it, makes a desktop
and a phone app pinned to that commit, in a home of its own, for a user who may not write what is read-only.

  python3 scripts/release_guide.py [DIR]      DIR is kept, and gone on with the next time
"""
import os, re, resource, shutil, stat, subprocess, sys, tempfile, time
from pathlib import Path

if any(a.startswith("-") for a in sys.argv[1:]):
    sys.exit(__doc__)
ROOT = Path(__file__).resolve().parent.parent
WORK = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else Path(tempfile.mkdtemp(prefix="invar-guide-"))
HOME, REPO, CACHE = WORK / "home", WORK / "work", WORK / "home" / ".cache" / "pion"
APPS = {"till desk": ("--desktop", "desktop_ui"), "till-phone": ("--phone", "mobile_ui")}  # (a name with a space in it, as people have)
# (root may write everything: without these two rights it is held to a file's permissions, as anybody)
AS_ANYBODY = ["setpriv", "--bounding-set=-dac_override,-dac_read_search", "--inh-caps=-all"] if os.geteuid() == 0 else []
bad = []


def wrong(words):
    bad.append(words)
    print("FAILED  " + words, flush=True)


def run(name, cmd, cwd, *wants, most=0.0):
    """Runs `cmd`, which must end well and say each of `wants`, with at most `most` seconds of work."""
    env = {k: v for k, v in os.environ.items() if not k.startswith(("PION_CACHE", "PION_DEP", "INVAR_UI_", "XDG_"))}
    env.update(HOME=str(HOME), INVAR_UI_HOME=(WORK / "invar-ui.git").as_uri())
    began, before = time.time(), resource.getrusage(resource.RUSAGE_CHILDREN)
    r = subprocess.run([*AS_ANYBODY, *cmd], cwd=cwd, capture_output=True, text=True, env=env)
    after, said = resource.getrusage(resource.RUSAGE_CHILDREN), r.stdout + r.stderr
    work = after.ru_utime + after.ru_stime - before.ru_utime - before.ru_stime
    told = [f"ended with {r.returncode}"] * (r.returncode != 0) + [f"did not say {w!r}" for w in wants if w not in said]
    told += [f"took {work:.1f} s of work, {most} at most"] * (0 < most < work) + [f"said {len(said)} characters"] * (len(said) > 9600)
    if told:
        wrong(f"{name}: {', '.join(told)}\n{said[-3000:]}")
    else:
        print(f"ok {time.time() - began:6.1f} s  {name}", flush=True)
    return said


def ui(app, *args, wants=(), most=0.0, name=""):
    return run(f"{app}: ui.py {' '.join(args)[:60]}{name}", [sys.executable, "ui.py", *args], REPO / app, *wants, most=most)


def see(app, steps, name=""):
    pictures = re.findall(r"^open: (.*)$", ui(app, "see", steps, wants=["see: no faults"], name=name), re.M)
    if not pictures or not all(os.path.exists(p) and os.path.getsize(p) > 10000 for p in pictures):
        wrong(f"{app}: the pictures are not there: {pictures}")


def writable(folder, yes):
    """Whether what lies under `folder` may be written to."""
    for d, _, fs in os.walk(folder):
        for p in [d, *(os.path.join(d, f) for f in fs)]:
            if not os.path.islink(p):
                m = os.stat(p).st_mode
                os.chmod(p, m | stat.S_IWUSR if yes else m & ~0o222)


def try_app(app, half, ours, commit):
    run(f"new {app} {half}", [sys.executable, str(WORK / "skill/ui.py"), "new", app, half, "--title", "Till"], REPO, "see: no faults", "open: ")
    if not (REPO / app / "pion.toml").exists():
        return
    needs = "".join((REPO / app / p / "pion.toml").read_text() for p in ("", "web"))
    if commit not in needs or ".cache" in needs:  # (a path into this machine's cache would do here, and nowhere else)
        wrong(f"{app} is not pinned to {commit} alone:\n{needs}")
    was = {p: p.read_bytes() for p in REPO.rglob("*") if p.is_file() and "build" not in p.parts and ".git" not in p.parts}
    ui(app, "new")
    if was != {p: p.read_bytes() for p in was}:
        wrong(f"{app}: `new` run again changed a file")
    # (the first walk through the starter in its own test)
    walk = re.search(r'"((?:[^"\\]|\\.)*\btap (?:[^"\\]|\\.)*)"', (ROOT / "packages" / ours / "start/src/app_test.pion").read_text())
    see(app, walk[1].replace("\\n", "; ") if walk else "key tab")
    ui(app, "look", "Button", "View.show", wants=["Button(v, ", "v.show("], most=1.0)
    ui(app, "guide", "forms", wants=["Topics"], most=1.0)
    for again in ("", " again"):
        ui(app, "web", wants=["dist"], name=again)
    if not (REPO / app / "dist/index.html").exists():
        wrong(f"{app}: no dist/index.html")


def main():
    HOME.mkdir(parents=True, exist_ok=True)
    writable(HOME, True)
    for p in (REPO, WORK / "invar-ui.git"):
        shutil.rmtree(p, ignore_errors=True)
    subprocess.run(["git", "clone", "-q", "--bare", "--no-hardlinks", str(ROOT), str(WORK / "invar-ui.git")], check=True)
    commit = subprocess.run(["git", "-C", str(ROOT), "rev-parse", "HEAD"], check=True, capture_output=True, text=True).stdout.strip()
    # (a repository somebody works in, with words of its own where `new` adds some; the skill lies outside it)
    REPO.mkdir()
    subprocess.run(["git", "init", "-q", str(REPO)], check=True)
    (REPO / "AGENTS.md").write_text("# House rules\n\nBe brief.\n")
    (WORK / "skill").mkdir(exist_ok=True)
    shutil.copy(ROOT / "skills/invar-ui/ui.py", WORK / "skill/ui.py")
    for app, (half, ours) in APPS.items():
        try_app(app, half, ours, commit)
    told = (REPO / "AGENTS.md").read_text()
    if not told.startswith("# House rules\n\nBe brief.\n") or told.count("<!-- invar-ui -->") != 1 or any(f"- `{app}/ui.py`\n" not in told for app in APPS):
        wrong("AGENTS.md:\n" + told)
    # (an agent that may write in the project alone, or a cache that belongs to somebody else)
    writable(CACHE, False)
    for app in APPS:
        if (REPO / app / "ui.py").exists():
            see(app, "key tab", " (the cache read-only)")
            ui(app, "web", name=" (the cache read-only)")
    writable(HOME, True)
    if len(sys.argv) < 2:
        shutil.rmtree(WORK, ignore_errors=True)
    print(f"{len(bad)} wrong" if bad else "the guide's commands do what they say")
    return bool(bad)


if __name__ == "__main__":
    sys.exit(main())
