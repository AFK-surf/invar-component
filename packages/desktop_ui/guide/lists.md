# Lists: chosen from, searched, sorted, long, put in order

| What it is | Take |
|---|---|
| a few rows on a page of other things | `Item`s in a `Section`: `overview_due` in the starter |
| things opened one after another | a list, and the one chosen beside it: `ListPage` |
| words and figures compared by columns, sorted, several picked at once | `DataTable`, below |
| a few rows and columns to read | a `Table` in a `Section`: `NoticesPage` |
| things known by their picture | cards in `v.grid(…)` |
| what goes from one state to the next | `KanbanBoard` |
| an order set by hand | `ReorderList` |
| things within things | `TreeView` |

## A list, and the one chosen beside it

Take `page_list.pion` as it is, and write your own row (`list_row`) and page (`KitPage`).

- **What outlives the page is in the store**: the search, the filter, the one chosen, how far it was scrolled. One comes back to it as it was left.
- **`Store::shown` alone says what is listed.** `search_for(typed)` finds a thing by each word typed, wherever it stands: in the name, the number, the person. `sorted_by_name` sorts names as
  they are read, 9 before 10. Sorted by what several share, a day, it goes on by what never changes, the `id`: else rows change places under the pointer.
- **`Store::chosen` alone says which thing is shown**, 0 where none is: the list, the page and the browser's address (`guide web`) read it. A press or a key moves it; a filter or a search only
  where it hides it, to the first that is left, at the top of the list (`Store::sift`); an act on the thing does not, though it leave the list: its page stays, and says what became of it.
- **Faces besides the list**: it is on its way, it did not come, nothing is there yet (`Loaded`). A filter that lets nothing through says so in its words, "Nothing is late"; only a search says
  "Nothing found". Both stand under the search, with the way out, "Show everything".
- **`PickList`** makes the rows in sight only and stops Tab once. Given `on_select`, ↑ ↓ Home and End pick, and the page beside the list goes with them; without it (the list stands alone) they go
  along the rows and Return opens one. ↓ in the page's `SearchField` goes into it. `place`, kept in the store, brings one back to where one was.
- **When one goes, its neighbour is chosen**, and Undo brings it back: `Store::remove`. One just added is shown, whatever was searched for: `Store::add`.
- A filter is a `Segmented` for two to five that exclude each other; for more, or several at once, `FilterMenu` and `FilterBar`.

## Hundreds of rows and more

`v.each` makes every row. With more than fifty out of sight `see` and a test stop: UNVIRTUALIZED_SCROLL_EACH. `PickList` and `DataTable` make what is in sight; for rows of another kind
`v.scrolls_window(…)` (what the fault names, `list_uniform` and its like, is simpler and does less). There a row reads its own thing (`v.keyed_by`), and whether it is chosen (`v.selected`), never the
whole list: else each change tells them all, and a test stops with FAN_OUT.

## A table to work in

It sorts, searches, hides columns and picks by itself, thousands of rows too. `on_open` opens one, by Return and a second press; `actions` stand at a row's end and in its menu; a column's
`draw` puts a `Tag` or a face in its cells; `empty` says why no row is there; `shows`, a `DataView` in the store, keeps the search and the order. `fills=true` in a `Page(fills=true)` gives it
the room there is; never put it into another scroller.

```pion
#derive(Eq)
pub struct Book {
  id : String
  title : String
  author : String
  year : Int
}

///| Every book. What is done with those picked stands at the head, off while none is.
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
