---
name: invar-mobile
description: Build native-feeling iOS and Android screens in Pion with the invar-mobile component library (mobile_tokens + mobile_ui on the Invar UI framework), following Apple's Human Interface Guidelines. Use when designing, writing, reviewing or testing any phone or tablet UI on Invar - screens, navigation, sheets, lists, forms, composers, motion and gestures - when choosing among the library's components and tokens, when a product's style, brand or type has to show in the look (MobilePreset), or when an existing product's look has to be matched 1:1 (its own brand fill, canvas tone, tab bar, button shape, edges, tactile keys, display weight). Not for desktop or web-style UI, which uses desktop_tokens + desktop_ui.
---

# invar-mobile

`invar-mobile` (`packages/mobile_*` in github.com/AFK-surf/invar-ui, MIT) is a component library for phones on
[Invar](https://github.com/AFK-surf/invar): one native behaviour on iOS and Android (HIG text styles, 44pt / 48dp
targets, 1:1 gestures, interruptible springs, no web idioms) under a look a product chooses. Its own look, used when
nobody asks for another, is white paper, one blue accent, solid floating surfaces and Inter. This skill is how to
build with it. Every name and argument here is held to the source beside it
(`scripts/check_doc_names.py`), and every code block was compiled. In an app pinned to another revision, the source it
pins wins.

| Read | For |
|---|---|
| this file | the two layers, the rules, the HIG map, the screen skeleton, the gates |
| [STYLES.md](STYLES.md) | a product's style, brand or type: the thirteen choices of a look, the five-step protocol, matching a reference 1:1, conflicts, seven compiled looks |
| [CATALOG.md](CATALOG.md) | which component: all by HIG category, calls, when to use and when not |
| [PATTERNS.md](PATTERNS.md) | whole screens as compiled recipes: shell, push, sheet, lists, menus, composer, tests |
| [TOKENS.md](TOKENS.md) | every value: colour and looks, type, spacing, corners, sizes, material, haptics |
| [MOTION.md](MOTION.md) | every spring and threshold, gestures, morphs, the motion feel, the 240 Hz budget |

In the library's own repository: `docs/mobile/CATALOG.md` (measures and motion of each component),
`docs/mobile/GESTURES.md` (the gesture contracts), `docs/mobile/RECIPES.md`, `packages/mobile_ui/AGENTS.md` (rules for
changing the mobile library), and the example apps in `packages/mobile_pages` (`ShowcaseApp` reaches every component).
The `///|` comment over a component is its full specification.

## Use it, and only it

