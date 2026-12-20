---
name: invar-mobile
description: Build native-feeling iOS and Android screens in Pion with the invar-mobile component library (mobile_tokens + mobile_ui on the Invar UI framework), following Apple's Human Interface Guidelines. Use when designing, writing, reviewing or testing any phone or tablet UI on Invar - screens, navigation, sheets, lists, forms, composers, motion and gestures - or when choosing among the library's components and tokens. Not for desktop or web-style UI, which uses desktop_tokens + desktop_ui.
---

# invar-mobile

`invar-mobile` (github.com/AFK-surf/invar-mobile, MIT) is a component library for phones on
[Invar](https://github.com/AFK-surf/invar): one visual language on iOS and Android, solid floating surfaces, Inter at
HIG text styles, critically damped springs, 1:1 gestures, no web idioms. This skill is how to build with it. It was
written against `invar-mobile` `bf56156855bab1c2f1f2c86a4e711b3d4afc4508` (Invar `1b503741`): every signature, number
and code block was read from or compiled against that source. At another pin, the source wins.

| Read | For |
|---|---|
| this file | the rules, the HIG map, the screen skeleton, the gates |
| [CATALOG.md](CATALOG.md) | which component: all 131 by HIG category, calls, when to use and when not |
| [PATTERNS.md](PATTERNS.md) | whole screens as compiled recipes: shell, push, sheet, lists, menus, composer, tests |
| [TOKENS.md](TOKENS.md) | every value: colour, type, spacing, corners, sizes, material, haptics |
| [MOTION.md](MOTION.md) | every spring and threshold, gestures, morphs, the 240 Hz budget |

In the library's own repository: `CATALOG.md` (measures and motion of each component), `GESTURES.md` (the gesture
contracts), `RECIPES.md`, `AGENTS.md` (rules for changing the library), and the example apps in
`packages/mobile_pages` (`ShowcaseApp` reaches every component). The `///|` comment over a component is its full
specification.

## Use it, and only it

```toml
[dependencies]
mobile_tokens = { git = "https://github.com/AFK-surf/invar-mobile.git", rev = "<sha>", subdir = "packages/mobile_tokens" }
mobile_ui = { git = "https://github.com/AFK-surf/invar-mobile.git", rev = "<sha>", subdir = "packages/mobile_ui" }
# tests: mobile_audit, from the same repository and rev

[render_thread]
enabled = true
```

Your Invar revision must be the one the library pins (its root `pion.toml`). Raise both together.

**Mobile and desktop never mix.** A phone or tablet screen imports `mobile_tokens` + `mobile_ui`. A desktop or web
app screen imports `desktop_tokens` + `desktop_ui` (this repository). Never both in one subtree, never one's tokens
with the other's components, and never Invar's `lg` / `glass` packages under either. They are different idioms, not
two sizes of one:

| | Mobile (`mobile_*`) | Desktop (`desktop_*`) |
|---|---|---|
| Input | a finger: 44pt / 48dp targets, feedback on the down | a pointer: 24pt targets, hover wash, focus ring, cursors |
| Body text | 17pt (`Body`), nothing under 12 | 13pt (`Body`), nothing under 11 |
| Going deeper | push a page, edge swipe back | panes, popovers, disclosure in place |
| Choosing | a menu out of its control, a sheet | dropdowns, menus, command palette |
| Corners | 38 sheet / 24 card / 16 control / capsules | one ladder from 2 to 20, by role |
| Hover | does not exist | first-class |

A wide window does not turn a phone screen into a desktop one. Sheets, dialogs, trays, toasts and menus keep a
phone's width and are centred (a sheet at most 414pt); a whole app previewed on the web is mounted in a phone-sized
frame ([PATTERNS.md](PATTERNS.md) §9). Two levels side by side on a tablet is `SplitView`.

## The rules that are not negotiable

1. **Components first.** Find it in [CATALOG.md](CATALOG.md) before writing anything. A page only calls components
   and passes arguments; it never styles or lays out a node itself.
2. **Zero bare values.** No number for a size, gap, radius or weight, no colour literal, no duration: a token by
   name, or a new token in `mobile_tokens` first.
3. **44pt / 48dp.** Every target is at least a finger's reach. A smaller visual extends its target transparently
   (`pressable_extend`); it never shrinks the target or grows the layout.
4. **Feedback on the down, the act on the up**, through `Pressable` and nothing else. What a press shows reads
   `press_shown()`, never `pressed()`.
5. **One vertical scroll a screen.** Never one inside another.
6. **Push for hierarchy, sheet for a task, dialog to confirm, menu to choose.** Not interchangeable (below).
7. **Solid by default.** Solid surfaces, solid shadows, no blur at rest. Liquid glass is a material a subtree opts
   into, and only for chrome that floats over what scrolls under it.
8. **Motion is springs on the compositor**: interruptible from where it is drawn, `laid == 0` on its frames,
   `idle == 0` at rest, exits quicker than entries, Reduce Motion honoured.
9. **Every pressable has a name**; state is never colour alone; every screen holds at Dynamic Type 1.3 and 320pt wide.
10. **Not done until proven**: the audit tests green in light and dark on iOS and Android, and 3x offscreen pictures
    looked at.

