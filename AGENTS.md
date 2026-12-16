# Working in invar-mobile

Rules for anyone (person or agent) changing this repository. Keep them true in what you change.

## Before a commit

- `bash scripts/gates.sh` passes: format, check (native + `wasm32`, the tool packages too), one Invar revision in every
  manifest and lock, every test, no glass, hygiene, layers (README, "Gates").
- A visible change comes with its 3x pictures from `packages/mobile_shots`, before and after, same size and data.
- One component per file in `packages/mobile_ui/src/`, its tests beside it in `<file>_test.pion`, its pictures in `packages/mobile_shots/src/shots_<name>.pion`.

## Design rules (hard)

- Values come from `mobile_tokens`. A new size, color, radius or spring goes into tokens first, never as a local literal.
- One look on both platforms. `MobilePlatform` only changes hit size (44pt / 48dp), back behaviour and haptics.
- Solid floating surfaces with solid shadows. No glass, no blur pass, no `lg` / `glass` packages.
- No web idioms (CATALOG.md, "Never"): no select dropdowns, no in-place disclosure instead of a push, no bordered inputs or boxes in boxes, no hover or tooltips, no nested vertical scrolling, no checkbox instead of a confirmation, no hit target under 44pt / 48dp, no `·`-joined metadata, no full-width bars, rules or color strips.
- Text: HIG text styles only, weights 400 / 500 / 600 / 700, nothing under 12pt.
- Corners are concentric: inner radius = outer radius - inset.

## Motion rules (hard)

- Springs from `mobile_tokens` (damping ratio + response). Press feedback on down, not up.
- Gestures follow the finger 1:1 and keep the grab offset; release hands the velocity to the spring.
- Every animation is interruptible from its presented value.
- Every moving `NodeWay` goes through `mobile_tokens::moved_by_way`, so on-demand hosts are woken by it. `assert_host_driven_motion` tests this.
- At rest a screen draws zero frames. `assert_idle_quiet` tests this.
- Reduce Motion: things arrive at once or fade, never travel.

## Tests

Each component test covers, where it applies: sizes from CATALOG.md read from `t.drawn()` / `t.all(...)`; light and dark; `assert_mobile_native` on iOS (`platform=1`) and Android (`platform=2`); 320 / 390 / 430 widths with long English and Chinese text; Dynamic Type 1.3; host-driven motion, interruption and zero idle frames; Android back closing overlays.

## Code

- Pion-JSX components: first parameter `parent : view::View`, return `view::View`, `#render_thread`, `///|` doc comments.
- Read signals while building only through `untracked`; reactive reads live in `view::Live::By(...)` or `v.reacts(...)`.
- Anything pressable has a name (`headless::button`, or `.says(...)`).
- Non-public top-level names carry their file's prefix, so files in one package never clash.

## Publishing hygiene

No private paths, machine names, personal e-mail addresses or tokens in files or commit messages (`scripts/check_hygiene.py`). Example data uses invented names and `example.com`. Commits carry no generated-by or co-author trailers.
