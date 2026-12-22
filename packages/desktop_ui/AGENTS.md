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
| Atoms | `packages/desktop_ui/src/a_*.pion`, `text.pion`, `base.pion` | The only files that paint: a ground, an ink, a radius, an edge, a shadow (and a layered lift, `elevate`), a tint, a shape, glass. |
| Molecules | `packages/desktop_ui/src/m_*.pion` | Lay atoms out and drive their motion; never paint. |
| Organisms and pages | `packages/desktop_ui/src/*.pion` past the above, `packages/desktop_pages` | Compose molecules; pages use public components only. |

- Dependencies only point down: tokens import no `desktop_ui`; atoms read tokens; nothing imports Invar's `lg` or `glass`.
- Invar icons follow the craft standard and motion vocabulary in `docs/invar-icons-spec.md`: shapes cut from true circles
  on one ladder of radii, tangent joints, a real silhouette, full and shared corners, flowing lines, few marks, no crumbs.
  A new icon moves only as the thing it shows moves in life (`icon_gesture`, on the beats of `icon_beat`); otherwise it
  rests. `python3 scripts/check_icon_ir.py --strict` must pass.
- An icon in a component moves when what it stands for happens, never because a pointer passes: `AnimatedGlyph` with
  `active` for another state, `done` for an act that is done again and again, `act` with `brisk` and `place` where a place
  is chosen (only what turns or opens acts there), `WorkMark` for the state of a piece of work. See "When an icon moves"
  in the spec. `INVAR_UI_FILM=1 DESKTOP_SHOTS_ONLY=icons-ui` films all of them in one window.
- `packages/desktop_icon_pack` holds the original Invar drawings and four imported open-source packs (Lucide ISC, Tabler MIT, Phosphor MIT, Remix
  Icon 4.8.0 Apache-2.0) and precomputed mathematical optical offsets (`icon_pack`, `pack_shapes_in`,
  `optical_offset_in`). See `THIRD_PARTY_NOTICES.md`.

## Two layers of rules

- **Layer A, engineering invariants (never negotiable, whatever a look says):** four layers pointing down, painting
  only in atoms, zero hard-coded values in `desktop_ui`, one ladder per measure, glass in one atom, `laid == 0` on a
  frame of motion and `idle == 0` at rest, every way through `go_way` / `go_way_from` / `put_way_at`, every press
  through `a_pressable.pion`, a focus ring always seen (at least `focus_w_least` wide, `focus_contrast_least` on its
  canvas), words that read on what they stand on (`ensure_contrast`), hygiene. The gates hold these (`scripts/gates.sh`).
- **Layer B, the visual baseline:** the default look below (Linear-like greys, an ink call to action, one blue accent,
  hairlines, key caps, restrained motion) is what `SuitePreset::default()` draws, value for value
  (`desktop_tokens/src/theme_test.pion`). It is a default, not a law: a product turns it only through the suite preset
  (`SuitePreset`, its five product looks `warm_paper`, `finance_high_contrast`, `brand_saas`, `brutalist`,
  `consumer_soft`) and a subtree through `provide_look`, never by a colour, a width or a shadow passed to a component.
  Gates of Layer B measure what the preset says (`Theme::corner`, `Theme::gap`, `NeutralChroma::chroma_most`), never
  the default's numbers.

## Tokens: zero hard-coded values

