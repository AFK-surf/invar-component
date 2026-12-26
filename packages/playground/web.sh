#!/usr/bin/env bash
# Builds the playground for the web: a private copy of the package with a wasm32 main (the host's settings, the
# clipboard, the address bar's hash and links out wired through storage.mjs), then Invar's own web build, its JS minified.
#   INVAR_ROOT=<the pinned invar checkout> bash packages/playground/web.sh [out_dir]
# PG_SITE_FACE=<address>: the site's own words, not the components it shows, in the typeface served there
# (`regular.woff2`, `medium.woff2`), whose files are not in this repository; unsaid, in Inter as everything else.
set -euo pipefail
cd "$(dirname "$0")/../.."
pkg=packages/playground
out="${1:-target/playground-web}"
: "${INVAR_ROOT:?Set INVAR_ROOT to the pinned Invar checkout}"
if [[ -n "${PG_SITE_FACE:-}" && ! "$PG_SITE_FACE" =~ ^https://[A-Za-z0-9./_-]+$ ]]; then
  echo "PG_SITE_FACE is not an https address: $PG_SITE_FACE" >&2
  exit 2
fi
stage=$(mktemp -d packages/playground-web.XXXXXXXX)
trap 'rm -rf "$stage"' EXIT
mkdir "$stage/src"
# (the web's host, of the Invar the playground pins)
sed -e '/^mobile_audit =/d' -e '/^hostapi = /{' -e p -e 's@^hostapi = @host_web = @' -e 's@packages/hostapi"@packages/host_web"@' -e '}' -e 's@^allow_deps = \["halt", @&"host_web", @' "$pkg/pion.toml" > "$stage/pion.toml"
cp "$pkg/pion.lock" "$stage/pion.lock" 2>/dev/null || true
cp -R "$pkg/fonts" "$stage/fonts"
# (the face the Colors page carries in itself)
mkdir -p "$stage/assets/faces"
cp "$pkg/assets/faces/geistmono.woff2" "$stage/assets/faces/"
for source in "$pkg"/src/*.pion; do
  case "${source##*/}" in
    bench.pion|shots.pion|*_test.pion) continue ;;
  esac
  cp "$source" "$stage/src/"
done
cat > "$stage/src/main.pion" <<'PION'
import "host_web"
import "hostapi"
import "ui"

extern "C" fn mb_web_playground_load() -> Ptr = "mb_web_playground_load"
extern "C" fn mb_web_playground_save(key : Ptr, n : Int64, line : Ptr, m : Int64) -> Unit = "mb_web_playground_save"
extern "C" fn mb_web_clipboard_copy(text : Ptr, n : Int64) -> Int = "mb_web_clipboard_copy"
extern "C" fn mb_web_playground_route() -> Ptr = "mb_web_playground_route"
extern "C" fn mb_web_playground_push(hash : Ptr, n : Int64) -> Unit = "mb_web_playground_push"
extern "C" fn mb_web_open_url(url : Ptr, n : Int64) -> Int = "mb_web_open_url"

///| The words of a C string the page made, freed here: `ptr` is one, and nobody else keeps it.
unsafe fn web_take(ptr : Ptr) -> String {
  unsafe {
    let s = cstr_to_str(ptr)
    ptr_free(ptr)
    s
  }
}

///|
fn main() -> Unit {
  host_web::install()
  let _ = hostapi::set_color_gamut(hostapi::ColorGamut::DisplayP3)
  // (each call below hands over a string's own bytes and their count, which the page copies before it returns)
  let data = unsafe { web_take(mb_web_playground_load()) }
  clip_hook.f = Some(fn(s : String) { let _ = unsafe { mb_web_clipboard_copy(str_data_ptr(s), s.length().to_int64()) } })
  url_hook.f = Some(fn(u : String) { let _ = unsafe { mb_web_open_url(str_data_ptr(u), u.length().to_int64()) } })
  ui::run("Invar UI", fn(root) {
    let st = Playground(root, initial=data, save=fn(key, line) {
      unsafe { mb_web_playground_save(str_data_ptr(key), key.length().to_int64(), str_data_ptr(line), line.length().to_int64()) }
    }, routed=fn(hash) { unsafe { mb_web_playground_push(str_data_ptr(hash), hash.length().to_int64()) } })
    // (Back and Forward: the hash the page was told, read as a frame begins)
    let _ = ui::on_before_frame(fn() {
      let r = unsafe { web_take(mb_web_playground_route()) }
      if r != "" {
        st.follow_route(r, fn(id) { entry_of(id) is Some(_) })
      }
    })
  })
}
PION
if [ -n "${PG_SITE_FACE:-}" ]; then
  # (asked for as the page starts, before a word is set; the library's own font beside it, for the components shown)
  cp packages/desktop_tokens/fonts/InterVariable.ttf "$stage/fonts/"
  python3 - "$stage/src/main.pion" "${PG_SITE_FACE%/}" <<'PYTHON'
