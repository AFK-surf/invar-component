"""`ui.py look`: how each public name is called, read from the source that the app compiles against."""
import difflib, glob, os, re
from functools import lru_cache

from base import *

INVAR = ("view", "ui", "signals", "nav", "collections", "headless", "headless_core", "hostapi")  # (what an app calls of Invar itself)
DIRS = {**{p: os.path.join(os.path.dirname(DIRS["ui"]), p) for p in INVAR}, **DIRS}  # (also what its pion.toml does not name yet)
DIRS["collections"] = DIRS.get("ordered_collections", DIRS["collections"])  # (what that one has, it hands on as its own)
# What others call it, and what it is here. (The gate looks up what stands on the right; a name that the app's half has not is left out.)
ELSEWHERE = {
    "map": "collections::arr_map(items, f)", "filter": "collections::arr_filter(items, f)", "find": "collections::arr_find_first(items, f), an option",
    "any, some": "collections::arr_any(items, f)", "all, every": "collections::arr_all(items, f)", "append": "items.push(one), items.extend(more)",
    "sort_by, sorted": "collections::arr_sort_by_key(copy, fn(it) { it.name }), in place", "to_lower, to_lowercase": "headless_core::ascii_lower(text)",
    "substring": "text.slice(from, to).to_string(), in bytes", "parse_int": "text.to_int(), an option", "unwrap": "it.unwrap_or(another), or match",
    "Field::get, Field::value": "field.text(), what is typed in it, followed", "println, print": 'ui::log("...")', "localStorage, sessionStorage, cookie": "kept, keep, keep_on: `guide web`", "Router, useRouter, Route": "address_kept: `guide web`", "now, Date": "the day it is: `guide state`, its last part",
    "useState": "signals::signal(first)", "useEffect": "v.reacts(fn() { it.get() }, fn(now) { ... })", "flex": "v.fill()",
    "on_click, on_tap": "on_press", "align": "v.align_items(.Middle)", "justify_content": "v.justify(.Between)", "spacing": "v.gap(8.0)", "View::padding": "v.pad(16.0), v.pad_xy(24.0, 16.0)",
    "opacity": "v.alpha(0.5)", "color": "v.ink(colour)", "absolute": "v.over_xy(x, y)", "HStack": "v.row(true)", "VStack": "a box is a column",
    "Box": "v.box(fn(v) { ... })", "ForEach": "v.each(items, key, row)", "Text": "Body, Title, Caption", "NavigationStack": "NavStack", "TabView": "TabBar",
    "List": "ListRow, WellGroup, Item", "Group": "Section, WellGroup", "Divider": "Separator", "TextInput": "Input, TextField", "TextEditor": "Textarea, TextArea",
    # (what a person calls it: these `look --for` reads too. The first is the one meant)
    "modal, popup": "Dialog, Sheet, Popover, Alert", "bottom sheet, action sheet, side panel, slide over": "Sheet, Drawer, ConfirmationDialog",
    "confirm, are you sure, delete": "AlertDialog, ConfirmationDialog", "toast, snackbar, flash message, saved message": "Sonner, ToastOverlay",
    "loader, loading": "Skeleton, SkeletonCard, Spinner", "dropdown, picker, country": "Select, SelectField, DropdownMenu, PopUpButton", "date picker": "DatePicker, DateSheet",
    "time picker, time of day": "TimePicker, TimeSheet", "fold, accordion, collapse": "DisclosureGroup, Accordion, Collapsible", "email address, url": "Input, TextField",
    "overflow menu, three dots, kebab": "MenuButton, ContextMenu", "autocomplete, typeahead, multiselect, choose several, tag people": "Combobox, SelectField",
    "tag input, chip input": "TokenField", "text area, multiline": "Textarea, TextArea", "radio": "RadioGroup, RadioRow", "toggle, on off": "Switch, Toggle",
    "one time code, verification code, otp, pin code": "InputOTP, OTPField", "quantity, plus minus, counter": "Stepper", "upload, attach": "MediaPickerField, Dropzone",
    "profile picture, change photo": "ImageWell, Avatar, MediaPickerField", "money, currency, price": "AmountField", "price range": "RangeSlider",
    "log in, login, sign in, sign up": "Form, TextField, PasswordField", "checkout, multi step": "WizardStepper", "pricing plan": "RadioCards",
    "error message, validation": "Field, FieldGroup, InlineNotice, Alert, Banner", "warning": "Alert, Banner", "notification bell, unread count": "Badge",
    "status label, status pill": "Tag, StatusPill", "onboarding, tour, welcome, get started, first step": "SetupGuide, Walkthrough, FeaturePromo", "avatar stack, facepile": "AvatarGroup, AvatarStack",
    "long list, thousands of rows, many rows, infinite scroll, virtual list": "WindowedList, DataTable", "swipe to delete": "SwipeRow",
    "donut": "PieChart, ShareChart", "sparkline, line chart": "TrendLine, LineChart", "bar chart": "BarChart, MonthBars", "message box": "ChatComposer, Composer, AgentComposer",
    "delivery, order status": "Timeline", "pages of results, page numbers": "Pagination", "hint": "Tooltip", "kpi, dashboard number": "StatCard, MetricCard, Metric, StatStrip", "gallery": "CoverGrid, ImageViewer", "full screen photo, lightbox, zoom": "ImageViewer", "slideshow": "Carousel, SnapCarousel",
    "account menu, user menu, sign out": "ProfileMenu, MenuButton, DestructiveRow", "hamburger": "SideDrawer, Sidebar", "floating button": "FAB",
    "bottom navigation": "TabBar", "back button": "Breadcrumb, NavBar", "hotkey, keyboard shortcut": "Shortcut", "rich text, wysiwyg": "MarkdownEditor",
    "activity, timeline, what happened, audit log, event log": "ActivityItem, Timeline", "event, agenda, schedule, week view": "AgendaDay", "qr": "QrCode",
    "signature, draw, sketch": "SketchPad, SketchDrawer",
}
# What a half has nothing for, in a person's words, and what one makes it of. (Told where no part of that half that `ELSEWHERE` names fits as well.)
NONE = {
    "activity, timeline, what happened, audit log, event log": "A `Section` for each day, an `Item` for each thing that happened, the newest first",
    "event, agenda, schedule, week view": "`Calendar` has days alone. A `Section` for each day with an `Item` for each event reads best; a month is a `v.grid(…)` seven wide",
    "map, location": "A picture of the place in a box (`guide pictures`), and a press on it that opens a map: `ui::open_url`",
    "qr, barcode": "Its picture, made elsewhere, in a box (`guide pictures`)", "signature, draw, sketch": "A box that follows the pointer: `v.on_drag`",
    "phone number": "One line of text, and a check that says how to write it: `guide forms`", "street address, postal address": "A field for each of its lines: `guide forms`",
    "scatter, heatmap, heat map, candlestick, gantt, funnel": "A chart of your own: `guide theme`, \"A part of your own\"",
    "spreadsheet, editable table": "A table with a field in each cell; hundreds of rows of them are too many",
    "browser, back button of the browser, browser address, deep link, share a link, stay after reload, permalink, browser history": "The address keeps where one is: `guide web`", "remember, keep a draft, keep a setting": "`keep` and `kept`: `guide web`",
    "pdf, web page, embed": "A link that opens it: `ui::open_url`",
}
AT_HAND = ("View", "Field", "Signal", "ReadSignal", "Ref", "Live", "Scroll", "Tree", "ViewRef", "NodeId", "Key")  # (told of only where asked for by name)
DECL = re.compile(r"^pub(?:\([a-z]+\))? (fn|enum|struct|let) ([A-Za-z_][\w:]*)", re.M)
LONG = 120  # (an enum whose values take more is told on a line of its own)
ROOM = 1  # (how many times the usual may be said of a name: more where one or two are asked for)


