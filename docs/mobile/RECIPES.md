# Recipes

Common screens put together from public components only, as the example pages in `packages/mobile_pages` do. Each
recipe is a short, complete piece of code and points at the page that does the same in full. They assume

```pion
import "hostapi"
import "invar_icons"
import "mobile_tokens"
import "mobile_ui"
import "nav"
import "signals"
import "ui"
import "view"
```

and a package with `[render_thread] enabled = true` (see `packages/mobile_pages/pion.toml`). Sizes and behaviour of each
component are in [CATALOG.md](CATALOG.md).

Three rules every recipe follows:

- A screen is a `Screen`; what scrolls is one `ScrollColumn` (never two vertical scrolls); bars and floats are laid
  over it after it, overlays (`ContextMenu`, `ConfirmationDialog`, `ToastOverlay`) last, so they are on top and the
  system's Back reaches them first.
- The column keeps clear of the bars with `top` / `foot` (`nav_bar_room`, `page_foot_of`; where something stands on the
  foot, `foot_of`, its height and a gap), and a bar reads the column's
  scroll (`scrolled`, and `scroll` under a large title): never work out a fold of your own or move the scroll to snap
  it. What scrolls under a bar goes out of sight on its soft edge, which is right only over the plain canvas.
- A page calls no `view` styling or layout itself (`scripts/check_layers.py`): spacing is `Spacer` / `PageInset`, the
  rest is component arguments.

## 1. Root page: large title over a list

A settings-style root page: `TitleMode::Large` beside the buttons, rows on the canvas, a rule between groups.

```pion
#render_thread
pub fn MySettings(parent : view::View) -> view::View {
  mobile_ui::Screen(parent, children=fn(root : view::View) -> Unit {
    let sc = view::Scroll::list()
    let haptics = signals::signal(true)
    let top = fn(col : view::View) -> Double { mobile_ui::nav_bar_room(col, mode=mobile_ui::TitleMode::Large) }
    let foot = fn(col : view::View) -> Double { mobile_tokens::page_foot_of(col) + mobile_tokens::sp_24 }
    let _ = mobile_ui::ScrollColumn(root, scroll=sc, top~, foot~, children=fn(col : view::View) -> Unit {
      let _ = mobile_ui::NavRow(col, title=fn() { "Appearance" }, value=fn() { "Automatic" }, on_push=fn() { () })
      let _ = mobile_ui::GroupRule(col)
      let _ = mobile_ui::ToggleRow(col, title=fn() { "Haptics" }, on=fn() { haptics.get() }, on_change=fn(v) { haptics.set(v) })
      let _ = mobile_ui::LinkRow(col, title=fn() { "Help center" }, on_open=fn() { () })
    })
    // (after the column: the bar lies over it; `scroll` keeps it from resting part way through the title's fold)
    let _ = mobile_ui::NavBar(root, title=fn() { "Settings" }, mode=mobile_ui::TitleMode::Large, scrolled=fn() { sc.drawn_now() }, scroll=fn() { Some(sc) })
  })
}
```

In full: `settings_page` in `packages/mobile_pages/src/settings.pion` (the column, every row preset, the bar at the
end); a tab's root page with buttons in its bar is `issues_bar` / `issues_mine` in
`packages/mobile_pages/src/issues.pion`.

## 2. Push a detail page

`NavStack` over a `nav::NavController`: a row pushes a route, the page built for it has a back button and a large
title under it that folds into the inline one. iOS takes it back with a swipe from the left edge, Android with Back.