```toml
[dependencies]
mobile_tokens = { git = "https://github.com/AFK-surf/invar-ui.git", rev = "<sha>", subdir = "packages/mobile_tokens" }
mobile_ui = { git = "https://github.com/AFK-surf/invar-ui.git", rev = "<sha>", subdir = "packages/mobile_ui" }
# tests: mobile_audit, from the same repository and rev

[native]
allow_deps = ["halt", "host", "hostapi"]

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
| Input | a finger: 44pt / 48dp targets, feedback on the down; a focus ring once a key moves the focus | a pointer: 24pt targets, hover wash, focus ring, cursors |
| Body text | 17pt (`Body`), nothing under 12 | 13pt (`Body`), nothing under 11 |
| Going deeper | push a page, edge swipe back | panes, popovers, disclosure in place |
| Choosing | a menu out of its control, a sheet | dropdowns, menus, command palette |
| Corners | 38 sheet / 24 card / 16 control / capsules (cards and controls moved by a look's roundness; buttons rounded keys where a look says so) | one ladder from 2 to 20, by role |
| A product's look | `MobilePreset`: no density, no free edge style | its own suite preset, its own axes |
| Hover | does not exist | first-class |

A wide window does not turn a phone screen into a desktop one. Sheets, dialogs, trays, toasts and menus keep a
phone's width and are centred (a sheet at most 414pt); a whole app previewed on the web is mounted in a phone-sized
frame ([PATTERNS.md](PATTERNS.md) §9). Two levels side by side on a tablet is `SplitView`.

## Two layers

Everything in this skill is of one of two kinds. Tell them apart before writing or reviewing anything.

**Layer A: the native floor. Hard in every look; no style, brand or brief moves it.**

| Invariant | The number or the rule | Held by |
|---|---|---|
| 240 Hz | a frame of motion, a gesture or a look switched lays nothing out (`laid == 0`; a face changed sets words again once); at rest nothing is drawn (`idle == 0`); work never grows with the data held; budget 4.167 ms | `assert_motion_composited`, `assert_idle_quiet`, `assert_node_budget` |
| A finger's reach | every target at least 44pt on iOS, 48dp on Android; a smaller visual extends it (`pressable_extend`) | `assert_mobile_native` |
| 1:1 gestures | a drag follows the finger and keeps its grab point; a release hands its speed to a spring; every animation is interruptible from where it is drawn; feedback on the down | `GESTURES.md`, the motion tests |
| Four layers | tokens, atoms (the only code that paints), molecules, organisms; pages call components and style nothing; zero bare values | `check_layers.py`, `check_arch.py` |
| Mobile and desktop apart | `mobile_*` and `desktop_*` never in one subtree, never one's tokens with the other's components | imports |
| Words that read | measured by APCA (`apca`, its `Lc`): `ink` and `ink2` at least 60 on the canvas and a well; positive and warning words 60; an accent at least 55 on a light canvas, 45 on a dark one; words on a solid ground, worked out from that ground, at least `on_fill_least` 60 (white on the default blue reads 68; a commit that must meet WCAG 2's 4.5:1 is said `cta: Ink`; a middling brand colour kept as said may fall short, 54 at the least), what is no word `lc_mark` 30; `ink3` is a hint's grey (30) and never the only carrier of anything; state never colour alone; nothing under 12pt; Dynamic Type 1.3 | `theme_contrast_test` (every preset choice and 24 brand seeds), `assert_mobile_native` |
| Optical centring | a glyph in a disc, square or capsule is `Glyph(optical=true)`; never a literal `dx` / `dy`; glyph+label capsules balance optical center of gravity via `capsule_sides` (`capsule_glyph_ink(pad) = 0.75 * pad`, `pad / 3` floor) | `check_arch.py`, `mobile_audit` |
| Concentric corners | inner = outer - inset; capsules for what is pressed or chosen (a look's rounded keys are its buttons' own shape, `key_corner`, never a roundness squaring a capsule); a sheet concentric with the display (`r_sheet` 38, `r_sheet_foot` 47) | `check_arch.py`, `Theme::corner` |
| Reduce Motion | travel becomes arriving at once or a 120ms fade; every gesture still works | the motion tests |
| Native structure | one vertical scroll; push for hierarchy, sheet for a task, dialog to confirm, menu to choose; filled fields and no box in a box (a crisp look's one line goes round a card or a field on the page, never round one inside another); no free edge style, no density shift, no `Instant` motion; floating chrome over a soft edge (a docked look's system tab bar aside); no blur at rest; glass drawn by one atom | `assert_mobile_native`, `check_arch.py` |

**Layer B: the look. A default, then a product's.**

| The person | The look | How |
|---|---|---|
| said nothing about style | the library's own: `MobilePreset::default()` (white paper, the palette's blue `#0E87FF` / `#4EA1FF`, pure greys, soft solid shadows, Inter, the native springs, capsule buttons, borderless fields, the floating tab capsule) | nothing to do; do not invent a style nobody asked for |
| named a UI style, a brand or a kind of product | theirs. **The five-step protocol in [STYLES.md](STYLES.md) is mandatory**: read the brief into the thirteen choices, say it once as a `MobilePreset`, say the rest by role, run Layer A again in the look, show pictures with the adaptation note | handing back the default grey and white is a failed task |
| gave a product to match (screenshots, an existing app, "1:1") | that product's. **"Matching a reference 1:1" in [STYLES.md](STYLES.md)**: measure the reference into the thirteen choices (its own brand fill and the ink on it, its canvas tone, its tab bar, its button shape and lip, its edges, its display weight), write the literal, compare pictures side by side, say what stays the library's | the brand's colour dropped into the default look is a failed match |

