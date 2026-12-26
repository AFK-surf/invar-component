# Programs for macOS, Windows, Linux, iPhone and Android

The app stays one package with its `app_root`. What starts it is a small package beside it: `web/` for browsers, `native/` for everything else. They are two because one program
cannot hold both hosts; `pionc check` lets that pass, and the web build then fails with a long list of missing imports.

`native/pion.toml`, with the `rev` that stands in `web/pion.toml` (and no `[render_thread]`, since this `main` reads and writes files):

```toml
[package]
name = "my_app_native"
version = "0.1.0"

[dependencies]
my_app = { path = ".." }
host = { git = "https://github.com/AFK-surf/invar.git", rev = "REV", subdir = "packages/host" }
hostapi = { git = "https://github.com/AFK-surf/invar.git", rev = "REV", subdir = "packages/hostapi" }
ui = { git = "https://github.com/AFK-surf/invar.git", rev = "REV", subdir = "packages/ui" }

# Pion compiles C of these packages alone. A program of its own needs a list of its own.
[native]
allow_deps = ["halt", "host", "hostapi"]
```

The `src/main.pion` in it:

```pion native
import "host"
import "hostapi"
import "my_app"
import "ui"

///| Where a thing the app keeps lies: a file of its own, in the folder the system gives the app.
fn kept_at(name : String) -> String { hostapi::data_root() + "/" + name }

fn main(world : World) -> Int {
  host::install()
  hostapi::window_setup(700.0, 500.0, 1200.0, 800.0) // the window's smallest size, and its first
  // What the app keeps (`keep`, in `guide web`) goes into files.
  let here = hostapi::host()
  here.app_said = fn(name) { if fs_read_if_exists(world, kept_at(name)) is Ok(Some(text)) { text } else { "" } }
  here.app_tell = fn(name, text) {
    let folder = hostapi::data_root()
    if folder != "" && fs_mkdir_p(world, folder) { fs_write(world, kept_at(name), text) |> ignore }
  }
  ui::run("My app", fn(root) { my_app::app_root(root) })
  0
}
```

Each is built on the system it is for:

```sh
pionc build native --release -o my-app          # Linux, macOS, Windows
INVAR_APP_ID=com.example.halls ./my-app         # Linux: without that name there is no folder to keep things in
pionc build --release --target ios_sim_arm64 native -o App.app/App       # iPhone's simulator, on a Mac
pionc build --release --target android_arm64 --entry-symbol invar_main --emit-cdylib lib/arm64-v8a/libinvar_android.so native
pionc check native --target ios_arm64           # on any machine, without their tools: arm64_apple, amd64_win, android_arm64 too
```

| For | What it needs | |
|---|---|---|
| Linux | `libgtk-4-dev`, `libepoxy-dev` and a C compiler | **run** |
| macOS | Xcode's command line tools. An `.app` is a folder made by hand (`Contents/MacOS/my-app`, `Contents/Info.plist`), then signed | read |
| Windows | clang for `x86_64-pc-windows-msvc`, the Windows SDK, and first Invar's packages/host/tools/fetch-webview2.sh | read |
| iPhone | Xcode. The `Info.plist`, the signing and the start are in Invar's scripts/test-ios-edit-menu.sh | read |
| Android | the NDK and the SDK's build tools. The APK is made in Invar's android/drive-e2e/e2e.sh; there is no Gradle project | read |

**run**: built, opened, used, closed and opened again by those who wrote this. **read**: found in Invar's source, and tried by none of us; only `pionc check` passed for all five.
Say so to the person before you promise a program for a store. Invar's files lie in `~/.cache/pion/git/checkouts/REV`.

- **A server** is asked by Pion itself here, not by Invar: `pionc add fetch --std`, `pionc docs std fetch`. It waits for the answer, so it runs in a worker beside the window, or the
  window stands still: `ui::Worker::pair`, as in Invar's examples/templates/worker_app. Put it behind the `get` of `guide state`, and the pages stay as they are (read).
- The components follow the system they run on by themselves; `ui::platform()` says which it is (the numbers: `guide test`).
- A phone app with its own switch for light and dark calls `hostapi::set_dark(dark)` as it turns, or the system's bars keep the other look (read). A desktop's bars follow the look by themselves.
- **Notifications of the system**, in a browser too: `ui::notice_ask()` in a press; where `ui::notice_permission()` is "denied", `ui::notice_settings()` opens the place to allow them.
  `ui::notice_show(channel="due", tag="7", title="…", body="…", opens="/7")`; `v.reacts(fn() { ui::notice_opened() }, fn(opens) { … })` hears which was pressed ("" for none).
  While the app is shut only a server can send one. In a test: `t.notices()`, `t.tap_notice("…")`.
- To reach under a phone's bars: `InvarEdge` true in `Info.plist`, `dev.invar.edge` true among the manifest's `meta-data`; else the app stands between them (read).

A picture of the running program, on a machine without a screen:

```sh
# With `ui::enable_drive()` before `ui::run`, and never in what you hand out: it takes the steps of `guide test`, and leaves first.png.
INVAR_SHOT_DIR=. INVAR_DRIVE="$(printf 'until Halls\nshot first\nexit')" xvfb-run ./my-app
```
