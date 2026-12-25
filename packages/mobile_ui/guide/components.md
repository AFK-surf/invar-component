# Every component of `mobile_ui`, by what it is for

`python3 ui.py look NAME …` prints how each is called, `look --for "words"` searches this page. A component is called
`mobile_ui::Name(v, …)`: `v` is the box it goes in.

## Content

| Component | For | Not for |
|---|---|---|
| **`ActivityItem`** | One line of a feed or history: a glyph or small avatar, what happened, when. | Progress through known steps (`Timeline`). |
| **`AgendaDay`** with `AgendaRow`, `AgendaDetailHead` | A schedule grouped by day: each row a cover, a status tag, a title, time and place, who. | Picking a date (`DateSheet`). |
| **`Avatar`** | A person or a thing by its face: `Initials`, `Glyph`, `Image` or `Face` (a small creature drawn by number), S 24 / M 40 / L 64, an optional corner badge. | A photograph (`Thumbnail`); a bare icon (`Glyph`). |
| **`AvatarStack`** | Who is in something: up to three faces overlapping, `+N`, one summary line; one target opening the full list. | The full list itself (`PeopleList` on a pushed page). |
| **`BranchList`** | A parent and the items branching off it (a task and its subtasks), tied by one quiet line; can fold. | More than one level deep (push a page); a flat list (`ListRow`). |
| **`ChangeSummary`** | Confirming edits before they are saved: each field its old value quiet over its new one. | Plain details (`SummarySection`). |
| **`CoverGrid`** | Covers or photographs n to a row, scrolling with the page. | A strip scrolling across (`MediaStrip`); a grid with a scroll of its own (never). |
| **`EmptyState`** with `InlineEmpty` | Nothing here yet: a glyph disc, a title, one line, one secondary action, centred on the canvas. `InlineEmpty` inside a well. | Loading (`Skeleton*`); an error to answer (`Alert`); decoration. |
| **`FeaturePromo`** with `PromoStage` | What's new: a hero stage, a title, two to four points, a commit and a quieter second, on a page or in a sheet. | Step by step instructions (`Walkthrough`). |
| **`GuideStep`** | One numbered step of a guide, optionally over a stage showing real components. | A state of progress (`Timeline`). |
| **`LinkPreview`** | A link in a conversation as the page it opens: its `og:image`, title and host in a message's bubble. | An attached file (`AttachmentCard`); a page's own card. |
| **`SubChat`** | A side conversation live in the one it was opened from: a call, another person asked, a browser. | A phone's run (`RunCard`); the conversation itself. |
| **`LineItem`** | An order or cart line: thumbnail, title, variant, a quantity stepper, a tabular total, unavailable state. | A ledger (`TransactionRow`). |
| **`MarkdownEditor`** with `MarkdownEditorLayer`, `MarkdownEditorScreen` | A document written block by block with Markdown shortcuts, mentions, drag to move. In paragraphs and quotes, ordinary line endings join the words. A wrap between Chinese or Japanese characters adds no space. | A short text (`TextArea`); a message (`Composer`). |
| **`MarkdownToolbar`** | The document editor's floating toolbar over the keyboard. | A screen's actions (`Toolbar`). |
| **`MarkdownView`** | Read headings, lists, quotes, links and code blocks with a copy button. Bold, italic and strikethrough marks touch the words they enclose. Spaces keep the stars in `2 * 3 * 4` visible. | Editing (`MarkdownEditor`); one plain paragraph (`Body`). |
| **`MediaStrip`** | Photographs scrolling across, each at its own aspect, the next one cut by the edge. | Paged cards (`SnapCarousel`); a grid (`CoverGrid`). |
| **`MessageBubble`** with `MessageActions` | A conversation: `Mine` in a grey bubble at the end, `Theirs` as plain paragraphs; `on_long_press` hands the bubble to a menu. | Formatted replies (`MarkdownView`); audio (`VoiceBubble`); a notice (`Banner`). |
| **`Metric`** | One number with its name and how it changed (`Up` / `Down` / `Even`, or `NoCompare`), said whole to a screen reader. | Several numbers choosing a chart (`MetricSelector`); a row of summary figures (`StatStrip`). |
| **`MonthBars`** | A count for each month, one chosen, scrolling across; no data is a dashed ring, zero a flat mark. | A continuous series (`TrendLine`). |
| **`PhotoStack`** | An album's cover: the first photo in front, covers behind telling the count, its author on the corner. | One picture (`Thumbnail`). |
| **`PromoScreen`** | A small phone screen inside a `PromoStage`, holding real components. The stage grows at large type to keep them in reach. | A real screen. |
| **`ShareChart`** | Parts of a whole as a donut or a segmented bar with one legend; tap a slice or a legend row to select. | A value over time (`TrendLine`); more than a handful of parts (`ShareRows`). |
| **`ShareRows`** with `ShareRow` | Where a whole came from: a row each with its bar and per cent, adding up to 100. | A ranking with no whole; a chart to explore (`ShareChart`). |
| **`StoryStrip`** | Stories across: ringed covers in four states (unread, seen, active, uploading), a leading create entry. | People only (`AvatarStack`). |
| **`SummarySection`** | A key / value detail list in a grey group, each value copyable, an emphasised total. | Before and after (`ChangeSummary`); settings (the row presets). |
| **`Thumbnail`** with `Ringed` | A photograph cut to a fixed box (aspect-fill), grey while loading or missing; `rimmed` a hairline round it, `lifted` the float shadow under it (a preview standing on a card). | A person (`Avatar`); a full view (`ImageViewer`). |
| **`Timeline`** | Progress of something under way down a rail: `Complete` / `Active` / `Upcoming` / `Failed`. | A history of events (`ActivityItem`); instructions (`GuideStep`). |
| **`TransactionRow`** with `TransactionGroup`, `TxPrivacyToggle` | A ledger row: who, what, a tabular amount (income positive), pending and cancelled states, amounts maskable. | A cart or order line (`LineItem`). |
| **`TrendLine`** | How one number went over a period: one accent line, an optional compared period, three quiet rules; hold to scrub. | Categories (`MonthBars`, `ShareChart`). Never a filled area, a gradient or a card round it. |
| **`ValueMark`** | A grey value and the mark after it in a row's end slot. | Rows that already do it (`NavRow(value=)`, `MenuRow`). |
| **`VoiceBubble`** | A voice message or short recording: play / pause morphing, a waveform to tap or drag, a rate capsule. | Music or video playback. |
| **`Walkthrough`** | A page of guide steps with one commit on its foot. | A what's-new page (`FeaturePromo`). |

