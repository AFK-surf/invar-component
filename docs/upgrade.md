# Upgrading

What an app built on this library has to change when it raises its pin to `main` from a commit of the time before words
and lists were functions, and what turns without the compiler saying so. The lists were taken from the public declarations
of both versions. What is not named here was only added (a new component, a new argument with a default): code that does
not use it builds as it did.

Tables read `Before` → `After`. Those marked **mechanical** can be replaced by a script with nobody looking; the others
want an eye on each place.

## In this order

1. Run your tests on the old pins, and keep the result: it says what was red before.
2. Raise three pins in one change: this library, Invar to the revision the root `pion.toml` here names, and the Pion
   compiler to the one `.github/workflows/ci.yml` here builds with. One without the others does not build.
3. **Say your language at the root, before anything else** (next section). This is the one step whose omission no compiler
   and few tests report.
4. Fix what the compiler reports. `python3 scripts/upgrade.py APP` puts every word and list in the function the compiler
   asks for, round after round, and prints what it leaves; then the other mechanical tables, then the rest by hand. An
   error hides others behind it, so check again after each round until none is left.
5. Run the tests, then look at two or three of your most used pages beside the old ones, same size and same data.

## What turns without an error

| What | What to do |
|---|---|
| **The library's own words are English unless you say otherwise.** Arguments that gave a component its own words (`Cancel`, `Close`, `Search`) are gone: they come of one table. An app that gave them in another language builds, and shows English. | Once, at the root: `provide_words(root, fn() { Words::zh() })`, from `desktop_ui` or `mobile_ui`, each its own. The function is followed, so a signal in it turns the language while the app runs. |
| What is chosen by its ground alone (a ticked box, a switch, a chosen day) is drawn in `Theme::chosen`, not `accent`. | A test or a drawing of yours that reads the accent for it reads `chosen`, and `on_chosen` for what stands on it. |
| On desktop, the main button's ground is `Theme::cta`, not `ink`. | The same: read `cta`. |
| A button, a toggle and a toolbar's button keep the width of their words beside others; they used to be cut together. A row of several that does not wrap goes past its end where it has not the room. | A row of several buttons in words that may not fit (a phone 320 wide, large type, a longer language) says so itself: `row.wraps(view::Live::Is(Some(8.0)))`. A button alone still ends in an ellipsis. |
| Words are held by APCA (`Lc`), not by WCAG 2's ratio, so some inks are a step darker or lighter. | Nothing, unless a test holds a colour by value. |
| An open menu is modal: what is behind it takes no press and is not told to a screen reader. | A test that presses the button behind a menu to close it presses `Escape`, or a point outside the menu. |
| A tooltip's words are in the tree only while it shows; what a desktop `Popover` or `HoverCard` holds, from the first time it opens. | A test that looks for them opens it first. One that says they are *not* there passes for another reason than before. |
| A control turned off while the keyboard's focus is on it keeps the focus, does nothing, and is read out as off, till the focus goes on from there. | A test that counts on the focus leaving, or on the order of `Tab` round a control turned off, is looked at again. |
| On mobile, a `Button` whose words change fades from one to the other. | A test lets it settle before it reads the words. |
| Overlays come and go on a spring, and take no press on their way out. | A test that presses again and again at machine speed waits for each to settle, as a person does. |

## What looks different

Nothing reports these: look for them as you compare your pages.

| Where | What |
|---|---|
| Icons | The default set is drawn anew, so nearly every glyph is a little different. |
| Mobile menus | A row's icon stands before its words, not at the row's end. |
| Desktop `Sidebar` | Rows stand 30 apart, not 34; their icons are 14, not 16; words not chosen are a step fainter. |
| `Switch`, light | The green it is on in is brighter. |
| Mobile `Segmented` | The chosen one's ground is a rounded rectangle, not a capsule. |

## Words and lists are functions

A word a component shows is `() -> String`, a list of data `() -> Array[T]`, a group of words `() -> XWords`: so they go on
with what they are made from. **Mechanical**: where the compiler wants `() -> X` and was given an `X`, put the
argument as it stands in `fn() { … }`. `scripts/upgrade.py` does it for a whole app.

```text
Before   Button(p, label="Save", on_press=save)
After    Button(p, label=fn() { "Save" }, on_press=save)

Before   Tabs(p, labels=names, …)
After    Tabs(p, labels=fn() { names }, …)
```

- An argument handed on under its own name (`label~`) becomes `label=fn() { label }`; one handed on as it may be missing
  (`label?`) is looked at by hand.
- What the function reads is followed. An argument that read a signal once (`untracked`) needs that no more: read the
  signal in the function, and the words follow it.
- A list made anew each time is read once a change, its items known by their `id`: give each one that lasts.
- There is one way to say there is no word: `""`. It takes no room.
- A word in a pair or an enum is a function too: `action=(fn() { "Undo" }, undo)`, `InputAddon::Unit(fn() { "kg" })`,
  `SectionAction::Link(fn() { "All" }, open)`.

Every argument and field this is so for is listed at the end of this page.

## Words a component says of its own

The arguments below are gone. Say the language at the root first, then take them out (**mechanical**):
`python3 scripts/upgrade.py APP --out clear_label,cancel_label,…` takes out those you name, where the compiler does not
know them any more.

| Before | Of |
|---|---|
| `clear_label` | mobile `TextField` |
| `cancel_label` | mobile `SearchField`; `cancel` of `SelectWords::with` |
| `close_label` | mobile `FloatingCardHead`, `PollDraftCard`, `SwipeRow` |
| `back_label` | mobile `FloatingCardHead` |
| `more_label` | mobile `ActionStrip`, `Toolbar` |
| `copy_label` | mobile `CodeBox` |
| `add_label` | mobile `ComposerCard` |
| `remove_label` | mobile `TokenField` |
| `none` | mobile `ComposerPluginPopover` |
| `decimal_label`, `delete_label` | mobile `NumberPad` |
| `strength_name`, `show_label`, `hide_label` | mobile `PasswordField` |
| `actions_label`, `people_label`, `quick_label` | mobile `ShareSheet` |
| `toggle_show_label`, `toggle_hide_label`, `hidden_spoken` | mobile `ValueCarousel` |
| `label_show`, `label_hide` | mobile `TxPrivacyToggle` |

To say one of them your own way, change it in the table you provide: `Words::{ ..Words::en(), common: … }`.

A table of one component is made the same way everywhere:

| Before | After |
|---|---|
| `X::english()`, `X::chinese()`, `x_words_en()`, `x_words_zh()` | `XWords::en()`, `XWords::zh()` (**mechanical**); `BranchSpeech` and `TimelineSpeech` the same |
| `filter_words(…)`, `AmountPairWords::new(…)` | `FilterWords::{ ..FilterWords::en(), … }`, `AmountPairWords::{ ..AmountPairWords::en(), … }` |
| `AmountPairWords` `max_prefix`, `over_max_prefix` | `most`, `over_most`: functions that make the whole sentence |
| `FilterWords` `clear_item_prefix`; `LineItemWords`, `MediaPickerWords` `remove_prefix` | `remove`: a function of the name |
| `MediaPickerWords` `retry_prefix`, `uploading_prefix` | `retry`, a function of the name; `uploading`, a function of how much of it is up, in percent |
| `ColorPickerWords` `opacity` | `with_opacity`; and it must be given `named` and `shaded` too (what `mobile_tokens::color_named` finds, said in your language) |
| `FilterWords` `cancel_label`, `InspectorWords` `back`, `close`, `SelectWords` `cancel` | none: they come of `Words::common` |
| `AgendaPeople` `words : PeopleWords` | `words : Option[() -> PeopleWords]`; left out, the page's |
| desktop `CalendarWords::new(…)` | takes `calendar` too |

What says a thing in words now takes the table it says it from: desktop `AgentState::word`, `Priority::name`,
`VoiceState::label`, `camera_note`, `wizard_said`, `calendar_day_presets`, `calendar_range_presets`; mobile `month_said`,
`trend_said`, `trend_said_of`, `metric_said`, `story_said`, `value_card_said`, `reaction_frequent`, `reaction_emojis`,
`rich_composer_own_plugins`; and mobile `agenda_row_said`, `share_said`, `swipe_row_actions_said` what stands between two
words (`sep`). `color_said` takes how an opacity is said. In a component, `words_here(v)` is the page's table.

## Sides

On desktop: start and end, never left and right, so a page that reads right to left is its mirror. **Mechanical**, where your app reads
left to right.

| Before | After |
|---|---|
| `SheetSide::Left`, `SheetSide::Right` | `SheetSide::Start`, `SheetSide::End` |
| `SonnerPosition::TopLeft`, `TopRight`, `BottomLeft`, `BottomRight` | `SonnerPosition::TopStart`, `TopEnd`, `BottomStart`, `BottomEnd` |
| `BubbleTail::BottomLeft`, `BottomRight` | `BubbleTail::BottomStart`, `BottomEnd` |
| `InsetSide::Left`, `InsetSide::Right` | `InsetSide::Start`, `InsetSide::End` |
| `direction_step(code, dir)` | `direction_step(v, code)` |
| desktop `rating_at(…, rtl=…)` | `rating_at(…)`: take the argument out, and count `x` from the start |

## Sizes

A desktop control's measures come of one table, `ControlStep`, read through `Theme::control(step)` (which knows the suite's
density) or, where there is no theme, `ControlStep::metrics`.

| Step | `h` | `words` | `glyph` | `pad` | `gap` | `r` |
|---|---|---|---|---|---|---|
| `Xs` | 24 | Footnote | 14 | 8 | 6 | 6 |
| `S` | 28 | Footnote | 14 | 10 | 6 | 8 |
| `M` | 32 | Body | 16 | 12 | 6 | 8 |
| `L` | 36 | Body | 16 | 14 | 6 | 8 |
| `Xl` | 40 | Callout | 16 | 16 | 8 | 8 |

| Before | After |
|---|---|
| `FieldSize::height`, `style`, `pad`, `glyph`, `gap`; `ChipSize::…`; `TabsSize::…` | `th.control(size.step())`, then `.h`, `.words`, `.pad`, `.glyph`, `.gap` |
| `SearchFieldSize::…` | `size.step(floats)`, an `Option`: none where it is a height of its own |
| `button_metrics(size)`, `ButtonMetrics` | `th.control(size.step())` |
| `tab_nav_h`, `tab_nav_style`, `tab_nav_pad`; `tab_nav_wash_h` | `th.control(tab_nav_step(size))`; `th.control(tab_nav_wash_step(size))` |
| `TabsSize::pill_h`; `tabs_pill_corner_in(th, size)` | `tabs_pill_h(metrics)`; `tabs_pill_corner(th, step)` |
| `ctl_*` as a control's height | `ControlStep::M.metrics().h` and its like |
| `ctl_*` as a row's height | `row_xs` … `row_xl`, through `Theme::row_h` |
| `ctl_*` as the size of a mark or a disc | `mark_24` … `mark_56` |
| `SelectMeasures` `trigger_h`, `trigger_pad`, `trigger_gap`, `trigger_r`, `text` | its `step`, through `th.control` |
| `icon_button_size(size)` | `icon_button_size(v, size)`, which gives two values: the side and the glyph |
| `group_unit_style(size)` | `group_unit_style(th, step)` |
| `figure_size()` | `figure_size(v)` |
| `size_laid(v)` | `v.laid_size()` (**mechanical**) |

