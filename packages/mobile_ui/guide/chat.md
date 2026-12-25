# A conversation with an agent

What was said is a list of turns in the store; the page only shows it. It is a tab's first page, or a pushed one: then its `NavBar` has `back=`.

```pion
///| One turn. Its `id` stays while its words still come. `Coming`, and no words yet: it thinks.
#derive(Eq)
pub struct Turn {
  id : String
  mine : Bool
  text : String
  stage : Stage
}

#derive(Eq)
pub enum Stage { Coming; Done; Failed }

///| What was asked, and the answer to come. In a transition: what stands over them glides up.
pub fn ask_agent(turns : signals::Signal[Array[Turn]], asked : String) -> Unit {
  let all = turns.untracked().copy()
  let n = all.length()
  all.push(Turn::{ id: "\{n}", mine: true, text: asked, stage: Done })
  all.push(Turn::{ id: "\{n + 1}", mine: false, text: "", stage: Coming })
  view::transition(fn() { turns.set(all) })
}

///| The last answer as far as it has come: called for each piece the server sends, ten times a second at most.
pub fn answer_is(turns : signals::Signal[Array[Turn]], text : String, stage : Stage) -> Unit {
  let all = turns.untracked().copy()
  let at = all.length() - 1
  all[at] = Turn::{ ..all[at], text, stage }
  turns.set(all)
}

///| The conversation, over the box one writes in. `field` lives in the store: a draft is still there on coming back.
pub fn AgentChat(page : view::View, field~ : ui::Field, turns~ : () -> Array[Turn], on_send~ : (String) -> Unit, on_stop~ : () -> Unit, on_retry~ : () -> Unit) -> Unit {
  let scroll = view::Scroll::list()
  let place : view::ListPlace[String] = view::ListPlace::new()
  // (kept by their id: words that come change the one answer they belong to)
  let all = page.keyed_by(turns, fn(t) { t.id })
  // (the end stands clear of the box, be it one line tall or five)
  let box_h = signals::signal(mobile_tokens::composer_h)
  let tail = fn(v : view::View) -> Double { mobile_tokens::foot_of(v) + box_h.get() + mobile_tokens::sp_24 }
  mobile_ui::Screen(page, children=fn(screen) {
    mobile_ui::WindowedList(screen, keys=fn() { all.keys() }, scroll~, place~, follows_end=true, short_at_end=true, top=fn(v) { mobile_ui::nav_bar_room(v) }, foot=tail, empty=fn(v) {
      mobile_ui::EmptyState(v, icon=invar_icons::message_circle(), title=fn() { "Ask about your garden" }, message=fn() { "What to sow now, what the leaves say." })
    }, row=fn(row, id) { agent_turn(row, fn() { all.get(id()).unwrap_or(Turn::{ id: "", mine: false, text: "", stage: Done }) }, on_retry) })
    mobile_ui::NavBar(screen, title=fn() { "Garden" }, scrolled=fn() { scroll.drawn_now() })
    mobile_ui::EasingEdge(screen, top=false, height=0.0, reach=tail, scroll=fn() { Some(scroll) })
    mobile_ui::ScreenLayer(screen, children=fn(over) {
      mobile_tokens::safe_area_ctx.provide_by(over, fn() { Some((0.0, tail(screen))) })
      mobile_ui::FAB(over, icon=invar_icons::arrow_down(), label=fn() { "To the newest" }, kind=.Floating, hidden=fn() { scroll.follows_now() }, on_press=fn() { place.to_end(glide=true) })
    })
    let writes = mobile_ui::AgentComposer(screen, field~, inline_send=true, on_foot=true, running=fn() { collections::arr_find_first(turns(), fn(t) { t.stage == Coming }) is Some(_) }, on_stop~, on_send=fn() {
      on_send(field.text().trim())
      field.set("")
      place.to_end(glide=true)
    })
    writes.reacts(fn() { writes.laid_size_told() }, fn(size) { if size is Some((_, h)) { box_h.set(h) } })
  })
}

///| A turn. Its row is taken for another as one scrolls: so all it shows is asked of `turn` in a closure.
fn agent_turn(row : view::View, turn : () -> Turn, on_retry : () -> Unit) -> Unit {
  mobile_ui::Gap(row, step=.X3l)
  row.show(fn() { turn().mine }, at_once=true, fn(v) { mobile_ui::MessageBubble(v, text=fn() { turn().text }) })
  row.show(fn() { !turn().mine }, at_once=true, fn(v) {
    mobile_ui::PageInset(v, children=fn(words) {
      words.show(fn() { turn().stage == Coming && turn().text == "" }, at_once=true, fn(v) { mobile_ui::Spinner(v, label=fn() { "Thinking" }) })
      mobile_ui::MarkdownView(words, source=fn() { turn().text })
    })
    v.show(fn() { turn().stage == Done }, at_once=true, fn(v) {
      mobile_ui::MessageActions(v, actions=fn() { [mobile_ui::MessageAction::{ icon: invar_icons::copy(), label: "Copy", on_press: fn() { ui::clipboard_set(turn().text) } }] })
    })
    v.show(fn() { turn().stage == Failed }, at_once=true, fn(v) {
      mobile_ui::Gap(v, step=.Lg)
      mobile_ui::PageInset(v, side=.WellInset, children=fn(v) {
        mobile_ui::Banner(v, tone=.Danger, title=fn() { "The answer broke off" }, action=(fn() { "Try again" }, on_retry))
      })
    })
  })
}
```

The list opens at its end and stays there while words come; scrolled up it stays where one reads, and a round button leads back. The box stands on the keyboard while one types, and its
button stops an answer that comes: what was written so far stays, as `Done`.

Where the work asks for it: `QuestionCard` (it asks back); the box's `modes=`, `attachments=`, `on_add=`; `RunCard` (it works on a phone). Between people: `Composer`, and a
`MessageBubble` on both sides. Several conversations: `guide lists`.
