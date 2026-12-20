---
name: invar-desktop
description: Build, review or debug desktop UI with the invar-component Desktop library (desktop_tokens + desktop_ui, 137 components on Invar, pure Pion). Use for any desktop window, sidebar, form, menu, dialog, sheet, table, chart or agent-chat screen written with these packages, when choosing a component, a token, a motion tempo or a SuitePreset, and when changing the library itself. Not for phone UI (invar-mobile).
---

# invar-desktop

The Desktop component library of `invar-component`: a calm, neutral, solid desktop language (Apple's macOS Human
Interface Guidelines for behaviour, Linear's density and restraint for the look) on [Invar](https://github.com/AFK-surf/invar),
in pure Pion, held to a 240 Hz frame budget. Written against `invar-component`
`759b757ed6217f8357151ba2c960ab1c203ba8d1` (Invar `1b503741`): every signature and number was read from that source,
every code block compiled against it. At another pin, the source wins.

## 1 When to use, and the hard line

Use it for anything a pointer and a keyboard drive in a resizable window: macOS, Windows, Linux, the web.

Desktop and Mobile never mix. Desktop is `desktop_tokens`, `desktop_ui`, `desktop_icon_pack`, `desktop_audit` in this
repository. Mobile is a separate library (`mobile_tokens`, `mobile_ui`, the `invar-mobile` repository; its skill is
[../invar-mobile](../invar-mobile/SKILL.md)) with its own ladders: a finger's 44pt targets and 17pt body against a
pointer's 24pt targets, 13pt body, hover and focus rings here. Never import a `mobile_*` package into a desktop
screen, never copy a mobile measure or component across, never share a token file. The only thing the two share is
Invar itself. A narrow window does not make a desktop screen a phone screen.

## 2 Where to read

| You need | Read |
|---|---|
| Which component, its arguments, when not to use it | `CATALOG.md` (137 components in 14 sections, constructors, hosts, enums) |
| A number: a colour, a size, a gap, a corner, a shadow, a preset code | `TOKENS.md` |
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
    desktop_tokens::provide_suite(win, fn() { preset.get() })   // first: before `win` holds anything
    let _ = win.fill().ground(view::Live::By(fn() { desktop_tokens::theme(win).canvas }))
    let _ = desktop_ui::Button(win, label=fn() { "Save" }, on_press=fn() { () })
  })
}
```

`SuitePreset` is the one source of a look (style, base grey, accent, chart colour, faces, icon set, material, dark);
`SuitePreset::default()` is `Vega`, `Neutral`, `Blue`, Inter, Lucide, solid, light (code `d000tkb`). Dependencies and
the entry point: `PATTERNS.md` §0.

## 4 The design language, in numbers

What the HIG asks of a Mac app, and how the library answers it:

| Principle | In the library |
|---|---|
| Content first, chrome quiet | at least 95% neutral grey; one call to action in ink (`cta`: `#0D0D0D` light, `#F5F5F5` dark); one accent (`#0285FF` / `#3D9BFF`) only for what is chosen and what has the focus |
| Depth by layers, not decoration | solid surfaces, a 0.5pt hairline (`hair_w`) and a soft shadow in three lifts; in dark each floating step is lighter (18 → 28 → 38 → 41 → 44 → 50) since a shadow does not show on black |
| Dense, legible type | Inter Variable 4.1 on eight steps, 11 to 24pt, body 13pt as a Mac's; each step its own tracking (+0.004 to −0.025 em); nothing under 11pt; tabular figures where numbers line up |
| Consistent controls | one control ladder (24, 28, 32, 36, 40pt), one glyph ladder (12, 14, 16, 20, 24pt) at a constant 1.5pt stroke, optically centred (`optical=true`) |
| The pointer | an arrow over controls, a hand only over a link; hover is a quieter press (60% of it); a press is a colour, never a scale; targets at least 24pt |
| The keyboard reaches everything | a 2pt focus ring 2pt out; one Tab stop per group with arrow keys inside; `⌘K` palette, `⌘B` sidebar, `⌘Return` submits a form; shortcuts written as the platform writes them |
| Menus | groups set off by rules, shortcuts at the row's end, "…" on a row that asks for more, destructive rows marked (`destructive=true`); a solid menu opens with no animation |
| Alerts only for decisions | `AlertDialog` for what cannot be undone: focus starts on Cancel, the scrim does nothing; everything else is a `Dialog`, a `Sheet`, or a toast with Undo |
| Sidebars navigate, sheets and popovers scope | `Sidebar` for places, `Tabs` for views, `Sheet` for a longer task beside the page, `Popover` for a little content beside its control |
| Respect the person's settings | light and dark twins of every colour; Reduce Motion arrives at once or fades; less transparency draws glass as solid; Dynamic Type scales size and line together |