## Layout and organization

| Component | For | Not for |
|---|---|---|
| **`DisclosureGroup`** | A few settings that belong with their screen, opened and closed in place. | Hierarchy: going deeper is a push. |
| **`ListRow`** with `GroupHeader`, `GroupRule` | A flat row on the canvas: title, optional second line, a leading glyph or slot, a trailing slot. 48 / 64 tall. | A row in a grey group (`WellRow`); a settings row with a known end (`NavRow`, `ToggleRow`, `MenuRow`, …). |
| **`NavRow`** with `PushRow`, `MenuRow`, `LinkRow`, `ValueRow`, `ToggleRow`, `SettingRow`, `CheckRow`, `RadioRow`, `DestructiveRow` | A settings row whose end mark says what a press does: `›` pushes, `⌃⌄` a menu, `↗` leaves, a tick chooses, red destroys. | An end mark that does not match the press (a `›` that opens a sheet). |
| **`PeopleList`** | Everyone an `AvatarStack` stands for, a row each, on a pushed page. | In a sheet. |
| **`PullToRefresh`** | A list's refresh by pulling it down past its top. | Content that refreshes by itself; a page that is not a list. |
| **`ReorderList`** | Rows put in order by their grip or a long press, in a grey group; two may share a title. | Sorting by a rule (a menu). |
| **`SectionHeader`** with `SectionFooter` | A group's name: `Plain` on the canvas, `Inset` over a well; an optional `+`, link or counter. | A page's title (`NavBar`). |
| **`Separator`** | The one line between two things: `Rule` on the canvas, `Cut` in a well, `Hair` upright in a chip. | A full-width bar; a line before the first or after the last row. |
| **`SnapCarousel`** with `ValueCarousel` | Cards across that snap, the neighbour peeking (no edge fade for a peek of 24pt or less), bounded dots under them. | A photo strip (`MediaStrip`); a pager of tabs' pages (`SwipeTabs`). |
| **`SwipeDeck`** | Cards decided one at a time, thrown left or right; put buttons beside it that call the host. | Browsing without deciding (`SnapCarousel`). |
| **`SplitView`** | A sidebar and a detail side by side from 700pt wide, one stack below that. | A phone-only screen (`NavStack`). |
| **`Surface`** | A new component's ground: fill, corners, shadow and rim from one table, its role corners drawn in the look (`Theme::corner`). | Pages (they call your card component); a card to decorate content; a raw colour, a border or a gradient of your own (there is no such argument). |
| **`WellGroup`** with `WellRow` | A grey inset group of rows, on a page or in a sheet; lays itself `group_x` in. | A card round arbitrary content; a group inside a group (no boxes in boxes). |
| **`WindowedList`** | A long list (hundreds to thousands): a screenful of nodes whatever its length, rows reused by key. | Inside another vertical scroll; a short list (`ScrollColumn`). |

