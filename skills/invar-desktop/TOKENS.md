# invar-desktop tokens

Every value of the Desktop library, with its number. All of them live in `packages/desktop_tokens/src/` and are said by
name (`desktop_tokens::sp_8`, `desktop_tokens::theme(v).ink2`); a number or a `0x…` colour written in a component is a
gate failure (`RAW_COLOR`, `RAW_RADIUS`, `RAW_SPACING`, `WEIGHT_LITERAL`, `UI_LOCAL_VALUE` in `scripts/check_arch.py`).
Contrast ratios and the styled corner and gap values below were measured by running the library's own functions
(`relative_luminance`, `Theme::corner`, `Theme::gap`, `SuitePreset::encode`) at the pinned revision.

Contents: [1 Reading a token](#1-reading-a-token) · [2 Colour](#2-colour) · [3 Surfaces and elevation](#3-surfaces-and-elevation) ·
[4 Lines and edges](#4-lines-and-edges) · [5 Type](#5-type) · [6 Spacing](#6-spacing) · [7 Corners](#7-corners) ·
[8 Glyphs, controls, targets](#8-glyphs-controls-targets) · [9 Component measures](#9-component-measures) ·
[10 The suite preset](#10-the-suite-preset) · [11 Platform and material](#11-platform-and-material)

## 1 Reading a token

| What | How | Why |
|---|---|---|
| A colour | `desktop_tokens::theme(v).ink` inside `view::Live::By(fn() { … })` | `theme(v)` is tracked: a look switched while the window is up redraws the node, nothing laid out |
| A gap or padding | `desktop_tokens::theme(v).gap(desktop_tokens::sp_12)` | moved along the spacing ladder by the suite's density; a bare `sp_12` ignores the style |
| A corner | `desktop_tokens::theme(v).corner(desktop_tokens::r_m)`, or `SurfaceRadius::Step(Radius::Md)` on a `Surface` | moved along the corner ladder by the suite's style, square under `Lyra` |
| A control's corner | `theme(v).control_corner(desktop_tokens::btn_m_r)` or `SurfaceRadius::Control(r)` | a capsule where the style rounds controls |
| A capsule | `theme(v).capsule(h)` or `SurfaceRadius::Capsule` | `h / 2`, square under `Lyra` |
| An inner corner | `desktop_tokens::concentric(outer, inset)`, `Radius::inner(inset)`, `SurfaceRadius::Concentric(outer, inset)` | inner = outer − inset, never under 0 |
| A text style | `desktop_ui::Label(parent, text=…, style=desktop_tokens::TextStyle::Footnote)` | size, line box, tracking, weight and face come with the style |
| A spring | `desktop_tokens::Motion::Small.enter()` / `.exit()` | see `MOTION.md` |

Colours are `Int64` as `0xRRGGBBAA`. Mix them with `lerp_color(a, b, k)` (alpha-premultiplied, so a clear wash turning
into a solid never passes through grey), lay a translucent one over a solid with `over(under, top)`, scale an alpha
with `with_alpha(c, k)`, tint a ground with `tinted(th, under, c)` (12% of `c` in light, 22% in dark).

## 2 Colour

### 2.1 The palette (`Theme`, default preset: `Neutral` base, `Blue` accent)

Greys are `base_grey(base, level)` with `level` 0–255. A base colour other than `Neutral` leans each channel by at
most `base_tint_most = 4` levels, strongest at the middle grey and zero at black and white, so the canvas stays at
least 95% grey. Hex below is the `Neutral` base.

| Field | Role | Light | Dark |
|---|---|---|---|
| `canvas` | the window | `#FFFFFF` (255) | `#121212` (18) |
| `sheet` | a dialog, a sheet | `#FFFFFF` | `#1C1C1C` (28) |
| `floating` | a popover, a toast, a raised card | `#FFFFFF` | `#262626` (38) |
| `menu` | a menu's card | `#FFFFFF` | `#292929` (41) |
| `well` | a grey well, a muted panel | `#F6F6F6` (246) | `#2C2C2C` (44) |
| `sidebar` | a sidebar's ground | `#EFEFEF` (239) | `#090909` (9) |
| `pill` | a chosen pill, a secondary button | `#EFEFEF` (239) | `#323232` (50) |
| `pill_on_well` | a pill on a well | `#E8E8E8` (232) | `#3C3C3C` (60) |
| `ink` | primary words | `#252525` (37), 15.33:1 | `#F8F8F8` (248), 17.64:1 |
| `ink2` | secondary words | `#5B5B5B` (91), 6.79:1 | `#979797` (151), 6.41:1 |
| `ink3` | tertiary: a placeholder, a hint | `#808080` (128), 3.95:1 | `#8A8A8A` (138), 5.43:1 (3.71:1 on `pill`) |
| `rule` | a `1pt` rule between groups | `#E2E2E2` (226) | `#222222` (34) |
| `rim`, `hair` | a hairline edge | `#00000016` (black 8.6%) | `#FFFFFF1A` (white 10.2%) |
| `cta` / `on_cta` | the main call to action: ink, never the accent | `#0D0D0D` / `#FFFFFF`, 19.44:1 | `#F5F5F5` / `#0F0F0F`, 17.18:1 |
| `accent` / `on_accent` | what is chosen, what has the focus | `#0285FF` / white, 3.62:1 | `#3D9BFF` / white, 6.54:1 |
| `focus` | the keyboard focus ring | the accent | the accent |
| `danger` | | `#DC3B3B`, 4.44:1 | `#FF6B6B`, 6.75:1 |
| `positive` | | `#248A3D` | `#30D158` |
| `warning` | | `#B7791F` | `#E3C24D` |
| `press` | laid over a pressed surface | `#0000000F` (5.9%) | `#FFFFFF14` (7.8%) |
| `hover` | laid over a surface under the pointer | `#00000008` (3.1%) | `#FFFFFF0A` (3.9%) |
| `scrim` | under a dialog or a sheet | `#0000004D` (30%) | `#00000080` (50%) |
| `toggle_off` | a switch's track off, a check box's rim | `#78788052` (32%) | `#7878805C` (36%) |
| `track` | a progress track | `#78788033` (20%) | `#78788052` (32%) |
| `knob` | a slider's or a switch's knob | `#FFFFFF` | `#FFFFFF` |

Ratios are WCAG contrast against `canvas`. The rules the palette holds:

- At least 95% neutral grey. One call to action in ink (`cta`), one accent. The accent marks what is chosen and what
  has the keyboard focus; it is not a decoration and never the default button colour (`ButtonKind::Ink` is).
- Every light colour has a dark twin. In dark a shadow hardly shows, so each floating step is lighter than the one
  under it and takes a lighter hairline: `canvas` 18 < `sheet` 28 < `floating` 38 < `menu` 41 < `well` 44 < `pill` 50 <
  `pill_on_well` 60.
- A flat fill never takes its holder's colour. `fill_ladder(th)` is the order above (light: `canvas`, `well`, `pill`,
  `pill_on_well`); `fill_step(th, c)` is the next step up; `surface_fill_on(th, kind, on)` picks it for a `Surface`.
  A `CardFilled` on a well is drawn a step darker by itself: do not pick its colour by hand.
- Words use an `Ink` (`desktop_ui`): `Primary` → `ink`, `Secondary` → `ink2`, `Tertiary` → `ink3`, `Accent`, `Danger`,
  `Positive`, `Warning`, `OnAccent`, `OnInk` (the canvas colour, on an ink ground).

### 2.2 Accents and chart colours (`AccentColor::pair`: light, dark)

Each is at least 3:1 against its look's canvas. A preset picks one as `accent` and one as `chart`.

| | Light | Dark | | Light | Dark | | Light | Dark |
|---|---|---|---|---|---|---|---|---|
| `Neutral` | `#0D0D0D` | `#F5F5F5` | `Indigo` | `#4F46E5` | `#818CF8` | `Rose` | `#E11D48` | `#FB7185` |
| `Blue` | `#0285FF` | `#3D9BFF` | `Lime` | `#4D7C0F` | `#A3E635` | `Sky` | `#0284C7` | `#38BDF8` |
| `Amber` | `#B45309` | `#FBBF24` | `Orange` | `#EA580C` | `#FB923C` | `Teal` | `#0D9488` | `#2DD4BF` |
| `Cyan` | `#0E7490` | `#22D3EE` | `Pink` | `#DB2777` | `#F472B6` | `Violet` | `#7C3AED` | `#A78BFA` |
| `Emerald` | `#047857` | `#34D399` | `Purple` | `#9333EA` | `#C084FC` | `Yellow` | `#A16207` | `#FACC15` |
| `Fuchsia` | `#C026D3` | `#E879F9` | `Red` | `#DC2626` | `#F87171` | | | |
| `Green` | `#16A34A` | `#4ADE80` | | | | | | |

`on_accent` is `ink_on_color(accent)`: white where white keeps at least `ink_on_least = 3.0` on it, else `#0D0D0D`.

A chart's five inks (`Theme::chart`, `ChartTone::C1 … C5`) come from the one chart colour `c`: `c1 = c`,
`c2 = lerp_color(c, canvas, 0.45)`, `c3 = lerp_color(c, ink, 0.3)`, `c4 = lerp_color(c, ink, 0.6)`,
`c5 = lerp_color(c, canvas, 0.72)`. Two series read apart without a second loud hue. `ChartTone` also has `Accent`,
`Positive`, `Warning`, `Danger`, `Neutral`.

### 2.3 Tones (`NoticeTone`, tinted faces)

`NoticeTone`: `Neutral`, `Info`, `Positive`, `Warning`, `Danger`. A toned face (`Callout`, `Badge`, `InlineCode`,
`Blockquote`) takes shares of its tone over what it stands on (`tone_face.pion`): a soft ground 10% light / 18% dark,
a surface ground 5% / 9%, its rim 30% / 40%, an outline 48% / 56%. Never mix a tone by hand: pick the `variant`.

## 3 Surfaces and elevation

`desktop_ui::Surface(parent, kind=…)` is the one place a ground, its corners, its shadow and its rim are said.

| `SurfaceKind` | Fill | Lift (`SurfaceLift`) | Corner (`SurfaceRadius::Auto`) | For |
|---|---|---|---|---|
| `Canvas` | `canvas` | `Flat` | square | the window |
| `Floating` | `floating` | `Float` | `r_l` 12 | a floating card, a toast |
| `Raised` | `floating` | `Raised` | `r_l` 12 | a card lifted only a little |
| `Menu` | `menu` | `Overlay` | `menu_r` 10 | a menu, a popover, a hover card |
| `Sheet` | `sheet` | `Flat` | `r_sheet` 12 | a sheet's panel |
| `Dialog` | `sheet` (`well` in dark) | `Flat` | `r_sheet` 12 | a dialog's card |
| `Well` | `well` | `Flat` | `r_l` 12 | a grey group |
| `Sidebar` | `sidebar` | `Flat` | square | a sidebar |
| `Pill` | `pill` | `Flat` | capsule | a chosen pill, a secondary button |
| `Knob` | `knob` | `Knob` | capsule | a slider's knob |
| `Field` | `field_fill` | `Flat` | `field_r` 8 | a field's box |

A `Floating`, `Raised`, `Sheet` or `Dialog` surface takes a hairline rim (`rim_w` 0.5, `Theme::rim`) in both looks:
white on white needs an edge as black on black does. A menu takes `menu_rim_w` 0.5 in `menu_rim` (black 8% light,
white 12% dark). The modal components (`Dialog`, `Sheet`, `CommandDialog`) add their own overlay shadow and scrim.

Shadows (`Shadow { blur, dy, ink }`; `blur` is a sigma, half a CSS blur radius):

| Lift | Token | Light | Dark | Under |
|---|---|---|---|---|
| low | `shadow_raised` | blur 0.75, dy 0.75, black 5% | blur 0.5, dy 1, black 30% | a key cap, a chosen pill, a raised card |
| medium | `shadow_float` | blur 8, dy 4, black 6% | blur 4, dy 3, black 14% | a popover, a menu, a select's list |
| high | `shadow_overlay` | blur 18, dy 8, black 10% | blur 16, dy 4, black 19% | a dialog, a palette |
| knob | `shadow_knob` | blur 4, dy 1, black 15% | blur 4, dy 1, black 25% | a slider's knob |
| switch | `shadow_switch` | blur 3, dy 1.5, black 16% | the same | a switch's knob |
| key cap | `btn_key_shadow` | blur 1, dy 1, black 8% | blur 1, dy 1, black 40% | an outlined button |

`shadow_float_room` (12pt, the larger look's blur + drop) is the room a clipping box leaves so a floating control's
shadow inside it is drawn whole. Modal scrim: `modal_scrim_share = 0.7` of `Theme::scrim`; the palette's lighter,
`command_scrim_share = 0.4`.

## 4 Lines and edges

| Token | pt | Where |
|---|---|---|
| `hair_w` | 0.5 | one device pixel at 2x: a floating surface's rim, a field's edge, a table's row line, a palette's rule |
| `rule_w` | 1 | a rule between groups, an outlined button's edge (`btn_outline_w`), a check box's rim, a button group's seam |
| `rim_w`, `menu_rim_w` | 0.5 | a floating surface's and a menu's rim |
| `focus_w` / `focus_gap` | 2 / 2 | the keyboard focus ring: 2pt wide, 2pt out, concentric, in `Theme::focus` |
| `tabs_underline_h` | 2 | the chosen tab's underline |
| `glyph_stroke` | 1.5 | every glyph's stroke, at every size (`glyph_stroke_semibold` 1.75, `glyph_stroke_thin` 1.25) |

`Separator` tones: `Rule` (the 1pt rule), `RuleHair`, `Hair` (the 0.5pt full-bleed line of a table), `Cut` (between a
well's rows). Never two lines together, never a line on a surface's own edge.

A field (`a_field.pion`, every text control and field-like trigger):

| State | Fill | Edge |
|---|---|---|
| rest | `field_fill`: white in light; the canvas with white 2.4% over it in dark (`field_fill_dark_lift`) | `hair_w` in `Theme::hair` |
| pointer over | the same | `hair_w`, the ink at 22% (`field_hover_share`) |
| keys in it | the same | `hair_w`, the ink at 50% light / 45% dark: a deep grey, never the accent, never a second ring |
| invalid | the same | `hair_w` in `Theme::danger` |
| disabled | the whole drawn at `press_off_alpha` 0.5 | |

The edge never changes width, so nothing grows or jumps as the keys come and go.

## 5 Type

Inter Variable 4.1 (carried in the library, `wght` 100–900, optical size held at 14, `cv11` and `ss01` on) for words;
Barlow (`numeral_face`, after `numeral_face_ready()`) for figures standing alone and large; the host's monospaced face
for code; the system's face for Chinese, Japanese and whatever Inter lacks. Given to the host once by `provide_theme` /
`provide_suite` (`ui_face_ready`).

| `TextStyle` | Size / line (pt) | Tracking (em) | Weight | Face | Typical use |
|---|---|---|---|---|---|
| `Caption` | 11 / 14 | +0.004 | 400 | body | a group title, a key cap, meta |
| `Footnote` | 12 / 16 | −0.002 | 400 | body | a field label (500), a hint, a table head, a tooltip (500) |
| `Body` | 13 / 18 | −0.006 | 400 | body | running words, a row's title, a button at `M` (500) |
| `Callout` | 14 / 20 | −0.010 | 400 | body | a large field, a message, a card title (600) |
| `Headline` | 16 / 22 | −0.014 | 600 | heading | a dialog's title, a form group's title |
| `Title3` | 18 / 24 | −0.018 | 600 | heading | a page section |
| `Title2` | 20 / 26 | −0.022 | 600 | heading | a page title |
| `Title1` | 24 / 30 | −0.025 | 600 | heading | a hero figure, a metric |

- Nothing a person reads is under `t_min = 11`. `desktop_audit::assert_desktop_native` fails a screen that draws one.
- Weights by name only: `w_regular` 400, `w_medium` 500, `w_semibold` 600, `w_bold` 700. Roles: `w_commit` (600, what a
  committing control says), `w_choice` (500, a chip, a segment, a tab), `w_section` (500), `btn_weight` (500: a
  desktop's buttons are never bold), `heading_weight` (600).
- Tracking is a share of the size as drawn, so it survives Dynamic Type (`ui::font_scale`) and a subtree's own scale
  (`provide_type_scale(v, fn() { 0.92 })`, never under `t_min`). `tracking_at(size)` gives it for a size off the ladder.
- Atoms: `Label` (any style), `Title(level=1…4)` (24, 20, 18, 16), `Body`, `Footnote`, `Caption`. `Heading(level=1…9)`
  is 12, 14, 16, 18, 20, 24, then the display sizes 28, 35, 60 (Title1 set larger by a type scale).
- Figures that line up or change: `tabular=true`. Lines: `Lines::One` (cut with an ellipsis, gives way first),
  `Clip`, `Max(n)`, `Wrap`.
- A row's title is `row_title_style` (Body), its second line `row_sub_style` (Footnote).

## 6 Spacing

`Spacing` (18 steps) and the same points by number:

| Step | pt | Step | pt | Step | pt |
|---|---|---|---|---|---|
| `None` | 0 | `Lg` / `sp_12` | 12 | `X6l` | 48 |
| `Xxs` / `sp_2` | 2 | `Xl` / `sp_16` | 16 | `X7l` | 64 |
| `Xs` / `sp_4` | 4 | `X2l` / `sp_20` | 20 | `X8l` | 80 |
| `Sm` / `sp_6` | 6 | `X3l` / `sp_24` | 24 | `X9l` | 96 |
| `Md` / `sp_8` | 8 | `X4l` / `sp_32` | 32 | `X10l` | 128 |
| `Ml` / `sp_10` | 10 | `X5l` / `sp_40` | 40 | `X11l` | 160 |

Every even step to 12 is on the ladder (0, 2, 4, 6, 8, 10, 12), then the 4pt grid. `sp_2` sits between two stacked
lines of one block, `sp_6` between a glyph and the words beside it in a compact control. `page_x` (24) is where words
stand from a page's sides.

A suite style's density moves a gap along `spacing_density_steps` (the ladder without the atomic `Ml`):
`Theme::gap(pt)` = `Spacing::of_pt(pt).styled(density_shift)`. Measured: at density +1 (`Maia`, `Luma`) 8 → 12 and
10 → 12; at −1 (`Nova`, `Mira`) 8 → 6, 12 → 8, 2 → 2. A gap off the ladder is kept as said, which is why a bare
number breaks a style.

## 7 Corners

`Radius` (10 steps) and the roles that name them:

| Step | pt | Role token | What |
|---|---|---|---|
| `None` | 0 | | |
| `Xxs` | 2 | | a hairline mark's ends, a swatch's inner rim |
| `Xs` | 4 | `r_xs` | a check box, a key cap, a little badge, an inline code run |
| `Sm` | 6 | `r_s` | a menu's row, a tag, a tooltip, a compact button |
| `Md` | 8 | `r_m` | a control's box: a button, a field, a select, a segmented track, a toast |
| `Ml` | 10 | `r_ml` (`menu_r`, `float_r`, `dropdown_r`) | what floats over a control: a menu, a dropdown, a popover, a hover card |
| `Lg` | 12 | `r_l`, `r_dialog`, `r_sheet` | a card, a well, a dialog, a sheet, a toolbar |
| `Xl` | 16 | `r_xl` | a panel, a large card, the command palette, a composer |
| `X2l` | 20 | | what a style two steps rounder makes of a card |
| `Full` | 9999 | `r_capsule(h)` = `h / 2` | a switch, a pill, a badge, an avatar |

Rules:

- Concentric inside: inner = outer − inset. A menu's row highlight is `menu_r − menu_pad` = 10 − 4 = 6 (`menu_row_r`);
  a control inside a field stands `field_inner_inset` 4 in and takes 8 − 4 = 4; a palette's row takes
  `command_r − command_pad` = 16 − 8 = 8.
- A style moves every role along `radius_style_steps` (4, 6, 8, 12, 16, 20; the atomic 2 and 10 go to the role step
  past them): `Theme::corner(r)`. Measured: `Maia` / `Rhea` (+1) 8 → 12, 10 → 12; `Luma` (+2) 8 → 16, 12 → 20, 16 → 20;
  `Mira` / `Sera` (−1) 8 → 6, 10 → 8, 4 → 4 (never under `Xs`); `Lyra` squares every corner, capsules included.
- A corner is never drawn rounder than half its box's shorter side (`Radius::for_height`).

## 8 Glyphs, controls, targets

| Ladder | Steps | Use |
|---|---|---|
| glyphs | `g_12`, `g_14`, `g_16`, `g_20`, `g_24` | 12 a badge's mark, beside Caption; 14 beside Footnote and Body, in a compact control; 16 a regular control's and a row's lead; 20 a large control, a toolbar; 24 an empty state |
| controls | `ctl_xs` 24, `ctl_s` 28, `ctl_m` 32, `ctl_l` 36, `ctl_xl` 40 | 24 a dense table or toolbar; 28 small, a menu's row; 32 the regular button, field, select; 36 large, a list row; 40 a palette's row |

- Stroke: `glyph_stroke` 1.5pt at every glyph size (a 24-grid stroke scaled down would draw a hairline at 14).
- Target: `hit(p)` = 24pt on every system (WCAG 2.2 target size); `press_hit` never gives less. A control faded under
  `press_seen_least` 0.5 takes no press; a disabled one is drawn at `press_off_alpha` 0.5.
- Icons: four open-source sets (`IconStyle::Lucide`, `Tabler`, `Phosphor`, `Remix`), 221 semantic names
  (`scripts/desktop_icon_map.txt`), one name in every set, Lucide where a set lacks it.
- Optical centring: `Glyph(…, optical=true)` inside any disc, square or capsule. Shifts are shares of the glyph's
  size on the 24-unit grid: chevron 1/24 towards its point, arrow 0.5/24, play 1/24, a wide triangle 1.2/24 up,
  `delete-left` 1.25/24, `send` 0.75/24, `log-out` 1/24; never more than `optical_most` 2/24. Per-set offsets are
  precomputed in `desktop_icon_pack`. `glyph_ink_insets(style, name, size)` gives the clear room round a glyph's ink,
  so a control at a block's edge stands by its ink, not its box. `capsule_sides(pad, lead_clear, trail_clear)` gives a
  capsule's sides so a glyph's ink stands `pad` in as words do.

## 9 Component measures

Buttons (`buttons.pion`; words are `w_medium`):

| `ButtonSize` | Height | Words | Side padding | Glyph | Gap | Corner role |
|---|---|---|---|---|---|---|
| `Xs` | 24 | Footnote | 6 | 12 | 4 | `r_s` 6 |
| `S` | 28 | Footnote | 8 | 14 | 4 | `r_m` 8 |
| `M` | 32 | Body | 12 | 16 | 6 | `r_m` 8 |
| `L` | 36 | Callout | 16 | 16 | 8 | `r_m` 8 |

`IconButtonSize`: `Compact` 24 (glyph 14, corner 6), `Regular` 32 (glyph 16), `Large` 36 (glyph 20); `Round` is a
capsule. A press is a colour, never a scale: an ink ground turns 18% towards the canvas (`press_ink_to_canvas`), any
other takes `Theme::press`; the pointer over it shows `hover_share` 0.6 of that.

Fields (`FieldSize`): `S` 28, Footnote, padding 8, glyph 14; `M` 32, Body, padding 12, glyph 14; `L` 36, Callout,
padding 12, glyph 16. A control inside a field is 20 / 24 / 28 tall. The clear button is a 16pt disc with a 12pt cross.

| Component | Measures |
|---|---|
| Menu | card 200–320 wide, corner 10, padding 4; rows 28 tall, words 8 in, lead column 16, glyph 14, shortcut in Footnote at least 24 after the words; group title 24 tall in Caption 500; `menu_gap` 4 off its control, `menu_edge` 8 inside the window; a submenu opens after 120 ms, closes after 150 ms |
| Dropdown (select, combobox, pickers) | card 180–320 wide, corner 10, padding 4; rows 28; 8 rows shown (`Select`: 10) |
| Select | `SelectSize::S1` / `S2` / `S3`: 24 / 32 / 40 tall; typeahead resets after 500 ms |
| Popover | 288 wide, padding 16, corner 10, 6 off its control |
| Hover card | 320 wide, padding 16, 8 off; opens after 500 ms, closes after 200 ms |
| Tooltip | line 24 tall, Footnote 500, 8 side padding, corner 6, at most 240 wide, 6 off; delay 500 ms |
| Dialog | at most 448 wide (alert 400, least 280), 32 off the window's sides, padding 20, corner 12; answers 32 tall, 8 apart; grows from 0.96 |
| Sheet | at most 400 wide from a side, 8 off the window's edges, padding 20; from top or foot at most 60% of the window |
| Drawer | at most 640 wide, rests at 55% or full, 40 left above it, grabber 36 × 4 |
| Command palette | 560 wide, 18% down the window, corner 16, padding 8; search line 48, rows 40 in Body, 8 rows shown, headings 24 (32 after another group) in Footnote 500 |
| Sidebar | 244 wide, rail 48; rows 28 tall, 8 in, glyph 16, 2 between rows, nested rows 24 further in; group title 24 tall in Caption 500, 16 above a group; folds on `Motion::Medium`, key `B` with the command key |
| Tabs | 32 tall, 12 side padding, 4 between, Body 500; underline 2pt; pill inset 2 |
| Segmented | `Regular` 32 / `Compact` 28, knob inset 2, corner 8, Body / Footnote 500 |
| Switch | 32 × 20, knob 16, travel 12, target 24 tall |
| Check box, radio | 16 square (corner 4) / 16 round, 1pt rim, mark 12 / dot 6, 8 to the label |
| Table | head 32 in Footnote 500 tertiary, rows 36 in Body, cells 12 in, hairline between rows; `DataTable` body 10 rows tall, 4 rows overscan |
| List row (`Item`) | at least 36 tall, 8 in, glyph 16, hover actions 14; people rows 48 |
| Card, well | corner 12, padding 16, 12 between head, body and foot; well rows at least 36 |
| Toast | 360 wide, padding 12, corner 8, stays 4000 ms; stack 24 off the corner, 3 showing, 12 peeking, each 0.05 smaller |
| Form | label column 160 wide (`Horizontal`), 16 between fields, 32 between groups, 24 above the foot; label Footnote 500, 6 over the control; message 4 under it |
| Message | bubble corner 12, padding 16 × 8, at most 78% of the row and 560 wide, words Callout; 20 between messages, 4 within a group |
| Composer | corner 16, padding 8, 1 to 8 lines, buttons 28 |
| Charts | card padding 16, corner 12; chart 220 tall, polar 200, KPI 160, sparkline 96 × 32; bars corner 4, line stroke 2, area fill 22% |
| Key cap | 20 tall, Caption 500 in the monospaced face, corner 4, a 1pt lip under it |
| Avatar | `S` 24, `M` 32, `L` 48; badge dot 8 with a 2pt ring |
| Progress, spinner | bar 4 tall; ring 16 with a 2pt stroke; spinner 16, stroke 1.5, one turn in 800 ms |
| Skeleton | line 12 tall, corner 4, breathing to 55% over 1600 ms |
| Scroll bar | thumb 6 wide, 2 in, at least 24 long; holds 900 ms, fades in 200 ms |
| Split view | sidebar 240 wide, 180 to 400, detail at least 320 |

## 10 The suite preset

`SuitePreset` (`preset.pion`) is the one source of a look. Nothing else defines a preset, a code or a style table.

```pion
desktop_tokens::SuitePreset::{
  style: desktop_tokens::DesktopStyle::Vega,
  base: desktop_tokens::BaseColor::Neutral,
  accent: desktop_tokens::AccentColor::Blue,
  chart: desktop_tokens::AccentColor::Blue,
  heading: desktop_tokens::HeadingFont::{ font: desktop_tokens::FontChoice::Inter },
  body: desktop_tokens::BodyFont::{ font: desktop_tokens::FontChoice::Inter },
  icons: desktop_tokens::IconStyle::Lucide,
  material: desktop_tokens::SurfaceMaterial::Solid,
  dark: false,
}
```

That is `SuitePreset::default()`; its code is `d000tkb`.

| `DesktopStyle` | Corners (`radius_shift`) | Gaps (`density_shift`) | Controls |
|---|---|---|---|
| `Vega` (default) | as the ladder says (0) | 0 | at their role's corner |
| `Nova` | 0 | one step tighter (−1) | role corner |
| `Maia` | one step rounder (+1) | one step roomier (+1) | capsules |
| `Lyra` | every corner square | 0 | square |
| `Mira` | one step squarer (−1) | −1 | role corner |
| `Luma` | two steps rounder (+2) | +1 | capsules |
| `Sera` | −1 | 0 | role corner |
| `Rhea` | +1 | 0 | capsules |

| Place | Choices |
|---|---|
| `style` | 8 (above) |
| `base` | 7: `Neutral`, `Stone`, `Zinc`, `Mauve`, `Olive`, `Mist`, `Taupe` |
| `accent`, `chart` | 18 each (§2.2) |
| `heading`, `body` | 3 each: `FontChoice::Inter`, `System`, `Mono` |
| `icons` | 4: `Lucide`, `Tabler`, `Phosphor`, `Remix` |
| `material` | 2: `Solid`, `LiquidGlass` |

The code: 7 characters, the tag `d`, five base-36 digits and one check digit (a Damm fold that catches every
single-character error and every adjacent swap). It says the suite, not the look: light or dark is the person's
(`with_dark`). There are 1 306 368 presets (`preset_count()`).

```pion
let preset = signals::signal(desktop_tokens::SuitePreset::default())
desktop_tokens::provide_suite(root, fn() { preset.get() })          // look + material; before `root` holds anything
let code = preset.get().encode()                                     // "d000tkb"
match desktop_tokens::SuitePreset::decode(code) {                    // None: wrong tag, length, digit or check
  Some(p) => preset.set(p.with_dark(true))
  None => ()
}
let pasted = preset.get().to_pion()                                  // the Pion that makes it
```

- `provide_theme_by(v, preset)` gives the look, the icon style and the faces; `provide_material_by(v, preset)` the
  material; `provide_suite` both. `provide_theme(v, dark)` is the default suite in light or dark. With none above it a
  subtree is drawn in the system's light or dark.
- Read it back with `theme(v)`, `is_dark(v)`, `icon_style(v)`, `material(v)` (all tracked).
- Switching colours, corners, hairlines, shadows, icons or the material lays nothing out (`laid == 0`). Density and
  fonts lay out once, then the window rests (`idle == 0`). `desktop_ui/src/suite_switch_test.pion` holds both.

## 11 Platform and material

- `DesktopPlatform`: `Mac`, `Windows`, `Linux`, `Web` (`detect_platform()`; `provide_platform(v, p)` to play another
  in a test). One visual language on every system: what differs is the keys and the haptics. `KeyMod::Command` is `⌘`
  on a Mac and `Ctrl` elsewhere; `Shortcut(mods, key)` writes a shortcut in the system's order.
- Haptics by meaning (`Haptic`: `Select`, `Tap`, `Rigid`, `Impact`, `Confirm`, `Reject`), played by `Pressable`; a
  trackpad's tick where the host has one, nothing elsewhere.
- Material: `Solid` is the default and what a desktop app ships. `SurfaceMaterial::LiquidGlass` turns a subtree's
  floating chrome (a menu, a popover, a sheet's head, a held knob) to liquid glass; every other surface stays solid,
  and where the system asks for less transparency glass is drawn as `Solid`. Glass is drawn by the one atom
  `a_liquid_glass.pion` from `liquid_glass.pion`'s numbers. Ask for it with `provide_material` or the preset, never by
  calling a glass primitive (`GLASS_OUTSIDE_ATOM`, `GLASS_PACKAGE`). No blur at rest.
