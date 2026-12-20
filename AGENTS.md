# Working in invar-component

Rules for anyone (person or agent) changing this repository. Keep them true in what you change. Desktop components for
[Invar](https://github.com/AFK-surf/invar), in pure Pion.

## Before a commit

- `bash scripts/gates.sh` passes: format, check (native and `wasm32`), every test, glass in one place, painting only
  in atoms, tokens never reaching up, hygiene.
- One component per file, its tests beside it in `<file>_test.pion`, in the same commit as the component.
- A visible change comes with same-size, same-data before and after pictures (Invar's offscreen renderer, never a
  browser or simulator screenshot).

## Architecture: four layers, one direction

| Layer | Where | May |
|---|---|---|
| Tokens | `packages/desktop_tokens` | Hold every value: theme, suite preset, type, spacing, radius, shadows, springs, material, optical shifts, each component's own measures. No `view` node is built here. |
| Atoms | `packages/desktop_ui/src/a_*.pion`, `text.pion`, `base.pion` | The only files that paint: a ground, an ink, a radius, an edge, a shadow, a tint, glass. |
| Molecules | `packages/desktop_ui/src/m_*.pion` | Lay atoms out and drive their motion; never paint. |
| Organisms and pages | `packages/desktop_ui/src/*.pion` past the above, `packages/desktop_pages` | Compose molecules; pages use public components only. |

- Dependencies only point down: tokens import no `desktop_ui`; atoms read tokens; nothing imports Invar's `lg` or `glass`.
- `packages/desktop_icon_pack` holds the four open-source glyph packs (Lucide ISC, Tabler MIT, Phosphor MIT, Remix
  Icon 4.8.0 Apache-2.0) and precomputed mathematical optical offsets (`icon_pack`, `pack_shapes_in`,
  `optical_offset_in`). See `THIRD_PARTY_NOTICES.md`.

## Tokens: zero hard-coded values

- A size, colour, radius, gap, shadow or spring goes into `desktop_tokens` first, never as a literal in `desktop_ui`.
- One ladder per measure, said by name:
  - type `TextStyle`: Caption 11, Footnote 12, Body 13, Callout 14, Headline 16, Title3 18, Title2 20, Title1 24, in
    Inter Variable, each at its own tracking (`TextStyle::tracking`); weights `w_regular` / `w_medium` / `w_semibold` /
    `w_bold`; nothing under 11pt.
  - spacing `Spacing` (18 steps, `0` … `160`, every even step to `12`) or `sp_*`.
  - corners `Radius` (`0/2/4/6/8/10/12/16/20/9999`) by role `r_xs` … `r_dialog` (a menu, a dropdown, a popover
    `menu_r` / `float_r`, `r_ml` 10), concentric inside (`concentric`,
    `Radius::inner`); never a radius written as a number.
  - glyphs `g_12` … `g_24`, stroked `glyph_stroke` (1.5pt) at every size; controls `ctl_xs` … `ctl_xl` (24 … 40).
- Colour: at least 95% neutral grey (a `BaseColor` only whispers a tint), the main call to action in ink (`cta`:
  `#0D0D0D` light, `#F5F5F5` dark), one accent (`#0285FF` / `#3D9BFF` by default). A floating surface is solid with a
  hairline (`hair_w`) and a soft shadow; in dark each floating step is lighter. A flat fill never takes its holder's
  colour (`surface_fill_on`, `fill_ladder`). Colours are mixed premultiplied (`lerp_color`).

## The suite preset is the one source of a look

- `SuitePreset` (`desktop_tokens/src/preset.pion`) says style, base, accent, chart, heading and body faces, icon style,
  material and dark. It is written as a 7-character code (`encode` / `decode`) and as Pion (`to_pion`). Nothing else
  in the repository defines a preset, a code or a style table: the playground and the create page read this one.
- A subtree takes it through `provide_theme_by` / `provide_material_by` (`provide_suite` for both). A style moves every
  corner and gap along its ladder (`Theme::corner`, `Theme::gap`), never off it.
- Switching colours, corners, hairlines, shadows or the material lays nothing out (`laid == 0`); density and fonts lay
  out once, then the window rests (`idle == 0`). Tests hold both (`desktop_ui/src/suite_switch_test.pion`).

## Material

Solid by default. Liquid glass is a material a subtree switches its floating chrome to (`SurfaceMaterial::LiquidGlass`);
it is drawn by the one atom `a_liquid_glass.pion`, the only file that touches `View::glass` or `paint`'s glass, every
number of it in `desktop_tokens/src/liquid_glass.pion`. Glass the system draws solid (less transparency asked for) is
drawn as `Solid`. No blur at rest.

## Motion: 240 Hz

- Frame budget `frame_budget_ms` (4.167 ms). On a frame of motion nothing lays out (`laid == 0`); at rest nothing is
  drawn (`idle == 0`); work never grows with how much data a component holds (windowed, not walked).
- Four crisp tempos (`Motion::Micro`, `Small`, `Medium`, `Large`), each a critically damped spring in and a quicker one
  out (`exit_share`). Every animation goes on from where it is drawn when interrupted; Reduce Motion arrives at once or
  fades. Every moving `NodeWay` goes through `moved_by_way`.

## Interaction (desktop)

- Every press goes through `a_pressable.pion`: hover wash (`hover_share` of a press, `m_hover_in` / `m_hover_out`), what
  a press shows reads `press_shown()`, a keyboard focus ring (`focus_w`, `focus_gap`, `Theme::focus`), the pointer an
  arrow over a control and a hand over a link only (`pressable_cursor`), nothing pressed through a control faded under
  `press_seen_least`, a disabled control takes no press and no focus. Targets are at least `hit` (24pt).
- Anything pressable has a name.

## Optical centring

Every glyph inside a disc, square or capsule uses `Glyph(..., optical=true)` (shares in `desktop_tokens/src/optical.pion`).
No local `dx` / `dy` numbers, no local optical helpers.

## Code

- Pion-JSX components: first parameter `parent : view::View`, return `view::View`, `#render_thread`, `///|` doc comments.
- Read signals while building only through `untracked`; reactive reads live in `view::Live::By(...)` or `v.reacts(...)`.
- Non-public top-level names carry their file's prefix.

## Publishing hygiene

Public repository: no private paths, machine names, personal e-mail addresses, internal product names or tokens in
files or commit messages (`scripts/check_hygiene.py`). Example data uses invented names and `example.com`. Commits carry
no generated-by or co-author trailers. Only open-source icon sets are committed.

## CI

One Linux job (`.github/workflows/ci.yml`), `timeout-minutes: 3`, a warning past 60 seconds, caches saved on `main`
only. Never split the job or raise the timeout: make the gates faster.
