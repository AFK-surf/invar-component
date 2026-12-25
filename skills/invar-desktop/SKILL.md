---
name: invar-desktop
description: Build, review or debug desktop UI with the invar-ui Desktop library (desktop_tokens + desktop_ui on Invar, pure Pion). Use for any desktop window, sidebar, form, menu, dialog, sheet, table, chart or agent-chat screen written with these packages, when choosing a component, a token, a motion tempo or a SuitePreset, when a request names a UI style, a brand or a product type the look must follow (a warm editor, a dense trading terminal, a brand-led SaaS, brutalist, a soft consumer app), when a screen must match a named product's look (a black-shelled player, a grey-desk design tool, a chat with a brand-coloured sidebar, a brand's light fill under its own ink), and when changing the library itself. Not for phone UI (invar-mobile).
---

# invar-desktop

The Desktop component library of `invar-ui`: native desktop behaviour (Apple's macOS Human Interface
Guidelines) on [Invar](https://github.com/AFK-surf/invar), in pure Pion, held to a 240 Hz frame budget, with a look
that one preset turns. Its default look is calm, neutral and solid (Linear's density and restraint); a product that
asks for another gets another (`STYLES.md`). Every name and argument
here is held to the source beside it (`scripts/check_doc_names.py`), every colour to what the code works out
(`scripts/check_doc_colors.py`), and every code block was compiled. In an app pinned to another revision, the source it
pins wins.

## 1 When to use, the hard line, and the two layers

Use it for anything a pointer and a keyboard drive in a resizable window: macOS, Windows, Linux, the web.

Desktop and Mobile never mix. Desktop is `desktop_tokens`, `desktop_ui`, `desktop_icon_pack`, `desktop_audit` in this
repository. Mobile is a separate library (`mobile_tokens`, `mobile_ui`, `packages/mobile_*` in this repository; its skill is
[../invar-mobile](../invar-mobile/SKILL.md)) with its own ladders: a finger's 44pt targets and 17pt body against a
pointer's 24pt targets, 13pt body, hover and focus rings here. Never import a `mobile_*` package into a desktop
screen, never copy a mobile measure or component across, never share a token file. The only thing the two share is
Invar itself. A narrow window does not make a desktop screen a phone screen.

Every rule in this skill belongs to one of two layers. Know which before you follow or bend it.

| | Layer A: engineering and native-desktop invariants | Layer B: the look |
|---|---|---|
| What | How a desktop screen works, whatever it looks like | What it looks like |
| May a product change it | Never. No style, brand or deadline buys an exception | Yes: through the preset and role parameters, never by a value |
| Motion | 240 Hz: `laid == 0` on a frame of motion, `idle == 0` at rest, work that never grows with the data; every way taken up from where it is drawn; Reduce Motion arrives at once or fades; nothing animated for what a key calls up or a pointer sweeps | The motion's feel: `Restrained` (default), `Lively`, `Brisk`, `Instant` |
| Structure | Four layers pointing down, painting only in atoms, zero bare values, one ladder a measure, glass in one atom; Desktop and Mobile never mixed | |
| Reading | Words read on what they stand on: measured by APCA (`apca`, its `Lc`): the ink at least 75 on the canvas, the well and the pill, the secondary ink 55, a control's words on its ground 45, the accent on the canvas 55 in light and 45 in dark, words on a solid fill 60 (`ensure_lc`, `control_words_least`, `brand_least`, `accent_fill_on_least`); no prose under 11pt (a chrome role's micro step alone, 9–10pt: `TextRole`); figures that line up are tabular; a light and a dark twin of every colour | Which greys, how warm, how bright the canvas and how its panels stand over it, how much contrast past the floor (`Contrast::High`: secondary words at 75, hints at 60), which accent or brand and whether a brand's own colour fills its buttons, which faces, how heavy the titles |
| Pointer and keys | Targets at least 24pt; every press through `Pressable` (hover, press, focus ring, name, pointer shape); a focus ring always seen, at least 1.5pt and Lc 30 on its canvas; the keyboard reaches everything; the right overlay for the job, Escape and focus return as the library does them | The ring's colour (it follows the accent) |
| Geometry | A glyph's centring said once, by judgement, never by reflex (`optical=`: `Off` for a symmetric or already balanced glyph, `Auto` for a directional one alone in a disc, a square or a capsule's end, `Measured` off a reference; see the optical weight boundaries, §9); asymmetric glyph+words capsules balanced for visual centre of gravity (`capsule_sides`: glyph side trims grid clear room plus `capsule_glyph_bias` 25% for a 3:4 optical ratio, pure-words ends symmetric, a compact capsule's glyph as far in as its words); corners concentric (inner = outer − inset); a floating surface told from its page; a flat fill never its holder's colour; a field's line drawn inside its box, so no state of it moves what stands round it | How far `Auto` glyphs are moved (`OpticalStrength`: `Balanced` half way by default, `Off`, `Full`); where on the ladders a style puts each corner and gap, and corners said apart from density; hairlines, lines, bold frames or none; a field outlined or filled, its focus a deep grey line or the accent's frame; flat, key-cap, soft or hard lifts; a menu in its opener's look, the other one or glass |
| Hierarchy | One main call to action a view; alerts only for decisions; words a person would write | Whether that action is drawn in ink (default) or in the brand |
| Default | (there is none to choose) | **Nothing said about style: the default look** (§4, `SuitePreset::default()`), value for value. Do not invent a style |
| When a style is said | Unchanged | **A UI style, a brand or a product type is named: the five-step protocol of `STYLES.md`.** Forcing the default grey and white onto such a request is a failed task |
| Where they meet | Layer A wins; take the nearest value inside it and say so (`STYLES.md` §5) | |

Three things look like Layer A in older text and are not: the 95% neutral grey, the ink call to action and the
hairline-and-soft-shadow depth are the default look's, each one axis of the preset. And some of the default is not a
preset choice at this revision (the type sizes, a button's medium weight, a press shown as a colour, a solid menu
opening at once, a gradient other than one tone washed down a surface): it is still Layer B, but changing it is a
change to the library (a token or a preset choice first), never an override in a page.

## 2 Where to read

| You need | Read |
|---|---|
| Which component, its arguments, when not to use it | `CATALOG.md` (every component in 14 sections, constructors, hosts, enums) |
| A number: a colour, a size, a gap, a corner, a shadow, a preset code | `TOKENS.md` |
| A look someone asked for: a style, a brand, a product type, a named product to match; the seven axes, the protocol, nine compiled recipes | `STYLES.md` |
| How something should move, or whether it should | `MOTION.md` |
| A whole screen to start from (window, form, overlays, data, agent chat, tests, pictures) | `PATTERNS.md` |
| The rules for changing the library | the repository's `AGENTS.md` |
| A live specimen and a copyable snippet | `packages/playground/src/desktop_registry.pion` and the `*demos*.pion` beside it |

## 3 Start here

```pion
import "desktop_tokens"
import "desktop_ui"
import "signals"
import "view"

///| A window on one preset.
#render_thread
pub fn Window(root : view::View, preset~ : signals::Signal[desktop_tokens::SuitePreset]) -> view::View {
  root.box(fn(win : view::View) -> Unit {
    desktop_tokens::provide_suite(win, fn() { preset.get() }) // first: before `win` holds anything
    let _ = win.fill().ground(view::Live::By(fn() { desktop_tokens::theme(win).canvas }))
    let _ = desktop_ui::Button(win, label=fn() { "Save" }, on_press=fn() { () })
  })
}
```

`SuitePreset` is the one source of a look: style, base grey, accent, chart colour, faces, icon set, material, dark,
the neutral's chroma, a brand's seed colour, where the call to action takes its colour, the edge, the finish, the
motion's feel and the contrast, and since this revision the canvas's tone, a brand's own ink on its fill, corners
apart from density, every control a capsule, how menus stand and how their lit row is drawn, how heavy titles and
figures are, and how fields stand and show the keys (`TOKENS.md` §10). `SuitePreset::default()` is `Vega`, `Neutral`,
`Blue`, Inter, Invar's own icons, solid, light; whispered greys, an ink call to action, hairlines, key caps, restrained
motion, standard contrast; the standard canvas, the style's corners and controls, menus in their opener's look with a
quiet lit row, semibold titles, outlined fields (code `d0s0tkr`). A part of a window takes its holder's preset on through
`provide_look(v, fn(held) { held.inverted() })`; an app never writes a `Theme`. Dependencies and the entry point:
`PATTERNS.md` §0.

## 4 The default look, in numbers

What a screen is when nobody asked for a style: what the HIG asks of a Mac app, and how `SuitePreset::default()`
answers it. The last column says what of each row holds in every look (Layer A) and what a preset turns (Layer B, by
the axis of `STYLES.md` §2).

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

When a request names a style, a brand or a product type, this section stops being the answer: read the brief into the
seven axes, say it as one preset, style parts by role, hold Layer A in light and dark, and show the default and the
adapted look side by side (`STYLES.md` §4).

## 5 Architecture: four layers, one direction

| Layer | Where | May |
|---|---|---|
| Tokens | `packages/desktop_tokens` | hold every value; build no `view` node |
| Atoms | `desktop_ui/src/a_*.pion`, `text.pion`, `base.pion`, `direction.pion` | the only files that paint: a ground, an ink, a radius, an edge, a shadow |
| Molecules | `desktop_ui/src/m_*.pion` | lay atoms out and drive their motion; never paint |
| Organisms, pages | the rest of `desktop_ui/src`, an app's screens | compose; pages use public components only |

Dependencies point down only. In an app the same holds: your screens are pages. Compose `desktop_ui` components; take
values from `desktop_tokens`; if you need a ground, use `Surface`; a press, `Pressable`; words, `Label`; an icon,
`Glyph`. A value or a look the library lacks is added to the library (token first, then an atom), not drawn in a page.
A component is styled by role, never by value: `ButtonStyle` (a `Tone` and an `Emphasis`), `SurfaceTone`, an
`EdgeStyle` on a surface, `SidebarLook`, `ControlShape`, `AvatarShape`, `SliderLook`. The few parameters that take
a value (`fill_by`, `ink_by`, `ring_by`) are for what an atom's own motion turns, never for an app to
dress a component with; a new public parameter says a role.

## 6 Calling conventions

- Every component is `desktop_ui::Name(parent, name=value, …) -> view::View`. As a Pion-JSX tag: `<desktop_ui::Name
  in={parent} label=>{ "Save" } kind={.Outline} />` (`PATTERNS.md` §6).
- An argument that may change is a closure the component follows: `label=fn() { name.get() }`. Fixed ones are plain
  values. Changes come back through `on_*`; the caller owns the state (`signals::Signal`).
- Read a signal while building only through `signals::untracked(…)`. Reactive reads live in `view::Live::By(fn() { … })`
  or `v.reacts(…)`.
- Anything pressable has a `label`: what a screen reader says and a test finds. A blank one fails the Tester.
- Modals and stacks are a host plus a component: `let host = desktop_ui::DialogHost::new()`, put
  `desktop_ui::Dialog(win, host~)` once, call `host.show(…)` from anywhere.
- Text input is Invar's `ui::Field`, made once and handed to the control.
- Icons are semantic names (`"search"`, `"file-plus"`: `scripts/desktop_icon_map.txt`), drawn in the suite's set. A name
  past that map is one of Invar's own set alone (`docs/invar-icons-spec.md`).

## 7 The 240 Hz contract

- `frame_budget_ms` = 4.167 ms. On a frame of motion nothing is laid out (`laid == 0`); at rest nothing is drawn
  (`idle == 0`); work never grows with the data (lists are windowed).
- Four tempos, an exit at 70% of its entry: `Motion::Micro` 0.12 s (hover, press, colour), `Small` 0.16 s (what
  pops over), `Medium` 0.22 s (what moves or reshapes in a panel), `Large` 0.26 s (dialog, sheet). Critically damped
  in the default feel (`MotionFeel::Restrained`); a preset may say `Lively` (15% slower, a touch of give on what
  moves), `Brisk` (a fifth quicker) or `Instant` (`MOTION.md` §3). The feel changes how a way travels, never this contract.
- No animation for what a key calls up or a pointer sweeps a hundred times a day: the `⌘K` palette, a menu by its key, a
  select's list, the highlighted row, a check box, a radio.
- Never from nothing: entrances start at 0.96 (0.90 at the least) with a fade, grown from the side they stand off
  their control (`Pivot::FromBeside`). Exits give presses and keys back on their first frame.
- Every motion goes on from where it is drawn when interrupted. A card that changes size is laid out once and drawn
  there by the compositor (`reshape_for`), its neighbours riding along.

Details, every spring and the test recipe: `MOTION.md`.

## 8 Picking a component

- An act: one `Button(kind=Ink)` per view for the main one (drawn in ink by default, in the brand where the preset
  says `CtaSource::Accent`); `Outline` / `Secondary` beside it; `IconButton` + `Tooltip` in chrome; `Toggle` for a flag
  that stays on; `DropdownMenu` for the rest. A look the seven kinds lack (a tinted accent, an outlined danger, a solid
  positive) is `style=desktop_tokens::ButtonStyle::new(tone, emphasis)`, not a new component.
- A choice: 2–5 visible and short → `Segmented` (a view mode) or `RadioGroup` (a setting); a known list → `Select`; a
  long list → `Combobox`; many of many → `CheckboxGroup`, `ChoiceChips`, `FilterMenu`; on or off now → `Switch`; on or
  off at Save → `Checkbox`.
- Text: `Input` (sizes S/M/L), `Textarea`, `PasswordField`, `SearchField`, `InputOTP`, `TokenField`. Whatever has a label
  beside or over it stands in a `Field`, which names it and says what is wrong: in a `Form` where it is sent, in a
  `Section` where it holds as it is changed.
- Where am I: `Sidebar` (places) → `Breadcrumb` (depth) → `Tabs` (views of a page); `CommandDialog` for everything
  by typing.
- Something over the page: words → `Tooltip`; a preview → `HoverCard`; a little content → `Popover`; a short task →
  `Dialog`; cannot be undone → `AlertDialog`; a longer task → `Sheet`; a passing notice → `Sonner`; a standing notice
  → `Alert` or `Banner`.
- Waiting: known shape → `Skeleton*`; known share → `ProgressBar`; unknown → `Spinner`; nothing yet → `EmptyState`.
- Data: facts → `DataList`; a few rows → `Table`; a real set → `DataTable`; a figure → `MetricCard`; a trend →
  `LineChart`; categories → `BarChart`; shares → `BreakdownChart` or `PieChart`. Charts stand in `ChartContainer`.
- An agent: `MessageScroller` of `Message` and `AiAnswer` over an `AgentComposer`; `ModelPicker`, `QuestionCard`,
  `CodeBlock`, `InlineDiff`, `MarkdownView` beside them.
- Layout: `Card` (`CardFilled` flat grey, `CardRaised` white with the look's edge; `tone=` for a tinted or a solid
  one whose words read on it by themselves, or one washed with a tone from its top), `Section`s on a
  `Page(width=desktop_ui::PageWidth::Settings)` for settings (a `Field` a row: `PATTERNS.md` §2), `SplitView` /
  `ResizablePanelGroup`, `ScrollArea`, `Accordion`, `Separator` (a gap first, a line second).

## 9 Pitfalls and the anti-slop checklist

Gated (Layer A): these fail `scripts/check_arch.py`, `check_layers.py` or `desktop_audit` inside the library, and are
the same mistakes in an app, in every look.

- [ ] No bare value: no `0x…` colour, no radius, gap, size or weight as a number (`RAW_COLOR`, `RAW_RADIUS`,
      `RAW_SPACING`, `WEIGHT_LITERAL`). Tokens by name, through the theme.
- [ ] No hand-built control. A box with `on_press` has no hover, focus ring, name, 24pt target or pointer shape. Use
      the component, or `Pressable`.
- [ ] A press shown reads `press_shown()`, never `pressed()` (`VISUAL_PRESSED`); a hover look also shows under a press
      and the keyboard's focus (`HOVER_WITHOUT_PRESS`), the focus that is seen: `focus_shown()`, never `focused()` or
      `focus_within()` beside the pointer (`HOVER_FOCUS_UNSEEN`).
- [ ] No transparent click-through: a control a hover fades in takes no press while unseen (`HOVER_CLICK_THROUGH`). A
      hand pointer only on a link (`CURSOR_ON_STATIC`), an open hand on what is only carried, no I-beam over what is
      pressed: `desktop_audit::assert_pointer_shapes(t, label=...)`, with its menus and dialogs open.
- [ ] Every side that differs from the one across from it is said as a start or an end (`padding_logical`,
      `margin_logical`, `over_logical`), and what is only read left to right says `reads_ltr` once at its own root (`LOGICAL_SIDES`).
- [ ] Nothing asks which way it reads: what slides goes `slid_along` from its start, a hand's place through
      `span_from_start` and its travel through `along_reading`, an arrow key through `direction_step`; a glyph is named as it is left to right (`ONE_DIRECTION`).
- [ ] Every directional or asymmetric glyph in a disc or a square says its decision (`optical=.Auto`, `.Off` or
      `.Measured(...)`), by the boundaries below; never `Auto` with a hand nudge on top; no local `dx` / `dy`
      (`OPTICAL_DISC_MISSING`, `OPTICAL_AUTO_STACKED`, `OPTICAL_LITERAL_DX`; `assert_aligned` `optical-overcomp`). Every asymmetric glyph+words or words+glyph/close/chevron capsule, button, chip, tab,
      segment or trigger balances visual centre of gravity through `capsule_sides(..., lead_glyph=, trail_glyph=)`
      (glyph side tightened by `capsule_glyph_bias` 25%, never equal geometric padding; enforced by `assert_aligned`
      `optical weight`). A leading mark beside wrapped text lines up with its first line (`MULTILINE_MIDDLE_ALIGN`).
- [ ] Glass only through the material; nothing imports Invar's `lg` or `glass` (`GLASS_OUTSIDE_ATOM`, `GLASS_PACKAGE`).
- [ ] No scroll inside a scroll, no prose under 11pt (a micro step only with its `role`), no words past, cut on or crowding a tag's ground, no target under 24pt, nothing drawn at rest
      (`assert_desktop_native`, `assert_idle_quiet`).
- [ ] No layout on a motion frame; steps cross, never one out then the other in (`assert_240hz_budget`,
      `STEP_FADE_GAP`). Inside the library every way is set going through `go_way` / `go_way_from` / `put_way_at`,
      where its landing and the look's feel are said (`WAY_BYPASS`).

### Optical weight boundaries: when the eye, not the geometry, centres a glyph

Optical centring is a judgement made per glyph, never a rule applied to every one. Ask in order: is the glyph
symmetric? Does it stand alone in a holder whose middle the eye reads (a disc, a square, a capsule's end)? Was its vector
already balanced by its maker (`glyph_ink_box` against its grid's middle)? Only a directional glyph alone in such a
holder, drawn on its grid as geometry, takes `Auto`.

| Situation | Say | Never |
|---|---|---|
| A symmetric glyph (`plus`, `close`, `search`, `check`, `minus`, `settings`, `more-horizontal`) in a disc or a square | `Optical::Off` (the default): its geometric middle is its visual one | `Auto` by reflex |
| A directional or asymmetric glyph (`play-filled`, `chevron-*`, `arrow-*`, `send`, `delete-left`) alone in a disc, a square or a capsule's end | `Optical::Auto`, moved the suite's `OpticalStrength` of the way to its perceptual centre (`Balanced`, `0.5`, by default) | a full push past where it reads centred (`Full` by hand), or a `dx` / `.margin` on top |
| A vector already balanced in its own grid (a brand's play mark, a design exported off its middle) | `Optical::Off`, or check it with `glyph_ink_box` and say `Optical::Measured` | `Auto` over it: pushed twice, it reads off to its tip |
| A 1:1 port whose reference was measured | `Optical::Measured(dx, dy)`, shares of the 24-unit grid, the measure noted beside it | `Auto` over the reference's own placement |
| A glyph inline with words (a row's leading mark, a menu row, a breadcrumb) or one that turns about its middle (a refresh, a disclosure) | `Off`: the row's line or the turn's middle places it | `Auto`: the turn wobbles, the row's marks stand apart |
| A compact capsule (a micro tag, a small chip, `pad` at most `capsule_compact_pad` 6pt) or words alone | symmetric ink: `capsule_sides(..., compact=true)` (automatic at `capsule_compact_pad`) | the 25% glyph bias: on so little room it crowds the glyph against its end |
| A roomy glyph+words capsule (a button, a chip, a segment: `pad` 8pt or more) | `capsule_sides(..., lead_glyph=true)`: the glyph's side tightened, 3:4 | equal geometric padding |
| A product look that wants no push, or the strongest | `SuitePreset::with_optical_strength(OpticalStrength::Off / Full)`, switched live, nothing laid out | a component's own strength or nudge |

Review (Layer A): not gated, and what a reviewer sends back in every look.

- [ ] `provide_suite` is the first thing in the window's box; colours are read inside `view::Live::By`, so a look
      switched live turns everything. No `Theme` written by hand, no colour, width, radius or shadow passed to a
      component.
- [ ] One main call to action per view (`Button(kind=Ink)`; the preset says whether it is drawn in ink or the brand).
- [ ] A `Button` in a column is not stretched across the page (`lines_up(Start)`, or a row).
- [ ] No card in a card, no doubled lines, no line on a surface's own edge; a gap before a `Separator`.
- [ ] A row too narrow for its words and what ends them: the end goes on to a line of its own under the words, at their
      start (`words_row` of one `row_words` and one `row_end`), a button's word never cut; the least telling words (a
      breadcrumb, a description, a source's site) are cut first (`cut_first`). A label beside a value is a `row_label`.
      Nothing in the window is a fixed width wider than a 390pt window.
- [ ] Metadata is laid as parts (`Item(meta=…, status=…)`, `AgentMeta(parts=[…])`, a `DataList`), not one string
      glued with "·"; figures that change or line up are `tabular`.
- [ ] Words a person would write: a button names its act ("Delete project", not "OK"); an error says what to do; a
      placeholder is an example ("lin@example.com"), never an instruction ("Enter your email here"); no tutorial
      sentences explaining the interface; example data invented, on `example.com`.
- [ ] A `Switch` has a visible label beside it (its own `label` is only spoken); an `IconButton` has a `Tooltip`.
- [ ] Overlays are the library's (placement, flipping, layer, Escape, focus return, first-frame release); the right
      one for the job (§8), not a `Dialog` for everything.
- [ ] A scroller's parent is bounded; long lists use the windowed components.
- [ ] Motion: a `Motion` tempo or a named spring of `desktop_tokens`, no spring of your own to make a control bounce
      (the look's feel gives what moves its give), no ease-in on what comes or goes, nothing from scale 0, a reduced
      form, none at all on keyboard acts.
- [ ] Icon names exist in the icon map; no emoji as icons.

Review (Layer B, the default look): only when nobody asked for a style.

- [ ] The accent is not decoration: it marks what is chosen and what has the focus. No accent headings, no toned or
      coloured cards.
- [ ] The call to action is ink, surfaces end in hairlines, lifts are the key cap's three, words are in Inter. (All
      of it is `SuitePreset::default()`: if any of it is off, a value was written somewhere.)

Review (Layer B, a look someone asked for): `STYLES.md`.

- [ ] The brief was read into the seven axes and each turned axis is said; an axis nobody spoke to is at its default.
- [ ] One preset function, given once by `provide_suite`; the brand seed (and the brand's own ink, where it has
      one) is the only colour literal in the app; parts that stand apart are styled by role (`ButtonStyle`,
      `SurfaceTone`, `SidebarLook`, `AvatarShape`, `SliderLook`, `provide_look`).
- [ ] A named product is matched through the preset's own choices (canvas tone, a brand's fill and ink, fields,
      menus, corners, display weight), and the values promised are asserted against `Theme::from_preset`; no hex,
      radius or gradient is copied into a screen, and what lands a shade off is said.
- [ ] The gates were run in light and dark in that look, and the pictures show the default and the adapted look
      side by side with the same data.
- [ ] Where the brief met Layer A, the nearest sound value was taken and said in words; nothing was bent silently,
      and the screen did not fall back to the default grey and white.

### Engine features not yet in Invar: what to use meanwhile

- A dashed outline on a box (a `+ Filter` button, a dashed avatar): `View::edge_dashed(Live[Bool])`, said in an atom
  alone (as `a_drop_well.pion` does), until Invar's per-edge dash lands; then the one line is replaced. A dashed open
  line (a burn-up's projection, a month's rule): `chart_data(..., dashed=true)`, drawn as dashes in the chart's one
  batch. Never a row of tiny boxes laid out to fake a dash.
- Inter's optical size axis (`'opsz'`) is not yet driven by the text hosts: a size off the ladder takes its tracking
  from `tracking_at(size)` (a style's from `TextStyle::tracking`), never a local letter-spacing number.

## 10 Before you send

- An app screen: `pionc check`, `pionc fmt --check`, a `ui::Tester` test with `desktop_audit`'s gates
  (`PATTERNS.md` §7.1), and pictures in light and dark drawn offscreen at 3x by Invar's renderer (`film::picture`,
  §7.2). Never a browser or simulator screenshot as evidence.
- An adapted look: the same, in that look, in light and dark (`STYLES.md` §8), with the three lines of the protocol's
  last step: the axes turned, what Layer A held back, what the library could not say.
- A change to the library: `bash scripts/gates.sh` (format, check native and `wasm32`, every test, layers,
  architecture, hygiene); one component per file with its `_test.pion` in the same commit; same-size, same-data before
  and after pictures for anything visible (`packages/desktop_shots`); no private paths, names or addresses, and no
  generated-by or co-author trailers in commits.