def inside(s, at=0):
    """What the bracket at `at` holds, cut at its own commas, and where it closes. What stands in quotes is passed over."""
    out, deep, quoted, begin = [], 0, False, at + 1
    for m in re.compile(r'\\.|["([{)\]},]').finditer(s, at):
        c = m[0]
        if c == '"':
            quoted = not quoted
        elif not quoted and len(c) == 1:
            deep += (c in "([{") - (c in ")]}")
            if deep == 0 or deep == 1 and c == ",":
                out.append(s[begin: m.start()].strip())
                begin = m.end()
            if deep == 0:
                return [x for x in out if x], m.start()
    return out, len(s)


def short(t):
    """A type as one reads it: `Live[X]` is an X, or a closure that gives one. (`ui::` stays: `ui::Field` is no `desktop_ui::Field`.)"""
    t = re.sub(r"\b(?!ui::)\w+::(?=[A-Z])", "", re.sub(r"\s+", " ", t)).strip()
    return re.sub(r"\bLive\[((?:[^][]|\[[^][]*\])*)\]", r"\1 or () -> \1", t)


def clip(s, most):
    """The first sentences of `s`, as far as they have room."""
    most *= ROOM
    end = s.rfind(". ", 0, most) + 1
    return s if len(s) <= most else s[:end] if end > most * 0.4 else s[: s.rfind(" ", 0, most)] + " ..."