```pion
#render_thread
pub fn MyIssues(parent : view::View) -> view::View {
  mobile_ui::Screen(parent, children=fn(root : view::View) -> Unit {
    let stack : nav::NavController[String] = nav::NavController::new("root", "")
    let _ = mobile_ui::NavStack(root, nav=stack, root=fn(home : view::View) -> Unit {
      let _ = mobile_ui::screen(home)
      let _ = mobile_ui::ScrollColumn(home, top=fn(c : view::View) -> Double { mobile_ui::nav_bar_room(c) }, foot=fn(c : view::View) -> Double { mobile_tokens::page_foot_of(c) }, children=fn(col : view::View) -> Unit {
        let _ = mobile_ui::ListRow(col, title=fn() { "Sync streaks across devices" }, subtitle=fn() { "Due Friday" }, on_press=fn() { stack.push("issue-1", "ENG-138") })
      })
      let _ = mobile_ui::NavBar(home, title=fn() { "Issues" })
    }, page=fn(v : view::View, id : String) -> Unit {
      let _ = mobile_ui::screen(v)
      let sc = view::Scroll::list()
      // (where the column starts: told by the bar as its title wraps)
      let room = signals::signal(signals::untracked(fn() { mobile_ui::nav_bar_room(v, mode=mobile_ui::TitleMode::Large, leads=true) }))
      let _ = mobile_ui::ScrollColumn(v, scroll=sc, top=fn(_c : view::View) -> Double { room.get() }, foot=fn(c : view::View) -> Double { mobile_tokens::page_foot_of(c) }, children=fn(page : view::View) -> Unit {
        // (tall enough for the large title to go all the way under the bar)
        mobile_ui::nav_fold_room(page, v, fn() { room.get() })
        let _ = mobile_ui::PageInset(page, children=fn(d : view::View) -> Unit {
          let _ = mobile_ui::Body(d, text=fn() { "Streaks should match on every device." }, compact=true)
        })
      })
      let _ = mobile_ui::NavBar(v, title=fn() { "Sync streaks across devices" }, subtitle=fn() { id }, mode=mobile_ui::TitleMode::Large, scrolled=fn() { sc.drawn_now() }, scroll=fn() { Some(sc) }, room~, leading=fn(l) {
        let _ = mobile_ui::IconButton(l, icon=invar_icons::chevron_left(), label=fn() { "Back" }, on_press=fn() { let _ = stack.pop() })
      })
    })
  })
}
```

In full: `issues_window` in `packages/mobile_pages/src/issues.pion` (the `NavStack` over the tab shell,
`IssuesState::open` pushing, `page=` building the issue) and `detail_page` in `packages/mobile_pages/src/detail.pion`
(the `room` signal, `nav_fold_room`, the bar with back and an `IconGroup`).

## 3. A sheet of grey groups

A `Sheet` with a `SheetHead` (quiet ×, accent ✓) holding `SheetGroups`: each group lays itself `group_x` in from the
card, so nothing adds a margin of its own. `SheetPresence` sinks a `MobileShell`'s tab bar while it is up.

```pion
fn my_customize(root : view::View, sheet : mobile_ui::SheetHost, presence : mobile_ui::SheetPresence) -> Unit {
  let sub_issues = signals::signal(true)
  let _ = mobile_ui::Sheet(root, host=sheet, presence~, head=fn(hd : view::View) -> Unit {
    let _ = mobile_ui::SheetHead(hd, title=fn() { "Customize" }, on_close=fn() { sheet.close() }, confirm=(fn() { "Done" }, fn() { sheet.close() }))
  }, content=fn(c : view::View) -> Unit {
    let _ = mobile_ui::SheetGroups(c, children=fn(w : view::View) -> Unit {
      let _ = mobile_ui::WellGroup(w, label=fn() { "Display" }, children=fn(g : view::View) -> Unit {
        let _ = mobile_ui::WellRow(g, title=fn() { "Show sub-issues" }, icon=invar_icons::git_branch(), trailing=fn(e : view::View) -> Unit {
          let _ = mobile_ui::Toggle(e, label=fn() { "Show sub-issues" }, on=fn() { sub_issues.get() }, on_change=fn(v) { sub_issues.set(v) })
        })
      })
      let _ = mobile_ui::PageInset(w, side=mobile_ui::InsetSide::WellInset, children=fn(e : view::View) -> Unit {
        let _ = mobile_ui::InlineEmpty(e, text=fn() { "No hidden items" })
      })
    })
  })
}
```

Open it with `sheet.open()` (`Medium`) or `sheet.open(detent=mobile_ui::Detent::Large)`. In full: the `Sheet` in
`issues_window` (`packages/mobile_pages/src/issues.pion`), opened from the `⋯` menu's "Customize" in `issues_bar`,
built ahead in the quiet (`ahead=true, ahead_idle=true`).

