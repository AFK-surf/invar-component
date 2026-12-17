# invar-mobile

Native-feeling mobile components for [Invar](https://github.com/AFK-surf/invar), for iOS and Android.

One visual language on both platforms: solid floating surfaces (or, switched to by a subtree, iOS 27's liquid glass for the chrome that floats over what scrolls under it), Inter at HIG text styles, critically damped springs, 1:1 gestures, no web idioms. Platform only changes hit size (44pt / 48dp), back behaviour and haptics.

## Packages

| Package | What it holds |
|---|---|
| `packages/mobile_tokens` | Theme (light / dark), text styles, radii, shadows, spacing, `group_x`, hit sizes, safe area and `foot_of`, springs and tweens, haptics, `moved_by_way` / `go_way`, and each component's own sizes |
| `packages/mobile_ui` | The 149 components, in layers: atoms (`a_*.pion`, `text.pion`) the only ones that paint, molecules (`m_*.pion`), screen layout, and organisms. [CATALOG.md](CATALOG.md) lists every one by Apple HIG category with its measures and motion |
| `packages/mobile_icon_pack` | The icon pack `mobile_ui` looks a glyph up in first: open (draws nothing) as committed; Central Icons in AFK's own builds (below) |
| `packages/mobile_audit` | Test assertions: `assert_mobile_native`, `assert_idle_quiet`, `assert_host_driven_motion`, `assert_lands_near`; budgets `assert_node_budget`, `assert_inst_budget`, `assert_motion_composited`, `motion_dirty` |
| `packages/mobile_pages` | Complete example screens built only from public components, with their tests: `ShowcaseApp` (five tabs of a real product reaching every component, `scripts/check_showcase.py` holding it to all of them), `AssistantHome`, `IssuesApp` (tabs, a pushed issue, a customize sheet), `IssueDetail`, `SettingsPage`, `AgendaPage`, `PrintOrders` / `PrintOrder`, `TravelPage` |
| `packages/mobile_shots` | Off-screen 3x pictures of every component and page (native renderer; not a workspace member) |
| `packages/mobile_films` | Motion films: gesture scripts played frame by frame and recorded at 3x, 120fps, as H.264 with a JSON of the frames (native renderer; not a workspace member) |
| `packages/mobile_bench` | Frame-by-frame performance of every component and page as an on-demand 120 Hz host draws them, written as JSON, with `report.py` for tables (native renderer; not a workspace member) |

See [CATALOG.md](CATALOG.md) for every component on one page, and [RECIPES.md](RECIPES.md) for common screens put
together from them. Coming from 0.1? [MIGRATION.md](MIGRATION.md) lists what changed and what to rewrite.

## Use

Add the packages you need to your `pion.toml`, pinned to a commit:

```toml
[dependencies]
mobile_tokens = { git = "https://github.com/AFK-surf/invar-mobile.git", rev = "<sha>", subdir = "packages/mobile_tokens" }
mobile_ui = { git = "https://github.com/AFK-surf/invar-mobile.git", rev = "<sha>", subdir = "packages/mobile_ui" }
```

Every component follows the Pion-JSX protocol: first argument `parent : view::View`, returns `view::View`, content through `children~`.

## Icons

Glyphs are Invar's MIT icons and the library's own (`mobile_ui::glyph_shapes`), each with its filled counterpart where a
chosen tab or toggle draws one. AFK's own builds can draw Central Icons (Iconists) instead, outlined and filled in pairs:

```sh
INVAR_MOBILE_ICONS=central bash scripts/deps_icons.sh   # Central Icons into packages/mobile_icon_pack
bash scripts/deps_icons.sh                              # back to the open pack, as committed
```

Central Icons are licensed to AFK's products and must not be handed on, so they are never committed: the central mode
fetches the pinned npm packages into `deps/` (gitignored), generates (and formats with `$PIONC`) only the names in `scripts/icon_map.txt` over
`packages/mobile_icon_pack/src/pack.pion` and marks that file skip-worktree; `scripts/check_hygiene.py` fails an index
or commit whose pack is not the open one. `mobile_ui::glyph_pack()` says which pack is drawing.

## Toolchain

The workspace is pinned to one Invar revision (see `pion.toml`) and one Pion compiler build. Fetch the prebuilt compiler and point the build at it:

```sh
export PION_SHA=7f48b0a8e9f928e2113240dda13ac2cf67b6d0f1   # the build CI uses, see .github/workflows/ci.yml
scripts/ci-fetch-pion-prebuilt.sh darwin-arm64 "$HOME/.cache/pion-toolchain"   # or linux-x86_64
export PIONC="$HOME/.cache/pion-toolchain/pionc" PION_QBE="$HOME/.cache/pion-toolchain/qbe" \
  PION_RT_LIB="$HOME/.cache/pion-toolchain/libpionrt.a"
```

## Gates

```sh
bash scripts/gates.sh
```

In order, each step failing the run:

1. `pionc fmt --check`.
2. `pionc check` of the workspace, then `pionc check --target wasm32` of `mobile_tokens`, `mobile_ui`, `mobile_audit`
   and `mobile_pages`.
3. `pionc check` of the tool packages, which are not workspace members: `packages/mobile_shots` and
   `packages/mobile_bench` natively, `packages/mobile_films` natively and for `wasm32` (type-checked only; they are
   run by hand, below).
4. `scripts/check_invar_rev.py`: every `pion.toml` (the root's and each package's) and every `pion.lock` (the root's
   and those of the tool packages, which lock Invar themselves) pins Invar at the one revision the root `pion.toml`
   names. Raise the pin in all of them together.
5. `pionc test`: every test passes, none skipped. Each compiler step also holds the root `pion.toml` to one pinned
   Invar revision.
6. Glass in one place: `Glass::` and `.glass(` only in `packages/mobile_ui/src/a_liquid_glass.pion` (the liquid glass
   material's one atom), and no `import "lg"` or `import "glass"` under `packages/`.
7. `scripts/check_hygiene.py`: no private paths, machine names, personal e-mail addresses or tokens in tracked files
   or commit messages, and the icon pack staged and committed is the open one.
8. `scripts/check_layers.py`: only atoms paint. Atoms (`a_*.pion`, `base.pion`, `text.pion`) may call `view`'s styling
   API; molecules and organisms only lay out and move; pages use public components only (no styling or layout calls);
   no raw colour literal outside tokens and atoms. What a file still breaks is counted in `scripts/layers_known.txt`
   and may only fall (`python3 scripts/check_layers.py --update` lowers the counts, never raises one).

CI runs the script in full on Linux and `bash scripts/gates.sh --native-only` on macOS: only what can differ by machine,
the native checks of steps 2 and 3 and the tests of step 5 (the format, `wasm32` and script gates are the same on every
machine). Rendering pictures and films and running the bench need the Metal host, so the gates only type-check those
three programs.

## Pictures

`packages/mobile_shots` renders each component and page at 3x (393 x 852 points) in light and dark, iOS and Android, plus 320 and 430 point widths:

```sh
$PIONC build packages/mobile_shots
MOBILE_SHOTS_OUT=shots_out MOBILE_SHOTS_ONLY=sheet ./mobile_shots-*   # leave MOBILE_SHOTS_ONLY unset for all
```

`MOBILE_SHOTS_ONLY` takes one name (the list in `packages/mobile_shots/src/main.pion`):

- tokens and atoms: `tokens`, `a_surface`, `a_separator`, `a_badge`, `a_avatar`, `a_accessory`, `a_status`,
  `a_status_ring`, `a_progress`, `a_grabber`, `a_pressable`, `a_textforms`, `a_thumbnail`, `a_trend_line`,
  `a_month_bars`;
- molecules: `m_row`, `m_section`, `m_tag`, `m_activity`, `m_banner`, `m_field`, `m_choice`, `m_stepper`, `m_slider`,
  `m_message`, `m_value_mark`, `m_photo_stack`, `m_media_strip`, `m_media_strip_data`, `m_timeline`, `m_metric`,
  `m_metric_selector`, `m_share_rows`, `m_avatar_stack`;
- screen layout: `screen`, `screen_layer`, `foot_bar`, `scroll_column`, `spacer`, `page_inset`, `sheet_groups`;
- organisms: `button`, `icon_button`, `navbar`, `tabbar`, `chips`, `list`, `menu`, `sheet`, `date_sheet`, `composer`,
  `search`, `amount_field`, `toggle`, `toast`, `empty`, `action_strip`, `agenda_row`, `time_span`;
- the example pages and perf probes: `pages`, `travel`, `prints`, `trend_perf`, `bars_perf`;
- the liquid glass material beside the solid one (`liquid_glass`: `liquid_glass-<scene>-<solid|glass>-<light|dark>`,
  over a page of colour bands and stripes: the bars at rest, the tab lens held and dragged, a sheet's head, a slider's
  and a switch's knob held, a popover).

Rendering needs the Metal host (macOS).

## Films

`packages/mobile_films` plays a gesture script (finger down, move, up, flick, system Back) on a phone frame by frame,
as an on-demand host draws it, and records it offscreen at 3x (390 x 844 points), 120fps, into an H.264 mp4 with a
`.json` beside it (frames, gesture events per frame, which frames changed):

```sh
$PIONC build packages/mobile_films
MOBILE_FILMS_OUT=films_out MOBILE_FILMS_ONLY=sheet MOBILE_FILMS_LOOKS=all ./mobile_films-*
```

`MOBILE_FILMS_LOOKS` is `light` (default), `dark`, `light-android`, `dark-android`, comma separated, or `all`; each
look is written as `<film>-<look>.mp4`. `MOBILE_FILMS_ONLY` takes one name (the list in
`packages/mobile_films/src/main.pion`): `button`, `sheet`, `segmented`, `chips`, `tabbar`, `press_button`,
`press_icon`, `press_toggle`, `press_list`, `menu`, `dialog`, `toast`, `press2_tabbar`, `press2_search`,
`press2_composer`, `press2_loading`, `pages`, `mfocus_search`, `mfocus_textfield`, `mfocus_composer`, `nav`,
`nav_swipe`, `nav_back`, `back_chain`, `mlist_reorder`, `mlist_slider`, `mlist_stepper`, `mlist_checkbox`, the
example pages' gestures `mpage_edge`, `mpage_sheet`, `mpage_reorder`, `mpage_segmented`, `mpage_pull`, `mpage_hold`,
`mpage_push`, `mpage_toast`, and `amount_field`, `m_strip_drags`, `m_strip_fling`, `m_strip_push`, `date_sheet`,
`date_sheet_presets_zh`, `m_timeline`, `prints`, `action_strip`, `action_strip_reflow`, `metric_selector`,
`metric_empty`, `month_bars`, `time_span`. A new film is a `films_<name>.pion` calling `film_looks(dir, name, body, script)`,
registered in `main.pion`. Recording needs the Metal host (macOS).

## Performance

`packages/mobile_bench` opens each scenario (a component at rest and in its interactions, each example page) in a Tester
with the machine's text, walks 120 Hz display frames as an on-demand host does, and writes every frame drawn (nodes laid
out, instances, build / layout / paint time on the render thread's CPU clock, share of the screen drawn again, offscreen
GPU time) and the caches' counts as JSON:

```sh
$PIONC build packages/mobile_bench
MOBILE_BENCH_OUT=bench.json MOBILE_BENCH_ONLY=sheet ./mobile_bench-*   # leave MOBILE_BENCH_ONLY unset for all
python3 packages/mobile_bench/report.py bench.json --compare baseline.json > report.md
```

`MOBILE_BENCH_LIST=1` lists the scenarios; the head of `packages/mobile_bench/src/main.pion` lists every setting:

- `MOBILE_BENCH_ONLY=a,b`: the scenarios whose name holds one of the parts; with `MOBILE_BENCH_EXACT=1` each part is a
  whole name (`reorder` alone, not `reorder_edge` too).
- `MOBILE_BENCH_ANDROID=1`, `MOBILE_BENCH_DARK=1`: Android's system, the dark look.
- `MOBILE_BENCH_RUNS=n`: each scenario run `n` times (default 5).
- `MOBILE_BENCH_CLOCK=wall`: time by the wall clock instead of the render thread's CPU clock.
- `MOBILE_BENCH_TEXT=fake`: the Tester's made-up text metrics (what a unit test sees) instead of the machine's.
- `MOBILE_BENCH_AHEAD=0`: every glyph rasterised in paint, as the Tester's own host does, instead of ahead of the
  frame off the render thread as the native host (and a phone) does.
- `MOBILE_BENCH_GPU=0`: no offscreen GPU time per frame.

The frames are the Tester's simulated 120 Hz clock, not a display's: a scenario's length over 8.33ms is how many
periods it spans, waits at rest included, not how many frames a screen showed. The JSON's head says what was measured:
`glyphs_ahead` is whether glyphs were in fact drawn ahead (what the host said once the text was in place; `false` with
the fake text or `MOBILE_BENCH_AHEAD=0`), `glyphs_ahead_asked` what the settings asked for. Scenarios that measure a
page scrolling check that it did; when a check fails, the JSON is still written, the failure is printed as
`CHECK FAILED`, and the program exits with code 3: that scenario's numbers measure nothing and must not be compared.
`--compare` is optional; without it the report shows this run alone.

`MOBILE_BENCH_FRAMES=all` adds, per phase, every run's frames (`runs_frames`: one row of numbers a frame, its columns
named once in the head's `frame_cols`), counts (`runs_counts`) and length (`runs_ms`), and every run's fingers and keys
(`touches_runs`); left unset, the JSON keeps the first run's frames alone and the first run's fingers. A comparison
of two builds sums its totals (CPU, wakes, area drawn again, nodes laid out) from these raw frames, one value a
process, never a median times a count:

```sh
$PIONC build packages/mobile_bench
# one scenario a process, every run's raw frames; repeat per build and round, alternating the two builds
MOBILE_BENCH_ONLY=page_detail MOBILE_BENCH_EXACT=1 MOBILE_BENCH_RUNS=5 MOBILE_BENCH_FRAMES=all \
  MOBILE_BENCH_OUT=r00_page_detail.json ./mobile_bench-* < /dev/null
MOBILE_BENCH_LIST=1 ./mobile_bench-*        # every scenario, the self-tests left out
MOBILE_BENCH_ONLY=e2e_consumer MOBILE_BENCH_EXACT=1 ./mobile_bench-*   # end-to-end multi-component consumer flow
MOBILE_BENCH_ONLY=selftest_missing_marker ./mobile_bench-*; echo $?   # the self-test: must print CHECK FAILED and exit 3
MOBILE_BENCH_ONLY=selftest_e2e_no_push ./mobile_bench-*; echo $?      # negative e2e self-test: must fail when nav push does not happen
```

- `e2e_consumer`: multi-component consumer journey across tabs, navigation push/pop, sheet and list interactions, verifying real end-to-end navigation and frame budgets (`packages/mobile_bench/src/scenes_e2e.pion`).
- `selftest_e2e_no_push`: negative self-test that omits the expected navigation push and must fail with `CHECK FAILED` (exit 3) to prove the e2e check catches silent no-op navigation.

- `MOBILE_BENCH_FRAMES=all`: every run's frames, counts and fingers, as above (default: the light output).
- `MOBILE_BENCH_WORDS=1`: the words the screen reader is told as each scenario opens, with their y, on the log (to choose
  a scroll check's marker).
- Scenarios named `selftest_…` are made to fail their checks: they are not listed by `MOBILE_BENCH_LIST=1` and do not
  run unless named whole in `MOBILE_BENCH_ONLY`.

A scenario's own height is in its JSON (`h`; `page_settings_scroll` is 560pt), the offscreen GPU's target in
`gpu_target` (393×852 always); the head's `h_default` is the phone the others open at.

## License

MIT, see [LICENSE](LICENSE).

`mobile_ui` carries a subset of the Barlow font (its figures and an amount's signs, SemiBold and Bold) for large figures
(`AmountDisplay`, `NumberPad`): Copyright 2017 The Barlow Project Authors, under the SIL Open Font License 1.1, see
[packages/mobile_ui/fonts/OFL-Barlow.txt](packages/mobile_ui/fonts/OFL-Barlow.txt).

`mobile_tokens` carries a subset of the Inter font (Latin, punctuation and currency signs, Regular, Medium, SemiBold
and Bold, its single-storey `a` and open figures made its own; `scripts/subset_inter.py`), the face every word is set
in: Copyright 2016 The Inter Project Authors, under the SIL Open Font License 1.1, see
[packages/mobile_tokens/fonts/OFL-Inter.txt](packages/mobile_tokens/fonts/OFL-Inter.txt).