class Param:
    def __init__(self, said):
        m = re.match(r"(?:into )?(\w+)([~?]?)\s*:\s*(.*)$", said, re.S)
        self.name, self.mark, rest = (m[1], m[2], m[3]) if m else (said, "", "")
        cut = next((i for i, c in enumerate(rest) if c == "=" and rest.count("(", 0, i) == rest.count(")", 0, i)), len(rest))
        self.type, self.given = short(rest[:cut]), short(rest[cut + 1:])
        self.needed = not self.given and self.mark != "?"


class Name:
    """A public declaration: what stands over it, what it takes and gives; an enum's values, a struct's fields, a measure."""

    def __init__(self, pkg, m):
        self.pkg, self.kind, self.name, s, at = pkg, m[1], m[2], m.string, m.start()
        over = re.search(r"(?:^(?:///|#).*\n)*\Z", s[max(0, at - 4000): at], re.M)[0]
        self.doc = " ".join(re.findall(r"^///\|? *(.*)", over, re.M)).strip()
        self.value = s[m.end(): s.find("\n", at)] if self.kind == "let" else ""
        body = re.sub(r"\s*//[^\n]*", "", s[s.find("(" if self.kind == "fn" else "{", at):][:20000]) if not self.value else ""
        held, end = inside(body)
        self.params = [Param(p) for p in held] if self.kind == "fn" else []
        gives = re.match(r"\)\s*->\s*([^{]+)\{", body[end:])
        self.gives = short(gives[1]) if gives else "Unit"
        lines = [x.strip().rstrip(",") for x in re.split(r"[\n;]", body[1: end])]
        self.lines = [("." if self.kind == "enum" else "") + short(x) for x in lines if x and x[0] != "#"]
        self.method = bool(self.params) and self.params[0].name == "self"