## 4. Menus: tapped and long-pressed

One `MenuHost` per screen and its `ContextMenu` layer laid last. A menu grows out of the view it is shown from: a
button, a row (`MenuRow` hands itself to `on_open`) or a message held still (`long_press=true` adds the haptic tick).

```pion
fn my_thread(root : view::View, col : view::View) -> Unit {
  let menu = mobile_ui::MenuHost::new()
  let start = signals::signal(0)
  let starts = ["My issues", "Inbox"]
  let _ = mobile_ui::MenuRow(col, title=fn() { "Start page" }, value=fn() { starts[start.get()] }, on_open=fn(row : view::View) {
    menu.show(row, fn() { [
      mobile_ui::MenuItem::new("My issues", on_press=fn() { start.set(0) }, checked=start.get() == 0),
      mobile_ui::MenuItem::new("Inbox", on_press=fn() { start.set(1) }, checked=start.get() == 1),
    ] })
  })
  let _ = mobile_ui::MessageBubble(col, text=fn() { "Plan a day in Lisbon" }, on_long_press=fn(v : view::View) {
    menu.show(v, fn() { [
      mobile_ui::MenuItem::new("Copy", on_press=fn() { () }, icon=invar_icons::copy()),
      mobile_ui::MenuItem::new("Delete", on_press=fn() { () }, icon=invar_icons::trash(), destructive=true, section=true),
    ] }, long_press=true)
  })
  let _ = mobile_ui::ContextMenu(root, host=menu)
}
```

In full: long press in `assistant_held` / `assistant_mine` / `assistant_reply` (`packages/mobile_pages/src/assistant.pion`);
a `MenuRow` in `settings_page` (`settings.pion`); a `WellRow` ending in `value_mark(..., mark=UpDown)` opening a menu
of states in `detail_page` (`detail.pion`, with `detail_choices`); a bar button's menu with a group header and a
section in `issues_bar` (`issues.pion`). `pages_menu_from` / `pages_anchor` in `pages.pion` keep the view a menu grows
out of.

## 5. Drag to reorder

`ReorderList` in a sheet's groups: the `≡` grip takes a drag at once, a long press anywhere on a row takes it too;
`reorder_moved` applies the move.

```pion
fn my_sidebar(w : view::View, order : signals::Signal[Array[String]]) -> Unit {
  let _ = mobile_ui::ReorderList(
    w,
    items=fn() { order.get() },
    icon=fn(name) { if name == "Inbox" { invar_icons::inbox() } else { invar_icons::star() } },
    badge=fn(name) { if name == "Inbox" { "3" } else { "" } },
    on_move=fn(from, to) { order.set(mobile_ui::reorder_moved(order.untracked(), from, to)) },
    label=fn() { "Sidebar" },
  )
}
```

In full: the `ReorderList` inside `SheetGroups` in `issues_window` (`packages/mobile_pages/src/issues.pion`), its order
held in `IssuesState.order`.

## 6. A conversation with a Composer

Messages on the canvas in one `ScrollColumn` that stands clear of the composer, the soft edge over the composer's top
(24 at rest, growing to 40 as messages go on under it: `past`), the `Composer` on the screen's foot (8 over the
keyboard while it is up). This one is with an assistant; between people say each message's side, `Outgoing` or
`Incoming`.