## Menus and actions

| Component | For | Not for |
|---|---|---|
| **`ActionStrip`** | A few labelled quick actions as tiles (two to four at best, any number stands), the first in ink, the rest grey, an optional More. | One commit (`Button`); glyph-only tools (`Toolbar`). |
| **`Button`** | A capsule action (a rounded key where the look says `MobileButtonShape::Rounded`; on a hard lip it goes down into where the look is `Tactile3D`; its words 700 in a heavier `DisplayWeight`). | Two solid commits on a screen; navigation (a row); a glyph alone (`IconButton`); an outlined button (there is no such emphasis); an accent solid on a card in the accent's ground. |
| **`ContextMenu`** with `ContextMenuTrigger` | The screen's anchored menu layer: a menu of up to about seven items growing out of the view it is shown from. | A long or searchable list (`SelectSheet`); a question (`ConfirmationDialog`). |
| **`EditMenu`** | Copy, paste and the like in a capsule over what a finger holds. | A general menu (`ContextMenu`). |
| **`FAB`** | A screen's one main action as a disc over its foot; can extend with words or open a speed dial. | A shell that already has an action circle; more than one on a screen. |
| **`IconButton`** with `IconGroup` | A round glyph button: `Regular` 44 in a bar or head, `Compact` 32 in what floats; `IconGroup` joins several in one capsule. Always has a `label`. | An action that needs words (`Button`); the main action (`FAB`). |
| **`PopUpButton`** with `PullDownButton` | A capsule that chooses one of a few options and shows the choice (`PullDownButton`: a few actions). | Many options (`SelectField`); two or three always in sight (`Segmented`). |
| **`ShareSheet`** | Sharing something: people, quick tiles, then the rest of the actions. | A list of unrelated actions. |
| **`SlideAction`** | A weighty commit confirmed by sliding (pay, send, start). | An everyday commit (`Button`); asking before destroying (`ConfirmationDialog`). |
| **`StackedMenu`** | A menu whose branches open in place as cards over their row. | A flat menu (`ContextMenu`). |
| **`SwipeRow`** | Actions revealed by swiping a row; one row open at a time. A `SwipeAccent` action is drawn in the accent's fill. | The only way to an action; an action that runs by the swipe alone. |

## Navigation and search