## Tokens that are gone

**Mechanical**: each stood for a value another token has, and the right column is that same value, so nothing drawn changes.
What is right for the meaning may be another token still (a control's height is a `ControlStep`'s, above).

### Desktop

| Before | After, of the same value |
|---|---|
| `btn_s_pad`, `btn_l_gap`, `period_pad_x`, `composer_mode_pad`, `copy_btn_pad`, `poll_foot_side`, `carousel_arrow_side`, `menu_sub_arrow_h`, `menubar_item_x`, `edit_menu_item_x`, `model_trigger_pad`, `picker_pad_x_compact`, `picker_gap`, `reaction_chip_pad`, `seg_compact_pad_x`, `sidebar_tip_off`, `sidebar_tip_pad_x`, `tabs_compact_pad_x`, `seg_xs_pad_x` | `sp_8` |
| `amount_pair_swap`, `btn_s_h`, `composer_btn_d`, `copy_btn_h`, `color_hex_h`, `data_table_action_d`, `dialog_close_d`, `edit_menu_item_h`, `model_trigger_h`, `notice_action_h`, `picker_h_compact`, `seg_compact_h`, `share_copy_d`, `stepper_h`, `stepper_half_w`, `toolbar_item_h` | `mark_28` |
| `field_r`, `btn_s_r`, `btn_m_r`, `btn_l_r`, `icon_btn_r`, `copy_btn_r`, `dialog_answer_r`, `notice_action_r`, `page_r`, `picker_r`, `search_field_r`, `seg_r`, `stepper_r`, `tabs_pill_track_r`, `token_field_r` | `r_m` |
| `crumb_h`, `btn_xs_h`, `icon_btn_compact`, `period_h`, `chip_h`, `code_copy_d`, `data_list_copy`, `menubar_item_h`, `msg_action_d`, `notice_close`, `number_step_d`, `reaction_chip_h`, `scope_bar_h`, `token_field_token_h`, `seg_xs_h` | `mark_24` |
| `crumb_glyph`, `btn_s_glyph`, `icon_btn_compact_glyph`, `composer_mode_glyph`, `chip_icon`, `code_copy_glyph`, `data_list_copy_glyph`, `data_table_action_glyph`, `item_action_glyph`, `msg_action_glyph`, `notice_close_glyph`, `status_ring_d`, `search_field_icon`, `seg_compact_glyph`, `stepper_glyph` | `g_14` |
| `btn_m_h`, `icon_btn_regular`, `dialog_answer_h`, `viewer_button`, `msg_back_d`, `nav_trigger_h`, `number_input_h`, `page_button`, `picker_h`, `search_field_h`, `seg_regular_h`, `tabs_h`, `token_field_h`, `voice_ctl_d`, `tabs_doc_h` | `mark_32` |
| `btn_m_pad`, `dialog_answer_pad`, `model_step_gap`, `nav_trigger_pad_x`, `notice_action_pad`, `number_input_pad`, `picker_pad_x`, `scope_bar_pad`, `search_field_pad`, `seg_regular_pad_x`, `tabs_pad_x`, `tabs_underline_inset`, `parallel_grid_gap`, `tabs_doc_pad_x` | `sp_12` |
| `amount_pair_swap_glyph`, `btn_m_glyph`, `btn_l_glyph`, `icon_btn_regular_glyph`, `composer_btn_glyph`, `dialog_close_glyph`, `viewer_glyph`, `msg_back_glyph`, `page_chevron`, `seg_regular_glyph`, `share_copy_glyph`, `tabs_glyph`, `toolbar_glyph` | `g_16` |
| `field_inner_inset`, `btn_xs_gap`, `btn_s_gap`, `composer_mode_glyph_gap`, `copy_btn_gap`, `model_menu_gap`, `model_menu_pad`, `number_step_inset`, `page_chevron_gap`, `setup_text_gap`, `sidebar_tip_pad_y`, `token_field_inset` | `sp_4` |
| `btn_xs_pad`, `btn_m_gap`, `chip_icon_gap`, `md_code_head_pad`, `menu_sub_arrow_w`, `edit_menu_glyph_gap`, `search_field_icon_gap`, `seg_glyph_gap`, `tabs_glyph_gap` | `sp_6` |
| `crumb_r`, `btn_xs_r`, `icon_btn_compact_r`, `code_copy_r`, `data_list_copy_r`, `notice_close_r`, `tab_nav_wash_r`, `seg_xs_r` | `r_s` |
| `composer_mode_style`, `chip_style`, `scope_bar_style`, `seg_compact_style`, `toolbar_style`, `seg_xs_style` | `TextStyle::Footnote` |
| `m_attach_in`, `m_attach_move`, `m_media_in`, `m_msg_again_turn`, `m_mood_move`, `m_voice_seek` | `Motion::Small.enter()` |
| `btn_l_h`, `icon_btn_large`, `otp_cell_w`, `search_field_float_h`, `share_link_h` | `mark_36` |
| `number_input_style`, `page_style`, `search_field_style`, `seg_regular_style`, `tabs_style` | `TextStyle::Body` |
| `btn_l_pad`, `chip_regular_pad`, `search_field_large_pad` | `sp_16` |
| `amount_drop_to`, `msg_thumb_pop_from` | `0.90` |
| `amount_field_h`, `otp_cell_h` | `mark_40` |
| `btn_xs_glyph`, `seg_xs_glyph` | `g_12` |
| `period_gap`, `period_inset` | `sp_2` |
| `attach_r`, `toolbar_r` | `r_l` |
| `m_attach_out`, `m_media_out` | `Motion::Small.exit()` |
| `msg_back_after`, `strength_word_w` | `48.0` |
| `mood_key_share`, `slider_page_share` | `0.1` |
| `status_tick_w` | `0.105` |
| `graph_wf_axis_h` | `sp_20` |
| `fold_flip` | `3.141592653589793` |
| `icon_btn_large_glyph` | `g_20` |
| `chart_value_names_most` | `8` |
| `chart_trend_w` | `96.0` |
| `command_empty_h` | `sp_40 + sp_32` |
| `m_viewer_out` | `Motion::Medium.exit()` |
| `menu_sub_motion` | `Motion::Micro` |
| `msg_action_lead` | `(mark_24 - g_14) * 0.5` |
| `m_msg_thumb_pop` | `m_select_pop` |
| `control_ladder` | `[mark_24, mark_28, mark_32, mark_36, mark_40, mark_48, mark_56]` |
| `notice_close_pull` | `(mark_24 - g_14) / 2.0` |
| `wheel_ring_room` | `focus_w + focus_gap` |
| `shadow_low_light` | `Shadow::{ blur: 0.75, dy: 0.75, ink: 0x0000000DL }` |
| `shadow_medium_light` | `Shadow::{ blur: 8.0, dy: 4.0, ink: 0x00000010L }` |
| `shadow_high_light` | `Shadow::{ blur: 18.0, dy: 8.0, ink: 0x0000001AL }` |
| `shadow_low_dark` | `Shadow::{ blur: 0.5, dy: 1.0, ink: 0x0000004DL }` |
| `shadow_medium_dark` | `Shadow::{ blur: 4.0, dy: 3.0, ink: 0x00000024L }` |
| `shadow_high_dark` | `Shadow::{ blur: 16.0, dy: 4.0, ink: 0x00000030L }` |
| `finish_hard_drops` | `[2.0, 3.0, 4.0]` |
| `paper_lean` | `(4, 2, -2)` |
| `m_scope_bar_slide` | `slide_tempo.enter()` |
| `seg_fling_most` | `12.0` |
| `slider_page_count` | `10.0` |
| `m_link_line_in` | `Motion::Micro.enter()` |
| `m_link_line_out` | `Motion::Micro.exit()` |
| `parallel_cell_w` | `240.0` |
| `split_open_share` | `0.6` |

### Mobile

| Before | After, of the same value |
|---|---|
| `composer_send_glyph`, `plugin_settings_glyph`, `composer_card_send_glyph`, `line_item_remove_glyph`, `md_copy_glyph`, `media_picker_retry_glyph`, `qc_send_glyph` | `round_compact_glyph` |
| `color_caption_gap`, `md_toolbar_row_gap`, `token_pad_end`, `voice_rate_pad`, `voice_time_gap` | `sp_8` |
| `action_least` | `2` |
| `action_most` | `4` |
| `amount_drop_to` | `0.88` |
| `color_head_gap` | `sp_16` |
| `gauge_bound_w` | `44.0` |
| `m_viewer_bounce` | `spring_of(0.8, 0.30, threshold=0.002)` |
| `line_item_remove_btn` | `round_compact_d` |
| `tag_pad_lead` | `sp_6` |
| `slide_action_shimmer_sweep` | `0.65` |
| `slide_action_shimmer_veil_w` | `420.0` |
| `stack_text_x_icon` | `menu_edge_x + menu_icon + menu_icon_gap` |
| `wheel_rows_shown` | `7` |
| `text_aa_least` | `4.5` |
| `large_aa_least` | `3.0` |

## Colours

| Before | After |
|---|---|
| `ensure_contrast(fg, bg, 4.5)` | `ensure_lc(words, ground, lc_text)`, both libraries |
| `ensure_contrast(fg, bg, 3.0)` | `ensure_lc(…, lc_large)` for large words, `lc_mark` for a mark |
| `ensure_contrast(fg, bg, 7.0)` | `ensure_lc(…, lc_body)` |
| `accent` for what is chosen; `ink` for the main button | `chosen`; `cta` |
| `base_grey(base, level : Int)`, `preset_grey(…, level : Int)` | the same with an OKLCH lightness as a `Double`, not a level of grey |
| `accent_fill_ink(p, fill, accent, on_accent)` | `accent_fill_ink(p, fill)` |
| `btn_key_shadow`, `finish_shadow`, the `shadow_low_light` family | `Theme::shadow(step)` with a `ShadowStep`, or the theme's `shadow_raised`, `shadow_float`, `shadow_overlay` |
| `Badge` `ink_by`, desktop `Badge` `ring_by` | `tone`; the ring takes the colour of what it stands on by itself |
| mobile `tint_tile(v, tint=colour)` | `tint_tile(v, tint=view::Live::Is(colour))` |
| mobile `Sheet` `card_ground`, `TabBar` `material` | the preset; `mobile_tokens::provide_material` |
| `icon_button_rest_ink(th, kind)` | `icon_button_ink(th, kind)` (**mechanical**) |

