# Pages: the tabs, what is pushed on them, Back

Keep the starter's frame; write each page like the one nearest to it:

| In the starter | What it is |
|---|---|
| `AppFrame` | two to five tabs, each with pages of its own, kept as they were left |
| `OutPage` | a tab's first page, one long list (`ListPage`) with a search |
| `LoanPage` | one thing, pushed over its list: its one act, its facts, the rest in a menu |
| `SettingsPage`, `MePage` | settings, whoever it belongs to |
| `LoanSheet` | a task that ends: `guide forms` |

- **One more tab**: a `Tab` in the store, in its `tabs` too, and a line in `AppFrame` with its `TabItem` and its first page. A tab is a place, its name one short word, seen under its glyph (`with_tab_bar(.Floating, labels=true)` in `app_root`): a glyph alone is a guess. What adds something is a + in the bar.
- **One more page**: a case of `Page` with its word (`Page::word`, `page_of`); the compiler then asks for the page. A tab's first page opens it by `app.open(Loan(id))`, a pushed one by
  `tab.pages.push(word, word)`. Its thing deleted, it goes back (`LoanPage`).
- **The first tab** shows what one opens the app for: what is urgent first, its act right there. No greeting, no tiles that lead elsewhere.

## What stands on a page

- **A page is a `NavPage`**: it scrolls, folds its title into its bar, and keeps its rows clear of every bar, the tab bar too. What scrolls by itself (one long
  list: `ListPage`; `SectionList`, `SwipeTabs`) stands in one with `scrolls=false`. Never one scroller in another.
- **The sides.** Rows, groups, headings and strips keep off the edge by themselves. One thing alone (words, a button, a field, a chart) stands in a `PageInset`, or it touches the edge;
  `side=.WellInset` makes it as wide as the grey groups.
- **Things of one kind** stand on the page itself, as rows, each part (a shelf, a day) under a `SectionHeader(style=.Prominent)`; settings, facts, fields in a `WellGroup`, its `SectionHeader` `.Inset`. Between two parts a `Gap`: no line, no box round a box. A list in many parts, with their names at its side: `SectionList`.
- **One act on the foot** (a price and "Book") is the page's `foot`. On a pushed page the tab bar goes away for it; `over_tabs=false` keeps both.
- **What goes on over every page** (what plays, what is picked so far) is a `MiniBar`: `mini=` of the `MobileShell`, else a `MiniBarStand` round the `NavStack`.
- **In a wide window** `AppFrame` shows a page beside its list. Look there once: `resize 1024 768`.

**Back** works by itself: what lies on top, the pushed page, the tab. What else it should close says `v.takes_back(…)`.
In a browser the address says which page is open: `Store::address`, `Store::go_to`.

**To a part further down**, or to what is wrong in a long form:

```pion
///| Brings `part` of a page to `room` under the top of the window. `scroll`: the page's, given to its `NavPage`.
pub fn bring_up(scroll : view::Scroll, part : view::View, room : Double) -> Unit {
  let (_, y, _, _) = part.laid_window_now()
  scroll.spring_to(scroll.drawn_now() + y - room)
}
```

## Without tabs; a picture under the bar

The frame is a `NavStack`. A page that begins with a picture from edge to edge, up under the clock, gives its `NavPage` a `picture`: with `mode=.Large` the page's name stands on its
foot, white on a shade; the bar gets its ground and its title as that goes under it. `picture_h` says how tall.

```pion
import "mobile_ui"
import "nav"
import "view"

///| A first page, and one for each trip pushed over it. `nav` lives in the store; `draw` draws a trip's picture all over its box: `guide pictures`.
pub fn TripsApp(root : view::View, nav : nav::NavController[String], trips : Array[String], draw : (view::View, String) -> Unit) -> Unit {
  mobile_ui::NavStack(root, nav~, root=fn(page) {
    mobile_ui::NavPage(page, title=fn() { "Trips" }, mode=.Large, children=fn(column) {
      for trip in trips { mobile_ui::Row(column, title=fn() { trip }, trailing=.Push, on_press=fn() { nav.push(trip, trip) }) }
    })
  }, page=fn(page, trip) {
    mobile_ui::NavPage(page, title=fn() { trip }, mode=.Large, on_back=fn() { nav.pop() |> ignore }, picture=fn(box) { draw(box, trip) }, children=fn(column) {
      mobile_ui::Gap(column, step=.Xl)
      mobile_ui::PageInset(column, children=fn(words) { mobile_ui::Body(words, text=fn() { "Three days on foot, two by boat." }) })
    })
  })
}
```
