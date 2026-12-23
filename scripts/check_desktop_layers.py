#!/usr/bin/env python3
"""Layer gate: tokens, then atoms, then molecules, then organisms, and only atoms paint.

The layers of `invar-component`, each reading only those under it:

- `desktop_tokens`: values (colours, ladders, springs). Reads no component package.
- atoms (`desktop_ui/src/a_*.pion`, `base.pion`, `direction.pion`, `text.pion`, and `words.pion`, the table of what components say): the only files that call `view`'s styling API
  (`.ground(`, `.radius(`, `.edge(`, `.shadow(`, `.shadows(`, `.inset_shadows(`, `.gradient(`, `.tint(`, `.shapes(`,
  `.lines(`, ...). An atom calls atoms alone.
- molecules (`desktop_ui/src/m_*.pion`): lay out and move what atoms drew; call atoms, the layout files
  (`LAYOUT_FILES`) and other molecules, never an organism.
- organisms (the rest of `desktop_ui/src`): lay out and move what atoms and molecules drew.
- pages (`desktop_pages/src`, where there is one): public components only, neither styling nor layout calls of `view`.

Two kinds of fault:

1. The direction (zero tolerance, no baseline): an atom calling a molecule's or an organism's function
   (`[LAYER_ATOM_UP]`), a molecule calling an organism's (`[LAYER_MOLECULE_UP]`), `desktop_tokens` importing a
   component package (`[LAYER_TOKENS_UP]`).
2. Painting past atoms (and layout in pages): counted per file against `scripts/desktop_layers_known.txt`
   (`<path> <count>`); a file may break the rule at most that many times, and the bar only falls: when a file does
   better, lower its line (`--update` writes the counts as they are now, never raising one).

usage: python3 scripts/check_layers.py [--update] [--root DIR]
"""
import argparse
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

TOKENS = "desktop_tokens"
UI = "desktop_ui"
PAGES = "desktop_pages"
UI_SRC = f"packages/{UI}/src"
TOKENS_SRC = f"packages/{TOKENS}/src"
PAGES_SRC = f"packages/{PAGES}/src"

# (what `desktop_tokens` and `desktop_icon_pack` may never import: every package that builds on them)
COMPONENT_PACKAGES = {UI, PAGES, "desktop_audit", "desktop_shots", "desktop_bench", "desktop_films", "desktop_playground"}
ICON_PACK_SRC = "packages/desktop_icon_pack/src"

# (a node's layered lift and its gradient too: `View::shadows`, `View::inset_shadows`, `View::gradient` and the paint
# values they take, so no organism dresses a surface with shadows of its own past `elevate` and `a_surface.pion`;
# a node's shadow is told by its `Live`: `Theme::shadow` reads a step of the shadow ladder, painting nothing)
STYLE = re.compile(
    r"(?:\.|::)(ground|ink|radius|corners|edge|shadow(?=\(\s*(?:\w+\s*,\s*)?(?:view::)?Live::)|shadows|inset_shadows|drop_shadow|inset_shadow|gradient|lift|words_look|"
    r"tint|group_tint|ring|focus_ring|shapes|lines)\(|(?:Drop|Inset)?Shadow::\{|0x[0-9A-Fa-f]{6,8}L\b"
)
LAYOUT = re.compile(
    r"(?:\.|::)(row|gap|padding|pad|pad_x|pad_y|pad_all|pad_xy|margin|width|height|min_width|min_height|max_width|max_height|grow|shrink|"
    r"basis|over|over_at|clips|align|justify)\("
)

# Pion-JSX attributes that paint (forbidden outside atoms in `desktop_ui`, and forbidden in `desktop_pages` / `desktop_tokens`).
JSX_STYLE_ATTRS = {
    "bg",
    "bg_by",
    "ground",
    "ink",
    "color",
    "color_by",
    "gradient",
    "shapes",
    "lines",
    "radius",
    "corners",
    "circular_corners",
    "border_color",
    "border_width",
    "edge",
    "shadow",
    "lift",
    "tint",
    "group_tint",
    "ring",
    "focus_ring",
    "glass",
    "blur",
    "as_ground",
}