## Components that went into another

| Before | After |
|---|---|
| `NotificationStack` | `Sonner` |
| `AgentFace(p, name~, size~)` | `Avatar` with `AvatarContent::Initials(item_initials(name))` and `tint_by` of `avatar_tint_of(name)` |
| desktop `agent_initials(name)`, `mail_initials(name)`, `profile_menu_initials(name)` | `item_initials(name)` (**mechanical**); mobile has its own, `avatar_initials(name)` |
| desktop `StatusRing`, `status_ring_icon` | `StatusIcon` (`status` is a function) |
| `RovingRadios` | `one_of`, or `headless::radio_group` |
| `menu_layer(owner, make)` | `overlay_layer(anchor, make)` (**mechanical**) |
| `float_keys_back` | none: `headless::overlay` gives the keys back by itself |

## Arguments that are gone or turned

A look is said by role, so a size, a radius or a spring of one component alone is no argument any more: take it out, and the
component is the size its token says. A row that names neither library holds for both, where both have the thing; one that
says desktop or mobile leaves the other as it was.

| Before | After |
|---|---|
| `ChartCanvas` `morph_spring`, `hover_spring`, `FlowMeter` `morph_spring`, `WaterfallBar` `vp_spring` | none |
| desktop `Title`, `Body`, `Heading`, `NameLabel` `weight` | none: the style's own; `Label` takes a weight |
| desktop `Inset` `reach`; `DropDisc` `d`; `SwatchChip` `d`, `radius`; `SwatchTrack`, `SwatchPlane` `h`; `MediaThumb` `side`; `PhotoStack` `size`; `ShareBar` `height`; `TrendLine` `width` | none; `TrendLine` is as wide as what holds it |
| mobile `Gauge` `size`; `GuideStep` `stage_h`; `ColorTrack` `h`; `QrCode` `quiet`; `ChipWrap` `gap`, `line_gap`; `StatusRing` `size`, `box` | none |
| `AmountDisplay` `shrink_after` | none |
| `ProgressBar` `way` | `value`, which it follows |
| `Skeleton` `radius : Double` | `radius : desktop_tokens::Radius` |
| `joined_group` `radius` | `step` |
| `SnapCarousel` `card_width` | `peek`, `min_card_w`, `max_card_w` |
| desktop `Tooltip` `delay_ms` | `group=TipGroup::new(delay_ms=…)`, one for the tooltips that stand together; mobile none |
| `HoverCard` `open_ms`, `close_ms` | none; and `trigger` gives back the view it made |
| `Surface` `corners_by`, `lift_shown`, `shadow_by`, `part_of` | none: the library's own |
| desktop `Glyph` `dx`, `dy`, `optical : Bool` | `optical : desktop_tokens::Optical`: `Off`, `Auto`, or `Measured(dx, dy)` in shares of the glyph's size |
| `ChartLegend` `items : Array[(String, ChartTone)]` | `items : () -> Array[ChartLegendItem]`, each `chart_legend_item(name, tone)` |
| desktop `PressFeel::Ink` | `PressFeel::None`, with `ink_lift` on the words |

## Parts a component of your own is built of

| Before | After |
|---|---|
| `dropdown(…, focus=field)` | `dropdown(…, takes=fn(s : view::Said) { s.role == view::Role::TextField })` |
| `Dropdown` `card`, `layer` | `Dropdown::card()`, an `Option`: a card is made as it first opens |
| `menu_card(…)` | takes `holds`: whether there is anything in it, for an empty menu does not open; no `motion` |
| `float_host(owner, layer, make)` | takes `shows`: nothing is made until it is true; `make` is told whether the card comes now, and so moves in, or was there from the start |
| `SlideMark::new(n, i)`, `hold(pos)`, `now(v) : Double` | `SlideMark::new(i)`, `hold(x)`, `now(v)` gives a rectangle; `item(item, fn() { i })` |
| `ink_lift(…) : motion::NodeWay` | gives `() -> Double`, which `ink_lift_ink(way, rest, lit)` takes |
| `pressable_extend_rect(v, w, h)` | `pressable_extend_rect(v, fn() { (w, h) })` |
| `glyph_clear(…)` | takes the view first, on desktop |
| mobile `agent_ring(v, r)` | `agent_ring(v, h)`: the height, not the radius |
| mobile `PressKnob::follow(v, on)` | `PressKnob::hold(held)`, called as it turns |
| `SelectListLook::classic()`, `radix()` | take the theme |
| `select_view_h(rows, row_h=…, shown=…)` | `select_view_h(rows, look=…)` |
| mobile `AttachedThumbs` `placed`, `strip`; `InlinePhotoGrid` `tiles` | `seats`; `stands`: each hands out where its things stand |
| `waterfall_grid_ticks(…)`, mobile `attach_flow_edges(…)` | take `apart`; `mh` too |
| `picker_face`, `select_trigger_paint` `disabled`; `select_trigger_glyph_ink` `lead`; `table_row_cover` `look`; desktop `amount_display_shrink` `after`; mobile `snap_carousel_metrics` `card_width` | none |

These have nothing public in their place: what they did is the library's own now, or is done by the component.

| Before | Was for |
|---|---|
| `code_piece`, `answer_runs`, `code_runs_of` | the pieces of an answer and of code |
| desktop `surface_radius_pt`, `ink_lift_lit`, `play_pause_play_dx`, `TableRowLook::solid` | how an atom is drawn |
| `select_scroll_fades`, `choice_tiles_step`, `filter_menu_head_key`, `filter_menu_choice_key`, `filter_menu_rows`, `filter_menu_step`, `filter_menu_next` | how a list or a menu is gone round |
| `range_slider_pick`, `slider_key_steps`, `slider_key_to` | what a slider does with a hand or a key |
| `waterfall_query_lane`, `WaterfallFigures`, `waterfall_figures`, `waterfall_figure_glyph` | a waterfall's figures |
| `data_table_count_words`, `filter_menu_count_words`, `form_summary_words`, `password_strength_word`, mobile `photo_stack_count_en` | sentences, in the table of words now |
| `SlideMark::rect_at`, `leg_at`, `leg_to`, `shown`, `goes`; mobile `RowSlide::new` | how a mark or a row slides |
| desktop `AttachmentGhosts` and `AttachmentStrip` `ghosts`; mobile `AttachHost::place_slot`, `place_strip` | what is taken away going out |
| mobile `amount_style_for`, `trend_cjk`, `mobile_tokens::branch_selected_text` | how words are fitted and inked |
| `desktop_tokens::callout_gap`, `menu_launch`, `BaseColor::lean`, `base_grey_tinted`, `MetricsProfile::metrics` | values a theme holds now (`Theme::metrics`) |

## A `match` that wants a new arm

A `match` over one of these with no arm for the rest does not build till it has one.

| Enum | New |
|---|---|
| `desktop_ui::AvatarSize` | `Xxs`, `Xs18`, `S26` |
| `desktop_ui::AvatarContent` | `Face(Int)` |
| `desktop_ui::SelectSize` | `Compact` |
| `desktop_ui::Status` | `Triage` |
| `desktop_ui::SurfaceKind` | `InsetPage` |
| `desktop_ui::SurfaceRadius` | `ControlAt(desktop_tokens::ControlStep)`, `FieldAt(desktop_tokens::ControlStep)`, `InField(desktop_tokens::ControlStep)` |
| `desktop_ui::SurfaceLift` | `Crisp`, `Step(desktop_tokens::ShadowStep)` |
| `desktop_ui::ButtonKind` | `Dashed` |
| `desktop_ui::IconButtonSize` | `Small` |
| `desktop_ui::ItemLead` | `LeadTile(String)` |
| `desktop_ui::SegmentedSize` | `Xs`, `FromSuite` |
| `desktop_ui::TabsLook` | `Document` |
| `desktop_ui::Ink` | `OnDanger`, `OnPositive`, `OnWarning`, `OnMedia`, `OnChosen` |
| `desktop_ui::Lines` | `NoCut` |
| `desktop_ui::ToolbarItemKind` | `Group` |
| `desktop_tokens::Emphasis` | `Dashed` |
| `desktop_tokens::SurfaceMaterial` | `Frosted` |
| `desktop_tokens::IconStyle` | `Invar` |
| `desktop_tokens::CanvasTone` | `InsetLight` |
| `desktop_tokens::Spacing` | `Lx` |
| `desktop_tokens::TableDensity` | `Spacious`, `Media`, `FromSuite` |
| `desktop_tokens::TreeDensity` | `Spacious`, `FromSuite` |
| `desktop_tokens::TextStyle` | `Micro9`, `Micro10`, `Subheadline`, `Title22` |
| `desktop_tokens::LineHeightScale` | `Tight` |
| `desktop_tokens::SidebarDensity` | `Roomy` |
| `mobile_ui::AvatarContent` | `Face(Int)` |
| `mobile_ui::SurfaceRadius` | `KeyStep(Double, Double)` |
| `mobile_ui::Ink` | `PositiveText`, `Informative`, `Vivid(mobile_tokens::Tone)`, `OnMedia`, `OnChosen` |
| `mobile_tokens::CanvasTone` | `PureWhite` |
| `mobile_tokens::MobileEdge` | `Subtle` |
| `mobile_tokens::SurfaceMaterial` | `Frosted` |
| `mobile_tokens::Roundness` | `Sharp` |

A struct written out field by field has new fields too: build a `Theme` with `Theme::from_preset` and a preset from its
default (`SuitePreset::{ ..SuitePreset::default(), … }`), and neither is touched again.

## Your tests

- Look a thing up by its role and name; both follow the language, so a test says the language it reads.
- Wait with `walk_on(t, n)` of `desktop_audit` or `mobile_audit`, which draws the frames a host would.
- After a press that opens or closes something, settle before the next one.

## Every argument and field that is a function now

### Desktop: arguments

