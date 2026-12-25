"""`ui.py see`: does the app compile, what compiles and is wrong all the same, what is wrong on its pages, and how do they look."""
import json, os, re, shutil, subprocess, sys, time

import look
from base import *

# The windows that are looked at first: a big one in the light, a smaller one in the dark, and the least that a page has to bear.
BARS = 'system {"bars":{"top":%d,"bottom":%d,"left":0,"right":0}}'
FIRST = {
    "desktop": [(1440, 900, "light", 0, ""), (1024, 700, "dark", 0, ""), (700, 480, "light", 0, "")],
    "phone": [(390, 844, "light", 1, BARS % (59, 34)), (360, 740, "dark", 2, BARS % (28, 16)), (320, 568, "light", 1, BARS % (20, 0))],
}
THEN = {"desktop": [(1024, 700, "light", 0, ""), (1024, 700, "dark", 0, "")], "phone": FIRST["phone"][:2]}  # (those of quoted steps, in turn)
WIDE, TALL = 2060, 1700  # (as much as can be looked at in one go without being made smaller)
# What compiles and does something else than it seems to. Neither the compiler, nor `lint`, nor a page that runs says anything of it.
CHANGES = r"(?:push|insert|remove|extend|pop|clear|sort\w*|reverse|truncate|swap)\("  # (what an array does to itself)
WRONG = [
    (r'"(?:[^"\\\n]|\\.)*?(?:\\\(\w|\$\{\w)', 'this is shown as it is written: a value in a text is `"\\{name}"`'),
    (r"\bif let [a-z]\w* =", "always true, `None` too: `if found is Some(x) {`"),
    (r"\blet (\w+) = ([\w.]+)\.(?:get|untracked)\(\)\s*?[;\n](?:(?!\n\}).){0,900}?\b\1(?:\.\w+)*\." + CHANGES +
     r"(?:(?!\n\}).){0,900}?\b\2\.set\(\1\)", "the array that the signal holds is changed and set again, which is no change: begin with `.get().copy()`"),
    (r"\.update\(fn\((\w+)\) \{(?:(?!copy\(\)|\n\}).){0,400}?\b\1(?:\.\w+)*\." + CHANGES, "the array that the signal holds is changed and given back, which is no change: "
     "change a `.copy()` of it, and give that"),
]


def pion(*args, **env):
    return subprocess.Popen([PIONC, *args], stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, encoding="utf-8", env=dict(os.environ, **env))


def answer(p):
    """What a command that answers in JSON said."""
    said = p.communicate()[0]
    try:
        return json.JSONDecoder().raw_decode(said, said.index("{"))[0]
    except ValueError:
        fail("see: pionc stopped: " + said[-2000:])


def errors(told):
    """What the compiler found, short: each with its line and what it is called here; then how the components in it are called."""
    # (from a line that cannot be read Pion goes on as if what it stands in were not there: all that it says after it may follow from that)
    unread = sorted((d for d in told if d["code"] == "E_PARSE"), key=lambda d: -d["line"])
    told = list({d["file"]: d for d in unread}.values()) or told  # (the first of each file)
    # (what only follows from another would mislead: a type to be added, where a name is not known; a name out of a package that is not there)
    lost = {d["file"] for d in told if "unknown" in d["message"]}
    away = re.findall(r"imported package `(\w+)`", json.dumps(told))
    follows = lambda d: d["message"].startswith("cannot infer") and d["file"] in lost or re.search(rf"`(?:{'|'.join(away or '-')})::", d["message"])
    told = [d for d in told if not follows(d)]
    rest = ": what else is wrong Pion can tell once this is right" * (told[0]["code"] == "E_PARSE")
    out, named = [f"see: it does not compile, so nothing was drawn ({len(told)} error{'s' * (len(told) > 1)}{rest})"], []
    for d in sorted(told, key=lambda d: (d["file"], d["line"]))[:40]:
        line, said, mend = d["line"], d["message"], re.sub("^check .*", "", d.get("fixit") or "")
        text = read(d["file"]) if os.path.exists(d["file"]) else ""
        where = f"{os.path.relpath(d['file'])}:{line}  " + "".join(text.split("\n")[line - 1: line]).strip()[:150]
        out += [where] * (where not in out)
        unknown = re.search(r"(?:unknown|undefined) [a-z ]+ `(?:([a-z]\w*)::)?(?:([A-Z]\w*)::)?(\w+)`(?: on type `(?:\w+::)*(\w+))?", said)
        pkg, of, word = (unknown[1], unknown[4] or unknown[2] or "", unknown[3]) if unknown else ("", "", "")
        if d["code"] == "E_PARSE" and re.match(r"\s*let \{", text.split("\n")[line - 1]):
            mend = "only a tuple comes apart in a `let`: read a struct's fields one by one"
        elif "imported package" in said:
            other = re.match("desktop_|mobile_", word) and not word.startswith(PACKAGES[halves()[0]])
            mend = "" if other else pin(word, APP)
            mend = f"in pion.toml, under [dependencies]: {word} = {mend}" if mend else "neither Invar nor this app's half of the library has it"
        elif pkg and not re.search(rf'^import ("\w+" as {pkg}|"{pkg}")$', text, re.M):
            mend = f'the file does not say `import "{pkg}"`'
        elif word and "argument" not in said:
            mend = look.instead(f"{pkg}::{word}" if pkg else word, of) or mend or look.instead(of)
        elif "mismatch" in said:
            other = look.instead("View::padding") * ("::padding`" in said)
            mend = f"wants {look.short(d['expected'])}, got {look.short(d['found'])}" + f"; {other}" * bool(other)
        elif none := re.search(r"struct `(?:\w+::)*(\w+)` has no field `(\w+)`", said):
            mend = look.instead(none[2], none[1])
        out.append(f"    {said}" + f"  -> {mend}" * bool(mend))
        named += re.findall(r"(?:in call to|enum|struct) `(?!ui::)(?:\w+::)*([A-Z]\w+)`", said)
    return "\n".join(out + [""] + [look.show(n, brief=True) for n in list(dict.fromkeys(named))[:6]])[:MOST]