# Pion-JSX attributes that lay out (forbidden in `desktop_pages`).
JSX_LAYOUT_ATTRS = {
    "row",
    "fill",
    "center",
    "wrap",
    "line_gap",
    "width",
    "width_by",
    "height",
    "height_by",
    "aspect",
    "min_width",
    "min_height",
    "max_width",
    "max_height",
    "grow",
    "shrink",
    "basis",
    "fills_across",
    "lined_up",
    "order",
    "margin",
    "margin_auto",
    "pad",
    "pad_x",
    "pad_y",
    "pad_all",
    "pad_xy",
    "padding",
    "gap",
    "along",
    "align",
    "justify",
    "over",
    "offset",
    "clip",
    "clips",
    "cut",
}

# The layout files a molecule may call beside atoms: they place, they paint nothing.
LAYOUT_FILES = {"gap.pion", "padded.pion", "spacer.pion", "stack.pion", "scroll_column.pion"}


def is_atom(name):
    return name.startswith("a_") or name in ("base.pion", "direction.pion", "text.pion", "words.pion")


def is_molecule(name):
    return name.startswith("m_")


def layer_of(name):
    """`atom`, `layout`, `molecule` or `organism`, of a `desktop_ui/src` file's name."""
    if is_atom(name):
        return "atom"
    if name in LAYOUT_FILES:
        return "layout"
    if is_molecule(name):
        return "molecule"
    return "organism"


_LEX_RE = re.compile(
    r"//[^\n]*|/\*|\*/|\"(?:\\.|[^\"\\])*\"|'(?:\\.|[^'\\])*'",
    re.S,
)


def strip_pion_source(text, keep_strings=False):
    """Strip line comments (`//`), block comments (`/* ... */`, nestable), and optionally string/char literal bodies.

    Preserves newlines so line numbers stay 1:1. When `keep_strings=False` (default), string/char bodies are stripped
    to `""` / `''` so patterns inside literals never match. Shared by `check_layers.py` and `check_arch.py`.
    """
    out = []
    pos = 0
    block_depth = 0
    for m in _LEX_RE.finditer(text):
        s, e = m.span()
        tok = m.group(0)
        if block_depth > 0:
            if tok == "/*":
                out.append("\n" * text[pos:s].count("\n"))
                block_depth += 1
            elif tok == "*/":
                out.append("\n" * text[pos:s].count("\n"))
                block_depth -= 1
                if block_depth == 0:
                    out.append(" ")
            else:
                out.append("\n" * text[pos:e].count("\n"))
            pos = e
            continue
        out.append(text[pos:s])
        if tok.startswith("//"):
            pass
        elif tok == "/*":
            block_depth = 1
        elif tok == "*/":
            out.append(tok)
        elif tok[0] in ('"', "'"):
            if keep_strings:
                out.append(tok)
            else:
                q = tok[0]
                out.append(q + ("\n" * tok.count("\n")) + q)
        pos = e
    if block_depth > 0:
        out.append("\n" * text[pos:].count("\n"))
    else:
        out.append(text[pos:])
    return "".join(out)


def sources(rel, root=ROOT, include_tests=False):
    d = os.path.join(root, rel)
    if not os.path.isdir(d):
        return
    for name in sorted(os.listdir(d)):
        if not name.endswith(".pion"):
            continue
        if not include_tests and name.endswith("_test.pion"):
            continue
        yield name, os.path.join(rel, name), os.path.join(d, name)


def read_stripped(path, keep_strings=False):
    with open(path, encoding="utf-8") as f:
        return strip_pion_source(f.read(), keep_strings=keep_strings)