```pion
#render_thread
pub fn MyChat(parent : view::View) -> view::View {
  mobile_ui::Screen(parent, children=fn(root : view::View) -> Unit {
    let field = ui::Field::new()
    let said : signals::Signal[Array[String]] = signals::signal([])
    let sc = view::Scroll::list()
    let top = fn(col : view::View) -> Double { mobile_ui::nav_bar_room(col) }
    let tail = fn(v : view::View) -> Double { mobile_tokens::foot_of(v) + mobile_tokens::composer_h + mobile_tokens::sp_24 }
    let _ = mobile_ui::ScrollColumn(root, scroll=sc, top~, foot=tail, gap=mobile_tokens::sp_24, children=fn(col : view::View) -> Unit {
      col.each(fn() { said.get() }, fn(s : String) -> String { s }, fn(row : view::View, s : signals::Signal[String]) -> Unit {
        let _ = mobile_ui::MessageBubble(row, text=fn() { s.get() })
      }, at_once=true)
    })
    let _ = mobile_ui::NavBar(root, title=fn() { "Assistant" }, subtitle=fn() { "Quick answers" }, scrolled=fn() { sc.drawn_now() })
    let _ = mobile_ui::EasingEdge(root, top=false, height=0.0, reach=tail, scroll=fn() { Some(sc) })
    let _ = mobile_ui::Composer(root, field~, placeholder=fn() { "Ask anything" }, on_add=fn() { () }, on_send=fn(s : String) {
      let all = said.untracked().copy()
      all.push(s)
      said.set(all)
    })
  })
}
```

A conversation of more than a few screens, or one that must stay at its newest message as others come, is a
`WindowedList` with `follows_end`: the whole page is in [CATALOG.md](CATALOG.md), "A chat's list".

In full: `assistant_home` in `packages/mobile_pages/src/assistant.pion` (replies with `MessageActions`, an empty chat's
greeting in a `ScreenLayer` with `EmptyState`, an `IconGroup` and menu in the bar, `assistant_tail`).

## 7. A device whose system lays the bars out: hand data, content box

Some devices draw an app's tabs and its page's buttons in the system's own bars, down a side of the window or across its
top and foot, and lay them out anew as the device is folded, opened or turned. The app hands over what they hold and lays
its screen out in what they leave. Three things to do:

- One `SystemChrome` round the whole screen, inside the theme, over everything that opens too (sheets, menus, toasts). It fills
  the window from side to side and from top to foot, with nothing beside it: where the bars stand is told of the window.
- Give its host the messages of the system's channel, from the app's own handler of it. A channel has one handler, the last
  given: a screen that took it as it was built would take it from the app.
- Say a page's buttons as data (`actions`, `back`), not `leading` / `trailing`: only what is said can be handed over. An
  app has one `NavBar` for every device, and never asks which one it is on.

```pion
// (once, as the app starts, before its first window: the app's one handler of the channel, whatever else it hears there)
pub fn my_app_hears(chrome : mobile_ui::SystemChromeHost) -> Unit {
  ui::on_message(hostapi::system_channel, fn(json : String, _bytes : Option[Bytes]) -> Unit { let _ = chrome.said(json) })
}

#render_thread
pub fn MyWindow(parent : view::View, chrome~ : mobile_ui::SystemChromeHost) -> view::View {
  mobile_ui::Screen(parent, children=fn(root : view::View) -> Unit {
    let menu = mobile_ui::MenuHost::new()
    let pages = nav::NavController::new("root", "")
    let tab = signals::signal(0)
    let unread = signals::signal(true)
    let tabs = fn() {
      [
        mobile_ui::TabItem::new("Today", icon=invar_icons::home()),
        mobile_ui::TabItem::new("Inbox", icon=invar_icons::bell(), badge=fn() { if unread.get() { mobile_ui::BadgeKind::Dot } else { mobile_ui::BadgeKind::NoBadge } }),
      ]
    }
    // (the system's places are there over a pushed page too: going to another leaves it. A press on the place on screen is
    // not told here: the stack goes back to its first page, or that page to its top, as in the shell's own bar)
    let go = fn(i : Int) -> Unit {
      pages.pop_to_root()
      tab.set(i)
    }
    let _ = mobile_ui::SystemChrome(root, host=chrome, places=tabs, place_ids=fn() { ["today", "inbox"] }, selected=fn() { tab.get() }, on_select=go, children=fn(app : view::View) -> Unit {
      let _ = mobile_ui::NavStack(app, nav=pages, root=fn(base : view::View) -> Unit {
        let _ = mobile_ui::MobileShell(base, tabs~, selected=fn() { tab.get() }, on_select=fn(i) { tab.set(i) }, presence=mobile_ui::SheetPresence::new(), page=fn(col : view::View, _tab : Int) -> Unit {
          let _ = mobile_ui::Spacer(col, h=fn() { mobile_ui::nav_bar_room(col, mode=mobile_ui::TitleMode::Large) - mobile_tokens::safe_top(col) })
          let _ = mobile_ui::NavRow(col, title=fn() { "Morning run" }, on_push=fn() { pages.push("run", "run") })
        })
        // (its own button in the system's bar hands `on_press` where it stands, so the menu opens out of it)
        let _ = mobile_ui::NavBar(base, title=fn() { "Today" }, mode=mobile_ui::TitleMode::Large, actions=fn() {
          [
            mobile_ui::BarAction::new("more", icon=invar_icons::more_horizontal(), label=fn() { "More" }, on_press=fn(from : view::View) {
              menu.show(from, fn() { [mobile_ui::MenuItem::new("Mark all read", on_press=fn() { unread.set(false) })] })
            }),
          ]
        })
      }, page=fn(v : view::View, _route : String) -> Unit {
        let _ = mobile_ui::NavBar(v, title=fn() { "Morning run" }, back=fn() { let _ = pages.pop() })
      })
      let _ = mobile_ui::ContextMenu(app, host=menu)
    })
  })
}
```