class Library:
    """The public names of some packages, each read as it is asked for."""

    def __init__(self, packages):
        self.at = {}
        for pkg in packages:
            files = sorted(glob.glob(os.path.join(glob.escape(DIRS[pkg]), "src", "*.pion")))
            for m in (m for f in files if not f.endswith(("_test.pion", "_bench.pion")) for m in DECL.finditer(read(f))):
                self.at.setdefault(m[2], []).append((pkg, m))

    def find(self, name):
        """`Button`, `desktop_ui::Button`, `View.show`, and `show` alone."""
        pkg, _, tail = name.replace(".", "::").partition("::")
        got = [x for x in self.at.get(tail, []) if x[0] == pkg] if pkg in DIRS else self.at.get(pkg + _ + tail) or self.at.get("View::" + name, [])
        return [Name(*x) for x in got[:3]]

    def at_hand(self, name):
        """What a field, a signal and what else an app has in its hands do under the name `name`."""
        return [n for of in AT_HAND for n in self.find(f"{of}::{name}")]

    def methods(self, name):
        """What any other type does under that name."""
        return [Name(*x) for k in self.at if k.endswith("::" + name) for x in self.at[k]][:3]

    def type(self, t):
        return next((Name(p, m) for p, m in self.at.get(t, []) if m[1] != "fn"), None)

    def near(self, name, of="", pkg=""):
        """Names like `name`, by their letters or a word both hold: the methods of `of`, else functions and the view's; of measures its ladder."""
        first, words = name.split("_")[0] + "_", lambda s: {w.lower() for w in re.findall(r"[A-Z]?[a-z]{3,}", s)}
        mine = (k for k, (x, *_) in self.at.items() if pkg in ("", x[0]) and (x[1][1] != "let" or k.startswith(first)))
        pool = list(dict.fromkeys(k.split("::")[-1] for k in mine if k.startswith((of or "View") + "::") or not of and "::" not in k))
        like = difflib.get_close_matches(name, pool, n=4) + sorted((p for p in pool if words(p) & words(name)), key=len)[:4]
        return list(dict.fromkeys(like + [p for p in pool if p.startswith(first)][:16]))

    def arg(self, p):
        """A parameter as the caller writes it: every value of an enum, where they are short, with a star at what it is unsaid."""
        closure, t = re.match(r"(?:\w+ or )?(\(\) -> )?(.*)$", p.type).groups("")
        e, by = self.type(t), "=" if p.mark else " : "
        given = re.sub(r"^fn\([^)]*\) \{ (.*) \}$", r"\1", p.given)
        if e and e.kind == "enum" and len("|".join(e.lines)) <= LONG:
            return p.name + by + closure + "|".join(v + "*" * (v == "." + given.split("::")[-1]) for v in e.lines)
        return p.name + by + p.type + (f" ({given})" if given not in ('""', "()", "false", "[]", "") and len(given) < 24 else "")

    def called(self, n):
        """`n` as it is called with what it needs, and on a second line what it may be given."""
        need, may = ([self.arg(p) for p in n.params if p.needed == x and p.name not in ("self", "parent")] for x in (True, False))
        name = f"{n.pkg}::{n.name}(" if not n.method else n.name.replace("View::", "v.") + "(" if n.name.startswith("View::") else f".{n.name.split('::')[-1]}("
        call = name + ", ".join(["v"] * any(p.name == "parent" for p in n.params) + need) + ")" + f" -> {n.gives}" * (n.gives not in ("View", "Unit"))
        return [call] + ["  may: " + ", ".join(may)] * bool(may)

    def takes(self, n):
        """The types that a caller of `n` has to make or to choose from: what it needs, what its lists hold, enums too long for its line."""
        for p in n.params:
            for t in re.findall(r"\b[A-Z]\w+", p.type):
                e = self.type(t)
                if e and t not in AT_HAND and (len("|".join(e.lines)) > LONG if e.kind == "enum" else p.needed or "Array[" in p.type):
                    yield t

    def made(self, t, told):
        """How the type `t` is made and what it does; then the same of the types that this takes."""
        if t in told or len(told) > 12:
            return []
        told.add(t)
        n = self.type(t)
        if n.kind == "enum":
            return [f"{n.pkg}::{t}: " + clip(" ".join(n.lines), 500)]
        if n.kind == "let":
            return [f"{n.pkg}::{t}{n.value}", "  near it: " + ", ".join(self.near(t))]
        own = [m for k in self.at if k.startswith(t + "::") and not k.endswith("::to_string") for m in self.find(k)]
        if not own:  # (some are given by a function: `toolbar_button(...)` gives a ToolbarItem)
            first = re.match("[A-Z][a-z]*", t)[0].lower()
            own = [m for k in self.at if k.split("_")[0] == first for m in self.find(k) if m.gives == t and t not in [p.type for p in m.params]]
        if not own:
            return [f"{n.pkg}::{t}::{{ {', '.join(n.lines)} }}".replace("pub ", "")]
        full = [m for m in own if not m.method][:6 * ROOM] + [m for m in own if m.method and len(own) <= 12 * ROOM]
        rest = " ".join("." * m.method + m.name.split("::")[-1] for m in own if m not in full)
        out = [f"{t}:"] + ["  " + line for m in full for line in self.called(m)] + ["  " + clip(rest, 1500)] * bool(rest)
        return out + [line for m in full for t in self.takes(m) for line in self.made(t, told)]


@lru_cache
def library(of=None):
    """The names of a half (the app's, where none is said), or `invar`'s."""
    return Library(INVAR if of == "invar" else [PACKAGES[h] + p for h in halves(of) for p in ("_ui", "_tokens")])


@lru_cache
def rows(pkg):
    """The rows of `components.md`: names, what they are for, what not; or what one has, and what to take for it."""
    page = os.path.join(DIRS[pkg], "guide", "components.md")
    found = re.findall(r"^\| *([^-\s].*?) *\| *(.*?) *\|(?: *(.*?) *\|)?$(?!\n\|-)", read(page), re.M) if os.path.exists(page) else []
    return [[c.replace("`", "").replace("**", "") for c in row] for row in found]


