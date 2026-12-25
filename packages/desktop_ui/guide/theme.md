# The look: a brand, the dark, density, a part of your own

The look is one value, given once in `app_root`, and every component follows it: colours, corners, lines, type, motion. So a page writes no colour, no size of
type and no corner of its own. Nothing was said about style? Keep `default()`: it is meant to be shown as it is. A brand or a style was named? Turn it here, and nowhere
else:

```pion
///| The app's look, given to `desktop_tokens::provide_suite` in `app_root`. What it reads is followed: a dark evening, a setting of yours.
pub fn app_look() -> desktop_tokens::SuitePreset {
  desktop_tokens::SuitePreset::{
    ..desktop_tokens::SuitePreset::default(),
    dark: ui::system_dark(),
    brand: Some(0x0F766EFFL),
    cta: .Accent,
    base: .Stone,
    neutral: .Paper,
    radius_override: .Large,
  }
}
```

| They say | You turn |
|---|---|
| "our colour is …" | `brand: Some(0xRRGGBBFFL)`, the one colour an app writes: its dark and its washes are worked out of it. The main button in it too: `cta: .Accent` |
| warm; cool | `base: .Stone` with `neutral: .Paper`; `base: .Mist` with `neutral: .Paper`. Without `neutral:` hardly anyone sees it in the light |
| dense; roomy | `density:` `.Compact`, `.Comfortable`: controls, fields and tables follow it, an `Item` keeps its height. One table alone: `Table(density=.Compact)` |
| square; round | `radius_override:` `.None`, `.Small`, `.Medium`, `.Large`. Buttons as capsules: `control_shape: .Capsule` |
| flat; no lines; strong lines | `finish: .Flat`; `edge:` `.None`, `.Line`, `.Bold` |
| calm, playful, no motion | `feel:` `.Restrained`, `.Lively`, `.Instant` |
| easier to read | `contrast: .High`. Who asks the system for more contrast has it already |
| larger, all of it | nothing: ⌘ + makes the window larger, ⌘ 0 as it was |
| a side bar in the brand's colour | not the look: `Sidebar(look=.Branded)` |
| a dark side bar | a look of its own round the `Sidebar`, below. `Sidebar(look=.Inverted)` is the other way round from the page: light at night |
| a button in a colour of its own | not the look: `style=desktop_tokens::ButtonStyle::new(.Danger, .Outline)` on it |

`look SuitePreset` lists the rest. Then `see` every page again, light and dark.

- **Light and dark** are the person's to choose: a setting with System, Light and Dark, read in `app_over`; so in the starter, on its Profile page.
- **One part in another look**, as a panel that is always dark: `desktop_tokens::provide_look(v, fn(look) { look.with_dark(true) })`, before `v` holds anything. Round a `Sidebar`: a box of its own, and `.fill()` on the
  `Sidebar`, or it is as tall as its places alone.
- **Another language**: `desktop_ui::provide_words(root, fn() { desktop_ui::Words::zh() })` for what the library says by itself. English is what it starts with.

## A part of your own

First ask `look --for "what it does"`; then see whether an `Item`, a `Card` or a `Popover` holds what you need: they come with the room, the keys and the words read out. What is left is made of boxes, words by their
role and the theme's colours:

```pion
///| Which desk: a square for each, the one chosen filled, those taken off. Up to eight in a row, fewer where there is less room.
pub fn DeskMap(parent : view::View, desks~ : () -> Array[String], taken~ : (String) -> Bool, chosen~ : signals::Signal[String]) -> Unit {
  parent.box(fn(map) {
    map.fill().grid(fn() { desks().length() }, min_col_w=desktop_tokens::sp_40, max_cols=8, gap=desktop_tokens::sp_8, fn(cell, i) {
      let desk = fn() { collections::arr_get(desks(), i).unwrap_or("") }
      let is_chosen = fn() { chosen.get() == desk() }
      let is_taken = fn() { taken(desk()) }
      // (`Pressable` brings what a button has: the hover, the keys and their ring, a name read out)
      desktop_ui::Pressable(cell, label=fn() { "Desk \{desk()}" }, selected=is_chosen, disabled=is_taken, on_press=fn() { chosen.set(desk()) }, children=fn(face) {
        face.h(desktop_tokens::sp_40).justify(.Middle).align_items(.Middle).radius(desktop_tokens::r_m)
        // (a colour is asked for inside a function: so it turns with the dark, and with the brand)
        face.ground(fn() {
          let look = desktop_tokens::theme(face)
          if is_chosen() { look.chosen } else if is_taken() { 0L } else { look.pill } // (`0L`: none)
        })
        desktop_ui::Label(face, text=desk, style=.Footnote, ink_by=fn() {
          let look = desktop_tokens::theme(face)
          if is_chosen() { look.on_chosen } else if is_taken() { look.ink3 } else { look.ink }
        })
      })
    })
  })
}
```

- Colours go by what they mean: `ink`, `ink2`, `ink3` for words; `well` a grey ground; `rule` a line; `chosen` and `on_chosen`; `danger`, `positive`, `warning` for words,
  `danger_mark` and its like for a dot or a bar.
- Never by colour alone: what is late says "3 days late", in red.
- Room comes from the ladder, `desktop_tokens::sp_8`, and corners too, `desktop_tokens::r_m`; words are `Label`, `Footnote`, `Caption`.