- A size, colour, radius, gap, shadow or spring goes into `desktop_tokens` first, never as a literal in `desktop_ui`.
- One ladder per measure, said by name:
  - type `TextStyle`: Caption 11, Footnote 12, Body 13, Callout 14, Headline 16, Title3 18, Title2 20, Title1 24, in
    Inter Variable, each at its own tracking (`TextStyle::tracking`), and two steps between them for a dense
    workbench (`between_text_styles`: Subheadline 15/20, Title22 22/28), never a half point (`12.5`); weights `w_regular` / `w_medium` / `w_semibold` /
    `w_bold`, and `w_light` / `w_heavy` / `w_black` for a display weight's titles and figures alone (`DisplayWeight`);
    no prose under 11pt: the micro steps Micro9 9 and Micro10 10 are a chrome role's alone (`TextRole`: a badge, a tag,
    a key cap, a ruler's tick), said through `Label(..., role=)` and held by `desktop_audit` (`t_min_for`).
  - spacing `Spacing` (18 steps, `0` … `160`, every even step to `12`) or `sp_*`.
  - corners `Radius` (`0/2/4/6/8/10/12/16/20/9999`) by role `r_xs` … `r_dialog` (a menu, a dropdown, a popover
    `menu_r` / `float_r`, `r_ml` 10), concentric inside (`concentric`,
    `Radius::inner`); never a radius written as a number.
  - glyphs `g_12` … `g_24`, stroked `glyph_stroke` (1.5pt) by default, with Invar scaling its 2.25-unit default stroke on the 24-unit grid; controls `ctl_xs` … `ctl_xl` (24 … 40), and
    a media app's `ctl_2xl` / `ctl_3xl` (48 / 56: a round top-bar button or search field, a play button).
- Colour (Layer B by default): at least 95% neutral grey at the `Whisper` neutral (a `BaseColor` only whispers a tint;
  `Soft` and `Paper` keep their greys under `NeutralChroma::chroma_most`), the main call to action in ink (`cta`:
  `#0D0D0D` light, `#F5F5F5` dark; the accent where the preset says `CtaSource::Accent`), one accent (`#0285FF` /
  `#3D9BFF` by default, or a brand's seed made a light and a dark accent by `brand_pair`, never written by hand). The
  accent as words, a link, a mark and the focus ring is `Theme::accent` (`3:1` on the canvas); as a solid ground that
  holds words (a filled button, a solid badge or card, a solid selection, a bold menu row) it is `Theme::accent_fill`
  (a brand's own colour as it is, though too light for words) with `Theme::on_accent_fill` on it (`4.5:1`); the
  default look's fill is its accent (`Tone::fill`, `Tone::on`). The states are split the same way: `Theme::danger` /
  `positive` / `warning` as words and marks (lifted to read on a branded or high-contrast ground), `danger_fill` /
  `positive_fill` / `warning_fill` as a solid ground (a destructive button, a solid badge: never lifted, white on it). A
  floating surface is solid with the look's edge (a hairline, `Theme::edge_w`, by default) and the finish's lift; in
  dark each floating step is lighter. A flat fill never takes its holder's colour (`surface_fill_on`, `fill_ladder`).
  Colours are mixed premultiplied (`lerp_color`); a press and a hover are derived (`Theme::pressed`, `Theme::hovered`),
  never said per component.

## The suite preset is the one source of a look

- `SuitePreset` (`desktop_tokens/src/preset.pion`) says style, base, accent, chart, heading and body faces, icon style,
  material and dark, and neutral (`NeutralChroma`), brand colour, call to action (`CtaSource`), edge (`EdgeStyle`),
  finish (`Finish`), motion feel (`MotionFeel`), contrast (`Contrast`), canvas tone (`CanvasTone`), the brand's own ink
  on its fill (`brand_on`), corners apart from the style's density (`RadiusOverride`), controls' shape (`ControlShape`),
  menus (`MenuLook`, `MenuAccent`), display weight (`DisplayWeight`), fields (`FieldStyle`, `FocusRingStyle`), a second
  brand colour for the call to action (`cta_brand`), the leading of running words (`LineHeightScale`), how far its
  `Optical::Auto` glyphs are moved (`OpticalStrength`) and what kind of app its chrome is measured for
  (`MetricsProfile`: a toolbar's, a menu's rows', a tree's, a table's, a segmented control's measures,
  `Theme::metrics`): a few closed choices and three seed colours, nothing continuous.
  `normalized` is the one place a combination that cannot stand is corrected. It is written as a code (`encode` /
  `decode`: a preset the first code says keeps its 7-character `d` code, one the second says its 8-character `e` code,
  `.rrggbb` after it for a brand colour; one the third says an 11-character `f` code, `.rrggbb` after it for a brand
  colour and `-rrggbb` for its ink; any other (a sixth canvas tone, a lighter display weight, a second brand colour, a
  leading) an 11-character `g` code, `+rrggbb` after those for the second brand colour; one past the default optical
  strength or metrics a 12-character `h` code, its colours as a `g` code's (the metrics its most significant place, so
  an `h` code written before them reads as it did); the `d`, `e`, `f` and `g` codes' tables are frozen, so
  a non-default icon variant uses revision `j`. Every code ever written reads as it did) and as Pion (`to_pion`). Nothing else in the repository defines a preset, a
  code or a style table: the playground and the create page read this one.
- `Theme::from_preset` is the one derivation (contrast kept, dark twins, presses); a theme keeps its preset
  (`Theme::preset`). An app never writes a `Theme` literal.
- A subtree takes it through `provide_theme_by` / `provide_material_by` (`provide_suite` for both), or takes its
  holder's on through `provide_look(v, fn(p) { p.inverted() })` (a dark sidebar, a high-contrast panel, a brand's card,
  a branded sidebar `p.branded()`, a menu `p.menu_preset()`): the preset is changed, never a colour. A style moves
  every corner and gap along its ladder (`Theme::corner`, `Theme::gap`), never off it.
