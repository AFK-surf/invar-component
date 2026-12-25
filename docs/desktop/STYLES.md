# invar-desktop styles

How to dress the Desktop library for a product: turning what a person says about a style, a brand or a kind of product
into one `SuitePreset` and a few role parameters, without touching what keeps a desktop screen sound. Read this as soon
as a request names a look ("warm and bookish", "our brand is teal", "a trading terminal", "brutalist"). Every code
block below is a complete source file, type-checked and formatted, and every screen in one was run under
`desktop_audit`'s gates in light and dark, against the library
with the compiler its CI pins; every hex, ratio and code was measured by running the library's own functions there
(`Theme::from_preset`, `contrast`, `brand_pair`, `field_fill`, `surface_wash`, `SuitePreset::encode`).

Contents: [1 Default or adapted](#1-default-or-adapted-decide-first) · [2 The seven axes](#2-the-seven-axes) ·
[3 Past the preset: by role](#3-past-the-preset-by-role-never-by-value) · [4 The protocol](#4-the-protocol-five-steps) ·
[5 When a brief meets Layer A](#5-when-a-brief-meets-layer-a) · [6 Recipes](#6-recipes) ·
[7 A named product, matched](#7-a-named-product-matched) · [8 Proving a look](#8-proving-a-look) ·
[9 What an adapted look is never made of](#9-what-an-adapted-look-is-never-made-of) ·
[10 The two layers, whole](#10-the-two-layers-whole) · [11 The default look, in numbers](#11-the-default-look-in-numbers)

## 1 Default or adapted: decide first

Two layers (§10 has the whole table):

- **Layer A** holds whatever the look: the 240 Hz contract, the four layers, Desktop apart from Mobile, readable
  contrast, 24pt targets, a focus ring and the keyboard reaching everything, optical centring, concentric corners,
  Reduce Motion. A style never buys an exception.
- **Layer B** is the look. It has a default, and the default is not a law.

| The request | What to build |
|---|---|
| Says nothing about style, brand or product type | The default look, `SuitePreset::default()` (`d0s0tkr`), as §11 describes it. Do not invent a style nobody asked for. |
| Names a style ("soft", "dense", "brutalist", "like a newspaper"), a brand (a colour, a font, "on brand"), or a product type whose look is part of the job ("trading terminal", "writing app", "consumer music app", "developer tool") | The protocol of §4. Delivering the default grey and white here is a failed task, however well it is built. |
| Names one thing only ("make it rounder", "use our purple") | The protocol too, on that axis alone: every other axis stays at its default. |
| Names a product to look like ("like our streaming player", "match this design tool", a screenshot, a brand guide with values) | The protocol, read from that product's own values (§7): its canvas and panel greys, its brand's fill and the ink on it, its fields, menus, corners and weights, each said as a preset choice or a role and then measured against the product. Never a hex copied into a screen. |

When in doubt whether a product type implies a look, it does: say which axes you turned and why, so the person can
turn them back.

## 2 The seven axes

A look is seven independent choices. Each is a few fields of `SuitePreset` (`desktop_tokens/src/preset.pion`): closed
choices and three seed colours (a brand's colour and, where the brand has them, its own ink on it and a second one for the call to action), nothing continuous.
`Theme::from_preset` derives every colour, width and shadow from them, in light and dark; `SuitePreset::normalized`
corrects the combinations that cannot stand.

| Axis | The brief says | Field | Choices (default first) |
|---|---|---|---|
| 1 Canvas and neutrality | warm, cool, paper, clinical, "not pure white"; a pure black shell, lifted dark greys, a grey desk under white panels | `base`, `neutral`, `contrast`, `canvas_tone` | `BaseColor` `Neutral` · `Stone` · `Zinc` · `Mauve` · `Olive` · `Mist` · `Taupe`; `NeutralChroma` `Whisper` · `Soft` · `Paper`; `Contrast` `Standard` · `High`; `CanvasTone` `Standard` · `OledBlack` · `ElevatedDark` · `RecessedLight` · `Branded` · `TintedLight` · `InsetLight` |
| 2 Accent and main action | a brand colour, "our purple", "the button is the brand", "our lime with our dark green on it" | `accent`, `brand`, `brand_on`, `cta`, `chart` | 18 `AccentColor`s, or any seed through `with_brand(0xRRGGBBFFL)`, its own ink through `with_brand_on(0xRRGGBBFFL)`; `CtaSource` `Ink` · `Accent` |
| 3 Edges and fields | borderless, hairlines, outlined, heavy black borders; grey filled inputs, a blue frame round the field being typed in | `edge`, `field_style`, `focus_style` | `EdgeStyle` `Hairline` · `None` · `Line` · `Bold`; `FieldStyle` `Outlined` · `Filled`; `FocusRingStyle` `Ink` · `Accent` |
| 4 Finish, lift and menus | flat, soft shadows, hard shadows, glass; dark menus on a light window, a solid highlight on the lit row | `finish`, `material`, `menu_look`, `menu_accent` | `Finish` `Keycap` · `Flat` · `Soft` · `Hard`; `SurfaceMaterial` `Solid` · `LiquidGlass`; `MenuLook` `Default` · `Inverted` · `Translucent`; `MenuAccent` `Subtle` · `Bold` |
| 5 Shape | square, sharp, round, pill buttons, "round cards but compact rows" | `style`, `radius_override`, `control_shape` | `DesktopStyle` `Vega` · `Nova` · `Maia` · `Lyra` · `Mira` · `Luma` · `Sera` · `Rhea`; `RadiusOverride` `Auto` · `None` · `Small` · `Medium` · `Large`; `ControlShape` `Auto` · `Capsule` |
| 6 Density, type and icons | compact, airy, serif headings, monospace, our typeface, heavy headlines and figures; icons for a game, for a sports app, "like a drawing board" | `style`, `heading`, `body`, `icons`, `icon_variant`, `display_weight` | the same eight styles; `FontChoice` `Inter` · `System` · `Mono` · `Brand`; `IconStyle` `Invar` · `Lucide` · `Tabler` · `Phosphor` · `Remix`, and how Invar's are drawn through `with_icon_manner`: `IconManner` `Plain` · `Playful` · `Athletic` · `Technical` · `Soft` · `Editorial`; `DisplayWeight` `Semibold` · `Bold` · `Black` · `Regular` · `Light` |
| 7 Motion character | calm, snappy, no animation, playful | `feel` | `MotionFeel` `Restrained` · `Instant` · `Lively` · `Brisk` |

Light or dark is not an axis: it is the person's (`with_dark(ui::system_dark())`), unless the product is one look by
nature (a terminal or a player that is always dark says `.with_dark(true)`). Two choices are one look's alone and are
said together with it: a canvas tone (§2.1) and, where a product's menus are dark in both looks, the menus (§2.4).

### 2.1 Canvas and neutrality

- `base` leans the greys towards a hue; `neutral` says how far. `Whisper` (default) tints the middle greys by at most
  0.0105 of OKLCH chroma and leaves white and black pure. `Soft` doubles that. `Paper` keeps the tint at the ends too and
  takes the light canvas off white (OKLCH lightness 0.979). Each holds its greys under an OKLCH chroma of its own
  (`NeutralChroma::chroma_most`: 0.012, 0.024, 0.036), which is what the library's tests hold it to.
- Measured light canvas / well / ink, and dark canvas:

| `base` | `Whisper` | `Soft` | `Paper` |
|---|---|---|---|
| `Neutral` | `#FFFFFF` / `#F6F6F6` / `#252525`, `#121212` | the same (a neutral base has no lean to double) | `#FAF8F3` / `#F1EFEA` / `#26231E`, `#14120E` (it takes `Stone`'s warm lean) |
| `Stone` | `#FFFFFF` / `#F6F6F5` / `#262522`, `#131210` | `#FFFFFF` / `#F6F6F5` / `#27251F`, `#14120E` | `#FAF8F3` / `#F1EFEA` / `#26231E`, `#14120E` |
| `Zinc` | `#FFFFFF` / `#F6F6F7` / `#242528`, `#111214` | `#FFFFFF` / `#F6F6F7` / `#23252B`, `#111216` | `#F7F8FD` / `#EEEFF4` / `#222329`, `#111216` |
| `Taupe` | `#FFFFFF` / `#F6F6F6` / `#262423`, `#131211` | `#FFFFFF` / `#F7F6F5` / `#282421`, `#141110` | `#FBF7F5` / `#F2EEEC` / `#272320`, `#141110` |

  So: "warm paper" is `Paper` (on `Neutral` or `Stone`); "cool and technical" is `Zinc` or `Mist` at `Soft`; `Soft` on
  the `Neutral` base changes nothing, so pick a base with it.
- `Contrast::High` keeps the secondary ink at Lc 75 and the tertiary at Lc 60 on the canvas, the well and the pill,
  doubles every hairline's strength, and sets each step of the fill ladder 1.5 times further off the canvas. Use it
  for a terminal, an operations console, or wherever every word must be read at a glance.
- The states (`danger`, `positive`, `warning`) are moved with the canvas so they still read as words on it (on
  the grey desk of `RecessedLight` the danger is `#C4242A`, not the default's `#C7272C`). Never write a state's hex.
- `canvas_tone` says how bright the canvas is and how the panels and floating steps stand over it: grey levels, taken
  through the same `base`, `neutral` and `contrast` as any other. Measured on the default base and contrast:

| `CanvasTone` | Drawn in | Canvas | Sidebar | Dialog, sheet | Raised card, popover | Menu | Well (a filled field) | Pill | Ink / 2nd / 3rd on the canvas (`Lc`) |
|---|---|---|---|---|---|---|---|---|---|
| `Standard` (default) | light and dark | `#FFFFFF` / `#121212` | `#EFEFEF` / `#090909` | `#FFFFFF` / `#1C1C1C` | `#FFFFFF` / `#262626` | `#FFFFFF` / `#292929` | `#F6F6F6` / `#2C2C2C` | `#EFEFEF` / `#323232` | 102, 83, 67 / 103, 63, 39 |
| `OledBlack` | dark only | `#000000` | `#000000` | `#121212` | `#181818` | `#1C1C1C` | `#242424` | `#2C2C2C` | 103, 63, 40 |
| `ElevatedDark` | dark only | `#1E1E1E` | `#2C2C2C` | `#282828` | `#2C2C2C` | `#303030` | `#383838` | `#3E3E3E` | 101, 63, 38 |
| `RecessedLight` | light only | `#F0F0F0` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#E8E8E8` | `#E2E2E2` | 93, 75, 58 |
| `InsetLight` | light only | `#FCFCFC` (the inset page) | `#F2F2F2` (the shell) | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#F3F3F3` | `#EFEFEF` | 100, 82, 65 |
| `Branded` | dark, whatever `dark` says | the brand's hue, deep: `#38023A` from the seed `#4A154B`, `#131453` from `#5865F2`, `#001F45` from the default blue | a step over it: `#48134A` | another (`#521D52`) | `#582359` | `#5C285C` | `#602D60` | `#673767` | 101, 66, 51 (aubergine) |

  - A dark tone draws only a dark look and a light one only a light look: in the other look the preset draws
    `Standard`. A product that has both (a grey desk by day, lifted greys by night) says the tone with the look:
    `p.with_dark(dark).with_canvas_tone(if dark { ElevatedDark } else { RecessedLight })` (§7.2).
  - `OledBlack` is a black shell whose panels are told apart by their fill alone (`#121212`, `#181818`), each step a
    little over the one before: put content on a `Card` or a `Surface`, not on the bare shell.
  - `RecessedLight` turns the page grey and every panel, sidebar, card, menu and dialog white. The accent is held to
    Lc 55 on the grey canvas too (the default blue is drawn `#0083FB` there).
  - `Branded` takes every grey of the look into the brand's hue (the accent's where no brand is said), deep, at an
    OKLCH chroma of at most 0.11, its inks kept readable as any look's are. It is a ground for a panel far more often
    than for a window: a branded sidebar is `Sidebar(look=SidebarLook::Branded)` (§3), not a preset for the page. Its
    `inverted()` is the standard light look.
  - `InsetLight` is the reverse of `RecessedLight`: a grey shell (the sidebar and the window's chrome `#F2F2F2`) round
    a near-white page set into it (`#FCFCFC`), what floats pure white. The page is drawn by
    `Surface(kind=SurfaceKind::InsetPage)`: the canvas's fill, the rule (`#E6E6E6`) as its hairline, a crisp lift
    (`SurfaceLift::Crisp`, `0 1px 1px` with no halo at its sides), `inset_page_r` round (moved by `RadiusOverride`).
    In dark it draws `Standard`.
  - Switching the tone is colours alone: nothing is laid out.

### 2.2 Accent and main action

- An `AccentColor` is a pair, light and dark, each off its hue's scale (`TOKENS.md` §2.1, §2.2). A brand's own colour
  is one seed: `preset.with_brand(0x0F766EFFL)`. The seed is the only colour an app ever writes (with the brand's own
  ink, where it has one).
- The theme holds the accent in two roles, and a brand may differ between them:
  - **`Theme::accent`**: the accent as words, a link, a chosen mark and the focus ring. `brand_pair` makes it: in
    light the seed, darkened only as far as it must be to read Lc 55 on the canvas; in dark the seed at 0.9 of its
    chroma, lightened to Lc 45. The hue is kept.
  - **`Theme::accent_fill`**: the accent as a solid ground that holds words. It is the brand's own colour as it is,
    though too light to be words, wherever it stands apart from the canvas (`accent_fill_least`, 0.08 in OKLab); else the
    accent. `Theme::on_accent_fill` is what reads on it: the brand's own ink where the preset says one (`brand_on`,
    held to Lc 60); else white where white reads Lc 60; else a deep ink of the fill's own hue at Lc 60 or better.
  - What stands on the fill: a filled button (`ButtonKind::Accent`, `IconButtonKind::Accent`,
    `ButtonStyle::new(Tone::Accent, Emphasis::Solid)`), the call to action under `CtaSource::Accent`,
    `SurfaceTone::Solid(Tone::Accent)`, a solid selection (`SelectionTone::Solid`), a bold menu row
    (`MenuAccent::Bold`) and a scrubber's played part (`SliderLook::Scrubber`). Everything else (a link, a tinted
    wash, an outline, a tab's underline, a standard slider, a `Badge`, the focus ring) is drawn in `Theme::accent`.
- Measured on the default canvases, light then dark (`Lc` of the accent on the canvas; of the ink on the fill):

| Seed | Accent, light | Fill and what reads on it, light | Accent, dark | Fill and what reads on it, dark |
|---|---|---|---|---|
| lime `#9FE870` | `#63A92D` 55 | `#9FE870`, `#163100` 76 | `#A4E67C` 80 | the same |
| green `#1ED760` | `#00AE49` 55 | `#1ED760`, `#003310` 62 | `#42D46B` 65 | the same |
| yellow `#FFD400` | `#B49500` 55 | `#FFD400`, `#322800` 78 | `#FBD53F` 82 | the same |
| blue `#0D99FF` | `#0D99FF` 56 | `#0D99FF`, white 61 | `#2F9AF5` 45 | the same |
| coral `#F2545B` | `#F2545B` 60 | `#F2545B`, white 66 | `#F4676A` 45 | the same |
| indigo `#5B5BD6` | `#5B5BD6` 76 | `#5B5BD6`, white 82 | `#838BFD` 45 | the same |
| teal `#0F766E` | `#0F766E` 77 | `#0F766E`, white 82 | `#56A39A` 45 | the same |
| aubergine `#4A154B` | `#4A154B` 100 | `#4A154B`, white 103 | `#BA84B9` 45 | the same |

  Read three things off it. A light brand (lime, green, yellow) keeps its own colour on every filled control and takes
  a deep ink of its own hue: never white. A brand white reads Lc 60 on (the blue, the coral and deeper) keeps white in
  both looks. A deep brand (aubergine) as the dark look's fill hardly leaves the canvas: keep the call to action in ink
  (`CtaSource::Ink`) for such a brand, or look at the picture before you promise it.
- `brand_on` is the brand's own ink on its fill: `with_brand_on(0x163300FFL)` on the lime keeps `#163300` (Lc 76),
  black on the green reads Lc 68. It is kept only where it reads Lc 60 (`accent_fill_on_least`); an ink that does not
  is moved along its lightness till it does. So it is for a brand's real
  ink on a light fill, never a way to force white onto one.
- `cta` says where the one main call to action takes its colour: `Ink` (default: `#0D0D0D` light, `#F5F5F5` dark) or
  `Accent` (the brand leads: `Theme::accent_fill` with `Theme::on_accent_fill` on it). A component is not told:
  `Button(kind=Ink)` stays the main action, the preset draws it.
- Without a brand the fill is the accent's solid step (`AccentColor::fill`, `S9`, the same in light and dark): white reads
  Lc 64 to 72 on it, but on `Amber`, `Yellow` and `Lime`, whose solids are light and take a deep ink of their own hue (Lc 63 to 77). These
  are APCA's; where a product must report WCAG 2, take its ratio with `contrast` (white on `Blue` is 3.6:1) and choose a
  deeper seed or the ink call to action if 4.5:1 is asked for.

  For a seed, measure it: `apca(th.on_cta, th.cta)` and `apca(th.on_accent_fill, th.accent_fill)` with
  `th = Theme::from_preset(preset)`, in light and in dark.
- `chart` is an accent of its own (charts draw five inks from it). With a brand seed, set `chart` to the nearest
  `AccentColor` so the charts stay in the family.
- One accent. A second hue comes only from a state's tone or, for a subtree, another seed through `provide_look` (§3).

### 2.3 Edges and fields

| `EdgeStyle` | Width | Colour | What changes with it |
|---|---|---|---|
| `Hairline` (default) | 1pt | black 8.6% / white 10.2% | a floating surface and a raised card are edged (a field and an outlined button too); a well and a pill are not |
| `None` | 0 | clear | nothing is edged; a field is filled with the well's grey instead, its line coming back at 1pt under the pointer and the keys; a key cap loses its outline; a chip keeps its rim (it is drawn by its rim alone) |
| `Line` | 1pt | the ink at 14% | everything above, and a well and a pill take the line too; a menu takes the look's rim |
| `Bold` | 2pt | the ink | a frame round every surface, control and field; an outlined button's edge is 2pt |

Every edge is drawn inside its box, so switching it lays nothing out. A control's outline is never thinner than 1pt
where there is one (`Theme::outline_w`). One surface may say an edge of its own over the look's: `Surface(edge=…)`,
`Card(edge=…)`.

A text field has two choices of its own (every text control and field-like trigger: `Input`, `Textarea`,
`SearchField`, a select's and a picker's face):

| | At rest | With the keys in it |
|---|---|---|
| `FieldStyle::Outlined` (default) | the clean fill (white; `#181818` in dark) edged by the look's line | the same line turned as `focus_style` says |
| `FieldStyle::Filled` | the well's grey with no edge (`#F6F6F6` / `#2C2C2C`; `#E8E8E8` on `RecessedLight`, `#383838` on `ElevatedDark`), its line coming only with the pointer and the keys | the same |
| `FocusRingStyle::Ink` (default) | | the line a deep grey (the ink at 50% light, 45% dark), no wider: Lc 58 on the white field, 32 in dark |
| `FocusRingStyle::Accent` | | the line the focus colour (`Theme::focus`), 1.5pt (`field_accent_focus_w`), grown inside the box, held to Lc 30 on the field's own fill: `#0E87FF` Lc 62 on white, 57 on the filled grey |

Say both with `with_fields(field_style, focus_style)`. Nothing is laid out by either. A filled field's deep grey line
is the quietest of the four (Lc 50 on `RecessedLight`'s `#E8E8E8`): pair `Filled` with `Accent`, as the tools that
draw filled fields do. `EdgeStyle::None` fills fields whatever `field_style` says.

### 2.4 Finish, lift and menus

| `Finish` | Raised (a card, a key cap) | Floating (a popover, a menu) | Overlay (a dialog) | Key cap light |
|---|---|---|---|---|
| `Keycap` (default) | blur 0.75, down 0.75, black 5% | blur 8, down 4, black 6% | blur 18, down 8, black 10% | a faint light along a filled control's top |
| `Flat` | none | none | as `Keycap` (a dialog must stand apart) | none |
| `Soft` | blur 1.5, down 1.1, black 6% | blur 16, down 6, black 7.5% | blur 36, down 12, black 12% | none |
| `Hard` | no blur, down 2, the ink at 90% | no blur, down 3 | no blur, down 4 | none |
| `Tactile` | no blur, down 2 (a key 3), a soft grey or the key's own colour a step darker; a key goes down into it as it is pressed | as `Keycap` | as `Keycap` | none |

(Light look; in dark each is deeper, `TOKENS.md` §3.) A surface with neither an edge nor a lift would be lost on its
page, so `EdgeStyle::None` with `Finish::Flat` is drawn `Soft` (`normalized`): say `Soft` yourself when that is what
you mean. `material` stays `Solid` unless the brief asks for glass; `LiquidGlass` turns floating chrome only, and the
system's "less transparency" draws it solid again.

Look for the finish in your pictures before you promise it. Measured in offscreen pictures on macOS: the `Keycap`, `Soft` and `Hard` lifts are all drawn (a `Hard` one, no blur, as its outline filled in the
ink and dropped straight down under a button and a card).

A menu (a `DropdownMenu`'s, a `ContextMenu`, a `Menubar`'s, an `EditMenu`'s, a `NavigationMenu`'s panel) has two
choices of its own, said together with `with_menus(menu_look, menu_accent)`:

| `MenuLook` | The menu is drawn |
|---|---|
| `Default` (default) | in the look of what opens it |
| `Inverted` | in the other look: a dark menu over a light window, a light one over a dark window |
| `Translucent` | of liquid glass whatever the suite's material; solid again where the system asks for less transparency |

| `MenuAccent` | The lit row (the pointer on it, the keys on it) |
|---|---|
| `Subtle` (default) | a quiet wash of the press, its words as they are |
| `Bold` | the accent's solid fill (`Theme::accent_fill`), its words, glyphs, ticks and shortcuts in what reads on it (`Theme::on_accent_fill`) |

The library opens every menu in `SuitePreset::menu_preset()` of its holder; a submenu is never turned twice. A look
whose menus are dark in both looks says `Inverted` in light and `Default` in dark (§7.2): `Inverted` on a dark window
gives a light menu. Colours alone, and a lit row still turns on the frame the pointer reaches it.

### 2.5 Shape and density

One `DesktopStyle` says both, each a move along a ladder (never off it):

| Style | Corners | Controls | Gaps | A control's corner / a card's | 8 / 12 / 16 gap becomes |
|---|---|---|---|---|---|
| `Vega` (default) | as said | at their role's corner | as said | 8 / 12 | 8 / 12 / 16 |
| `Nova` | as said | role corner | a step tighter | 8 / 12 | 6 / 8 / 12 |
| `Sera` | a step squarer | role corner | as said | 6 / 8 | 8 / 12 / 16 |
| `Mira` | a step squarer | role corner | a step tighter | 6 / 8 | 6 / 8 / 12 |
| `Lyra` | every corner square | square | as said | 0 / 0 | 8 / 12 / 16 |
| `Rhea` | a step rounder | capsules | as said | capsule / 16 | 8 / 12 / 16 |
| `Maia` | a step rounder | capsules | a step roomier | capsule / 16 | 12 / 16 / 20 |
| `Luma` | two steps rounder | capsules | a step roomier | capsule / 20 | 12 / 16 / 20 |

Because a style moves gaps and corners, a screen reads them through the theme (`theme(v).gap(sp_12)`,
`theme(v).corner(r_m)`): a bare `sp_12` ignores the style and the adapted look comes out half-dressed.

Where a product's corners and its density do not go together as one of the eight styles has them (compact rows with
round cards, roomy rows with square ones), say the corners apart with `with_radius(…)`. It replaces the style's
corners and leaves its gaps and its controls' shape alone; every corner stays a step of the ladder:

| `RadiusOverride` | A role of 4 / 6 / 8 / 10 / 12 / 16 is drawn | A control's corner (a button at `M`) |
|---|---|---|
| `Auto` (default) | as the style says | as the style says |
| `None` | 0 / 0 / 0 / 0 / 0 / 0 | 0 (and every round end: a pill, a switch, a badge) |
| `Small` | 4 / 4 / 6 / 8 / 8 / 12 | 6 |
| `Medium` | 4 / 6 / 8 / 10 / 12 / 16 (the roles as said, whatever the style) | 8 |
| `Large` | 8 / 12 / 16 / 16 / 20 / 20 | 16 |

`with_control_shape(ControlShape::Capsule)` makes every button, icon button and toggle of the suite round-ended,
whatever its style and corners (with `RadiusOverride::None` too: square cards, pill buttons). A style that already
rounds its controls (`Rhea`, `Maia`, `Luma`) keeps them capsules under `Small`, `Medium` and `Large`. One control
alone may be a capsule: `Button(shape=ControlShape::Capsule)` (square in a look that squares every corner). Corners
and shapes are drawn, never laid out.

The chrome's own measures are a choice of their own, apart from the style's density: `with_metrics(MetricsProfile::…)`
(`TOKENS.md` §9.1). Reach for it when a product's working chrome has a measure of its kind, never to pass a height to a
component:

| Profile | Reach for it when the product | What turns |
|---|---|---|
| `Standard` (default) | is a calm desktop app | nothing: every measure as drawn |
| `DesignTool` | is a canvas editor with a floating tool dock and a layers panel | the toolbar floats on a layered lift with `32pt` tools on wells, full rules between groups, a tool on in the accent; layers `32pt` a row, `24pt` a level, flush; a compact segmented control |
| `Workspace` | is an issue tracker or a docs tool | `32pt` menu rows whose words lift with their glyph as they are lit; `50pt` table rows; floating surfaces on a layered lift |
| `Media` | is a player or a catalogue | `56pt` track rows under a head in spaced capitals |
| `Dense` | is an inspector, a terminal or a trading desk | `24pt` menu and tree rows, a compact table and segmented control |

How close controls and rows stand is said apart from both: `with_density(Density::Compact)` for a dense workbench read all
day (a button and a field 28, a table's row 32), `Density::Comfortable` for a roomy window or a touch screen (36, 40);
`TOKENS.md` §9.2. A dense inspector in a calm window is `provide_look` on that part alone, never a smaller `size=` on
each control in it.

A layered lift (a contact shadow and a hairline ring over the one soft shadow, `Elevation`) comes with `DesignTool` and
`Workspace` under a `Keycap` or `Soft` finish; a `Flat` or `Hard` finish keeps its own lift alone.

### 2.6 Type and icons

`heading` and `body` each take `Inter` (carried in the library), `System`, `Mono`, or `Brand`, the app's own
face given once before the first word is drawn:

```pion
///| The app's own typeface, given to the library once.

import "desktop_tokens"

///| The face's file, carried in the app: TrueType or OpenType; a variable one draws every weight from its axis.
let brand_font : ImmBytes = include_bytes("../fonts/Brand.ttf")

///| Call first in `main`, before a window is made: words of a preset whose faces say `FontChoice::Brand` are set in it.
///| Never given, they are drawn in the host's fallback face.
pub fn provide_faces() -> Unit {
  desktop_tokens::provide_brand_face(brand_font.to_bytes())
}
```

The sizes stay on the type ladder (11 to 24pt) in every face; tracking is Inter's own table and is left at zero in any
other face. Dense screens want `tabular=true` on every figure.

`icons` picks Invar's own set or one of the four open-source ones. Invar's is one set in many looks: `icon_variant`
says its corners, its line, its fill and its stance, and `with_icon_manner` says all four and the feel in one word. Start
from the word, by what the product is for:

| `IconManner` | For | Icons | Feel |
|---|---|---|---|
| `Plain` (default) | tools, work | a round line of 1.5 | `Restrained` |
| `Playful` | games, children, rewards | a heavy round line over a paler body | `Lively` |
| `Athletic` | sport, speed, live scores | heavy and solid, cut corners, leaning forward | `Brisk` |
| `Technical` | instruments, engineering, terminals | a fine line with cut corners over a paler body | `Brisk` |
| `Soft` | health, home, social | a heavy round line | `Lively` |
| `Editorial` | reading, news | a fine line, nearly square | `Restrained` |

One manner for one app, and the rest of the suite with it: round icons beside square buttons, or fine ones beside heavy
titles, are wrong however good each is. A part of a page has a manner of its own only where it is another product, a
preview or a game in a chat (§3, a part in another look). `DESKTOP_SHOTS_ONLY=icons-manners` draws six small apps, each in
its manner. More on choosing, and one choice of a manner said otherwise: `skills/invar-icons/STYLES.md`.

`display_weight` says how heavy the display words are: the titles (`Title1`, `Title2`, `Title3`: `Title(level=1…3)`
and any `Label` in those styles) and a metric's figures (`MetricCard`, `StatCard`, `KpiChart`).

| `DisplayWeight` | Titles | A metric's figures |
|---|---|---|
| `Semibold` (default) | 600 (`w_semibold`) | 700 (`w_bold`) |
| `Bold` | 700 (`w_bold`) | 800 (`w_heavy`) |
| `Black` | 800 (`w_heavy`) | 900 (`w_black`) |

A weight said on a word (`weight=`) is kept. Nothing else gets heavier: a `Headline`, a button's words and running
words stay as they are, so a heavy look is heavy where a brand's own is (its headlines and its numbers), not
everywhere. Inter Variable draws every one of these weights. Switching it sets those words anew: laid out once, then
the window rests.

### 2.7 Motion character

| `MotionFeel` | Every spring | A way that moves or sizes something | A colour or an opacity |
|---|---|---|---|
| `Restrained` (default) | as said (`Micro` 0.12 s, `Small` 0.16, `Medium` 0.22, `Large` 0.26; critically damped) | lands without passing its end | the same |
| `Lively` | 1.15 times slower (0.14, 0.18, 0.25, 0.30 s) | damping 0.8: a touch of give past its end, settling back | never passes its end |
| `Brisk` | in 0.8 of its time (0.10, 0.13, 0.18, 0.21 s) | lands without passing its end | the same |
| `Instant` | there at once, no fade | at once | at once |

The feel is read once as each way sets out, so switching it draws nothing. It changes how things travel, never whether
the contract holds: `tree_laid == 0` on a frame of motion, every way taken up from where it is drawn, Reduce Motion
arriving at once, and nothing animated for what a key calls up or a pointer sweeps, in every feel.

## 3 Past the preset: by role, never by value

The preset dresses the whole window. Where one part of a screen must stand apart, say its role; the theme turns the
role into colours. An app passes no colour, width, radius or shadow to a component.

| Need | Say | What is drawn |
|---|---|---|
| A button that is not one of the eight kinds: a tinted accent, an outlined danger, a solid positive | `Button(style=ButtonStyle::new(Tone::…, Emphasis::…))` | `Tone`: `Neutral` · `Ink` · `Accent` · `Danger` · `Positive` · `Warning`. `Emphasis`: `Solid` (the tone's ground, what reads on it) · `Tinted` (a wash of it, 12% light / 22% dark, its words in it) · `Outline` (a key cap edged in it) · `Quiet` (the well's grey) · `Plain` (no ground till the pointer comes) · `Dashed` (a dashed hairline, no ground till the pointer comes, its words a step quieter). Its words keep Lc 45 on its ground in every look. `kind` still says its role and haptic; a style a kind already has is drawn as that kind |
| The same for a dialog's answer | `DialogAction::new(label, on_press=…, kind=…, style=…)` | as above |
| One round control in a look whose controls are not | `Button(shape=ControlShape::Capsule)` | round ends |
| A surface in a colour: a brand's card, a warning strip, a tinted note | `Surface(tone=…)`, `Card(tone=…)` with `SurfaceTone::Tinted(tone)` or `Solid(tone)` | `Tinted`: its kind's fill washed with the tone, its words in the theme's inks. `Solid`: the tone's fill (for `Tone::Accent` the brand's own colour, `Theme::accent_fill`); every `Label`, `Glyph`, tab, ghost button and link inside reads in what reads on it (`ink_on`), a control with a ground of its own keeps the theme's inks. Pass no ink to what it holds |
| A colour fading down a surface: a cover's colour over a playlist's header, a brand's feature card | `Surface(tone=SurfaceTone::Wash(tone))`, `Card(tone=…)` | its kind's fill under the tone's fill at 32% (light) or 48% (dark) along its top, fading straight down to nothing at its foot, within its corners: the one gradient the library draws. The primary ink is held to Lc 75 on the wash's top (the wash is thinned where it must be); the quieter inks are not (the secondary ink can fall under its floor on a wash in dark), so set what stands in the washed top in the primary ink. A colour other than the look's accent or a state: another seed through `provide_look` on the box round it (§7.1) |
| One surface with an edge the look does not draw | `Surface(edge=EdgeStyle::…)`, `Card(edge=…)` | that edge, in the theme's colours |
| The sidebar's standing | `Sidebar(look=SidebarLook::…)` | `Recessed` (default: its own grey, a step under the page in light, darker in dark) · `Flush` (the page's canvas, one plane) · `Inverted` (the other look: dark beside a light page, light beside a dark one) · `Branded` (the brand's deep colour, the accent's where no brand is said, in either look: `#48134A` from the seed `#4A154B`, its words Lc 99 on it, its chosen row `#58295A`; rows, tips and menus opened from it take it on) |
| A face that is not a disc | `Avatar(shape=desktop_tokens::AvatarShape::Rounded)` | a rounded square, its corner by its size on the ladder (4 at 24pt, 8 at 32pt, 12 at 48pt), moved by the look's corners; `Circle` is the default |
| A media player's progress line | `Slider(look=desktop_tokens::SliderLook::Scrubber)` | the same 4pt track, its played part in the accent's fill (`Theme::accent_fill`: a brand's own colour), a 12pt round knob for the standard 16pt one; pressed, dragged and stepped by the keys as any slider |
| A tab strip that carries the accent | `Tabs(tone=Tone::Accent)` | the underline in the tone, or the chosen pill washed with it |
| A badge heavier or lighter than its kind | `Badge(emphasis=Emphasis::Solid)` or a lighter one | a solid capsule, or a soft wash |
| A whole part of the screen in another look: a dark hero, a high-contrast panel, a partner's card, a panel on the brand's deep colour, a preview of another product | `desktop_tokens::provide_look(v, fn(held) { held.inverted() })`, `.with_contrast(…)`, `.with_brand(seed)`, `.with_edge(…)`, `.branded()`, `.with_canvas_tone(…)`, `.with_icon_manner(…)` | the holder's preset changed and the theme made from it again, so its dark twin, contrast and presses come with it; a dialog or a menu opened inside takes it on. Call it before `v` holds anything |

`provide_look` changes a preset, never a colour. If what you need cannot be said as a preset or a role, it is missing
from the library: §4 step 3.

## 4 The protocol, five steps

1. **Read the brief into the seven axes.** Write one line an axis: what the person said (or what their product type
   implies), and the choice it lands on. An axis nobody spoke to stays at its default. Start from the nearest of the
   five product looks if one is close (`SuitePreset::warm_paper()`, `finance_high_contrast()`, `brand_saas()`,
   `brutalist()`, `consumer_soft()`), then turn what differs. Where the brief names a product to match, read the axes
   off that product's own values instead of its adjectives (§7).
2. **Say it as one preset, in one place.** One function returns the app's `SuitePreset`; `provide_suite` gives it to
   the window before the window holds anything. The brand seed (and the brand's own ink, where it has one) is the
   only colour literal in the app. Keep its code
   (`preset.encode()`) beside it: it names the look in a review or a bug report.
3. **Past the preset, by role.** Where a part must stand apart, use §3. If neither the preset nor a role can say it
   (a gradient that is not a wash from the top, a second brand hue on one button, a press that scales), do not draw it
   in a page and do not reach
   under the public components: build what the library can say, tell the person what is missing, and propose it to
   the library as a preset choice or a role (token first, then an atom; the repository's `AGENTS.md`).
4. **Hold Layer A, in light and dark.** Run the gates of §8 on every adapted screen in both looks. They measure in the
   look's own style (its corners, gaps, focus ring and contrast), so a failure is a real fault, not the default's
   taste. Fix the screen, or step back along the axis that caused it (§5).
5. **Show it and say it.** Offscreen pictures at 3x, the same screen and data in the default look and in the adapted
   one, light and dark (drawn by Invar's own renderer, `film::picture`). With them, three lines: which axes you turned and to what; what Layer A
   held back and the nearest thing you did instead; what the library could not say.

## 5 When a brief meets Layer A

Layer A wins, always. Take the nearest value inside it, and say so in plain words; never bend it silently, and never
quietly fall back to the default look either.

| The brief asks | Layer A holds | The nearest sound thing | Say |
|---|---|---|---|
| Pure brand yellow `#FFD400` on a white page | the accent as words, a link and the focus ring reads Lc 55 on a light canvas, 45 on a dark one; words on a brand's fill read Lc 60 | `with_brand(0xFFD400FFL)`: every filled control and solid card is `#FFD400` as given, with `#322800` on it (Lc 78); as a link, a chosen mark and the focus ring it is `#B49500` in light and `#FBD53F` in dark | "Your yellow is kept as it is wherever it is a fill. As a link or a focus ring on white it is deepened so it can be seen." |
| White words on a light brand's button (lime `#9FE870`) | words on a brand's fill read Lc 60 | white on the lime is Lc 25: the label is drawn in a deep ink of the brand's own hue (`#163100`, Lc 76). A mid brand keeps white (blue `#0D99FF` Lc 61, coral `#F2545B` Lc 66) | "White does not read on your colour. The label takes a deep ink of the colour's own hue; give your brand's own ink (`with_brand_on`) if it has one, or a deeper seed if the label must be white." |
| 9pt type to fit more rows | no prose under 11pt; a micro step (9, 10pt) is a chrome role's alone (`TextRole`) | `Caption` (11pt) with `Mira` or `Nova`, `with_density(Density::Compact)`, tabular figures; 9–10pt only for a tag, a badge, a key cap, a ruler's tick (`Tag`, `Label(role=)`) | "Density comes from gaps and row heights, not from running words under 11pt." |
| A status block of a fixed width with words laid over it ("Exceeded limit 329%" in a 72pt block) | words stay inside their ground, `tag_pad_min` clear, held by it (`ink_in_ground_faults`, `sibling_text_ground_faults`) | `Tag(parts=fn() { [Words("Exceeded limit"), Strong("329%")] })`: as wide as its words, a `max_width` to cut a long one | "A tag grows with its words; it is never given a width they do not fit." |
| 20pt icon buttons, edge to edge | a pointer target is at least 24pt | `IconButtonSize::Compact` (24pt) | |
| No focus rings, they spoil the look | the keyboard's focus is always seen: at least 1.5pt, Lc 30 | the ring in the look's accent | "Focus rings stay; they take your accent." |
| Everything animates, menus and the palette too | what a key calls up or a pointer sweeps is answered on the next frame | `MotionFeel::Lively` for what travels; the palette, a menu by its key and highlights stay at once | |
| Buttons that bounce or shrink when pressed | a press is shown at once, lays nothing out, reads `press_shown()` | the press stays a colour; `Lively` gives sliding and resizing things their give | "Press feedback is a colour in this library at this revision." |
| No borders and no shadows at all | a surface must end somewhere | `EdgeStyle::None` + `Finish::Flat` is drawn `Soft`; a field is filled | "Cards keep a soft lift so they can be told from the page." |
| Glass everywhere | glass in one atom, no blur at rest, solid where the system asks | `material: LiquidGlass`: floating chrome only | |
| A gradient hero, a hex for one card | no value passed to a component; painting only in atoms | a wash from the top in one tone (`SurfaceTone::Wash(Tone::Accent)`), a solid (`Solid(Tone::Accent)`), another seed through `provide_look` | "One colour fading down a surface is a role. Two hues, a diagonal or a mesh are not sayable in the library today; proposed as a role." |
| The product's exact sidebar hex (`#3F0E40`) | no value passed to a component | `Sidebar(look=SidebarLook::Branded)` on the brand's seed: `#48134A` from `#4A154B`, the brand's hue, deep, its words kept readable | "The sidebar is derived from your brand's colour, not copied: it lands a shade off your hex, and stays readable when the brand changes." |
| A pure black shell in the light look too, or one look's greys in the other | a canvas tone is one look's: a dark tone draws only a dark look | say the tone with the look (`with_canvas_tone` beside `with_dark`), or make the product one look by nature (`.with_dark(true)`) | |
| Quiet grey words on a gradient header | words read on what they stand on | the primary ink in the washed top (held to Lc 75 there); quieter words under it | |
| Equal left/right CSS padding on an icon+text pill or button | optical alignment & visual centre of gravity: an asymmetric glyph+words container must tighten the glyph side so visual weight stays centred | `capsule_sides(pad, lead_clear=, trail_clear=, lead_glyph=, trail_glyph=)` (`capsule_glyph_bias` 0.25, 3:4 optical ratio; pure-words ends stay symmetric) | "Icon ends are tightened optically so the pill's visual centre of gravity sits in the middle, never pulled toward the icon." |
| The same tightening on a micro tag (16pt, `pad` 6pt) | a compact capsule keeps its glyph's ink as far in as its words; the bias only crowds it | `capsule_sides(..., compact=true)` (automatic at `capsule_compact_pad`) | "On a tag this small the icon is not pulled in: it would touch the end." |
| Every icon in every button nudged "optically" / a play icon pushed hard to the right | optical centring is a per-glyph judgement: a symmetric glyph centres by geometry, a directional one moves half way, a vector already balanced is left alone, never twice (`optical-overcomp`) | `optical=.Auto` only on a directional glyph alone in its control; `.Off` for the rest or a balanced vector; a look's strength through `SuitePreset::with_optical_strength` (`Off` / `Balanced` / `Full`); the boundaries in `SKILL.md` §9 | "Directional icons sit half way between their box's middle and where they weigh; a full push reads off to the tip." |
| A phone's look on the desktop (44pt rows, bottom tabs) | Desktop and Mobile never mix | the desktop ladders; `Maia` or `Luma` for the roominess | |

## 6 Recipes

Five product types, each a preset and a page. They share one window, so the differences below are the look alone.
Rename the pieces, keep the structure.

### 6.0 The window they stand in

```pion
///| The window every recipe stands in: one preset, a sidebar standing as `look` says, and a page.

import "desktop_tokens"
import "desktop_ui"
import "invar_icons"
import "signals"
import "view"

///| The sidebar's places.
fn style_frame_groups() -> Array[desktop_ui::SidebarGroup] {
  [
    desktop_ui::SidebarGroup::new("", items=[
      desktop_ui::SidebarItem::new("home", "Home", icon=invar_icons::home()),
      desktop_ui::SidebarItem::new("inbox", "Inbox", icon=invar_icons::inbox(), badge="3"),
      desktop_ui::SidebarItem::new("files", "Files", icon=invar_icons::folder()),
    ]),
  ]
}

///| A window in `preset`, its sidebar standing as `look` says, `page` laid down its page.
#render_thread
pub fn StyledWindow(
  root : view::View,
  preset~ : signals::Signal[desktop_tokens::SuitePreset],
  look~ : desktop_ui::SidebarLook = desktop_ui::SidebarLook::Recessed,
  page~ : (view::View) -> Unit,
) -> view::View {
  let place = signals::signal("home")
  let rail = signals::signal(false)
  root.box(fn(win : view::View) -> Unit {
    // (the one place the look is said: every colour, corner, edge, lift, face and spring under it follows)
    desktop_tokens::provide_suite(win, fn() { preset.get() })
    let _ = win.fill().row(view::Live::Is(true)).ground(view::Live::By(fn() { desktop_tokens::theme(win).canvas }))
    let _ = desktop_ui::Sidebar(win, groups=fn() { style_frame_groups() }, selected=fn() { place.get() }, on_select=fn(id) { place.set(id) }, rail~, look~)
    let _ = win.box(fn(p : view::View) -> Unit {
      let _ = p
      .grow(view::Live::Is(1.0))
      .min_width(view::Live::Is(Some(0.0)))
      .padding(view::Live::By(fn() {
        let x = desktop_tokens::theme(p).gap(desktop_tokens::page_x)
        (x, x, x, x)
      }))
      .gap(view::Live::By(fn() { desktop_tokens::theme(p).gap(desktop_tokens::sp_16) }))
      .lines_up(view::Live::Is(Some(view::Along::Start)))
      page(p)
    })
  })
}

///| A row of what `children` puts in it, a step of the look's gap between them, their middles lined up.
#render_thread
pub fn StyledRow(parent : view::View, children~ : (view::View) -> Unit) -> view::View {
  parent.box(fn(row : view::View) -> Unit {
    let _ = row
    .row(view::Live::Is(true))
    .gap(view::Live::By(fn() { desktop_tokens::theme(row).gap(desktop_tokens::sp_8) }))
    .lines_up(view::Live::Is(Some(view::Along::Middle)))
    children(row)
  })
}
```

### 6.1 Warm paper: a writing or reading tool

Brief: "A long-form writing app. Warm, calm, bookish. Serif headings. No shadows."

| Axis | Choice | Why |
|---|---|---|
| 1 Canvas | `Stone`, `Paper` | paper, not white: canvas `#FAF8F3` light, `#14120E` dark |
| 2 Accent | `Orange`; call to action in ink | one warm mark; the ink button stays the quietest strong thing on paper |
| 3 Edge | `Hairline` | cards still end somewhere without a lift |
| 4 Finish | `Flat` | "no shadows": nothing lifted but a dialog |
| 5, 6 Shape and density | `Maia` | a step rounder, a step roomier, capsule controls |
| 6 Type | headings `Brand` (the app's serif), body `Inter` | |
| 7 Motion | `Restrained` | calm |

Code `en4fleah`. Ink on canvas reads Lc 98 in light, 103 in dark.

```pion
///| A writing tool on warm paper.

import "desktop_tokens"
import "desktop_ui"
import "signals"
import "view"

///| The look, each axis said: the same preset as `SuitePreset::warm_paper()`.
pub fn paper_preset() -> desktop_tokens::SuitePreset {
  desktop_tokens::SuitePreset::{
    ..desktop_tokens::SuitePreset::default(),
    // (1 canvas: a warm base, kept warm at the whites: paper, not white)
    base: desktop_tokens::BaseColor::Stone,
    neutral: desktop_tokens::NeutralChroma::Paper,
    // (2 accent: orange marks what is chosen; the call to action stays ink)
    accent: desktop_tokens::AccentColor::Orange,
    chart: desktop_tokens::AccentColor::Orange,
    // (4 finish: nothing lifted but an overlay; the hairline of axis 3 is kept, so cards still end somewhere)
    finish: desktop_tokens::Finish::Flat,
    // (5 shape and 6 density: a step rounder, a step roomier, controls capsules)
    style: desktop_tokens::DesktopStyle::Maia,
    // (6 type: headings in the app's own serif, running words in Inter)
    heading: desktop_tokens::HeadingFont::{ font: desktop_tokens::FontChoice::Brand },
  }
}

///| The editor's page.
#render_thread
pub fn PaperEditor(root : view::View, preset~ : signals::Signal[desktop_tokens::SuitePreset]) -> view::View {
  // (the face `FontChoice::Brand` names, §2.6; an app calls this once in `main`)
  provide_faces()
  // (the sidebar on the page's own paper: one plane, no grey column)
  StyledWindow(root, preset~, look=desktop_ui::SidebarLook::Flush, page=fn(p) {
    let _ = desktop_ui::Title(p, text=fn() { "The slow web" }, level=2)
    // (a pull quote: the well washed with the accent, its words in the theme's own inks)
    let _ = desktop_ui::Surface(p, kind=desktop_ui::SurfaceKind::Well, tone=desktop_ui::SurfaceTone::Tinted(desktop_tokens::Tone::Accent), children=fn(q) {
      let _ = q.padding(view::Live::By(fn() {
        let x = desktop_tokens::theme(q).gap(desktop_tokens::sp_12)
        (x, x, x, x)
      }))
      let _ = desktop_ui::Body(q, text=fn() { "A page that loads in a second is a page someone reads." })
    })
    let _ = StyledRow(p, children=fn(row) {
      let _ = desktop_ui::Button(row, label=fn() { "Publish" }, on_press=fn() { () })
      // (beside the one call to action: the accent's wash, by role)
      let _ = desktop_ui::Button(
        row,
        label=fn() { "Share draft" },
        on_press=fn() { () },
        style=desktop_tokens::ButtonStyle::new(desktop_tokens::Tone::Accent, desktop_tokens::Emphasis::Tinted),
      )
    })
    // (how it reads at night: the same preset in its other look, said as a preset, never a colour)
    let _ = p.box(fn(night : view::View) -> Unit {
      desktop_tokens::provide_look(night, fn(held) { held.inverted() })
      let _ = desktop_ui::Card(night, style=desktop_ui::CardStyle::CardRaised, children=fn(c) {
        let _ = desktop_ui::Label(c, text=fn() { "Night preview" }, style=desktop_tokens::TextStyle::Headline)
        let _ = desktop_ui::Body(c, text=fn() { "The same words on dark paper." }, ink=desktop_ui::Ink::Secondary)
      })
    })
  })
}
```

### 6.2 Trading desk: a dense, high-contrast terminal

Brief: "A trading terminal. Dark, dense, numbers first, nothing moves."

| Axis | Choice | Why |
|---|---|---|
| 1 Canvas | `Neutral`, `Whisper`, `Contrast::High`, always dark | secondary ink Lc 75 at least, tertiary Lc 60 |
| 2 Accent | `Blue`; call to action in ink; buy and sell by state | the states carry the colour here, not the accent |
| 3 Edge | `Line` | panels divided by lines, wells and pills lined too |
| 4 Finish | `Flat` | |
| 5, 6 Shape and density | `Mira` | a step squarer (control 6, card 8), a step tighter (12 → 8) |
| 6 Type | `Inter`, every figure `tabular` | |
| 7 Motion | `Instant` | a price that glides is a price read late |

Code `ep05ctoo` (`SuitePreset::finance_high_contrast()`).

```pion
///| A trading desk: dense, lined, instant, high in contrast.

import "desktop_tokens"
import "desktop_ui"
import "signals"
import "view"

///| The look: the library's trading desk, always dark.
pub fn desk_preset() -> desktop_tokens::SuitePreset {
  desktop_tokens::SuitePreset::finance_high_contrast().with_dark(true)
}

///| The desk's page.
#render_thread
pub fn TradingDesk(root : view::View, preset~ : signals::Signal[desktop_tokens::SuitePreset]) -> view::View {
  let tab = signals::signal(0)
  StyledWindow(root, preset~, page=fn(p) {
    // (the chosen tab's pill washed with the accent: a role, not a colour)
    let _ = desktop_ui::Tabs(p, labels=fn() { ["Positions", "Orders", "Fills"] }, selected=fn() { tab.get() }, on_select=fn(i) { tab.set(i) }, look=desktop_ui::TabsLook::Pill, tone=desktop_tokens::Tone::Accent)
    let _ = StyledRow(p, children=fn(row) {
      let _ = desktop_ui::StatCard(row, label=fn() { "Net exposure" }, value=fn() { 1284500.0 }, format=desktop_ui::figure_format(prefix="$"), change=fn() { 0.021 })
      let _ = desktop_ui::StatCard(row, label=fn() { "Day P&L" }, value=fn() { -18240.0 }, format=desktop_ui::figure_format(prefix="$", signed=true), change=fn() { -0.014 })
    })
    // (a standing warning: the warning's own solid, its words what reads on it)
    let _ = desktop_ui::Surface(p, kind=desktop_ui::SurfaceKind::Well, tone=desktop_ui::SurfaceTone::Solid(desktop_tokens::Tone::Warning), children=fn(w) {
      let _ = w.padding(view::Live::By(fn() {
        let x = desktop_tokens::theme(w).gap(desktop_tokens::sp_12)
        (x, x, x, x)
      }))
      let _ = desktop_ui::Label(w, text=fn() { "Margin at 82% of limit" }, weight=desktop_tokens::w_medium)
    })
    // (the ticket: buy and sell by their states' tones, never a hex)
    let _ = StyledRow(p, children=fn(row) {
      let _ = desktop_ui::Button(row, label=fn() { "Buy 100" }, on_press=fn() { () }, style=desktop_tokens::ButtonStyle::new(desktop_tokens::Tone::Positive, desktop_tokens::Emphasis::Solid))
      let _ = desktop_ui::Button(row, label=fn() { "Sell 100" }, on_press=fn() { () }, style=desktop_tokens::ButtonStyle::new(desktop_tokens::Tone::Danger, desktop_tokens::Emphasis::Solid))
      let _ = desktop_ui::Button(row, label=fn() { "Cancel all" }, on_press=fn() { () }, style=desktop_tokens::ButtonStyle::new(desktop_tokens::Tone::Danger, desktop_tokens::Emphasis::Outline))
    })
    // (a statement as it will print: the same preset in its light look)
    let _ = p.box(fn(paper : view::View) -> Unit {
      desktop_tokens::provide_look(paper, fn(held) { held.inverted() })
      let _ = desktop_ui::Card(paper, style=desktop_ui::CardStyle::CardRaised, children=fn(c) {
        let _ = desktop_ui::Label(c, text=fn() { "Statement preview" }, style=desktop_tokens::TextStyle::Headline)
        let _ = desktop_ui::Label(c, text=fn() { "Closing balance 1,266,260.00" }, ink=desktop_ui::Ink::Secondary, tabular=true)
      })
    })
  })
}
```

### 6.3 Brand SaaS: the brand's colour leads

Brief: "Our brand is teal `#0F766E`. Modern SaaS. The main button is the brand. Dark sidebar."

| Axis | Choice | Why |
|---|---|---|
| 1 Canvas | default | |
| 2 Accent | `with_brand(0x0F766EFFL)`, `CtaSource::Accent`, charts `Teal` | accent `#0F766E` light (Lc 77 on white), `#56A39A` dark (Lc 45 on the canvas); a filled button is the seed itself in both, white Lc 82 on it |
| 3, 4 Edge and finish | default | |
| 5 Shape | `Vega`, the main actions capsules by `ControlShape::Capsule` | "pill buttons" without rounding every card |
| 7 Motion | `Restrained` | |

Code `end1npk5.0f766e` (an `e` code, the seed after it).

```pion
///| A SaaS product led by its brand's colour.

import "desktop_tokens"
import "desktop_ui"
import "invar_icons"
import "signals"
import "view"

///| The brand's one colour: the only colour an app writes.
pub let brand_seed : Int64 = 0x0F766EFFL

///| A partner's colour, for its own card.
pub let partner_seed : Int64 = 0x7C3AEDFFL

///| The look: the default suite led by the brand, its call to action in it, its charts in the nearest accent.
pub fn brand_preset() -> desktop_tokens::SuitePreset {
  desktop_tokens::SuitePreset::{ ..desktop_tokens::SuitePreset::default(), chart: desktop_tokens::AccentColor::Teal }
  .with_brand(brand_seed)
  .with_cta(desktop_tokens::CtaSource::Accent)
}

///| The product's page.
#render_thread
pub fn BrandHome(root : view::View, preset~ : signals::Signal[desktop_tokens::SuitePreset]) -> view::View {
  let tab = signals::signal(0)
  // (a dark sidebar beside a light page, and a light one beside a dark page: the other look, no colour said)
  StyledWindow(root, preset~, look=desktop_ui::SidebarLook::Inverted, page=fn(p) {
    let _ = desktop_ui::Tabs(p, labels=fn() { ["Overview", "Activity"] }, selected=fn() { tab.get() }, on_select=fn(i) { tab.set(i) }, look=desktop_ui::TabsLook::Pill, tone=desktop_tokens::Tone::Accent)
    let _ = StyledRow(p, children=fn(row) {
      // (the call to action: `Ink` is its role; the preset draws it in the brand; round ends whatever the style)
      let _ = desktop_ui::Button(row, label=fn() { "New project" }, on_press=fn() { () }, icon=invar_icons::plus(), shape=desktop_tokens::ControlShape::Capsule)
      let _ = desktop_ui::Button(
        row,
        label=fn() { "Invite" },
        on_press=fn() { () },
        style=desktop_tokens::ButtonStyle::new(desktop_tokens::Tone::Accent, desktop_tokens::Emphasis::Tinted),
        shape=desktop_tokens::ControlShape::Capsule,
      )
      let _ = desktop_ui::Badge(row, kind=fn() { desktop_ui::BadgeKind::Text("Beta") }, emphasis=desktop_tokens::Emphasis::Solid)
    })
    // (the brand's card: the accent itself, every word and glyph in it in what reads on it)
    let _ = desktop_ui::Card(p, tone=desktop_ui::SurfaceTone::Solid(desktop_tokens::Tone::Accent), children=fn(c) {
      // (a card is a column: lined up at its start, a button in it keeps its own width)
      let _ = c.lines_up(view::Live::Is(Some(view::Along::Start)))
      let _ = desktop_ui::Label(c, text=fn() { "Go further with Pro" }, style=desktop_tokens::TextStyle::Headline)
      let _ = desktop_ui::Label(c, text=fn() { "Unlimited projects, billed yearly." }, ink=desktop_ui::Ink::Secondary)
      let _ = desktop_ui::Button(c, label=fn() { "See plans" }, on_press=fn() { () }, kind=desktop_ui::ButtonKind::Outline)
    })
    // (a partner's card in the partner's colour: the holder's preset led by another seed)
    let _ = p.box(fn(partner : view::View) -> Unit {
      desktop_tokens::provide_look(partner, fn(held) { held.with_brand(partner_seed) })
      let _ = desktop_ui::Card(partner, tone=desktop_ui::SurfaceTone::Tinted(desktop_tokens::Tone::Accent), children=fn(c) {
        let _ = c.lines_up(view::Live::Is(Some(view::Along::Start)))
        let _ = desktop_ui::Label(c, text=fn() { "Connect Lattice" }, style=desktop_tokens::TextStyle::Headline)
        let _ = desktop_ui::Button(c, label=fn() { "Connect" }, on_press=fn() { () })
      })
    })
  })
}
```

### 6.4 Brutalist: square, bold-edged, hard

Brief: "Raw and loud. Square corners, thick black borders, hard shadows, monospace headings, yellow."

| Axis | Choice | Why |
|---|---|---|
| 1 Canvas | `Neutral`, `Contrast::High` | |
| 2 Accent | `Yellow`, `CtaSource::Accent` | a link and a mark `#8D6800` in light (the yellow's words step), `#FCE049` in dark; a filled button `#F5D31C` in both under `#312900`: §5 |
| 3 Edge | `Bold` | 2pt of the ink round everything |
| 4 Finish | `Hard` | no blur, dropped straight down in the ink |
| 5 Shape | `Lyra` | every corner square, capsules too |
| 6 Type | headings `Mono` | |
| 7 Motion | `Instant` | |

Code `eemuhyj1` (`SuitePreset::brutalist()` with its call to action from the accent).

```pion
///| A brutalist tool: square, bold-edged, hard-shadowed, instant.

import "desktop_tokens"
import "desktop_ui"
import "signals"
import "view"

///| The look: the library's brutalist, its call to action in the accent.
pub fn brutal_preset() -> desktop_tokens::SuitePreset {
  desktop_tokens::SuitePreset::brutalist().with_cta(desktop_tokens::CtaSource::Accent)
}

///| The tool's page.
#render_thread
pub fn BrutalBoard(root : view::View, preset~ : signals::Signal[desktop_tokens::SuitePreset]) -> view::View {
  StyledWindow(root, preset~, look=desktop_ui::SidebarLook::Flush, page=fn(p) {
    let _ = desktop_ui::Title(p, text=fn() { "Build 2291" }, level=2)
    let _ = StyledRow(p, children=fn(row) {
      let _ = desktop_ui::Button(row, label=fn() { "Deploy" }, on_press=fn() { () })
      let _ = desktop_ui::Button(row, label=fn() { "Logs" }, on_press=fn() { () }, kind=desktop_ui::ButtonKind::Outline)
      let _ = desktop_ui::Button(row, label=fn() { "Roll back" }, on_press=fn() { () }, style=desktop_tokens::ButtonStyle::new(desktop_tokens::Tone::Danger, desktop_tokens::Emphasis::Outline))
    })
    // (a slab of the accent, its words what reads on it: white on light's deep yellow, near black on dark's bright one)
    let _ = desktop_ui::Card(p, tone=desktop_ui::SurfaceTone::Solid(desktop_tokens::Tone::Accent), children=fn(c) {
      let _ = desktop_ui::Label(c, text=fn() { "3 checks failing" }, style=desktop_tokens::TextStyle::Headline)
      let _ = desktop_ui::Label(c, text=fn() { "lint, types, e2e" }, ink=desktop_ui::Ink::Secondary)
    })
    // (a dense log reads better in a finer frame: the holder's preset with a line for its bold edge)
    let _ = p.box(fn(log : view::View) -> Unit {
      desktop_tokens::provide_look(log, fn(held) { held.with_edge(desktop_tokens::EdgeStyle::Line) })
      let _ = desktop_ui::Card(log, style=desktop_ui::CardStyle::CardRaised, children=fn(c) {
        let _ = desktop_ui::Label(c, text=fn() { "12:04:11 build started" }, tabular=true)
        let _ = desktop_ui::Label(c, text=fn() { "12:04:52 build passed" }, tabular=true)
      })
    })
    // (one surface asked to keep a bold frame of its own, whatever the look's edge)
    let _ = desktop_ui::Surface(p, kind=desktop_ui::SurfaceKind::Well, edge=desktop_tokens::EdgeStyle::Bold, children=fn(w) {
      let _ = w.padding(view::Live::By(fn() {
        let x = desktop_tokens::theme(w).gap(desktop_tokens::sp_12)
        (x, x, x, x)
      }))
      let _ = desktop_ui::Label(w, text=fn() { "main is protected" })
    })
  })
}
```

### 6.5 Consumer soft: round, airy, lively

Brief: "A friendly consumer music app. Coral brand `#F2545B`, big round shapes, soft shadows, a bit playful."

| Axis | Choice | Why |
|---|---|---|
| 1 Canvas | `Taupe`, `Soft` | a warm lean that shows (on `Neutral`, `Soft` is the default's greys) |
| 2 Accent | `with_brand(0xF2545BFFL)`, `CtaSource::Accent` | the button is the coral as given in both looks, white on it Lc 66 (WCAG 2 says 3.39:1, under its AA: said to the person where AA is asked for, §5) |
| 3 Edge | `None` | no lines; a field is filled |
| 4 Finish | `Soft` | wider, lower lifts |
| 5, 6 Shape and density | `Luma` | two steps rounder (card 20), roomier, capsule controls |
| 6 Type | headings and body `Brand` | |
| 7 Motion | `Lively` | slower springs with a give on what moves |

Code `eogyav1n.f2545b` (`SuitePreset::consumer_soft()` on a warm base).

```pion
///| A consumer app: round, airy, soft, lively, led by its brand.

import "desktop_tokens"
import "desktop_ui"
import "invar_icons"
import "signals"
import "view"

///| The look: the library's consumer look on a warm base, so its soft greys show.
pub fn soft_preset() -> desktop_tokens::SuitePreset {
  desktop_tokens::SuitePreset::{ ..desktop_tokens::SuitePreset::consumer_soft(), base: desktop_tokens::BaseColor::Taupe }
}

///| The app's page.
#render_thread
pub fn SoftHome(root : view::View, preset~ : signals::Signal[desktop_tokens::SuitePreset]) -> view::View {
  // (its headings and its running words are both set in the app's face, §2.6)
  provide_faces()
  StyledWindow(root, preset~, look=desktop_ui::SidebarLook::Flush, page=fn(p) {
    // (a hero in the other look: a dark card on a light page, a light one on a dark page)
    let _ = p.box(fn(hero : view::View) -> Unit {
      desktop_tokens::provide_look(hero, fn(held) { held.inverted() })
      let _ = desktop_ui::Card(hero, style=desktop_ui::CardStyle::CardRaised, children=fn(c) {
        let _ = c.lines_up(view::Live::Is(Some(view::Along::Start)))
        let _ = desktop_ui::Title(c, text=fn() { "Your week in music" }, level=2)
        let _ = desktop_ui::Body(c, text=fn() { "Forty-one songs you played twice." }, ink=desktop_ui::Ink::Secondary)
        let _ = desktop_ui::Button(c, label=fn() { "Play it back" }, on_press=fn() { () }, icon=invar_icons::play())
      })
    })
    // (a promotion: the raised card washed with the brand)
    let _ = desktop_ui::Card(p, style=desktop_ui::CardStyle::CardRaised, tone=desktop_ui::SurfaceTone::Tinted(desktop_tokens::Tone::Accent), children=fn(c) {
      let _ = c.lines_up(view::Live::Is(Some(view::Along::Start)))
      let _ = desktop_ui::Label(c, text=fn() { "Three months free" }, style=desktop_tokens::TextStyle::Headline)
      let _ = desktop_ui::Button(c, label=fn() { "Claim offer" }, on_press=fn() { () }, style=desktop_tokens::ButtonStyle::new(desktop_tokens::Tone::Accent, desktop_tokens::Emphasis::Solid))
    })
    let _ = StyledRow(p, children=fn(row) {
      let _ = desktop_ui::Button(row, label=fn() { "Follow" }, on_press=fn() { () }, style=desktop_tokens::ButtonStyle::new(desktop_tokens::Tone::Accent, desktop_tokens::Emphasis::Tinted))
      let _ = desktop_ui::Button(row, label=fn() { "Share" }, on_press=fn() { () }, kind=desktop_ui::ButtonKind::Secondary)
      let _ = desktop_ui::Badge(row, kind=fn() { desktop_ui::BadgeKind::Text("New") }, emphasis=desktop_tokens::Emphasis::Tinted)
    })
  })
}
```

### 6.6 Three more briefs, preset only

```pion
///| Three more briefs, each one preset and nothing else.

import "desktop_tokens"

///| "A developer tool, dark, compact, code everywhere": tighter gaps, a cool grey, lined and flat, words monospaced.
pub fn ide_preset() -> desktop_tokens::SuitePreset {
  desktop_tokens::SuitePreset::{
    ..desktop_tokens::SuitePreset::default(),
    style: desktop_tokens::DesktopStyle::Nova,
    base: desktop_tokens::BaseColor::Zinc,
    accent: desktop_tokens::AccentColor::Violet,
    chart: desktop_tokens::AccentColor::Violet,
    body: desktop_tokens::BodyFont::{ font: desktop_tokens::FontChoice::Mono },
    edge: desktop_tokens::EdgeStyle::Line,
    finish: desktop_tokens::Finish::Flat,
  }.with_dark(true)
}

///| "Minimal, no borders, lots of air": no edge, roomier gaps, an ink accent; `normalized` lifts what would be lost.
pub fn minimal_preset() -> desktop_tokens::SuitePreset {
  desktop_tokens::SuitePreset::{
    ..desktop_tokens::SuitePreset::default(),
    style: desktop_tokens::DesktopStyle::Maia,
    accent: desktop_tokens::AccentColor::Neutral,
    chart: desktop_tokens::AccentColor::Neutral,
    edge: desktop_tokens::EdgeStyle::None,
    finish: desktop_tokens::Finish::Flat,
  }
}

///| "An internal admin that must be readable by everyone": the system's face, lined, high in contrast, no motion.
pub fn admin_preset() -> desktop_tokens::SuitePreset {
  desktop_tokens::SuitePreset::{
    ..desktop_tokens::SuitePreset::default(),
    heading: desktop_tokens::HeadingFont::{ font: desktop_tokens::FontChoice::System },
    body: desktop_tokens::BodyFont::{ font: desktop_tokens::FontChoice::System },
    edge: desktop_tokens::EdgeStyle::Line,
    feel: desktop_tokens::MotionFeel::Instant,
    contrast: desktop_tokens::Contrast::High,
  }
}
```

Their codes: `en5vh5dp`, `en1mo02c` (drawn `Soft`: no edge and no lift cannot stand, §2.4), `ep8hytke`.

### 6.7 Role parameters the recipes did not use

```pion
///| Role parameters the recipes did not use: a dialog's answer by style, a card with an edge of its own.

import "desktop_tokens"
import "desktop_ui"
import "view"

///| Asks before archiving, its commit a wash of the danger: a look `DialogActionKind` has no kind for.
pub fn ask_archive(host : desktop_ui::DialogHost, on_archive~ : () -> Unit) -> Unit {
  host.show(title=fn() { "Archive project?" }, message=fn() { "You can restore it for 30 days." }, actions=[
    desktop_ui::DialogAction::new(fn() { "Cancel" }, on_press=fn() { host.close() }),
    desktop_ui::DialogAction::new(
      fn() { "Archive" },
      on_press=on_archive,
      kind=desktop_ui::DialogActionKind::Primary,
      style=desktop_tokens::ButtonStyle::new(desktop_tokens::Tone::Danger, desktop_tokens::Emphasis::Tinted),
    ),
  ])
}

///| A raised card that keeps a line round it, even in a look that draws no edge.
#render_thread
pub fn LinedCard(parent : view::View, children~ : (view::View) -> Unit) -> view::View {
  desktop_ui::Card(parent, style=desktop_ui::CardStyle::CardRaised, edge=desktop_tokens::EdgeStyle::Line, children~)
}
```

## 7 A named product, matched

"Make it look like our player", "match this design tool", a screenshot, a brand guide. The answer is still one preset
and a few roles, but every choice is read off the product's own values and then measured against them.

What a match is, and is not:

- It is the product's **style**: its canvas and panel greys, its brand's fill and the ink on it, how its fields,
  menus, corners, faces and weights stand. Those are closed choices here, and the library lands on a product's own
  numbers where its choices were made from them (a black shell's `#121212` and `#181818` panels, a design tool's
  `#1E1E1E` / `#2C2C2C` / `#383838`, a brand's lime under its own deep green).
- It is not the product's assets: its logo, its artwork, its licensed typeface. A face the app may ship is given once
  (`FontChoice::Brand`, §2.6); one it may not is the nearest of `Inter`, `System`, `Mono`.
- It is never a hex, a radius or a shadow copied into a screen. Where the library derives a value (a branded
  sidebar's ground, a deepened link) it lands near the product's, not on it: say the difference (§5), do not patch it.

### 7.0 Reading a product into choices

Collect the product's values first (its style guide, its tokens, or a colour picker over a screenshot), then say each
one:

| The product shows | Say | What is drawn (measured) |
|---|---|---|
| A bright brand colour under dark words on its buttons (a lime, a mint, a yellow) | `with_brand(seed)`; `with_brand_on(ink)` where the brand has its own ink; `with_cta(CtaSource::Accent)` if the main button wears it | the seed as it is on every fill, the ink on it at Lc 60 or better; links and the focus ring a deepened twin (§2.2) |
| A pure black shell, panels a shade over it | `with_canvas_tone(CanvasTone::OledBlack)`, `.with_dark(true)` | `#000000`, panels `#121212`, cards `#181818`, wells and filled fields `#242424` |
| Dark greys well off black, panels lighter than the canvas | `CanvasTone::ElevatedDark` in dark | `#1E1E1E`, panels and sidebar `#2C2C2C`, wells and filled fields `#383838` |
| A grey desk under white panels | `CanvasTone::RecessedLight` in light | `#F0F0F0`, every panel, card and menu `#FFFFFF`, wells `#E8E8E8` |
| A sidebar in the brand's deep colour beside a light or dark page | `Sidebar(look=SidebarLook::Branded)` | the brand's hue, deep (`#48134A` from `#4A154B`), words Lc 99 |
| A header whose colour fades into the page | `Card(tone=SurfaceTone::Wash(tone))`; a colour that is not the look's own through `provide_look(…with_brand(seed))` round it | the tone at 32% / 48% along the top, nothing at the foot |
| Grey inputs with no border; a coloured frame on the one being typed in | `with_fields(FieldStyle::Filled, FocusRingStyle::Accent)` | the well's grey at rest, a 1.5pt frame in the focus colour inside the box |
| Dark menus over a light window; a solid highlight on the lit row | `with_menus(MenuLook::Inverted, MenuAccent::Bold)` (in dark: `MenuLook::Default`) | the menu in the other look, its lit row on the accent's fill |
| Menus of frosted glass | `with_menus(MenuLook::Translucent, …)` | liquid glass on menus alone |
| Faces drawn as rounded squares, not discs | `Avatar(shape=AvatarShape::Rounded)` | a rounded square, corner 4 / 8 / 12 by size |
| A thin progress line in the brand's colour under a small knob | `Slider(look=SliderLook::Scrubber)` | the played part in the brand's own fill, a 12pt knob |
| Pill buttons on square or lightly rounded cards | `with_control_shape(ControlShape::Capsule)`, `with_radius(…)` | capsule controls whatever the corners |
| Corners rounder or squarer than its density suggests | `with_radius(RadiusOverride::…)` over the style that has its gaps | §2.5 |
| Very heavy headlines and figures | `with_display_weight(DisplayWeight::Bold)` or `Black` | titles 700 or 800, a metric's figures 800 or 900 |
| A grey window shell round a white page set into it (Linear's 2024 and 2026 windows) | `with_canvas_tone(CanvasTone::InsetLight)` in light; the page `Surface(kind=SurfaceKind::InsetPage)` beside a `Sidebar` | shell `#F2F2F2`, page `#FCFCFC` edged `#E6E6E6`, a crisp lift |
| A drawer or dialog over a light grey veil, not a dark one | `with_scrim_tone(ScrimTone::Soft)`, or `Drawer(scrim=ScrimTone::Soft)` for one surface | white under it `#D3D4D7`; in dark black 40% |
| A card or key cap set down by a tight shadow, no grey at its sides | `Surface(lift=SurfaceLift::Crisp)` | `0 1px 1px`, spread −0.25, black 10% / 40% |

Linear's windows by generation, each said by the preset's own choices (no product enum):

| Generation | Say |
|---|---|
| 2022: a flat white page | `CanvasTone::Standard`, `with_metrics(MetricsProfile::Workspace)`, `with_radius(RadiusOverride::Small)` |
| 2024: a grey shell, a page a step squarer | `CanvasTone::InsetLight`, `with_radius(RadiusOverride::Small)`, the page an `InsetPage` |
| 2026: a grey shell, its page at the role's 6pt | `CanvasTone::InsetLight`, `with_radius(RadiusOverride::Medium)`, the page an `InsetPage` |

Each takes `with_scrim_tone(ScrimTone::Soft)` where its drawers stand on the light veil. A preset with
`InsetLight` or a soft scrim is written in an `i` code (`TOKENS.md` §10.4); every older code reads as it did.

Then hold the match to numbers, as §8 does: the values you promised are asserted against `Theme::from_preset`, in a
test, beside the gates.

### 7.1 A streaming player: a black shell, the brand's own green

The product: always dark; a black shell with `#121212` panels and `#181818` cards; a green `#1ED760` under black
words on its one main button; no lines; pill buttons; heavy titles; a playlist's header washed in its cover's colour;
a thin green progress line.

| Axis | Choice | Lands on |
|---|---|---|
| 1 Canvas | `OledBlack`, always dark | `#000000`, `#121212`, `#181818`: the product's own |
| 2 Accent | `with_brand(0x1ED760FFL)`, `with_brand_on(0x000000FFL)`, `CtaSource::Accent`, charts `Green` | the button `#1ED760` with black on it, Lc 68; links and the focus ring `#42D46B` |
| 3 Edge | `None` | no lines; panels are told by their fill |
| 4 Finish | `Soft` | (said, since no edge and no lift cannot stand, §2.4) |
| 5 Shape | `Vega` corners, `ControlShape::Capsule` | pill buttons on 12pt cards |
| 6 Type | `DisplayWeight::Bold` | titles 700 |

Code `f1qugx1gpkv.1ed760-000000`.

```pion
///| A music player matched to a streaming app: a black shell, the brand's green as it is, heavy titles, a scrubber.

import "desktop_tokens"
import "desktop_ui"
import "invar_icons"
import "signals"
import "view"

///| The brand's green: too light for words on white, kept as it is on every filled control.
pub let player_seed : Int64 = 0x1ED760FFL

///| What the brand sets on its green: black.
pub let player_ink : Int64 = 0x000000FFL

///| The colour of the cover of the playlist shown: a seed of its own, for its header's wash.
pub let cover_seed : Int64 = 0xB5651DFFL

///| The look, always dark: a black shell, no lines, capsule controls, titles a step heavier, the call to action on
///| the brand's own green under the brand's own black.
pub fn player_preset() -> desktop_tokens::SuitePreset {
  desktop_tokens::SuitePreset::{
    ..desktop_tokens::SuitePreset::default(),
    chart: desktop_tokens::AccentColor::Green,
    edge: desktop_tokens::EdgeStyle::None,
    finish: desktop_tokens::Finish::Soft,
  }
  .with_brand(player_seed)
  .with_brand_on(player_ink)
  .with_cta(desktop_tokens::CtaSource::Accent)
  .with_canvas_tone(desktop_tokens::CanvasTone::OledBlack)
  .with_control_shape(desktop_tokens::ControlShape::Capsule)
  .with_display_weight(desktop_tokens::DisplayWeight::Bold)
  .with_dark(true)
}

///| The player's page.
#render_thread
pub fn PlayerHome(root : view::View, preset~ : signals::Signal[desktop_tokens::SuitePreset]) -> view::View {
  let at = signals::signal(84.0)
  StyledWindow(root, preset~, page=fn(p) {
    // (the playlist's header: its cover's colour washed down a card from its top. The cover's seed is said as a
    // preset on this box alone, so the page's own green is untouched)
    let _ = p.box(fn(head : view::View) -> Unit {
      desktop_tokens::provide_look(head, fn(held) { held.with_brand(cover_seed) })
      let _ = head.fills_across(view::Live::Is(true))
      let _ = desktop_ui::Card(head, style=desktop_ui::CardStyle::CardRaised, tone=desktop_ui::SurfaceTone::Wash(desktop_tokens::Tone::Accent), children=fn(c) {
        // (what stands in the washed top is set in the primary ink: it is the one held readable there)
        let _ = desktop_ui::Label(c, text=fn() { "Playlist" }, style=desktop_tokens::TextStyle::Footnote, weight=desktop_tokens::w_medium)
        let _ = desktop_ui::Title(c, text=fn() { "Late shift" })
        let _ = desktop_ui::Label(c, text=fn() { "41 songs, 2 hr 38 min" })
      })
    })
    let _ = StyledRow(p, children=fn(row) {
      // (the call to action: `Ink` is its role; the preset draws it on the brand's green, the brand's black on it)
      let _ = desktop_ui::Button(row, label=fn() { "Play" }, on_press=fn() { () }, icon=invar_icons::play())
      let _ = desktop_ui::Button(row, label=fn() { "Follow" }, on_press=fn() { () }, kind=desktop_ui::ButtonKind::Outline)
    })
    // (the progress line: played in the brand's own green under a compact knob)
    let _ = p.box(fn(bar : view::View) -> Unit {
      let _ = bar.fills_across(view::Live::Is(true))
      let _ = desktop_ui::Slider(bar, value=fn() { at.get() }, on_change=fn(v) { at.set(v) }, min=0.0, max=158.0, label=fn() { "Playback" }, look=desktop_tokens::SliderLook::Scrubber)
    })
  })
}
```

What the library held back, and what to say: the product's hover (its button swells) is a colour here; its typeface
is its own (the nearest carried face is Inter, at 700); in a light look the same preset draws the standard light
greys, the green still under black, with links deepened to `#00AE49` (the product has no light look to match).

### 7.2 A design tool: a grey desk by day, lifted greys by night

The product: in dark a `#1E1E1E` canvas, `#2C2C2C` panels and `#383838` fields; in light a grey desk under white
panels; compact rows with small corners; grey filled fields framed in blue `#0D99FF` while typed in; menus that are
dark in both looks, their lit row solid blue.

| Axis | Choice | Lands on |
|---|---|---|
| 1 Canvas | `ElevatedDark` in dark, `RecessedLight` in light: said with the look | `#1E1E1E` / `#2C2C2C` / `#383838`; `#F0F0F0` under `#FFFFFF` |
| 2 Accent | `with_brand(0x0D99FFFFL)`, `CtaSource::Accent` | fills `#0D99FF`; the focus colour a little deeper on the grey desk, `#2F9AF5` in dark |
| 3 Fields | `Filled`, `Accent` | `#E8E8E8` / `#383838` at rest; with the keys a 1.5pt frame in the focus colour |
| 4 Menus | `Inverted` in light, `Default` in dark; `Bold` | dark menus in both looks (`#292929` over the desk, `#303030` at night), the lit row `#0D99FF` under white |
| 5 Shape | `RadiusOverride::Small` | a control 6, a card 8, a menu 8 |
| 6 Density | `Nova` | 8 / 12 / 16 gaps become 6 / 8 / 12 |

Codes `f21vx39ctld.0d99ff` (light), `f21o30lctlr.0d99ff` (dark). Its floating tool dock, layers panel and compact
segmented controls come with `.with_metrics(MetricsProfile::DesignTool)` (§2.5), written then in an `h` code.

```pion
///| A design tool matched to a canvas editor: a grey desk by day, lifted greys by night, filled fields framed in the
///| accent, small corners, dark menus with a bold lit row.

import "desktop_tokens"
import "desktop_ui"
import "invar_icons"
import "signals"
import "ui"
import "view"

///| The tool's blue.
pub let tool_seed : Int64 = 0x0D99FFFFL

///| The look in light or in dark. A canvas tone is one look's (a dark tone draws only a dark look) and this tool's
///| menus are dark in both, so the two are said with the look: call it again when the person's look changes.
pub fn tool_preset(dark : Bool) -> desktop_tokens::SuitePreset {
  desktop_tokens::SuitePreset::{ ..desktop_tokens::SuitePreset::default(), style: desktop_tokens::DesktopStyle::Nova }
  .with_brand(tool_seed)
  .with_cta(desktop_tokens::CtaSource::Accent)
  .with_canvas_tone(if dark { desktop_tokens::CanvasTone::ElevatedDark } else { desktop_tokens::CanvasTone::RecessedLight })
  .with_radius(desktop_tokens::RadiusOverride::Small)
  .with_fields(desktop_tokens::FieldStyle::Filled, desktop_tokens::FocusRingStyle::Accent)
  .with_menus(if dark { desktop_tokens::MenuLook::Default } else { desktop_tokens::MenuLook::Inverted }, desktop_tokens::MenuAccent::Bold)
  .with_dark(dark)
}

///| What a layer's menu holds.
fn tool_layer_entries() -> Array[desktop_ui::MenuEntry] {
  [
    desktop_ui::MenuEntry::item("Rename", on_press=fn() { () }, icon=invar_icons::pencil()),
    desktop_ui::MenuEntry::item("Duplicate", on_press=fn() { () }, icon=invar_icons::copy(), mods=[desktop_tokens::KeyMod::Command], key="D"),
    desktop_ui::MenuEntry::item("Delete", on_press=fn() { () }, icon=invar_icons::trash(), destructive=true),
  ]
}

///| One measure of the frame: a filled field, its letter before its figures.
#render_thread
fn ToolMeasure(parent : view::View, field~ : ui::Field, letter~ : String, label~ : String) -> view::View {
  parent.box(fn(cell : view::View) -> Unit {
    let _ = cell.grow(view::Live::Is(1.0)).min_width(view::Live::Is(Some(0.0)))
    let _ = desktop_ui::Input(cell, field~, label=fn() { label }, size=desktop_tokens::FieldSize::S, mono=true, prefix=fn(v) {
      let _ = desktop_ui::Label(v, text=fn() { letter }, ink=desktop_ui::Ink::Tertiary)
    })
  })
}

///| The tool's inspector.
#render_thread
pub fn ToolInspector(root : view::View, preset~ : signals::Signal[desktop_tokens::SuitePreset]) -> view::View {
  let across = ui::Field::new(text="128")
  let down = ui::Field::new(text="64")
  StyledWindow(root, preset~, page=fn(p) {
    // (the inspector: a white panel on the grey desk by day, a lifted grey on the dark canvas by night; as wide as a
    // popover)
    let _ = desktop_ui::Card(p, style=desktop_ui::CardStyle::CardRaised, children=fn(c) {
      let _ = c.width(view::Live::Is(Some(desktop_tokens::popover_w)))
      let _ = StyledRow(c, children=fn(head) {
        let _ = desktop_ui::Label(head, text=fn() { "Frame" }, style=desktop_tokens::TextStyle::Headline).grow(view::Live::Is(1.0))
        // (a menu of this look: dark over the grey desk as over the dark canvas, its lit row on the accent's fill)
        let _ = desktop_ui::DropdownMenu(head, label=fn() { "Layer actions" }, entries=fn() { tool_layer_entries() }, feel=desktop_ui::PressFeel::RowWash, along=view::Along::End, trigger=fn(t) {
          let _ = t.fixed(desktop_tokens::mark_28, desktop_tokens::mark_28).center()
          let _ = desktop_ui::Glyph(t, name=invar_icons::more_horizontal(), ink=desktop_ui::Ink::Secondary)
        })
      })
      // (filled fields: the well's grey with no edge at rest; with the keys in one, the accent's frame inside its box)
      let _ = StyledRow(c, children=fn(row) {
        let _ = ToolMeasure(row, field=across, letter="W", label="Width")
        let _ = ToolMeasure(row, field=down, letter="H", label="Height")
      })
      let _ = StyledRow(c, children=fn(row) {
        let _ = desktop_ui::Button(row, label=fn() { "Export" }, on_press=fn() { () }, size=desktop_ui::ButtonSize::S)
      })
    })
  })
}
```

What the library held back, and what to say: a filled button on the tool's blue keeps the product's white
(Lc 61; 2.99:1 by WCAG 2, if AA is asked for); running words smaller than 13pt stay 13pt (the type ladder is the
library's); a corner between two steps of the ladder takes the nearer one (a 5pt control corner is drawn 6).

### 7.3 A team chat: the sidebar on the brand's deep colour

The product: a light page beside a sidebar in the brand's aubergine; faces drawn as rounded squares; heavy channel
titles.

| Axis | Choice | Lands on |
|---|---|---|
| 1 Canvas | default for the page; the sidebar `SidebarLook::Branded` | the sidebar `#48134A`, derived from the seed (the product's own is `#3F0E40`), its words `#F9F7F9` Lc 99, its chosen row `#58295A` |
| 2 Accent | `with_brand(0x4A154BFFL)`, call to action in ink, charts `Purple` | links and the focus ring `#4A154B` on the page (Lc 100), `#BE87BD` inside the sidebar |
| 6 Type | `DisplayWeight::Black` | titles 800 |
| Roles | `Avatar(shape=Rounded)` | faces with a corner of 8 at 32pt |

Code `f1s0k688lk4.4a154b`.

```pion
///| A team chat matched to a messaging app: the sidebar on the brand's deep colour, rounded-square faces, heavy titles.

import "desktop_tokens"
import "desktop_ui"
import "signals"
import "ui"
import "view"

///| The brand's aubergine.
pub let chat_seed : Int64 = 0x4A154BFFL

///| The look: the default suite led by the brand, its titles heavy. The call to action stays ink: so deep a brand
///| hardly leaves a dark canvas as a fill.
pub fn chat_preset() -> desktop_tokens::SuitePreset {
  desktop_tokens::SuitePreset::{ ..desktop_tokens::SuitePreset::default(), chart: desktop_tokens::AccentColor::Purple }
  .with_brand(chat_seed)
  .with_display_weight(desktop_tokens::DisplayWeight::Black)
}

///| Who said what: a name, its initials, their words, the hue of their face.
fn chat_lines() -> Array[(String, String, String, Int)] {
  [
    ("Ada Lin", "AL", "The build is green again.", 2),
    ("Bo Ray", "BR", "Shipping the notes at noon.", 5),
    ("Cy Vale", "CV", "I will take the changelog.", 8),
  ]
}

///| The channel's page.
#render_thread
pub fn ChatHome(root : view::View, preset~ : signals::Signal[desktop_tokens::SuitePreset]) -> view::View {
  let draft = ui::Field::new()
  // (the sidebar on the brand's deep colour, in light and in dark: a preset of its own, no colour said)
  StyledWindow(root, preset~, look=desktop_ui::SidebarLook::Branded, page=fn(p) {
    let _ = desktop_ui::Title(p, text=fn() { "Launch" }, level=3)
    for line in chat_lines() {
      let (who, initials, said, hue) = line
      let _ = StyledRow(p, children=fn(row) {
        // (a face as this product draws it: a rounded square, its corner by its size)
        let _ = desktop_ui::Avatar(row, content=fn() { desktop_ui::AvatarContent::Initials(initials) }, tint=desktop_ui::AvatarTint::Hue(hue), shape=desktop_tokens::AvatarShape::Rounded)
        let _ = row.box(fn(words : view::View) -> Unit {
          let _ = desktop_ui::Label(words, text=fn() { who }, weight=desktop_tokens::w_semibold)
          let _ = desktop_ui::Body(words, text=fn() { said })
        })
      })
    }
    let _ = p.box(fn(line : view::View) -> Unit {
      let _ = line.fills_across(view::Live::Is(true))
      let _ = desktop_ui::Input(line, field=draft, placeholder=fn() { "Message the channel" }, label=fn() { "Message" })
    })
  })
}
```

What the library held back, and what to say: the sidebar's ground is derived from the seed and lands a shade off the
product's hex (§5). Where the product's main call to action uses a second brand colour beside the sidebar's deep seed
(a green primary button beside an aubergine sidebar), declare `.with_cta_brand(0x007A5AFFL).with_cta(desktop_tokens::CtaSource::Accent)`
on the same preset instead of hard-coding button colours per page.

Where the page is led by another colour than the sidebar's (the product's links are blue, its sidebar aubergine), the
window's preset takes the page's seed and the box round the sidebar says the brand's first:

```pion
///| A sidebar on one brand's deep colour in a window led by another seed.

import "desktop_tokens"
import "desktop_ui"
import "signals"
import "view"

///| `groups` down a sidebar on `seed`'s deep colour, whatever leads the window it stands in.
#render_thread
pub fn SeededSidebar(
  parent : view::View,
  seed~ : Int64,
  groups~ : () -> Array[desktop_ui::SidebarGroup],
  selected~ : () -> String,
  on_select~ : (String) -> Unit,
  rail~ : signals::Signal[Bool],
) -> view::View {
  parent.box(fn(side : view::View) -> Unit {
    // (said before the box holds anything; `SidebarLook::Branded` takes the brand from here)
    desktop_tokens::provide_look(side, fn(held) { held.with_brand(seed) })
    // (a row, so the sidebar in it stands the window's height)
    let _ = side.row(view::Live::Is(true))
    let _ = desktop_ui::Sidebar(side, groups~, selected~, on_select~, rail~, look=desktop_ui::SidebarLook::Branded)
  })
}
```

Measured in a window led by `#1264A3` with `seed=0x4A154BFFL`: the sidebar stands the window's height on `#48134A`,
the page's links stay `#1264A3` (`#5A9BD7` in dark).

### 7.4 A money app: the brand's lime under its own ink

The product: white pages; a lime `#9FE870` under a deep green `#163300` on its buttons and its feature cards; pill
buttons on large round cards; very heavy headlines and balances.

| Axis | Choice | Lands on |
|---|---|---|
| 2 Accent | `with_brand(0x9FE870FFL)`, `with_brand_on(0x163300FFL)`, `CtaSource::Accent`, charts `Lime` | fills `#9FE870` under `#163300` (Lc 76): the product's own; links and the focus ring `#63A92D` (Lc 55 on white) |
| 5 Shape | `RadiusOverride::Large`, `ControlShape::Capsule` | a card 20, a field 16, pill buttons |
| 6 Type | `DisplayWeight::Black` | titles 800, balances 900 |

Code `f1s7h39i9kd.9fe870-163300`.

```pion
///| A money app matched to its brand: a lime kept as it is under the brand's own deep green, round cards, heavy figures.

import "desktop_tokens"
import "desktop_ui"
import "invar_icons"
import "signals"
import "view"

///| The brand's lime: far too light for words on white, kept as it is on every filled control and solid card.
pub let pay_seed : Int64 = 0x9FE870FFL

///| The deep green the brand sets on its lime.
pub let pay_ink : Int64 = 0x163300FFL

///| The look: the brand's fill and its ink, capsule controls on large corners, titles and figures at their heaviest.
pub fn pay_preset() -> desktop_tokens::SuitePreset {
  desktop_tokens::SuitePreset::{ ..desktop_tokens::SuitePreset::default(), chart: desktop_tokens::AccentColor::Lime }
  .with_brand(pay_seed)
  .with_brand_on(pay_ink)
  .with_cta(desktop_tokens::CtaSource::Accent)
  .with_radius(desktop_tokens::RadiusOverride::Large)
  .with_control_shape(desktop_tokens::ControlShape::Capsule)
  .with_display_weight(desktop_tokens::DisplayWeight::Black)
}

///| The account's page.
#render_thread
pub fn PayHome(root : view::View, preset~ : signals::Signal[desktop_tokens::SuitePreset]) -> view::View {
  StyledWindow(root, preset~, look=desktop_ui::SidebarLook::Flush, page=fn(p) {
    let _ = desktop_ui::Title(p, text=fn() { "Good morning, Ada" }, level=2)
    let _ = StyledRow(p, children=fn(row) {
      // (a metric's figures take the look's display weight by themselves)
      let _ = desktop_ui::StatCard(row, label=fn() { "Balance" }, value=fn() { 2480.5 }, format=desktop_ui::figure_format(prefix="$", decimals=2))
      let _ = desktop_ui::StatCard(row, label=fn() { "Sent this month" }, value=fn() { 1320.0 }, format=desktop_ui::figure_format(prefix="$"), change=fn() { 0.08 })
    })
    let _ = StyledRow(p, children=fn(row) {
      // (the call to action: the lime as it is, the brand's deep green on it)
      let _ = desktop_ui::Button(row, label=fn() { "Send" }, on_press=fn() { () }, icon=invar_icons::send())
      let _ = desktop_ui::Button(row, label=fn() { "Add money" }, on_press=fn() { () }, style=desktop_tokens::ButtonStyle::new(desktop_tokens::Tone::Accent, desktop_tokens::Emphasis::Tinted))
      let _ = desktop_ui::Button(row, label=fn() { "Request" }, on_press=fn() { () }, kind=desktop_ui::ButtonKind::Outline)
    })
    // (the brand's card: the lime itself, every word on it in the brand's ink; no ink is passed)
    let _ = desktop_ui::Card(p, tone=desktop_ui::SurfaceTone::Solid(desktop_tokens::Tone::Accent), children=fn(c) {
      let _ = c.lines_up(view::Live::Is(Some(view::Along::Start)))
      let _ = desktop_ui::Label(c, text=fn() { "Invite a friend" }, style=desktop_tokens::TextStyle::Headline)
      let _ = desktop_ui::Label(c, text=fn() { "You both send your next transfer free." }, ink=desktop_ui::Ink::Secondary)
      let _ = desktop_ui::Button(c, label=fn() { "Invite" }, on_press=fn() { () }, kind=desktop_ui::ButtonKind::Outline)
    })
  })
}
```

What the library held back, and what to say: a link or a focus ring in the lime itself would read Lc 22 on white, so
as words and as the ring it is `#63A92D`; the brand's `#163300` is its ink on the lime, not a second accent.

### 7.5 Extending one look to unseen pages (the app shell)

When a brief supplies one or two seed screens (such as a home or channel screen) and asks for unseen screens
(settings, detail, form, empty state), the look file owns **both** the single `SuitePreset` and the persistent **app
shell** (outer canvas, floating or inset rounded panels, navigation rail/sidebar, and any persistent footer bar). Every
unseen screen mounts inside that one shell instead of inventing a flat form page:

- **OLED floating panels**: provide `CanvasTone::OledBlack` on the root `#000000` frame, place the sidebar and main
  pane inside rounded `Surface(kind=SurfaceKind::Sheet)` panels separated by `sp_8` gutters, and keep the persistent
  bottom playback strip in the shell so settings and empty states never collapse into a generic dark form.
- **Branded frame with inset workspace**: keep the branded navigation shell and any second CTA brand (`with_cta_brand`)
  in the single look file so unseen dialogs, detail panels and settings views inherit both colours without drift.
- **Vertical density parity**: avoid stub pages that leave the lower half of the viewport as dead canvas; group
  secondary controls, summary cards or action footers so unseen views match the seed's rhythm.

```pion
///| One look file owning both `player_preset()` and the persistent OLED floating-panel shell, extended to an unseen
///| Audio Settings screen without drifting to a flat form.

import "desktop_tokens"
import "desktop_ui"
import "invar_icons"
import "signals"
import "view"

///| Persistent OLED floating-panel shell: `#000000` outer frame, `#121212` rounded Sheet panes (`sp_8` gutter), and
///| a persistent bottom playback bar shared by every unseen screen.
#render_thread
pub fn PlayerAppShell(
  root : view::View,
  preset~ : signals::Signal[desktop_tokens::SuitePreset],
  active~ : String,
  page~ : (view::View) -> Unit,
) -> view::View {
  let groups = [
    desktop_ui::SidebarGroup::new("", items=[
      desktop_ui::SidebarItem::new("home", "Home", icon=invar_icons::home()),
      desktop_ui::SidebarItem::new("library", "Your Library", icon=invar_icons::layers()),
      desktop_ui::SidebarItem::new("settings", "Audio Settings", icon=invar_icons::settings()),
    ]),
  ]
  let at = signals::signal(64.0)
  root.box(fn(shell : view::View) -> Unit {
    desktop_tokens::provide_suite(shell, fn() { preset.get() })
    let _ = shell
    .fill()
    .ground(view::Live::By(fn() { desktop_tokens::theme(shell).canvas }))
    .padding(view::Live::Is((desktop_tokens::sp_8, desktop_tokens::sp_8, desktop_tokens::sp_8, desktop_tokens::sp_8)))
    .gap(view::Live::Is(desktop_tokens::sp_8))
    let _ = shell.box(fn(body : view::View) -> Unit {
      let _ = body.row(view::Live::Is(true)).grow(view::Live::Is(1.0)).gap(view::Live::Is(desktop_tokens::sp_8))
      let _ = desktop_ui::Surface(body, kind=desktop_ui::SurfaceKind::Sheet, children=fn(nav : view::View) -> Unit {
        let _ = nav.row(view::Live::Is(true))
        let _ = desktop_ui::Sidebar(
          nav,
          groups=fn() { groups },
          selected=fn() { active },
          on_select=fn(_id) { () },
          rail=signals::signal(false),
          look=desktop_ui::SidebarLook::Flush,
          selection_tone=desktop_ui::SelectionTone::Tinted,
        )
      })
      let _ = desktop_ui::Surface(body, kind=desktop_ui::SurfaceKind::Sheet, children=fn(main : view::View) -> Unit {
        let _ = main
        .grow(view::Live::Is(1.0))
        .padding(view::Live::Is((desktop_tokens::sp_24, desktop_tokens::sp_24, desktop_tokens::sp_24, desktop_tokens::sp_24)))
        .gap(view::Live::Is(desktop_tokens::sp_20))
        .lines_up(view::Live::Is(Some(view::Along::Start)))
        page(main)
      })
    })
    let _ = desktop_ui::Surface(shell, kind=desktop_ui::SurfaceKind::Sheet, children=fn(bar : view::View) -> Unit {
      let _ = bar
      .row(view::Live::Is(true))
      .fills_across(view::Live::Is(true))
      .padding(view::Live::Is((desktop_tokens::sp_16, desktop_tokens::sp_10, desktop_tokens::sp_16, desktop_tokens::sp_10)))
      .gap(view::Live::Is(desktop_tokens::sp_16))
      .lines_up(view::Live::Is(Some(view::Along::Middle)))
      let _ = desktop_ui::Label(bar, text=fn() { "Late Shift — Studio Mix" }, style=desktop_tokens::TextStyle::Footnote, weight=desktop_tokens::w_medium)
      let _ = bar.box(fn(track : view::View) -> Unit {
        let _ = track.grow(view::Live::Is(1.0))
        let _ = desktop_ui::Slider(track, value=fn() { at.get() }, on_change=fn(v) { at.set(v) }, min=0.0, max=158.0, label=fn() { "Now playing" }, look=desktop_tokens::SliderLook::Scrubber)
      })
      let _ = desktop_ui::Button(bar, label=fn() { "Play" }, on_press=fn() { () }, icon=invar_icons::play(), size=desktop_ui::ButtonSize::S)
    })
  })
}

///| An unseen settings screen mounted inside `PlayerAppShell`, inheriting the OLED floating panes, capsule CTA and
///| playback strip with zero local colour or radius literals.
#render_thread
pub fn PlayerSettings(root : view::View, preset~ : signals::Signal[desktop_tokens::SuitePreset]) -> view::View {
  let lossless = signals::signal(true)
  let normalize = signals::signal(true)
  PlayerAppShell(root, preset~, active="settings", page=fn(p) {
    let _ = desktop_ui::Title(p, text=fn() { "Audio Settings" }, level=2)
    let _ = desktop_ui::Card(p, style=desktop_ui::CardStyle::CardRaised, children=fn(c) {
      let _ = desktop_ui::CardHeader(c, title=fn() { "Playback quality" }, description=fn() { "Applied to local desktop audio output" })
      let _ = c.box(fn(r : view::View) -> Unit {
        let _ = r.row(view::Live::Is(true)).fills_across(view::Live::Is(true)).lines_up(view::Live::Is(Some(view::Along::Middle)))
        let _ = r.box(fn(l : view::View) -> Unit {
          let _ = l.grow(view::Live::Is(1.0))
          let _ = desktop_ui::Label(l, text=fn() { "Lossless streaming over Wi-Fi" })
        })
        let _ = desktop_ui::Switch(r, label=fn() { "Lossless streaming over Wi-Fi" }, on=fn() { lossless.get() }, on_change=fn(v) { lossless.set(v) })
      })
      let _ = desktop_ui::Separator(c)
      let _ = c.box(fn(r : view::View) -> Unit {
        let _ = r.row(view::Live::Is(true)).fills_across(view::Live::Is(true)).lines_up(view::Live::Is(Some(view::Along::Middle)))
        let _ = r.box(fn(l : view::View) -> Unit {
          let _ = l.grow(view::Live::Is(1.0))
          let _ = desktop_ui::Label(l, text=fn() { "Normalize volume" })
        })
        let _ = desktop_ui::Switch(r, label=fn() { "Normalize volume" }, on=fn() { normalize.get() }, on_change=fn(v) { normalize.set(v) })
      })
    })
  })
}
```

## 8 Proving a look

Step 4 of the protocol, as a test. This file ran green over the nine recipes of §6 and §7:

```pion
import "desktop_audit"
import "desktop_tokens"
import "signals"
import "ui"
import "view"

///| A screen in the look `look` gives for light and for dark, held to Layer A in both.
fn style_holds(name : String, look : (Bool) -> desktop_tokens::SuitePreset, screen : (view::View, signals::Signal[desktop_tokens::SuitePreset]) -> Unit) -> Unit {
  for dark in [false, true] {
    let tag = "\{name} \{if dark { "dark" } else { "light" }}"
    // (the code says the preset whole: it can be pasted into a settings file, a bug report, a URL)
    debug_assert(desktop_tokens::SuitePreset::decode(look(dark).encode()) == Some(look(dark).with_dark(false)), "\{tag}: code")
    let preset = signals::signal(look(dark))
    let t = ui::Tester::tree(fn(root : view::View) { screen(root, preset) }, w=1280.0, h=800.0, dark~, platform=0)
    let _ = t.frames(30, ms=16.0)
    // (targets, type size, scrolls, glass, corners, insets, optical centring: measured in the look's own style)
    desktop_audit::assert_desktop_native(t, label=tag)
    desktop_audit::assert_aligned(t, label=tag)
    desktop_audit::assert_hover_hygiene(t, label=tag)
    // (Tab draws a ring at least `focus_w_least` wide that reads Lc 30 on this look's canvas, and takes it away)
    desktop_audit::assert_tab_focus_ring(t, label=tag)
    // (what words stand on: the theme's own inks on its own grounds)
    let th = desktop_tokens::Theme::from_preset(look(dark))
    for ground in [th.canvas, th.well, th.pill] {
      debug_assert(desktop_tokens::apca(th.ink, ground) >= desktop_tokens::contrast_ink, "\{tag}: ink")
    }
    debug_assert(desktop_tokens::apca(th.on_cta, th.cta) >= desktop_tokens::control_words_least, "\{tag}: call to action")
    debug_assert(desktop_tokens::apca(th.accent, th.canvas) >= desktop_tokens::brand_least, "\{tag}: accent")
    // (what reads on the accent's fill: a brand's own colour never costs its words)
    debug_assert(desktop_tokens::apca(th.on_accent_fill, th.accent_fill) >= desktop_tokens::control_words_least, "\{tag}: on the fill")
    // (the other look of the same product is colours alone: nothing laid out, then nothing drawn)
    let _ = desktop_audit::assert_motion_composited(t, during=fn() { preset.set(look(!dark)) }, exempt=0, label=tag)
    desktop_audit::assert_idle_quiet(t, label=tag)
    t.dispose()
  }
}

///| A look that is one preset, turned light or dark.
fn style_of(p : desktop_tokens::SuitePreset) -> (Bool) -> desktop_tokens::SuitePreset {
  fn(dark) { p.with_dark(dark) }
}

test "styles: every recipe holds Layer A in light and dark" {
  style_holds("paper", style_of(paper_preset()), fn(root, preset) { let _ = PaperEditor(root, preset~) })
  style_holds("desk", style_of(desk_preset()), fn(root, preset) { let _ = TradingDesk(root, preset~) })
  style_holds("brand", style_of(brand_preset()), fn(root, preset) { let _ = BrandHome(root, preset~) })
  style_holds("brutal", style_of(brutal_preset()), fn(root, preset) { let _ = BrutalBoard(root, preset~) })
  style_holds("soft", style_of(soft_preset()), fn(root, preset) { let _ = SoftHome(root, preset~) })
}

test "styles: every matched product holds Layer A in light and dark" {
  style_holds("player", style_of(player_preset()), fn(root, preset) { let _ = PlayerHome(root, preset~) })
  // (a look that says its canvas tone and its menus with light or dark)
  style_holds("tool", tool_preset, fn(root, preset) { let _ = ToolInspector(root, preset~) })
  style_holds("chat", style_of(chat_preset()), fn(root, preset) { let _ = ChatHome(root, preset~) })
  style_holds("pay", style_of(pay_preset()), fn(root, preset) { let _ = PayHome(root, preset~) })
}

test "styles: a matched look lands on the product's own values where the library has them" {
  // (the player: its black shell, its panels, its green under its black)
  let player = desktop_tokens::Theme::from_preset(player_preset())
  debug_assert(player.canvas == 0x000000FFL && player.sheet == 0x121212FFL && player.floating == 0x181818FFL, "player: greys")
  debug_assert(player.accent_fill == player_seed && player.on_accent_fill == player_ink, "player: fill")
  debug_assert(player.cta == player_seed && player.on_cta == player_ink, "player: call to action")
  // (the tool: its canvas, panels and fields in dark; its grey desk under white panels in light)
  let night = desktop_tokens::Theme::from_preset(tool_preset(true))
  debug_assert(night.canvas == 0x1E1E1EFFL && night.floating == 0x2C2C2CFFL && night.sidebar == 0x2C2C2CFFL, "tool: dark greys")
  debug_assert(desktop_tokens::field_fill(night) == 0x383838FFL, "tool: a dark field")
  let day = desktop_tokens::Theme::from_preset(tool_preset(false))
  debug_assert(day.canvas == 0xF0F0F0FFL && day.floating == 0xFFFFFFFFL && day.sidebar == 0xFFFFFFFFL, "tool: light greys")
  debug_assert(day.accent_fill == tool_seed && night.accent_fill == tool_seed, "tool: fill")
  // (its menus dark in both looks)
  debug_assert(desktop_tokens::Theme::from_preset(tool_preset(false).menu_preset()).dark, "tool: a light window's menu")
  debug_assert(desktop_tokens::Theme::from_preset(tool_preset(true).menu_preset()).dark, "tool: a dark window's menu")
  // (the money app: its lime under its own ink, in light and in dark)
  for dark in [false, true] {
    let pay = desktop_tokens::Theme::from_preset(pay_preset().with_dark(dark))
    debug_assert(pay.accent_fill == pay_seed && pay.on_accent_fill == pay_ink, "pay: fill")
    debug_assert(desktop_tokens::apca(pay.accent, pay.canvas) >= desktop_tokens::brand_least, "pay: its links read")
  }
  // (the chat's sidebar: derived, so held to what it must be, not to a hex: the brand's hue, deep, readable)
  let side = desktop_tokens::Theme::from_preset(chat_preset().branded())
  let (l, _, h) = desktop_tokens::oklch_of(side.sidebar)
  let (_, _, seed_h) = desktop_tokens::oklch_of(chat_seed)
  debug_assert(side.dark && l < 0.4 && (h - seed_h).abs() < 15.0, "chat: the sidebar")
  debug_assert(desktop_tokens::apca(side.ink, side.sidebar) >= desktop_tokens::contrast_ink, "chat: its words")
}

test "styles: switching to a product look while the window is up lays out once at most, then rests" {
  let preset = signals::signal(desktop_tokens::SuitePreset::default())
  let t = ui::Tester::tree(fn(root : view::View) { let _ = BrandHome(root, preset~) }, w=1280.0, h=800.0, dark=false, platform=0)
  let _ = t.frames(30, ms=16.0)
  // (a brand, a call to action, an edge, a finish, a contrast: colours, widths drawn inside a box and shadows)
  let _ = desktop_audit::assert_motion_composited(t, during=fn() { preset.set(brand_preset()) }, exempt=0, label="brand")
  let _ = desktop_audit::assert_motion_composited(t, during=fn() { preset.set(brand_preset().with_edge(desktop_tokens::EdgeStyle::Bold).with_finish(desktop_tokens::Finish::Hard)) }, exempt=0, label="edge and finish")
  // (a brand's own fill and ink, a canvas tone, corners, capsules, menus and fields: colours and corners, nothing laid out)
  let _ = desktop_audit::assert_motion_composited(t, during=fn() { preset.set(pay_preset().with_display_weight(desktop_tokens::DisplayWeight::Semibold)) }, exempt=0, label="fill, corners and capsules")
  let desk = desktop_tokens::SuitePreset::{ ..tool_preset(false), style: desktop_tokens::DesktopStyle::Vega }
  let _ = desktop_audit::assert_motion_composited(t, during=fn() { preset.set(desk) }, exempt=0, label="canvas, fields and menus")
  // (a style, a face and a display weight move gaps and words: laid out on the frame of the switch, never after it)
  for next in [soft_preset(), pay_preset()] {
    let laid = desktop_audit::motion_laid(t, fn() { preset.set(next) })
    for i = 1; i < laid.length(); i = i + 1 {
      debug_assert(laid[i] == 0, "laid out on frame \{i}")
    }
  }
  desktop_audit::assert_idle_quiet(t, label="after the switches")
  t.dispose()
}
```

What it proves and what it cannot:

- The gates measure the look's own style: an inset is on a line if it is on `theme.gap(…)`'s line, a corner is
  concentric against `theme.corner(…)`, a focus ring passes from 1.5pt if it reads Lc 30 on this look's canvas, and a
  flat or hard-lifted menu still counts as floating.
- Words on a `SurfaceTone::Solid` are held by the library whatever the tone: Lc 60 on the accent's fill and
  on a state's, the secondary words 55 and the tertiary 30; the
  library's own `suite_switch_test.pion` walks every tone in three looks, and every later choice of the preset.
- A match is held to numbers where the library has the product's own (a canvas tone's greys, a brand's fill and its
  ink) and to what must be true where it derives (a branded ground: the brand's hue, deep, readable). Do not assert a
  derived hex: it moves when the brand does.
- With the keys in a text field the system's caret blinks; `assert_idle_quiet` allows the caret its frames
  (`desktop_audit::caret_blink_frames`) and nothing more.
- It does not judge taste. Look at the pictures (`film::picture`): the default and the adapted look side by side,
  light and dark, same data. Check that the brief's words are visible in them (is it warm? is it dense?), that one
  main action still leads each view, and that nothing fell back to the default's grey. For a matched product, put the
  product's own screen beside them.

## 9 What an adapted look is never made of

- A `Theme` written by hand, or `theme_ctx` provided directly: the dark twin, the contrast and the presses are lost.
  `Theme::from_preset` is the one derivation.
- A hex, a width, a radius or a shadow in a screen: `RAW_COLOR`, `RAW_RADIUS`, `RAW_SPACING` fail the same in an
  adapted look. The brand seed in the preset function is the one exception.
- `fill_by=` on a `Surface` to dress it: that is for what an atom's own motion turns. Use `tone=`.
- An ink passed to words on a coloured card (`ink_by=`): `SurfaceTone::Solid` already draws them readable.
- A box with `on_press` drawn to look like the brand's button: it has no hover, focus ring, name or target.
  `Button(style=…)`.
- A second preset function for one page: a subtree takes the holder's preset on through `provide_look`.
- A copied component with its colours changed, or a `mobile_*` package for its roundness.
- A product's hex picked off a screenshot and written into a screen: its black, its panel grey, its sidebar. A canvas
  tone, a branded sidebar and a brand's seed say them; where they land a shade off, say so.
- White forced onto a light brand's button (an `ink_by`, a `brand_on` of white): the library draws what reads, and a
  `brand_on` that does not read is moved till it does.
- A gradient built from boxes or `fill_by`: one tone fading down a surface is `SurfaceTone::Wash`; anything else is
  missing from the library.
- A dark tone expected in a light look, or `MenuLook::Inverted` left on in dark: both are said with the look.
- The default look delivered with an apology. If an axis cannot be reached, say which and why; turn the rest.

## 10 The two layers, whole

Every rule of the library belongs to one of two layers. Know which before you follow or bend it.

| | Layer A: engineering and native-desktop invariants | Layer B: the look |
|---|---|---|
| What | How a desktop screen works, whatever it looks like | What it looks like |
| May a product change it | Never. No style, brand or deadline buys an exception | Yes: through the preset and role parameters, never by a value |
| Motion | 240 Hz: `tree_laid == 0` on a frame of motion, `idle == 0` at rest, work that never grows with the data; every way taken up from where it is drawn; Reduce Motion arrives at once or fades; nothing animated for what a key calls up or a pointer sweeps | The motion's feel: `Restrained` (default), `Lively`, `Brisk`, `Instant` |
| Structure | Four layers pointing down, painting only in atoms, zero bare values, one ladder a measure, glass in one atom; Desktop and Mobile never mixed | |
| Reading | Words read on what they stand on: measured by APCA (`apca`, its `Lc`): the ink at least 75 on the canvas, the well and the pill, the secondary ink 55, a control's words on its ground 45, the accent on the canvas 55 in light and 45 in dark, words on a solid fill 60 (`ensure_lc`, `control_words_least`, `brand_least`, `accent_fill_on_least`); no prose under 11pt (a chrome role's micro step alone, 9–10pt: `TextRole`); figures that line up are tabular; a light and a dark twin of every colour | Which greys, how warm, how bright the canvas and how its panels stand over it, how much contrast past the floor (`Contrast::High`: secondary words at 75, hints at 60), which accent or brand and whether a brand's own colour fills its buttons, which faces, how heavy the titles |
| Pointer and keys | Targets at least 24pt; every press through `Pressable` (hover, press, focus ring, name, pointer shape); a focus ring always seen, at least 1.5pt and Lc 30 on its canvas; the keyboard reaches everything; the right overlay for the job, Escape and focus return as the library does them | The ring's colour (it follows the accent) |
| Geometry | A glyph's centring said once, by judgement, never by reflex (`optical=`: `Off` for a symmetric or already balanced glyph, `Auto` for a directional one alone in a disc, a square or a capsule's end, `Measured` off a reference; see the optical weight boundaries, `TOKENS.md` §8); asymmetric glyph+words capsules balanced for visual centre of gravity (`capsule_sides`: glyph side trims grid clear room plus `capsule_glyph_bias` 25% for a 3:4 optical ratio, pure-words ends symmetric, a compact capsule's glyph as far in as its words); corners concentric (inner = outer − inset); a floating surface told from its page; a flat fill never its holder's colour; a field's line drawn inside its box, so no state of it moves what stands round it | How far `Auto` glyphs are moved (`OpticalStrength`: `Balanced` half way by default, `Off`, `Full`); where on the ladders a style puts each corner and gap, and corners said apart from density; hairlines, lines, bold frames or none; a field outlined or filled, its focus a deep grey line or the accent's frame; flat, key-cap, soft or hard lifts; a menu in its opener's look, the other one or glass |
| Hierarchy | One main call to action a view; alerts only for decisions; words a person would write | Whether that action is drawn in ink (default) or in the brand |
| Default | (there is none to choose) | **Nothing said about style: the default look** (§11, `SuitePreset::default()`), value for value. Do not invent a style |
| When a style is said | Unchanged | **A UI style, a brand or a product type is named: the five-step protocol of §4.** Forcing the default grey and white onto such a request is a failed task |
| Where they meet | Layer A wins; take the nearest value inside it and say so (§5) | |

Three things look like Layer A in older text and are not: the 95% neutral grey, the ink call to action and the
hairline-and-soft-shadow depth are the default look's, each one axis of the preset. And some of the default is not a
preset choice at this revision (the type sizes, a button's medium weight, a press shown as a colour, a solid menu
opening at once, a gradient other than one tone washed down a surface): it is still Layer B, but changing it is a
change to the library (a token or a preset choice first), never an override in a page.

## 11 The default look, in numbers

What a screen is when nobody asked for a style: what the HIG asks of a Mac app, and how `SuitePreset::default()`
answers it. The last column says what of each row holds in every look (Layer A) and what a preset turns (Layer B, by
the axis of §2).

| Principle | In the default look | In every look (A) / turned by the preset (B) |
|---|---|---|
| Content first, chrome quiet | at least 95% neutral grey; one call to action in ink (`cta`: `#0D0D0D` light, `#F5F5F5` dark); one accent (the palette's blue, `#0E87FF` / `#4EA1FF`) only for what is chosen and what has the focus | A: one main action a view, a fill never its holder's colour, light and dark twins. B: the greys and the canvas's tone (axis 1), the accent or a brand's seed (its own colour kept wherever it is a fill, a readable twin of it wherever it is words), the action in ink or in the brand (axis 2) |
| Depth by layers, not decoration | solid surfaces, a 1pt hairline (`hair_w`) and a soft shadow in three lifts; in dark each floating step is lighter (18 → 28 → 38 → 41 → 44 → 50) since a shadow does not show on black | A: what floats is told from its page. B: the edge (axis 3), the finish and the material (axis 4); the levels themselves are the canvas tone's (a black shell, lifted greys, a grey desk under white panels: axis 1) |
| Dense, legible type | Inter Variable 4.1 on eight steps, 11 to 24pt, and two micro steps (9, 10pt) a chrome role alone takes, body 13pt as a Mac's; each step its own tracking (+0.004 to −0.025 em); tabular figures where numbers line up | A: no prose under 11pt (Micro 9 / Micro 10 for a chrome role alone: a badge, a tag, a key cap, a ruler's tick), tabular figures. B: the faces and how heavy titles and a metric's figures are (axis 6); the sizes are the library's at this revision |
| Consistent controls | one control ladder (24, 28, 32, 36, 40pt), one glyph ladder (12, 14, 16, 20, 24pt) at one stroke (1.5pt at 16), a directional glyph alone in a control optically centred half way (`optical=.Auto`, `Balanced`) | A. B: the icon set and its optical strength |
| The pointer | an arrow over controls, a hand only over a link; hover is a quieter press (60% of it); a press is a colour; targets at least 24pt | A (a press being a colour and not a scale is the library's at this revision) |
| The keyboard reaches everything | a 2pt focus ring 2pt out, in the accent; one Tab stop per group with arrow keys inside; `⌘K` palette, `⌘B` sidebar, `⌘Return` submits a form; shortcuts written as the platform writes them | A: a ring never under 1.5pt or Lc 30 on its canvas |
| Menus | groups set off by rules, shortcuts at the row's end, "…" on a row that asks for more, destructive rows marked (`destructive=true`); a menu the pointer opens grows out of its control, one a key opens is there at once | A. B: a menu in its opener's look, the other one or glass, its lit row a quiet wash or the accent's fill (axis 4) |
| Alerts only for decisions | `AlertDialog` for what cannot be undone: focus starts on Cancel, the scrim does nothing; everything else is a `Dialog`, a `Sheet`, or a toast with Undo | A |
| Sidebars navigate, sheets and popovers scope | `Sidebar` for places, `Tabs` for views, `Sheet` for a longer task beside the page, `Popover` for a little content beside its control | A. B: how the sidebar stands (`SidebarLook`: its own grey, the page's canvas, the other look, the brand's deep colour) |
| Respect the person's settings | light and dark twins of every colour; Reduce Motion arrives at once or fades; less transparency draws glass as solid; Dynamic Type scales size and line together | A |

The atomic ladders (never a number off them, in any look):

- Corners 0, 2, 4, 6, 8, 10, 12, 16, 20 and a capsule. In the default style a control is 8, what floats over a
  control (menu, dropdown, popover) 10, a card, a dialog, a sheet 12, a panel 16. Inner = outer − inset (`concentric`).
- Spacing 0, 2, 4, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48 … 160.
- In the default look a field is a clean solid box (white in light) with one 1pt line, as wide as an outlined button's; with the keys in it the
  same line turns a deep grey (the ink at 50%), not the accent and not a second ring; said wrong, the danger red.
  Under a bold edge the line is the look's (2pt); under none, or where the preset says filled fields, the field
  is filled with the well's grey; where it says an accent focus, the line turns the focus colour, 1.5pt wide. In
  every look the line is drawn inside the box, so nothing moves as the keys come and go, and rest, focus and error
  are told apart.
- Solid is the default material. Liquid glass is opt-in per subtree (`SurfaceMaterial::LiquidGlass`), drawn by one
  atom; a desktop screen with glass nobody asked for fails `assert_desktop_native`.

A suite style (`Vega`, `Nova`, `Maia`, `Lyra`, `Mira`, `Luma`, `Sera`, `Rhea`) moves every corner and gap along its
ladder, so read them through the theme: `theme(v).gap(sp_12)`, `theme(v).corner(r_m)`. A screen that does so is
dressed whole by any preset; one that writes `sp_12` bare is not.
