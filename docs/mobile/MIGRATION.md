# Migrating from 0.1 to 0.2

What an app built on invar-mobile 0.1 (`834b85ed`) has to change to build on 0.2, and what it will see change without
changing anything. The list of breaking changes was taken from the public declarations of `mobile_tokens`,
`mobile_ui`, `mobile_audit` and `mobile_pages` in both versions: everything not named here was only added (new
components, new optional arguments with defaults), and code calling it as 0.1 did still builds.

## Pin both repositories together

> Note: `AFK-surf/invar-mobile` has been merged into `AFK-surf/invar-ui`; all `mobile_*` packages now live under
> `packages/mobile_*` in `https://github.com/AFK-surf/invar-ui.git`.

The packages are pinned by commit, and 0.2 is pinned to a newer Invar (`d61b1ef5`, see the root `pion.toml`). Move
your own Invar pin to the same revision in the same change as the component repo one, so the build holds one Invar:
the components are built against that revision's `view` and `ui`, and are tested only with it.

```toml
[dependencies]
mobile_tokens = { git = "https://github.com/AFK-surf/invar-ui.git", rev = "<sha>", subdir = "packages/mobile_tokens" }
mobile_ui = { git = "https://github.com/AFK-surf/invar-ui.git", rev = "<sha>", subdir = "packages/mobile_ui" }
view = { git = "https://github.com/AFK-surf/invar.git", rev = "<the rev invar-ui's pion.toml names>", subdir = "packages/view" }

[native]
allow_deps = ["halt", "host", "hostapi"]
```

Nothing moves under a pinned commit: an app that stays on the 0.1 commit (and its Invar) keeps building as it did, and
can move when it is ready.

## Breaking changes

### `Badge` is now a component; the badge enum is `BadgeKind`

In 0.1, `mobile_ui::Badge` was the enum a `TabItem` took (`NoBadge`, `Dot`, `Count`). In 0.2 `Badge(parent, kind~)`
is the atom that draws a badge, and what it shows is `BadgeKind` (`NoBadge`, `Dot`, `Count(s)`, and new, `Text(s)`).
`TabItem.badge` and `TabItem::new(badge~)` take `() -> BadgeKind`.

```pion frag
// 0.1
fn tab_badge() -> mobile_ui::Badge { mobile_ui::Badge::Count("3") }
```

```pion
// 0.2
fn tab_badge() -> mobile_ui::BadgeKind { mobile_ui::BadgeKind::Count("3") }

fn inbox_tab() -> mobile_ui::TabItem { mobile_ui::TabItem::new("Inbox", icon=invar_icons::inbox(), badge=tab_badge) }
```

The variants keep their names, so code that only writes them unqualified (`mobile_ui::Dot`) builds as it is; where
the type is named, rename it. A `match` over it needs an arm for `Text`.

### `mobile_tokens::press_feel` is gone: use `mobile_ui::pressable`

Press feedback now comes from one atom, which also gives the control its target size, its name, its haptic, and calls
the press off when the finger moves into a scroll:

| 0.1 | 0.2 |
|---|---|
| `mobile_tokens::press_feel(v)` on a control you made pressable yourself | `mobile_ui::pressable(v, label=…, on_press=…)` (its `feel` is `Sink`, `press_scale_for`) |
| `mobile_tokens::press_feel(v, row=true)` | `mobile_ui::pressable(v, label=…, on_press=…, feel=mobile_ui::PressFeel::RowWash)` |
| the sink alone, on a node whose press something else already takes (a `headless::button`) | `mobile_ui::pressable_sink(v)` |

Give a node one of these, once. `pressable(feel=Sink)` already sinks: calling `pressable_sink` on the same node as
well, or keeping Invar's own `motion::press_feel` beside either, sinks it twice. Where what is seen is not the target
itself (a capsule in a taller target), `pressable_wash(face, by=target, feel=…)` washes the face.

### `nav_fold` and `nav_fold_span` are gone: give the `NavBar` its scroll

A large title no longer folds over a fixed 32pt span that an app could read and drive. It goes up with the page one
to one and out of sight on the bar's soft edge, and the inline title fades in by the clock once it is under. Pass the
bar what it needs and let it do the rest:

- `scrolled`: how far the page is scrolled (`sc.drawn_now()`), as before;
- `scroll`: the page's scroll (`fn() { Some(sc) }`), so a page let go part way through the title's way comes to rest
  at the nearer end;
- `room`, under a back button: the signal the bar tells where the page's content starts (with `nav_fold_room` on the
  page, so a short page can still take its title all the way under).

Do not work out a fold of your own from the scroll, fade either title yourself, or `put` the scroll to snap it: the
bar's snap rides the scroll's own fling (`Scroll::settle_to`) and is caught by a finger like any fling; one pushed
frame by frame from outside is not. RECIPES.md §1 and §2 show both bars in full.