A look is thirteen closed choices and two seed colours, no more. Six axes every look has: canvas and neutrals, brand
accent and the commit, depth, roundness, typeface, motion feel. Seven a product opts into, each the library's own
unless said: how the accent's solid grounds are drawn (`AccentFill::Vivid`: the brand's own colour, however light,
its words `Lc 60` on it), the canvas tone (`CanvasTone::OledBlack`, `Tinted`, `PureWhite`), the tab bar (`TabBarStyle::Docked`,
named tabs), the button shape (`MobileButtonShape::Rounded`), a line round cards and fields
(`MobileEdge::Subtle` a hairline, `Crisp` 2pt), the display weight (`DisplayWeight::Bold`, `Black`), and how the icons are
drawn (`with_icon_manner`: `IconManner::Playful`, `Athletic`, `Technical`, `Soft`, `Editorial`); with them a tactile key's lip
(`MobileFinish::Tactile3D`) and a breath of the brand's hue in the greys (`NeutralChroma::BrandTint`). There is no
density axis and no free edge style on a phone, on purpose. Where a brief and Layer A disagree (32pt targets, a
border in the brand's colour, an offset shadow), Layer A holds, the nearest thing inside it is done, and the
hand-over says so: never a silent substitution, never a painted workaround.

Whenever this skill names a colour, a shadow, a corner of a card or a face, it is the default look's value. In code
it is always the theme's role (`theme(v).accent`, `theme(v).corner(r_l)`, `Button`'s `Primary`), never that value.

## The rules that are not negotiable

All Layer A.

1. **Components first.** Find it in [CATALOG.md](CATALOG.md) before writing anything. A page only calls components
   and passes arguments; it never styles or lays out a node itself.
2. **Zero bare values.** No number for a size, gap, radius or weight, no colour literal, no duration: a token by
   name, or a new token in `mobile_tokens` first. The one colour literal an app may hold is its brand's seed, in its
   one look file.
3. **44pt / 48dp.** Every target is at least a finger's reach. A smaller visual extends its target transparently
   (`pressable_extend`); it never shrinks the target or grows the layout.
4. **Feedback on the down, the act on the up**, through `Pressable` and nothing else. What a press shows reads
   `press_shown()`, never `pressed()`.
5. **One vertical scroll a screen.** Never one inside another.
6. **Push for hierarchy, sheet for a task, dialog to confirm, menu to choose.** Not interchangeable (below).
7. **No blur at rest; glass only where it is physical.** Liquid glass is a material a subtree opts into
   (`SurfaceMaterial::LiquidGlass`), and only for chrome that floats over what scrolls under it. (Which material a
   product's chrome takes, solid or glass, is its look's choice, Layer B; solid is the default.)
8. **Motion is springs on the compositor**: interruptible from where it is drawn, `laid == 0` on its frames,
   `idle == 0` at rest, exits quicker than entries, Reduce Motion honoured.
9. **Every pressable has a name**; state is never colour alone; every screen holds at Dynamic Type 1.3 and 320pt wide.
10. **A look is said once, by its preset, and drawn by role.** A theme is only ever `Theme::from_preset(preset)`. No
    component is handed a colour, a radius, a shadow or a spring; no `Theme` is written as a struct literal; no
    pressed or hovered colour is said apart from `Theme::pressed` / `hovered`. A border, a lip under a button, a
    labelled tab bar or a heavier title is the preset's choice too (`with_edge`, `with_finish`, `with_tab_bar`,
    `with_display_weight`), and a gradient is a card's role (`SurfaceTone::Wash`): never something a page draws.
11. **Not done until proven**: the audit tests green in light and dark on iOS and Android, and 3x offscreen pictures
    looked at; for a product's look, in that look, with the adaptation note.

## Apple's HIG, as this library holds it

Behaviour here is Layer A. Where a paragraph describes a colour or a face, it says so: that part is the default
look.

**Layout.** Content on the canvas, chrome floating over it. Words on a 20pt text column (`page_x`), chrome 16pt in,
grey groups 16pt (20 from 414 wide), floats clear of the home indicator (`foot_of`). Content passes under bars and
goes out of sight on a soft edge, never cut on a line, never behind a coloured bar or a rule. Group by meaning:
separate things are separate groups (`WellGroup`, `SectionHeader`), never one big card, never a box in a box.

**Navigation** (HIG: Tab bars, Navigation bars).