import sys
from pathlib import Path
main, face = Path(sys.argv[1]), sys.argv[2]
anchor = '  ui::run("Invar UI"'
source = main.read_text()
if source.count(anchor) != 1:
    raise SystemExit("The web main opens its window otherwise now. Say where the site's face is asked for.")
source = source.replace(anchor, f'  site_face_from("{face}/regular.woff2", "{face}/medium.woff2", web_inter_bytes.to_bytes())\n{anchor}')
main.write_text(source + '\n///|\nlet web_inter_bytes : ImmBytes = include_bytes("../fonts/InterVariable.ttf")\n')
PYTHON
fi
mkdir -p "$stage/tools/scripts" "$stage/tools/web"
cp "$INVAR_ROOT/scripts/invar" "$stage/tools/scripts/"
cp "$INVAR_ROOT"/web/{host.js,host_webgpu.js,pion_host_bridge.mjs,pion_wasm_rt_web.min.mjs,inter.woff2,index.html} "$stage/tools/web/"
chmod -R u+w "$stage/tools"
python3 - "$stage/tools/web/pion_host_bridge.mjs" "$pkg/storage.mjs" <<'PYTHON'
import sys
from pathlib import Path
bridge, extension = map(Path, sys.argv[1:])
anchor = "Object.assign(rt.imports.pion_rt, bridge);"
source = bridge.read_text()
if source.count(anchor) != 1:
    raise SystemExit("Invar Web bridge changed. Check the pinned revision.")
ext = extension.read_text()
# (the CommonJS export is for the Node tests only)
ext = ext[: ext.index("if (typeof module !== \"undefined\"")]
bridge.write_text(source.replace(anchor, anchor + "\n  attachPlaygroundStorage(rt);") + "\n" + ext)
PYTHON
python3 - "$stage/tools/web/host.js" <<'PYTHON'
import sys
from pathlib import Path
host = Path(sys.argv[1])
src = host.read_text()
old = """    h264Asked.then(() => {
      known = true;
      H.requestFrame();
    });"""
new = """    known = true;
    H.requestFrame();
    h264Asked.then(() => {});"""
if src.count(old) == 1:
    src = src.replace(old, new, 1)
host.write_text(src)
PYTHON
# Ensure Binaryen wasm-opt is available on PATH (auto-fetch darwin-arm64 release into $HOME/.cache/binaryen)
if ! command -v wasm-opt >/dev/null 2>&1; then
  BIN_CACHE="${HOME}/.cache/binaryen"
  if [ ! -x "${BIN_CACHE}/bin/wasm-opt" ] && [ "$(uname -s)" = "Darwin" ] && [ "$(uname -m)" = "arm64" ]; then
    mkdir -p "${BIN_CACHE}"
    BVER="version_123"
    curl -fsSL "https://github.com/WebAssembly/binaryen/releases/download/${BVER}/binaryen-${BVER}-arm64-macos.tar.gz" \
      | tar -xz -C "${BIN_CACHE}" --strip-components=1 || true
  fi
  if [ -x "${BIN_CACHE}/bin/wasm-opt" ]; then
    export PATH="${BIN_CACHE}/bin:${PATH}"
  fi
fi
minify_args=()
if [ "${INVAR_WEB_JS_MINIFY:-1}" != "0" ]; then
  minify_args=(--minify-js)
fi
python3 "$stage/tools/scripts/invar" web build --pkg "$PWD/$stage" --out "$out" --title "Invar UI" "${minify_args[@]}" --opt --json
# (the wasm sets its words in the Inter it carries: the build's font file is not served)
rm -f "$out/inter.woff2" "$out/inter.woff2.gz" "$out/inter.woff2.br"
# (the demos' photos: each asked for as it is first drawn, none ahead)
mkdir -p "$out/photos"
cp "$pkg/assets/photos/"*.jpg "$out/photos/"
# (the demos' clip, its first frame and their sound: asked for as a player opens them)
mkdir -p "$out/media"
cp "$pkg/assets/media/"*.{mp4,m4a,jpg} "$out/media/"
# (the faces the home page sets its looks in: each asked for as its look is likely next)
mkdir -p "$out/faces"
cp "$pkg/assets/faces/"*.woff2 "$out/faces/"
cp "$pkg/assets/os-x-panther-aqua.jpg" "$out/os-x-panther-aqua.jpg"
if [ -d "$pkg/assets/brands" ]; then
  mkdir -p "$out/brands"
  cp "$pkg/assets/brands/"*.png "$out/brands/"
fi
ls -la "$out"