### One corner ladder: `r_xl` and `r_menu` are gone

Every corner is a step of one ladder: `r_sheet` 38 (what floats off the screen's edges), `r_l` 24 (cards, the menu,
the popover), `r_m` 16 (a control's box: fields, tiles), `r_s` 12 (thumbnails), `r_xs` 6, or a capsule. `r_xl` (28)
and `r_menu` (32) are gone: use `r_l`, and `concentric(outer, inset)` for what stands inside. A text field's corners
are `field_r`.

### Tokens nothing read are gone

`change_card_pad`, `menu_words_at`, `menu_card_out`, `mood_pad_pad_y`, `mood_step` and `trend_ink` were read by
nothing in 0.2 and are gone (a trend line's ink is said by its `ink` parameter).

### `Theme` has more fields

`Theme` gained `track`, `pill_on_well`, `knob` and `shadow_knob`. Code that builds a `Theme` with a struct literal
must give them; code that reads `mobile_tokens::theme(v)` is unaffected.

## What changes without a code change

No compatibility mode keeps 0.1's motion or look: what 0.2 draws differently, it draws differently for everyone.

- **Soft edges under bars.** What scrolls under the top bar, a tab bar, a foot bar or a composer is eased out over a
  `t³(4 − 3t)` ramp that grows from its gap at rest (24pt under a plain bar, 8pt under a large title below a back button, and on a root page the gap over its large title, which follows the type size) to 40pt (`mobile_tokens::edge_soft`) as content goes
  under, instead of 0.1's fixed 24pt; a large title is no longer cut on a line. The edge is a band of canvas laid over
  what scrolls, so it is right only over a page whose ground is the plain canvas (see CATALOG.md, NavBar). An
  `EasingEdge` of your own keeps its fixed length unless you give it the page's scroll
  (`scroll=fn() { Some(sc) }`): it then goes with the finger, and glides to its new length where rows come or go.
- **Large titles.** Pulled past the top on iOS, the large title comes down with the page and back with it; on Android
  the page stretches and the title stays.
- **Separators in groups.** The line between two rows starts at the upper row's words: after a row led by a glyph at
  its words (56pt in a grey group, 52 on the canvas), after one without at 16 (20 on the canvas), whatever the row
  below holds.
- **Tab reselect.** A press on the tab on screen takes its page to the top on a spring that a finger catches where it
  is and drags from there; pressing the tab again on the way adds nothing. A `MobileShell`'s pages draw no scroll bar,
  with a mouse attached too.
- **`assert_mobile_native`** judges nested scrolling by each scroll's real direction, not by its size: a horizontal
  strip in a vertical page is no longer reported, two vertical scrolls inside each other still are.
- **Titles a step quieter.** Large Title 30/36, Title 1 24/30, Title 2 21/27, Title 3 19/24, all semibold (Headline
  17/22 semibold unchanged): a page's large title, a dialog's and an empty state's are smaller and lighter.
- **The Family look.** Alerts and confirmations are a floating card with their title at the start and a round × for
  Cancel; fields and a page's search field are the well grey with a control's corners (16) instead of a capsule;
  `Tinted` and `Destructive` buttons stand on a tint of their colour; a chosen row's mark is an accent badge with a
  white tick; the menu and the popover have a card's corners (24); a toast is a capsule; a `RangeBar`'s capsule slides
  between periods.
- **Faces beside two lines.** A `Leading::Avatar` beside a second line is 40 (M) on both lines' middle in a grey group
  too (it was 24 there), and stays in that place where the words take more lines; a `ListRow` whose `leading` is a face
  says so with `lead_centred=true` (its column is then a face's wide).
- **One inset, never two.** A row in a `DisclosureGroup` stands on the group's own 16 (`row_side_ctx`), its title on
  the head's line and its end on the chevron's; a `CoverGrid` inside a `PageInset` stands in once, by itself.
- **Overlays brisker, and gone quicker than they come.** A sheet rises on `m_present` 0.25 and goes on
  `m_present_close` 0.20 (`m_present_close_pt` for a way in points); a dialog rises on `m_dialog` 0.23 and goes on
  `m_dialog_close` 0.19; `m_snap` 0.24 (`snap_response`); a menu opens on `m_menu_open` 0.78 / 0.17 and closes on
  `menu_response` 0.12 with a 60ms fade; `m_toast` 0.28.
- **Hidden passwords** draw their dots at `secure_dot_scale` (1.4) the size of words, as the system's secure field.
- **Tokens** with new values: `menu_from_scale` 0.62 (was 0.6); `m_knob` is `spring_of(1.0, 0.18)` (was Invar's
  `motion::knob_spring`). `m_menu` is unchanged (1.0 / 0.30), now said through `menu_response`.