def overlay_release_rows(root, source, extra=()):
    """Every public overlay host's open state has a release regression row."""
    test = os.path.join(root, source, "overlay_release_test.pion")
    rows = set(re.findall(r'\bname\s*:\s*"([A-Za-z]+)"', read_stripped(test, keep_strings=True))) if os.path.isfile(test) else set()
    open_state = re.compile(r"\bpub fn ([A-Za-z]*Host)::(?:is_open|is_up)\s*\(")
    faults = []
    for _name, rel, path in sources(source, root=root):
        code = read_stripped(path)
        for host in sorted(set(open_state.findall(code)) - rows):
            faults.append(f"[OVERLAY_RELEASE_ROW] {rel}: {host} needs a row in overlay_release_test.pion")
    for host, file in extra:
        if os.path.isfile(os.path.join(root, source, file)) and host not in rows:
            faults.append(f"[OVERLAY_RELEASE_ROW] {source}/{file}: {host} needs a row in overlay_release_test.pion")
    return faults


def code_lines(path):
    for line in read_stripped(path).splitlines():
        if line.strip():
            yield line


_JSX_TAG_NAME_RE = re.compile(r"([A-Za-z_][A-Za-z0-9_]*(?:::[A-Za-z_][A-Za-z0-9_]*)*)")
_JSX_ATTR_NAME_RE = re.compile(r"([A-Za-z_][A-Za-z0-9_]*)")
_JSX_SIMPLE_VAL_RE = re.compile(
    r"(?:0x[0-9A-Fa-f]+L?|-?[0-9]+(?:\.[0-9]+)?L?|[A-Za-z_][A-Za-z0-9_]*(?:::[A-Za-z_][A-Za-z0-9_]*)*)"
)
_JSX_PREV_KEYWORDS = {"return", "else", "in", "case"}
_JSX_PREV_CHARS = set("{([,=>;:?!&|+-*/%")


def _can_start_jsx(text, idx):
    """Whether `<` at `idx` stands in expression-start position (not an infix comparison like `a < b`)."""
    j = idx - 1
    while j >= 0 and text[j] in (" ", "\t"):
        j -= 1
    if j < 0 or text[j] in ("\n", "\r"):
        return True
    ch = text[j]
    if ch in _JSX_PREV_CHARS:
        return True
    if ch.isalnum() or ch == "_":
        k = j
        while k > 0 and (text[k - 1].isalnum() or text[k - 1] == "_"):
            k -= 1
        return text[k : j + 1] in _JSX_PREV_KEYWORDS
    return False


def iter_jsx_tags(stripped):
    """Yield `(tag_name, tag_start, tag_end, attrs)` for each Pion-JSX opening/self-closing tag in `stripped`.

    `attrs` is a list of `(attr_name, attr_val, attr_start)` where `attr_val` is the raw text of the attribute value
    (e.g. `"{11.0}"`, `"{parent}"`, `""`, `"11.0"`) or `None` for a boolean flag (`fill`, `row`).
    Nested JSX tags inside `{...}` attribute expressions are yielded too.
    """
    n = len(stripped)
    i = 0
    while i < n:
        lt = stripped.find("<", i)
        if lt == -1:
            break
        i = lt + 1
        if i >= n:
            break
        nxt = stripped[i]
        if nxt in ("/", "=", "<", " ", "\t", "\n", "\r"):
            continue
        if not _can_start_jsx(stripped, lt):
            continue
        m_tag = _JSX_TAG_NAME_RE.match(stripped, i)
        if not m_tag:
            continue
        tag_name = m_tag.group(1)
        pos = m_tag.end()
        attrs = []
        valid = False
        self_closing = False
        need_sep = False
        while pos < n:
            ws_start = pos
            while pos < n and stripped[pos] in (" ", "\t", "\n", "\r"):
                pos += 1
            had_ws = pos > ws_start
            if pos >= n:
                break
            if stripped.startswith("/>", pos):
                pos += 2
                valid = True
                self_closing = True
                break
            if stripped[pos] == ">":
                pos += 1
                valid = True
                break
            if need_sep and not had_ws:
                break
            m_attr = _JSX_ATTR_NAME_RE.match(stripped, pos)
            if not m_attr:
                break
            attr_name = m_attr.group(1)
            attr_start = pos
            pos = m_attr.end()
            save = pos
            while pos < n and stripped[pos] in (" ", "\t"):
                pos += 1
            if pos < n and stripped[pos] == "=":
                pos += 1
                while pos < n and stripped[pos] in (" ", "\t"):
                    pos += 1
                if pos >= n:
                    break
                ch = stripped[pos]
                if ch == "{":
                    depth = 0
                    val_start = pos
                    while pos < n:
                        c = stripped[pos]
                        if c == "{":
                            depth += 1
                        elif c == "}":
                            depth -= 1
                            if depth == 0:
                                pos += 1
                                break
                        pos += 1
                    if depth != 0:
                        break
                    attrs.append((attr_name, stripped[val_start:pos], attr_start))
                    need_sep = False
                elif ch in ('"', "'"):
                    q = ch
                    val_start = pos
                    pos += 1
                    while pos < n and stripped[pos] != q:
                        if stripped[pos] == "\\":
                            pos += 1
                        pos += 1
                    if pos >= n:
                        break
                    pos += 1
                    attrs.append((attr_name, stripped[val_start:pos], attr_start))
                    need_sep = False
                else:
                    m_val = _JSX_SIMPLE_VAL_RE.match(stripped, pos)
                    if not m_val:
                        break
                    attrs.append((attr_name, m_val.group(0), attr_start))
                    pos = m_val.end()
                    need_sep = True
            else:
                pos = save
                attrs.append((attr_name, None, attr_start))
                need_sep = True
        if not valid:
            continue
        if not attrs and not self_closing and "::" not in tag_name and not tag_name[0].isupper():
            continue
        yield tag_name, lt, pos, attrs