| Component | For | Not for |
|---|---|---|
| **`FilterBar`** | A search field over a row of toggling filter chips with Clear all. | Search alone (`SearchField`); filters alone (`ChipRow`). |
| **`IndexBar`** | A long alphabetical list's section letters at its trailing edge. | A short list. |
| **`NavBar`** with `EasingEdge` | The top bar: back at the start, the title (`Inline`, or `Large` folding as the page scrolls), up to two buttons or one group at the end. | Actions on what the screen shows (`Toolbar`); a coloured bar or a rule under it. |
| **`PageDots`** | Which page of a few is showing; looks only. | A control to press. |
| **`ScopeBar`** | A search's scopes under its field, coming in as the field takes the keyboard. | A general switch (`Segmented`). |
| **`SearchField`** | A grey search field: clear while it holds words, Cancel sliding in on focus; `floating` for a capsule over content. | A field for anything but searching (`TextField`). |
| **`SwipeTabs`** | Tabs inside a screen over pages swiped across one to one. | Top-level places (`TabBar`). |
| **`TabBar`** with `MobileShell` | Two to five top-level places; use it through `MobileShell`. | Actions; switching views inside one place (`Segmented`, `SwipeTabs`); a bar of your own drawing. |
| **`Toolbar`** | Actions on what a screen shows: helpers in floating capsules (3 a side, the surplus under More), one main disc, the rest under More. | Navigation. |

## Presentation

| Component | For | Not for |
|---|---|---|
| **`Alert`** | One question that must be answered, optionally with a text field; no actions given, one OK; the scrim takes no press. | What can be waved off (`ConfirmationDialog`); routine notices. |
| **`ConfirmationDialog`** | Confirming what the person just asked for, above all what destroys; ×, the scrim and Back cancel. | Information with nothing to decide (`ToastOverlay`, `Banner`). |
| **`DockWindow`** | Something that keeps running while the person goes on (a draft, a player, a task): a whole window or only its head docked on the foot. | A one-off task (`Sheet`). |
| **`ImageViewer`** | A photograph whole over the screen: pinch, double tap, pan, pull down to close, growing out of its thumbnail. | A picture in a list (`Thumbnail`); a strip to browse (`MediaStrip`). |
| **`MoodSheet`** | The mood pad in a fitted sheet. | The pad in a page (`MoodPad`). |
| **`MorphTray`** with `TrayPane`, `FloatingCardHead` | A short flow of steps in one floating card that changes shape and can open out to a whole page. | One step (`ConfirmationDialog`, `Sheet`). |
| **`Popover`** | A little content in a card beside the control that opened it, an arrow pointing at it. | A list of actions (`ContextMenu`); a task (`Sheet`). |
| **`QuestionCard`** | An agent's questions on a conversation's foot, never modal: numbered answers or one's own. | A blocking question (`Alert`). |
| **`Sheet`** with `SheetHead`, `SheetGroups` | A self-contained task over the screen: `Medium` / `Large` detents, a grabber, a balanced head (× … title … ✓), an optional fixed foot. | Going deeper (push); a yes / no (`ConfirmationDialog`); a few choices (`ContextMenu`). |
| **`ToastOverlay`** | Telling what just happened, briefly, at the top; one optional action; gone by itself. | A question; an error the person must fix (`Alert`, `InlineNotice`). |
| **`Tooltip`** | A few words about a control under a mouse's pointer (desktop and web hosts). | The only way to learn or reach anything: a finger never hovers. |

## Selection and input