## Apple's HIG, as this library holds it

**Layout.** Content on the canvas, chrome floating over it. Words on a 20pt text column (`page_x`), chrome 16pt in,
grey groups 16pt (20 from 414 wide), floats clear of the home indicator (`foot_of`). Content passes under bars and
goes out of sight on a soft edge, never cut on a line, never behind a coloured bar or a rule. Group by meaning:
separate things are separate groups (`WellGroup`, `SectionHeader`), never one big card, never a box in a box.

**Navigation** (HIG: Tab bars, Navigation bars).

| Need | Use | Motion says |
|---|---|---|
| A few top-level places | `MobileShell`: a floating tab capsule, glyphs only, the selected one **filled** | switched at once; each place kept as left |
| Deeper into one thing | a row that pushes onto `NavStack`; a back button; a large title that folds | in from the right; back by edge swipe or Back |
| A self-contained task | `Sheet`: detents (`Medium`, `Large`), a grabber, `× … title … ✓` | up from the foot; drag down to dismiss |
| "Are you sure?" | `ConfirmationDialog` (or `Alert` when it cannot be waved off) | a floating card off the foot |
| One of a few options or actions | a menu out of its control (`MenuRow`, `PopUpButton`, `ContextMenuTrigger`) | grows from the control, goes back into it |
| One of many | `SelectField` + `SelectSheet` | |

A tab bar is for places, never actions. A screen has one solid commit (`Button` `Primary` or `Ink`); a toolbar acts
on content and never navigates.

**Touch** (HIG: Gestures, Accessibility). Targets 44pt on iOS, 48dp on Android. A press answers on the finger's down;
slid off before it lifts, nothing happens. Past the slop (6pt / 8dp) the finger belongs to what scrolls. A drag
follows 1:1 and keeps its grab point; a release hands its speed to a spring; past a bound it rubber-bands (0.55).
Standard gestures keep their meaning: swipe from the left edge goes back, swipe down dismisses a sheet, swipe a row
reveals its actions, touch and hold opens a context menu. Every gesture has a visible way to the same thing. Haptics
are the system's, six strengths, chosen by the component.

**Material and colour** (HIG: Materials, Color, Dark Mode). A screen is almost all neutral: a white canvas, three inks,
greys from one ladder; and one accent, kept for the primary commit, a chosen tick and links. Light and dark
are both designed: in dark, floating surfaces are lighter than the canvas and take a rim. Fills never match their
holder (`fill_ladder`). Glass, when a subtree opts in, is physical: it refracts what actually scrolls under it, and
is never laid over a flat ground.

**Type** (HIG: Typography). Eleven named styles (`Display` 68 for a hero figure, `LargeTitle` 30 down to `Caption1` 12), four named weights,
Inter. Sizes
scale with Dynamic Type. Numbers in columns are tabular. Hierarchy comes from the style and the ink (`ink`, `ink2`,
`ink3`), not from more colours or more boxes.

**Never** (web idioms; each has a native answer):

| Never | Instead |
|---|---|
| a select dropdown | a menu (up to about 7), a `SelectSheet` (more) |
| a disclosure opening the next level in place | push a page |
| an outlined input, a box in a box | a borderless well: `TextField` (`Filled` or `InRow`) |
| anything only hover reaches, a tooltip as the only explanation | a label, a second line, a visible control |
| a vertical scroll inside a vertical scroll | one `ScrollColumn` / `WindowedList`; a strip scrolls across |
| a checkbox to confirm a decision | `ConfirmationDialog` |
| a target under 44pt / 48dp | `pressable_extend`, `IconButton(tier=Compact)`, `Button(size=S)` |
| metadata joined with `·` | a second line, a quieter ink |
| a full-width bar, rule or colour strip at the top or foot | floating blocks over a soft edge |
| a shimmer, a spinner for content with a known shape | `Skeleton*` breathing |
| Android drawn as Material | the same look; only hit size, Back and haptics differ |

## Architecture: four layers, one direction

| Layer | Where | May |
|---|---|---|
| Tokens | `mobile_tokens` | hold every value; build no view |
| Atoms | `mobile_ui` `a_*.pion`, `text.pion`, `base.pion` | the only code that paints: a ground, an ink, a radius, a shadow, glass |
| Molecules | `m_*.pion` | lay atoms out and drive their motion; never paint |
| Organisms and screen layout | the rest of `mobile_ui` | compose molecules |
| **Pages (your app)** | your packages | call public components only |

Dependencies point down only. If your page needs something the library lacks, the fix is a component (in the
library, with its tests and pictures in the same commit), not a styled node in the page and not a local copy.

## The skeleton of a screen

A component is a function: first argument the parent `view::View`, returns `view::View`, marked `#render_thread`,
content through `children~`. Text arguments are functions (`fn() { … }`), so they follow signals. Read a signal
while building only through `untracked`.

