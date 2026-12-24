"""Generate per-icon data and React entry points from the same rails as desktop_ui."""
import argparse
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "packages/invar_icons/src"
OUT = ROOT / "npm/icons/src"


def component(name):
    if not re.fullmatch("[a-z0-9]+(?:-[a-z0-9]+)*", name):
        raise ValueError(name)
    value = "".join(part.capitalize() for part in name.split("-"))
    return "Icon" + value if value[0].isdigit() else value


def literal(source, name, kind):
    """Decode the single literal in a Pion accessor, allowing layout changes."""
    result = r"Array\s*\[\s*(?:String|Int)\s*\]" if kind is list else "String"
    pattern = (rf"(?m)^\s*(?:pub\s+)?fn\s+{name}\s*\(\s*\)\s*->\s*{result}"
               r"\s*\{\s*(.*?)\s*\}\s*$")
    match = re.search(pattern, source, re.S)
    if not match:
        raise ValueError(f"{name}: expected a {kind.__name__} accessor")
    body = match[1].replace(r"\u{40}", "@")
    if kind is list:
        body = re.sub(r",\s*\]$", "]", body)
    try:
        value = json.loads(body)
    except json.JSONDecodeError as exc:
        raise ValueError(f"{name}: expected one Pion literal ({exc})") from exc
    if not isinstance(value, kind):
        raise ValueError(f"{name}: expected {kind.__name__}")
    return value


def check_contract():
    pion = (ROOT / "packages/desktop_ui/src/glyph_svg_test.pion").read_text()
    js = (ROOT / "npm/icons/test/parity.mjs").read_text()
    variant = (ROOT / "packages/desktop_tokens/src/icon_variant.pion").read_text()

    def capture(source, pattern):
        match = re.search(pattern, source)
        if not match:
            raise ValueError(f"missing SVG contract field: {pattern}")
        return match[1]

    def same(key, a, b):
        if a != b:
            raise ValueError(f"SVG contract mismatch for {key}: {a} != {b}")

    motion = (ROOT / "packages/desktop_tokens/src/icon_motion.pion").read_text()
    svg = (ROOT / "npm/icons/src/svg.ts").read_text()
    names = capture(motion, r'fn icon_spins\([^)]*\)\s*-> Bool\s*\{\s*match name\s*\{\s*([^=]+)=>\s*true\s*_\s*=>\s*false')
    same("icon_spins", [json.loads(name) for name in names.split("|")],
         json.loads(capture(svg, r"const spinning = new Set\((\[[^]]+\])\)")))
    same("digest", capture(pion, r"hash\s*==\s*0x([\da-f]{16})L"),
         capture(js, r'digest\s*=\s*"([\da-f]{16})"'))
    for key in ("stress", "matrix"):
        pattern = rf'{key}\s*=\s*"([^"]+)"'
        same(key, capture(pion, pattern), capture(js, pattern))
    for key in ("sizes", "manners", "corner", "stroke", "fill", "stance"):
        if key == "sizes":
            native = json.loads(capture(pion, r"let sizes\s*=\s*(\[[^]]+\])"))
        else:
            values = (capture(variant, r"let icon_manners[^=]*=\s*\[([^]]+)\]")
                      if key == "manners" else
                      capture(pion, rf"for {key} in\s*\[([^]]+)\]"))
            native = [part.split("::")[-1].strip().lower().replace("r0", "r0-")
                      for part in values.rstrip().rstrip(",").split(",")]
            if key == "stroke":
                native = [float(v[1:].replace("_", ".")) for v in native]
        pattern = rf"const {key}\s*(?:=|of)\s*(\[[^]]+\])"
        same(key, native, json.loads(capture(js, pattern)))