| Now functions | Of |
|---|---|
| `label` | `AgentColumn`, `ButtonGroup`, `ChipRow`, `ColorPicker`, `ColorWell`, `CompactBreakdown`, `CostWaterfall`, `DiffTimeline`, `FigureLabel`, `Form`, `Gauge`, `HoverCard`, `ImageViewer`, `InlineCameraCard`, `InputOTP`, `LatencyRange`, `MessageActions`, `NoticeButton`, `NoticeClose`, `PhotoStack`, `PollComposer`, `Popover`, `ProgressBar`, `ProgressRing`, `RangeBar`, `RateLimitPlanner`, `Rating`, `ReactionPicker`, `ReorderList`, `RerankList`, `ResponseStream`, `ShareBar`, `Skeleton`, `SkeletonCard`, `SkeletonCircle`, `SkeletonTable`, `SkeletonText`, `Slider`, `Sonner`, `Spinner`, `Table`, `TableRow`, `ThinkingLoader`, `TokenBudget`, `TreeView`, `TrendLine`, `UsageMeter`, `VoiceSession`, `CalendarPreset::new`, `DataTableAction::new`, `DialogAction::new`, `ItemAction::new`, `NoticeAction::new`, `ShareAction::new`, `dropdown`, `notice_button`, `notice_close`, `said_group` |
| `words` | `ChangeSummary`, `CodeBlock`, `CommentThread`, `CommentsPanel`, `CopyButton`, `EmailDraft`, `InlineDiff`, `MarkdownView`, `ReviewCenter`, `SummarySection`, `WritingAssistant`, `calendar_day_presets`, `calendar_range_presets` |
| `close_label` | `Chip`, `Drawer`, `NoticeRow`, `Sheet`, `alert`, `banner`, `notice_row` |
| `categories`, `label` | `AreaChart`, `BarChart`, `LineChart`, `MeteringChart`, `RadarChart`, `TokenForecast` |
| `title`, `description` | `ChartContainer`, `EmptyState`, `FieldGroup`, `Toast`, `SonnerHost::show`, `empty_state` |
| `title` | `AgentHead`, `ModelRouter`, `ModelUsage`, `PromptHistory`, `TrayStep::new` |
| `options`, `label` | `CheckboxCards`, `ChoiceTiles`, `RadioCards` |
| `labels`, `label` | `ChoiceChips`, `Segmented`, `Tabs` |
| `items`, `label` | `ComposerPlugins`, `DataList`, `NavigationMenu` |
| `placeholder`, `label`, `clear_label` | `Input`, `InputGroup`, `SearchField` |
| `label`, `placeholder` | `NativeSelect`, `Select`, `TimePicker` |
| `text` | `TableCaption`, `TableHead`, `Tooltip` |
| `title`, `description`, `close_label` | `Alert`, `Banner` |
| `remove_label` | `AttachmentCard`, `AttachmentStrip` |
| `label`, `words` | `Calendar`, `RangeCalendar` |
| `label`, `choices` | `CheckboxGroup`, `RadioGroup` |
| `label`, `placeholder`, `empty` | `Command`, `CommandDialog` |
| `label`, `placeholder`, `words` | `DatePicker`, `DateRangePicker` |
| `author`, `time` | `Message`, `MessageGroup` |
| `label`, `caption` | `MetricCard`, `StatCard` |
| `name` | `ModelFit`, `ModelPull` |
| `categories`, `name`, `label` | `PieChart`, `RadialBarChart` |
| `items` | `Accordion` |
| `modes`, `placeholder`, `label` | `AgentComposer` |
| `title`, `message`, `confirm_label`, `cancel_label` | `AlertDialogHost::show` |
| `prefix`, `placeholder`, `label` | `AmountDisplay` |
| `placeholder` | `AmountField` |
| `swap_label`, `label` | `AmountPair` |
| `lines`, `start_name`, `end_name`, `label` | `BillingSchedule` |
| `crumbs`, `label`, `more` | `Breadcrumb` |
| `total_label`, `label` | `BreakdownChart` |
| `note` | `Bubble` |
| `count`, `label` | `Carousel` |
| `categories` | `ChartTooltip` |
| `placeholder`, `label`, `plugins`, `modes` | `ChatComposer` |
| `sources`, `label` | `CitedAnswer` |
| `label`, `placeholder`, `search`, `empty` | `Combobox` |
| `label`, `columns`, `placeholder` | `DataTable` |
| `label`, `conditions`, `actions` | `DecisionTable` |
| `detail` | `DialogHost::set_detail` |
| `message` | `DialogHost::set_message` |
| `title`, `message`, `detail`, `close_label` | `DialogHost::show` |
| `title`, `hint`, `label` | `Dropzone` |
| `label`, `description` | `Field` |
| `label`, `clear_label` | `FilterBar` |
| `groups`, `title`, `clear_label`, `empty_label`, `navigate_label`, `select_label` | `FilterMenu` |
| `title`, `sections` | `InspectorCard` |
| `label`, `periods` | `KpiChart` |
| `label`, `from_label`, `to_label`, `subject_label`, `subject_placeholder`, `add_label`, `discard_label`, `send_label` | `MailCompose` |
| `assistant` | `MarkdownEditor` |
| `people`, `words` | `MarkdownEditorHost::new` |
| `label`, `add_label` | `MediaPickerField` |
| `menus` | `Menubar` |
| `label`, `back_label` | `MessageScroller` |
| `models`, `title` | `ModelCascade` |
| `models`, `label` | `ModelPicker` |
| `label`, `labels` | `MoodPad` |
| `names` | `NameLabel` |
| `label`, `unit` | `NumberInput` |
| `title`, `options`, `submit` | `OptionFormCard` |
| `label`, `previous`, `next` | `Pagination` |
| `placeholder`, `label`, `strength_name`, `show_label`, `hide_label` | `PasswordField` |
| `switch_title` | `ProfileMenu` |
| `prompts`, `title` | `PromptLibrary` |
| `questions` | `QuestionCard` |
| `cite` | `Quote` |
| `label`, `low_label`, `high_label` | `RangeSlider` |
| `add_label` | `ReactionBar` |
| `plugins`, `placeholder`, `label` | `RichComposer` |
| `presets`, `label`, `custom_label`, `schedule_label` | `ScheduleSend` |
| `scopes`, `label` | `ScopeBar` |
| `steps` | `SetupGuide` |
| `title`, `message`, `link`, `copy_label` | `ShareDialogHost::show` |
| `groups`, `label`, `collapse`, `expand` | `Sidebar` |
| `i` | `SlideMark::item` |
| `reason` | `SmartRecommendation` |
| `menu_label` | `SplitButton` |
| `number` | `StepMark` |
| `label`, `decrement_label`, `increment_label` | `Stepper` |
| `tabs`, `label` | `TabNav` |
| `placeholder`, `label` | `Textarea` |
| `thinking_label` | `ThinkingState` |
| `tips` | `TipsPanel` |
| `label`, `items` | `ToggleGroup` |
| `placeholder`, `label`, `remove_label` | `TokenField` |
| `label`, `items`, `more_label` | `Toolbar` |
| `close_label`, `back_label` | `TrayHost::open` |
| `levels`, `label` | `VoiceBubble` |
| `pages`, `finish` | `Walkthrough` |
| `label`, `steps`, `back_label`, `next_label`, `finish_label` | `WizardStepper` |
| `placeholder`, `style` | `entry_words` |
| `entries` | `menu_rows` |
| `look` | `select_list` |
| `mid` | `tree_guide` |

### Desktop: fields

| Now functions | Of |
|---|---|
| `label` | `CalendarPreset` |
| `label` | `ItemAction` |
| `label` | `NoticeAction` |
| `title`, `description` | `ToastSpec` |

### Mobile: arguments

| Now functions | Of |
|---|---|
| `label` | `AttachmentStrip`, `Checkbox`, `ChipRow`, `ChipWrap`, `ContextMenuTrigger`, `Gauge`, `IconButton`, `IconGroup`, `IndexBar`, `InlineCameraCard`, `MediaStrip`, `MonthBars`, `NumberPad`, `OTPField`, `PollDraftCard`, `PopUpButton`, `ProgressBar`, `ProgressRing`, `PromoStage`, `PullToRefresh`, `RatingIndicator`, `ReorderList`, `SkeletonCard`, `SkeletonGroup`, `SketchDrawer`, `SketchPad`, `Slider`, `Spinner`, `StatStrip`, `StopDisc`, `StoryStrip`, `VoiceBubble`, `Waterfall`, `WellGroup`, `PopoverHost::show`, `said_group`, `sketch_pane` |
| `words` | `AvatarStack`, `ColorPicker`, `DateSheet`, `DateWheelDrawer`, `FilterBar`, `InspectorCard`, `LineItem`, `MarkdownView`, `MediaPickerField`, `MoodPad`, `MoodSheet`, `OptionFormCard`, `SelectSheet`, `SendLaterPill`, `TimeSheet`, `TimeSpanGroup`, `TimeSpanSheets`, `TransactionRow`, `AgendaPeople::new`, `date_wheel_pane` |
| `placeholder`, `label` | `PasswordField`, `SearchField`, `TextArea`, `TextField`, `TokenField` |
| `speech` | `BranchList`, `Timeline`, `TimelineStep` |
| `placeholder` | `Composer`, `QuestionCard`, `AlertField::new` |
| `actions` | `FAB`, `MessageActions`, `EditMenuHost::show` |
| `items` | `TabBar`, `MenuHost::show`, `StackedMenuHost::open` |
| `words`, `edit_label`, `label` | `ChangeSummary`, `SummarySection` |
| `options`, `label` | `ChoiceTiles`, `RangeBar` |
| `title` | `ColorPickerHost::show`, `OptionFormHost::show` |
| `said` | `DrawerPane::new`, `TrayStep::new` |
| `meta` | `MarkdownEditorScreen`, `MarkdownToolbar` |
| `actions`, `more`, `label` | `ActionStrip` |
| `placeholder`, `modes`, `label` | `AgentComposer` |
| `title`, `message`, `actions` | `AlertHost::show` |
| `prefix`, `placeholder`, `label` | `AmountDisplay` |
| `units`, `unit_label`, `placeholder` | `AmountField` |
| `units`, `words`, `placeholder` | `AmountPair` |
| `label`, `title` | `ColorWell` |
| `photos`, `words`, `grid_words` | `ComposerAttachFlow` |
| `items`, `title` | `ComposerPluginPopover` |
| `title`, `message`, `actions`, `cancel_label` | `DialogHost::show` |
| `points` | `FeaturePromo` |
| `photos`, `words` | `InlinePhotoGrid` |
| `sets`, `words` | `KeyboardAccessory` |
| `people`, `words` | `MarkdownEditorHost::new` |
| `label`, `metrics` | `MetricSelector` |
| `tabs` | `MobileShell` |
| `questions` | `QuestionHost::ask` |
| `label`, `low_label`, `high_label` | `RangeSlider` |
| `frequent`, `emojis`, `words` | `ReactionPicker` |
| `plugins`, `photos`, `later_words` | `RichComposer` |
| `scopes`, `label` | `ScopeBar` |
| `labels`, `label` | `Segmented` |
| `quick`, `actions` | `ShareSheet` |
| `label`, `decrement_label`, `increment_label` | `Stepper` |
| `leading`, `trailing` | `SwipeRow` |
| `tabs`, `label` | `SwipeTabs` |
| `text`, `detail` | `ToastHost::show` |
| `leading`, `trailing`, `more`, `label` | `Toolbar` |
| `text` | `Tooltip` |
| `answers` | `TrayPane` |

## Since this page