| Need | Use | Motion says |
|---|---|---|
| A few top-level places | `MobileShell`: a floating tab capsule, glyphs only, the selected one **filled** (the default look; a preset may dock the bar across the foot and name its tabs: `with_tab_bar`) | switched at once; each place kept as left |
| Deeper into one thing | a row that pushes onto `NavStack`; a back button; a large title that folds | in from the right; back by edge swipe or Back |
| A self-contained task | `Sheet`: detents (`Medium`, `Large`), a grabber, `× … title … ✓` | up from the foot; drag down to dismiss |
| "Are you sure?" | `ConfirmationDialog` (or `Alert` when it cannot be waved off) | a floating card off the foot |
| One of a few options or actions | a menu out of its control (`MenuRow`, `PopUpButton`, `ContextMenuTrigger`) | grows from the control, goes back into it |
| One of many | `SelectField` + `SelectSheet` | |

A tab bar is for places, never actions. A screen has one solid commit (`Button` `Primary`, drawn in the look's
`Theme::cta`: the accent's fill, or the ink where the preset says `cta: Ink`; or `Button` `Ink`); a toolbar acts on
content and never navigates.

**Touch** (HIG: Gestures, Accessibility). Targets 44pt on iOS, 48dp on Android. A press answers on the finger's down;
slid off before it lifts, nothing happens. Past the slop (6pt / 8dp) the finger belongs to what scrolls. A drag
follows 1:1 and keeps its grab point; a release hands its speed to a spring; past a bound it rubber-bands (0.55).
Standard gestures keep their meaning: swipe from the left edge goes back, swipe down dismisses a sheet, swipe a row
reveals its actions, touch and hold opens a context menu. Every gesture has a visible way to the same thing. Haptics
are the system's, six strengths, chosen by the component.

**Material and colour** (HIG: Materials, Color, Dark Mode). Layer A: light and dark are both designed and a dark
twin is always worked out, never written by hand; in dark, floating surfaces are lighter than the canvas and take a
rim; fills never match their holder (`fill_ladder`); words read on what they stand on; state is never colour alone;
glass, when a subtree opts in, is physical: it refracts what actually scrolls under it, and is never laid over a
flat ground. The default look, Layer B: a screen almost all neutral, a white canvas, three inks, pure greys, and one
blue accent kept for the primary commit, a chosen tick and links. The HIG asks for none of white, blue or grey: a
product's preset turns the neutrals warm or to its brand's hue, the page true black or a faint grey under white
cards, the accent to its brand, its solid grounds to the brand's own colour, the commit to ink
([STYLES.md](STYLES.md)).

**Type** (HIG: Typography). Layer A: eleven named styles (`Display` 68 for a hero figure, `LargeTitle` 30 down to
`Caption1` 12), four named weights, sizes scaling with Dynamic Type, numbers in columns tabular, hierarchy from the
style and the ink (`ink`, `ink2`, `ink3`), not from more colours or more boxes. The default look sets them in Inter;
a preset sets titles and other words in Inter, the system's face or the app's brand face (`MobileFace`), and may
stand its hero figure, its two largest titles and its buttons' words heavier (`DisplayWeight`: 700, or 900
`w_black` for the figure and those titles alone).

**Never** (web idioms; each has a native answer; all Layer A, in every look):