| Component | For | Not for |
|---|---|---|
| **`AgentComposer`** | An agent's composer: attachments across its top, references, a mode capsule, send that turns into stop. | Person-to-person chat (`Composer`, `RichComposer`). |
| **`AmountField`** | A large number typed with the system's decimal keyboard, its unit in a capsule opening a menu. | A hero amount over a keypad (`AmountDisplay` + `NumberPad`). |
| **`AmountPair`** | Two amounts converting into each other with a swap, a rate and Max. | One amount (`AmountField`). |
| **`AttachedThumbs`** | Photographs attached, over a composer's words, each with a remove badge. | Documents (`AttachmentStrip`). |
| **`AttachmentCard`** with `AttachmentStrip` | What an agent was given (a document, a folder, a picture) as a small card; a press takes it away. | Photographs in a chat composer (`AttachedThumbs`). |
| **`Checkbox`** | A multiple choice's circle in a list being edited. | On / off (`Toggle`); confirming a decision (`ConfirmationDialog`). |
| **`Chip`** with `ChipRow`, `ChipWrap`, `MetaChip` | Filters and facets: a row of capsules scrolling across, chosen ones floating white. | Exclusive views (`Segmented`); actions (`Button`). |
| **`ChoiceTiles`** | Two to four looks side by side (an appearance), the chosen one ringed. | Plain text options (`RadioRow`, `Segmented`). |
| **`ColorPicker`** with `ColorWell` | A colour chosen from a grid or sliders in the floating card; `ColorWell` is its trigger. A ring too close to its ground uses the secondary ink while the disc keeps its colour. | A few fixed colours (swatches in `OptionFormCard`). |
| **`Composer`** | A floating multi-line message input with attachments and send or voice; its `+` can turn into a menu. | An agent (`AgentComposer`); the full messaging kit (`RichComposer`). |
| **`ComposerAttachFlow`** | What a composer's `+` opens: one card from the `+` into a menu, the camera or the photographs. | Outside a `ComposerCard` / `RichComposer`. |
| **`ComposerCard`** | The base of the messaging kit: a card whose `+` floats beside it and whose head holds an add-on. | A plain message input (`Composer`). |
| **`ComposerDrawer`** | One card in the keyboard's place under a composer, a pane at a time. | A general sheet (`Sheet`). |
| **`ComposerPluginPopover`** | Plugins over a composer, by an `@` or the `+` menu. | A general menu (`ContextMenu`). |
| **`DateSheet`** | A day or a span picked in a large sheet: quick periods, a month grid, one commit. | A time of day (`TimeSheet`); a start and end with times (`TimeSpanGroup`). |
| **`DateWheelDrawer`** | Day, hour and minute wheels setting when a message is sent, in the drawer. | Picking a date elsewhere (`DateSheet`, `TimeSheet`). |
| **`FieldGroup`** | A field's name over it and its help under it; refused, its error in the help's place. | A group of rows (`WellGroup`). |
| **`InlineCameraCard`** | A camera in the attach flow's card: shutter, flash, flip. | A camera screen of its own. |
| **`InlinePhotoGrid`** | Photographs to choose from in the attach flow's card, numbered as chosen. | A gallery (`CoverGrid`). |
| **`InspectorCard`** | A format inspector on the morphing tray: styles, alignment, pushed steps. | General settings (rows). |
| **`KeyboardAccessory`** | A floating card riding the keyboard: its field over a row of capsules that put their words at the caret. | A toolbar of tools (`Toolbar`). |
| **`MediaPickerField`** | Pictures or files added, uploading, failed and retried, removed, reordered; opens the host's picker. | Showing photographs (`CoverGrid`, `MediaStrip`). |
| **`MetricSelector`** | A row of metrics choosing what the one line under it shows. | One metric (`Metric`). |
| **`MoodPad`** | A continuous two-way value chosen on a pad of dots. | One dimension (`Slider`). |
| **`NumberPad`** | A keypad of its own for an amount or a code, under an `AmountDisplay`. | Ordinary numbers (the system's decimal keyboard: `AmountField`). |
| **`OptionFormCard`** | Adding one option to a list in the floating card: a name and a colour. | A longer form (`Sheet`). |
| **`OTPField`** | A one-time code, a figure a cell; paste spreads; an error rings red and shakes. | A password. |
| **`PasswordField`** | A password, hidden or shown by its eye, with an optional strength meter. | Any other text. |
| **`PollDraftCard`** | A poll being written in a composer's head. | Showing a poll's results. |
| **`RangeBar`** | A chart's period in one line (`1H 1D 1W 1M 1Y`). | Views of content (`Segmented`). |
| **`RangeSlider`** | A range between two thumbs on one track. | One value (`Slider`). |
| **`RatingIndicator`** | A rating in stars, shown or set by a tap or a scrub. | A measured value (`Gauge`). |
| **`ReactionPicker`** | Choosing a reaction from the floating card: search, most used, all. | Text input. |
| **`RichComposer`** | The whole messaging composer joined up: attach flow, plugins, send later, poll, sketch, the drawer and the keyboard taking turns. | A plain input (`Composer`); an agent (`AgentComposer`). |
| **`Segmented`** | A small set of views or options of one thing, all in sight, the pill sliding between them (or wrapping onto multiple lines with `wraps=true`). | Filters that combine (`Chip`); top-level places (`TabBar`). |
| **`SelectField`** with `SelectSheet` | One value from many: a field that opens a sheet of radio rows, searchable. | A few options (`MenuRow`, `PopUpButton`). Never a dropdown. |
| **`SendLaterPill`** | A message to be sent later, shown in a composer's head. | A date chip elsewhere (`MetaChip`). |
| **`SketchDrawer`** with `SketchPad` | A sketch drawn in the drawer: brush, palette, pad, clear, send. | A drawing canvas screen. |
| **`Slider`** | A value along a range, set by feel; tap puts, drag is 1:1. | An exact number (`Stepper`, `AmountField`). |
| **`Stepper`** | A small number nudged up and down; a held half repeats. | A wide range (`Slider`); typing a value (`TextField`). |
| **`TextField`** with `TextArea` | Text typed in: `Filled` (a well-grey box, no border) or `InRow` (a row of a grey group). | A border at rest; search (`SearchField`); a code (`OTPField`); a secret (`PasswordField`). |
| **`TimeSheet`** | A time of day on wheels in a fitted sheet. | A date (`DateSheet`). |
| **`TimeSpanGroup`** with `TimeSpanSheets` | A start and an end, date and time, in a grey group; the end never before the start. | One date (`DateSheet`). |
| **`Toggle`** | A switch: something on or off, taking effect at once. | A choice among several (`Segmented`, `RadioRow`); something that needs Save. |
| **`TokenField`** | Names typed into a field, each becoming a chip. | Choosing from a fixed set (`Chip`). |

## Status

| Component | For | Not for |
|---|---|---|
| **`Badge`** | A dot, a count or a word on a corner or inline. | A state label (`Tag`). |
| **`Banner`** | A notice in the page: a tone glyph, a title, a line, an optional action and a close. | A full-width coloured strip; what just happened (`ToastOverlay`). |
| **`Gauge`** | A value within a range, as a ring open at its foot or a bar; said as a meter. | Progress (`ProgressBar`); something to set (`Slider`). |
| **`InlineNotice`** | One sentence beside what it is about: a field's error, a hint. | A notice for the whole page (`Banner`). |
| **`ProgressBar`** | How far something has got, along a line. | A value in a range that is not progress (`Gauge`). |
| **`ProgressRing`** | Progress in a small square place: an upload's corner. | A measured value (`Gauge`). |
| **`SkeletonCard`** with `SkeletonLine`, `SkeletonCircle`, `SkeletonRect`, `SkeletonGroup` | Placeholders shaped as the content will be while it loads, breathing in opacity. | Unknown-length work with no shape (`Spinner`). Never a shimmer. |
| **`Spinner`** | Work of unknown length; held still with Reduce Motion. | Known progress (`ProgressBar`, `ProgressRing`); content loading into a known shape (`Skeleton*`). |
| **`StatusIcon`** with `StatusRing`, `SelectionIndicator` | A work item's state as a ring that fills; `StatusRing` the plain ring for dense lists. | Progress of a task running now (`ProgressRing`). |
| **`StatusPill`** | A work item's state as a capsule: its icon and its word. | Any other label (`Tag`). |
| **`Tag`** | A short label on a quiet wash: neutral, accent, positive, warning, danger or a hue; an optional glyph or dot. | Something to press (`Chip`); a count (`Badge`). |

## Screen layout

| Component | For | Not for |
|---|---|---|
| **`Screen`** | The canvas, as big as its holder. |  |
| **`NavPage`** | A whole page under its bar, joined for you: its one scroll, a large title that goes under the bar with it, the last row clear of what stands on the foot, Back where `on_back` is said. |  |
| **`NavStack`** | Pushed pages over a `nav::NavController[String]`; edge swipe back on iOS, Back on Android. |  |
| **`ScrollColumn`** | A screen's single vertical scroll, kept clear of bars by `top` / `foot`. |  |
| **`ScreenLayer`** | A layer over the whole screen between its bars (each tab's bar, a greeting over an empty chat). |  |
| **`PageInset`** | Lays what it holds in from the sides. `InsetSide`: `TextColumn` 20, `Chrome` 16, `WellInset` (`group_x`), `SheetSide`, `Flush`. |  |
| **`Padded`** | Padding by steps of the spacing ladder where no role fits. |  |
| **`Gap`** with `Spacer` | A gap of one ladder step; a gap that follows something else (a bar's room). |  |
| **`FootBar`** | What stands on the screen's foot over what scrolls: a round button beside the one commit. |  |

## Text and glyphs

| Component | For | Not for |
|---|---|---|
| **`Label`** | `Lines`: `One`, `Clip`, `Max(n)`, `Wrap`. |  |
| **`Title`** | `level` 0 LargeTitle, 1 Title1, 2 Title2, 3 Title3; one line unless said. |  |
| **`Body`** with `Caption`, `Footnote` | Wrap unless said; `Body(compact=true)` is Callout. |  |
| **`Glyph`** | `filled` swaps to the filled twin on the same node; `optical=true` inside a disc, square or capsule. |  |

## Parts of the above, and what they are made of

| Component | For | Not for |
|---|---|---|
| **`Accessory`** | A row's end mark of `kind` (see the table), in `ink` when given. |  |
| **`AmountDisplay`** | The amount `text` (followed) with `prefix` before it, `placeholder` while it is empty, `refused` (followed) counting the keys that changed nothing. |  |
| **`BackdropBlur`** | The room behind everything over `parent`. |  |
| **`BranchLead`** | The line's first piece (see `branch_lead`). |  |
| **`BranchRail`** | An item's piece of the line (see `branch_rail`). |  |
| **`CodeBox`** | Monospace code or expression preview box: `text` wrapped up to `max_lines` (`0` = unlimited) in `Footnote` monospace, showing `placeholder` in tertiary ink while empty. |  |
| **`ColorBlock`** | A block of `color` `w` by `h`, its corners `radius` (a picker's colour shown, a reaction's tile): the person's colour keeping the swatch's hairline of the track grey. |  |
| **`ColorNone`** | No colour: a disc `d` across of the knob's white with the swatch's hairline, a slash of the danger red across it from its foot's start to its top's end (iOS's "none"). |  |
| **`ColorSwatch`** | A swatch of `color`: a disc `d` across in the middle, a ring `ring` wide round it `gap` out (the whole `d + 2·(gap + ring)` square), the ring as opaque as `ring_shown` says (`0 … 1`), the disc drawn `disc_scale` of its size about its middle (a scale and an opacity: drawn by the compositor, nothing laid out). |  |
| **`ColorTrack`** | A track `color_track_h` tall across all of its room, a capsule: on the pill grey, the gradients from each of `stops` to the next side by side (said as they change; how many is fixed as it is built). |  |
| **`DayMark`** | A day's mark filling its target `by` (whose press it shows): the band through it along `axis`, its disc, its `number` (tabular body figures) in the ink `state` gives it. |  |
| **`EdgeGlow`** | The glow over all of `parent`, while `shown` (followed) holds. |  |
| **`FigureLabel`** | A figure of `value` as `format` writes it, in `style` (its `weight` or `weight_by`, `ink` or `ink_by`). |  |
| **`FrameSegments`** | The segments over `parent`: `count` (followed) of them, `at` the lit one's place (from `0`). |  |
| **`Grabber`** | A sheet's grabber. |  |
| **`LeadingCheckRow`** | A row with an independent leading checkbox (`44pt/48dp` target, toggleable when `on_toggle` is given or read-only when `None`) beside a `gives_way` body button (`on_press`, optional `on_hold`, optional `push` chevron `›`, optional `value` and custom `trailing` tag). |  |
| **`Mark`** | A filled mark (`mark`). |  |
| **`OutgoingFlightOverlay`** | Top-level overlay rendering active outgoing bubble flights above the conversation and composer without clipping or intercepting pointer events. |  |
| **`PairingCode`** | A centred device-pairing / security-code verification card: - `label`: top secondary label (e.g. |  |
| **`Pressable`** | A target (`pressable`) holding what `children` puts in it. |  |
| **`PriorityIcon`** | A work item's priority, `16pt` square (see the module's note). |  |
| **`QrCode`** | A QR code atom rendering `matrix` (reactive `(n, cells)` where `cells` is `n × n` row-major booleans, `true` = dark module) inside a `size_pt × size_pt` square with `qr_code_quiet` inset and `radius` corners (moved by the look's `Theme::corner`). |  |
| **`Rail`** | A rail segment (see `rail`). |  |
| **`RemoveBadge`** | The × that takes an attachment off what holds it, standing on its picture (a composer's thumbnail, a media picker's tile): one look for every one, a `remove_badge_d` disc of `on_media_fill` holding a white `remove_badge_glyph` ×, laid out as the disc alone (its caller stands it `remove_badge_in` in from the picture's top end corner), its reach a finger's round it. |  |
| **`Row`** | A row: `title` (in `ink`) over an optional grey `subtitle`, `leading` before them, `trailing` after them, standing as `density` says. |  |
| **`RunCard`** | The card over `parent`: `source` (followed) the last frame the agent saw, `line` what it says of the run, `on_open` what pressing it does. |  |
| **`RunScreen`** | The card over `parent`. |  |
| **`RunStage`** | The run over `parent`. |  |
| **`RunStageHost`** | The host over `parent`, holding what `children` builds. |  |
| **`Scrim`** | A scrim (`scrim`) over all of `parent`. |  |
| **`SectionTransition`** | Crossfade between sections at their natural heights. The top stays anchored while the clip follows the height change. |  |
| **`SpanLabel`** | One line (or `lines`) of words in pieces of several styles standing on one baseline, as one node (`View::words_runs`): a balance's whole part and its cents, a figure and its unit. |  |
| **`SplitAmount`** | A figure set in two sizes on one baseline (`SpanLabel`): its whole part (`major`, followed) in `major_style` and `ink`, its fraction or its unit (`minor`, followed: `.45`) in `minor_style` and `minor_ink`, every figure one width unless `tabular` says not: a balance's `£4,820` and `.45`. |  |
| **`StatStrip`** | Equal-width tabular stat strip for 2–4 `(label, value, ink)` items inside a card or on the canvas. |  |
| **`StopDisc`** | The stop on `parent`, pressing it `on_press`. |  |
| **`StoryRing`** | Concentric state ring around a story's front cover (`story_card_w × story_card_h`), holding `children` at the constant `story_ring_inset` so changing `kind` repaints without relayout. |  |
| **`TabPage`** | The page of tab `at` over the whole of `parent`, called `label` (its tab's), `selected` (followed) the tab chosen. |  |
| **`TapMark`** | The mark over `parent`'s room. |  |
| **`TimelineStep`** | A step of a timeline: `title` (followed, wraps) in `state`, `time` (followed, empty for none) under it, standing where `place` says (followed: whether a rail shows over and under it, and its colours); `speech` says it (the state's name left out where `says_state` says the title carries it). |  |
| **`ViewerPhoto`** | A viewer's photograph of `source` (followed; `""` none: the grey alone), `size()` large (followed), asked for at `most` pixels, named `label` (followed). |  |
| **`Waterfall`** | Shared-timeline waterfall chart: optional top `summary` `(title, total_value, tone)`, followed by keyed `phases` (`PhaseSpan`). |  |
| **`WellJoin`** | Centred `20pt` `Caption1` capsule connecting two adjacent well cards (e.g. `"AND"` or `"且"`). |  |
| **`Wheel`** | A wheel of `count` items (`item` writes each, `spoken` says it where that is longer: "8 o'clock"), named `label`, on `value` (followed, `0 … count - 1`), each row come onto its middle told to `on_change`. |  |