@lru_cache
def chapters(half):
    """The headings of the guide: each with its topic, and with the words under it."""
    folders = (os.path.join(GUIDE, "guide"), os.path.join(DIRS[PACKAGES[half] + "_ui"], "guide"))
    pages = [(f[:-3], read(os.path.join(d, f))) for d in folders if os.path.isdir(d) for f in sorted(os.listdir(d)) if f.endswith(".md")]
    return [(head, words[:400], topic) for topic, s in pages if topic != "components" for head, words in re.findall(r"^## (.*)\n+((?:(?!## ).*\n?)*)", s, re.M)]


def stems(s):
    """What the words of `s` begin with, but for those that say nothing: so "Files" is found by "file"."""
    return {re.sub("(ing|ed|es|s|e)$", "", w.lower())[:5] for w in re.findall(r"[A-Z]?[a-z0-9]+", s)} - set("a an and for from i is it my of or that the with".split())


def best(asked, said, more=lambda row: 0):
    """The rows of `said` that fit `asked`, best first: a word that few have counts for more, and one in the first cell twice."""
    held = [(stems(r[0]), stems(r[1]), r) for r in said]
    rare = {w: 1 / max(1, sum(w in a | b for a, b, _ in held)) for w in stems(asked)}
    score = lambda x: sum(rare[w] * (2 * (w in x[0]) + (w in x[1])) for w in rare) + more(x[2])
    return [x[2] for x in sorted(held, key=score, reverse=True) if score(x)]


def fits(asked, half):
    """What `look --for` says: what this half has nothing for, then its components that fit `asked`, by what the guide says of them and by what others call them."""
    words, there = stems(asked), library(half).at
    called = lambda names: [(here, len(w) / len(words)) for said, here in names.items() for w in map(stems, said.split(", ")) if w and w <= words]
    meant = {}  # (each component by how much of what was asked is a name of it; of several under one name the first is meant)
    for here, share in called(ELSEWHERE):
        for at, n in enumerate(n for n in here.split(", ") if n in there):
            meant[n] = max(meant.get(n, 0), 3 * share - at / 4)
    lines = [f"There is no component for that. {here}." for here, share in sorted(called(NONE), key=lambda x: -x[1])[:1] if 3 * share > max(meant.values(), default=0)]
    got = best(asked, rows(PACKAGES[half] + "_ui"), lambda r: max(meant.get(n, 0) for n in re.findall(r"\w+", r[0])))
    lines += [f"{n}: {good}" + f"  Not for: {bad}" * bool(bad) for n, good, bad in got[:8]]
    return lines + [f"`guide {topic}`: {head}" for head, _, topic in best(asked, chapters(half))[:3]]


@lru_cache
def code(half):
    """Code that a gate compiles: the starter's pages, then what stands in the guide."""
    at = DIRS[PACKAGES[half] + "_ui"]
    pages = [f for f in sorted(glob.glob(os.path.join(glob.escape(at), "start", "src", "*.pion"))) if not f.endswith("_test.pion")]
    guide = [f for d in (GUIDE, os.path.join(GUIDE, "guide"), os.path.join(at, "guide")) for f in sorted(glob.glob(os.path.join(glob.escape(d), "*.md")))]
    return "\n".join([read(f) for f in pages] + [b for f in guide for b in re.findall(r"^```pion\n(.*?)^```", read(f), re.M | re.S)])


def example(n, half):
    """The shortest real call of `n`; of a method, of the calls whose arguments are its own."""
    named, placed = {p.name: p for p in n.params if p.mark}, [p for p in n.params if not p.mark and p.name != "self"]
    text, best = code(half), ""
    for m in re.finditer(rf"[\w.]+\.{n.name.split('::')[-1]}\(" if n.method else rf"\b{n.pkg}::{n.name}\(", text):
        args, end = inside(text, m.end() - 1)
        by = {x[1] for x in (re.match(r"(\w+)\??=(?!=)", a) for a in args) if x}
        fits = len(args) - len(by) == len(placed) and by <= set(named) and all(p.name in by for p in named.values() if p.needed)
        if fits and (not best or end - m.start() < len(best)):
            line = text[text.rfind("\n", 0, m.start()) + 1: m.start()]
            best = re.sub(r"\n {0,%d}" % (len(line) - len(line.lstrip())), "\n    ", text[m.start(): end + 1])
    lines = best.split("\n")
    return "\n".join(lines[:16] + ["    ..."] * (len(lines) > 16))