What to mind:

- Nothing in the screen reads the system's bars or the window's width: it is laid out in the box it is given (`by_room`,
  `base_overlay_room`). What goes on under the bars is a scrim, and a page's own ground where
  it is said to be one: a tint or a glow drawn in a `PageGround(page, height=, draw=)` reaches the window's side. One drawn
  with no `PageGround` ends where the system's bar down a side begins, the canvas under that bar.
- Where that ground goes: `NavBar(backdrop=)` is over what the page holds and under the title and the buttons, for a ground the
  page scrolls away under; `MobileShell(backdrop=)` is under what a tab's page holds, for one its rows are read on. Neither
  scrolls. In the shell's column, a `ScrollColumn` or a `ui::scroll_box`, it scrolls with the page and ends where the system's bars
  begin.
- A `NavBar` over a `MobileShell(backdrop=)` lays no canvas behind its title: the tab's ground shows there with nothing said, and
  the rows fade out where the canvas would have begun. Over it is after it in the view that holds the shell, or in a
  `ScreenLayer`, a `show` or a kept page (`switch_kept`) there. A bar given a `backdrop` of its own has its canvas under that, and
  so has one on any surface over the shell: a pushed page, a `Screen`, a sheet, a `Surface` of any kind. A page of your own laid
  over the shell says so by standing on one: a plain box coloured by `ground` is not told apart, and its rows would show behind
  the title.
- `MobileShell` gives a tab's page a column whose padding is its own (the status bar, the foot): leave the bar's room with a
  `Spacer` as above. `col.padding(...)` would take the shell's away, and the first row would stand under a bar at the top.
- Pages kept side by side, or tabs with a `NavBar` each: say which is in front with `bar_seat_while(v, front)` before the
  page is built. What is not in front draws its own buttons.
- A press on the system's button for the page does what one on the page's own there would: nothing under a sheet or a menu,
  nothing while the page is still coming or going. One on a place puts away what is open over the screen, then goes there.
- One `NavBar` may stand for every place, its `actions` following the one chosen: a press on its way as the place turns is
  done for neither, though both have a button of that name.
- `NavBar(leading=, trailing=)` hands nothing over: the page draws its buttons itself, in a row of their own, there too.
- What a page cannot do now is still said, `disabled`: the page draws it faded, and the system's bar, which has no such look,
  leaves it out till it can be done. `back_shown` takes the way back away alike (while a page is edited, say), the bar's button
  alone: the swipe from the edge and the system's Back still go back. Ask `nav_bar_room` with `leads` the same as
  `back_shown`, or give the bar a `room` and it is told. Under a large title the bar is made again as `back_shown` turns, so a
  button in it loses the keyboard's focus; under an inline one it keeps it.
