# invar-mobile: patterns

Complete recipes for the screens a phone app is made of, put together from public `mobile_ui` components only. Every
`pion` block on this page compiles as it stands (`scripts/check_snippets.py`), and the test blocks run green. Component
arguments are in [CATALOG.md](CATALOG.md), values in [TOKENS.md](TOKENS.md), how things move in [MOTION.md](MOTION.md),
a product's look in [STYLES.md](STYLES.md).

These recipes are structure and behaviour: Layer A ([SKILL.md](SKILL.md), "Two layers"). None of them names a
colour, a corner or a spring, so each is drawn in the library's default look or in a product's by what the app's
root provides, unchanged (section 11). Where a recipe says "capsule", "borderless" or "floating", that is the
default look's drawing of it: a product's preset may draw the same button as a rounded key on a lip, the same
field with one crisp line, the same tab bar docked with names, and the recipe does not change by a line.

All blocks assume a package with `[render_thread] enabled = true`, and those that say no imports these:

```pion
import "invar_icons"
import "mobile_tokens"
import "mobile_ui"
import "nav"
import "signals"
import "ui"
import "view"
```

## The shape every screen has

| Layer, in build order | What goes there | Why this order |
|---|---|---|
| `Screen` | the canvas, as big as its holder | one ground for the whole window |
| one `ScrollColumn` (or `WindowedList`) | everything that scrolls, kept clear of bars by `top` / `foot` | a phone has one vertical scroll, never two |
| bars and floats (`NavBar`, `FootBar`, `Composer`, `EasingEdge`) | built after the column | they lie over it; content passes under them |
| overlays (`Sheet`, `ContextMenu`, `ConfirmationDialog`, `Alert`, `ToastOverlay`) | built last, the most urgent last of all | drawn on top, and the system's Back reaches them first |

A page calls components and passes arguments. It does not call `view` styling or layout (`.padding`, `.ground`,
`.radius`): spacing is `Gap` / `Spacer` / `PageInset` / `Padded`, everything else is a component argument. If a page
seems to need a style call, the component is missing an argument or the wrong component was chosen.

## 1. App shell: tabs, a page stack, overlays

`MobileShell` gives each tab its own scroll and keeps it while another shows, floats the tab capsule over the foot
(with an optional action circle beside it) and eases the canvas in over it (24pt at rest, growing to 40pt as content
goes under). A sheet opened over it sinks and fades the tab bar through the shared `SheetPresence`. The selected tab draws its
filled glyph and the others their outline: that is the library's doing, say only `icon`. `NavStack` wraps the shell so
a pushed page covers the tab bar, as a system push does.