The atomic ladders (never a number off them):

- Corners 0, 2, 4, 6, 8, 10, 12, 16, 20 and a capsule: a control 8, what floats over a control (menu, dropdown,
  popover) 10, a card, a dialog, a sheet 12, a panel 16. Inner = outer − inset (`concentric`).
- Spacing 0, 2, 4, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48 … 160.
- A field is a clean solid box (white in light) with one 0.5pt hairline; with the keys in it the same line turns a
  deep grey (the ink at 50%), never the accent, never a second ring; said wrong, the danger red.
- Solid is the default material. Liquid glass is opt-in per subtree (`SurfaceMaterial::LiquidGlass`), drawn by one
  atom; a desktop screen with glass nobody asked for fails `assert_desktop_native`.

A suite style (`Vega`, `Nova`, `Maia`, `Lyra`, `Mira`, `Luma`, `Sera`, `Rhea`) moves every corner and gap along its
ladder, so read them through the theme: `theme(v).gap(sp_12)`, `theme(v).corner(r_m)`.

## 5 Architecture: four layers, one direction

| Layer | Where | May |
|---|---|---|
| Tokens | `packages/desktop_tokens` | hold every value; build no `view` node |
| Atoms | `desktop_ui/src/a_*.pion`, `text.pion`, `base.pion` | the only files that paint: a ground, an ink, a radius, an edge, a shadow |
| Molecules | `desktop_ui/src/m_*.pion` | lay atoms out and drive their motion; never paint |
| Organisms, pages | the rest of `desktop_ui/src`, an app's screens | compose; pages use public components only |

Dependencies point down only. In an app the same holds: your screens are pages. Compose `desktop_ui` components; take
values from `desktop_tokens`; if you need a ground, use `Surface`; a press, `Pressable`; words, `Label`; an icon,
`Glyph`. A value or a look the library lacks is added to the library (token first, then an atom), not drawn in a page.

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
- Icons are semantic names (`"search"`, `"file-plus"`: `scripts/desktop_icon_map.txt`), drawn in the suite's set.

## 7 The 240 Hz contract

- `frame_budget_ms` = 4.167 ms. On a frame of motion nothing is laid out (`laid == 0`); at rest nothing is drawn
  (`idle == 0`); work never grows with the data (lists are windowed).
- Four tempos, critically damped, an exit at 70% of its entry: `Motion::Micro` 0.12 s (hover, press, colour),
  `Small` 0.16 s (what pops over), `Medium` 0.22 s (what moves or reshapes in a panel), `Large` 0.26 s (dialog, sheet).
- No animation for what a key calls up or a pointer sweeps a hundred times a day: the `⌘K` palette, solid menus, a
  select's list, the highlighted row, a check box, a radio.
- Never from nothing: entrances start at 0.96 (0.90 at the least) with a fade, grown from the side they stand off
  their control (`Pivot::FromBeside`). Exits give presses and keys back on their first frame.
- Every motion goes on from where it is drawn when interrupted. A card that changes size is laid out once and drawn
  there by the compositor (`reshape_for`), its neighbours riding along.

Details, every spring and the test recipe: `MOTION.md`.

## 8 Picking a component

- An act: one `Button(kind=Ink)` per view for the main one; `Outline` / `Secondary` beside it; `IconButton` + `Tooltip`
  in chrome; `Toggle` for a flag that stays on; `DropdownMenu` for the rest.
- A choice: 2–5 visible and short → `Segmented` (a view mode) or `RadioGroup` (a setting); a known list → `Select`; a
  long list → `Combobox`; many of many → `CheckboxGroup`, `ChoiceChips`, `FilterMenu`; on or off now → `Switch`; on or
  off at Save → `Checkbox`.