- A component is styled by role, never by value: `ButtonStyle` (a `Tone` and an `Emphasis`, `control_paint`),
  `SurfaceTone` (`Kind`, `Tinted`, `Solid`: what it holds reads on it through `ink_on`; `Wash`: a tone fading from its
  top, the one place `View::gradient` is drawn, in `a_surface.pion`), an `EdgeStyle` said on a surface, a look said by
  name (`SidebarLook`, `AvatarShape`, `SliderLook`). A new public parameter says a role, never a colour, a width, a
  radius or a shadow; `fill_by` / `shadow_by` are for what an atom's own motion turns (a switch's track), never for an
  app to dress a component with.
- Switching colours, corners, edges, finishes, the brand and its ink, the neutral, the contrast, the material, the
  canvas tone, the corner override, the control shape, the menus, the fields, a second brand colour or a wash (a wash's
  band, `WashExtent`, too), the optical strength (only `Auto` glyphs draw again) or a layered lift (`Elevation`, drawn by
  `elevate` alone) lays nothing out (`laid == 0`; every edge is drawn inside its box and `shadow_float_room` is the
  largest lift of any finish, every layer of a layered lift within it); the motion feel draws nothing at all; density,
  fonts, the display weight, the leading and the metrics lay out once, then the window rests (`idle == 0`). Tests
  hold them all (`desktop_ui/src/suite_switch_test.pion`).

## Material

Solid by default. Liquid glass is a material a subtree switches its floating chrome to (`SurfaceMaterial::LiquidGlass`);
it is drawn by the one atom `a_liquid_glass.pion`, the only file that touches `View::glass` or `paint`'s glass, every
number of it in `desktop_tokens/src/liquid_glass.pion`. Glass the system draws solid (less transparency asked for) is
drawn as `Solid`. No blur at rest. Frosted glass (`SurfaceMaterial::Frosted`: what is under a regular sheet blurred, no
bend, drawn once and at rest after) is a subtree's alone, said with `provide_material`; a suite preset draws it `Solid`.

## Motion: 240 Hz

- Frame budget `frame_budget_ms` (4.167 ms). On a frame of motion nothing lays out (`laid == 0`); at rest nothing is
  drawn (`idle == 0`; the one frame a screen at rest may draw is the system's text caret blinking where the keys are in
  a field, `desktop_audit::caret_blink_frames`); work never grows with how much data a component holds (windowed, not
  walked).
