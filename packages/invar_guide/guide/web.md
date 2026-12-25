# In a browser: the address, Back, and what is kept

The desktop's starter does all this, in `src/address.pion` and `src/kept.pion`; an app without these files takes them from here. `ui.py web` builds `dist/`, which any server gives out as it is.

## The address

Where one is stands after a `#`, as in `…/#equipment/7`, so no server has to know of it. Outside a browser this does nothing.

```pion
import "signals"
import "ui"
import "view"
import "webpage"

///| Keeps the browser's address and the app together; outside a browser it does nothing. Once, in `app_root`. `now`: where the
///| app is, as the address has it after its `#` ("equipment/7"). `go`: goes where an address says, and to the first page where
///| the app knows none such. `title`: what that page is called. `page`: which page an address shows: only another is a step back.
pub fn address_kept(root : view::View, now~ : () -> String, go~ : (String) -> Unit, title~ : () -> String, page~ : (String) -> String = fn(at) { at }) -> Unit {
  if webpage::location() == "" { return }
  let at = signals::ref_new("")
  let arrive = fn() {
    go(address_said())
    at.v = signals::untracked(now)
    webpage::history_replace("#" + at.v) // (what the app did not know is not left standing)
  }
  arrive()
  ui::on_message(webpage::history_channel, fn(_json, _bytes) { arrive() }) // (Back, Forward, an address typed)
  root.reacts(now, at_start=false, fn(to) {
    if to == at.v { return }
    if page(to) == page(at.v) { webpage::history_replace("#" + to) } else { webpage::history_push("#" + to) }
    at.v = to
  })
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

Once, in `app_root`, before the pages: `address_kept(root, now=fn() { store.address() }, go=fn(at) { store.go_to(at) }, title=fn() { store.title() }, page=fn(at) { store.page_at(at) })`.
The four are the app's own:

| The app has | `now` says | `go` does |
|---|---|---|
| places, and a thing shown in one | `members`, `equipment/7` | sets the place and the thing: `Store::go_to` in the starter |
| tabs, and pages pushed on them | the tab, and the page on top: `out/7` | sets the tab, takes its stack to the root, pushes that page |
| a list, and a page for each | `all`, `walk/7` | shows the one or the other |

- **The address says what is on the screen**: one signal says which thing is shown; the page, the list and `now` read it. A search or a filter is no address.
- **A step is another page.** Beside their list `equipment/7` and `equipment/8` are one page, and Back leaves it; a thing that was deleted is the list's: `Store::page_at`.
- What is open over the page goes as the address changes under it: `go` closes the dialog.
- Say an `id`, no name: letters and figures alone come back as they went.
- **The app begins before its data is there**: go to the thing all the same, and look for it once the list has come: `Store::to_show`.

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

As the app begins: `store.theme.set(kept("my_app.look").to_int().unwrap_or(0))`, then `keep_on(root, "my_app.look", fn() { "\{store.theme.get()}" })`. The page that `ui.py web`
makes does the keeping, in this one browser: what must not be lost goes to a server. A name begins with the app's: all apps at one address share what is kept.

## In a test

Both are asked for as the app begins, so a test says them before that.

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

`t.app_told("invar.page.history_push")` are the steps that were made, `t.app_told("my_app.look")` what was to be kept. Back: say where the browser is then,
`t.set_app_said("invar.page.location", "/#members")`, and `t.post(webpage::history_channel, "{}")`.