| Never | Instead |
|---|---|
| a select dropdown | a menu (up to about 7), a `SelectSheet` (more) |
| a disclosure opening the next level in place | push a page |
| an outlined input or card drawn by a page, a box in a box, an outlined button (there is no `Outline` emphasis and no free edge style, whatever the brand) | a borderless well: `TextField` (`Filled` or `InRow`); where the product's cards and fields keep a line, the look says so once (`with_edge(.Crisp)`) |
| anything only hover reaches, a tooltip as the only explanation | a label, a second line, a visible control |
| a vertical scroll inside a vertical scroll | one `ScrollColumn` / `WindowedList`; a strip scrolls across |
| a checkbox to confirm a decision | `ConfirmationDialog` |
| a target under 44pt / 48dp | `pressable_extend`, `IconButton(tier=Compact)`, `Button(size=S)` |
| metadata joined with `·` | a second line, a quieter ink |
| a full-width bar, rule or colour strip at the top or foot (a brand's colour too), a tab bar of your own | floating blocks over a soft edge; the brand through the accent and toned cards; the system's docked tab bar only as the look's choice (`with_tab_bar(.Docked, labels=true)`), drawn by `MobileShell` |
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
library, with its tests and pictures in the same commit), not a styled node in the page and not a local copy. The
same holds for a look: what a `MobilePreset` and a role (`ButtonStyle`, `SurfaceTone`) cannot say is a choice to
propose to the library, not a colour to paint in a page.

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
    let foot = fn(col : view::View) -> Double { mobile_tokens::page_foot_of(col) + mobile_tokens::sp_24 }
    // 1. the one scroll, clear of the bars
    let _ = mobile_ui::ScrollColumn(root, scroll=sc, top~, foot~, children=fn(col : view::View) -> Unit {
      let _ = mobile_ui::NavRow(col, title=fn() { "Appearance" }, value=fn() { "Automatic" }, on_push=fn() { () })
      let _ = mobile_ui::ToggleRow(col, title=fn() { "Haptics" }, on=fn() { haptics.get() }, on_change=fn(now) { haptics.set(now) })
      let _ = mobile_ui::Gap(col, step=mobile_tokens::Spacing::X3l)
      let _ = mobile_ui::WellGroup(col, label=fn() { "Account" }, children=fn(g : view::View) -> Unit {
        let _ = mobile_ui::WellRow(g, title=fn() { "Notifications" }, icon=invar_icons::bell(), on_press=fn() { () })
      })
    })
    // 2. bars and floats, after the column: they lie over it
    let _ = mobile_ui::NavBar(root, title=fn() { "Settings" }, mode=mobile_ui::TitleMode::Large, scrolled=fn() { sc.drawn_now() }, scroll=fn() { Some(sc) })
    // 3. overlays last (ContextMenu, ConfirmationDialog, ToastOverlay …)
  })
}
```

The page says nothing of its look, and that is the point: the same page is drawn in the default look or a
product's by what its root provides. Nothing provided, or `mobile_tokens::provide_theme(v, dark)`: the default.
A product: `mobile_tokens::provide_preset(v, fn() { my_look().with_dark(ui::system_dark()) })` once at the root, and
`mobile_tokens::provide_look(v, fn(p) { p.inverted() })` for a subtree that differs ([STYLES.md](STYLES.md), "The
look file"). `provide_theme` under a product's look would put the default back: there, turn the preset instead.

## Motion in one screen

Tier by how much moves: under a finger (`m_press_in` 1.0 / 0.08, `m_choose` 1.0 / 0.17), within a row or bar
(`m_move` 1.0 / 0.22), what pops over (`m_menu_open` 0.75 / 0.24, back on `m_menu` 1.0 / 0.19), as big as the screen
(`m_present` 1.0 / 0.24, away on 1.0 / 0.18; push 1.0 / 0.30). Budget: a 240 Hz frame, 4.167 ms. Things travel:
a selection slides, a control turns into its menu (`MenuMorph`), a card changes height in place (`CardMorph`), one
tray card goes from step to step (`MorphTray`), glyphs turn into each other by their shape, figures turn over like
`numericText`. In a page you change a signal and the component moves; you write no animation. Those numbers are the
`Native` feel; a preset's `feel` makes every spring `Snappy` (response x0.85) or `Lively` (a place or a size landing
at damping 0.8) without a page or a component saying anything, and never touches a finger's 1:1. In a tactile look
(`MobileFinish::Tactile3D`) a button answers the down by going 3pt into its lip in place of sinking, on the same
way. Everything else is in [MOTION.md](MOTION.md).

## Mistakes agents make

| Mistake | Fix |
|---|---|
| Copying a number from a document into code | Use the token by name. Prose can be stale; `mobile_tokens/src` is the truth |
| `.padding(...)` / `.ground(...)` / `.radius(...)` in a page | `PageInset`, `Gap`, `Padded`, or the component's argument |
| A card around everything | Rows on the canvas, or a `WellGroup`; never nested |
| A `Sheet` for a detail page, or a push for a form | Push = deeper; sheet = a task that ends |
| Own tab bar, own back button, own bottom sheet | `MobileShell`, `NavBar(leading=IconButton("chevron-left"))`, `Sheet` |
| Tab icon only recoloured when selected | Say `icon`; the shell draws the filled twin |
| Glyph nudged with `dx` / `dy`, or equal left/right padding on an asymmetric icon+text capsule | `Glyph(optical=true)` for centroid centring; tighten the glyph end ~25% (3:4 optical ratio, pure-words ends symmetric) through shared tokens/atoms so visual centre of gravity stays centred |
| Overlay layer built before the content | Build overlays last; one host per kind a screen |
| `Toggle` for something that needs Save, `Checkbox` to agree | `Toggle` acts at once; confirm in a dialog |
| Fading between two states | Let the component travel; pick the one that morphs |
| A long `ScrollColumn` of thousands of rows | `WindowedList`, rows read through `key()` |
| Reading a signal while building | `signals::untracked(…)`, or put the read in a `fn() { … }` argument |
| Desktop habits: hover states, dense 13pt rows, tooltips | This is a phone. See the table above |
| A style, brand or product type was named and the screen came back default white and blue | Run the protocol in [STYLES.md](STYLES.md); the look is the task |
| A style invented when nobody asked for one | `MobilePreset::default()` |
| A brand colour written into a component, a `Theme` built as a struct literal or edited by field | One `MobilePreset` in the look file; `with_brand(seed)`; `Theme::from_preset` does the rest |
| `provide_theme` inside a product's look to get a dark section | `provide_look(v, fn(p) { p.with_dark(true) })`: the look kept, only its input turned |
| An accent button on a card in the accent's solid ground | `Button(kind=Ink)` or a quiet style there |
| Outlines, small targets or square buttons painted in because the brand "needs" them | Layer A holds; do the nearest thing inside it (`with_edge(.Crisp)`, the compact tiers, `with_button_shape(.Rounded)`) and say so in the adaptation note |
| A bright brand colour (a lime, a yellow) came back darkened on the buttons when the reference shows it as it is | `with_fill(.Vivid, on=<the brand's ink>)`: solid grounds are the seed itself; only words and glyphs in the accent are worked out to read |
| Black or white words written onto a brand fill | `Ink::OnAccentFill` / `Theme::on_accent_fill`: the brand's own `on`, or a deep ink of its hue, `Lc 60` |
| A reference "matched" by eye: the default look with a new accent | Measure it into the thirteen choices ([STYLES.md](STYLES.md), "Matching a reference 1:1"); canvas tone, button shape, edge, tab bar and display weight are what an eye recognises first |
| A border, a lip, a gradient or a labelled tab bar built in a page to get nearer a reference | Each is one preset choice (`with_edge`, `with_finish(.Tactile3D)`, `with_tab_bar`) or one role (`SurfaceTone::Wash`), or not drawn |
| `with_dark(ui::system_dark())` on a look that is dark by design | Provide `oled_banking()` as it is; `OledBlack` only shows in dark |
| "Compiles" reported as done | Run the gates below |

## Gates before calling it done

1. **Tests** ([PATTERNS.md](PATTERNS.md) §10), for every screen: `mobile_audit::assert_mobile_native` on iOS
   (`platform=1`) and Android (`platform=2`), light and dark, at 320 / 393 / 430 wide and Dynamic Type 1.3;
   `assert_idle_quiet` at rest; Android's Back closing overlays in order; for motion you authored,
   `assert_motion_composited` and `assert_host_driven_motion`, interrupted part way. Under a product's look, all of
   it in that look, and the look switched while the screen is up lays nothing out ([STYLES.md](STYLES.md), "Prove a
   look").
2. **Pictures**: 3x offscreen renders (Invar's `film::picture`, the native renderer), before and after, same size
   and data, light and dark. Never a simulator or browser screenshot. Look at them at full size in three passes.
   Layer A, every look: lines, concentric corners, optical centring & visual centre of gravity (single-glyph `optical=true`, asymmetric icon+text capsules tightened ~25% on the glyph end, `words_trim(true)` vertical middle, first-line alignment beside wrapped text, baseline alignment across mixed type sizes), nothing cut, nothing under 12pt, words that
   read, one solid commit. The default look only: almost all neutral, one accent. A product's look only: every
   choice the brief named shows, the same screen beside its default-look picture (and beside the reference, where
   one was to be matched), the adaptation note with it.
3. **Static**: `pionc fmt --check`, `pionc check` (native and `wasm32`), no glass call outside the library's one
   atom, no bare colour, radius, spacing or weight, no styling call in a page, no private path or name in a public
   file. The library's own repository runs all of it as `bash scripts/gates.sh` (`check_layers.py`: only atoms
   paint; `check_arch.py`: tokens, optical centring, press and curve rules; `check_hygiene.py`); hold your app to
   the same.
4. **Say what was not verified.** A gesture's feel and real frame pacing need a device; offscreen CPU time is not a
   phone's.
