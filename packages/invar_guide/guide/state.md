# State: one store, a server, what is kept, time

**One store.** `app_root` makes one struct, once, and hands it to every page: signals, and a `ui::Field` for what is typed, so a page is as it was left. What
changes it is a function of the store, not code in a page: a check, an undo and a test have one place.

**Worked out, not kept twice.** "3 left" is a function that reads the signals, called in the closure that shows it. Slow and read often:
`signals::computed(fn(_was) { … })`, made once in the store. Which of hundreds of rows is chosen: `let on = v.selected(fn() { Some(chosen.get()) })` once, and
`on(id)` in each row. What every row asks (who I am, the dates a page is of) is one `signals::broadcast_signal(x)`, or a
`signals::broadcast_computed(fn(_was) { … })` made of others: read by 64 rows and more, any other signal stops a test with FAN_OUT as it changes, and a
`computed` too.

## From a server

Only where the app asks one.

A change is told as the one thing that changed, and answered, or taken back: `Change` in the starter's code. In a browser this file asks as it stands. Elsewhere: `guide native`.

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

What comes goes into **one** signal that says what shows: waiting, failed (why, "Try again"), nothing there, the list. The starter draws all four.
JSON is read piece by piece; what is not as it should be is refused:

```pion
import "collections"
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

///| The same back again, to be sent or kept.
pub fn names_out(names : Array[String]) -> String {
  hostapi::json_stringify(.JArray(collections::arr_map(names, fn(name) {
    let of : Map[String, hostapi::JsonValue] = Map::new()
    of.set("name", .JString(name))
    hostapi::JsonValue::JObject(of)
  })))
}
```

## Kept past the end

What is to be there the next time (a look, a draft, the last hall) is kept under a name: `kept(name)` as the app begins, `keep(name, text)`, or `keep_on(root, name, fn() { … })`
once in `app_root`. The desktop's starter has the three in `src/kept.pion`; `guide web` prints them.

- **A browser** does it by itself in what `ui.py web` builds; **any other program** needs a `main` of its own that does: `guide native`.
- Say "Saved" only where `keep` gives `true`. In `see` and in a test nobody keeps anything: a test says what was kept, `t.set_app_said(name, "2")`, before it reads it.
- It holds a text: a list goes in and out as JSON, as above.

## Time

What day it is: `desktop_ui::calendar_today()`. `mobile_ui` has no such function; there it is this one:

```pion
import "headless_core"
import "ui"

///| The day it is where the person is. In `see` and with a Tester always 21 September 2026; in a test without one 1 January 1970.
pub fn today() -> headless_core::CalDate {
  let now = ui::wall_ms() // UTC
  headless_core::CalDate::from_epoch_days(((now + ui::utc_offset_min(now).to_double() * 60000.0) / 86400000.0).floor().to_int())
}
```

`today().add_days(3)`, `.weekday()` (0 is Sunday), `a.to_epoch_days() - b.to_epoch_days()`. A clock: `v.while_active_every(1000.0, fn() { now.set(ui::wall_ms()) })`.
Once, later: `ui::after(v, 3000.0, f)`; it ends with `v`, and what it gives back calls it off.