- Text: `Input` (sizes S/M/L), `Textarea`, `PasswordField`, `SearchField`, `InputOTP`, `TokenField`; always inside
  `Field`, usually inside `Form`.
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
- Layout: `Card` (`CardFilled` flat grey, `CardRaised` white with a hairline), `WellGroup` for settings rows,
  `SplitView` / `ResizablePanelGroup`, `ScrollArea`, `Accordion`, `Separator` (a gap first, a line second).

## 9 Pitfalls and the anti-slop checklist

Gated: these fail `scripts/check_arch.py`, `check_layers.py` or `desktop_audit` inside the library, and are the same
mistakes in an app.

- [ ] No bare value: no `0x…` colour, no radius, gap, size or weight as a number (`RAW_COLOR`, `RAW_RADIUS`,
      `RAW_SPACING`, `WEIGHT_LITERAL`). Tokens by name, through the theme.
- [ ] No hand-built control. A box with `on_press` has no hover, focus ring, name, 24pt target or pointer shape. Use
      the component, or `Pressable`.
- [ ] A press shown reads `press_shown()`, never `pressed()` (`VISUAL_PRESSED`); a hover look also shows under a press
      and the keyboard's focus (`HOVER_WITHOUT_PRESS`).
- [ ] No transparent click-through: a control a hover fades in takes no press while unseen (`HOVER_CLICK_THROUGH`). A
      hand pointer only on a link (`CURSOR_ON_STATIC`).
- [ ] Every glyph in a disc, a square or a capsule has `optical=true`; no local `dx` / `dy` (`OPTICAL_DISC_MISSING`,
      `OPTICAL_LITERAL_DX`). A leading mark beside wrapped text lines up with its first line (`MULTILINE_MIDDLE_ALIGN`).
- [ ] Glass only through the material; nothing imports Invar's `lg` or `glass` (`GLASS_OUTSIDE_ATOM`, `GLASS_PACKAGE`).
- [ ] No scroll inside a scroll, no words under 11pt, no target under 24pt, nothing drawn at rest
      (`assert_desktop_native`, `assert_idle_quiet`).
- [ ] No layout on a motion frame; steps cross, never one out then the other in (`assert_240hz_budget`,
      `STEP_FADE_GAP`).

Review: not gated, and what a reviewer sends back.

- [ ] `provide_suite` is the first thing in the window's box; colours are read inside `view::Live::By`, so a look
      switched live turns everything.
- [ ] One ink button per view. The accent is not decoration: no accent headings, no coloured cards, no gradients.
- [ ] A `Button` in a column is not stretched across the page (`lines_up(Start)`, or a row).
- [ ] No card in a card, no doubled lines, no line on a surface's own edge; a gap before a `Separator`.
- [ ] Metadata is laid as parts (`Item(meta=…, status=…)`, `AgentMeta(parts=[…])`, a `DataList`), not one string
      glued with "·"; figures that change or line up are `tabular`.
- [ ] Words a person would write: a button names its act ("Delete project", not "OK"); an error says what to do; a
      placeholder is an example ("lin@example.com"), never an instruction ("Enter your email here"); no tutorial
      sentences explaining the interface; example data invented, on `example.com`.
- [ ] A `Switch` has a visible label beside it (its own `label` is only spoken); an `IconButton` has a `Tooltip`.
- [ ] Overlays are the library's (placement, flipping, layer, Escape, focus return, first-frame release); the right
      one for the job (§8), not a `Dialog` for everything.
- [ ] A scroller's parent is bounded; long lists use the windowed components.
- [ ] Motion: a `Motion` tempo, no bounce on a control, no ease-in on what comes or goes, nothing from scale 0, a
      reduced form, none at all on keyboard acts.
- [ ] Icon names exist in the icon map; no emoji as icons.

## 10 Before you send

- An app screen: `pionc check`, `pionc fmt --check`, a `ui::Tester` test with `desktop_audit`'s gates
  (`PATTERNS.md` §7.1), and pictures in light and dark drawn offscreen at 3x by Invar's renderer (`film::picture`,
  §7.2). Never a browser or simulator screenshot as evidence.
- A change to the library: `bash scripts/gates.sh` (format, check native and `wasm32`, every test, layers,
  architecture, hygiene); one component per file with its `_test.pion` in the same commit; same-size, same-data before
  and after pictures for anything visible (`packages/desktop_shots`); no private paths, names or addresses, and no
  generated-by or co-author trailers in commits.