def stale(path, kinds):
    """Signals read in what builds a page. That runs once, so what it shows stays as it was. The compiler said what type each expression has."""
    s = Path(path).read_bytes()
    text = lambda e: s[e["start_byte"]: e["end_byte"]].decode()
    closures = [e for e in kinds if "->" in e["ty"] and s.startswith(b"fn(", e["start_byte"])]
    for e in kinds:
        if e.get("receiver_ty", "").startswith("signals::") and text(e).endswith(".get()"):
            if round_it := [c for c in closures if c["start_byte"] < e["start_byte"] and e["end_byte"] <= c["end_byte"]]:
                c = max(round_it, key=lambda c: c["start_byte"])
                before = s[max(0, c["start_byte"] - 300): c["start_byte"]].decode(errors="ignore")
                # (one that is called as something happens, and the parts of `headless`, may read what is so then)
                acts = re.search(r"(\bon_\w+(\(|\s*=\s*)|\bheadless::\w+\([^()]*)$", before)
                builds = not acts and re.match(r"\((.*, )?view::View\b.*\) -> (Unit|view::View)$", c["ty"])
            else:  # (a function that is given the place to build in; a type's own, `Type::does`, may be called as something happens)
                builds = re.match(rb"\w+\([^{]*?: view::View\b[^{]*?-> (Unit|view::View) \{", re.split(rb"^(?:pub )?fn ", s[: e["start_byte"]], flags=re.M)[-1])
            if builds:
                yield s.count(b"\n", 0, e["start_byte"]) + 1, (f"`{text(e)}` is read once, as the page is built: what it shows never changes. "
                      "Read it inside the closure that shows it (`.untracked()` where once is meant)")


def traps(folder, got, lint):
    """What compiles and is wrong all the same: file, line, words."""
    for f in got["files"]:
        path = os.path.join(folder, f["file"])
        s = read(path)
        yield from ((path, line, words) for line, words in stale(path, f["expr_tys"]))
        yield from ((path, s.count("\n", 0, m.start()) + 1, words) for rule, words in WRONG for m in re.finditer(rule, s, re.S))
    for d in lint.get("diagnostics", []):
        if d["code"] == "L_UNUSED_RESULT":
            yield d["file"], d["line"], d["message"] + (": call it, with `()`" if "-> Unit`" in d["message"] else " (a line that begins with `-` is one of its own)")
        elif d["code"] == "L_UNUSED_LOCAL" and re.match(r"[a-z]\w*\s*=>", read(d["file"]).split("\n")[d["line"] - 1][d["col"] - 1:]):
            yield d["file"], d["line"], "this matches everything: a small first letter makes a new name. An enum's value begins with a capital or a point"