What the bar is belongs to the look, not to this code. Under a preset that says
`with_tab_bar(mobile_tokens::TabBarStyle::Docked, labels=true)` (none does by itself) the same
`MobileShell` draws the system's bar across the foot: 49pt over the home indicator, a rule over it, each tab's name
under its glyph, the chosen one in the accent, the action an accent disc in a slot at its end, no soft edge over it
(nothing passes under a solid bar). Each page's room under its last row follows by itself. A `TabItem`'s label is
therefore always a real name, short enough for a fifth of a 320pt screen: a screen reader says it in every look,
and a docked look shows it. On a narrow screen the floating capsule fits itself too (its sides come in from 28,
then its action circle is a finger's least), so five tabs and an action hold at 320pt without a page doing
anything.

```pion
///| The scroll a tab's page sits on, found once its column is laid out (the shell keeps each tab's scroll to itself;
///| the tab's bar reads how far it is scrolled from here).
struct MyTabScroll {
  at : signals::Ref[Option[view::Scroll]]
  found : signals::Signal[Bool]
}

///|
fn MyTabScroll::new() -> MyTabScroll {
  MyTabScroll::{ at: ui::ref_new(None), found: signals::signal(false) }
}

///|
fn MyTabScroll::find(self : MyTabScroll, col : view::View) -> Unit {
  let _ = col.on_layout(fn(_x, _y, _w, _h) {
    if self.at.v is None {
      self.at.v = col.scroll_holding()
      if self.at.v is Some(_) {
        self.found.set(true)
      }
    }
  })
}

///| How far it is drawn scrolled (followed).
fn MyTabScroll::scrolled(self : MyTabScroll) -> Double {
  if !self.found.get() {
    return 0.0
  }
  match self.at.v {
    Some(s) => s.drawn_now()
    None => 0.0
  }
}

///|
fn MyTabScroll::scroll(self : MyTabScroll) -> Option[view::Scroll] {
  if self.found.get() { self.at.v } else { None }
}

///| Three tabs, pages pushed over them, and the overlays every page asks.
#render_thread
pub fn MyApp(parent : view::View) -> view::View {
  mobile_ui::Screen(parent, children=fn(root : view::View) -> Unit {
    let tab = signals::signal(0)
    let stack : nav::NavController[String] = nav::NavController::new("root", "")
    let presence = mobile_ui::SheetPresence::new()
    let sheet = mobile_ui::SheetHost::new()
    let menu = mobile_ui::MenuHost::new()
    let dialog = mobile_ui::DialogHost::new()
    let toast = mobile_ui::ToastHost::new()
    let names = ["Home", "Inbox", "Settings"]
    let scrolls = [MyTabScroll::new(), MyTabScroll::new(), MyTabScroll::new()]
    let _ = mobile_ui::NavStack(root, nav=stack, root=fn(base : view::View) -> Unit {
      let _ = mobile_ui::screen(base)
      let _ = mobile_ui::MobileShell(
        base,
        tabs=fn() { [
          mobile_ui::TabItem::new("Home", icon=invar_icons::home()),
          mobile_ui::TabItem::new("Inbox", icon=invar_icons::inbox(), badge=fn() { mobile_ui::BadgeKind::Count("3") }),
          mobile_ui::TabItem::new("Settings", icon=invar_icons::settings()),
        ] },
        selected=fn() { tab.get() },
        on_select=fn(i) { tab.set(i) },
        presence~,
        // (the action circle beside the tab capsule: the app's one main action, here a task in a sheet)
        action=(invar_icons::plus(), fn() { "New reminder" }, fn() { sheet.open() }),
        page=fn(col : view::View, i : Int) -> Unit {
          scrolls[i].find(col)
          // (the room the large title takes; the shell's column already clears the status bar)
          let _ = mobile_ui::Spacer(col, h=fn() { mobile_ui::nav_bar_room(col, mode=mobile_ui::TitleMode::Large) - mobile_tokens::safe_top(col) })
          for n = 0; n < 12; n = n + 1 {
            let title = "\{names[i]} item \{n + 1}"
            let key = "item-\{i}-\{n}"
            let _ = mobile_ui::NavRow(col, title=fn() { title }, on_push=fn() { stack.push(key, title) })
          }
        },
      )
      // (each tab's bar over its page, out of its scroll)
      let _ = mobile_ui::ScreenLayer(base, children=fn(layer : view::View) -> Unit {
        for i = 0; i < 3; i = i + 1 {
          let t = i
          let _ = mobile_ui::ScreenLayer(layer, shown=fn() { tab.get() == t }, children=fn(b : view::View) -> Unit {
            let _ = mobile_ui::NavBar(b, title=fn() { names[t] }, mode=mobile_ui::TitleMode::Large, scrolled=fn() { scrolls[t].scrolled() }, scroll=fn() { scrolls[t].scroll() })
          })
        }
      })
    }, page=fn(v : view::View, title : String) -> Unit { my_pushed_page(v, stack, title, dialog, toast) })
    // (overlays last: on top, and first in line for the system's Back)
    my_edit_sheet(root, sheet, presence, menu, fn(name) { toast.show(mobile_ui::ToastKind::Success, fn() { "Saved \{name}" }) })
    let _ = mobile_ui::ContextMenu(root, host=menu)
    let _ = mobile_ui::ConfirmationDialog(root, host=dialog)
    let _ = mobile_ui::ToastOverlay(root, host=toast)
  })
}
```

Never: a tab bar of your own drawing (a full-width bar with a top rule, labels under tab glyphs: where the product's
bar is that, its preset says so and `MobileShell` draws it), a tab that slides its page in (tabs switch at once and
come back where they were left), a tab bar you hide by unmounting (a sheet sinks and fades it through
`SheetPresence`), a room under a page's last row written by hand (the shell keeps it, floating or docked).

## 2. Push for hierarchy

Going deeper into the same thing (a row's detail, a setting's page) is a push: the page comes in from the right over
the one it covers, a swipe from the left edge takes it back on iOS, Back on Android. The large title folds into the
inline one as the page scrolls and never rests part way.

```pion
///| A page pushed onto `stack`: a back button, a large title that folds, its content on the text column, one commit
///| on its foot, and a destructive action that asks first (section 4).
fn my_pushed_page(v : view::View, stack : nav::NavController[String], title : String, dialog : mobile_ui::DialogHost, toast : mobile_ui::ToastHost) -> Unit {
  let _ = mobile_ui::screen(v)
  let sc = view::Scroll::list()
  // (where the column starts: told by the bar as its title wraps)
  let room = signals::signal(signals::untracked(fn() { mobile_ui::nav_bar_room(v, mode=mobile_ui::TitleMode::Large, leads=true) }))
  let tail = fn(p : view::View) -> Double { mobile_tokens::foot_of(p) + mobile_tokens::btn_l + mobile_tokens::sp_24 }
  let _ = mobile_ui::ScrollColumn(v, scroll=sc, top=fn(_c : view::View) -> Double { room.get() }, foot=tail, children=fn(page : view::View) -> Unit {
    // (tall enough for the large title to go all the way under the bar)
    mobile_ui::nav_fold_room(page, v, fn() { room.get() })
    let _ = mobile_ui::PageInset(page, children=fn(d : view::View) -> Unit {
      let _ = mobile_ui::Body(d, text=fn() { "Everything about this item, on the text column." })
    })
    let _ = mobile_ui::Gap(page, step=mobile_tokens::Spacing::X3l)
    let _ = mobile_ui::DestructiveRow(page, title=fn() { "Delete item" }, on_press=fn() { my_ask_delete(dialog, toast, fn() { let _ = stack.pop() }) })
  })
  // (the foot: the canvas easing in over what scrolls, then the one commit)
  let _ = mobile_ui::EasingEdge(v, top=false, height=0.0, reach=tail, scroll=fn() { Some(sc) })
  let _ = mobile_ui::FootBar(v, children=fn(f : view::View) -> Unit {
    // (the one commit takes what is left of the foot: the box that holds it gives way)
    let _ = f.box(fn(b : view::View) -> Unit {
      let _ = mobile_ui::gives_way(b)
      let _ = mobile_ui::Button(b, label=fn() { "Mark as done" }, kind=mobile_ui::ButtonKind::Ink, fill=true, on_press=fn() { let _ = stack.pop() })
    })
  })
  let _ = mobile_ui::NavBar(v, title=fn() { title }, mode=mobile_ui::TitleMode::Large, scrolled=fn() { sc.drawn_now() }, scroll=fn() { Some(sc) }, room~, leading=fn(l : view::View) -> Unit {
    let _ = mobile_ui::IconButton(l, icon=invar_icons::chevron_left(), label=fn() { "Back" }, on_press=fn() { let _ = stack.pop() })
  })
}
```

Never: a disclosure that opens the next level in place (a `DisclosureGroup` is for a few settings that belong with
their screen), a "Back" text link, a page that slides up from the foot to show a detail (that is a sheet's motion and
says "task", not "deeper").

## 3. A sheet for a self-contained task

A sheet is for a task with a start and an end that leaves the person where they were: create, edit, pick, filter. Its
head is balanced: a quiet × at its start, its title centred, an accent ✓ at its end. Inputs are filled wells:
`TextField(style=InRow)` in a `WellGroup` (or `Filled` standing alone), never a box you outline. (In a look of crisp
edges the group and a field standing alone keep the look's one line; a field inside the group still has none.) A choice among a few is
a menu out of a `MenuRow`; among many, a `SelectField` opening a `SelectSheet`. Neither is a dropdown.

```pion
///| A sheet that makes a reminder: a name, a switch, a repeat chosen from a menu. `on_save` gets the name.
fn my_edit_sheet(root : view::View, sheet : mobile_ui::SheetHost, presence : mobile_ui::SheetPresence, menu : mobile_ui::MenuHost, on_save : (String) -> Unit) -> Unit {
  let name = ui::Field::new()
  let notify = signals::signal(true)
  let repeat = signals::signal(0)
  let repeats = ["Never", "Daily", "Weekly"]
  let _ = mobile_ui::Sheet(root, host=sheet, presence~, head=fn(hd : view::View) -> Unit {
    let _ = mobile_ui::SheetHead(hd, title=fn() { "New reminder" }, on_close=fn() { sheet.close() }, confirm=(fn() { "Save" }, fn() {
      on_save(name.text())
      sheet.close()
    }))
  }, content=fn(c : view::View) -> Unit {
    let _ = mobile_ui::SheetGroups(c, children=fn(w : view::View) -> Unit {
      let _ = mobile_ui::WellGroup(w, label=fn() { "Reminder" }, children=fn(g : view::View) -> Unit {
        let _ = mobile_ui::TextField(g, field=name, placeholder=fn() { "Name" }, label=fn() { "Name" }, style=mobile_ui::FieldStyle::InRow)
        let _ = mobile_ui::WellRow(g, title=fn() { "Notify me" }, icon=invar_icons::bell(), trailing=fn(e : view::View) -> Unit {
          let _ = mobile_ui::Toggle(e, label=fn() { "Notify me" }, on=fn() { notify.get() }, on_change=fn(now) { notify.set(now) })
        })
        let _ = mobile_ui::MenuRow(g, title=fn() { "Repeat" }, value=fn() { repeats[repeat.get()] }, on_open=fn(row : view::View) {
          menu.show(row, fn() { [
            mobile_ui::MenuItem::new("Never", on_press=fn() { repeat.set(0) }, checked=repeat.get() == 0),
            mobile_ui::MenuItem::new("Daily", on_press=fn() { repeat.set(1) }, checked=repeat.get() == 1),
            mobile_ui::MenuItem::new("Weekly", on_press=fn() { repeat.set(2) }, checked=repeat.get() == 2),
          ] })
        })
      })
    })
  })
}
```

Open it with `sheet.open()` (the `Medium` detent, the window's middle) or
`sheet.open(detent=mobile_ui::Detent::Large)`. A sheet that only holds a short choice says `fit=fn() { true }`: the
card is as tall as what it holds. A sheet holding wheels says `scroll=false` (a wheel scrolls; nothing scrolls inside
another scroll). On a window wider than a phone the card stays a phone's sheet, at most 414pt wide and centred: do
not stretch it, and do not write a width for it.

## 4. Ask before destroying, tell after doing

What cannot be undone asks in a `ConfirmationDialog` (the floating card off the foot; ×, the scrim and Back cancel).
The destructive answer is said `destructive=true` and is drawn filled in the danger colour. What was done is told by
a toast. A question that must be answered and cannot be waved off is an `Alert` (`AlertHost::show`).

What waits for the answer is told of it either way: `show(on_cancel=)` runs for every way out that is no choice (×, the
scrim, Back, `Escape`, `close()`), so exactly one of the choices' `on_press` and `on_cancel` runs, once. `show` gives
`false` where one is up already: that ask was never made, and nothing of it runs.

```pion
///| Asks, then runs `gone` and says so.
fn my_ask_delete(dialog : mobile_ui::DialogHost, toast : mobile_ui::ToastHost, gone : () -> Unit) -> Unit {
  dialog.show(title=fn() { "Delete this item?" }, message=fn() { "This cannot be undone." }, actions=fn() { [
    mobile_ui::DialogAction::new("Delete", destructive=true, on_press=fn() {
      gone()
      toast.show(mobile_ui::ToastKind::Success, fn() { "Item deleted" })
    }),
  ] })
}
```

Never: a checkbox ("I understand") in place of the question, a red button that destroys on the first press, a toast
that asks something, a swipe that deletes by itself.

## 5. Lists: rows, swipe actions, long lists, refresh

Rows lie flat on the canvas (`ListRow`, `NavRow`, `ToggleRow`, ...) or in a grey group (`WellGroup` + `WellRow`).
A row's end mark says what a press does: `›` pushes, `⌃⌄` opens a menu, `↗` leaves the app, a switch is its own
target. `SwipeRow` wraps any row with actions revealed by a swipe; one `SwipeHost` a list keeps at most one row open.
From a few hundred rows on, the list is a `WindowedList`: a screenful of nodes whatever its length. A conversation says
`follows_end=true, short_at_end=true` too: kept at its newest message, left where it is read once scrolled up
(`docs/mobile/CATALOG.md`, "A chat's list"); never a `put` of your own as a message comes.

```pion
///| A long list of conversations: swipe to pin or archive, pull down to refresh.
#render_thread
pub fn MyInbox(parent : view::View) -> view::View {
  mobile_ui::Screen(parent, children=fn(root : view::View) -> Unit {
    let sc = view::Scroll::list()
    let swipes = mobile_ui::SwipeHost::new()
    let toast = mobile_ui::ToastHost::new()
    let refreshing = signals::signal(false)
    let ids : signals::Signal[Array[String]] = signals::signal(my_inbox_ids(500))
    let top = fn(v : view::View) -> Double { mobile_ui::nav_bar_room(v) }
    let _ = mobile_ui::WindowedList(
      root,
      keys=fn() { ids.get() },
      scroll=sc,
      top~,
      foot=fn(v : view::View) -> Double { mobile_tokens::page_foot_of(v) },
      rows=mobile_ui::WindowedRows::Fixed(mobile_tokens::row2_h),
      row=fn(r : view::View, key : () -> String) -> Unit {
        let _ = mobile_ui::SwipeRow(
          r,
          host=swipes,
          label=fn() { "Conversation \{key()}" },
          leading=fn() { [mobile_ui::swipe_action(label="Pin", icon=invar_icons::bookmark(), tone=mobile_ui::SwipeActionTone::SwipePositive, on_press=fn() { toast.show(mobile_ui::ToastKind::Note, fn() { "Pinned" }) })] },
          trailing=fn() { [mobile_ui::swipe_action(label="Archive", icon=invar_icons::archive(), tone=mobile_ui::SwipeActionTone::SwipeAccent, on_press=fn() {
            let gone = signals::untracked(key)
            ids.set(my_without(ids.untracked(), gone))
            toast.show(mobile_ui::ToastKind::Success, fn() { "Archived" })
          })] },
          children=fn(row : view::View) -> Unit {
            let _ = mobile_ui::ListRow(row, title=fn() { "Conversation \{key()}" }, subtitle=fn() { "Last message, one line" }, on_press=fn() { () })
          },
        )
      },
    )
    let _ = mobile_ui::PullToRefresh(root, scroll=sc, refreshing=fn() { refreshing.get() }, on_refresh=fn() {
      refreshing.set(true)
      let _ = root.at_moment(root.cause_at() + 1000.0, fn() { refreshing.set(false) })
    }, top~, label=fn() { "Refreshing conversations" })
    let _ = mobile_ui::NavBar(root, title=fn() { "Inbox" }, scrolled=fn() { sc.drawn_now() })
    let _ = mobile_ui::ToastOverlay(root, host=toast)
  })
}

///| `ids` without `gone`.
fn my_without(ids : Array[String], gone : String) -> Array[String] {
  let out : Array[String] = []
  for k in ids {
    if k != gone {
      out.push(k)
    }
  }
  out
}

///|
fn my_inbox_ids(n : Int) -> Array[String] {
  let out : Array[String] = []
  for i = 0; i < n; i = i + 1 {
    out.push("\{i + 1}")
  }
  out
}
```

A windowed row reads its data through `key()` where it is bound, never once as it is made: a row that leaves is taken
again for the one that comes. A swipe never runs an action by itself however far it goes: an action runs when its
button is pressed. Metadata goes on a second line in a quieter grey, never joined with `·`.

## 6. Menus: a few choices, close to the finger

A menu grows out of what opened it and goes back into it. One `MenuHost` a screen, its `ContextMenu` layer built last.
Up to about seven items; more is a sheet. `PopUpButton` chooses one of a few options and shows the choice;
`PullDownButton` offers actions; `ContextMenuTrigger` opens by touch and hold (and plays the menu's haptic).

```pion
///| A sort order chosen from a pop-up button, and a card that opens a context menu when held.
fn my_menus(root : view::View, col : view::View) -> Unit {
  let menu = mobile_ui::MenuHost::new()
  let sort = signals::signal(0)
  let _ = mobile_ui::PageInset(col, children=fn(d : view::View) -> Unit {
    let _ = mobile_ui::PopUpButton(d, host=menu, label=fn() { "Sort by" }, options=fn() { ["Newest", "Oldest", "Name"] }, chosen=fn() { sort.get() }, on_choose=fn(i) { sort.set(i) })
    let _ = mobile_ui::Gap(d, step=mobile_tokens::Spacing::Xl)
    let _ = mobile_ui::ContextMenuTrigger(d, host=menu, label=fn() { "Note" }, items=fn() {
      [
        mobile_ui::MenuItem::new("Copy", on_press=fn() { () }, icon=invar_icons::copy()),
        mobile_ui::MenuItem::new("Delete", on_press=fn() { () }, icon=invar_icons::trash(), destructive=true, section=true),
      ]
    }, children=fn(c : view::View) -> Unit {
      let _ = mobile_ui::Banner(c, title=fn() { "Hold me" }, text=fn() { "A context menu opens out of this card." })
    })
  })
  let _ = mobile_ui::ContextMenu(root, host=menu)
}
```

Never: a native select, a menu that appears detached in the middle of the screen, a tooltip as the only way to learn
what a control does (nothing on a phone hovers).

## 7. A conversation with a composer

Messages on the canvas in the one column; the composer floats on the foot, 8pt over the keyboard while it is up; the
canvas eases in over the composer's top so messages go out of sight softly, never cut on a line. This one is with an
assistant (`MessageSide::Mine` unless said, `Theirs` its answers); between people say each message's side: `Outgoing` on
the accent, `Incoming` in grey.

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

For an agent's composer (attachments, modes, send turning into stop) use `AgentComposer`; for a messaging app's (a
camera, photographs, plugins, send later, a poll, a sketch) use `RichComposer`. Do not rebuild either from a
`TextArea` and buttons.

## 8. A small control with a full-size target

A control may look smaller than a finger; its target may not be. In a page, that is already done: `IconButton(tier=
Compact)` draws a 32pt disc in a 44pt / 48dp reach, `Button(size=S)` a 36pt capsule in the same. When you author a
new component, every press goes through `Pressable`, and a face smaller than the reach extends it with
`pressable_extend`: clear, centred on the face, pushing nothing beside it. What a press shows is bound to the target
(`pressable_sink_of`, `pressable_wash`), so it shows the moment the finger comes down and never flashes under a
scroll.

```pion
///| A component of your own (an atom: the layer that may style): a 28pt disc with a glyph, pressed through a target
///| as large as a finger.
#render_thread
pub fn MyDot(parent : view::View, label~ : String, on_press~ : () -> Unit) -> view::View {
  let d = mobile_tokens::btn_xs
  mobile_ui::Pressable(parent, label=fn() { label }, on_press~, feel=mobile_ui::PressFeel::None, haptic=mobile_ui::Haptic::Tap, children=fn(hit : view::View) -> Unit {
    mobile_ui::pressable_extend(hit, visual=d)
    let _ = mobile_ui::Surface(hit, kind=mobile_ui::SurfaceKind::Pill, children=fn(disc : view::View) -> Unit {
      mobile_ui::pressable_sink_of(disc, by=hit)
      mobile_ui::pressable_wash(disc, by=hit, feel=mobile_ui::PressFeel::Wash(mobile_ui::SurfaceKind::Pill))
      let _ = disc.fixed(d, d).center().points(view::Live::Is(false))
      let _ = mobile_ui::Glyph(disc, name=invar_icons::plus(), size=mobile_tokens::g_16, optical=true)
    })
  })
}
```

A component of your own that is a button in all but name follows the look the same way `Button` does, through the
same four helpers, and never by reading a preset's field: its corner is `SurfaceRadius::Key(h)` (round ends, or the
look's rounded key), its ground the accent's fill under `Ink::OnAccentFill` (the brand's own colour and ink in a
vivid look), its press `pressable_sink_of(still=…)` with `pressable_key_lip` (a sink, or in a tactile look a key
going down into its lip), its words' weight `display_commit_weight`. Written so, it needs no change for any look.

```pion
///| A key of your own (an atom): `label` on the accent's fill, shaped, lipped and weighted as the look says.
#render_thread
pub fn MyKey(parent : view::View, label~ : String, on_press~ : () -> Unit) -> view::View {
  let h = mobile_tokens::btn_m
  mobile_ui::Pressable(parent, label=fn() { label }, on_press~, feel=mobile_ui::PressFeel::None, haptic=mobile_ui::Haptic::Tap, children=fn(hit : view::View) -> Unit {
    let _ = mobile_ui::Surface(hit, kind=mobile_ui::SurfaceKind::Pill, radius=mobile_ui::SurfaceRadius::Key(h), fill_by=fn() { mobile_tokens::theme(hit).accent_fill }, children=fn(cap : view::View) -> Unit {
      // (in a tactile look it does not shrink: it goes down into the lip under it)
      mobile_ui::pressable_sink_of(cap, by=hit, still=fn() { mobile_tokens::tactile(mobile_tokens::theme(cap)) })
      mobile_ui::pressable_key_lip(cap, by=hit, fn(th) { th.accent_fill })
      let _ = cap.height(view::Live::Is(Some(h))).center().points(view::Live::Is(false))
      let _ = mobile_ui::Padded(cap, x=mobile_tokens::Spacing::X2l, children=fn(c : view::View) -> Unit {
        let _ = mobile_ui::Label(c, text=fn() { label }, style=mobile_tokens::TextStyle::Body, ink=mobile_ui::Ink::OnAccentFill, weight_by=fn() {
          mobile_tokens::display_commit_weight(mobile_tokens::theme(c), mobile_tokens::w_commit)
        })
      })
    })
  })
}
```

Never: `on_press` on a bare node, a press look read from `pressed()` (read `press_shown()`, which is what the
helpers above do), a literal `dx` / `dy` to centre a glyph (`optical=true`), a hover-only state, a corner, a border
or a lip written for one product's look (`th.preset.button_shape` read in a component is the same mistake as a
colour literal: build on the helper that already follows it).

## 9. A phone on a wide window

The library is a phone's. On a tablet-wide or desktop-wide window, or in a web preview, what floats keeps a phone's
size by itself and is centred: a sheet at most 414pt wide (`sheet_most_w`, `sheet_side_in`), a dialog or alert 360pt
(`dialog_most_w`), a tray or keyboard card 414pt (`tray_side_in`), a docking window 430pt (`dock_side_in`), a toast
360pt, a menu or popover 300pt. Nothing in app code stretches them. To show a whole app at a phone's size inside a
wider page, mount it in a phone-sized box and say what the device would: the platform and the safe area. Overlays
keep to the room their own layer is laid out in, so sheets and menus stay inside the frame.

```pion
///| `app` at an iPhone's 393 x 852, as a wide window's preview shows it.
#render_thread
pub fn MyPhoneFrame(parent : view::View, app~ : (view::View) -> Unit) -> view::View {
  parent.box(fn(screen : view::View) -> Unit {
    let _ = screen.size(393.0, 852.0).radius(view::Live::Is(mobile_tokens::r_display)).clips(view::Live::Is(true))
    mobile_tokens::provide_theme(screen, fn() { false })
    mobile_tokens::provide_platform(screen, mobile_tokens::MobilePlatform::Ios)
    mobile_tokens::provide_safe_area(screen, 59.0, 34.0)
    let _ = screen.ground(view::Live::By(fn() { mobile_tokens::theme(screen).canvas }))
    app(screen)
  })
}
```

(The frame itself is a host's chrome, not a page: it is the one place here that styles a node. `provide_theme` gives
the default look; an app with a look of its own says `mobile_tokens::provide_preset(screen, fn() { look })` there
instead.) The iPad idiom for
two levels side by side is `SplitView`: a sidebar and a detail from 700pt wide, one `NavStack` below that.

## 10. Prove it: tests and pictures

A screen is not done when it compiles. Each screen ships a test that holds it to the platform (light and dark, iOS
and Android) and to stillness at rest, and its pictures are taken by the offscreen renderer at 3x, never from a simulator or a browser.

```pion test
import "mobile_audit"
import "mobile_tokens"
import "mobile_ui"
import "signals"
import "ui"
import "view"

///| `build` as a phone shows it: a look (the library's own unless `look` says a product's), light or dark, a platform
///| and a safe area (59 over, 34 under, an iPhone's). The default preset is `provide_theme`'s look, value for value.
fn my_test_phone(
  build : (view::View) -> Unit,
  dark~ : Bool = false,
  android~ : Bool = false,
  w~ : Double = 393.0,
  look~ : mobile_tokens::MobilePreset = mobile_tokens::MobilePreset::default(),
) -> ui::Tester {
  ui::Tester::tree(fn(root : view::View) {
    let _ = root.box(fn(p : view::View) -> Unit {
      mobile_tokens::provide_preset(p, fn() { look.with_dark(dark) })
      mobile_tokens::provide_platform(p, if android { mobile_tokens::MobilePlatform::Android } else { mobile_tokens::MobilePlatform::Ios })
      mobile_tokens::provide_safe_area(p, 59.0, 34.0)
      let _ = p.fill()
      build(p)
    })
  }, w~, h=852.0, platform=if android { 2 } else { 1 }, dark~)
}

test "my app: native in light and dark, on iOS and Android, at 320 and 430 wide, and quiet at rest" {
  for look in [(false, false), (true, false), (false, true), (true, true)] {
    let (dark, android) = look
    for w in [320.0, 393.0, 430.0] {
      let t = my_test_phone(fn(p) { let _ = MyApp(p) }, dark~, android~, w~)
      let _ = t.frames(60, ms=16.0)
      mobile_audit::assert_mobile_native(t, label="my app dark \{dark} android \{android} at \{w}", android~)
      mobile_audit::assert_idle_quiet(t, label="my app dark \{dark} android \{android} at \{w}")
      t.dispose()
    }
  }
}

test "my app: a row pushes its page, the action circle opens its sheet, and Android's Back takes each away" {
  let t = my_test_phone(fn(p) { let _ = MyApp(p) }, android=true)
  let _ = t.frames(30, ms=16.0)
  t.click(view::Role::Button, label="Home item 1")
  let _ = t.frames(60, ms=16.0)
  debug_assert(t.all(view::Role::Button, label="Back").length() == 1, "pushed")
  mobile_audit::assert_mobile_native(t, label="pushed", android=true)
  t.back()
  let _ = t.frames(60, ms=16.0)
  debug_assert(t.all(view::Role::Button, label="Back").length() == 0, "popped")
  // (the action circle opens the sheet; Back closes it before anything under it)
  t.click(view::Role::Button, label="New reminder")
  let _ = t.frames(90, ms=16.0)
  debug_assert(t.all(view::Role::Button, label="Save").length() == 1, "sheet up")
  mobile_audit::assert_mobile_native(t, label="sheet", android=true)
  mobile_audit::assert_idle_quiet(t, label="sheet")
  t.back()
  let _ = t.frames(90, ms=16.0)
  debug_assert(t.all(view::Role::Button, label="Save").length() == 0, "sheet closed by Back")
  mobile_audit::assert_idle_quiet(t, label="closed")
  t.dispose()
}

test "my key: a capsule in the library's own look, a rounded key going down into its lip in a tactile one" {
  let look = signals::signal(mobile_tokens::MobilePreset::default())
  let t = ui::Tester::tree(fn(root : view::View) {
    let _ = root.box(fn(p : view::View) -> Unit {
      mobile_tokens::provide_preset(p, fn() { look.get() })
      mobile_tokens::provide_platform(p, mobile_tokens::MobilePlatform::Ios)
      mobile_tokens::provide_safe_area(p, 59.0, 34.0)
      let _ = mobile_ui::Screen(p, children=fn(s : view::View) -> Unit {
        let _ = mobile_ui::Spacer(s, h=fn() { mobile_tokens::safe_top(s) + mobile_tokens::bar_h })
        let _ = mobile_ui::PageInset(s, children=fn(d : view::View) -> Unit {
          let _ = MyKey(d, label="Check", on_press=fn() { () })
        })
      })
    })
  }, w=393.0, h=852.0, platform=1)
  let _ = t.frames(10, ms=16.0)
  let key = fn() {
    let mut found : Option[view::Drawn] = None
    for d in t.drawn() {
      if d.h == mobile_tokens::btn_m && d.radius > 0.0 {
        found = Some(d)
      }
    }
    match found { Some(d) => d; None => abort("no key") }
  }
  let tree = match ui::view_tree() { Some(tr) => tr; None => abort("no tree") }
  let own = mobile_tokens::Theme::from_preset(look.get())
  debug_assert(key().radius == mobile_tokens::r_capsule(mobile_tokens::btn_m) && key().ground == own.accent_fill, "a capsule in the accent's fill")
  debug_assert(tree.shadows_of(key().id).length() == 0, "no lip")
  mobile_audit::assert_mobile_native(t, label="my key")
  // (the look turned: the same key, nothing laid out)
  look.set(mobile_tokens::MobilePreset::playful_tactile(0x58CC02FFL))
  let _ = t.frame(ms=16.0)
  debug_assert(t.frame_perf().laid == 0, "a look switched lays nothing out")
  let _ = t.frames(4, ms=16.0)
  let rest = key()
  let lips = tree.shadows_of(rest.id)
  debug_assert(rest.radius == mobile_tokens::r_m && rest.ground == 0x58CC02FFL, "a rounded key in the brand's own green: \{rest.radius}")
  debug_assert(lips.length() == 1 && lips[0].dy == mobile_tokens::lip_depth && lips[0].color == mobile_tokens::lip_ink(0x58CC02FFL), "on its lip")
  // (pressed: down into the lip, as wide as it was, every frame composited)
  let (kx, ky) = (rest.x + rest.w / 2.0, rest.y + rest.h / 2.0)
  let _ = mobile_audit::assert_motion_composited(t, during=fn() { t.touch(0, kx, ky) }, frames=40, label="going down")
  debug_assert((key().y - rest.y - mobile_tokens::lip_press).abs() < 0.05 && (key().w - rest.w).abs() < 0.05, "down \{key().y - rest.y}")
  t.touch(2, kx, ky)
  let _ = t.frames(60, ms=8.0)
  mobile_audit::assert_mobile_native(t, label="my key, tactile")
  mobile_audit::assert_idle_quiet(t, label="my key at rest")
  t.dispose()
}

test "my chat and inbox: native and quiet" {
  for build in [fn(p : view::View) { let _ = MyChat(p) }, fn(p : view::View) { let _ = MyInbox(p) }] {
    let t = my_test_phone(build)
    let _ = t.frames(60, ms=16.0)
    mobile_audit::assert_mobile_native(t, label="screen")
    mobile_audit::assert_idle_quiet(t, label="screen")
    t.dispose()
  }
}
```

`assert_mobile_native` fails on: nested vertical scrolling, a target under 44pt / 48dp, words under 12pt, glass where
none was allowed, a block off the page's lines (`0` / `8` / `16` / `group_x` / `20`), a glyph off its capsule's
middle, a float nearer than 8pt to the window's sides, a large capsule (`Button(size=L)`) in a sheet's head or body
(its commit stands in its foot; among what it shows a button is `S` or `M`). `assert_idle_quiet` fails on any frame drawn at rest. For
motion you add, `mobile_audit::assert_motion_composited(t, during=fn() { ... })` fails on any frame of it that lays
something out, and `assert_host_driven_motion` proves an on-demand host is woken for it.

Pictures, in a program of its own that depends on Invar's `film` and `host` packages (it links the native renderer,
so it is not a member of your workspace and is run by hand):

```pion shots
import "film"
import "mobile_tokens"
import "view"

///| `build` drawn offscreen at 3x into `dir/name.png` in `look` (`MobilePreset::default()`: the library's own), light
///| or dark, iOS or Android.
fn my_shot(dir : String, name : String, look : mobile_tokens::MobilePreset, dark : Bool, android : Bool, build : (view::View) -> Unit) -> Bool {
  film::picture(fn(root : view::View) {
    mobile_tokens::provide_preset(root, fn() { look.with_dark(dark) })
    mobile_tokens::provide_platform(root, if android { mobile_tokens::MobilePlatform::Android } else { mobile_tokens::MobilePlatform::Ios })
    mobile_tokens::provide_safe_area(root, 59.0, 34.0)
    build(root)
  }, path="\{dir}/\{name}.png", w=393.0, h=852.0, scale=3.0, platform=if android { 2 } else { 1 }, dark~, at=1000.0)
}
```

Take every changed screen before and after, same size and data, in light and dark, and look at them at full size
before calling the change done: alignment to the page's lines, concentric corners, optical alignment & visual centre of
gravity (single glyphs centred with `optical=true`, asymmetric icon+text and text+chevron/close capsules visibly
tighter on the glyph end in a ~3:4 optical ratio rather than geometrically equal, `words_trim(true)` vertical centring,
first-line alignment beside wrapped text, baseline alignment across mixed type sizes), nothing cut, nothing under 12pt,
words that read, one solid commit (Layer A, in every look); in the default look, one accent and almost all neutral;
in a product's look, every choice its brief named, and beside the reference where one was to be matched
([STYLES.md](STYLES.md), "Review of a styled screen").

## 11. The same screens in a product's look

Nothing above changes when a product has a style of its own. The look is one `MobilePreset` in the app's one look
file, provided once at the root (`mobile_tokens::provide_preset(root, fn() { look.with_dark(ui::system_dark()) })`),
and every recipe on this page is then drawn in it: the commit in the look's `cta` (the brand's own colour where
its fill is vivid), buttons in its shape and on its lip, cards and fields at its roundness and with its line, floats
at its finish, the tab bar as it says, titles at its display weight, springs in its feel. What part of a screen
says differently, it says by role (`provide_look` for a subtree, `Surface(tone=)`, `Button(style=)`), never by a
value. How to choose the preset from a brief, how to match an existing product 1:1, the conflict rules and seven
whole products are in [STYLES.md](STYLES.md). The proof is the same test in the look:

```pion test
import "mobile_audit"
import "mobile_tokens"
import "view"

test "my app in seven products' looks: the same screens native and quiet, light and dark, on iOS and Android" {
  let looks = [
    mobile_tokens::MobilePreset::fintech_crisp(),
    mobile_tokens::MobilePreset::brand_consumer(0x5B5BD6FFL),
    mobile_tokens::MobilePreset::warm_editorial(),
    mobile_tokens::MobilePreset::minimal_flat(),
    mobile_tokens::MobilePreset::oled_banking(),
    mobile_tokens::MobilePreset::vivid_money(0x9FE870FFL, on=0x163300FFL),
    mobile_tokens::MobilePreset::playful_tactile(0x58CC02FFL),
  ]
  for look in looks {
    for mode in [(false, false), (true, false), (false, true), (true, true)] {
      let (dark, android) = mode
      let t = my_test_phone(fn(p) { let _ = MyApp(p) }, dark~, android~, look~)
      let _ = t.frames(60, ms=16.0)
      let label = "\{look.to_pion()} android \{android}"
      mobile_audit::assert_mobile_native(t, label~, android~)
      mobile_audit::assert_idle_quiet(t, label~)
      // (a pushed page's foot commit, said `Ink` by the page: the ink of whichever look this is)
      t.click(view::Role::Button, label="Home item 1")
      let _ = t.frames(60, ms=16.0)
      mobile_audit::assert_mobile_native(t, label="pushed " + label, android~)
      mobile_audit::assert_idle_quiet(t, label="pushed " + label)
      t.dispose()
    }
  }
}
```