```pion
///| A root page: a large title that folds, flat rows, a grey group.
#render_thread
pub fn MySkillPage(parent : view::View) -> view::View {
  mobile_ui::Screen(parent, children=fn(root : view::View) -> Unit {
    let sc = view::Scroll::list()
    let haptics = signals::signal(true)
    let top = fn(col : view::View) -> Double { mobile_ui::nav_bar_room(col, mode=mobile_ui::TitleMode::Large) }
    let foot = fn(col : view::View) -> Double { mobile_tokens::foot_of(col) + mobile_tokens::sp_24 }
    // 1. the one scroll, clear of the bars
    let _ = mobile_ui::ScrollColumn(root, scroll=sc, top~, foot~, children=fn(col : view::View) -> Unit {
      let _ = mobile_ui::NavRow(col, title=fn() { "Appearance" }, value=fn() { "Automatic" }, on_push=fn() { () })
      let _ = mobile_ui::ToggleRow(col, title=fn() { "Haptics" }, on=fn() { haptics.get() }, on_change=fn(now) { haptics.set(now) })
      let _ = mobile_ui::Gap(col, step=mobile_tokens::Spacing::X3l)
      let _ = mobile_ui::WellGroup(col, label="Account", children=fn(g : view::View) -> Unit {
        let _ = mobile_ui::WellRow(g, title=fn() { "Notifications" }, icon="bell", on_press=fn() { () })
      })
    })
    // 2. bars and floats, after the column: they lie over it
    let _ = mobile_ui::NavBar(root, title=fn() { "Settings" }, mode=mobile_ui::TitleMode::Large, scrolled=fn() { sc.drawn_now() }, scroll=fn() { Some(sc) })
    // 3. overlays last (ContextMenu, ConfirmationDialog, ToastOverlay …)
  })
}
```

## Motion in one screen

Tier by how much moves: under a finger (`m_press_in` 1.0 / 0.08, `m_choose` 1.0 / 0.17), within a row or bar
(`m_move` 1.0 / 0.22), what pops over (`m_menu_open` 0.75 / 0.24, back on `m_menu` 1.0 / 0.19), as big as the screen
(`m_present` 1.0 / 0.24, away on 1.0 / 0.18; push 1.0 / 0.30). Budget: a 240 Hz frame, 4.167 ms. Things travel:
a selection slides, a control turns into its menu (`MenuMorph`), a card changes height in place (`CardMorph`), one
tray card goes from step to step (`MorphTray`), glyphs turn into each other by their shape, figures turn over like
`numericText`. In a page you change a signal and the component moves; you write no animation. Everything else is in
[MOTION.md](MOTION.md).

## Mistakes agents make

| Mistake | Fix |
|---|---|
| Copying a number from a document into code | Use the token by name. Prose can be stale; `mobile_tokens/src` is the truth |
| `.padding(...)` / `.ground(...)` / `.radius(...)` in a page | `PageInset`, `Gap`, `Padded`, or the component's argument |
| A card around everything | Rows on the canvas, or a `WellGroup`; never nested |
| A `Sheet` for a detail page, or a push for a form | Push = deeper; sheet = a task that ends |
| Own tab bar, own back button, own bottom sheet | `MobileShell`, `NavBar(leading=IconButton("chevron-left"))`, `Sheet` |
| Tab icon only recoloured when selected | Say `icon`; the shell draws the filled twin |
| Glyph nudged with `dx` / `dy` | `Glyph(optical=true)` |
| Overlay layer built before the content | Build overlays last; one host per kind a screen |
| `Toggle` for something that needs Save, `Checkbox` to agree | `Toggle` acts at once; confirm in a dialog |
| Fading between two states | Let the component travel; pick the one that morphs |
| A long `ScrollColumn` of thousands of rows | `WindowedList`, rows read through `key()` |
| Reading a signal while building | `signals::untracked(…)`, or put the read in a `fn() { … }` argument |
| Desktop habits: hover states, dense 13pt rows, tooltips | This is a phone. See the table above |
| "Compiles" reported as done | Run the gates below |

## Gates before calling it done

1. **Tests** ([PATTERNS.md](PATTERNS.md) §10), for every screen: `mobile_audit::assert_mobile_native` on iOS
   (`platform=1`) and Android (`platform=2`), light and dark, at 320 / 393 / 430 wide and Dynamic Type 1.3;
   `assert_idle_quiet` at rest; Android's Back closing overlays in order; for motion you authored,
   `assert_motion_composited` and `assert_host_driven_motion`, interrupted part way.
2. **Pictures**: 3x offscreen renders (Invar's `film::picture`, the native renderer), before and after, same size
   and data, light and dark. Never a simulator or browser screenshot. Look at them at full size: lines, concentric
   corners, optical centring, nothing cut, one accent, one solid commit.
3. **Static**: `pionc fmt --check`, `pionc check` (native and `wasm32`), no glass call outside the library's one
   atom, no bare colour, radius, spacing or weight, no styling call in a page, no private path or name in a public
   file. The library's own repository runs all of it as `bash scripts/gates.sh` (`check_layers.py`: only atoms
   paint; `check_arch.py`: tokens, optical centring, press and curve rules; `check_hygiene.py`); hold your app to
   the same.
4. **Say what was not verified.** A gesture's feel and real frame pacing need a device; offscreen CPU time is not a
   phone's.
