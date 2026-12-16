# Catalog

Every public component on one page, layer by layer. Sizes in points (iOS pt = Android dp), at 1x. Each layer only uses
the ones above it: tokens → atoms (`a_*.pion`, `text.pion`, `base.pion`) → molecules (`m_*.pion`) → organisms and
screen layout (the rest of `mobile_ui/src`) → pages (`mobile_pages`). Only atoms paint; `scripts/check_layers.py`
holds every file to that. [RECIPES.md](RECIPES.md) shows how they combine into screens.

## Tokens (`mobile_tokens`)

**Type** (`TextStyle`: system font, HIG text styles, scaled by Dynamic Type; weights 400 / 500 / 600 / 700; nothing under 12):
`LargeTitle 34/41 700` · `Title1 28/34 700` large page title (`TitleMode::Large`) · `Title2 22/28 700` ·
`Title3 20/25 600` empty state, confirmation choices · `Headline 17/22 600` bar / sheet title, L button ·
`Body 17/22 400` input, menu item, message · `Callout 16/21 400` list rows · `Subheadline 15/20 400` chip, toast, S button ·
`Footnote 13/18 400` section title, second line · `Caption1 12/16 400` bar subtitle, tag.

**Colors** (`Theme`, light / dark): canvas `#FFFFFF / #0F0F0F`, floating `#FFFFFF / #212121`, menu `#F9F9F9 / #262626`,
sheet `#FFFFFF / #1A1A1A`, well `#F2F2F2 / #262626`, pill `#F2F2F2 / #2E2E2E` (on a well `pill_on_well`
`#E7E7E7 / #3A3A3C`), knob `#FFFFFF / #FFFFFF`, ink `#0D0D0D / #F5F5F5`, ink2 `#6B6B6B / #9C9C9C`, ink3
`#A3A3A3 / #5E5E5E`, rule `#F2F2F2 / #262626`, accent `#0285FF / #3D9BFF`, on_accent white, danger `#DC3B3B / #FF6B6B`,
positive `#34C759 / #30D158`, warning `#E3C24D`, press `#0000000F / #FFFFFF14`, rim `#FFFFFF / #FFFFFF14`, scrim
`#0000004D / #00000080`, toggle_off `#78788052 / #7878805C`, track `#78788033 / #78788052`. Dark lifts floating
surfaces two steps and adds a 1px rim, since a shadow does not show on black.

**Radii**: `r_xs` 6, `r_s` 12, `r_m` 16, `r_l` 24, `r_xl` 28, `r_menu` 32, `r_sheet` 38, `r_sheet_foot` 47 (concentric
with the 55 display corner, 8 in), `r_capsule(h)` = h/2. Inner radius = outer radius - inset (`concentric`).

**Shadows** (solid only): raised σ6 dy1, float σ16 dy4 (round buttons, tab capsule, composer, chosen chip), overlay
σ24 dy8 (menu, toast, lifted row), knob σ8 dy3 (slider knob).

