# Pages: the frame, a page, its groups, settings

The starter has the pages nearly every app is made of. Read the one nearest to yours, then write yours in its place:

| In the starter | What it shows |
|---|---|
| `Shell` | the frame: whose app it is, the places, the person at its foot; it folds as the window becomes narrow |
| `OverviewPage` | a few figures, what waits for one, a chart |
| `ListPage`, `KitPage` | a list, and the one chosen beside it; in a narrow window in its place, with a way back (`bar=`) |
| `ProfilePage`, `NoticesPage`, `MembersPage`, `GeneralPage` | settings |

A new place in the app: a line in `shell_places`, one in `shell_page`, a file for its page.

**A page is a `Page`.** It scrolls, stands in the middle and keeps its room; its title and its one main act (`actions=`) stand at its head. Its `width` says what it holds:

| `width=` | For |
|---|---|
| `.Settings` | settings, a form, one thing and what belongs to it |
| `.Reading` | running text |
| `.Wide` | an overview, cards, two parts side by side |
| `.EdgeToEdge`, `fills=true` | what scrolls by itself: a long list, a table of thousands, a board |

**What stands on it is a `Section`,** and all in one is a row by itself: a `Field` round a control, an `Item` for a thing with a name, a table, a `WellRow` for the rest
(a chart, a text). Rows bring their room and their lines: no padding, no `Separator`, no `Card` round them, no grey ground.

**What is there to be read can be copied:** `desktop_ui::words_read(column)`, said once of a page of facts or text. Notices, `DataList` and `MarkdownView` say it themselves.

**An overview answers "what do I do now?"** Three or four figures one would act on, then the things that wait, each a press away from being done, then at most a chart whose shape says what
a number cannot. No greeting, no doors to places that stand in the sidebar.

## Settings

| Not this | But this |
|---|---|
| a "Save" for what can hold at once | it holds as it is changed; a name as its field is left: `KeptInput` |
| a picture, and "Change picture" beside it | `ImageWell`: one presses the picture |
| an address one types over | the address as words, "Change email", and a dialog that checks the new one: `ask_email` |
| three lists of switches for one set of notices | one table: a row for what is told, a column for how: `NoticesPage` |
| a role in a menu, among acts | a role is a value one chooses: a `Select` on the row |
| a red "Remove" on every person | last in the menu at the end of their row, and done at once, with Undo: `member_row` |
| "Delete" among the rest | a group of its own at the foot, and the name typed out: `ask_end` |
| a line of explanation under every label | only where the label leaves a question open |

## Two parts side by side

Each part has a width it wants (`basis`) and its share of the rest (`grow`); where both do not fit, the second goes under the first:

```pion
///| A day course: what happens in it, and its facts beside that.
pub fn CoursePage(page : view::View, on_take~ : () -> Unit) -> Unit {
  let gap = desktop_tokens::sp_24
  desktop_ui::Page(page, title=fn() { "Bread for beginners" }, description=fn() { "Saturday, October 3, 2026" }, actions=fn(end) {
    desktop_ui::Button(end, label=fn() { "Take a place" }, on_press=on_take)
  }, children=fn(column) {
    column.box(fn(two) {
      two.row(true).wrap_on(line_gap=gap).gap(gap)
      two.box(fn(day) {
        day.grow(2.0).basis(Some(420.0))
        course_rows(day, "The day", [("Mix and fold the dough", "10:00"), ("Shape two loaves", "12:30"), ("Bake, and eat one", "14:00")])
      })
      two.box(fn(facts) {
        facts.grow(1.0).basis(Some(260.0))
        course_rows(facts, "Good to know", [("Places left", "4 of 12"), ("Bring", "An apron")])
      })
    })
  })
}

fn course_rows(v : view::View, title : String, rows : Array[(String, String)]) -> Unit {
  desktop_ui::Section(v, title=fn() { title }, children=fn(group) {
    for row in rows {
      desktop_ui::Item(group, title=fn() { row.0 }, value=fn() { row.1 })
    }
  })
}
```