def sample(t):
    """Something of the type `t`, for a call that is made up."""
    if f := re.match(r"\((.*)\) -> (.*)$", t):
        return f"fn({', '.join(n for n, _ in zip('vab' if f[1].startswith('View') else 'abc', inside('(' + f[1] + ')')[0]))}) {{ {sample(f[2])} }}"
    return {"String": '"Name"', "Double": "1.0", "Int": "1", "Bool": "true"}.get(t, "...")


def show(name, half=None, told=None, brief=False):
    """All there is to say of `name`: its call, what it is for, a real call, and how what it takes is made. `brief`: its call."""
    out, told = [], set() if told is None else told
    libs = library(half), library("invar")
    lib, found = next(((x, got) for get in (Library.find, Library.at_hand, Library.methods) for x in libs if (got := get(x, name))), (libs[1], []))
    for n in found:
        if n.kind != "fn":
            made, holds = lib.made(n.name, told), ", ".join(x[4:] for x in n.lines if x.startswith("pub "))
            holds = ["  holds: " + clip(holds, 1500)] * ("::{" not in "".join(made[:1]) and holds != "")
            out += [f"{n.name}: {clip(n.doc, 300)}"] * bool(n.doc) + holds + made
        elif brief:
            out += lib.called(n)
        else:
            of = next((h for h, p in PACKAGES.items() if n.pkg.startswith(p + "_")), halves(half)[0])
            _, good, bad = next((r for r in rows(n.pkg) if n.name in re.findall(r"\w+", r[0])), ("", "", ""))
            meant = [f"  for: {clip(good, 260)}" + f"  Not for: {clip(bad, 200)}" * bool(bad)] * bool(good)
            whose = n.name.partition("::")[0] if n.method and not n.name.startswith("View::") else ""
            out += [f"of a {whose}:"] * bool(whose) + lib.called(n) + meant + ["  " + clip(n.doc, 320)] * bool(n.doc)
            made_up = ", ".join("v" if p.name == "parent" else p.name + "=" * bool(p.mark) + sample(p.type) * bool(p.mark) for p in n.params if p.needed)
            real = example(n, of) or f"{n.pkg}::{n.name}({made_up})" * (not n.method)
            out += ["  e.g. " + real] * bool(real)
            out += [line for t in lib.takes(n) for line in lib.made(t, told)]
    return "\n".join(out)


def instead(name, of="", half=None):
    """For a name that is not there: what it is here, where others call it so; else the names near it (of the type `of`)."""
    *_, over, name = "", *name.replace(".", "::").split("::")
    of = of or over * over[:1].isupper()
    called = {w.lower(): here for words, here in ELSEWHERE.items() for w in words.split(", ")}
    said = called.get(f"{of}::{name}".lower()) or called.get(name.lower(), "") * (of != "Option" or name == "unwrap")
    here = ", ".join(x for x in said.split(", ") if not re.fullmatch(r"[A-Z]\w+", x) or x in library(half).at)
    # (what an array does elsewhere by a method, `collections` does by a function: `arr_fold`, `opt_map`)
    by = ("", "collections") if of in ("Array", "Option") else (of, over if over in DIRS else "")
    near = library(half).near(name, *by) or library("invar").near(name, *by)
    return "here it is: " + here if here else f"near it{by[1] and ' in ' + by[1]}: " + ", ".join(near) if near else ""


def look(a):
    hs, told = halves(a.half), set()
    if a.icon:
        s = read(os.path.join(DIRS["invar_icons"], "src", "list.pion"))
        names, words = (re.findall(r'"((?:[^"\\]|\\.)*)"', s.split("pub fn " + f)[1].split("\n}")[0]) for f in ("invar_names", "invar_words"))
        for w in a.icon:
            print(f"{w}: " + (" ".join(n for n, _ in best(w, list(zip(names, words)))[:30]) or "no icon of that name or meaning: try another word"))
    elif a.words:
        out = [line for h in hs for line in fits(" ".join(a.words), h)]
        print("\n".join(out) or "nothing by those words: `guide components` has them all")
    else:
        globals().update(ROOM=4 if len(a.names) < 3 else 1)
        out = [show(n, a.half, told) or f"{n}: there is none; " + (instead(n, "", a.half) or "`guide components` has them all") for n in a.names]
        text = "\n\n".join(out) or "look: name some, as in `look Button Dialog`. `guide components` says which there are, and what for"
        print(text if len(text) <= MOST else text[: text.rfind("\n", 0, MOST - 80)] + "\n(cut here: ask for fewer names at a time)")