**Layout**: 4pt grid (`sp_4` … `sp_28`); text column `page_x` 20 from the edge; floating top buttons `chrome_x` 16 from
the edge; grey groups `group_x(width)` from the sides of the surface they lie on (16, or 20 from 414 wide: the screen's
or a sheet card's, never added twice); bottom floats `foot_x` 28 from the sides and `foot_of` = max(safe_bottom - 6, 16)
from the bottom. Control heights: buttons 50 / 44 / 36, round button 44, bar 44, tab capsule 56, chip 36, segment 44,
row 48 (two lines 64, well 52), menu row 44, search 44, composer 48, switch 51×31.

**Soft edge** (`scroll_edge.pion`): what scrolls under a bar eases out over `edge_soft` 40 once it goes under, as long as its gap at rest before that (`edge_soft_reach(rest, past)`); curve `edge_soft_seen(t)` = `t³(4 − 3t)` (`edge_soft_smooth`). A page let go part way through its large title's way rests at an end within `title_snap_rest` 0.25.

**Hit size**: `hit(platform)` = 44 (iOS) / 48 (Android). Smaller visuals extend transparently (`pressable_extend`).

**Springs** (`spring_of(damping, response)`): press 1.0/0.25 (in: 1.0/0.10, seen on the first frame), choose
1.0/0.25, move 1.0/0.35, present 1.0/0.40, push 1.0/0.384, fling 0.8/0.30, snap 1.0/0.30, menu 1.0/0.30, toast
1.0/0.35, knob 1.0/0.18. Tweens: inline title fade 180ms ease-in-out (`m_title_fade`), part-way close fade-out 135ms
(`m_fade_out`), reduced-motion fade 120ms (`m_fade_reduced`). Rubber band 0.55; projection deceleration 0.998 (scroll)
/ 0.99 (sheet, segment). Every `NodeWay` moves through `moved_by_way` and lands within half a device pixel / one
8-bit level (`go_way`).

**Reduce Motion** (`ui::reduced_motion`): things arrive at once or fade, never travel. Sheet at its detent, search
capsule width, composer height, a press's sink and wash, a state icon, NavBar snap and inline title: there at once.
Segment and tab pills: put at once, cross-faded (120ms). Search Cancel, dialog and toast: fade in place. Menu: not
scaled; shows in its 16ms blink and leaves with the 135ms group fade. NavStack: the page is there or gone at once (no
cross-fade). Reorder: nothing scrolls by itself. Spinner: held still.

## Atoms (`mobile_ui/src/a_*.pion`, `text.pion`)

| Atom | Use | Measures |
|---|---|---|
| `Surface(kind~, radius~)`, `surface(v, kind)` | The one place a ground, its corners, shadow and dark rim are said. `SurfaceKind`: `Canvas`, `Floating`, `Menu`, `Sheet`, `Well`, `Pill`, `Raised`, `Dialog`, `Knob`; `SurfaceRadius`: `Auto`, `Capsule`, `R(r)`, `Concentric(outer, inset)`, `Keep` | Auto corners: Floating / Pill / Raised / Knob capsule, Menu 32, Sheet 38 head / 47 foot, Well 24, Dialog 28. A pill on a well takes `pill_on_well`. Tells what it holds which surface they stand on (`surface_on`, `surface_under`) |
| `Separator(inset~, tone~)`, `separated_over`, `SeparatedGroup` | The one line between two things. `Rule` (1pt `rule` on the canvas; a menu's or dialog's own rule ink), `Cut` (1px of the surface round a well), `Hair` (one device pixel, upright in a chip). Insets `Full`, `Leading(x)`, `Text` (the row's words column, `text_column_ctx`) | A `SeparatedGroup` draws a line over each row but the first: none before the first, none after the last, never two together. The line between two rows starts where the upper row's words do (as iOS lays a cell's separator under it): by the upper row's own inset (its words column for `Text`): after a row led by a glyph, at its words even when the row below has none; after one without, at its words further out, even when the row below has a glyph (`SeparatedGroup::next_from`) |
| `Badge(kind~)`, `badge_corner` | `BadgeKind`: `NoBadge`, `Dot`, `Count(s)`, `Text(s)`, on the accent (or `tone`) | Inline: 20 capsule, Footnote 13/600, 6 in. Corner: 16 capsule, Caption1 12/600, 5 in, 2 past the box's top-right. Dot 8, ring 2 |
| `Accessory(kind~)`, `accessory` | A row's end mark, one table: `Chevron` 16/600, `UpDown` 18/500, `External` 14/500, `Check` 16/600 accent, `Handle` 20 bars, `Plus` 18/400, `Danger(g)` 18/500 red, `Clear` 18 disc with a 12 cross | Tertiary ink unless said; takes no press |
| `Avatar(content~, size~, tint~, badge~)` | `Initials`, `Glyph` or `Image`; tint `Accent`, `Neutral`, `Hue(n)` (`avatar_tint_of(name)` keeps a name's colour) | S 24, M 40, L 64; initials 600; corner badge ringed in what is under it |
| `StatusIcon(status~)`, `SelectionIndicator(selected~, style~)`, `StatusRing(status~)` | Work-item state (`Backlog`, `Todo`, `InProgress`, `Done`, `Canceled`), cross-fading on `m_choose`; a chosen row's tick or a multiple choice's circle; a dense list's plain ring | Status 18 (strokes 1.5, dot 6 at 14); circle 22, ring 1.5; StatusRing 14 in the 20 lead, drawn once |
| `PriorityIcon(priority~)` | `NoPriority`, `Urgent`, `High`, `Medium`, `Low` | 16 square: rising bars, urgent a danger square with `!` |
| `Spinner`, `ProgressBar(value~)`, `ProgressRing(value~)` | Unknown-length work; known progress | Spinner 20 (stroke 2, 800ms a turn, still with Reduce Motion, nothing drawn out of sight); bar 4 capsule on `track`; ring 24 (stroke 2.5); values follow `m_move` |
| `Grabber` | A sheet's grabber; looks only | 36×5, r2.5, ink3, 6 under the sheet's top |
| `Mark(kind~, fill~)` | A toast's filled glyph: `MarkTick`, `MarkAlert`, `MarkInfo` | 20 disc, mark in `on_accent` |
| `Pressable(label~, on_press~, feel~, hit~, haptic~)`, `pressable`, `pressable_extend` | The only way a control gets press feedback, a target, a name and a haptic. `PressFeel`: `Sink` (0.97), `RowWash`, `Wash(kind)`, `Ink`, `None`; `Haptic`: `None`, `Select`, `Confirm`, `Reject` | Feedback on the finger's down (`m_press_in`), back on `m_press`; target ≥ 44 / 48; a press that turns into a scroll (past the touch slop) is called off; disabled takes no press |
| `Scrim(on_dismiss~, shown_at~, moving_at~)` | The dimming under a sheet or confirmation; a press on it dismisses | Alpha only (`visual_look`), nothing laid out |
| `Label(text~, style~, …, lines?)`, `Title`, `Body`, `Caption`, `Footnote`, `Glyph(name~, size~)` | Every run of text and every glyph. `Ink`: `Primary`, `Secondary`, `Tertiary`, `Accent`, `Danger`, `Positive`, `Warning`, `OnAccent`, `OnInk`. `Lines`: `One` (one line that gives way first in a row, cut with an ellipsis), `Clip` (one line that keeps its width: it does not give way in a row), `Max(n)`, `Wrap` | `Title(level~)` 0 = LargeTitle, 1 = Title1, 2 = Title2, 3 = Title3, one line unless said; `Body` (Callout with `compact`), `Caption`, `Footnote` wrap unless said. `Clip` as drawn today: where its holder is narrower than its words it is cut last, after what gives way beside it, and its line still ends in `…` (a banner's action, a section header's link and counter) |
| `Thumbnail(size~, radius~, ring~)`, `Ringed` (atom `a_thumbnail`) | A photograph cut to a fixed box (aspect-fill): `Box(w, h)`, `Tall(h, aspect)`, `Fill(aspect)`, `Laid`; optional press (sink) and name | r16 (`thumb_r`) or concentric; the pill grey (on a well `pill_on_well`) while loading, where missing or undecodable, no glyph; there at once, no fade; ring 2 of the ground it stands on, outer corner r + 2 |
| `DayMark` (atom `a_day`) | One calendar day cell in `DateSheet` | Target = `hit` square, number Body 17 tabular on a 40 disc (accent when chosen), range band 40 tall in pill grey |
| `Rail` (atom `a_rail`) | One vertical connector segment between timeline steps | 2 wide, 4 clear of each mark; violet (`accent`) when run, else `track`, fading on `m_choose` |
| `TrendLine`, `trend_line` (atom `a_trend_line`) | How one number went over a period: one accent line, the compared period in ink3, three hairline rules with Caption1 numbers beside the plot, the period's ends under it; no fill, no gradient, no card | Plot 160; line 2, compared 1.5, rules 1 (rule colour), one point a 6 dot; drawn by one node (`View::lines`), cut to each pixel column's lowest and highest past the width: nodes never grow with points |
| `across_window`, `AcrossSpans` (atom `a_across_window`) | A row that scrolls across makes only what is in sight and a screen each side, each by its key; places by dividing (`Even`) or halving prefix sums (`Sums`); `across_bring` the least scroll into sight | |
| `MonthBars`, `month`, `MonthValue` (atom `a_month_bars`) | How many each month, one bar a month on one foot, oldest first; one chosen (accent bar, ink name; changes at once, as `MetricSelector`), the rest track grey / ink2; each column a `Pressable` tab (sink + select haptic) said "March 2026, 1,204" / "no data"; scrolls across alone; opens on the chosen month (the newest where none), a month chosen elsewhere comes into sight, the reader's scroll is left alone | Plot 120, bar 20 (capsule), column 48 (≥ 44 / 48 target), names Footnote 8 under; a count under a bar's width a solid dot as round as its share (6 at the least); `0` a flat 20×3 mark in ink3; no data a hollow dashed ring 20 (8 dashes, 1.5) in ink3; only the months in sight and a screen each side are made (`across_window`) |

Every atom also has a lower-case form that styles a node you already hold (an organism's `headless::button`, say):
`surface`, `separator` / `separator_over`, `badge_corner`, `accessory`, `status_icon`, `selection_indicator`,
`status_ring_icon`, `priority_icon`, `spinner`, `progress_bar`, `progress_ring`, `grabber`, `mark`, `pressable`
(with `pressable_sink`, `pressable_wash`, `pressable_extend`), `scrim`.

`base.pion` holds three helpers every layer uses: `said_group` (a group a screen reader names), `gives_way` (a box
that takes what is left in a row or column and shrinks to nothing before it pushes anything) and `hit_of` (the least
a finger presses on the platform a view is on: 44 / 48). `press_wash`,
`press_wash_clear` and `floating_look` (a thin wrapper over `surface(v, Floating)`) are 0.1's and stay public; no
component uses them: press feedback is `pressable` / `pressable_wash`, a ground is `surface`.

## Molecules (`mobile_ui/src/m_*.pion`)

| Molecule | Use | Measures |
|---|---|---|
| `Row(title~, subtitle?, leading~, trailing~, density~, on_press?)`, `as_row` | Every row of the library: `Leading` (`NoLead`, `Glyph`, `Avatar`, `Status`, `Selection`), `Trailing` (`NoTrail`, `Value`, `Push`, `PushValue`, `Menu`, `External`, `Check`, `Toggle`, `Badge`, `Danger`, `Handle`, `Grip(RowGrip)`, `Custom` for organisms only). The end says what a press does and is checked as the row is made: `Push`/`Menu`/`External`/`Check`/`Danger` need `on_press`, `Toggle`/`Grip` refuse it | `Plain` 48 (64 with a second line), lead 20 + 12, Callout 16, end marks on the first line; `Setting` as tall, end centred on both lines; `Well` 52, glyph 24 at 16 in, words 56 in, a 1px cut between rows from the upper row's words (56 after a row with a glyph, 16 after one without; on the canvas 52 / 20) |
| `SectionHeader(title~, style~, action?)`, `SectionFooter(text~, style~)` | A group's name and note. `Plain` (on the canvas) / `Inset` (over a well); `SectionAction`: `Add` (`+`), `Link(words)`, `Counter` | Head 36; Plain Footnote 13/500 ink2 at 20, 11 under its middle; Inset Footnote 13 ink2 8 over its foot at `group_x + 16`. Foot Footnote ink2, 8 under the group |
| `TextField(field~, placeholder~, style~)`, `TextArea(field~, placeholder~, min_lines~, max_lines~)` | Text input, never bordered. `FieldStyle`: `Filled` (well grey) or `InRow` (a well row) | Filled 44 capsule, Body 17, padding 16, leading glyph 18; InRow the well row's 52, Callout 16, title then words 12 apart; clear button while it holds words; area 3 → 8 lines, then scrolls inside |
| `Tag(label~, tone~, icon?)`, `StatusPill(status~, label~)` | A label, project or state as a capsule. `TagTone`: `Neutral`, `Accent`, `Positive`, `Warning`, `Danger`, `Hue(n)` | 24 tall, Caption1 12/500, 8 in, lead 14 (or an 8 dot) 6 in and 4 before the words; on pill grey (`pill_on_well` on a well) |
| `Checkbox(checked~, on_change~, label~)` | A multiple choice's circle in a list being edited, never a confirmation | Circle 22 in a 44 / 48 target |
| `Stepper(value~, on_change~, min~, max~)` | iOS stepper; a held half repeats, quickening | 32 capsule of pill grey, halves 48×44 (48 tall on Android), glyph 16; an end half fades and takes no press |
| `Slider(value~, on_change~, label~)` | iOS slider; tap puts, drag from the knob 1:1 with the grab offset | Track 4, knob 28 (`Knob` surface), end glyphs 20 12 from the track; row 44 / 48 |
| `MessageBubble(text~, side~, on_long_press?)`, `MessageActions(actions~)` | A conversation: `Mine` in a pill-grey bubble at the end, `Theirs` as plain paragraphs; actions under a reply | Bubble r24, 16 / 10 padding, at least 64 from the start; paragraphs 12 apart; action discs 32, glyph 18, 12 apart |
| `ActivityItem(icon~, text~, meta~, avatar?)` | One line of an issue's timeline | ≥ 64, words at 52, lead glyph 20 (or avatar 24); text wraps, time on one line |
| `Banner(title~, text?, tone~, action?, on_close?)`, `InlineNotice(text~, tone~)` | A notice card (`Well`, or `Raised` over a grey ground); one sentence in a line. `NoticeTone`: `Info`, `Success`, `Warning`, `Danger` | Banner 16 padding, glyph 20, title Callout 16/600, close mark 16 (target 44 / 48); notice glyph 16, Footnote |
| `ValueMark(value~, mark~)`, `value_mark(e, value~, mark~)` | A grey value and the end mark after it (`UpDown`, `Chevron`, `External`) in a row's end slot | Value 6 before the mark; the slot keeps its width, the words give way |
| `PhotoStack` (molecule `m_photo_stack`) | An album's cover: first photo square in front, covers behind tell the count (1: none, 2: one, ≥3: two), author avatar ringed on its corner; title, count | Covers behind 8 higher, 8 narrower a side; avatar M 40 + ring 2 centred on the photo's corner centre; title Subheadline 600 ≤ 2 lines, count Footnote ink2; whole cover sinks |
| `MediaStrip`, `MediaItem` (molecule `m_media_strip`) | Photos scrolled across (never down), each kept as taken | 152 tall, width by its aspect (clamped 1:2 – 2:1), 8 apart from 20 in; the screen's edge cuts the next photo at 320 / 393 / 430 |
| `CoverGrid` (molecule `m_cover_grid`) | Covers or photographs n to a row, scrolling with the page | Each cell its share of the row, from 20 in; covers 16 apart, rows 24 (`grid_gap_x/y`); an album's photographs 3 to a row, 4 apart (`grid_photo_gap`); a short row keeps its widths |
| `Timeline`, `TimelineStep` (molecule `m_timeline`) | Progress of something under way (an order: placed → paid → printing → shipped → delivered) down a rail; states `Complete` / `Active` / `Upcoming` / `Failed`; keyed rows, neighbours worked out from the data's order | Plain two-line row frame (64 at least, words at 52); `StatusIcon` 18 in the 20 lead on the first line's middle (failed: danger `alert-circle`); rail 2 wide, 4 clear of each mark, one piece per gap, none over the first or under the last; run segment violet (done → reached), else the track's grey, fading on `m_choose`; read as a list, "Step n of m, state, title, time", the current step `aria-current=step` |
| `Metric`, `metric`, `MetricChange` (molecule `m_metric`) | A number with its name and how it changed: `Up` / `Down` / `Even` / `NoCompare`; said whole in one sentence (`metric_said`) | Subheadline 600 name, Title2 tabular number, Footnote 500 change led by a 12pt arrow (down: the same arrow turned) or dash, signed `+` / `−`; positive / danger repeat the way (`up_is_good`), never say it alone; not chosen: name and number ink2 |
| `MetricSelector`, `metric_series` (molecule `m_metric_selector`) | A row of metrics (tabs) choosing what the one line under it shows; the chosen one in ink, the others ink2, nothing else | Metrics 24 apart from `page_x`, scrolls across only; 16 down to the line; `Pressable` sink + select haptic, 44 / 48 targets |
| `ShareRows`, `ShareRow`, `share` (molecule `m_share_rows`) | Where a whole came from: a `Row` (name, grey count) over a `progress_bar` (accent, exact share) and its per cent; one line to a screen reader, "Share link, 554, 46%"; whole per cents add up to 100 (largest remainder), shown `<1%` / `>99%` at the ends; nothing at all: one line of grey words | Bar from `page_x`, per cent column 44 (× Dynamic Type) right-aligned, 12 after the bar, 8 under each row; parts read once per change; another month slides the bars on `m_move`, every node kept |

## Screen layout (`mobile_ui`)

| Component | Use | Measures |
|---|---|---|
| `Screen`, `screen(v)` | A whole screen on the canvas, as big as its holder lets it be | |
| `ScreenLayer(shown?, top?, foot?)` | A layer over the whole screen, between its bars; takes no press itself (each tab's bar, a greeting while a chat is empty); with `shown` made again as it comes, at once | |
| `ScrollColumn(scroll?, top~, foot~, gap~)` | The screen's one vertical scroll, its column clear of the top bar by `top` and of the foot by `foot` (both followed) | |
| `FootBar` | What stands on the screen's foot over what scrolls (a round button beside the one commit) | Items 8 apart (`foot_bar_gap`), 16 in (`chrome_x`), on `foot_of`; one item may `gives_way` to fill |
| `Spacer(h~)` | An empty gap down a column (the room a tab's bar takes) | Never squeezed |
| `PageInset(side~, above~, below~, least~, centered~)` | What a page lays in from the sides. `InsetSide`: `TextColumn` (20), `Chrome` (16), `WellInset` (`group_x`), `Flush` | `least`: an empty state in a scrolling page (`empty_least_h` 360) |
| `SheetGroups` | A sheet's grey groups one under the other, each laying itself `group_x` in from the card's sides | 16 apart (`sheet_groups_gap`) |

## Organisms (`mobile_ui`)

| Component | Use | Measures |
|---|---|---|
| `Button(label~, on_press~, kind~, size~)` | Capsule action. Kinds: `Primary` (accent), `Ink` (neutral commit: approve, save, next; inverted in dark), `Secondary`, `Tinted`, `Text`, `Destructive`, `DestructiveFilled` | L 50 / headline / 24 sides; M 44 / body 600 / 20; S 36 (hit 44 / 48) / subheadline 600 / 14. Press 0.97 + wash; disabled 0.4; loading `Spinner` keeps width. One solid commit per screen |
| `IconButton(icon~, label~, on_press~, kind~)`, `IconGroup` | Round button: `Floating`, `Accent`, `Quiet` (sheet ×), `Plain`; a group shares one floating capsule | 44 round, glyph 22, chevrons nudged 0.75 optically; group 44 high, as wide as its buttons (88 for two); `badge` an accent dot |
| `NavBar(title~, mode~, scrolled~, scroll?, leading?, trailing?, room?)`, `EasingEdge(top~, height~, fade~, reach?, past?, rest?)`, `nav_bar_room`, `nav_fold_room`, `nav_snap_end` | Top bar: leading back / menu, inline title (+ subtitle) centred on the screen, up to two trailing buttons or one group; `TitleMode::Large` puts a large title beside the buttons on a root page, under them once a button leads | Row 44 at the safe top, buttons 16 in, inline title Headline (+ Caption1 subtitle) 12 clear of the wider end. Large title Title1 28/34 (two lines under a back button, 8 under the row). It goes up 1:1 with the page, its own opacity never faded, and out of sight on the bar's soft edge towards where the bar's solid canvas starts (the row's foot under a button, the safe area's foot on a root page), never cut on a line. Once it is under, the inline title fades in over 180ms by the clock (`m_title_fade`; at once with Reduce Motion) and back out as the page returns past the same line (on a root page also held out over the 8pt before the large title shows). With `scroll`, a page let go part way through the title's way comes to rest at the nearer end (`nav_snap_end(lands, travel)`): the scroll's own `settle_to` moves where it would land, so a fling goes on to that end and a page let go still is drawn there as by a spring; a finger down on its way stops it; at once with Reduce Motion. Known gap: a finger that comes down on a row on its way and lifts without a drag is not handed to `settle_to`, and the page can stay part way. Pulled past the top on iOS, the large title comes down with the page and goes back with it (`Scroll::past_moved_by`, slid, nothing laid out); on Android the page stretches and the title stays. **Soft edge** (`EasingEdge`, `mobile_tokens::edge_soft`): under the bar the canvas eases in over what scrolls on a `t³(4 − 3t)` ramp (flat at both ends), as long as the gap at rest (24 under the row, 8 over a title under a button, `(44 - line) / 2` over a root page's title, read again as the type size changes) and growing to 40 as content goes under (`past`), whole pixels at a time, never laid out. No bar colour, no rule. The edge is a band of canvas over what scrolls: right only over a plain canvas ground (an image or tinted row under it shows a canvas band), and its curve is the framework's, not strictly smoothstep's `3t² − 2t³`. At a foot (`top=false`) the same edge stands over a tab bar, a `FootBar` or a `Composer`, 24 at rest, growing to 40 with `past=fn() { scroll_past_foot(sc) }` |
| `NavStack(nav~, root~, page~)` | Pushed pages over Invar's `nav::NavController` | Page in from the right over the one it covers, which slides a third under a light scrim, all moved by the host; iOS swipe from the left 28pt 1:1, gone past half or on a throw; Android Back pops; at once with Reduce Motion |
| `MobileShell(tabs~, selected~, on_select~, page~, presence~, action?)`, `TabBar`, `TabItem`, `SheetPresence` | App shell: each tab's page on a scroll of its own, kept while another shows; a floating tab capsule and an optional action circle; a press on the tab on screen pops what its pages pushed, else takes the page to its top; a sheet (`SheetPresence`) sinks the bar 10 and fades it | Capsule 56 r28, 28 from the left; pill 48 inset 4 (r24); glyphs 24, icons only (screen reader names); action circle 56, 8 right of the capsule; badges via `BadgeKind` (dot, count); the soft edge over the tab bar, 24 at rest, growing to 40 as the tab's page goes on under it. To the top on `m_snap`, as a glide of the page's own scroll: a finger down stops it where it is drawn that frame (presses nothing) and drags it 1:1 from there; a press on the tab again on the way adds nothing; at once with Reduce Motion. Pages draw no scroll bar (`bar=false`): a phone never draws one, and with a mouse attached, where a plain `ui::scroll_box` would, these do not either |
| `ChipRow`, `Chip(label~, selected~, on_press~, trailing_icon?, count?)`, `Segmented(labels~, selected~, on_select~)` | Filters (chosen chip is a floating white pill with shadow and a hairline before its trailing icon / count) and text tabs (grey pill) | Chip 36 capsule, Subheadline 15/500, 14 sides, 8 apart, row from 20; scrolls across only; hit 44 / 48. Segmented 44 (48 on Android), words + 32 per segment, 8 apart (or shared with `fill`), pill r22 on `m_move`, drag only from the current pill |
| `ListRow`, `GroupHeader`, `GroupRule` | Flat rows on the canvas, no cards | Single 48, two-line 64; icon 20 + 12; group head 36 Footnote 500 ink2 with optional `+` (`SectionHeader` Plain); `GroupRule` 1pt `rule` across the whole width |
| `NavRow` (`PushRow`) `›`, `MenuRow` `⌃⌄`, `LinkRow` `↗`, `ValueRow`, `ToggleRow`, `SettingRow`, `CheckRow`, `RadioRow`, `DestructiveRow` | Settings rows, each one call of `Row`; the trailing mark says what happens: push, menu, external link, tick, red. `ToggleRow` / `SettingRow`: the control is the target, the row is not | 48, Callout 16 |
| `WellGroup(label~)`, `WellRow(title~, icon?, badge?, trailing?, on_press?)`, `ReorderList(items~, on_move~, label~)` | Grey groups on pages and inside sheets; reorder from the `≡` grip at once, or by a long press anywhere on a row | Well r24, `group_x` from the screen's or the sheet card's sides (16, 20 from 414 wide; never added twice), rows 52, glyph 24 at 16 in, words 56 in, a 1px cut from the upper row's words (56 or 16 in) to the well's end; lifted row 1.02, r12, overlay shadow, others make way on `m_move`; `reorder_moved(order, from, to)` applies a move; held 40 from the edge it scrolls at 0.4pt/ms |
| `ContextMenu` + `MenuHost`, `MenuItem` | Anchored menu growing out of its trigger corner (≤ 7 items instead of a select); `MenuHost::show(from, items, long_press~)` | 248 wide (≤ 300), r32, `Menu` surface (rim, overlay shadow), 8 over and under its rows; rows ≥ 44 (48 on Android), words at 20 (44 with a tick column: tick 16 at 16), end glyph 20; group rule 1pt 16 in, 8 above and below; group title 28 Footnote ink2. Opens from 0.62 → 1 on `m_menu`, the card (ground, rim, shadow as one group) fading in over 16ms (`menu_blink_ms`), its words drawn once it is ≥ 0.9 opaque. Closed from rest it shrinks back on the spring and, near its corner, the card blinks out in 16ms (its words leave first). Closed part way in, or with Reduce Motion, the whole menu fades out as one group (card, rim, shadow and words together, `group_alpha`) over 135ms where it stands, its scale easing to rest, never turned back. From the moment it starts closing, Back and presses go to what is under it |
| `Sheet(host~, content~, detents~, head?, foot?, fit?, presence?, ahead~, ahead_idle~)` + `SheetHost`, `SheetHead(title~, on_close~, confirm?, subtitle_lines~, subtitle_said?)` | Detached bottom sheet, `Medium` / `Large` detents, drag between them, rubber band above the highest; optional fixed `foot` (a commit) in the card, out of the body's scroll, on the home indicator's room; optional `fit`: the card only as tall as it holds, capped at its detent | Insets 8, top r38, foot r47; grabber 36×5, 6 under its top; Medium at the window's middle, Large 8 under the status bar; let go, it lands where it would at 0.99 deceleration, closing 40% of its lowest height under it or on a flick down; body flush with the card (groups lay themselves `group_x` in, `SheetGroups`), scrolls only when taller than its room; head 16 padding with quiet × and accent ✓; scrim follows how much is in sight; `ahead` / `ahead_idle` build it before it opens |
| `DateSheet` + `DateWords`, `DatePreset` | Pick a day or a span (album filter by shot date): `Large` sheet, head says the draft, quick-period `Chip`s, month bar with turn buttons, the month's days on `headless::calendar` + `headless_core::CalendarCore`, one `Ink` commit in the sheet's fixed foot; ×, scrim, drag and Back hand nothing over; at most one period chip lit (the one pressed last, else the first whose span it is); a period or value the core would not take has no chip / opens as none | Day target = `hit` square, number body 17 tabular on a 40 disc (accent when chosen), range band 40 tall in pill grey; grid `date_grid_x` 8 in from the card, six weeks kept, the sheet fitted to it; 42 day places kept as the months turn; under 340 (iOS) / 368 (Android) wide the days are listed down, one 44/48 row each |
| `ConfirmationDialog` + `DialogHost`, `DialogAction` | Bottom action sheet for destructive confirmation, separate Cancel | Choices 57 rows, Title3 accent (destructive red), title Footnote 600 and message Footnote ink2 centred; Cancel semibold in a card of its own; both r28 (`Dialog` surface), 8 in, 8 apart; rises on `m_present`; Reduce Motion fades in place |
| `Composer(field~, on_add~, on_send~, attachments~, on_voice?)`, `Attachment` | Floating multi-line input with attachments, send / voice | 48 single line r24, growing to r28 by the second line; 16 in from the sides on `foot_of`, 8 over the keyboard; up to 6 lines then scrolls inside; attachments 72 r16, 8 apart; send disc 32 |
| `SearchField(field~, floating~)` | Grey capsule search; clear button while it holds words, Cancel slides in on focus | 44 capsule (floating: 48 with the float shadow), glyph 18, Body 17; Cancel 12 beside it, the capsule narrowing in one layout |
| `AmountField(field~, title~, units~, unit~, on_unit~, menu~)`, `AmountUnit`, `AmountRules`, `amount_edit` | A large number typed with the system's decimal keyboard (`ime_action_decimal`, a native field), its unit in a grey capsule beside it opening the menu of units (`⌃⌄`); a unit chosen converts the number exactly, then half up to its places | Title over it subheadline ink2; number Large Title → Title 1 → Title 2 (`field_type_*`), the first its whole width fits beside the unit, else Title 2 on two lines (never cut, never under the unit); unit capsule 44 pill, body 500, 16 / 12 sides; 12 between; `12.` and `12.50` kept as typed; at most 18 digits, 9 places; disabled 0.4 |
| `Toggle(label~, on~, on_change~)` | Switch | Track 51×31, knob 27, stretches to 31 on press; drag 1:1; hit 51×44 (52×48) |
| `ToastOverlay` + `ToastHost`, `ToastKind` | Top toast above every sheet, centred on the bar's row; swipe up (16pt or a flick) to dismiss; auto 2.4s, held while a finger holds it; generation-guarded | ≥ 48, r24, ≤ 360 wide (16 clear of the sides), `Mark` 20 on the first line, Subheadline up to 2 lines, Footnote detail, optional accent action |
| `EmptyState(icon~, title~, message?, action?)`, `InlineEmpty(text~)` | Centred empty state on the canvas; one-line empty row inside a well | Disc 56 (glyph 28), Title3, Subheadline ink2 ≤ 280 wide, a secondary action. Inline: a well ≥ 80 r24, Footnote ink2; its holder places it (`PageInset(side=WellInset)`, `group_x`) |
| `ActionStrip(actions~, more~, menu?, more_label~, lead~)`, `StripAction`, `action_strip_layout` | Two to four labelled quick actions (a shared album's Invite, Share, Edit, More): each tile a glyph over its words, one target and one name; the first in ink (`lead`, inverted in dark), the rest on the pill grey (a step darker on a well), never in a card; `more` a last `More` tile opening the screen's `ContextMenu` (`MenuHost::show`) out of it; a disabled tile 0.4 and no press | Tiles equal, 8 apart, ≥ 60 (8 + glyph 20 + 4 + Subheadline 15/500 + 8), r16, words 8 in. Side by side while each tile is ≥ 64 wide and every label takes ≤ 2 lines in it with no word broken (tiles then all as tall as the tallest, glyphs on one line); else one column of rows ≥ 52, glyph 20 at 16 on the first line, 12 before words that wrap. Words never under 15 (`StripLayout::Across(lines)` / `Stacked`) |

## Platforms

| | iOS | Android |
|---|---|---|
| Hit size | 44pt | 48dp |
| Back | left-edge swipe + ‹ | system back closes, in order: confirmation → menu → sheet → pushed page → first tab. Each overlay lets go of Back the moment it starts closing, so a second Back while it is still on its way out reaches the next one |
| Haptics | selection / notification / context click | clock tick / confirm / reject / context click |
| Look | the same | the same (not Material) |

## Never

1. Select dropdowns: use a menu (≤ 7 items) or a sheet.
2. In-place disclosure for hierarchy: push a page.
3. Bordered inputs, boxes in boxes.
4. Tooltips or anything that needs hover.
5. Nested vertical scrolling.
6. A checkbox instead of a confirmation dialog.
7. Hit targets under 44pt (48dp).
8. Stacked search boxes and engine jargon.
9. Metadata joined with `·`: use lines and grey levels.
10. Full-width solid bars, rules or color strips across the top or bottom; floats are solid blocks, never glass.

## Testing (`mobile_audit`)

- `assert_mobile_native(t, android=...)`: no nested vertical scrolling (each scroll judged by the way it really scrolls, not by its size: a horizontal strip in a page is not nested), no glass, hit targets ≥ 44 / 48, no text under 12, corner clearance (`mobile_native_faults` lists them).
- `assert_idle_quiet(t)`: zero frames at rest.
- `assert_host_driven_motion(t, ...)`: a state change drives real on-demand frames on the host; `host_frames_over` counts them.
- `assert_lands_near(...)`: a spring lands within half a device pixel, drawing no frame for its unseen tail.
- Budgets: `assert_node_budget`, `assert_inst_budget`; `assert_motion_composited` (no frame of a motion lays anything out, `motion_laid`); `motion_dirty` (share of the window redrawn per frame); `seen_alpha` (a drawn node's alpha times every group opacity over it).