class Scene:
    """The app in one window: how it is opened, the steps that are taken there, and all that was found."""

    def __init__(self, at, window, steps=""):
        self.w, self.h, self.light, self.platform, bars = window
        self.at, self.steps, self.picture, self.told = at, steps, "", {}
        steps = [x.strip() for x in re.split(r"[;\n]", steps) if x.strip()]
        if steps and re.fullmatch(r"resize \d+ \d+", steps[0]):  # (the window is that big from the first)
            self.w, self.h = map(int, steps.pop(0).split()[1:])
        sizes = [x.split()[1:] for x in steps if re.fullmatch(r"resize \d+ \d+", x)]
        self.end = tuple(map(int, sizes[-1])) if sizes else (self.w, self.h)
        self.script = ["timeout 3000"] + [bars] * bool(bars) + [x for step in steps for x in (step, "wait 450")] + ["wait 700", "exit"]
        self.name = f"{self.w}x{self.h} {self.light}" + f": {self.steps}" * bool(self.steps)

    def said(self, drawn=False):
        """As see.pion reads it. What is drawn on is as big as the window is in the end."""
        first = [f"resize {self.w} {self.h}"] * (drawn and self.end != (self.w, self.h))
        w, h = self.end if drawn else (self.w, self.h)
        return "|".join(map(str, [w, h, self.light, self.platform, self.picture])) + "\n" + "\n".join(first + self.script)

    def failed(self):
        """Its script's line that could not be done, or none."""
        m = re.search(r"DRIVE FAIL line (\d+)", " ".join(self.told.get("stuck", [])))
        return int(m[1]) - 1 if m else None


def stage(folder, name, half):
    """Two packages beside the app, in build/: a test that says what is wrong; and a program that draws, which needs more of the machine."""
    at, side = os.path.join(folder, "build", "see"), PACKAGES[half]
    policy = "page_policy(" + "android=s.platform == 2" * (half == "phone") + ")"
    write(os.path.join(folder, "build", ".gitignore"), "*\n")
    own_c = re.findall(r'"([^"]+)"', "".join(re.findall(r"^allow_deps\s*=\s*\[([^\]]*)", read(os.path.join(folder, "pion.toml")), re.M)))
    for part, own, needs in (("test", "see_test.pion", (side + "_audit", "signals", "ui", "view")), ("draw", "see_draw.pion", ("film", "host", "ui", "view"))):
        pins = [f'{name} = {{ path = "../../.." }}'] + [f"{n} = {pin(n, os.path.join(at, part))}" for n in needs]
        write(os.path.join(at, part, "pion.toml"), f'[package]\nname = "see_{part}"\nversion = "0.1.0"\n\n'
              "[dependencies]\n" + "\n".join(pins) + "\n\n[render_thread]\nenabled = true\n" + ui.allowed(own_c))
        for f in ("see.pion", own):
            s = read(os.path.join(GUIDE, "tool", f)).replace('"APP"', f'"{name}"').replace("SIDE", side).replace("POLICY", policy)
            write(os.path.join(at, part, "src", f), s)
    return at


def check(at, scenes):
    """Runs the test. Gives where the app stopped, and why."""
    said = os.path.join(at, "said.txt")
    write(said, "")
    ran = pion("test", os.path.join(at, "test"), SEE="\n\n".join(s.said() for s in scenes), SEE_SAID=said).communicate()[0]
    for line in read(said).splitlines():
        k, kind, words = line.split("|", 2)
        scenes[int(k)].told.setdefault(kind, []).append(words)
    why = ran.partition("output ---\n")[2].partition("\ntest result:")[0] or ran
    return [f"{s.name}, {(s.told.get('presses') or ['as it opened'])[-1]}: {why[-1500:]}" for s in scenes if "done" not in s.told][:1]


def draw(at, scenes, exe):
    """The scenes' pictures, each at its own size, laid beside one another on as few sheets as hold them."""
    folder = os.path.join(at, "pictures")
    shutil.rmtree(folder, ignore_errors=True)
    os.makedirs(folder)
    sheets, x, y, high = [], 0, 0, 0
    for s in scenes:
        s.picture = os.path.join(folder, f"scene-{s.at}.png")
        if s.failed():  # (a run that did not get to its end is drawn as far as it came)
            s.script[s.failed():] = ["wait 700", "exit"]
        w, h = s.end
        if x and x + w > WIDE:
            x, y, high = 0, y + high + 12, 0
        if not sheets or y and y + h > TALL:
            sheets.append([0, 0, []])
            x = y = high = 0
        sheet = sheets[-1]
        sheet[2].append(f"{x}|{y}|{w}|{h}|{s.name.replace('|', '/')[: w // 8]}|{s.picture}")
        sheet[0], sheet[1] = max(sheet[0], x + w), max(sheet[1], y + h + 24)
        x, high = x + w + 12, max(high, h + 24)
    paths = [os.path.join(folder, f"see-{k + 1}.png") for k in range(len(sheets))]
    env = dict(os.environ, SEE="\n\n".join(s.said(drawn=True) for s in scenes),
               SHEETS="\n\n".join(f"{w}|{h}|light|0|{path}\n" + "\n".join(tiles) for path, (w, h, tiles) in zip(paths, sheets)))
    if sys.platform.startswith("linux") and not (env.get("DISPLAY") or env.get("WAYLAND_DISPLAY")):
        env.update(LIBGL_ALWAYS_SOFTWARE="1", GALLIUM_DRIVER="llvmpipe")
    r = subprocess.run([exe], capture_output=True, text=True, env=env)
    made = [p for p in paths if os.path.exists(p)]
    return made, "" if made else "nothing could be drawn. " + (r.stdout + r.stderr)[-800:]


