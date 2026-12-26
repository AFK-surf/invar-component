# Layout: how boxes share the room

The table on the page has the words; this is how they work together. The library's pages, groups, lists and forms do all of it by themselves: lay
out by hand only what stands between them.

**A column gives its width, a row its height.** In a column a thing is as wide as the column and as tall as what it holds; in a row it is as tall
as the row and as wide as what it holds. `fill()` takes what the others leave. Where room is short it gives way, and so does a line of words; nothing else shrinks:

```pion
import "view"

///| A name, and what stands at its end: a long name is cut with "…", and what stands beside it keeps its place.
pub fn name_and_end(v : view::View, name : () -> String, end : (view::View) -> Unit) -> Unit {
  v.box(fn(row) {
    row.row(true).gap(12.0).align_items(.Middle)
    row.box(fn(words) { words.fill().words(name, one_line=true) })
    row.box(end)
  })
}
```

**What follows the state** is a closure where the word takes one: `pad`, `gap`, `row`, `ground`, `padding_logical` `(top, end, bottom, start)`. `w`, `h`, `min_w`, `max_w`
and their like take a number once: what changes is `width`, `height`, `max_width`, by `fn() { Some(…) }`.

**A scroller needs a height that ends.** The window's ends; a box hands it on by `fill()`, else it is as tall as what it holds and the last rows lie
under the window's edge. So `fill()` on every box from the window down, those made by `switch_by` and `show` too:

```pion
import "view"

///| A head that stays, and under it a side and a page, each scrolling by itself.
pub fn head_side_page(root : view::View, head : (view::View) -> Unit, side : (view::View) -> Unit, page : (view::View) -> Unit) -> Unit {
  root.box(fn(v) {
    v.fill()
    v.box(head)
    v.box(fn(rest) {
      rest.fill().row(true)
      rest.box(fn(s) { s.w(240.0).scroll_y(side) })
      rest.box(fn(p) { p.fill().scroll_y(page) })
    })
  })
}

///| A page that scrolls and is as tall as its window at least: `foot` stands at the lower edge while there is little, and
///| after the last row when there is much. In `body`, `justify(.Middle)` puts the words of an empty page in the middle.
pub fn page_and_foot(v : view::View, body : (view::View) -> Unit, foot : (view::View) -> Unit) -> Unit {
  v.box(fn(s) {
    s.fill().scroll_y(fn(page) {
      page.min_height_share(Some(1.0))
      page.box(fn(b) { b.fill(); body(b) })
      page.box(foot)
    })
  })
}
```

**A column in the middle, no wider than 720**: `align_items(.Middle)` on what holds it, `width_share(1.0).max_w(720.0)` on the column.

## Narrow and wide

Take the first of these that does it:

1. **It breaks by itself.** `row(true).wrap_on(line_gap=12.0)`, and each part `grow(1.0).basis(Some(300.0))`: side by side while each has 300, else one under the
   other. Cards: `grid`.
2. **The same parts, turned.** A row in a wide window, a column in a narrow one; nothing is made anew, so what was typed and scrolled stays.
3. **Other parts.** `switch_by` makes them anew at the turn, by the room there is: right beside a side bar too.

```pion
import "ui"
import "view"

///| Two parts beside one another, or one under the other in a narrow window.
pub fn two_that_turn(v : view::View, one : (view::View) -> Unit, two : (view::View) -> Unit) -> Unit {
  v.box(fn(both) {
    both.row(fn() { ui::window_size_now().0 >= 700.0 }).gap(16.0)
    both.box(fn(a) { a.fill(); one(a) })
    both.box(fn(b) { b.fill(); two(b) })
  })
}

///| `small` where `v` has less than 700 to give, else `large`.
pub fn small_or_large(v : view::View, small : (view::View) -> Unit, large : (view::View) -> Unit) -> Unit {
  v.by_room(fn(v, room) {
    v.switch_by(fn() { room.width() < 700.0 }, fn(v, is_small) { if is_small { small(v) } else { large(v) } })
  })
}
```

Switch on `room.width() < 700.0`, never on the width itself: everything would be made anew at each step as the window is dragged.

## When the picture is wrong

| You see | It is | Write |
|---|---|---|
| a button pushed out of the window | words beside it that take their whole length | `fill()` on the box of the words |
| the last rows cannot be reached | a box over the scroller that is as tall as what it holds | `fill()` on every box from the window down |
| what belongs in the middle or at the foot sticks to the top | a scroller's column is as tall as what it holds | `min_height_share(Some(1.0))` on it, `fill()` on what takes the rest |
| all that follows stands in the row too | `v.row(true).box(…)`: `v` itself became the row | `v.box(fn(r) { r.row(true); … })` |
| a page as narrow as its words | `max_w` where the holder centres | `width_share(1.0)` before it |
| words over one another | a box that has `words` and holds boxes too | the words in a box of their own |
| two parts, not equal | `grow(1.0)` shares out what is left after what they hold | `fill()` on each |
| a thing as wide as the page | a column stretches | `lined_up(Some(view::Along::Start))`, or a row round it |
| a size that does not hold | said twice, the last wins; `max_w` beats `w` | say it once |