- Ids are the app's own words for its places (`place_ids`) and actions; a few the system keeps for itself. `assert_system_chrome` in a
  test says so, and that nothing is shown twice or lies under the bars. A test plays such a device with a
  `ui::Tester` whose system draws the bars, its corners each said, and the bars posted on the system's channel
  (`packages/mobile_ui/src/system_chrome_test.pion`).

In full: `showcase_window` in `packages/mobile_pages/src/showcase.pion`.

## 8. A list and its page: one over the other folded, side by side open

One `NavStack`, one set of pages; how many are seen at once follows the room. Folded, a page is pushed over the list. Opened,
the list has the left pane and the page the right, parted at the fold; nothing is built again on the way, so what was typed,
scrolled to and in focus is still there.

```pion
#render_thread
pub fn MyRuns(app : view::View, runs~ : nav::NavController[String]) -> view::View {
  let names = ["Morning run", "Lakeside loop", "Hill repeats"]
  mobile_ui::NavStack(app, nav=runs, panes=fn() { mobile_ui::stack_panes_here(app) }, root=fn(list : view::View) -> Unit {
    let _ = mobile_ui::ScrollColumn(list, top=fn(c) { mobile_ui::nav_bar_room(c) }, foot=fn(c) { mobile_tokens::page_foot_of(c) }, children=fn(col : view::View) -> Unit {
      for name in names {
        // (one page at a time beside the list: the one there gives way to the one pressed)
        let open = fn() -> Unit {
          runs.pop_to_root()
          runs.push(name, name)
        }
        let on = fn() { mobile_ui::stack_paned(col) && runs.entries().length() > 1 && runs.entries()[1].key == name }
        let _ = mobile_ui::NavRow(col, title=fn() { name }, on_push=open, current=on)
      }
    })
    let _ = mobile_ui::NavBar(list, title=fn() { "Runs" })
  }, page=fn(v : view::View, name : String) -> Unit {
    // (its way back is not shown while it is the first beside the list: there is nothing in its pane to go back to)
    let _ = mobile_ui::NavBar(v, title=fn() { name }, back=fn() { let _ = runs.pop() })
  }, rest=fn(v : view::View) -> Unit {
    let _ = v.center()
    let _ = mobile_ui::Footnote(v, text=fn() { "Choose a run." })
  })
}
```

- A page is laid out in the pane it is in, never narrower than `pane_least`, the narrowest phone: write it once, for a
  phone, and read neither the window's width nor how many panes there are.
- Give `panes` where the stack fills the window. In a part of it, say the widths of that room: `mobile_tokens::panes_of`.
- A `NavStack` in a page of another is a stack of its own: its pages show their way back whatever pane they are in, and
  `stack_paned` in them speaks of it alone.
- A `SplitView` is for a window that is only ever wide or narrow: its sidebar and its detail are not one stack.
- In a `SystemChrome` the system's bars hold the list's buttons while both are seen; the page beside it draws its own.

## More, in the example pages

| Screen | Where |
|---|---|
| Tabs: `MobileShell` with badges and an action circle, each tab's bar in its own `ScreenLayer` | `issues_window`, `issues_tabs`, `issues_bar` in `issues.pion` |
| Filter chips over grouped rows (`ChipRow`, `GroupHeader` with `+`, `StatusRing` leads) | `issues_mine`, `issues_row` in `issues.pion` |
| Search with recent searches, results and an empty state (`SearchField`, `PageInset(side=Flush, least=empty_least_h)`, `EmptyState`) | `issues_search` in `issues.pion` |
| A destructive confirmation and a toast (`DialogHost::show`, `DialogAction`, `ToastHost::show`) | `ask_delete` in `detail_page` (`detail.pion`); the Log out row in `settings_page` (`settings.pion`); the layers in `pages_overlays` (`detail.pion`) |
| A foot bar: a round button beside the one commit (`EasingEdge` at the foot, `FootBar`, `gives_way`, `Button(kind=Ink, fill=true)`) | the end of `detail_page` in `detail.pion` |
| A segmented switch between two lists (`Segmented` in `PageInset(side=Chrome)`) | `detail_page` in `detail.pion` |
| An account row with an avatar, switches in `SettingRow` | `settings_avatar`, `settings_switch`, `settings_page` in `settings.pion` |
