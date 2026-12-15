# Catalog

Every component on one page. Sizes in points (iOS pt = Android dp), at 1x.

## Tokens (`mobile_tokens`)

**Type** (system font, HIG text styles, scaled by Dynamic Type; weights 400 / 500 / 600 / 700; nothing under 12):
`large_title 34/41 700` · `title1 28/34 700` page title · `title2 22/28 700` detail title · `title3 20/25 600` empty state ·
`headline 17/22 600` bar / sheet title, L button · `body 17/22 400` input, menu item · `callout 16/21 400` list rows ·
`subheadline 15/20` chip, toast, S button · `footnote 13/18` group title, second line · `caption1 12/16` bar subtitle, badge.

**Colors** (light / dark): canvas `#FFFFFF / #0F0F0F`, floating `#FFFFFF / #212121`, menu `#F9F9F9 / #262626`, sheet `#FFFFFF / #1A1A1A`, well `#F2F2F2 / #262626`, pill `#F2F2F2 / #2E2E2E`, ink `#0D0D0D / #F5F5F5`, ink2 `#6B6B6B / #9C9C9C`, ink3 `#A3A3A3 / #5E5E5E`, accent `#0285FF / #3D9BFF`, danger `#DC3B3B / #FF6B6B`, positive `#34C759 / #30D158`, scrim `#0000004D / #00000080`. Dark lifts floating surfaces two steps and adds a 1px rim instead of a shadow.

**Radii**: xs 6, s 12, m 16, l 24, xl 28, menu 32, sheet 38, display foot 47 (concentric with the screen), capsule. Inner radius = outer radius - inset.

**Shadows** (solid only): raised σ6 dy1, float σ16 dy4 (round buttons, tab capsule, composer), overlay σ24 dy8 (menu, toast).

**Layout**: 4pt grid; text column 20 from the edge; floating top buttons 16 from the edge; bottom floats 28 from the sides and `foot = max(safe_bottom - 6, 16)` from the bottom; groups 24 apart.

**Hit size**: `hit(platform)` = 44 (iOS) / 48 (Android). Smaller visuals extend transparently.

**Springs** (damping ratio, response s): press 1.0/0.25, choose 1.0/0.25, move 1.0/0.35, present 1.0/0.40, fling 0.8/0.30, snap 1.0/0.30, menu 1.0/0.30, toast 1.0/0.35. Reduce Motion: 120ms fade. Rubber band 0.55; projection deceleration 0.998 (scroll) / 0.99 (sheet).

## Components (`mobile_ui`)

| Component | Use | Measures |
|---|---|---|
| `Button(kind~, size~)` | Capsule action. Kinds: `Primary` (accent), `Ink` (neutral commit: approve, save, next; inverted in dark), `Secondary`, `Tinted`, `Text`, `Destructive`, `DestructiveFilled` | L 50 / headline / 24 sides; M 44 / body 600 / 20; S 36 (hit 44/48) / subheadline 600 / 14. Press 0.97 + wash; disabled 0.4; loading spinner keeps width. One solid commit per screen. |
| `IconButton(kind~)`, `IconGroup` | Round button: `Floating`, `Accent`, `Quiet` (sheet ×), `Plain`; a group shares one 88×44 float | 44 round, glyph 22 semibold, optically centered |
| `NavBar`, `EasingEdge` | Top bar: leading back / menu, inline title (+ subtitle) centered, up to two trailing buttons or one group; large title on root pages, below the row on pushed pages | Row 44 at safe top; large title collapses over 0→32pt of scroll; the edge fades to canvas over 24pt, no bar color, no rule |
| `NavStack` | Pushed pages; iOS left-edge swipe 1:1, Android back | |
| `MobileShell`, `TabBar` | App shell with a floating tab capsule and an optional action circle; `SheetPresence` sinks the bar 10pt and fades it while a sheet covers | Capsule 56 r28; pill 48 inset 4; icons only (screen reader names); dot / count badges |
| `ChipRow`, `Chip`, `Segmented` | Filters (selected chip is a floating white pill with shadow and a hairline before its trailing icon / count) and text tabs (grey pill) | Chip 36 r18, 14 sides, 8 apart, row from 20; scrolls across only. Segmented 44, text + 32 per segment, pill r22, drag only from the current pill |
| `ListRow`, `GroupHeader`, `GroupRule` | Flat rows on canvas, no cards | Single 48, two-line 64; icon 20 + 12; group title 36 footnote 500 ink2 with optional `+`; full-width rule between groups |
| `PushRow` `›`, `MenuRow` `⌃⌄`, `LinkRow` `↗`, `ValueRow`, `SettingRow`, `DestructiveRow` | Settings rows; the trailing glyph says what happens: push, menu, external link | 48, callout 16 |
| `WellGroup`, `WellRow`, `ReorderList` | Grey groups inside sheets; drag to reorder from the ≡ handle | well r24 inset 16, rows 52, edge-to-edge hairlines; dragged row 1.02 + overlay shadow |
| `ContextMenu` + `MenuHost`, `MenuItem` | Anchored menu growing out of its trigger corner (≤ 7 items instead of a select) | 248 wide (≤ 300), r32, rows 44, check column 24, groups 8 apart; 0.6→1 menu spring, words fade in after the card |
| `Sheet` + `SheetHost`, `SheetHead` | Detached bottom sheet, `Medium` / `Large` detents, drag between them, rubber band above large | Insets 8, top r38, bottom r47; grabber 36×5; head 16 padding with quiet × and accent ✓; scroll disabled when content fits |
| `ConfirmationDialog` + `DialogHost`, `DialogAction` | Bottom action sheet for destructive confirmation, separate Cancel | |
| `Composer` | Floating multi-line input with attachments, send / voice | 48 r24 single line, r28 multi-line; up to 6 lines then scrolls inside; attachments 72 r16 |
| `SearchField` | Grey capsule search; clear ×, Cancel slides in on focus | 44 r22, glyph 18 |
| `Toggle` | Switch | Track 51×31, knob 27, stretches to 31 on press; hit 51×44 (52×48) |
| `ToastOverlay` + `ToastHost` | Top toast above every sheet; swipe up to dismiss; auto 2.4s; generation-guarded | ≥ 48 r24, ≤ 360 wide, icon 20 aligned to the first line, 2 lines max |
| `EmptyState`, `InlineEmpty` | Centered empty state on canvas; one-line empty row inside a well | Disc 56, title3, text ≤ 280 wide |
| `Label`, `Glyph` | Text in a text style; an icon | |

## Platforms

| | iOS | Android |
|---|---|---|
| Hit size | 44pt | 48dp |
| Back | left-edge swipe + ‹ | system back closes, in order: dialog → menu → sheet → pushed page → first tab |
| Haptics | selection / notification | clock tick / confirm / reject |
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

- `assert_mobile_native(t, android=...)`: no nested vertical scrolling, no glass, hit targets ≥ 44 / 48, no text under 12, corner clearance.
- `assert_idle_quiet(t)`: zero frames at rest.
- `assert_host_driven_motion(t, ...)`: a state change drives real on-demand frames on the host.
