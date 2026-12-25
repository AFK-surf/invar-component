# What opens over a page

| It is for | Component | What closes it |
|---|---|---|
| a control's keys, or more than its name (a glyph's comes by itself) | `Tooltip` | the pointer leaves, a press, Escape |
| more about a name or a link | `HoverCard` | the pointer leaves, a press outside, Escape |
| a few controls beside a button | `Popover` | a press outside, Escape, Tab out of it |
| acts on a thing | `MenuButton`, `ContextMenu` | a choice, a press outside, Escape |
| a short task | `Dialog` | an answer, its ×, Escape; a press outside, until something was typed into it |
| a yes before something is lost for good | `AlertDialog` | an answer, Escape (it is a "Cancel"); no press outside |
| a longer task at the side, or at the foot | `Sheet`, `Drawer` | the same as a `Dialog`; a `Drawer` is pulled down, too |
| every act and place, by typing | `CommandDialog` | a choice, a press outside, Escape |
| what was done | `Sonner` | its time, its ×, Escape with the keys in it (`F6` takes them there and back) |

**Where it stands.** `Dialog` and `Sonner` once in the app, last in `app_over`, their hosts in the store: any page opens them, and says there what is asked (`ask_kit`,
`ask_end`, `Store::tell` in the starter). An app that asks for a yes has an `AlertDialog` beside them. A menu, a popover, a tip stand round their button. A `Sheet` stands in the page it belongs to.

**What the library does by itself.** The keys go into what opened, stay there, and go back to where they were; Escape closes the innermost first; what is too tall scrolls; it keeps clear of the
window's edges. So no `focus()`, no `ScrollArea`, no box of your own that floats, no number that says what lies over what.
Where Escape would throw away what took a while to write, `closes` keeps it up and asks first (`DialogHost::show` says how).

**Undo, or ask?** Never both. What can be taken back is done at once and offers Undo: a thing deleted, a person taken out of the team (`Store::remove`, `Store::let_go`). What cannot (a mail that goes out, what ends for other people) is asked first, and the
question says what goes and what stays; then it is done and not offered back. What ends everything asks for its name, written out: `ask_end`.

**Words.** The title is the act, "Invite someone"; the answer repeats its verb, "Invite". Never "OK", "Yes", "Are you sure?". In a menu, a row that asks for more ends in "…", and what deletes stands
last, red, under a rule. A notice says what was done, in a line; said again by its `id` it takes the old one's place, and stays its whole time from then. What went wrong stays in the page (`Alert`, the `Field`).

```pion
///| The head of a plan: how it is shown, what is done with it, and what belongs to it, at the side.
pub fn PlanHead(v : view::View, dialogs : desktop_ui::AlertDialogHost, on_copy~ : () -> Unit, on_delete~ : () -> Unit) -> Unit {
  let details = desktop_ui::SheetHost::new()
  let view_open = signals::signal(false)
  let weekends = signals::signal(true)
  let late_only = signals::signal(false)
  v.box(fn(head) {
    head.row(true).gap(desktop_tokens::sp_8).align_items(.Middle)
    desktop_ui::Popover(head, open=view_open, label=fn() { "What is shown" }, trigger=fn(t) {
      desktop_ui::Button(t, label=fn() { "View" }, icon=invar_icons::eye(), kind=.Outline, on_press=fn() { view_open.set(!view_open.get()) })
    }, content=fn(c) {
      desktop_ui::Form(c, children=fn(form) {
        desktop_ui::Checkbox(form, label=fn() { "Weekends" }, checked=fn() { weekends.get() }, on_change=fn(on) { weekends.set(on) })
        desktop_ui::Checkbox(form, label=fn() { "Only what is late" }, checked=fn() { late_only.get() }, on_change=fn(on) { late_only.set(on) })
      })
    })
    desktop_ui::MenuButton(head, label=fn() { "More" }, kind=.Outline, entries=fn() {
      [
        desktop_ui::MenuEntry::item("Details", icon=invar_icons::info(), on_press=fn() { details.open() }),
        desktop_ui::MenuEntry::item("Copy", icon=invar_icons::copy(), on_press=on_copy),
        desktop_ui::MenuEntry::rule(),
        desktop_ui::MenuEntry::item("Delete…", icon=invar_icons::trash(), destructive=true, on_press=fn() {
          dialogs.show(title=fn() { "Delete “Autumn plan”?" }, message=fn() { "Its 24 files go for good, for everyone." }, confirm_label=fn() { "Delete" }, on_confirm=on_delete)
        }),
      ]
    })
  })
  desktop_ui::Sheet(v, host=details, title=fn() { "Details" }, children=fn(body) {
    desktop_ui::DataList(body, items=fn() { [desktop_ui::DataItem::new("Begun", .Words("September 1")), desktop_ui::DataItem::new("Files", .Words("24"))] })
  })
}

///| Every place, (id, name, icon), found by typing. Once, beside the dialogs. ⌘K opens it: then give a `SearchField` `shortcut=false`.
pub fn FindPlace(root : view::View, places : Array[(String, String, invar_icons::Icon)], on_open~ : (String) -> Unit) -> Unit {
  let open = signals::signal(false)
  desktop_ui::CommandDialog(root, open~, on_select=on_open, items=fn() {
    collections::arr_map(places, fn(p) { desktop_ui::CommandItem::new(p.0, p.1, glyph=p.2, group="Go to") })
  })
}
```
