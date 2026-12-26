# Tests: walk the app, keep what was right

`pionc test` runs them in seconds, with no window. The starter's `src/app_test.pion` walks `app_root` with the steps `see` takes; add yours there. The whole
of it, over an app of one page:

```pion
import "signals"
import "ui"
import "view"

pub struct Bench {
  free : signals::Signal[Int]
}

pub fn Bench::new() -> Bench {
  Bench::{ free: signals::signal(2) }
}

///| Sits one down; `false` where all is taken.
pub fn Bench::sit(self : Bench) -> Bool {
  if self.free.untracked() == 0 { return false }
  self.free.update(fn(was) { was - 1 })
  true
}

pub fn bench_page(root : view::View) -> Unit {
  let bench = Bench::new()
  let sorry = signals::signal("")
  root.box(fn(v) {
    v.box(fn(t) { t.words(fn() { "\{bench.free.get()} free" }) })
    v.box(fn(b) {
      b.words("Sit down").says(Some(view::said(.Button, label="Sit down")))
      b.on_press(fn() { if !bench.sit() { sorry.set("All places are taken") } })
    })
    v.box(fn(t) { t.words(fn() { sorry.get() }) })
  })
}

///| Walks `steps` through `app`, one a line. Where one cannot be done it says which, and what was on screen instead.
///| (`max` frames: else it ends after 50 seconds, and says nothing.)
fn bench_walk(app : (view::View) -> Unit, steps : String, w~ : Double = 1024.0, h~ : Double = 700.0, platform~ : Int = 0) -> Unit {
  let t = ui::Tester::tree(app, w~, h~, platform~)
  let said = t.drive(steps, max=36000)
  t.dispose()
  if !said.contains("DRIVE PASS") { panic(said.join("\n")) }
}

test "a rule needs no screen: two sit down, the third does not" {
  let bench = Bench::new()
  if !bench.sit() || !bench.sit() || bench.sit() { panic("two places, and \{bench.free.untracked()} free") }
}

test "a person who finds no place is told so" {
  bench_walk(bench_page, "until 2 free\ntap Sit down\ntap Sit down\ntap Sit down\nuntil All places are taken")
}
```

**Keep by a test**: each act and what shows after it; what is refused; the way back from what was deleted; a page left and come back to; and each fault you mend, first as a test
that fails. No looks.

## The steps

In `see "…"` they are parted by `;`, in a test by a new line. Each quoted run begins with the app just opened, and may say first on what: `on iphone dark`, `on android`,
`on windows light`; its picture shows its end. Words are found as they stand on screen: a part of them is enough, `=Save` is
all of them. A field is found by its label, `tap =Name`; what shows no words by its whole name read out. A test finds what is in
sight. `see` goes on as a person would, scrolls there, presses what is called so in full, and prints the step as a test needs it.

**Words that are folded away count as there**: a mistake that was mended, a popover that closed. So wait with `until` for what comes instead, not with `gone`
for what goes, and for words that stand nowhere else. In a narrow window begin with `tap Expand sidebar`.

| Step | What it does |
|---|---|
| `tap WORDS`, `tap1 WORDS` | presses the lowest that is on screen, the highest |
| `tapxy 32 96`, `move 32 96` | presses there, the pointer there, as on the picture (`scene-4.png` is scene 4 alone): for what has no words |
| `drag 240 300 120 0 200` | pressed at 240 300 and taken 120 to the right, in 200 ms: a list's edge, a slider |
| `tap switch:Sound`, `tap field:Ada` | the switch of a row "Sound"; the field in which "Ada" stands |
| `type WORDS`, `clear`, `enter` | in the field that has the keys: `tap =Name` first |
| `key tab`, `key shift+tab`, `key esc`, `key down`, `key cmd+k` | a key |
| `until WORDS`, `gone WORDS`, `untiln 3 WORDS` | waits till they are there, are gone, are there 3 times |
| `field WORDS`, `empty` | waits till a field holds them; till the one with the keys holds nothing |
| `timeout 500` | how long the steps after it wait, in milliseconds |
| `wait 500` | lets half a second go by |
| `resize 700 700` | the window |
| `wheelat 400 WORDS`, `wheel 400` | scrolls what those words lie in, what lies in the middle |
| `hover WORDS`, `rightclick WORDS`, `hold 600 WORDS` | the pointer on them, the second button, a long press |
| `dragon -160 0 200 WORDS` | a finger down on them and 160 to the left, in 200 ms |
| `back`, `ime 300`, `ime 0` | the system's Back; a phone's keyboard, 300 high, and away again. A test first gives it room: `resize 390 544` |
| `appsaid my_app.server fails` | what `hostapi::app_said` says from then on: the server fails |
| `picks dawn.png:640x400`, `picks` | what the next chooser of files gives; nothing: called off |

## What a test can play

The machine is `platform`: 0 macOS, 1 iPhone, 2 Android, 3 Windows, 4 a browser, 5 Linux; `dark=true` the dark; `w` and `h` the window, and `t.resize(700.0, 700.0)` another. The day is
21 September 2026 (without a Tester 1 January 1970), and the clock goes only as the steps do. Files, a server, what was kept: `pictures`, `state`. To print: `test "…" (w : World) { io_println(w, "\{n}") }`, in a file called `…_test.pion` alone; `ui::log` says
nothing in a test. One test alone: `pionc test --filter "two sit down"`.