A change to a public name adds its row here, in the pull request that makes it.

| Before | After |
|---|---|
| `select_scroll_for(r, at, view_h, total)` | the same, and `cap`, the room an arrow takes at the list's end; `select_page` is where Page Up and Page Down go |
| Mobile `Label` with `wrap=true, wrap_by=wide` | `lines_by=fn() { if wide() { Lines::Wrap } else { Lines::One } }` (use `Lines::Max(n)` in place of `Lines::Wrap` for a limit of `n` lines) |
| `desktop_icon_pack::InvarCache`, `invar_draw`, `invar_cut`, `invar_pen`, `invar_strike` and the other `invar_*` | the same of the package `invar_icons` |
| `MobileIcons::Pack` as what a mobile look draws unless told | `MobileIcons::invar()`; an app that wants Lucide, or a pack of its own in that slot, says `icons: MobileIcons::Pack` |
| `mobile_ui::DocGlyph(name)`, `doc_mark_shapes` | `Glyph(name)`: the document's marks are in the icon set |
| `mobile_ui::glyph_line_offset(name, size)` | the same, and `style`, whose drawing it is |
| `mobile_ui::Priority::lit`, `priority_shapes` (both libraries) | `PriorityIcon`; on the desktop `Priority::icon` names its glyph |
| `mark_stroke`, `mark_dot_r`, `status_tick`, `status_tick_w`, `status_cross`, `status_triage_*`, `priority_bar_*`, `priority_bang_*`, `priority_dash_*`, `priority_urgent_*`, `priority_bars`, `priority_inset`, `priority_none_share`, `priority_off_share` | nothing: these marks are glyphs of the icon set |
| `mobile_ui::Button` | the same, and `turned`, the glyph its own turns into, so its words stand clear of either |
| Icons that move in a component as they are pressed, chosen or change their state (both libraries) | they are still, their other state there at once; `desktop_tokens::provide_icon_motion(root)` or `mobile_tokens::provide_icon_motion(root)` has them move as before. A spinner runs either way |
| `share` on a phone | the same name, drawn as a box with an arrow up out of it (`share-up` in the set); on the desktop it stays three joined dots |
| Mobile `MdSpan` literals | Add `strike: false` for ordinary text. The reader sets `strike` for `~~deleted~~`. |
| `lines_in(area, l, …)`, a scroller of its own | a column in the page, as tall as its lines: put it in the scroller; `chosen_shown=true` to bring the chosen line in sight, `wide=` how much wider its lines are drawn than laid out |
| `LineColumn::brings(i, glides=, room=)` | `brings(i, glides=)`: the room is the page's |
| `lines_past(m)` | none: how far a way goes past its end is worked out in the act |
| A mobile overlay could still report open after its page was removed during dismissal | `is_open()` (`is_up()` for the attachment flow) returns `false` as soon as the outgoing layer is released, and any close callback runs once |
| `tree_view_rows(nodes, open, chosen)`, `TreeRow` | none: `TreeView` keeps its rows itself |
| `IconGesture::Lean`, `Float`, `Drive`, `Rock(…)`, `Sway`, `Rattle`, `Beat`, `Swell(k)`: the whole drawing goes | how it is held, and beside that who moves it (`IconDrive`): `Carry(drive, x, y, roll)`, `Rock(drive, most)`, `Swell(drive, k)` |
| `IconGesture::Nudge`, `Slide`, `Gape`, `Press`, `Scan`, `Shake`: a part goes along its rail | `Go(drive, x, y)`: `Sign`, `Hand`, `Weight`, `Button`, `Beam`, `Rubs`, in that order |
| `IconGesture::Lid`, `Dangle`, `Tap`, `Strike`, `Sweep`, `Round`: a part turns about its hinge | `Hinge(drive, degrees)`: `Motor`, `Hook(ms)`, `Stick(k)`, `Blow(k)`, `Hook(ms)`, `Axle`, in that order |
| `IconGesture::Apart`, `Pass`, `Banks`; `Widen`; `Breathe`, `Pulse(k)`; `Flap`, `Open(degrees)`; `Fold(k)` | `Pair(drive, x, y, first)`; `Stretch(drive, x, y)`; `Pulse(drive, k)`; `Open(drive, from, to, lean)`; `Fold(drive, wide, tall)` |
| `IconGesture::Emit`, `Spray`, `Flow(x, y)` | `Wave` for what sends; `Flow(law, k)` for what falls, rises or blows, by its law (`IconLaw`) |
| `IconGesture::Turn(degrees)`; `Slosh`; `Rotor`; `Twinkle`; `Write(k)` | `Turn` is a coin that goes once round, and what turned from side to side is `Open(drive, from, to, lean)`; `Slosh(k)`, how far its walls lean out; `Rotor(degrees)`; `Twinkle(k)`, how much smaller; `Write(k, least)`, what is left of a row |
| `icon_bolt`, each pair a time and how much is seen by then | each pair the time from which and the time to which the mark is gone |
| `icon_go`, `icon_quick`, `icon_shut`, `icon_rattle`, `icon_roll`, `icon_tap`, `icon_no`, `icon_blow`, `icon_thump`, `icon_scan`, `icon_push`, `icon_breath`, `icon_swell`, `icon_gesture_rattle` | `IconDrive::at(ms)` of the one that moves it |
| `icon_yield(name, back)` | `icon_yield(back)` |
| `invar_icons::invar_rotation(id, part)` | none: a part is drawn at the angle it stands at |
| `desktop_tokens::icon_busy_hinge` | removed; `status-busy` turns through `ui::cycle_spin(..., in_box=true)` about the icon box center |
| `desktop_ui::menu_dot`, `desktop_tokens::menu_dot_d` | none: a `MenuRadio` row without `lead` now draws a `check` glyph (matching `MenuCheck` and `MenuRadio` with `lead`) |
| `desktop_tokens::IconVariant::{ corner: …, stroke: …, fill: … }` written out | it has a `stance` too: say it from its default, `{ ..desktop_tokens::IconVariant::default(), corner: … }` |
| a `match` over `desktop_tokens::IconCorner`, `IconFill` or `MotionFeel` with no arm for the rest | new are `C1`, `C2`, `C3`; `Toned`; `Brisk` |
| `mobile_tokens::MobileIcons::Invar(corner, stroke)` | `Invar(variant)`, an `IconVariant`: `{ ..mobile_tokens::IconVariant::default(), corner: …, stroke: … }`, or a whole manner at once, `with_icon_manner(mobile_tokens::IconManner::Soft)` |
| a `match` over `mobile_tokens::IconCorner` with no arm for the rest | new are `CutSmall`, `CutMedium`, `CutLarge` |
| `invar_icons::invar_draw(id, scale, ink, width, optical, part, radius, sharp, solid)` | `invar_draw(id, scale, ink, width, look, optical=…, part=…)`: the last three are one `InvarLook`, `InvarLook::of(radius, hard=sharp, solid=…)` |
| `invar_icons::invar_sharp(shapes)` | `invar_finish(shapes, size, look)`, which also leans what leans |
| Mobile `Glyph(filled=, optical=true)` of `play` or `send`, centred as its lines whichever of the two it showed | centred as the one it shows: the solid triangle and the solid plane 1.5 of 24 units farther on. A `dx` of your own for it goes |
| a mobile glyph's shapes on a node of your own, `.shapes(glyph_shapes_here(…)).tint(view::Live::By(ink))` | `glyph_inked(v, fn() { own.eval() }, ink)`, `own` being `glyph_shapes_here(…)`: a tint is one colour for all a node draws, and fills in the paler body of a look in two tones |
| `mobile_ui::glyph_clear(name, size, weight)` | the same, and `style`, the library that draws it (`mobile_tokens::icon_style(v)`) |
| `desktop_tokens::icon_flame`, the walk of a flame that swelled | `icon_licked(ms, high, beside, tall, far)`: where a point of a flame is, by how high it is in it |
| a `match` over `desktop_tokens::IconGesture` or `IconEdge` with no arm for the rest | new are `IconGesture::Swivel(face)`, what is round about an upright axle and goes half round it, and `IconEdge::Beside(reach)`, behind the body it goes round |
| a `match` over `desktop_tokens::IconGesture` with no arm for the rest | new are `Sway(drive, most, twist)` and `Flutter(most)`, what is held by one end or edge and bends; `Ride(way)`, what rolls on wheels; `Keys(degrees)`, what is played with two thumbs; `Press(law, far, x, y, degrees)`, a head under a finger and what it lets out; `Rattle(degrees)`; `Shine(degrees)`. The `Sway`, `Rattle` and `Press` of old are other gestures, told above |
| `desktop_tokens::IconBody::{ … }` written out | it has a `lean` and a `turn` too: `icon_body_of(lean=, turn=)` |
| `desktop_tokens::IconGesture::Press(law, far, x, y, degrees)` | `Press(Button, law, far, x, y, degrees)`: who works the last part is said first, so a pot that a hand tips (`Motor`) is one too |
| a `match` over `desktop_tokens::IconGesture` with no arm for the rest | new are `Trail(drive, x, y, degrees, ms)`, a thing that goes and has a part that hangs loose, and `Roll(degrees)`, a ball that rolls away |
| a `match` over `desktop_tokens::IconGesture` with no arm for the rest | new is `Dangle(degrees)`, what is worn on a head and has a weight on its soft tail |
| `desktop_tokens::IconReed`'s `foot`, `way` and `long` | `strand.foot`, `strand.way` and `strand.long`; how it lies at rest is `IconTrack`'s `strand` |
| a `match` over `desktop_tokens::IconGesture`, `IconDrive` or `IconEdge` with no arm for the rest | new are `Launch(face, lean)`, what flies on its fire and rolls about its own length, `Wield(drive, lean, hilt)`, what a hand rolls so, the drive `Flick`, a wrist that does it once, and `IconEdge::Past(far)`, round a body that bulges everywhere |
| `invar_icons::invar_new()` | gone, with the days in the list of the set: an icon is found in its category (`invar_group_of`) and by its words (`invar_words`) |
| Desktop `Dialog`, `Sheet`, `ShareDialog` and `Drawer` gave the first focus to their close button | the first control of what they hold has it, where that is in sight as they open; else their first answer as given (`Cancel` before `Delete`); with neither, the close button as before. A test that presses `Tab` a counted number of times after opening one counts anew |
| Desktop `Item` in a `Section` or a `WellGroup` stood 8pt in from the well's side | 12pt in, on the line of the section's title and of a `WellRow`: a drawing of a page with such rows is taken anew |
| Desktop `Field`: a `label` or an `error` too long for its line was cut | it goes on to the next line, and the page under it moves down |
| `StatStrip` (phone): a label too long for its place was cut | up to two lines |
| A phone page in a browser that says nothing of its safe area began at the window's very top | it begins `platform_top_least` under it (`safe_top`); on iOS, Android and in a test nothing turns |
| `desktop_ui::Field(field=…)` | gone: a press on the label reaches whatever control the field holds, a switch and a select too. `python3 scripts/upgrade.py APP --out field` takes it out |
| Desktop: a control in a `Field` was told its `label` again, and a `Field` was read out as a group round it | the control is named by its field, and read with the `description` or the `error` after its name; `label` may go (`Input`, `Select`, `Switch`, `Slider` and every other), and one that is still said wins. The group is said only where no control in it is called by its label. A test that looks for `Group "Name"` looks for the control, one asked for (`required`) called `Name, required`; what is wrong is an `Alert`, not a `Group` |
| Desktop `Field` in a `Section` or a `WellGroup` stood as in a form, its label over the control | a row of that group, words at the start and control at the end; in a `Form` inside it, as that form lays its fields |
| Desktop: a text field put straight in a row was as wide as the whole row and pushed what stood beside it out (a `SearchField` took what the rest left), a slider was nothing wide | its own width (256, 128 for a figure, 120 at least for a select), giving way where the row has no room for it: one that is to fill its bar says `.grow(1.0)`; a `.width(…)` said on what it returns stands as before. In a column nothing turns |
| Desktop: `Field`s side by side in a row were each as wide as the whole row, or as their words | they share it: a text field takes what there is, a `Select` or a `Switch` is as wide as itself, and with too little room the widest give way first |
| Desktop `Segmented`, `ToggleGroup`, `ButtonGroup`, `SplitButton` in a row too narrow for them ran on past it | their words are cut |
| Desktop `Form(disabled=)` turned off the `Field`s in it alone | every control between its head and its foot, a bare `Checkbox` or `Button` too; a press of your own making there (`headless::button`) asks itself |
| Desktop `Form(on_submit=)` was told on `⌘Return`, and on Return in a one-line field, wrong fields or not | told once no field refuses its value: a `Field(required=true)` with nothing in it, or a `Field(validate=)` that says what is wrong with it, stops it, says so under itself, and the first has the keys. An `error=` is drawn as before and stops nothing: move what you check yourself into `validate=`, and the signal that said it was tried goes |
| Desktop: Return in a `Form` or a dialog did nothing but in a one-line field | where nothing in it has a use for Return, it presses the button that sends it: a `Form`'s `Button` with no `on_press`, a dialog's, a sheet's or a drawer's first `Primary` answer (never a `Destructive` one). On a check box or a radio too: Space is what ticks one |
| Desktop `Dialog`, `Sheet`, `Drawer`, `MorphTray`: the main answer ran its `on_press` whatever the `Field`s it held said | they are checked first, as a `Form`'s are; with one refused the answer is not run and the surface stays up. `closes=` is asked after `on_press` |
| Desktop `WizardStepper`: `Next` went on whatever the `Field`s of its step said | they are checked first, as a `Form`'s are, then `validate`; Return in the step is a press on `Next` |
| Desktop `Checkbox`, `RadioGroup` and their groups were drawn as ever in a `Field` with an `error` | the marks not chosen take the danger edge |
| Desktop `Item(disabled=)` with no `on_press`, or with `actions`: a button at its end (`trailing`) could still be pressed | off with the row, no press and no focus |
| Desktop `Item` with no `on_press` and no `actions` in a `Section` or a `WellGroup` was lit under the pointer | it is not |
| Desktop `Item(value=)` was read out and not drawn | drawn at the row's end, before its chevron; with a `trailing` of your own, read out alone, as before |
| Desktop `Table` in a `Section` or a `WellGroup` stood its words 12pt in from the group's side by its own cells, its rules edge to edge | on the line of the group's rows, its rules as theirs |
| Desktop `InputGroup(start=[InputAddon::Text(…)])`: a gap between `https://` and what is typed | none: one address. A word that stands apart brings its own space (`InputAddon::Text(fn() { "To " })`), or is a `Unit` |
| Desktop `ModelPicker` was read out by one name, "Model, Swift 2" | called "Model", its value "Swift 2": a test finds it by `label="Model"` |
| Desktop `Table`: a row was exactly as tall as its density says, two lines or a control in a cell running onto its rules | as tall as that at least, and as what it holds asks with 8pt over and under it (4 in `TableDensity::Compact`); on a page's column with 12, in a `Section` or a `WellGroup` with the room every row there keeps, where the line between two rows has a point of its own (elsewhere it lies in the first of the row under it, as it did) |
| Desktop `Item` in a `TableCell` stood in from the cell's sides again, a line of its own over it | its lead and its words alone, on the cell's lines |
| Desktop `Item` of two lines in a `Section` or a `WellGroup` kept 6pt over and under its words | 8pt, as a `WellRow` there |
| Desktop `Item` in a `Section` or a `WellGroup` too narrow for both kept what ends it beside its words, cut to a letter or two | what ends it goes under its words, as a `Field`'s control does there |
| `desktop_ui::SeparatedGroup`, `separated_over` | none: every row of a `Section` or a `WellGroup` draws the line under itself and the group cuts the last one's off, so rows may come, go and change places. What is no row of the library's goes in a `WellRow` each; between other things a `Separator` of your own |
| Desktop `WellGroup` gave its `children` the grey well itself | the box of the rows in it: what moves, sizes or fades the well is said of the node it returns |
| `desktop_ui::FormWords::{ … }` written out | it has `missing`, `picture_choose` and `picture_refused` too: say it from a language's own, `{ ..desktop_ui::FormWords::en(), … }` |
| `desktop_tokens::well_row_h` | none: a row of a well is as tall as what it holds with `well_row_drop` over and under it, a switch's target (`hit`) at the least |
| `desktop_ui::row_side_ctx`, `row_lane_ctx`, `lane_box_x`, `lane_pad`, `desktop_tokens::row_lane_wash_inset`, `row_lane_box_x`, `row_lane_pad` | none: what holds rows says how far in they stand |
| Desktop: rows of a `Section` or a `WellGroup` shared a point with the line between them | the line has a point of its own, the last row is as tall as the rest, and in a `WellGroup` a row of words alone is as tall as one with a switch at its end: 41 from one row to the next, 36 before. What stands under such a group moves down |
| Desktop `Accordion`, `Collapsible` and `DisclosureGroup` in a `Section` or a `WellGroup` were a card in it, or bare heads of their own height | rows of that group, their lines its lines |
| Desktop `Dialog`, `Sheet`, `Drawer` and `Popover`: what they hold stood one straight on the other | 16pt apart, as a `Form`'s fields; a `gap(…)` you say on the box you are given stands as before, spacers of your own between them go |
| Desktop: two controls in one `Field` (a slider and its figure's own box) touched | 8pt apart |
| Desktop `WellRow` with one thing in it: that as wide as its own words, nothing where it has none (a tree, a skeleton) | as wide as the row. Two and more stand side by side as before |
| `desktop_ui::one_of_item(space_only=)` | gone: a radio is always chosen by Space, and Return sends the form round it |
| `desktop_tokens::skeleton_row_h`, `skeleton_cell_gap`; `skeleton_card_pad`, `skeleton_card_gap` | `TableDensity::row_h` and `table_cell_side`; `card_pad` and `card_gap`: a placeholder stands in the rows of a `Table` and the room of a `Card` |
| `SkeletonCircle()` `40` across, and the face of a `SkeletonCard` | `32`, an avatar of size `M`; `d=` what it stands for where that is another size |
| `desktop_tokens::filter_menu_foot_pad` | none: the head and the foot of a `FilterMenu` stand as far in as its rows' marks, `filter_menu_inset` and `filter_menu_row_pad` |
| a `Breadcrumb` pulled back by `crumb_pad_x` to the line of what is over it | the `Breadcrumb` alone: it starts and ends with its words on the edges of what holds it |
| A `ChartLegend` put by hand under a `BarChart`, a `LineChart` or an `AreaChart` of more than one series | none: the chart names its series itself, under its plot and on top of its `height`; where something else names them, say `legend=false` |
| A margin of your own round a chart on axes, taking back the 12 pt it kept round its plot | none: its lines end on its box's own edge, and start and stand there where no names do, a point's mark and the keys' ring past it in the room any control's ring is left (`focus_ring_room`); one with no names has a plot 11 pt taller for the same `height` |
| `mobile_ui::AvatarStack`, and `avatar_stack_width`, with the `2` of ring round its faces | as large as the faces, `4` less each way, the rings hanging out of it: a stack drawn `2` out by hand to stand on its column is drawn so no more |
| `mobile_ui::SkeletonLine` as tall as its bar, `skeleton_line_gap` `8` between two of them | as tall as the line its words take (`style=`, Subheadline unless said), the bar in the middle of it: no gap between lines of one text, `skeleton_title_gap` `2` between a title's and the one under it |
| What two people write in a mobile conversation, as `MessageSide::Mine` and `Theirs` | `Outgoing` and `Incoming`: a bubble each, sent on the accent, received in grey, as a `VoiceBubble`'s are. `Mine` and `Theirs` are a talk with an assistant, drawn as before; a `match` on a `MessageSide` takes the two more |
| `desktop_tokens::change_arrow_down`, the quarter turn of a `ChangeSummary`'s arrow | none: where its two sides stand one over the other the arrow is the icon set's own `arrow-down` |
| `quote` of a `desktop_ui::ReviewThread`, drawn as it was typed | a line of Markdown, as a screen reader heard it already: code in it goes in backticks, a `*`, `_` or `[` that is a letter of it after a backslash |
| `mobile_tokens::md_editor_title_weight`; `mobile_tokens::md_heading_style`, `#` as large as a page's title | none: a note's title is `md_editor_title_style`, the Large Title in the weight its look sets it in; a heading is a step smaller than it was, `#` Title 1 to `####` Headline |
| `desktop_tokens::makes_way_for` and `mobile_tokens::makes_way_for` | none: both libraries go by a reshape of their own (`m_reshape.pion`). An app that makes way in a column of its own says `motion::moves_for`, its spring by `spec_of=` |
| `desktop_ui::CardMorph::goes_wide(by)`; a card in a page that went from height to height by a `CardMorph` of its own | none: a card in a page goes by `reshape_turns(card, by, spec=, closes=)`, which moves what stands round it with it; a `CardMorph` is a floating card's |
| `desktop_ui::JoinedGroup::enlist(v, edged=, capped=)` | `enlist(v, edged=, plain=)`: an outlined part is a key cap unless it is `plain`, with no ground of its own at rest |
| a `match` over `mobile_ui::MdBlock` with no arm for the rest | new is `Table(head, aligns, rows)`, what a table came as a paragraph of before; `aligns` and each row are as long as `head` |
| `desktop_ui::MdBlock::MdTable(head, aligns, rows)`, whose `aligns` and rows were as long as each was written | each as long as `head`: what a row lacks is an empty cell, what it has past it is left out. A `\|` in inline code is a bar, its backslash gone |
| a table's rule with a colon among its dashes (`\|--:--\|`), read as a table by both libraries' `MarkdownView` | no table: a colon stands before a cell's dashes or after them. The last line of a text may still be a rule being written (`\|---\|:`), and is one |
| `mobile_ui::MenuItem::{ … }` written out | it has a `disabled` too: `MenuItem::new(…, disabled=)`, with the rest as they were |
| the end of a two-line `mobile_ui` row (`Row`, `ListRow`, `RadioRow`, `CheckRow`, a well's), and a status, a choice's circle or a `ListRow`'s own `leading` before it, on its title's line | on the middle of both lines, as iOS centres a cell's image and accessory. What is read with the title (a chat's time): `ListRow(…, trailing_on_title=true)`, its lead then on the title's line with it. A nudge of your own that centred either goes |
| `mobile_ui::DialogHost::show(…)`, which gave nothing | it gives whether it was asked (`false`: one is up already). `let _ = host.show(…)` where the compiler asks for `Unit`: as the last of a closure given a name first (`let ask = fn() { host.show(…) }`), of an `if` with an `else`, or of an arm of a `match`. A closure written where it is passed, a line of its own and the end of a `-> Unit` function build as they did |
| `mobile_ui::Checkbox(label=fn() { "Design review" }, …)`, which said its words to a screen reader and drew none | say which is meant: `label=CheckboxLabel::Shown(fn() { "Design review" })` draws them beside the circle (take away the words you drew beside it yourself), `label=CheckboxLabel::SaidOnly(fn() { "Design review" })` is as it was, for a row that draws them itself |
| a press on the place on screen in a `mobile_ui::SystemChrome`, told to its `on_select` | not told there where there is a `MobileShell`: it does what a press on the tab on screen does in the shell's own bar, a pushed page taken back, else the page to its top. Pages pushed by anything but a `NavStack` say how to go back with `shell_takes_reselect(v, pop)`, which is now heard round the shell too |
| a `mobile_ui::NavStack` in a tab of a `MobileShell`, left as it was by a press on the tab on screen unless the app said `shell_takes_reselect` for it | goes back to its first page by itself; a `shell_takes_reselect` of your own that did so for it goes |
| an app's `pion.toml` with no word of packages that bring C code | `[native]` with `allow_deps = ["halt", "host", "hostapi"]`, and those the compiler goes on to name (`film` for pictures, `host_web` for the web): only the list at the root of the build is read |
| a Pion before `b50e8585`, and C calls or raw pointers of the app's own outside `unsafe` | Pion `b50e8585`, `unsafe { … }` round each such call; the rest is in Invar's `docs/upgrade/pion-b50e8585.md` |
| `mobile_ui::CommonWords::{ … }` written out in full | it has `refresh` ("Refresh") and `something_new` ("New", what a dot on a glyph, a tab or a row is read out as) too: say them, or start from `{ ..CommonWords::en(), … }` |
| Phone: a dot (`BadgeKind::Dot`, `IconButton(badge=)`) was seen and not told | read out after the name of what carries it: a test that reads a tab with a dot as `Tab "Inbox"` with no value finds `New` there |
| `mobile_ui::Gauge` and `gauge_said` wrote a value between `-1` and `0` without its minus (`0.5` for `-0.5`) | with it |
| `mobile_ui::Spinner()` with no `label` was silent | read out as "Loading": `label=fn() { "" }` on one whose holder says what works. A `Button(loading=)` and a `SlideAction(pending=)` say so themselves |
| `mobile_ui::Title` and `EmptyState`'s title were read as words | as headings: a test that finds one as `Text` finds `Heading`. A figure set as large (`tabular=true`) and a title on a button stay words |
| Phone: what an app draws in a pressed row (`ListRow`, `WellRow`, `LeadingCheckRow`, a `Custom` end of `Row` or `RadioRow`), a branch's `StatusAction` or `Custom` end and a summary row's Copy stood in a button: a screen reader on an iPhone came to none of them | they stand beside what tells the row, which has its keys too: found, read and pressed by themselves. A card of your own that is pressed whole and holds a control says so, `Pressable(holds=true)`, and hides the words it tells itself (`.hides(…)`) |
| `ask_focus()`, `focused()` or `says_over(…)` on what such a row, or a card that says `holds=true`, gives back | the same on `mobile_ui::pressable_stop(row)`: what is laid over it has its keys and is what is read out. On any other target it is the target itself |
| A `mobile_ui::Avatar`'s letters were read out where nothing round it spoke for it | they are read by nobody: the name beside it, or what presses it, says who it is. A `SubChat` led by faces says who they are |
| `mobile_audit::told_faults` and `page_faults` passed a control that stands in a button, a picture, a slider or a toast | they name it: on an iPhone nobody comes to it. Say `Pressable(holds=true)` of a card pressed whole, or lay the control over what it stood in |
| A pressed `BranchItem` was read twice, as a `ListItem` and as a `Button` | as the button alone, where it stands ("2 of 3") in its description |
| `Status` was all of a phone's toast, named by its first line | its words alone, both lines, its action beside them: a test that measures the toast finds its box round them |
| `mobile_audit::told_lines` and `told_twice` left out words that stand by themselves, which a screen reader reads too | with them, as `Text`. A day's number in its cell, a weekday's letter, a colour's figures, the names drawn beside a stack of faces are read no second time |
| A `SnapCarousel` (`ValueCarousel`) was one `Slider` with every card in it: on an iPhone a screen reader came to no button of theirs and heard none of their words | that `Slider` is a stop of its own before the cards, laid over them with the finger left to them, and each card is read and pressed by itself. The card the keys come into is chosen: `on_select` is told |
| `mobile_ui::media_picker_item_said` | none: a `MediaPickerField`'s picture is called by its label alone, how far it is ("Uploading 65%") its value, a `Button` where it opens and an `Image` where it does not, or not yet, instead of a `Group` round it. With `on_move` its value has its place ("2 of 3") too, and the arrows, Home, End and a screen reader's step put it at another, `on_move` told as of a drop |
| `desktop_ui::chart_value_at(s, i)`, `0` where the series has no number there | no number (`NaN`), as a figure draws it: ask `v == v` before it is added up |
| `desktop_ui::chart_point_name_indices(n, most)`, the first and the last always among them | the last always, the rest counted back from it one even step apart; the names under a line's points and in bars too narrow for theirs go by it |
| `mobile_tokens::branch_turn` | `mobile_tokens::disclosure_turn`: the chevron of a `BranchList` turns as a `DisclosureGroup`'s does |
| `mobile_tokens::acc_dx`, the `dx` of a `mobile_ui::AccessoryLook` | none: a chevron that turns ends with its ink too, as every mark does. In a `DisclosureGroup`, a `BranchList` and a `StackedMenu` it stands `5` further out than it did, `3` pointing down; a nudge of your own that put it on their line goes |
| `mobile_tokens::foot_of(v)`, where a page with nothing on its foot kept as much clear under its last row | `mobile_tokens::page_foot_of(v)`, as much as before. `foot_of` is now where what floats at the foot stands (a button, a composer, a toolbar): 16 higher than it was where the system draws the app's tabs across the foot (`SystemChrome`), and `mobile_ui::shell_foot` with it; the same everywhere else. The compiler says nothing of either |
| `mobile_ui::SnapCarousel(…)` with no `align`, its cards in the middle however wide it is | in the middle on a phone alone; in a carousel wider than 440 the first card starts at the page's text line, 20 from the side, with the next after it (`mobile_ui::snap_carousel_align`). `align=SnapAlign::SnapCenter` keeps them in the middle. The compiler says nothing of it |
| `mobile_tokens::top_start(v, …)`, and `mobile_ui::nav_bar_room(v)`, on a device whose system draws the app's bars down a side (`SystemChrome`), where nothing but the window's corner kept a page from its top | a page starts no nearer the window's top than `mobile_tokens::page_top_least`, `20`, as under the lowest status bar: titles, a bar's row and the page under them stand lower there. `least=0.0` is as it was. The same where a status bar is across the top. The compiler says nothing of it |
| Phone: a page's title (`NavBar`, `NavPage`, `MobileShell`) was read out as plain words | as a `Heading`, and of a large title's two the one in sight alone: a test that looks for `Text "Settings"` looks for the heading |
| Phone: a finger on a field's name, on its sign or beside its words (`TextField`, `TextArea`, `PasswordField`, `SearchField`, `TokenField`, the card of an `AgentComposer` or a `ComposerCard`, a poll's choice, a question's own line) was on nothing | it is on the field, a button in it keeping its own. A press of your own round one, there to do that, goes |
| Desktop: a `DataTable` column with no `compare` of its own stood in the order of the letters' codes: "Lens 10" before "Lens 9", "Zoom" before "apple" | in the order names are read in (`desktop_ui::sorted_by_name`): a number by its worth, letters' case aside. A `compare` you gave stands |
| The searches of both libraries (`desktop_ui::{combobox_filter, prompts_matching, composer_plugins_matching}`, `mobile_ui::{select_filter, filter_matches, plugins_matching, reaction_matches}`) found what held the words typed as one piece, the case of a to z aside | what holds each word typed, in any place, the case of every language's letters aside (`search_for`, in both) |
| `desktop_tokens::dialog_foot_pad_y`, and the hairline across a dialog's, a sheet's and a drawer's card over its answers | none: the answers stand under what they answer, `dialog_foot_gap` below it, as far in from the card's foot as from its side (`dialog_pad`, `sheet_pad`). What stands over a drawer's answers is `desktop_tokens::drawer_foot_over` |
| A phone page on its side ran under the camera | what a `Screen` holds stands clear of what the system has at its sides (`safe_left`, `safe_right`), the canvas goes on under it: room an app made there itself comes out again. A page that fills the window with no `Screen` round it says `system_frame`. Held upright, and in a test that says no bars, nothing turns |
| Phone: a row of two lines whose value had gone under its words was 22 taller than its words ask for, its face over their first line | as tall as any row of two lines |
| Phone: beside words that took more lines than two, a row's face (`Leading::Avatar`, `ListRow(lead_centred=true)`) stood on the first of them, higher than the words and than the faces of the rows round it | where it stands beside two lines, its top with the words' |
| Phone: at a larger size of words a field drew its own larger than a label of the same style | the same (on the system's curve, larger words grown less) |
| Phone: the floating tab bar of a wide window reached from side to side | a phone's width (`sheet_most_w`) in the middle, from 470 wide (`tabbar_fit`); a docked one spans the foot as before |
| Phone: `MessageActions` stood with the first disc on the text column, its glyph 8 further in, right under what came before it | the first glyph on the column, under the first letter, and `message_para_gap` (12) under the words: take away the room a page puts there |
| Phone: `NavPage(on_back=…)` beside the stack's first page showed a Back that led to an empty pane | none there, as `NavBar(back=…)` has it; a test that presses it goes to the row that opened the page. Buttons at the bar's end said by `actions=` (`BarAction`) in place of drawn by `trailing=` are the system's where it draws the bars; a page that draws `leading` or `trailing` itself keeps its Back in sight |
| A phone page on its side, with no status bar over it, began at the window's very top | it begins `platform_top_least` under it (`safe_top`), as in a browser; a tablet's window and a test that says no size of a phone's on its side are as before |
| Phone: `WindowedList(empty=…)` taller than the room under the head (a small phone's keyboard up, larger words) lay over the head | it begins under the head and scrolls with it |
| Phone: `TextField(style=.InRow, label=…)` in a narrow well cut its label shorter once something was typed | the label stands as it is; the clear button takes its room of what is typed, which has 92 at least beside a long label (88 on Android) |
| Desktop: the title of a `Dialog`, an `AlertDialog`, a `ShareDialog` was cut at the end of its line | it goes on under it, on as many lines as it takes |
| Desktop: a `Form`'s foot said "1 field needs attention" of one field alone, and ⌘↩ whatever it held | the count from two fields on (one says so itself, under it); the keys only while a field in it keeps Return for a new line (`Textarea`) |
| Desktop: a chart of nothing but noughts was drawn from −1 to 1 | from 0 to 1 |
| A notice with an action in it ("Undo") stayed no longer than one without: 4 s on a desktop (`SonnerHost::show`), 2.4 s on a phone (`ToastHost::show`) | 8 s (`desktop_tokens::toast_act_ms`) and 5 s (`mobile_tokens::toast_act_ms`); one without as before; `ms=` says another time |
| Phone: a tab bar whose tabs' names are drawn (`tab_labels`, `TabBar(labels=true)`) cut what had not the room | a name is never cut: the bar comes nearer the screen's sides, then the names are set smaller together, 12 at the least, and where one would be cut even so there is none |
| Desktop: what is drawn as a glyph alone (an `IconButton`, a `Toggle`, a `Segmented` or a `Toolbar`'s item with no words, a dialog's ×, a calendar's arrows) said its name to a screen reader only | its name comes in a tip as the pointer rests on it or the keys come to it. A `Tooltip` round one that says no more than the name may go; one that says more, or its keys, speaks for it, and `disabled=fn() { true }` on that is no tip at all. A test in which the pointer rests on one, or the focus comes to it, meets the tip: Escape closes it first |
| `mobile_ui::nav_bar_room(v)`, and the `room` a `NavBar` tells, under an inline title whose buttons the system holds (`SystemChrome`): the row and 24 under it | 12 under the title itself, its subtitle with it (`23` less with a title alone, `15` with a subtitle at the usual type size), which moves as a subtitle comes and goes; in the first of two panes as it was. A distance of your own worked out from the row (`bar_h`) under such a bar goes by `nav_bar_room` |
| a `mobile_ui::NavBar(…)` with no `backdrop`, over a `mobile_ui::MobileShell(backdrop=)`, in the view that holds it or in a `ScreenLayer`, a `show` or a kept page there: the canvas behind its title, over the tab's ground | the tab's ground behind its title, the rows fading out themselves where that canvas began. A `backdrop` that only drew the top of that ground again can go; given one, or on a surface (`Screen`, `Surface`, a pushed page, a sheet), the bar is as it was; a page of your own over the shell on a plain box coloured by `ground` stands on a `Surface` instead. The compiler says nothing of it |
| `desktop_ui::{pan_lines, pan_lines_in_sight}`, `desktop_tokens::{pan_run, pan_over}` | `invar_long::rows_near`: a column as tall as all its rows that makes those in sight alone, in what scrolls it or in the page. `pan_across` round it pans it as before |
| Desktop: a `CodeBlock` and an `InlineDiff` with no `max_lines` made every line of their text | the lines in sight alone, as those with one did: `max_lines` says how tall it stands, no longer how much it costs. A test that looks for a line further down (`t.tap_text`, `t.semantics`) scrolls to it first |
| Desktop: the row of a fold in an `InlineDiff(max_lines=)`, drawn 24 tall, counted as a line's 20: all under it jumped 4 as it was scrolled out of sight | counted as tall as it is drawn |
| icon names passed as `String` (and `""` for no icon) across `desktop_*` and `mobile_*`, and `invar_icons::invar_id` | typed `invar_icons::Icon` values (`invar_icons::home()`, `invar_icons::chevron_right()`, …) and `Option[invar_icons::Icon]` (`None` or omitted optional argument where `""` was passed), so apps ship only the icons they reference instead of the full 2,454-icon table. Run `python3 scripts/upgrade.py APP` to convert literal icon arguments, add `import "invar_icons"`, and add `invar_icons` to `pion.toml`; dynamic icon names are reported for manual migration. `python3 ui.py look --icon save` says how one is called; a name the set does not have no longer draws nothing, it does not compile. Dynamic lookup when truly needed (e.g. an icon browser) is `invar_icons::icon_named(name)` |
| `numeral_face_ready()` of `mobile_tokens`, `mobile_ui`, `desktop_tokens` and `desktop_ui` | none: a provided theme gives the host the large figures' face with the words'. A page set in `numeral_face` with no theme provided calls `ui_face_ready()` of the tokens |
| an app with no theme provided, all its words in Inter from the first large figure made in it (`AmountDisplay`, `mobile_ui::NumberPad`, `desktop_ui::MetricCard` and the like) | words and figures stay in the system's face: call `provide_theme`, or `ui_face_ready()` of the tokens, to have both in Inter. The compiler says nothing of it |
| `mobile_tokens::safe_area_ctx.provide_by(v, fn() { Some((top, foot)) })` | `mobile_tokens::provide_foot_cover(v, fn() { foot })` where a bar of the app's lies over the foot of `v`: its other edges are worked out from where it stands. A window played whole (a phone in a picture, a test): `provide_safe_area(v, top, foot)` |
| `mobile_tokens::provide_safe_sides(v, l, r)`, `safe_sides_ctx` | `mobile_tokens::provide_safe_area(v, top, foot, left=l, right=r)` |
| `mobile_tokens::{safe_top, safe_bottom, safe_left, safe_right, foot_of, page_foot_of}` said how far the system's bars reach into the window, wherever `v` stood in it | how much of the page `v` is in they cover: `0` in a sheet's card, in a box in the middle of a window, in a pane away from that side. `NavPage`, `MobileShell`, `ScrollColumn`, `WindowedList` and the bars say it of themselves, so a page in a window with no `Screen` round it keeps clear of a camera too: room or a `Screen` an app put there for that comes out. In a box of your own, `mobile_tokens::provide_cover(v)` says it. What stands over a page and is placed in its window reads `safe_area(v)` |
| Phone: the system's Back popped a `NavStack`'s page before what is open in the page was asked (`takes_back` in it, a stack in it), and `Escape`, Command-[ and Alt with the left arrow did nothing | what is in the page goes first, then the page, by the keys too. A key of your own on the window that popped the page can go |
| Phone: what has something half typed in it was left at once, by a swipe, a pull, the scrim, Back or a tab pressed again | `NavPage(closes=)` and `Sheet(closes=)` are asked first: `false` keeps it. A sheet opened again from `on_closed` to ask can ask there instead; `pop` and `close` ask nothing |
| Phone: `MobileShell(page=fn(col, i) { … })`, a column in the shell's own scroll | `root=fn(v, i) { … }`, the tab's page whole: `mobile_ui::ScrollColumn(v, children=fn(col) { … })` for what `page` held, or a `NavPage`, a `NavStack`, a `SwipeTabs`, a `WindowedList` straight in it. What is modal (`Sheet`, `Alert`) stays beside the shell |
| Phone: `MobileShell(title=, leading=, trailing=)` | a `NavPage(mode=.Large, leading=, trailing=)` in each tab's `root`, or its buttons said by `actions=` |
| `mobile_ui::shell_page_tail` | none: `ScrollColumn`, `WindowedList` and `NavPage` with no `foot` said end clear of the tab bar by themselves |
| Phone, in a tab of a `MobileShell`: `mobile_tokens::safe_bottom(v)`, `foot_of(v)`, `page_foot_of(v)` were the window's | they count the tab bar in: room an app added there for it (`+ tab_h`, `shell_foot(v)`) comes out again. Beside the shell nothing turns, and `shell_foot` is for that |
| Phone: a soft edge an app drew itself over the tab bar (`EasingEdge(reach=shell_page_tail)`), a tab bar it put away for the keyboard | the page's own edge, the shell's own doing: both go |
| Phone: a press on the tab on screen took the shell's own scroll to its top, a list of the app's over the shell not | what scrolls the page in sight goes to its top, a `WindowedList` or a pushed page's column too; `shell_takes_reselect` as before |
| Phone: two things on a `FootBar` too wide for one line (320 wide, large type) ended past the window | one under another; `Button(fill=true)` straight in it takes its share of the row, with no box that gives way round it |
| Phone: `SwipeTabs` in the column of a `NavPage` or a `ScrollColumn` cut each page at the end of the first screen | a debug build stops and says so: `NavPage(scrolls=false)`, and each page a `ScrollColumn` |
| Phone: a toast said while one with an action was up took its place, and its Undo with it | it waits till that one is gone (4 s at most): `ToastHost::show(on_gone=)` is told when it went and its action was not taken. `ToastHost::hide` ends those that wait too |
| Phone: `ToastOverlay` was laid in its parent, dead under whatever was modal | it hangs on the window's root, over all, kept to its parent's place: a test that looks for the toast under the parent's own nodes looks from the root |
| Phone: with a keyboard, an alert with no field had the keys on Cancel, whatever was said `preferred` | they start on the preferred answer, which Return gives; with none said, on Cancel as before |
| `mobile_ui::{field_type_drawn, field_type_said, field_type_size, field_type_line}` | `mobile_tokens::{style_size_of, style_line_of}(v, style)`: what the words of `style` are drawn at in `v`; told a field of your own through `mobile_tokens::type_told` |
| Phone: at a larger size of words a large line stood further apart than its words had grown (a `Title` at twice the size: 60 under words of 36), as `style.line() * mobile_tokens::type_scale()` has it | as close as at the usual size: a height of your own worked out round words asks `mobile_tokens::style_line_of(v, style)`, a width `style_size_of`. The compiler says nothing of it |
| Phone: at a smaller size of words a caption was drawn at 10.2 | 12 at the least (`mobile_tokens::t_min`), as in a part of a page set smaller; a field too, which took nothing of `provide_type_scale` |
| `mobile_ui::{change_summary_side_by_side, summary_row_stacked}`, `mobile_tokens::{change_card_gap, change_arrow_size, change_side_min}` | none: `ChangeSummary` always stacks its values, `SummarySection` says for itself when a row does |
