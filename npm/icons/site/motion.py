"""Writes motion.wasm.gz: the engine's own motion, `animated_glyph_svg`, for the page to ask in any look.

The npm package draws still icons. What moves here is desktop_ui itself, built for the web. Whole, it would bring every
component along, so only what the motion calls is taken from the sources, declaration by declaration, into a package that
lasts as long as this runs. The drawings are left out: the page has them, and tells them.
Run it after an icon is added or taken away, or a drawing's gesture or the motion's code changes:

    . packages/playground/pion-env.sh && python3 npm/icons/site/motion.py
"""
import gzip
import hashlib
import os
from pathlib import Path
import re
import subprocess
import tempfile

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
REV = re.search(r'invar\.git", rev = "(\w{40})"', (ROOT / 'pion.toml').read_text())[1]
OURS = ['desktop_ui', 'desktop_tokens', 'desktop_icon_pack', 'invar_icons']
INVARS = ['icons', 'motion', 'color', 'paint']
FIRST = [('desktop_ui', 'animated_glyph_svg')] + [('desktop_tokens', n) for n in (
    'icon_motion', 'icon_duration', 'icon_period', 'icon_state_ms', 'icon_manners', 'IconManner', 'MotionFeel', 'icon_tail', 'icon_ray_seen')]
# What a drawing of Invar's own set never comes to, and what the page tells instead.
OTHERS = [f'{pack}_blob' for pack in ('phosphor', 'remix', 'lucide', 'tabler')]
LEFT = {('desktop_ui', 'lift'), ('icons', 'icon_shapes'), ('invar_icons', 'invar_blob'), ('invar_icons', 'invar_index')} | {('desktop_icon_pack', n) for n in OTHERS}
INSTEAD = {
    'icons': '''pub fn icon_shapes(_name : String, _size : Double, _ink : Int64, weight~ : IconWeight = IconWeight::Regular) -> Array[paint::Shape] {
  let _ = weight
  []
}''',
    'desktop_icon_pack': '\n\n'.join(f'fn {n}() -> String {{ "" }}' for n in OTHERS),
    'invar_icons': '''pub struct InvarTold { mut index : String; mut blob : String }

pub let invar_told : InvarTold = InvarTold::{ index: "", blob: "" }

fn invar_index() -> String { invar_told.index }

fn invar_blob() -> String { invar_told.blob }''',
}
START = re.compile(r'^(pub |fn |let |struct |enum |type |trait |impl |extern )')
NAME = re.compile(r'^(?:pub )?(?:priv )?(?:let|fn|struct|enum|type|extern "C" fn)\s+(?:mut )?(?:([A-Za-z_]\w*)::)?([A-Za-z_]\w*)')
VIEW = re.compile(r'\b(view|signals|ui|ui_context|headless|hostapi|player|text|pixels)::')


def declarations(path):
    """Each declaration of a file, with the comments and attributes above it."""
    above, now = [], None
    for line in path.read_text().splitlines():
        if START.match(line):
            now = above + [line]
            above = []
            yield now
        elif line.startswith(('///', '#')):
            above.append(line)
        elif line.startswith('test '):
            now = None
        elif now is not None and not line.startswith(('//', 'import')):
            now.append(line)


def read(sources):
    names, methods = {}, {}
    for package, folder in sources.items():
        for path in sorted(folder.glob('*.pion')):
            if path.name.endswith('_test.pion'):
                continue
            for lines in list(declarations(path)):
                called = NAME.match(next(l for l in lines if START.match(l)))
                if called:
                    code = '\n'.join(re.sub(r'"(?:[^"\\]|\\.)*"', '""', re.sub(r'//.*', '', l)) for l in lines)
                    if called[1]:
                        methods.setdefault((package, called[1]), []).append((called[2], '\n'.join(lines), code))
                    else:
                        names[package, called[2]] = ('\n'.join(lines), code)
    return names, methods