# --- Direction (zero tolerance) ---------------------------------------------------------------------------------
TOP_FN_RE = re.compile(r"^(?:pub\s+)?fn\s+([A-Za-z_][A-Za-z0-9_]*)\s*(?:\[[^\]]*\])?\s*\(", re.M)
# (a type and what is said of it, `fn Type::method(`, stand in their file's layer as a function does)
TOP_TYPE_RE = re.compile(r"^(?:pub(?:\(\w+\))?\s+)?(?:struct|enum|type|trait)\s+([A-Z][A-Za-z0-9_]*)", re.M)
TOP_METHOD_RE = re.compile(r"^(?:pub\s+)?fn\s+([A-Z][A-Za-z0-9_]*::[A-Za-z_][A-Za-z0-9_]*)", re.M)
TYPE_USE_RE = re.compile(r"(?<![:\w.])([A-Z][A-Za-z0-9_]*)\b(?!\s*[(~])")
METHOD_USE_RE = re.compile(r"(?<![:\w.])([A-Z][A-Za-z0-9_]*::[a-z_][A-Za-z0-9_]*)\b")
CALL_RE = re.compile(r"(?<![:\w.])([A-Za-z_][A-Za-z0-9_]*)\s*(?:\[[^\]]*\])?\s*\(", re.S)
LOCAL_BIND_RE = re.compile(r"\blet\s+(?:mut\s+)?([A-Za-z_][A-Za-z0-9_]*)\b")
LOCAL_TUPLE_BIND_RE = re.compile(r"\blet\s+\(([^)]+)\)")
PARAM_BIND_RE = re.compile(r"\b([a-z_][A-Za-z0-9_]*)\s*[~?]?\s*:")
IMPORT_RE = re.compile(r'^\s*import\s+"([^"]+)"', re.M)


def top_level_blocks(stripped):
    """Yield `(start_line, text)` of each top-level statement with its body (brace and paren depth 0 between them)."""
    depth = 0
    paren = 0
    buf = []
    start = 1
    starter = re.compile(r"^(?:pub\s+)?(?:fn|let|enum|struct|type|import|test|extern|trait|impl)\b")
    for lineno, line in enumerate(stripped.splitlines(), 1):
        s = line.strip()
        if depth == 0 and paren == 0:
            if not s:
                continue
            if starter.match(s) and buf:
                yield start, "\n".join(buf)
                buf = []
            if not buf:
                start = lineno
        buf.append(line)
        for ch in line:
            if ch == "(":
                paren += 1
            elif ch == ")":
                paren = max(0, paren - 1)
            elif ch == "{":
                depth += 1
            elif ch == "}":
                depth = max(0, depth - 1)
    if buf:
        yield start, "\n".join(buf)