- Four crisp tempos (`Motion::Micro`, `Small`, `Medium`, `Large`), each a critically damped spring in and a quicker one
  out (`exit_share`). Every animation goes on from where it is drawn when interrupted; Reduce Motion arrives at once or
  fades. Every moving `NodeWay` goes through `moved_by_way`; every way is set going through `go_way` / `go_way_from` /
  `put_way_at` (`WAY_BYPASS`), where its landing and the subtree's feel are said (`feel_spec`: `Restrained` as said,
  `Lively` slower with a give for what moves or sizes alone, never a colour; `Instant` there at once), read once as
  it sets out.

## Interaction (desktop)

- Every press goes through `a_pressable.pion`: hover wash (`hover_share` of a press, `m_hover_in` / `m_hover_out`), what
  a press shows reads `press_shown()`, a keyboard focus ring (`focus_w`, `focus_gap`, `Theme::focus`; a gate takes any
  width from `focus_w_least`, always at least `focus_contrast_least` on its canvas), the pointer an
  arrow over a control and a hand over a link only (`pressable_cursor`), nothing pressed through a control faded under
  `press_seen_least`, a disabled control takes no press and no focus. Targets are at least `hit` (24pt).
- Anything pressable has a name.

## Optical centring

How a glyph is centred is a decision said once per glyph (`Glyph(..., optical=)`, `desktop_tokens::Optical`), never a
reflex applied to every glyph:

- `Off` (the default): a symmetric glyph (`plus`, `close`, `search`, `check`), a vector already balanced in its own
  grid, a glyph inline with words, a glyph that turns about its middle.
- `Auto`: a directional or asymmetric glyph alone in a disc, a square or a capsule's end (`play-filled`, `chevron-*`,
  `arrow-*`, `send`), moved from its ink box's middle `OpticalStrength` of the way towards its perceptual centre
  (`Balanced`, half way, by default; `SuitePreset::optical_strength`), so a vector drawn off its grid's middle is never
  pushed twice.
- `Measured(dx, dy)`: a shift measured off a reference (a 1:1 port), shares of the glyph's size.

An asymmetric glyph in a disc or a square says its decision (`OPTICAL_DISC_MISSING`); `Auto` never takes a hand nudge
on top (`OPTICAL_AUTO_STACKED`); no local `dx` / `dy` numbers, no local optical helpers. A compact capsule
(`capsule_compact_pad`) keeps its glyph's ink as far in as its words. `desktop_audit` holds each glyph to what was said
of it and fails any perceptual centre pushed past its holder's middle (`optical-overcomp`). When to use which:
`skills/invar-desktop/SKILL.md` (optical weight boundaries).

## Glyphs beside words

- A glyph's ink is `glyph_rest_ink` at rest and `glyph_lit_ink` lit (`glyph_lifted_ink` on the way), never the words' own
  ink: `Glyph(ink=.Primary / .Secondary)` takes them itself. A menu's row takes `menu_glyph_ink`.
- The gap beside a word is counted from the glyph's ink: `glyph_leads` before it, `glyph_trails` after it, `glyph_ends` for
  a glyph alone at a row's end. Not in a column whose words start on one line, and not at the end of a box the form makes
  wide. A button in a field's suffix stands `FieldSize::control_in` from its end.
- A sign among letters (`⌘`, an arrow on a key cap) is a letter: `glyph_letter_shapes`, as wide a line as their stem and
  as tall as their capitals. A bare mark on a solid ground takes a semibold pen, an eighth fuller.
- What draws a glyph's shapes itself takes them from `glyph_shapes_on`, and measures them with `glyph_clear`, so the suite's
  style, corners and stroke are kept. A mark that stands for a state takes its pen from `status_pen`.
- A state's colour is asked for on the ground it stands on (`status_on`, `tone_mark`); a fill on a fill is `fill_apart`.
- `DESKTOP_SHOTS_ONLY=icons-ui` draws icons in a list, a menu, settings, an item, a palette and controls at every stroke.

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
