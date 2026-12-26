# Lists: chosen from, searched, sorted, long, put in order

| What it is | Take |
|---|---|
| a few rows on a page of other things | on an overview a `Table(outdent=true)` in a card: `overview_due`; in settings, a few with nothing to compare, `Item`s in a `Section` |
| things opened one after another | `ListPage` |
| words and figures compared by columns, sorted, several picked | `DataTable`, below |
| the same facts of each, to read, or a control in each cell | a `Table` in a `Section`: `MembersPage`, `NoticesPage` |
| things known by their picture | cards in `v.grid(…)` |
| what goes from one state to the next | `KanbanBoard` |
| an order set by hand; things within things | `ReorderList`; `TreeView` |

## A list, and the one chosen beside it

Take `page_list.pion`, and write your own row (`list_row`) and page (`KitPage`). A long name takes
two lines: no `one_line`.

- **What outlives the page is in the store**: the search, the filter, the one chosen, how far down.
- **`Store::shown` alone says what is listed.** `search_for(typed)` finds a thing by each word typed: name, number, person. `sorted_by_name` sorts names 9 before 10. What several share, a day, sorts by the `id` next: else rows change places.
- **`Store::chosen` alone says which thing is shown**, 0 where none is: the list, the page and the browser's address (`guide web`) read it. A press or a key moves it; a filter or a search only
  where it hides it, to the first that is left, at the top of the list (`Store::sift`); an act on the thing does not, though it leave the list.
- **Besides the list**: it is on its way, did not come, or is empty (`Loaded`). A filter that lets nothing through says "Nothing is late", only a search
  "Nothing found". The page beside says so too.
- **`PickList`** stops Tab once. Given `on_select`, ↑ ↓ Home and End pick, and the page beside goes with them; without it they go
  along the rows and Return opens one. ↓ in the page's `SearchField` goes into it. `place`, kept in the store, brings one back to where one was. `group=`: the state each stands under, named over the first.
- **When one goes, its neighbour is chosen**; Undo brings it back: `Store::remove`. `added=` shows where one new fell.
- A filter is a `Segmented` for two to five that exclude each other, `ChoiceChips` where they need two lines; else `FilterMenu` and `FilterBar`.
- **A board and a table of the same things share one search and one filter**, over both: `DataTable(search=false)`, each of `Store::shown`.

## Hundreds of rows and more

`v.each` makes every row: past fifty out of sight `see` and a test stop, UNVIRTUALIZED_SCROLL_EACH. A long list on a page of others shows its first few, a button opens it all:
`overview_due`. `PickList` and `DataTable` make what is in sight; for others `long_rows(v, items=…, key=…, row=fn(v, x) { … })` stands where `v.each` did. A row reads its own thing, `x()`, and whether it is
chosen (`v.selected`), not the whole list (FAN_OUT). Scrolled away it goes: what is typed there is kept in the store. What all ask is one
`signals::broadcast_computed`: `KitPage`.

## A table to work in

It sorts, searches, hides columns and picks by itself, thousands. `on_open`: a press opens a row; where rows are picked (`on_select`) a press picks, a second one or Return opens. `actions`:
over its last cell as it is pointed at, and in its menu; a column's `draw`: a `Tag` or a face; `empty`: why none is there; `shows`: a `DataView`, its search kept. `fills=true` in a
`Page(fills=true)`: the room there is. On a page that scrolls: `page_size=`.
A column's `width`, here and in a `Table`, holds the room at its sides, 24 in all: a day in words asks 112, a count 72, an amount 96.

```pion
#derive(Eq)
pub struct Book {
  id : String
  title : String
  author : String
  year : Int
}

///| What is done with those picked stands at the head, off while none is.
pub fn BooksPage(page : view::View, books : () -> Array[Book], on_label~ : (Array[String]) -> Unit, on_open~ : (String) -> Unit) -> Unit {
  let picked : signals::Signal[Array[String]] = signals::signal([])
  desktop_ui::Page(page, title=fn() { "Books" }, width=.EdgeToEdge, fills=true, actions=fn(end) {
    desktop_ui::Button(end, label=fn() { "Print labels" }, kind=.Outline, disabled=fn() { picked.get().is_empty() }, on_press=fn() { on_label(picked.get()) })
  }, children=fn(column) {
    desktop_ui::DataTable(column, label=fn() { "Books" }, fills=true, count=fn() { books().length() }, row_id=fn(i) { books()[i].id }, columns=fn() {
      [
        desktop_ui::DataColumn::new("title", "Title", cell=fn(i) { books()[i].title }, grow=2.0, hideable=false),
        desktop_ui::DataColumn::new("author", "Author", cell=fn(i) { books()[i].author }),
        // (`compare`: numbers and days are sorted as such, not as words)
        desktop_ui::DataColumn::new("year", "Year", cell=fn(i) { "\{books()[i].year}" }, align=.End, compare=fn(a, b) { books()[a].year - books()[b].year }),
      ]
    }, selected=fn() { picked.get() }, on_select=fn(ids) { picked.set(ids) }, on_open=fn(i) { on_open(books()[i].id) })
  })
}
```
