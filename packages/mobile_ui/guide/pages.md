# Pages: the tabs, what is pushed on them, Back

Keep the starter's frame, and put your pages into it, each written like the one nearest to it:

| In the starter | What it is |
|---|---|
| `AppFrame` | two to five tabs, each with pages of its own, kept as they were left |
| `OutPage` | a tab's first page (`FirstPage`): a title that folds into the bar, a search, one long list |
| `LoanPage` | one thing, pushed over its list (`PushedPage`): its one main act, its facts, the other acts in a menu |
| `SettingsPage`, `MePage` | settings, and whoever the app belongs to |
| `LoanSheet` | a task that ends: `guide forms` |

- **One more tab**: a `TabItem` and a line in `match at` in `AppFrame`, a `NavController` and a `Scroll` in the store. A tab is a place; what adds something is a + in the bar.
- **One more page**: `app.go("word")` pushes it, `AppFrame` makes the page of that word.
- **The first tab** shows what one opens the app for, what is urgent first. No greeting, no tiles that lead to other tabs.

## What stands on a page

- **One scroller.** `ScrollColumn`, or `WindowedList` for many rows; never one in another.
- **The sides.** Rows, groups, headings and strips keep off the edge by themselves. One thing alone (words, a button, a field, a chart) stands in a `PageInset`, or it touches the edge;
  `side=.WellInset` makes it as wide as the grey groups.
- **The bars.** What scrolls goes under them; `page_top` and `page_foot` keep the first and the last row clear. Never write how tall a bar is.
- **Things of one kind** stand on the page itself as rows; settings, facts and fields in a `WellGroup`. Between two parts a `Gap`: no line, no box round a box.

**Back** works by itself, by the edge and by Android's: what lies on top goes first, then the pushed page, then the tab. What else it should close says `v.takes_back(…)`.

## Settings

| Not this | But this |
|---|---|
| "Save" for what can hold at once | it holds as it is changed: `ToggleRow`, `MenuRow` |
| a picture, and a button beside it to change it | one presses the picture: `MePage` |
| › on a row that opens a menu | › a page, ⌃⌄ a menu, ↗ out of the app: `NavRow`, `MenuRow`, `LinkRow` |
| "Sign out" at the first touch | a red row, last, and a question: `me_leave` |

## Without tabs

```pion
import "mobile_ui"
import "nav"
import "view"

///| A first page, and a page pushed for each walk. `nav` lives in the store.
pub fn WalksApp(root : view::View, nav : nav::NavController[String], walks : Array[(String, String)], begin : (String) -> Unit) -> Unit {
  mobile_ui::NavStack(root, nav~, root=fn(page) {
    mobile_ui::NavPage(page, title=fn() { "Walks" }, mode=.Large, children=fn(column) {
      for walk in walks {
        mobile_ui::Row(column, title=fn() { walk.0 }, subtitle=fn() { walk.1 }, trailing=.Push, on_press=fn() { nav.push(walk.0, walk.0) })
      }
    })
  }, page=fn(page, name) {
    mobile_ui::NavPage(page, title=fn() { name }, mode=.Large, on_back=fn() { let _ = nav.pop() }, foot=fn(foot) {
      foot.box(fn(b) { mobile_ui::Button(b.fill(), label=fn() { "Begin" }, fill=true, on_press=fn() { begin(name) }) })
    }, children=fn(column) {
      mobile_ui::PageInset(column, children=fn(words) { mobile_ui::Body(words, text=fn() { "Along the river, and back over the hill." }) })
    })
  })
}
```

## A bar over the tabs

What plays, an order under way: `OverTabs` between the `EasingEdge` and the `TabBar`, `over_tabs_clear` first of all on `pages`, and `tall.get()` more in the edge's `reach`. `tall` lives in the store.

```pion
import "mobile_tokens"
import "mobile_ui"
import "signals"
import "view"

pub fn OverTabs(foot : view::View, tall : signals::Signal[Double], shown~ : () -> Bool, title~ : () -> String, detail~ : () -> String, on_open~ : () -> Unit, end~ : (view::View) -> Unit) -> Unit {
  foot.reacts(shown, fn(is_shown) { if !is_shown { tall.set(0.0) } })
  foot.show(shown, fn(layer) {
    layer.over(true).points(false).justify(.End)
    mobile_ui::PageInset(layer, side=.Chrome, below=mobile_tokens::sp_8, children=fn(place) {
      // (as tall as its words make it: the pages are told)
      place.reacts(fn() { place.laid_size_told() }, fn(size) { if size is Some((_, h)) { tall.set(h) } })
      mobile_ui::Surface(place, kind=.Floating, lift=.Float, clips=true, children=fn(bar) {
        mobile_ui::Row(bar.points(true), title~, subtitle=detail, density=.Well, trailing=.Custom(end), on_press=on_open)
      })
    })
    mobile_ui::Spacer(layer, h=fn() { mobile_ui::shell_page_tail(layer) - mobile_tokens::shell_fade })
  })
}

///| The last rows of `pages` then come clear of it.
pub fn over_tabs_clear(screen : view::View, pages : view::View, tall : signals::Signal[Double]) -> Unit {
  mobile_tokens::safe_area_ctx.provide_by(pages, fn() {
    if tall.get() == 0.0 { return None }
    Some((mobile_tokens::safe_top(screen), mobile_tokens::safe_bottom(screen) + tall.get() + mobile_tokens::sp_24))
  })
}
```