def ui_functions(root):
    """Every top-level function `desktop_ui/src` defines (tests left out), with the file it is in."""
    defined = {}
    for name, _rel, path in sources(UI_SRC, root=root):
        for m in TOP_FN_RE.finditer(read_stripped(path)):
            defined.setdefault(m.group(1), name)
    return defined


def ui_types(root):
    """The file of each type of `UI`, and of each `Type::method`."""
    defined = {}
    for name, _rel, path in sources(UI_SRC, root=root):
        text = read_stripped(path)
        for m in (*TOP_TYPE_RE.finditer(text), *TOP_METHOD_RE.finditer(text)):
            defined.setdefault(m.group(1), name)
    return defined


def direction_faults(root=ROOT):
    faults = []
    defined = ui_functions(root)
    types = ui_types(root)
    for name, rel, path in sources(UI_SRC, root=root):
        mine = layer_of(name)
        if mine not in ("atom", "molecule"):
            continue
        stripped = read_stripped(path)
        own = set(TOP_FN_RE.findall(stripped))
        for start, block in top_level_blocks(stripped):
            local = set(LOCAL_BIND_RE.findall(block)) | set(PARAM_BIND_RE.findall(block))
            for grp in LOCAL_TUPLE_BIND_RE.findall(block):
                local.update(re.findall(r"\b([a-z_][A-Za-z0-9_]*)\b", grp))
            def check_sym(sym, offset):
                if sym in own or sym in local or sym not in defined:
                    return
                theirs = layer_of(defined[sym])
                line = start + block[:offset].count("\n")
                if mine == "atom" and theirs != "atom":
                    faults.append(
                        f"[LAYER_ATOM_UP] {rel}:{line}: an atom calls {sym} (a {theirs}, {defined[sym]}); atoms call atoms alone"
                    )
                elif mine == "molecule" and theirs == "organism":
                    faults.append(
                        f"[LAYER_MOLECULE_UP] {rel}:{line}: a molecule calls {sym} (an organism, {defined[sym]}); molecules call atoms, layout and molecules"
                    )

            for m in CALL_RE.finditer(block):
                check_sym(m.group(1), m.start())
            for m in (*TYPE_USE_RE.finditer(block), *METHOD_USE_RE.finditer(block)):
                sym = m.group(1)
                theirs = layer_of(types.get(sym, name))
                if (mine == "atom" and theirs != "atom") or (mine == "molecule" and theirs == "organism"):
                    line = start + block[: m.start()].count("\n")
                    code = "LAYER_ATOM_UP" if mine == "atom" else "LAYER_MOLECULE_UP"
                    faults.append(f"[{code}] {rel}:{line}: {mine} code stands on `{sym}` (of a {theirs}, {types[sym]}); what it stands on is of its own layer or under it")
            for tag_name, tag_start, _tag_end, _attrs in iter_jsx_tags(block):
                if "::" in tag_name:
                    pkg_name, sym = tag_name.rsplit("::", 1)
                    if pkg_name != UI:
                        continue
                else:
                    sym = tag_name
                check_sym(sym, tag_start)
    for src_dir, pkg_label in ((TOKENS_SRC, TOKENS), (ICON_PACK_SRC, "desktop_icon_pack")):
        for _name, rel, path in sources(src_dir, root=root, include_tests=True):
            for m in IMPORT_RE.finditer(read_stripped(path, keep_strings=True)):
                if m.group(1) in COMPONENT_PACKAGES:
                    faults.append(f"[LAYER_TOKENS_UP] {rel}: `{pkg_label}` imports \"{m.group(1)}\"; lower layers read no component package")
    for _name, rel, path in sources(TOKENS_SRC, root=root):
        stripped = read_stripped(path)
        for m in STYLE.finditer(stripped):
            if m.group(0).startswith("0x") or m.group(0).startswith("Shadow::"):
                continue
            line = stripped[: m.start()].count("\n") + 1
            faults.append(f"[LAYER_TOKENS_PAINT] {rel}:{line}: `{TOKENS}` paints with `{m.group(0)}`; move painting into an atom of `{UI}`")
        for _tag, _ts, _te, attrs in iter_jsx_tags(stripped):
            for attr_name, _attr_val, attr_start in attrs:
                if attr_name in JSX_STYLE_ATTRS:
                    line = stripped[:attr_start].count("\n") + 1
                    faults.append(f"[LAYER_TOKENS_PAINT] {rel}:{line}: `{TOKENS}` paints via JSX `{attr_name}=`; move painting into an atom of `{UI}`")
    return faults