def generate():
    data = (SOURCE / "data.pion").read_text()
    listing = (SOURCE / "list.pion").read_text()
    pack = (ROOT / "packages/desktop_icon_pack/src/pack.pion").read_text()

    def array(key):
        return literal(listing, f"invar_{key}", list)

    def string(key):
        return literal(data, f"invar_{key}", str)

    # style_id looks up shared names before falling back to invar_id.
    lookup = re.search(r"(?ms)^pub fn invar_id\s*\([^)]*\)\s*->\s*Int\s*\{(.*?)^\}", data)
    if not lookup:
        raise ValueError("missing invar_id lookup")
    ids = dict(re.findall(r'"([a-z0-9-]+)"\s*=>\s*(\d+)', lookup[1]))
    shared_names = literal(pack, "pack_names", list)
    if not shared_names:
        raise ValueError("missing shared icon names")
    for index, name in enumerate(shared_names):
        if ids.get(name) != str(index):
            raise ValueError(f"shared id mismatch for {name}")
        ids[name] = str(index)
    blob, index = string("blob"), string("index")
    slots = {}
    for name, value in ids.items():
        i = int(value) * 4
        a, b, c, flags = (ord(x) - 35 for x in index[i:i + 4])
        pos = ((flags // 2 * 89 + a) * 89 + b) * 89 + c - 1
        if not 0 <= pos < len(blob):
            raise ValueError(name)
        slots[name] = pos, bool(flags % 2)
    starts = sorted({pos for pos, _ in slots.values()})
    ends = dict(zip(starts, starts[1:] + [len(blob)]))

    def record(name):
        pos, solid = slots[name]
        return dict(rail=blob[pos:ends[pos]], solid=solid)

    names = array("names")
    if set(names) != set(ids):
        raise ValueError("catalog and drawing ids disagree")
    for name in names:
        if name.endswith("-filled") and name[:-7] not in ids:
            raise ValueError(f"orphan filled drawing: {name}")
    public = [i for i, n in enumerate(names) if not n.endswith("-filled")]
    exports = {}
    for i in public:
        name = names[i]
        symbol = component(name)
        if not re.fullmatch("[A-Z][a-zA-Z0-9]*", symbol) or symbol in exports:
            raise ValueError(f"invalid or duplicate export {symbol}")
        icon = dict(name=name, **record(name))
        if name + "-filled" in ids:
            icon["filled"] = record(name + "-filled")
        yield f"generated/data/{name}.ts", (
            'import type { IconData } from "../../svg.js";\n'
            f'export const icon: IconData = {json.dumps(icon)};\n')
        yield f"icons/{name}.ts", (
            'import { createIcon, type IconComponent } from "../react.js";\n'
            f'import {{ icon }} from "../generated/data/{name}.js";\n'
            'export { icon };\n'
            f'export const {symbol}: IconComponent = /* @__PURE__ */ createIcon(icon);\n')
        yield f"vue/{name}.ts", (
            'import { createVueIcon, type VueIconComponent } from "../vue.js";\n'
            f'import {{ icon }} from "../generated/data/{name}.js";\n'
            'export { icon };\n'
            f'export const {symbol}: VueIconComponent = /* @__PURE__ */ createVueIcon(icon);\n')
        exports[symbol] = name
    yield "generated/index.ts", (
        'export type { IconProps, IconComponent } from "../react.js";\n'
        'export type { Variant, IconOptions, IconData, IconPath, IconRenderResult } from "../svg.js";\n' +
        "".join(f'export {{ {sym} }} from "../icons/{name}.js";\n'
                for sym, name in exports.items()))
    yield "generated/vue-index.ts", (
        'export { createVueIcon, type VueIconProps, type VueIconComponent } from "../vue.js";\n'
        'export type { Variant, IconOptions, IconData, IconPath, IconRenderResult } from "../svg.js";\n' +
        "".join(f'export {{ {sym} }} from "../vue/{name}.js";\n'
                for sym, name in exports.items()))
    words, groups = array("words"), array("group_of")
    catalog = dict(iconNames=list(exports.values()), iconGroups=array("groups"),
                   iconCovers=array("covers"), iconGroupOf=[groups[i] for i in public],
                   iconWords=[words[i] for i in public])
    yield "generated/catalog.ts", "".join(
        f"export const {key} = {json.dumps(values)};\n" for key, values in catalog.items())


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    check = parser.parse_args().check
    if check:
        check_contract()
    expected = {OUT / path: content for path, content in generate()}
    for path, content in expected.items():
        if path.exists() and path.read_text() == content:
            continue
        if check:
            raise SystemExit(f"missing or stale: {path}")
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(content)
    for folder in ("icons", "vue", "generated"):
        for path in (OUT / folder).rglob("*.ts"):
            if path not in expected:
                if check:
                    raise SystemExit(f"obsolete: {path}")
                path.unlink()


if __name__ == "__main__":
    main()
