# Pages: the tabs, what is pushed on them, Back

Keep the starter's frame, and put your pages into it, each written like the one nearest to it:

| In the starter | What it is |
|---|---|
| `AppFrame` | two to five tabs, each with pages of its own, kept as they were left: `MobileShell`, a `NavStack` in each |
| `OutPage` | a tab's first page that is one long list, with a search |
| `LoanPage` | one thing, pushed over its list: its one main act, its facts, the other acts in a menu |
| `SettingsPage`, `MePage` | settings, and whoever the app belongs to |
| `LoanSheet` | a task that ends: `guide forms` |

- **One more tab**: a word in `Route` and in `first_pages` (`store.pion`), a `TabItem` in `AppFrame`. A tab is a place, its name one short word; what adds something is a + in the bar.
- **One more page**: a word in `Route`, with what it is of (`OneLoan(Int)`), and its line in `app_page`; `app.open(…)` goes there from a tab's first page, `app.go(…)` from any other.
- **The first tab** shows what one opens the app for: what is urgent first, and its act right there. No greeting, no tiles that lead to other tabs. The code below has one.

## What stands on a page

- **A page is a `NavPage`**: it scrolls, folds its title into its bar, and keeps its first and its last row clear of every bar, the tab bar
  too. What scrolls by itself (one long `WindowedList`, `SwipeTabs`) stands in one that says `scrolls=false`, and finds its room there. Never one scroller in another, and never a number for how
  tall a bar is.
- **The sides.** Rows, groups, headings and strips keep off the edge by themselves. One thing alone (words, a button, a field, a chart) stands in a `PageInset`, or it touches the edge;
  `side=.WellInset` makes it as wide as the grey groups.
- **Things of one kind** stand on the page itself, as rows; settings, facts and fields in a `WellGroup`, and its `SectionHeader` is `style=.Inset`. Between two parts a `Gap`: no line, no
  box round a box.
- **In a wide window**, a tablet's or a browser's, `AppFrame` shows a page beside the list it was opened from. Write for a phone, and look at yours there once: `resize 1024 768`.

**Back** works by itself, by the edge and by Android's: what lies on top goes first, then the pushed page, then the tab. What else it should close says `v.takes_back(…)`; a page with something half typed in it says `closes=` (`guide overlays`).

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
import "signals"
import "view"

///| A choir's app: a first page, and the page of each song pushed over it. `nav` lives in the store, and so does whether one comes.
pub fn ChoirApp(root : view::View, nav : nav::NavController[String], comes : signals::Signal[Bool], songs : Array[(String, String)]) -> Unit {
  mobile_ui::NavStack(root, nav~, root=fn(page) { TonightPage(page, nav, comes, songs) }, page=fn(page, song) {
    mobile_ui::NavPage(page, title=fn() { song }, mode=.Large, on_back=fn() { let _ = nav.pop() }, children=fn(column) {
      mobile_ui::PageInset(column, children=fn(words) { mobile_ui::Body(words, text=fn() { "Watch the breath before the second verse." }) })
    })
  })
}

///| What one opened the app for comes first, with its one act; then the things that have a page of their own.
fn TonightPage(page : view::View, nav : nav::NavController[String], comes : signals::Signal[Bool], songs : Array[(String, String)]) -> Unit {
  mobile_ui::NavPage(page, title=fn() { "Tonight" }, mode=.Large, children=fn(column) {
    mobile_ui::WellGroup(column, label=fn() { "Rehearsal" }, children=fn(group) {
      mobile_ui::Row(group, title=fn() { "Rehearsal at 19:30" }, subtitle=fn() { "St. John's, the small hall" }, density=.Well)
      mobile_ui::ToggleRow(group, title=fn() { "I'm coming" }, on=fn() { comes.get() }, on_change=fn(on) { comes.set(on) })
    })
    mobile_ui::Gap(column, step=.X2l)
    mobile_ui::SectionHeader(column, title=fn() { "What we sing" })
    for song in songs {
      mobile_ui::Row(column, title=fn() { song.0 }, subtitle=fn() { song.1 }, trailing=.Push, on_press=fn() { nav.push(song.0, song.0) })
    }
  })
}
```