# --- Painting past atoms (baseline that only falls) -------------------------------------------------------------
def _jsx_attr_count(stripped, attr_set):
    total = 0
    for _tag, _ts, _te, attrs in iter_jsx_tags(stripped):
        for attr_name, _attr_val, _attr_start in attrs:
            if attr_name in attr_set:
                total += 1
    return total


def counts(root=ROOT):
    out = {}
    for name, rel, path in sources(UI_SRC, root=root):
        if is_atom(name):
            continue
        stripped = read_stripped(path)
        out[rel] = len(STYLE.findall(stripped)) + _jsx_attr_count(stripped, JSX_STYLE_ATTRS)
    for name, rel, path in sources(PAGES_SRC, root=root):
        stripped = read_stripped(path)
        out[rel] = (
            len(STYLE.findall(stripped))
            + len(LAYOUT.findall(stripped))
            + _jsx_attr_count(stripped, JSX_STYLE_ATTRS | JSX_LAYOUT_ATTRS)
        )
    return out


def known(root=ROOT):
    known_path = os.path.join(root, "scripts", "desktop_layers_known.txt")
    bars = {}
    if os.path.exists(known_path):
        for line in open(known_path, encoding="utf-8"):
            line = line.strip()
            if line and not line.startswith("#"):
                path, n = line.rsplit(" ", 1)
                bars[path] = int(n)
    return bars


def check_layers(root=ROOT, update=False):
    now = counts(root=root)
    bars = known(root=root)
    known_path = os.path.join(root, "scripts", "desktop_layers_known.txt")
    if update:
        with open(known_path, "w", encoding="utf-8") as f:
            f.write("# check_desktop_layers.py: what each desktop file still breaks of the layer rule; only falls\n")
            for path, n in sorted(now.items()):
                if n:
                    bar = bars.get(path, n) if bars else n
                    f.write(f"{path} {min(n, bar)}\n")
        return 0
    bad = []
    for path, n in sorted(now.items()):
        bar = bars.get(path, 0)
        if n > bar:
            bad.append(f"{path}: {n} styling/layout calls past the layer rule (known {bar})")
    lower = [f"{p}: {now.get(p, 0)} < known {b}" for p, b in sorted(bars.items()) if now.get(p, 0) < b]
    direction = direction_faults(root=root)
    for b in bad:
        print("check_layers: " + b)
    for l in lower:
        print("check_layers: better than known, lower its line: " + l)
    for d in direction:
        print("check_layers: " + d)
    total = sum(now.values())
    if bad or lower or direction:
        print(f"check_layers: FAILED ({len(bad)} over, {len(lower)} to lower, {len(direction)} against the direction)")
        return 1
    print(f"check_layers: passed ({total} known calls past atoms left to move, 0 against the direction)")
    return 0


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--update", action="store_true")
    parser.add_argument("--root", default=ROOT)
    args = parser.parse_args()
    return check_layers(root=os.path.abspath(args.root), update=args.update)


if __name__ == "__main__":
    sys.exit(main())
