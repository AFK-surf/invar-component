# In a browser: the address, Back, and what is kept

An app has this code in `src/address.pion` and `src/kept.pion`, its title in `web/src/main.pion`.

## The address

Where one is stands after a `#`, as in `…/#equipment/7`.

```pion
import "signals"
import "ui"
import "view"
import "webpage"

///| Keeps the browser's address and the app together. `now`: where the app is, as the address has it after its `#`. `go`: goes
///| where an address says, and to the first page where the app knows none such. `title`: what that page is called. `page`:
///| which page an address shows: only another is a step back.
pub fn address_kept(root : view::View, now~ : () -> String, go~ : (String) -> Unit, title~ : () -> String, page~ : (String) -> String = fn(at) { at }) -> Unit {
  if webpage::location() == "" { return }
  let at = signals::ref_new("")
  let steps : Array[String] = [] // (where each step began)
  let arrive = fn() {
    let said = address_said()
    if steps.pop() != Some(said) { steps.clear() }
    go(said)
    at.v = signals::untracked(now)
    // (what stood there is gone, as a form that was sent: on, to what it lay over)
    if at.v != said && steps.length() > 0 && steps[steps.length() - 1] == at.v { return webpage::history_back() }
    webpage::history_replace("#" + at.v) // (what the app did not know is not left standing)
  }
  arrive()
  ui::on_message(webpage::history_channel, fn(_json, _bytes) { arrive() }) // (Back, Forward, an address typed)
  root.reacts(now, at_start=false, fn(to) {
    if to == at.v { return }
    if at.v.starts_with(to + "/") && steps.length() > 0 && steps[steps.length() - 1] == to {
      webpage::history_back() // (left for what it was opened from: else that stood there twice)
    } else if page(to) == page(at.v) {
      webpage::history_replace("#" + to)
    } else {
      steps.push(at.v)
      webpage::history_push("#" + to)
    }
    at.v = to
  })
  root.owns(fn() { webpage::history_replace("#") }) // (signed out: whoever comes next begins at the first page)
  let app = webpage::loaded_title()
  let tell = fn() { webpage::set_title("\{signals::untracked(title)} · \{app}") }
  root.reacts(fn() { (now(), title()) }, fn(_at) { tell() })
  ui::after(root, 1000.0, tell) |> ignore // (again: as the app begins `ui::run` puts its own name there)
}

fn address_said() -> String {
  let parts = webpage::location().split("#")
  if parts.length() > 1 { parts[1].to_string() } else { "" }
}
```

Once, in `app_root`, before the pages: `address_kept(…)`, the four said by the store:

| The app has | `now` says | `go` does |
|---|---|---|
| places, a thing shown in one | `members`, `equipment/7` | sets both, closes what lies over the page: `Store::go_to` |
| tabs, pages pushed on them | the tab, the page on top: `out/7` | sets the tab, then its stack |

- **The address says what is on the screen**: one signal says which thing is shown. A search or filter is no address.
- **A step is another page.** Beside their list `equipment/7` and `equipment/8` are one page; a thing that is gone counts as its list: `Store::page_at`.
- **A sheet over the page** may be a step of its own (`out/7/form`) while its host's `presence()` is 1; `is_open()` holds till it is out of sight.
- Say an `id`, no name: only letters and figures come back.
- **The app begins before its data is there**: go to the thing, look for it once the list has come: `Store::to_show`.

## What is kept

```pion
import "hostapi"
import "view"

///| What was kept under `name`, "" where nothing was: read it as the app starts.
pub fn kept(name : String) -> String { hostapi::app_said(name) }

///| Keeps `text` under `name`; `true` only where it was kept: say "Saved" by this alone.
pub fn keep(name : String, text : String) -> Bool {
  hostapi::app_tell(name, text)
  kept(name) == text
}

///| Keeps what `text` says, each time it changes. Once, in `app_root`.
pub fn keep_on(root : view::View, name : String, text : () -> String) -> Unit {
  root.reacts(text, fn(now) { keep(name, now) |> ignore }, at_start=false)
}
```

As the app begins: `store.theme.set(kept("my_app.look").to_int().unwrap_or(0))`, then `keep_on(root, "my_app.look", fn() { "\{store.theme.get()}" })`. It is
kept in this one browser: what must not be lost goes to a server. A name begins with the app's.

## In a test

```pion
import "signals"
import "ui"
import "view"

///| `app` in a browser at the address `at`, and what was kept there: (name, text).
pub fn in_browser(app : (view::View) -> Unit, at : String, kept~ : Array[(String, String)] = []) -> ui::Tester {
  let begins = signals::signal(false)
  let t = ui::Tester::tree(fn(root) { root.show(fn() { begins.get() }, fn(v) { app(v.fill()) }) }, w=1440.0, h=900.0, platform=4)
  t.set_app_said("invar.page.location", at)
  for one in kept { t.set_app_said(one.0, one.1) }
  begins.set(true)
  t
}
```

`t.app_told("invar.page.history_push")` are the steps made, `t.app_told("my_app.look")` what was to be kept. Back: say where the browser is,
`t.set_app_said("invar.page.location", "/#members")`, and `t.post(webpage::history_channel, "{}")`.