def closure(names, methods):
    """All that FIRST needs: a name that is named, and a method of a type that is there and called."""
    seen, taken, used, at = set(), [], {'tempo', 'feel', 'name', 'variant', 'give'}, 0

    def need(key):
        if key in names and key not in seen and key not in LEFT:
            seen.add(key)
            taken.append((key[0], key[1], *names[key]))

    for key in FIRST:
        need(key)
    while at < len(taken):
        while at < len(taken):
            package, _, _, code = taken[at]
            at += 1
            used |= set(re.findall(r'(?:\.|::)([a-z_]\w*)', code))
            for other, name in re.findall(r'\b([a-z_]+)::([A-Za-z_]\w*)', code):
                need((other, name))
            for name in sorted(set(re.findall(r'(?<![:.\w])([A-Za-z_]\w*)', code))):
                need((package, name))
        for key in sorted(seen & methods.keys()):
            for name, text, code in methods[key]:
                if name in used and (key, name) not in seen and not VIEW.search(code):
                    seen.add((key, name))
                    taken.append((key[0], name, text, code))
    if any(VIEW.search(code) for *_, code in taken):
        raise SystemExit('the motion now needs a view: ' + ', '.join(name for _, name, _, code in taken if VIEW.search(code)))
    return taken


def package(folder, name, code, deps, dmath):
    (folder / name / 'src').mkdir(parents=True)
    (folder / name / 'src/main.pion').write_text(code)
    said = [f'dmath = {dmath}' if d == 'dmath' else f'{d} = {{ path = "../{d}" }}' for d in deps]
    (folder / name / 'pion.toml').write_text(f'[package]\nname = "{name}"\nversion = "0.1.0"\nlicense = "MIT"\n\n[dependencies]\n' + '\n'.join(said) + '\n')


def main():
    # (Pion keeps the packages it was asked for, or, before that, the whole of it)
    kept = [Path.home() / f'.cache/pion/git/{way}/{REV}' for way in ('sparse', 'checkouts')]
    invar = Path(os.environ.get('INVAR_ROOT') or next((p for p in kept if p.is_dir()), kept[0])) / 'packages'
    sources = {n: ROOT / f'packages/{n}/src' for n in OURS} | {n: invar / n / 'src' for n in INVARS}
    dmath = re.search(r'^dmath = (.*)$', (invar / 'paint/pion.toml').read_text(), re.M)[1]
    taken = closure(*read(sources))
    catalog = (ROOT / 'packages/playground/src/icons_catalog.pion').read_text()
    line = catalog[catalog.index("///| An icon's motion on a line of time"):catalog.index("///| What an icon's motion is like")]
    with tempfile.TemporaryDirectory() as tmp:
        tmp = Path(tmp)
        for name in sources:
            code = '\n\n'.join([text for own, _, text, _ in taken if own == name] + [INSTEAD.get(name, '')])
            deps = [d for d in [*sources, 'dmath'] if d != name and re.search(rf'\b{d}::', code)]
            package(tmp, name, '\n'.join(f'import "{d}"' for d in deps) + '\n\n' + code + '\n', deps, dmath)
        package(tmp, 'site_motion', (HERE / 'motion.pion').read_text().replace('//@line@', line), ['desktop_tokens', 'desktop_ui', 'invar_icons'], dmath)
        out = tmp / 'motion.wasm'
        subprocess.run([os.environ.get('PIONC', 'pionc'), 'build', '--target', 'wasm32', '--wasm-plugin', '--release', '--no-provenance', '-o', str(out), '.'],
                       check=True, cwd=tmp / 'site_motion', stdin=subprocess.DEVNULL)
        wasm = out.read_bytes()
    packed = gzip.compress(wasm, 9, mtime=0)
    (HERE / 'motion.wasm.gz').write_bytes(packed)
    # The engine knows an icon by its number, and the page tells the drawings by number too: build.mjs holds the two alike.
    numbers = (ROOT / 'packages/invar_icons/src/data.pion').read_text().split('fn invar_index()')[0]
    (HERE / 'motion.numbers').write_text(hashlib.sha256(numbers.encode()).hexdigest() + '\n')
    print(f'{len(taken)} declarations, {len(wasm)} bytes, {len(packed)} packed')


if __name__ == '__main__':
    main()
