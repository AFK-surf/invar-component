# invar-desktop patterns

Whole recipes for the screens a desktop app is made of. Every block below is a complete source file that was
type-checked (`pionc check`), formatted (`pionc fmt --check`) and, where a test or a picture is shown, run, against
the library with the compiler its CI pins. Copy a file, rename its pieces, keep its
structure.

Contents: [0 Project setup](#0-project-setup) · [1 The window](#1-the-window-sidebar-page-palette-toasts) ·
[2 A form that validates](#2-a-form-that-validates) · [3 Overlays](#3-overlays-layers-and-where-the-keys-go) ·
[4 Data](#4-data-figures-a-chart-a-table) · [5 Agent chat](#5-agent-chat) · [6 The same in Pion-JSX](#6-the-same-in-pion-jsx) ·
[7 Proving it](#7-proving-it-tests-and-pictures)

Conventions used throughout:

- A component of your own follows the same protocol as the library's: `#render_thread`, first parameter
  `parent : view::View`, returns `view::View`, a `///|` doc comment.
- State is a `signals::Signal`; a component is given closures that read it (`fn() { s.get() }`) and told changes
  (`on_change=fn(v) { s.set(v) }`). Read a signal while building only through `signals::untracked` or `.untracked()`.
- Text fields are `ui::Field` (Invar's): made once, given to the control and, for focus on a label's click, to its
  `Field`.
- Every gap is `desktop_tokens::theme(v).gap(desktop_tokens::sp_*)` inside a `view::Live::By`: it follows the suite's
  density. No number, no colour, no radius is written in these files.
- The recipes are drawn in the default look (`SuitePreset::default()`), and none of them names it: each takes its
  preset from the window. Give the window another preset and every one of them is dressed in it whole. A look a
  product asked for (a style, a brand, a product type) is `STYLES.md`: one preset, a few role parameters, the same
  recipes.
- Example data is invented and uses `example.com`.

## 0 Project setup

```toml
[package]
name = "workspace_app"
version = "0.1.0"

[dependencies]
desktop_tokens = { git = "https://github.com/AFK-surf/invar-ui.git", rev = "<sha>", subdir = "packages/desktop_tokens" }
desktop_ui = { git = "https://github.com/AFK-surf/invar-ui.git", rev = "<sha>", subdir = "packages/desktop_ui" }
signals = { git = "https://github.com/AFK-surf/invar.git", rev = "89224651a8bfea68290f4b9fc840ebb40ca779f9", subdir = "packages/signals" }
view = { git = "https://github.com/AFK-surf/invar.git", rev = "89224651a8bfea68290f4b9fc840ebb40ca779f9", subdir = "packages/view" }
ui = { git = "https://github.com/AFK-surf/invar.git", rev = "89224651a8bfea68290f4b9fc840ebb40ca779f9", subdir = "packages/ui" }
host = { git = "https://github.com/AFK-surf/invar.git", rev = "89224651a8bfea68290f4b9fc840ebb40ca779f9", subdir = "packages/host" }
film = { git = "https://github.com/AFK-surf/invar.git", rev = "89224651a8bfea68290f4b9fc840ebb40ca779f9", subdir = "packages/film" }

[dev-dependencies]
desktop_audit = { git = "https://github.com/AFK-surf/invar-ui.git", rev = "<sha>", subdir = "packages/desktop_audit" }

[native]
allow_deps = ["film", "halt", "host", "hostapi"]

[render_thread]
enabled = true
```

- Pin the same Invar revision as the library's root `pion.toml` (the one above at the time of writing);
  `scripts/check_invar_rev.py` holds every manifest of the library to that one revision.
- Build with the compiler the library's CI pins (`PION_SHA` in `.github/workflows/ci.yml`), with `PIONC`, `PION_QBE`
  and `PION_RT_LIB` exported for it (`packages/playground/pion-env.sh` fetches and exports it). The recipes below were
  checked with that compiler and no other.
- A program that opens a window or draws a picture also needs the host's frameworks; copy the `[link.macos]` table
  from `packages/desktop_shots/pion.toml`.
- `film` is only for the pictures of §7.

The entry point, one window on one preset:

```pion
///| The app: one window, one preset.

import "desktop_tokens"
import "host"
import "signals"
import "ui"
import "view"

fn main() -> Int {
  host::install()
  ui::run("Workspace", fn(root : view::View) {
    // (the one preset of the app: the default look here, a product's own where one was asked for (`STYLES.md`); a
    // settings page sets it, every surface turns at once)
    let preset = signals::signal(desktop_tokens::SuitePreset::default().with_dark(ui::system_dark()))
    let _ = AppShell(root, preset~)
  })
  0
}
```

## 1 The window: sidebar, page, palette, toasts

```pion
///| The window: one suite, a sidebar beside the page, and the layers that belong to the window.

import "desktop_tokens"
import "desktop_ui"
import "signals"
import "view"

///| The sidebar's places.
fn shell_groups() -> Array[desktop_ui::SidebarGroup] {
  [
    desktop_ui::SidebarGroup::new("", items=[
      desktop_ui::SidebarItem::new("inbox", "Inbox", icon="inbox", badge="12"),
      desktop_ui::SidebarItem::new("drafts", "Drafts", icon="file-text"),
    ]),
    desktop_ui::SidebarGroup::new("Projects", items=[
      desktop_ui::SidebarItem::new("launch", "Launch plan", icon="folder", items=[
        desktop_ui::SidebarItem::new("launch-brief", "Brief"),
      ]),
    ], folds=true),
  ]
}

///| What the palette offers.
fn shell_commands() -> Array[desktop_ui::CommandItem] {
  let cmd = [desktop_tokens::KeyMod::Command]
  [
    desktop_ui::CommandItem::new("new", "New Draft", group="Create", glyph="file-plus", mods=cmd, shortcut="N"),
    desktop_ui::CommandItem::new("inbox", "Go to Inbox", group="Navigate", glyph="inbox", keywords=["mail"]),
    desktop_ui::CommandItem::new("dark", "Toggle Dark Mode", group="View", glyph="moon"),
  ]
}

///| The app's window in `preset`.
#render_thread
pub fn AppShell(root : view::View, preset~ : signals::Signal[desktop_tokens::SuitePreset]) -> view::View {
  let place = signals::signal("inbox")
  let rail = signals::signal(false)
  let palette = signals::signal(false)
  let toasts = desktop_ui::SonnerHost::new(key="app-toasts")
  root.box(fn(win : view::View) -> Unit {
    // (before `win` holds anything: every surface, glyph and word under it reads this one preset)
    desktop_tokens::provide_suite(win, fn() { preset.get() })
    let _ = win.fill().row(view::Live::Is(true)).ground(view::Live::By(fn() { desktop_tokens::theme(win).canvas }))
    let _ = desktop_ui::Sidebar(win, groups=fn() { shell_groups() }, selected=fn() { place.get() }, on_select=fn(id) { place.set(id) }, rail~)
    let _ = win.box(fn(page : view::View) -> Unit {
      let _ = page
      .grow(view::Live::Is(1.0))
      .min_width(view::Live::Is(Some(0.0)))
      .padding(view::Live::By(fn() {
        let x = desktop_tokens::theme(page).gap(desktop_tokens::page_x)
        (x, x, x, x)
      }))
      .gap(view::Live::By(fn() { desktop_tokens::theme(page).gap(desktop_tokens::sp_12) }))
      // (a column stretches what it holds across: lined up at its start, a button keeps its own width)
      .lines_up(view::Live::Is(Some(view::Along::Start)))
      let _ = desktop_ui::Title(page, text=fn() { if place.get() == "inbox" { "Inbox" } else { "Drafts" } }, level=3)
      let _ = desktop_ui::Button(page, label=fn() { "Save draft" }, on_press=fn() {
        let _ = toasts.show(fn() { "Draft saved" }, kind=desktop_ui::ToastKind::Success)
      })
    })
    // (window layers last: each draws in the window's root layer, wherever it is put)
    let _ = desktop_ui::CommandDialog(win, open=palette, items=shell_commands, on_select=fn(key) {
      match key {
        "inbox" => place.set("inbox")
        "dark" => preset.set(preset.get().with_dark(!preset.get().dark))
        _ => ()
      }
    })
    let _ = desktop_ui::Sonner(win, host=toasts)
  })
}
```

What makes this right:

- `provide_suite` is called before the window's box holds anything. Everything under it reads the one preset;
  setting the signal (the palette's "Toggle Dark Mode" here) turns every surface on the next frame with nothing laid
  out.
- The window's box paints the canvas. A page that paints no ground shows whatever is behind it.
- The page is the one that grows (`grow` 1, `min_width` 0); the sidebar keeps its own width (244pt, 48pt as a rail)
  and folds on `⌘B` by itself. Its `rail` signal is yours, so a page button may turn it too: do that inside
  `view::transition(fn() { rail.set(!rail.untracked()) })` so the page rides the sidebar's edge instead of jumping.
- A column stretches what it holds across. `lines_up(Start)` on the page keeps a `Button` at its own width (or put
  buttons in a row). A button stretched across a page is the commonest slip.
- Window layers go last and once: one `CommandDialog`, one `Sonner`. `CommandDialog` listens for `⌘K` (`Ctrl` `K` off
  a Mac) itself (`shortcut=true`); it opens and closes with no animation. `SonnerHost::show` can be called from any
  handler and returns the toast's id (`id=` replaces a toast in place: "Uploading…" turning into "Uploaded").
- The sidebar's `groups` is followed: read your own signals in it (`fn() { chats.get() }`) and a count, a row come or gone
  or another order is drawn at once, what is folded, the keys' place and how far it is scrolled kept by each row's `id`.
  It scrolls where its rows are taller than the window, and only the rows in sight are nodes: ten thousand cost what
  thirty do. Never make the sidebar again because its data changed.
- A resizable sidebar: put `Sidebar` in `desktop_ui::SplitView(win, sidebar=fn(s) { … }, detail=fn(d) { … })`.
- One `Ink` button per view: the main call to action (the default kind; drawn in ink by default, in the brand where
  the preset says `CtaSource::Accent`). Everything beside it is `Outline`, `Secondary` or `Ghost`, or a look by role
  (`style=desktop_tokens::ButtonStyle::new(tone, emphasis)`).
- The sidebar stands on its own grey by default; `look=desktop_ui::SidebarLook::Flush` puts it on the page's canvas,
  `Inverted` in the other look (a dark sidebar beside a light page), `Branded` on the brand's deep colour (the
  accent's where the preset says no brand), each with no colour said.
- A part of the window in another look (a dark hero, a high-contrast panel) is
  `desktop_tokens::provide_look(v, fn(held) { held.inverted() })` on that part's box before it holds anything, not a
  second preset.

## 2 Settings, and a form that is sent

Two different things. A setting holds as it is changed: rows on a page, no Save, no Cancel. A form is filled in and sent
together: an invitation, a sign-up, a payment, most often in a dialog.

### Settings

```pion
///| A page of settings: one row a setting, each holding as it is changed.

import "desktop_tokens"
import "desktop_ui"
import "signals"
import "ui"
import "view"

///| What the page shows and sets.
pub struct Profile {
  pub name : signals::Signal[String]
  pub mail : signals::Signal[String]
  pub picture : signals::Signal[Option[desktop_ui::ImagePicked]]
  pub digest : signals::Signal[Bool]
  pub look : signals::Signal[Int]
}

///| `notices`: where what was done is said, with the way back.
#render_thread
pub fn ProfilePage(parent : view::View, me~ : Profile, notices~ : desktop_ui::SonnerHost, on_mail~ : () -> Unit, on_delete~ : () -> Unit) -> view::View {
  let name = ui::Field::new(text=me.name.untracked())
  // (what is typed is kept as its field is left, or with Return; emptied, the name is back)
  let keep = fn() {
    let now = name.text().trim()
    if now != "" { me.name.set(now) }
    name.set(me.name.untracked())
  }
  let set_picture = fn(now : Option[desktop_ui::ImagePicked]) {
    let was = me.picture.untracked()
    me.picture.set(now)
    let done = if now is Some(_) { "Picture changed" } else { "Picture removed" }
    let _ = notices.show(fn() { done }, action=desktop_ui::NoticeAction::new(fn() { "Undo" }, fn() { me.picture.set(was) }))
  }
  desktop_ui::Page(parent, title=fn() { "Profile" }, width=desktop_ui::PageWidth::Settings, children=fn(page) {
    let _ = desktop_ui::Section(page, children=fn(card) {
      let _ = desktop_ui::Field(card, label=fn() { "Picture" }, children=fn(end) {
        let _ = desktop_ui::ImageWell(end, on_change=set_picture, content=fn() {
          match me.picture.get() {
            Some(p) => desktop_ui::AvatarContent::Image(p.src)
            None => desktop_ui::AvatarContent::Initials("LW")
          }
        })
      })
      let _ = desktop_ui::Field(card, label=fn() { "Name" }, children=fn(end) {
        let _ = desktop_ui::Input(end, field=name, on_submit=fn(_words) { keep() })
        end.reacts(fn() { name.focused() }, fn(on : Bool) { if !on { keep() } })
      })
      let _ = desktop_ui::Item(card, title=fn() { "Email" }, value=fn() { me.mail.get() }, on_press=on_mail)
    })
    let _ = desktop_ui::Section(page, title=fn() { "Preferences" }, children=fn(card) {
      let _ = desktop_ui::Field(card, label=fn() { "Theme" }, children=fn(end) {
        let _ = desktop_ui::Segmented(end, labels=fn() { ["System", "Light", "Dark"] }, selected=fn() { me.look.get() }, on_select=fn(i) { me.look.set(i) })
      })
      let _ = desktop_ui::Field(card, label=fn() { "Weekly digest" }, description=fn() { "What changed, on Monday morning" }, children=fn(end) {
        let _ = desktop_ui::Switch(end, on=fn() { me.digest.get() }, on_change=fn(on) { me.digest.set(on) })
      })
    })
    let _ = desktop_ui::Section(page, title=fn() { "Danger zone" }, children=fn(card) {
      let _ = desktop_ui::Field(card, label=fn() { "Delete account" }, description=fn() { "Deletes everything only you can see" }, children=fn(end) {
        let _ = desktop_ui::Button(end, label=fn() { "Delete…" }, kind=desktop_ui::ButtonKind::Destructive, on_press=on_delete)
      })
    })
  })
}
```

What makes this right:

- `Page(width=PageWidth::Settings)`, a `Section` for each group, a `Field` for each setting: no width, gap, padding or
  line of your own. Among a `Section`'s rows every control has its own width and gives way in a narrow window.
- What is to be changed is what is pressed: the picture itself (`ImageWell`), never a "Change picture" beside it. One
  control a row.
- It holds at once, so nothing is saved: what is easily taken back says so with an Undo, what cannot be asks first
  (`AlertDialogHost`; its button's words end in `…`).
- What opens somewhere else, or is only told, is an `Item`: `value` at its end, a chevron where it is pressed.
- Nothing is said twice: no `description` that says the label again, no heading over a single row that says the same.
- A setting that hangs on another stands under it and comes with it (`card.show(fn() { on.get() }, …)`); one that cannot
  be used now stays, `disabled=`, with the reason as its `description`.

### A form that is sent

```pion
///| An invitation: says what is wrong where it is wrong, once it was sent with it.

import "desktop_tokens"
import "desktop_ui"
import "signals"
import "ui"
import "view"

///| The roles a member may take.
fn form_roles() -> Array[desktop_ui::SelectOption] {
  [
    desktop_ui::SelectOption::new("owner", "Owner", group="Admin"),
    desktop_ui::SelectOption::new("editor", "Editor", group="Member"),
    desktop_ui::SelectOption::new("viewer", "Viewer", group="Member"),
  ]
}

///| A member's form: `on_send(name, address, role)` once nothing is wrong.
#render_thread
pub fn MemberForm(parent : view::View, on_send~ : (String, String, String) -> Unit, on_cancel~ : () -> Unit) -> view::View {
  let name = ui::Field::new()
  let mail = ui::Field::new()
  let role = signals::signal("editor")
  desktop_ui::Form(parent, label=fn() { "Invite a member" }, on_submit=fn() {
    on_send(name.text().trim(), mail.text().trim(), role.get())
  }, footer=fn(foot) {
    let _ = desktop_ui::Button(foot, label=fn() { "Cancel" }, on_press=on_cancel, kind=desktop_ui::ButtonKind::Outline)
    // (with no `on_press` a button sends the form it stands in)
    let _ = desktop_ui::Button(foot, label=fn() { "Send invitation" })
  }, children=fn(body) {
    let _ = desktop_ui::Field(body, label=fn() { "Name" }, required=true, children=fn(slot) {
      let _ = desktop_ui::Input(slot, field=name)
    })
    let _ = desktop_ui::Field(body, label=fn() { "Email" }, required=true, description=fn() { "The invitation goes here." }, validate=fn() {
      if mail.text().contains("@") { None } else { Some("Enter an address like lin@example.com.") }
    }, children=fn(slot) {
      let _ = desktop_ui::Input(slot, field=mail, placeholder=fn() { "lin@example.com" })
    })
    let _ = desktop_ui::Field(body, label=fn() { "Role" }, children=fn(slot) {
      let _ = desktop_ui::Select(slot, options=form_roles, value=fn() { Some(role.get()) }, on_change=fn(v) { role.set(v) })
    })
  })
}
```

What makes this right:

- Every control stands in a `Field`, and nothing is told twice: the control is named, described, drawn wrong and off as
  its field says (`label`, `description`, `error`, `disabled`, `required`). A control on its own is told with its own
  `label=`, `invalid=` and `disabled=`.
- The form checks itself as it is sent: a `required` field with nothing in it and a `validate` that says something each say so
  under their control, the first has the keys, the foot counts them, and `on_submit` is not told. Nothing is wrong while a
  person types their first letter. There is no "tried" to keep, no guard in `on_submit`, no button turned off till all is
  filled in. A field in a section that is folded opens it (`Collapsible`, `DisclosureGroup`, `Accordion`). What is not made
  is not asked: a tab that is not chosen, a `show` that is off.
- An error says what to do ("Enter an address like …"). It takes the description's line; under a field with none it adds one.
- `error=` is for what only the app can tell (a server's answer): drawn as long as it says something, it stops nothing.
- One way to send: the foot's button with no `on_press`, Return wherever nothing else has a use for it, `⌘Return` anywhere in
  the form. The commit comes last, as the main call to action (`Ink`); Cancel before it (`Outline`).
- In a `Dialog`, a `Sheet` or a `Drawer` there is no `Form` to send: put the `Field`s in it, and its `Primary` answer sends
  them the same way. So does a `WizardStepper`'s `Next` with those of its step (`validate` is for what no field holds).
- While it is being sent: `loading=` on that button, and `disabled=` on the `Form`, which turns off all it holds, once. Cancel,
  at the foot, stays.
- Two fields side by side: a `row` with a gap round them. A text field takes the room there is, a `Select` is as wide as its
  words, `.width(…)` said on a `Field` stands. Two that are to go one under the other in a narrow window stand in a `grid` of
  two columns with a least width.
- `FormLayout::Horizontal` puts the labels in a column at the start, for a long form that is a page of its own; `Vertical`
  (the default) puts each over its control.
- Sizes: `FieldSize::M` (32pt) by default; `S` (28pt) in a toolbar or a popover; `L` (36pt) for a sign-in's lead field.
- How a field stands and shows the keys is the preset's, never the form's: outlined with a deep grey line by default,
  the well's grey with no edge where it says `FieldStyle::Filled`, the accent's 1.5pt frame inside the box where it
  says `FocusRingStyle::Accent` (`STYLES.md` §2.3). Both of these pages are dressed in either with no change.

## 3 Overlays: layers and where the keys go

```pion
///| What floats over a page: each kind at its own layer, each handing the keys back as it goes.

import "desktop_tokens"
import "desktop_ui"
import "signals"
import "ui"
import "view"

///| A project's row of actions with everything that opens from it.
#render_thread
pub fn ProjectActions(parent : view::View, on_delete~ : () -> Unit) -> view::View {
  let rename = desktop_ui::DialogHost::new()
  let confirm = desktop_ui::AlertDialogHost::new()
  let filters = desktop_ui::SheetHost::new()
  let called = signals::signal("Launch plan")
  let name = ui::Field::new()
  let view_open = signals::signal(false)
  let owner : signals::Signal[Option[String]] = signals::signal(None)
  let done = signals::signal(true)
  let tips = desktop_ui::TipGroup::new()
  let entries = fn() -> Array[desktop_ui::MenuEntry] {
    [
      desktop_ui::MenuEntry::header("Project"),
      desktop_ui::MenuEntry::item("Rename…", icon="pencil", mods=[desktop_tokens::KeyMod::Command], key="R", on_press=fn() {
        name.set(called.get())
        rename.show(title=fn() { "Rename project" }, message=fn() { "Links to it keep working." }, actions=[
          desktop_ui::DialogAction::new(fn() { "Cancel" }, on_press=fn() { () }),
          // (the main answer sends the fields it holds: with no name given it is not run, and the dialog says so and stays)
          desktop_ui::DialogAction::new(fn() { "Rename" }, kind=desktop_ui::DialogActionKind::Primary, on_press=fn() { called.set(name.text().trim()) }),
        ], body=fn(v) {
          let _ = desktop_ui::Field(v, label=fn() { "Name" }, required=true, children=fn(f) {
            let _ = desktop_ui::Input(f, field=name)
          })
        })
      }),
      desktop_ui::MenuEntry::check("Show completed", checked=fn() { done.get() }, on_toggle=fn(v) { done.set(v) }),
      desktop_ui::MenuEntry::rule(),
      desktop_ui::MenuEntry::item("Delete…", icon="trash", destructive=true, on_press=fn() {
        confirm.show(title=fn() { "Delete “\{called.get()}”?" }, message=fn() { "Its 24 files go for good. This can’t be undone." }, confirm_label=fn() { "Delete project" }, on_confirm=on_delete)
      }),
    ]
  }
  parent.box(fn(row : view::View) -> Unit {
    let _ = row
    .row(view::Live::Is(true))
    .lines_up(view::Live::Is(Some(view::Along::Middle)))
    .gap(view::Live::By(fn() { desktop_tokens::theme(row).gap(desktop_tokens::sp_8) }))
    // (a tip per control of one group: the next one's shows at once as the pointer goes along the row)
    let _ = desktop_ui::Tooltip(row, text=fn() { "Filters" }, group=tips, children=fn(w) {
      let _ = desktop_ui::IconButton(w, icon="filter", label=fn() { "Filters" }, on_press=fn() { filters.open() })
    })
    let _ = desktop_ui::Popover(row, open=view_open, label=fn() { "View options" }, trigger=fn(t) {
      let _ = desktop_ui::Button(t, label=fn() { "View" }, on_press=fn() { view_open.set(!view_open.get()) }, kind=desktop_ui::ButtonKind::Outline, icon="sliders")
    }, content=fn(card) {
      let _ = desktop_ui::Switch(card, label=fn() { "Show completed" }, on=fn() { done.get() }, on_change=fn(v) { done.set(v) })
    })
    let _ = desktop_ui::DropdownMenu(row, label=fn() { "More actions" }, entries~, feel=desktop_ui::PressFeel::RowWash, along=view::Along::End, trigger=fn(t) {
      let _ = t.fixed(desktop_tokens::mark_28, desktop_tokens::mark_28).center()
      let _ = desktop_ui::Glyph(t, name="more-horizontal", ink=desktop_ui::Ink::Secondary)
    })
    // (the modal layers: one of each for the page, opened from anywhere through its host)
    let _ = desktop_ui::Sheet(row, host=filters, title=fn() { "Filters" }, description=fn() { "Narrow the board down." }, actions=[
      desktop_ui::DialogAction::new(fn() { "Reset" }, on_press=fn() { owner.set(None) }),
      desktop_ui::DialogAction::new(fn() { "Done" }, on_press=fn() { () }, kind=desktop_ui::DialogActionKind::Primary),
    ], children=fn(v) {
      // (a select inside a sheet: its card floats over the sheet, Escape closes the card first, then the sheet)
      let _ = desktop_ui::Select(v, label=fn() { "Owner" }, placeholder=fn() { "Anyone" }, options=fn() {
        [desktop_ui::SelectOption::new("ada", "Ada Park"), desktop_ui::SelectOption::new("lin", "Lin Wu")]
      }, value=fn() { owner.get() }, on_change=fn(id) { owner.set(Some(id)) })
    })
    let _ = desktop_ui::Dialog(row, host=rename)
    let _ = desktop_ui::AlertDialog(row, host=confirm)
  })
}
```

Choosing the layer:

| Need | Component | Dismissed by |
|---|---|---|
| A name or a shortcut | `Tooltip` | the pointer leaving, any press, Escape |
| A preview on hover | `HoverCard` | the pointer leaving both, Escape |
| A little interactive content beside a control | `Popover` | Escape, a press outside |
| Acts on a thing | `DropdownMenu` / `ContextMenu` | Escape, a press outside, a choice |
| One of a list | `Select` / `Combobox` | Escape, a press outside, a choice |
| A short modal task or question | `Dialog` | Escape, the ×, the scrim, an answer |
| A destructive confirmation | `AlertDialog` | only an answer, or Escape (which cancels); never the scrim |
| A longer task beside the page | `Sheet` | Escape, the ×, the scrim, an answer |
| Every command by typing | `CommandDialog` | Escape (empties the search first), the scrim, a choice |

What the library does for you, and what you must not undo:

- Hosts. A `Dialog`, `AlertDialog`, `Sheet`, `Drawer`, `MorphTray` or `ShareDialog` is put once and opened through its
  host from any handler, a menu's row included. It draws in a layer of the window's root, so where you put it does
  not matter and nothing that clips its parent cuts it.
- A short window. What a panel holds between its title and its answers scrolls where the window is too short for it; the
  title and the answers stay where they are, and a control the keys reach comes into sight. Put no scroll of your own
  round a panel's body.
- Stacking. A menu, a dropdown and the modal layers draw over the whole window. Floating cards (`Popover`,
  `HoverCard`, `Tooltip`, a reaction picker) are drawn in the order they first open; where a hover card must stay under
  a menu, give each kind a `FloatLayer` (`FloatLayerHost(page, layer~)`, the lower first) and pass it as `layer=`.
- Escape closes the innermost first. With the sheet above open and its select open, Escape closes the select and the
  keys are back on the select; Escape again closes the sheet and the keys are back on the button that opened it
  (held by the test in §7).
- Focus goes into a modal as it opens and is kept in it: to the first control of what it holds (a dialog's field, ready
  to be typed in), else to its first answer (an alert's Cancel), else to its ×; nothing
  under it takes a press, a key or the focus. A popover, a palette and a menu take it as they open too (a hover card, a
  tip and a navigation menu do not: ↓ goes into its panel). On the first frame any of them closes the focus is back on
  what opened it, or on what had it before where code did; its ring shows only where the keys were used last. Never call
  `ask_focus` for it, nor remember who had it.
- From the first frame of its way out an overlay takes no press: a press on what is under the fading card reaches it.
- `AlertDialog` starts on Cancel, so Return or Space cancels, never destroys. Name the act in the button ("Delete
  project"), never "OK" or "Yes". Prefer doing a reversible act at once and offering Undo in a toast.
- A menu's row that opens something more ends in an ellipsis ("Rename…"); shortcuts are `mods` + `key`, written as the
  platform writes them; a destructive row is `destructive=true` and stands last under a rule.
- A menu opens in the look the preset gives its menus: its opener's, the other one (`MenuLook::Inverted`: a dark menu
  over a light window) or liquid glass, its lit row a quiet wash or the accent's fill (`MenuAccent::Bold`). The
  library says it as a preset on the menu's own layer (`SuitePreset::menu_preset`); a page never dresses a menu.
- Give the tips of one row of controls one `TipGroup`: after the first has shown (500 ms), the next shows at once.
- Never build a floating card from a `Surface` and an absolute position: you lose placement, flipping, the layer,
  dismissal, focus return and the first-frame release.

## 4 Data: figures, a chart, a table

```pion
///| A page of figures: headline cards, one chart, one table.

import "desktop_tokens"
import "desktop_ui"
import "signals"
import "view"

///| One invoice.
pub struct Invoice {
  id : String
  customer : String
  status : String
  amount : Double
}

///| The invoices page over `rows`; `weekly` (followed) the billed total of each of the last eight weeks.
#render_thread
pub fn InvoicesPage(parent : view::View, rows~ : Array[Invoice], weekly~ : () -> Array[Double]) -> view::View {
  let chosen : signals::Signal[Array[String]] = signals::signal([])
  let money = desktop_ui::figure_format(decimals=2, prefix="$")
  let total = fn() -> Double {
    let mut sum = 0.0
    for r in rows {
      sum = sum + r.amount
    }
    sum
  }
  let columns = [
    desktop_ui::DataColumn::new("customer", "Customer", cell=fn(i) { rows[i].customer }),
    desktop_ui::DataColumn::new("status", "Status", cell=fn(i) { rows[i].status }, width=120.0),
    desktop_ui::DataColumn::new(
      "amount",
      "Amount",
      cell=fn(i) { desktop_ui::figure_text(rows[i].amount, money) },
      align=desktop_ui::TableAlign::End,
      width=120.0,
      compare=fn(a, b) {
        if rows[a].amount < rows[b].amount { -1 } else if rows[a].amount > rows[b].amount { 1 } else { 0 }
      },
    ),
  ]
  parent.box(fn(page : view::View) -> Unit {
    let gap = fn(step : Double) -> view::Live[Double] { view::Live::By(fn() { desktop_tokens::theme(page).gap(step) }) }
    let _ = page.gap(gap(desktop_tokens::sp_16))
    let _ = page.box(fn(cards : view::View) -> Unit {
      let _ = cards.row(view::Live::Is(true)).gap(gap(desktop_tokens::sp_12))
      let _ = desktop_ui::MetricCard(cards, label=fn() { "Billed" }, value=total, trend=weekly, format=money, change=fn() { 0.124 }, caption=fn() { "vs last week" })
      let _ = desktop_ui::StatCard(cards, label=fn() { "Open invoices" }, value=fn() { rows.length().to_double() }, glyph="file-text")
    })
    let _ = desktop_ui::ChartContainer(page, title=fn() { "Billed by week" }, description=fn() { "Last eight weeks" }, children=fn(body) {
      let _ = desktop_ui::BarChart(body, data=fn() { [desktop_ui::chart_data("billed", weekly(), label="Billed")] }, categories=fn() { ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8"] }, format=money)
    })
    let _ = desktop_ui::DataTable(
      page,
      label=fn() { "Invoices" },
      columns=fn() { columns },
      count=fn() { rows.length() },
      row_id=fn(i) { rows[i].id },
      selected=fn() { chosen.get() },
      on_select=fn(ids) { chosen.set(ids) },
      actions=[desktop_ui::DataTableAction::new("download", fn() { "Download" }, on_press=fn(_i) { () })],
      page_size=20,
      placeholder=fn() { "Filter invoices" },
    )
  })
}
```

What makes this right:

- `DataTable` owns filtering, sorting, column toggles, selection, row actions and paging; it makes only the rows in
  sight (plus 4 each side), so ten rows and a million cost the same. Give it `count`, a stable `row_id`, and each
  column's `cell` by row index. Sorting compares the cells' words unless a column gives `compare` (amounts, dates).
- Amounts stand at the column's end (`TableAlign::End`) with a fixed width, formatted by one `figure_format`: digits
  are tabular, so a column lines up.
- A chart stands in a `ChartContainer` (title, description, optional `end` and `foot`). Series are
  `chart_data(key, values, label=…)`; colours come from the preset's chart colour (`ChartTone::C1 … C5`), never
  picked by hand. The axis takes the same `format` as the table.
- `MetricCard` is a figure, its change and a sparkline; `change` is a share (0.124 is 12.4%), coloured by
  `up_is_good`. `StatCard` is the same without the sparkline. Their figures are as heavy as the preset's display
  weight says (700 by default, 800 or 900 under `DisplayWeight::Bold` or `Black`): pass no weight.
- A dozen static rows do not need a `DataTable`: write a `Table` part by part. Label and value pairs are a `DataList`.
- Do not put a `DataTable` inside another vertical scroller: a scroll in a scroll fails `assert_desktop_native`. Give
  the table the page's remaining height (`body_h`) or let the page be the one scroller of short content.

## 5 Agent chat

```pion
///| An agent conversation: a windowed scroller of turns over a composer.

import "desktop_tokens"
import "desktop_ui"
import "signals"
import "ui"
import "view"

///| One turn of the conversation: `key` stays the same as long as it is the same turn.
pub struct Turn {
  key : String
  role : desktop_ui::MessageRole
  text : String
  thinking : Bool
  ///| How long it thought, in seconds.
  seconds : Int
}

///| The conversation `turns` (followed, oldest first); `running` while the agent still answers.
#render_thread
pub fn AgentChat(
  parent : view::View,
  turns~ : () -> Array[Turn],
  running~ : () -> Bool,
  on_send~ : (String) -> Unit,
  on_stop~ : () -> Unit,
  on_retry~ : (String) -> Unit,
) -> view::View {
  let field = ui::Field::new()
  let mode = signals::signal(0)
  let scroller = desktop_ui::MessageScrollerHost::new()
  let modes = [desktop_ui::ComposerMode::new("doc-checklist", "Plan"), desktop_ui::ComposerMode::new("code", "Build")]
  let turn_of = fn(key : String) -> Option[Turn] {
    for t in turns() {
      if t.key == key {
        return Some(t)
      }
    }
    None
  }
  let newest = fn() -> String {
    let all = turns()
    if all.length() == 0 { "" } else { all[all.length() - 1].key }
  }
  parent.box(fn(col : view::View) -> Unit {
    let _ = col.fill().gap(view::Live::By(fn() { desktop_tokens::theme(col).gap(desktop_tokens::sp_12) }))
    let _ = col.box(fn(list : view::View) -> Unit {
      // (the scroller takes the room it is given: bound it, or it grows with its messages and never scrolls)
      let _ = list.fill()
      let _ = desktop_ui::MessageScroller(list, host=scroller, keys=fn() {
        let keys : Array[String] = []
        for t in turns() {
          keys.push(t.key)
        }
        keys
      }, row=fn(slot, key, enters) {
        // (built once for a key: its role read once, its words followed)
        let role = match signals::untracked(fn() { turn_of(key) }) {
          Some(t) => t.role
          None => desktop_ui::MessageRole::System
        }
        let words = fn() { match turn_of(key) { Some(t) => t.text; None => "" } }
        match role {
          desktop_ui::MessageRole::Assistant => {
            let _ = desktop_ui::AiAnswer(
              slot,
              text=words,
              streaming=fn() { running() && newest() == key },
              thinking=fn() { match turn_of(key) { Some(t) => t.thinking; None => false } },
              seconds=fn() { match turn_of(key) { Some(t) => t.seconds; None => 0 } },
              on_copy=fn() { ui::clipboard_set_then(words(), fn(_ok) { () }) },
              on_retry=fn() { on_retry(key) },
            )
          }
          _ => { let _ = desktop_ui::Message(slot, role~, text=words, enters~) }
        }
      })
    })
    let _ = desktop_ui::AgentComposer(
      col,
      field~,
      on_send=fn(words) {
        on_send(words)
        scroller.to_end()
      },
      modes=fn() { modes },
      mode=fn() { mode.get() },
      on_mode=fn(i) { mode.set(i) },
      running~,
      on_stop~,
      placeholder=fn() { "Ask the agent" },
    )
  })
}
```

What makes this right:

- `MessageScroller` is windowed and keyed: `keys` (oldest first) names the turns, `row` builds one turn in its own
  node and is told whether it comes in just now (`enters`, which drives `Bubble`'s entrance). It opens at the newest
  and follows it while the reader is there; scrolled up, it stays and shows a button back to the newest.
- The scroller takes the room it is given. Its parent must be bounded (`fill()` here), or it grows with its messages
  and never scrolls.
- A row is built once for a key. Read what is fixed for the turn once (`signals::untracked`), and give what changes
  (the streamed words) as a closure the component follows.
- `AiAnswer` is an assistant's turn whole: one quiet thinking line, the words fading in as they stream, and its
  actions once all of it has come. A person's own turn is a `Message` (a pill-grey bubble at the row's end, at most
  78% of it). An assistant's words run open on the canvas, with no bubble and no avatar.
- `AgentComposer` sends on Return (Shift-Return a new line), empties its field itself, and turns its send disc into a
  stop square while `running`. It grows from 1 to 8 lines on the compositor; never set its height.
- Call `scroller.to_end()` after a send so the reader is taken to their own message.
- Other pieces of the suite: `ChatMarker` (unread, a day), `MessageGroup` (one author's run), `MessageActions`,
  `CitedAnswer`, `ReasoningSummary`, `ModelPicker`, `QuestionCard`, `VoiceSession`.

## 6 The same in Pion-JSX

Every component follows the Pion-JSX protocol, so the tag form works on all of them:

```pion
///| The same components written as Pion-JSX tags.

import "desktop_tokens"
import "desktop_ui"
import "signals"
import "ui"
import "view"

///| A card that renames a project.
#render_thread
pub fn RenameCard(parent : view::View, on_rename~ : (String) -> Unit) -> view::View {
  let name = ui::Field::new(text="Launch plan")
  let empty = fn() { name.text().trim() == "" }
  <desktop_ui::Card in={parent} style={.CardRaised}>
    <desktop_ui::CardHeader title=>{ "Rename project" } description=>{ "Links to it keep working." } />
    <desktop_ui::Field label=>{ "Name" } error=>{ if empty() { Some("Enter a name.") } else { None } }>
      <desktop_ui::Input field={name} />
    </desktop_ui::Field>
    <desktop_ui::CardFooter>
      <desktop_ui::Button label=>{ "Cancel" } on_press=>{ () } kind={.Outline} />
      <desktop_ui::Button label=>{ "Rename" } on_press=>{ on_rename(name.text().trim()) } disabled={empty} />
    </desktop_ui::CardFooter>
  </desktop_ui::Card>
}
```

| Call form | Tag form |
|---|---|
| `desktop_ui::Card(parent, …)` | the root tag takes its parent: `<desktop_ui::Card in={parent} …>`; nested tags take theirs from the tag round them |
| `label=fn() { "Save" }` (a closure the component follows) | `label=>{ "Save" }` |
| `on_press=fn() { … }` | `on_press=>{ … }` |
| `on_change=fn(s) { … }` (a closure with arguments), a closure held in a name | `on_change={fn(s : String) { … }}`, `disabled={empty}` |
| `icon="save"`, `required=true` | `icon="save"`, a bare `required` |
| `kind=desktop_ui::ButtonKind::Outline` | `kind={.Outline}` |
| `children=fn(c) { … }` | nested tags |

Both forms compile to the same calls. The library's own sources and playground use the call form; pick one per file.

## 7 Proving it: tests and pictures

### 7.1 Tests

A screen is tested through `ui::Tester` with `desktop_audit`'s gates. This file ran green against §1:

```pion
import "desktop_audit"
import "desktop_tokens"
import "signals"
import "ui"
import "view"

test "shell: native, quiet at rest, and the sidebar folds within the 240 Hz budget" {
  let preset = signals::signal(desktop_tokens::SuitePreset::default())
  let t = ui::Tester::tree(fn(root : view::View) { let _ = AppShell(root, preset~) }, w=1280.0, h=800.0, dark=false, platform=0)
  let _ = t.frames(30, ms=16.0)
  // (what a desktop screen never is: nested scrolls, targets under 24pt, words under 11pt, click-through controls)
  desktop_audit::assert_desktop_native(t, label="shell")
  desktop_audit::assert_aligned(t, label="shell")
  desktop_audit::assert_hover_hygiene(t, label="shell")
  // (at rest nothing is drawn: idle == 0 over two seconds)
  desktop_audit::assert_idle_quiet(t, label="shell at rest")
  // (the sidebar folding into its rail lays nothing out after its first frame: laid == 0 at 4.167 ms a frame)
  let _ = desktop_audit::assert_240hz_budget(t, during=fn() { t.tap_by_name("Collapse sidebar") }, label="sidebar to rail")
  // (a look switched while the window is up lays nothing out at all)
  let _ = desktop_audit::assert_motion_composited(t, during=fn() { preset.set(preset.get().with_dark(true)) }, exempt=0, label="dark")
  desktop_audit::assert_idle_quiet(t, label="shell after")
  t.dispose()
}
```

And this one against §3, pressing only keys:

```pion
import "desktop_audit"
import "desktop_tokens"
import "ui"
import "view"

test "overlays: Escape closes the innermost first and the keys go back to what opened each" {
  let t = ui::Tester::tree(fn(root : view::View) {
    let _ = root.box(fn(p : view::View) -> Unit {
      desktop_tokens::provide_suite(p, fn() { desktop_tokens::SuitePreset::default() })
      let _ = p.fill().padding(view::Live::Is((desktop_tokens::sp_24, desktop_tokens::sp_24, desktop_tokens::sp_24, desktop_tokens::sp_24)))
      let _ = ProjectActions(p, on_delete=fn() { () })
    })
  }, w=1280.0, h=800.0, dark=false, platform=0)
  let _ = t.frames(30, ms=16.0)
  let focus = fn() -> String { match t.focused() { Some(n) => n.label; None => "" } }
  let sheet_up = fn() -> Bool { t.query(view::Role::Button, label="Done") is Some(_) }
  // (the sheet, opened with the keys: Tab onto its button, Return)
  t.tab()
  let _ = t.frames(4, ms=16.0)
  debug_assert(focus() == "Filters", "Tab reaches the filter button: \{focus()}")
  t.key(ui::key_code_enter)
  let _ = t.frames(60, ms=16.0)
  debug_assert(sheet_up(), "the sheet is up")
  debug_assert(focus() == "Owner", "the keys went into the sheet, onto the first control of what it holds: \{focus()}")
  // (that select opened with ↓: Escape closes the select alone, the keys back on its trigger)
  t.key(ui::key_code_down)
  let _ = t.frames(30, ms=16.0)
  t.key(ui::key_escape)
  let _ = t.frames(30, ms=16.0)
  debug_assert(sheet_up(), "Escape closed the select, not the sheet")
  debug_assert(focus() == "Owner", "the keys are back on the select: \{focus()}")
  // (Escape again closes the sheet, the keys back on the button that opened it)
  t.key(ui::key_escape)
  let _ = t.frames(60, ms=16.0)
  debug_assert(!sheet_up(), "the sheet has gone")
  debug_assert(focus() == "Filters", "the keys are back on the filter button: \{focus()}")
  desktop_audit::assert_idle_quiet(t, label="overlays")
  t.dispose()
}
```

| Gate | Fails a screen that has |
|---|---|
| `assert_desktop_native(t)` | a vertical scroll inside another, glass nobody asked for, a pointer target under 24pt, words under 11pt, words crowding a corner, a cut shadow, a transparent control that still takes the click |
| `assert_aligned(t)` | a double indent, a corner that is not concentric with its holder's, content off its control's middle, a glyph not where its `optical=` decision puts it in its disc (an `Auto` one short of or past its strength's share, any perceptual centre pushed past the middle: `optical-overcomp`), an asymmetric glyph+words capsule whose glyph side was left equal to its words side instead of tightened to `capsule_glyph_ink` (`optical weight`), a rounded ground sliced by a flatter clip, a rule off its row's words. Insets and corners are measured in the look's own style (`Theme::gap`, `Theme::corner`), and a flat or hard-lifted menu still counts as floating |
| `assert_hover_hygiene(t)` | a faded-out control that still catches clicks, a hand pointer on what takes no press, a hover over a static region that lays anything out |
| `assert_focus_ring(t)`, `assert_tab_focus_ring(t)` | a control with the keyboard's focus and no visible concentric ring (at least `focus_w_least` 1.5pt, half opaque, Lc 30 on its look's canvas), a ring cut by what clips round it, or a stray ring after a pointer press |
| `assert_idle_quiet(t)` | anything drawn at rest over 2 s (but the system's text caret blinking where the keys are in a field: `caret_blink_frames`) |
| `assert_240hz_budget(t, during=…)`, `assert_motion_composited` | a motion frame that lays anything out, or no motion at all (`MOTION.md` §13) |

Find controls by what they are called: `t.tap_by_name("Collapse sidebar")`, `t.click(view::Role::Button, label="Save")`,
`t.query(role, label=…)`, `t.focused()`. A control you cannot find by name has no name: fix the `label`.

Run them with `pionc test <dir>` (`--filter <words>` for one). The gates are Layer A: they pass or fail the same in
any preset, so run them in the look the screen ships in, light and dark (`STYLES.md` §8 holds nine product looks to
them).

### 7.2 Pictures

A visible change is shown as same-size, same-data before and after pictures drawn offscreen by Invar's own renderer
at 3x, never a browser or simulator screenshot:

```pion
///| Before-and-after pictures of the shell, drawn offscreen by Invar's own renderer at 3x.

import "desktop_tokens"
import "film"
import "signals"
import "view"

///| The shell in light and dark, `1280 × 800pt` at `3×`, written to `{dir}/shell-{look}.png`; whether both were.
pub fn shell_shots(dir : String) -> Bool {
  let mut ok = true
  for look in [(false, "light"), (true, "dark")] {
    let (dark, tag) = look
    let preset = signals::signal(desktop_tokens::SuitePreset::default().with_dark(dark))
    let drawn = film::picture(
      fn(root : view::View) { let _ = AppShell(root, preset~) },
      path="\{dir}/shell-\{tag}.png",
      w=1280.0,
      h=800.0,
      scale=3.0,
      platform=0,
      dark~,
      at=1000.0,
    )
    ok = ok && drawn
  }
  ok && film::flush_pictures()
}
```

Run it from a program whose `main` calls `host::install()` first (as `packages/desktop_shots/src/main.pion` does),
with `pionc run <dir>`. The library's own sheets: `DESKTOP_SHOTS_OUT=<dir> DESKTOP_SHOTS_ONLY=<suite> pionc run
packages/desktop_shots`.

Before sending a picture, look at it in light and dark and check: nothing clipped or overlapping; one main call to
action (ink in the default look); corners on the ladder and concentric; no doubled lines; every glyph centred in its
disc; words on their lines; the same picture at a narrow width. For a look a product asked for, draw the same screen
and data in the default preset and in the product's and send both: the brief's words should be visible in the
difference (`STYLES.md` §4, step 5).
