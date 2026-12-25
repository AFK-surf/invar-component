# What opens over a page

```pion
import "mobile_ui"
import "signals"
import "ui"
import "view"

///| A folder in a list. Touched and held it offers what else can be done with it, as "…" on its own page does.
pub fn FolderRow(v : view::View, menu~ : mobile_ui::MenuHost, alert~ : mobile_ui::AlertHost, ask~ : mobile_ui::DialogHost, name~ : signals::Signal[String], on_open~ : () -> Unit, on_delete~ : () -> Unit) -> Unit {
  mobile_ui::ContextMenuTrigger(v, host=menu, label=fn() { name.get() }, items=fn() {
    [
      mobile_ui::MenuItem::new("Rename", icon="pencil", on_press=fn() { folder_rename(alert, name) }),
      mobile_ui::MenuItem::new("Delete", icon="trash-2", destructive=true, on_press=fn() { folder_delete(ask, name.untracked(), on_delete) }),
    ]
  }, children=fn(v) {
    mobile_ui::Row(v, title=fn() { name.get() }, leading=.Glyph("folder", .Secondary), trailing=.Push, on_press=on_open)
  })
}

fn folder_rename(alert : mobile_ui::AlertHost, name : signals::Signal[String]) -> Unit {
  let typed = ui::Field::new(text=name.untracked())
  alert.show(title=fn() { "Rename" }, field=mobile_ui::AlertField::new(typed, placeholder=fn() { "Name" }), actions=fn() {
    [
      mobile_ui::AlertAction::new("Cancel", style=.AlertCancel, on_press=fn() { () }),
      // (left empty, the old name stays)
      mobile_ui::AlertAction::new("Rename", preferred=true, on_press=fn() { if typed.text().trim() != "" { name.set(typed.text().trim()) } }),
    ]
  })
}

///| It takes all that is in it along, and nothing brings that back: so it asks.
fn folder_delete(ask : mobile_ui::DialogHost, name : String, on_delete : () -> Unit) -> Unit {
  ask.show(title=fn() { "Delete “\{name}”?" }, message=fn() { "The notes in it are deleted too." }, actions=fn() {
    [mobile_ui::DialogAction::new("Delete", destructive=true, on_press=on_delete)]
  })
}
```