def see(a):
    began = time.time()
    folder, name, half = app()
    # (`query types` knows no dev-dependencies, so what does not compile is `check`'s to say)
    asked = pion("check", "--include-tests", "--json", folder), pion("query", "types", "-p", name, "--json", folder), pion("lint", "--json", folder)
    checked, got, lint = map(answer, asked)
    if not checked["ok"]:
        fail(errors(checked["diagnostics"]))
    if not any(re.search(r"^pub fn app_root\(", read(os.path.join(folder, f["file"])), re.M) for f in got["files"]):
        fail("see: it draws `pub fn app_root(root : view::View) -> Unit`, which a new app has in src/app.pion, and this app has none")
    wrong = sorted(set(traps(folder, got, lint)))
    at = stage(folder, name, half)
    exe = os.path.join(at, "draw", "app.exe")
    scenes = [Scene(k + 1, w) for k, w in enumerate(FIRST[half])] + [Scene(k + 4, THEN[half][k % 2], steps) for k, steps in enumerate(a.steps)]
    built = pion("build", os.path.dirname(exe), "-o", exe)
    stopped = check(at, scenes)
    said, pictures = built.communicate()[0], []
    if built.returncode == 0:
        pictures, blind = draw(at, [s for s in scenes if "open" in s.told], exe)
    else:
        blind = "the program that draws is not built (on Linux it needs GTK 4: apt-get install -y libgtk-4-dev libepoxy-dev):\n" + said[-600:]
    report(scenes, wrong, stopped, pictures, blind, time.time() - began)


def report(scenes, wrong, stopped, pictures, blind, took):
    """The pictures to open, then each fault once, with where it is."""
    stuck, pages = [], {}
    for s in scenes:
        where = f"scene {s.at}" if s.steps else s.name
        if "stuck" in s.told:
            why, _, there = re.sub(r"DRIVE FAIL (line \d+: )?| after \d+ ms", "", " ".join(s.told["stuck"])).rpartition("on screen: ")
            quiet = " | ".join(n for n in dict.fromkeys(s.told.get("named", [])) if n not in there)
            why = why.strip() + " (a tall window shows a long page whole: begin the run with `resize 1024 1600`)" * ("outside the window" in why)
            stuck.append(f"{where} ({s.steps[:80]}): {why}\n    on screen: {there[:700]}" + f"\n    buttons without words: {quiet[:300]}" * bool(quiet))
        faults = list(s.told.get("fault", []))
        for light in ("light", "dark"):  # (an icon or a state that is off may be faint; under 2 to 1 nobody sees it)
            faults += [f"in the {light}: {f}" for f in s.told.get(light, []) if float((re.search(r"([\d.]+):1, under", f) or "99")[1]) < 2]
        for f in faults:
            if "STRICT_READ_UNTRACKED" in f:
                if any("is read once" in words for _, _, words in wrong):
                    continue
                f = "a helper that reads a signal with `.get()` is called as the page is built: what it shows never changes. Call it inside the closure that shows it"
            pages.setdefault(re.sub(r"[\d.]+", "#", f), [f.replace(" (a node of the window's tree's)", ""), []])[1].append(where)
    lists = {"in the source (it compiles, and is wrong):": [f"{os.path.relpath(f)}:{line}  {words}" for f, line, words in wrong],
             "the app stopped:": stopped,
             "a run of steps did not get to its end:": stuck,
             "on the pages:": [f"{f}   [{', '.join(dict.fromkeys(ws))}]" for f, ws in pages.values()]}
    count = sum(map(len, lists.values()))
    print(f"see: {f'{count} to mend' if count else 'no faults'} ({len(scenes)} scenes, {took:.1f} s)")
    print("\n".join("open: " + p for p in pictures) or f"no pictures: {blind}\n  (all else is checked; how it looks is not)")
    print("\n".join(line for title, found in lists.items() if found for line in [title] + ["  " + x for x in found])[: MOST - 1000])
    sys.exit(1 if count else 0)
