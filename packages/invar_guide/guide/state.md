# State: one store, a server, what is kept, time

**One store.** `app_root` makes one struct, once, and hands it to every page: signals, and a `ui::Field` for what is typed, so a page is as it was left. What
changes it is a function of the store, not code in a page: a check, an undo and a test have one place.

**Worked out, not kept twice.** "3 left" is a function that reads the signals, called in the closure that shows it. Slow, and read in many places:
`signals::computed(fn(_was) { … })`, made once in the store. Which of hundreds of rows is chosen: `let on = v.selected(fn() { Some(chosen.get()) })` once, and
`on(id)` in each row; more than 64 readers of one signal stop a test with FAN_OUT.

## From a server

In a browser, with this file as it stands (`hostapi` is not in your `pion.toml`? Copy the line of `view`, with that name in it twice). A program outside one is told that it
cannot, and asks another way: `guide native`.

```pion
import "hostapi"
import "ui"

struct Asked {
  mut code : Int
  mut body : Bytes
  done : (Result[String, String]) -> Unit
}

///| What is asked of servers. Make one, in `app_root`: a channel has one listener.
pub struct Net {
  mut last : Int
  open : Map[Int, Asked]
}

pub fn Net::new() -> Net {
  let net = Net::{ last: 0, open: Map([]) }
  ui::on_message(hostapi::http_channel, fn(json, bytes) {
    guard hostapi::http_event(json, bytes) is Some(event) && net.open.get(event.id()) is Some(asked) else { return }
    match event {
      .Meta(_, code, _) => asked.code = code
      .Chunk(_, more) => asked.body = asked.body.concat(more) // (bytes: a letter may come in two parts)
      .End(id) => net.over(id, if asked.code / 100 == 2 { Ok(asked.body.to_string()) } else { Err("The server answered \{asked.code}.") })
      .Error(id, _) => net.over(id, Err("There is no connection."))
    }
  })
  net
}

///| Asks for `url`; `done` is told once: the words that came, or why there are none.
pub fn Net::get(self : Net, url : String, done : (Result[String, String]) -> Unit) -> Unit {
  self.last = self.last + 1
  self.open.set(self.last, Asked::{ code: 0, body: "".to_bytes(), done })
  if hostapi::http_open(self.last, "GET", url, "", "".to_bytes()) != hostapi::http_started {
    self.over(self.last, Err("This program cannot reach a server."))
  }
}

fn Net::over(self : Net, id : Int, answer : Result[String, String]) -> Unit {
  guard self.open.get(id) is Some(asked) else { return }
  self.open.remove(id)
  (asked.done)(answer)
}
```

What comes goes into **one** signal that says which face shows: waiting, failed (why, and "Try again"), nothing there, the list. The starter's list draws all four.
JSON is read piece by piece, and what is not as it should be is refused:

```pion
import "hostapi"

///| The names in `[{"name": "North"}, …]`; `None` where `text` is something else.
pub fn names_in(text : String) -> Option[Array[String]] {
  guard hostapi::json_parse(text) is Some(.JArray(items)) else { return None }
  let names : Array[String] = []
  for item in items {
    guard item is .JObject(of) && of.get("name") is Some(.JString(name)) else { return None }
    names.push(name)
  }
  Some(names)
}
```

## Kept past the end

Invar keeps nothing itself; it asks what the app runs in to do it.

```pion
import "hostapi"
import "view"

///| What was kept under `name`, "" where nothing was: read it as the app starts.
pub fn kept(name : String) -> String { hostapi::app_said(name) }

///| Keeps `text` under `name`: `true` only where it was kept. Say "Saved" by this, or do not say it.
pub fn keep(name : String, text : String) -> Bool {
  hostapi::app_tell(name, text)
  kept(name) == text
}

///| Keeps what `text` says, each time it changes. Once, in `app_root`.
pub fn keep_on(root : view::View, name : String, text : () -> String) -> Unit {
  root.reacts(text, fn(now) { keep(name, now) |> ignore }, at_start=false)
}
```

- In a browser, a page of yours does: `web/web/index.html`, a copy of Invar's (`~/.cache/pion/git/checkouts/REV/web/index.html`, REV the `rev` of `view` in `pion.toml`;
  again when that moves) with this after its `<script defer src="./host.js"></script>`:

```html
<script type="module">__mbhost.appCalls = { said(n) { try { return localStorage.getItem(n) ?? "" } catch { return "" } },
  tell(n, v) { try { localStorage.setItem(n, v) } catch { } } }</script>
```

- In a program for a computer or a phone, its `main` (`guide native`); in `see` and in a test nobody, unless it says `t.set_app_said("halls", text)`.

## Time

```pion
import "headless_core"
import "ui"

///| The day it is where the person is. In `see` and in a test always 21 September 2026.
pub fn today() -> headless_core::CalDate {
  let now = ui::wall_ms() // since 1970, UTC
  headless_core::CalDate::from_epoch_days(((now + ui::utc_offset_min(now).to_double() * 60000.0) / 86400000.0).floor().to_int())
}
```

`today().add_days(3)`, `.weekday()` (0 is Sunday), `a.to_epoch_days() - b.to_epoch_days()`. A clock: `v.while_active_every(1000.0, fn() { now.set(ui::wall_ms()) })`.
Once, later: `ui::after(v, 3000.0, f)`; it ends with `v`, and what it gives back calls it off.
