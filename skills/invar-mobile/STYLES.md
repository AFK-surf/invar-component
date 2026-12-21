# invar-mobile: styles

How to turn what a person says about a product's style ("a banking app", "warm and editorial", "our brand is
this green", "like this screenshot") into the look a phone app is drawn in, with `invar-mobile` at the revision
[SKILL.md](SKILL.md) names. Every `pion` block here type-checks against that revision and every test block runs
green against it.

Two things are kept apart everywhere in this skill ([SKILL.md](SKILL.md), "Two layers"):

- **Layer A** is what makes a screen native and fast. No style moves it.
- **Layer B** is the look. The library has one of its own (white paper, one blue accent, pure greys, soft solid
  shadows, Inter, critically damped springs) and it is a default, not a rule. When a person names a style, a brand
  or a kind of product, the look is theirs to choose, and handing back the default grey and white is a failed task.

## When this file applies

| The person said | Do |
|---|---|
| nothing about style, brand or product type | The default look. Do not invent a style nobody asked for |
| a style ("playful", "calm", "premium", "minimal", "dark") | The protocol below |
| a brand (a colour, a typeface, "like our website") | The protocol below, the brand's colour as the seed |
| a kind of product ("a wallet", "a kids' learning app", "a reading app") | The protocol below, from the nearest of the four product presets |
| a reference (a screenshot, another app's name) | Read it into the six axes first, then the protocol |

## The six axes

A phone's look is six choices. Each is one field of `mobile_tokens::MobilePreset` (`preset.pion`), each a short list
of values, and a theme is only ever worked out of them (`Theme::from_preset`). Read a brief by writing down what it
asks on each axis; an axis the brief does not mention keeps the nearest preset's value.

| Axis | Field | Choices | What it turns | What it never turns |
|---|---|---|---|---|
| 1. Canvas and neutrals | `neutral : NeutralChroma`, `dark : Bool` | `Whisper` (pure greys), `Soft` (a warm breath, the page stays white), `Paper` (a warm paper page) | the canvas, every fill of the ladder, the rule, the three inks | the ladder's order (a fill never matches its holder), ink contrast |
| 2. Brand accent and the commit | `accent : MobileAccent` or `brand : Option[Int64]`; `cta : MobileCta` | ten palette accents, or any seed `0xRRGGBBAA`; the commit in the `Accent` or the `Ink` | `Theme::accent` / `on_accent`, `Theme::cta` / `on_cta`, every tint | the danger, positive and warning colours; one solid commit a screen |
| 3. Depth | `finish : MobileFinish`, `material : SurfaceMaterial` | `Flat`, `Soft`, `Lifted`; `Solid`, `LiquidGlass` | the raised, float and overlay shadows; floating chrome's material | what pops over keeps a shadow; no blur at rest; glass only on floating chrome |
| 4. Roundness | `roundness : Roundness` | `Native`, `Soft` (+4pt), `Crisp` (-4pt) | the role corners `r_xs` … `r_l` and what is concentric with them | capsules, `r_sheet` 38, `r_sheet_foot` 47, `r_display` 55 |
| 5. Typeface | `heading : MobileFace`, `body : MobileFace` | `Inter`, `System`, `Brand` (the app's own, `provide_brand_face`) | the face titles (`LargeTitle` … `Title3`) and all other words are set in | sizes, line boxes, weights, Dynamic Type, the 12pt floor |
| 6. Motion feel | `feel : MobileFeel` | `Native`, `Snappy` (response x0.85), `Lively` (a place or a size lands at damping 0.8) | springs, where a way sets out (`go_way`, `put_way_at`) | 1:1 drags, the speed handed on, colours never overshooting, Reduce Motion |

What each choice works out to (measured at this revision):

| Choice | Light | Dark |
|---|---|---|
| `Whisper` | canvas `#FFFFFF`, well `#F2F2F2`, ink `#0D0D0D` | canvas `#0F0F0F`, well `#2C2C2E`, ink `#F5F5F5` |
| `Soft` | canvas `#FFFFFF`, well `#F5F2EC`, ink `#0F0D08` | canvas `#100F0C`, well `#2E2C29`, ink `#F9F5EE` |
| `Paper` | canvas `#FDF6EB`, well `#F0E9DE`, ink `#100C07` | canvas `#110F0A`, well `#2F2C27`, ink `#FAF4EB` |
| `Roundness::Soft` | `r_l` 28, `r_m` 20, `r_s` 16, `r_xs` 8 | the same |
| `Roundness::Crisp` | `r_l` 20, `r_m` 12, `r_s` 8, `r_xs` 4 | the same |
| `MobileFinish::Flat` | raised and float shadows none; a floating surface takes the well's grey so it still shows; overlay shadow kept | shadows none; surfaces as they are (dark already lifts by fill) |
| `MobileFinish::Lifted` | each shadow's blur, drop and ink x1.5 (float: sigma 24, down 6, black 12%) | the same factors (float: black 60%) |
| `MobileCta::Ink` | commit `#0D0D0D`, its words the canvas | commit `#F5F5F5`, its words the canvas |

**Mobile opens no density axis and no edge axis, on purpose.** A phone's targets are 44pt / 48dp, its rows 48 / 52 /
64, its body text 17pt: that is the Human Interface Guidelines' floor for a finger and an eye at arm's length, not a
style. And a phone's controls are filled, never outlined: there is no `EdgeStyle`, no `Outline` emphasis, no bordered
input, no hard-edged shadow. Chrome geometry is not a style either: the tab bar stays a floating capsule, content
still leaves on a soft edge, nothing is a full-width bar. A brief that asks for any of these is answered by the
conflict rules below, never by painting it in a page.

## The four product presets

Start from the nearest and turn it. Each is a literal of the one preset (`MobilePreset::to_pion()` prints any look
back as its literal).

| Preset | For | Accent | Neutral | Commit | Roundness | Finish | Feel | Faces |
|---|---|---|---|---|---|---|---|---|
| `MobilePreset::default()` | no style asked | `Blue` | `Whisper` | `Accent` | `Native` | `Soft` | `Native` | Inter / Inter |
| `MobilePreset::fintech_crisp()` | a bank, a wallet, a broker | `Indigo` | `Whisper` | `Ink` | `Crisp` | `Soft` | `Snappy` | System / System |
| `MobilePreset::brand_consumer(seed)` | a consumer product led by its colour: social, learning, shopping, fitness | the seed | `Soft` | `Accent` | `Soft` | `Lifted` | `Lively` | Brand / Inter |
| `MobilePreset::warm_editorial()` | a magazine, a journal, a reading list | `Amber` | `Paper` | `Ink` | `Native` | `Flat` | `Native` | Brand / Inter |
| `MobilePreset::minimal_flat()` | notes, a to-do list, settings, a utility | `Graphite` | `Whisper` | `Ink` | `Native` | `Flat` | `Native` | Inter / Inter |

Turn one with `with_accent`, `with_brand`, `with_neutral`, `with_cta`, `with_roundness`, `with_finish`, `with_feel`,
`with_faces(heading~, body~)`, `with_material`, `with_dark`, `inverted`.

## The protocol: five steps

1. **Read the brief into the six axes.** One line an axis: what was asked, and the preset value that says it. Words
   map like this: "warm, paper, cosy" to `Paper` or `Soft`; "clean, clinical, technical" to `Whisper`; "premium,
   serious, trustworthy" to `cta: Ink` and `Crisp` or `Native`; "friendly, playful, young" to `Soft` corners,
   `Lifted`, `Lively`; "minimal, quiet, flat" to `Flat` and `Graphite` or one muted accent; "fast, precise" to
   `Snappy`; "editorial, literary" to a serif `Brand` heading on `Paper`.
2. **Say it once, as a preset, in one file.** The app has one look file. It holds the preset (the only place a colour
   literal may appear: the brand's seed), the brand face's bytes, and the few components that say a look for part
   of a screen. The app's root provides it (`provide_preset`); nothing else in the app names a colour, a corner or a
   spring.
3. **Say the rest by role.** Part of a screen in another look (a dark hero, a partner's card) turns the look round
   it: `provide_look(v, fn(p) { p.inverted() })`. A card in a tone is `Surface(tone=SurfaceTone::Tinted(tone))` or
   `Solid(tone)`, and every word in it turns to read on it. A control in a tone is
   `Button(style=ButtonStyle::new(tone, emphasis))`. If a preset and a role cannot say what the brief wants, that is
   a missing component or a missing choice in the library: propose it there. Never a colour, a radius, a shadow or a
   spring in a page.
4. **Run Layer A again, in the look.** Every screen, in the product's look: `assert_mobile_native` on iOS and Android,
   light and dark, at 320 / 393 / 430 wide and Dynamic Type 1.3; `assert_idle_quiet`; the look switched while up
   lays nothing out; the contrast floors hold on the theme the preset works out. A look that fails a gate is
   turned, not the gate.
5. **Show it and say what gave way.** 3x offscreen pictures of the same screen and data in the default look and the
   product's, light and dark. With them, the adaptation note: the preset literal, what each axis was turned to and
   why, and every request Layer A held back with what was done instead. Never a silent substitution.

## When the brief and Layer A disagree

Layer A wins, the nearest thing inside it is done, and the note says so in plain words.

| The brief asks | What holds | Do instead | Say |
|---|---|---|---|
| a light brand colour (a yellow, a lime, a sky blue) as the accent on a white page | an accent reads at least 3:1 on its canvas (`accent_least`) | Give the seed as it is. The library moves only its lightness, hue kept: `#FFD400` is drawn `#A48700` in light and `#FBD53F` in dark, `#58CC02` `#429C00` and `#64CA33` | "Your yellow is drawn darker on white so controls can be seen; it is its full self in dark" |
| white words on a light brand fill | a solid's words read at least `on_color_least` on it | Nothing: `on_color` turns the words near black where white reads less (`#64CA33` takes `#0D0D0D`) | "Words on the brand colour are dark where white would not read" |
| a bright fill with dark words as the commit, in light (the brand button as on the website) | the same 3:1, so the light look never draws a pale solid accent | Seed with the brand's dark member (`#163300` stays as it is, white words at 13.9:1), or `cta: Ink` and keep the bright colour for its dark look | "The library cannot draw that fill in light at this revision" and propose it upstream |
| a commit whose words must meet 4.5:1 | the gate's floor for words on a solid is `on_color_least` 2.75 (the default blue's own: 3.62 light, 2.86 dark) | `cta: MobileCta::Ink`: the commit reads 17:1 or more in every look | which floor the product asked for and that the commit is in ink for it |
| smaller controls, denser rows, "fit more in" | 44pt / 48dp targets; row heights; no density axis | The compact visuals with a full reach: `Button(size=S)` 36, `Xs` 28, `IconButton(tier=Compact)` 32, `MetaChip` 32; a `WindowedList` for length | "Targets stay a finger wide; the visuals are the compact tier" |
| smaller text (10 or 11pt captions, a 13pt body) | nothing a person reads under 12pt; HIG text styles | `Footnote` 13, `Caption1` 12; `provide_type_scale(v, fn() { 0.88 })` for a denser subtree (never under 12) | the smallest size used |
| outlined inputs, bordered cards, hairline boxes | fields are a filled well, no border at rest; no box in a box | `TextField(style=Filled)` or `InRow`; separate by the fill ladder, a `Separator`, space | "Fields are filled, as on iOS; there is no outline style" |
| square corners everywhere, square buttons | capsules for what is pressed; sheets concentric with the display | `Roundness::Crisp` (cards 20, control boxes 12, marks 4) | "Crisp is the squarest; buttons stay capsules, sheets keep the screen's corner" |
| hard offset shadows, thick strokes (neo-brutal) | solid soft shadows only; no stroke on a control | `Flat` with `Crisp` and a saturated seed, `cta: Ink` | that hard shadows and strokes are not drawn on mobile |
| no animation, instant cuts | things travel; interruptible springs | `MobileFeel::Snappy`; Reduce Motion is the person's own switch | "Snappy is the quickest; there is no instant" |
| everything bouncy | a finger is followed 1:1; a colour never passes its end | `MobileFeel::Lively` | what bounces (places and sizes) and what does not |
| the page itself in the brand colour | the canvas is a neutral (`Whisper`, `Soft`, `Paper`) | A hero card in `SurfaceTone::Solid(.Accent)`; a dark section by `provide_look` | "The brand colour is on cards and controls; the page stays paper" |
| a full-width coloured header, a labelled tab bar, a top rule | floating chrome over a soft edge | `NavBar`, `MobileShell`; the brand through the accent | that bars keep the native shape |
| glass everywhere | glass only on chrome floating over what scrolls | `with_material(SurfaceMaterial::LiquidGlass)` | where glass is and is not |
| its own red, green or amber for states | `danger`, `positive`, `warning` are the library's in every look | Roles: `Tone::Danger`, `Positive`, `Warning` | that state colours are not part of a preset |

Three more things a look does not reach at this revision, so a brief that needs them is a proposal to the library
and a line in the note, not a workaround: the accent discs (`IconButton(kind=Accent)`, a sheet's ✓, `FAB`) stay in
the accent when the commit is in ink (only `Button`'s `Primary` and an accent `Solid` style read `Theme::cta`); a
component with a ground of its own inside a toned card (a `Tag`, a quiet button) keeps its own ground
(only words and glyphs turn); and the numeral face of large figures (`AmountDisplay`, `NumberPad`) is the library's.

## The look file

One file an app. Everything a recipe below needs from it:

```pion
///| The app under `look`, light or dark as the system says: built once, at the root (a host's chrome: the one
///| place that sizes a node). `provide_preset` gives the subtree its theme, its motion's feel and its material.
#render_thread
pub fn MyLookRoot(parent : view::View, look~ : mobile_tokens::MobilePreset, app~ : (view::View) -> Unit) -> view::View {
  parent.box(fn(v : view::View) -> Unit {
    mobile_tokens::provide_preset(v, fn() { look.with_dark(ui::system_dark()) })
    let _ = v.fill()
    app(v)
  })
}

///| What `children` builds, in the look round it turned by `turn`: a dark hero on a light page
///| (`fn(p) { p.inverted() }`), a card in another brand (`fn(p) { p.with_brand(seed) }`). Its input is turned, never
///| a colour, so contrast, the dark twin and the pressed grounds are all worked out again.
#render_thread
pub fn MyLook(parent : view::View, turn~ : (mobile_tokens::MobilePreset) -> mobile_tokens::MobilePreset, children~ : (view::View) -> Unit) -> view::View {
  parent.box(fn(v : view::View) -> Unit {
    mobile_tokens::provide_look(v, turn)
    children(v)
  })
}

///| A card in a tone: `Kind` the grey group's own fill, `Tinted(tone)` a wash of the tone, `Solid(tone)` its ground,
///| on which every `Label` and `Glyph` it holds turns to read. Its corner is the look's (`r_l` moved by roundness).
#render_thread
pub fn MyToneCard(parent : view::View, tone~ : mobile_tokens::SurfaceTone = mobile_tokens::SurfaceTone::Kind, children~ : (view::View) -> Unit) -> view::View {
  mobile_ui::Surface(parent, kind=mobile_ui::SurfaceKind::Well, tone~, children=fn(card : view::View) -> Unit {
    let _ = mobile_ui::Padded(card, x=mobile_tokens::Spacing::X2l, y=mobile_tokens::Spacing::Xl, children~)
  })
}

///| A screen's one commit on its foot, as wide as the foot. `Button`'s default kind is the commit: it reads
///| `Theme::cta`, so the preset decides whether it is the accent or the ink, never the page.
fn my_commit(root : view::View, label : String, on_press : () -> Unit) -> Unit {
  let _ = mobile_ui::FootBar(root, children=fn(row : view::View) -> Unit {
    let _ = row.box(fn(b : view::View) -> Unit {
      let _ = mobile_ui::gives_way(b)
      let _ = mobile_ui::Button(b, label=fn() { label }, fill=true, on_press~)
    })
  })
}

///| The room a page keeps clear over its foot commit.
fn my_commit_room(v : view::View) -> Double {
  mobile_tokens::foot_of(v) + mobile_tokens::btn_l + mobile_tokens::sp_24
}
```

Rules of the file:

- A preset is built from `MobilePreset::default()` or a product preset and turned with `with_*`. A `Theme` is never
  written as a struct literal and never edited field by field.
- `provide_preset` and `provide_look` are called on a node before it holds anything.
- `provide_theme(v, dark)` gives the **default** look. Under a product look it would throw the look away: to turn a
  subtree light or dark there, `provide_look(v, fn(p) { p.with_dark(true) })`.
- Pages do not read the theme. An atom of your own reads it by role inside a `view::Live::By`
  (`mobile_tokens::theme(v).cta`, `.corner(mobile_tokens::r_m)`), never a default's value.

## Roles: what a page may say

| Say | With | Gives |
|---|---|---|
| the commit | `Button(...)` (kind `Primary`) | `Theme::cta` / `on_cta`: the accent, or the ink where the preset says so |
| a neutral commit, whatever the preset | `Button(kind=Ink)` | the ink, its words the canvas |
| a control in a tone | `Button(style=mobile_tokens::ButtonStyle::new(tone, emphasis))` | `Tone`: `Neutral`, `Ink`, `Accent`, `Danger`, `Positive`, `Warning`. `Emphasis`: `Solid` (its ground), `Tinted` (a 12% wash, 22% in dark), `Quiet` (the pill's grey, words in the tone), `Plain` (no ground). The kind still says its size, weight and haptic |
| a card in a tone | `Surface(kind=Well, tone=SurfaceTone::Tinted(tone))` or `Solid(tone)` | the fill; on `Solid`, primary and accent inks become the tone's own words, secondary 72% and tertiary 52% of them, never under the floor |
| another look for a subtree | `provide_look(v, fn(p) { ... })` | a theme, a feel and a material worked out again from the turned preset |

Positive and warning words are darkened or lightened until they read 4.5:1 as words (`tone_ink`); their bright
colours stay for marks, tracks and solid grounds. Two traps: in a `Solid(.Accent)` card the commit is `Button(kind=Ink)`
or a quiet one, never the accent on itself; and under `cta: Ink` an `Ink` solid card would hide the commit the same
way.

## Recipe 1: a money app (`fintech_crisp`)

Brief: "a wallet; serious, precise, our green". Axes: neutrals `Whisper`; accent the bank's green `#1A7F5A` (4.97:1
on white, drawn as given; `#459572` in dark), commit in `Ink`; depth `Soft`; corners `Crisp`; faces the system's;
feel `Snappy`. The balance stands in a card that is dark in both looks (`provide_look`), a notice in a positive tint,
a risky action as a quiet danger.

```pion
///| The wallet's look: the money preset with the bank's own green.
pub fn my_bank_look() -> mobile_tokens::MobilePreset {
  mobile_tokens::MobilePreset::fintech_crisp().with_brand(0x1A7F5AFFL)
}

///| A wallet's home: the balance in a card always dark, a positive notice, the day's ledger, one commit.
#render_thread
pub fn MyBankHome(parent : view::View) -> view::View {
  mobile_ui::Screen(parent, children=fn(root : view::View) -> Unit {
    let sc = view::Scroll::list()
    let top = fn(col : view::View) -> Double { mobile_ui::nav_bar_room(col, mode=mobile_ui::TitleMode::Large) }
    let _ = mobile_ui::ScrollColumn(root, scroll=sc, top~, foot=my_commit_room, gap=mobile_tokens::sp_16, children=fn(col : view::View) -> Unit {
      let _ = mobile_ui::PageInset(col, side=mobile_ui::InsetSide::WellInset, children=fn(d : view::View) -> Unit {
        let _ = MyLook(d, turn=fn(p) { p.with_dark(true) }, children=fn(hero : view::View) -> Unit {
          let _ = MyToneCard(hero, children=fn(c : view::View) -> Unit {
            let _ = mobile_ui::Footnote(c, text=fn() { "Total balance" }, ink=mobile_ui::Ink::Secondary)
            let _ = mobile_ui::Title(c, text=fn() { "$12,480.55" }, level=0, tabular=true)
            let _ = mobile_ui::Gap(c, step=mobile_tokens::Spacing::Lg)
            let _ = mobile_ui::Button(c, label=fn() { "Add money" }, icon="plus", size=mobile_ui::ButtonSize::S, fill=true, on_press=fn() { () })
          })
        })
        let _ = mobile_ui::Gap(d, step=mobile_tokens::Spacing::Lg)
        let _ = MyToneCard(d, tone=mobile_tokens::SurfaceTone::Tinted(.Positive), children=fn(c : view::View) -> Unit {
          let _ = mobile_ui::Label(c, text=fn() { "Cash back" }, style=mobile_tokens::TextStyle::Headline)
          let _ = mobile_ui::Label(c, text=fn() { "You earned $4.20 this week" }, style=mobile_tokens::TextStyle::Subheadline, ink=mobile_ui::Ink::Secondary)
        })
      })
      let _ = mobile_ui::TransactionGroup(col, title=fn() { "Today" }, children=fn(g : view::View) -> Unit {
        let _ = mobile_ui::TransactionRow(g, title=fn() { "Corner Bakery" }, subtitle=fn() { "Card" }, amount=fn() { "-$8.40" }, lead=mobile_ui::TxLead::glyph("credit-card"))
        let _ = mobile_ui::TransactionRow(g, title=fn() { "Salary" }, subtitle=fn() { "Transfer" }, amount=fn() { "+$3,200.00" }, lead=mobile_ui::TxLead::glyph("arrow-down"), kind=fn() { mobile_ui::TxKind::TxIncome })
      })
      let _ = mobile_ui::PageInset(col, children=fn(d : view::View) -> Unit {
        let _ = mobile_ui::Button(d, label=fn() { "Freeze card" }, kind=mobile_ui::ButtonKind::Secondary, style=mobile_tokens::ButtonStyle::new(.Danger, .Quiet), on_press=fn() { () })
      })
    })
    let _ = mobile_ui::EasingEdge(root, top=false, height=0.0, reach=my_commit_room, past=fn() { mobile_ui::scroll_past_foot(sc) })
    my_commit(root, "Send", fn() { () })
    let _ = mobile_ui::NavBar(root, title=fn() { "Wallet" }, mode=mobile_ui::TitleMode::Large, scrolled=fn() { sc.drawn_now() }, scroll=fn() { Some(sc) })
  })
}
```

What the preset did without the page saying it: `Send` is ink with white words (dark: near white with dark words),
the cards' corners are 20, `Add money` in the dark hero is the light commit, springs answer 15% quicker.

## Recipe 2: a consumer brand (`brand_consumer`)

Brief: "a language-learning app; friendly, playful, our green `#58CC02`". Axes: neutrals `Soft`; accent the seed,
commit in the accent; depth `Lifted`; corners `Soft`; heading the brand face; feel `Lively`. The conflict: `#58CC02`
reads 2.1:1 on white, so it is drawn `#429C00` in light (3.51:1, white words) and `#64CA33` in dark (dark words). That
goes in the note. A paid plan's card stands in another brand's colour through `provide_look`.

```pion
///| The learning app's look: the consumer preset seeded with the brand's green.
pub fn my_learn_look() -> mobile_tokens::MobilePreset {
  mobile_tokens::MobilePreset::brand_consumer(0x58CC02FFL)
}

///| The paid plan's card: the look round it, in the plan's violet and always dark.
pub fn my_learn_plus(p : mobile_tokens::MobilePreset) -> mobile_tokens::MobilePreset {
  p.with_brand(0x7C3AEDFFL).with_dark(true)
}

///| Today's page: a streak in the brand's solid ground, the unit's progress, a reward to claim, the plan's card.
#render_thread
pub fn MyLearnHome(parent : view::View) -> view::View {
  mobile_ui::Screen(parent, children=fn(root : view::View) -> Unit {
    let sc = view::Scroll::list()
    let top = fn(col : view::View) -> Double { mobile_ui::nav_bar_room(col, mode=mobile_ui::TitleMode::Large) }
    let _ = mobile_ui::ScrollColumn(root, scroll=sc, top~, foot=my_commit_room, gap=mobile_tokens::sp_16, children=fn(col : view::View) -> Unit {
      let _ = mobile_ui::PageInset(col, side=mobile_ui::InsetSide::WellInset, children=fn(d : view::View) -> Unit {
        let _ = MyToneCard(d, tone=mobile_tokens::SurfaceTone::Solid(.Accent), children=fn(c : view::View) -> Unit {
          let _ = mobile_ui::Title(c, text=fn() { "7 day streak" }, level=2)
          let _ = mobile_ui::Label(c, text=fn() { "Practise today to keep it" }, style=mobile_tokens::TextStyle::Subheadline, ink=mobile_ui::Ink::Secondary)
          let _ = mobile_ui::Gap(c, step=mobile_tokens::Spacing::Lg)
          let _ = mobile_ui::Button(c, label=fn() { "Continue" }, kind=mobile_ui::ButtonKind::Ink, size=mobile_ui::ButtonSize::M, fill=true, on_press=fn() { () })
        })
        let _ = mobile_ui::Gap(d, step=mobile_tokens::Spacing::Lg)
        let _ = MyToneCard(d, children=fn(c : view::View) -> Unit {
          let _ = mobile_ui::Label(c, text=fn() { "Unit 3: Travel" }, style=mobile_tokens::TextStyle::Headline)
          let _ = mobile_ui::Gap(c, step=mobile_tokens::Spacing::Md)
          let _ = mobile_ui::ProgressBar(c, value=fn() { 0.6 }, label="Unit progress")
          let _ = mobile_ui::Gap(c, step=mobile_tokens::Spacing::Md)
          let _ = mobile_ui::Footnote(c, text=fn() { "6 of 10 lessons" }, ink=mobile_ui::Ink::Secondary)
        })
        let _ = mobile_ui::Gap(d, step=mobile_tokens::Spacing::Lg)
        let _ = mobile_ui::Button(d, label=fn() { "Claim 20 XP" }, kind=mobile_ui::ButtonKind::Secondary, style=mobile_tokens::ButtonStyle::new(.Positive, .Tinted), fill=true, on_press=fn() { () })
        let _ = mobile_ui::Gap(d, step=mobile_tokens::Spacing::Lg)
        let _ = MyLook(d, turn=my_learn_plus, children=fn(plus : view::View) -> Unit {
          let _ = MyToneCard(plus, tone=mobile_tokens::SurfaceTone::Solid(.Accent), children=fn(c : view::View) -> Unit {
            let _ = mobile_ui::Label(c, text=fn() { "Plus" }, style=mobile_tokens::TextStyle::Headline)
            let _ = mobile_ui::Label(c, text=fn() { "No ads, unlimited practice" }, style=mobile_tokens::TextStyle::Subheadline, ink=mobile_ui::Ink::Secondary)
          })
        })
      })
    })
    let _ = mobile_ui::EasingEdge(root, top=false, height=0.0, reach=my_commit_room, past=fn() { mobile_ui::scroll_past_foot(sc) })
    my_commit(root, "Start lesson", fn() { () })
    let _ = mobile_ui::NavBar(root, title=fn() { "Today" }, mode=mobile_ui::TitleMode::Large, scrolled=fn() { sc.drawn_now() }, scroll=fn() { Some(sc) })
  })
}
```

In the streak card the button is `Ink`, not the commit: the accent on the accent would not show. `Claim 20 XP` is
`Secondary` in size and haptic and positive in paint.

## Recipe 3: a reader (`warm_editorial`)

Brief: "a reading app; warm, literary, like paper; our serif for titles". Axes: neutrals `Paper`; accent `Amber`,
commit in `Ink`; depth `Flat`; corners `Native`; heading the brand's serif, body Inter; feel `Native`. Titles are set
at weight 600, so that weight of the serif is the one to give. The bytes are the app's own font file (here
`fonts/MySerif-SemiBold.ttf` beside `src/`); where a host cannot take it, titles stay in the system's face.

```pion
///| The serif the reader's titles are set in (the app's own file).
let my_serif_semibold : ImmBytes = include_bytes("../fonts/MySerif-SemiBold.ttf")

///| The reader's look: paper, amber, the ink as its commit, nothing lifted, titles in the brand's face.
pub fn my_reader_look() -> mobile_tokens::MobilePreset {
  mobile_tokens::MobilePreset::warm_editorial()
}

///| The brand's face given to the host, once, before the first screen is built.
pub fn my_reader_faces() -> Unit {
  mobile_tokens::provide_brand_face(my_serif_semibold.to_bytes(), weight=mobile_tokens::w_semibold)
}

///| An article: a serif title, paragraphs on the text column, a pulled quote on an amber wash, a listen card in the
///| other of light and dark, one commit.
#render_thread
pub fn MyReaderArticle(parent : view::View) -> view::View {
  mobile_ui::Screen(parent, children=fn(root : view::View) -> Unit {
    let sc = view::Scroll::list()
    let top = fn(col : view::View) -> Double { mobile_ui::nav_bar_room(col) }
    let _ = mobile_ui::ScrollColumn(root, scroll=sc, top~, foot=my_commit_room, gap=mobile_tokens::sp_16, children=fn(col : view::View) -> Unit {
      let _ = mobile_ui::PageInset(col, children=fn(d : view::View) -> Unit {
        let _ = mobile_ui::Title(d, text=fn() { "The Quiet Hours" }, level=0, lines=mobile_ui::Lines::Wrap)
        let _ = mobile_ui::Gap(d, step=mobile_tokens::Spacing::Xs)
        let _ = mobile_ui::Footnote(d, text=fn() { "Lin Park, 8 minutes" }, ink=mobile_ui::Ink::Secondary)
        let _ = mobile_ui::Gap(d, step=mobile_tokens::Spacing::Xl)
        let _ = mobile_ui::Body(d, text=fn() { "Before the city wakes there is an hour that belongs to no one, and it is the best hour to read." })
      })
      let _ = mobile_ui::PageInset(col, side=mobile_ui::InsetSide::WellInset, children=fn(d : view::View) -> Unit {
        let _ = MyToneCard(d, tone=mobile_tokens::SurfaceTone::Tinted(.Accent), children=fn(c : view::View) -> Unit {
          let _ = mobile_ui::Title(c, text=fn() { "A page a day is a book a season." }, level=3, lines=mobile_ui::Lines::Wrap)
        })
        let _ = mobile_ui::Gap(d, step=mobile_tokens::Spacing::Lg)
        let _ = MyLook(d, turn=fn(p) { p.inverted() }, children=fn(listen : view::View) -> Unit {
          let _ = MyToneCard(listen, children=fn(c : view::View) -> Unit {
            let _ = mobile_ui::Label(c, text=fn() { "Listen to this story" }, style=mobile_tokens::TextStyle::Headline)
            let _ = mobile_ui::Gap(c, step=mobile_tokens::Spacing::Lg)
            let _ = mobile_ui::Button(c, label=fn() { "Play" }, icon="play", size=mobile_ui::ButtonSize::S, on_press=fn() { () })
          })
        })
      })
      let _ = mobile_ui::PageInset(col, children=fn(d : view::View) -> Unit {
        let _ = mobile_ui::Button(d, label=fn() { "Save for later" }, kind=mobile_ui::ButtonKind::Text, style=mobile_tokens::ButtonStyle::new(.Neutral, .Plain), on_press=fn() { () })
      })
    })
    let _ = mobile_ui::EasingEdge(root, top=false, height=0.0, reach=my_commit_room, past=fn() { mobile_ui::scroll_past_foot(sc) })
    my_commit(root, "Continue reading", fn() { () })
    let _ = mobile_ui::NavBar(root, title=fn() { "Essay" }, scrolled=fn() { sc.drawn_now() })
  })
}
```

`Flat` on paper: nothing casts a lifting shadow, floating chrome takes the well's `#F0E9DE` so it still stands off
the `#FDF6EB` page, and a menu or a sheet keeps its shadow. `Save for later` is a text button in ink: a quiet link
on a page where the amber is kept for the quote.

## Recipe 4: a quiet tool (`minimal_flat`)

Brief: "a to-do list; minimal, calm, no decoration". Axes: neutrals `Whisper`; accent `Graphite`, commit in `Ink`;
depth `Flat`; corners `Native`; Inter; feel `Native`. Colour appears only where it carries meaning: an overdue
notice on a warning wash, and one focus card whose subtree turns its accent to orange.

```pion
///| The to-do list's look: graphite, the ink as its commit, nothing lifted.
pub fn my_tasks_look() -> mobile_tokens::MobilePreset {
  mobile_tokens::MobilePreset::minimal_flat()
}

///| Today's tasks: an overdue notice, the list, a focus card with an accent of its own, one commit.
#render_thread
pub fn MyTasksToday(parent : view::View) -> view::View {
  mobile_ui::Screen(parent, children=fn(root : view::View) -> Unit {
    let sc = view::Scroll::list()
    let done = signals::signal([true, false, false])
    let names = ["Reply to Lin", "Book the venue", "Send the invoice"]
    let top = fn(col : view::View) -> Double { mobile_ui::nav_bar_room(col, mode=mobile_ui::TitleMode::Large) }
    let _ = mobile_ui::ScrollColumn(root, scroll=sc, top~, foot=my_commit_room, gap=mobile_tokens::sp_16, children=fn(col : view::View) -> Unit {
      let _ = mobile_ui::PageInset(col, side=mobile_ui::InsetSide::WellInset, children=fn(d : view::View) -> Unit {
        let _ = MyToneCard(d, tone=mobile_tokens::SurfaceTone::Tinted(.Warning), children=fn(c : view::View) -> Unit {
          let _ = mobile_ui::Label(c, text=fn() { "2 tasks are overdue" }, style=mobile_tokens::TextStyle::Headline)
          let _ = mobile_ui::Footnote(c, text=fn() { "The oldest is from Monday" }, ink=mobile_ui::Ink::Secondary)
        })
      })
      for i = 0; i < 3; i = i + 1 {
        let n = i
        let _ = mobile_ui::CheckRow(col, title=fn() { names[n] }, checked=fn() { done.get()[n] }, on_press=fn() {
          let now = done.untracked().copy()
          now[n] = !now[n]
          done.set(now)
        })
      }
      let _ = mobile_ui::PageInset(col, side=mobile_ui::InsetSide::WellInset, children=fn(d : view::View) -> Unit {
        let _ = MyLook(d, turn=fn(p) { p.with_accent(.Orange) }, children=fn(focus : view::View) -> Unit {
          let _ = MyToneCard(focus, tone=mobile_tokens::SurfaceTone::Tinted(.Accent), children=fn(c : view::View) -> Unit {
            let _ = mobile_ui::Label(c, text=fn() { "Focus: 25 minutes" }, style=mobile_tokens::TextStyle::Headline)
            let _ = mobile_ui::Gap(c, step=mobile_tokens::Spacing::Md)
            let _ = mobile_ui::ProgressBar(c, value=fn() { 0.4 }, label="Focus time")
          })
        })
      })
      let _ = mobile_ui::PageInset(col, children=fn(d : view::View) -> Unit {
        let _ = mobile_ui::Button(d, label=fn() { "Clear completed" }, kind=mobile_ui::ButtonKind::Text, style=mobile_tokens::ButtonStyle::new(.Danger, .Plain), on_press=fn() { () })
      })
    })
    let _ = mobile_ui::EasingEdge(root, top=false, height=0.0, reach=my_commit_room, past=fn() { mobile_ui::scroll_past_foot(sc) })
    my_commit(root, "New task", fn() { () })
    let _ = mobile_ui::NavBar(root, title=fn() { "Today" }, mode=mobile_ui::TitleMode::Large, scrolled=fn() { sc.drawn_now() }, scroll=fn() { Some(sc) })
  })
}
```

## Prove a look

The tests of a product look are Layer A's, run in the look, plus what the brief promised. One helper mounts a screen
as the app's root does; the first test is the one every recipe above passes.

```pion test
///| `build` as a phone shows it in `look`: light or dark, a platform and an iPhone's safe area.
fn my_look_phone(build : (view::View) -> Unit, look~ : () -> mobile_tokens::MobilePreset, android~ : Bool = false, w~ : Double = 393.0) -> ui::Tester {
  ui::Tester::tree(fn(root : view::View) {
    let _ = root.box(fn(p : view::View) -> Unit {
      mobile_tokens::provide_preset(p, look)
      mobile_tokens::provide_platform(p, if android { mobile_tokens::MobilePlatform::Android } else { mobile_tokens::MobilePlatform::Ios })
      mobile_tokens::provide_safe_area(p, 59.0, 34.0)
      let _ = p.fill()
      build(p)
    })
  }, w~, h=852.0, platform=if android { 2 } else { 1 })
}

///| The drawn ground of the capsule or card the words `words` stand in (the smallest rounded ground round them).
fn my_look_holder(t : ui::Tester, words : String) -> view::Drawn {
  let mut at : Option[view::Drawn] = None
  for d in t.drawn() {
    if d.words == words {
      at = Some(d)
    }
  }
  let w = match at { Some(w) => w; None => abort("no words " + words) }
  let (cx, cy) = (w.x + w.w / 2.0, w.y + w.h / 2.0)
  let mut best : Option[view::Drawn] = None
  for d in t.drawn() {
    if d.radius > 0.0 && (d.ground & 0xFFL) == 0xFFL && d.x <= cx && cx <= d.x + d.w && d.y <= cy && cy <= d.y + d.h {
      match best {
        Some(b) => if d.w * d.h < b.w * b.h { best = Some(d) }
        None => best = Some(d)
      }
    }
  }
  match best { Some(b) => b; None => abort("no holder of " + words) }
}

///| The words `words` as drawn.
fn my_look_words(t : ui::Tester, words : String) -> view::Drawn {
  for d in t.drawn() {
    if d.words == words {
      return d
    }
  }
  abort("no words " + words)
}

test "the four looks: every screen native and quiet in its look, light and dark, iOS and Android, 320 to 430 wide, Dynamic Type 1 and 1.3" {
  my_reader_faces()
  let screens : Array[(String, mobile_tokens::MobilePreset, (view::View) -> Unit)] = [
    ("bank", my_bank_look(), fn(p) { let _ = MyBankHome(p) }),
    ("learn", my_learn_look(), fn(p) { let _ = MyLearnHome(p) }),
    ("reader", my_reader_look(), fn(p) { let _ = MyReaderArticle(p) }),
    ("tasks", my_tasks_look(), fn(p) { let _ = MyTasksToday(p) }),
  ]
  for s in screens {
    let (name, look, build) = s
    for dark in [false, true] {
      for android in [false, true] {
        for w in [320.0, 393.0, 430.0] {
          let t = my_look_phone(build, look=fn() { look.with_dark(dark) }, android~, w~)
          let _ = t.frames(30, ms=16.0)
          let label = "\{name} dark \{dark} android \{android} at \{w}"
          mobile_audit::assert_mobile_native(t, label~, android~)
          mobile_audit::assert_idle_quiet(t, label~)
          // (and with the system's words at 1.3)
          t.set_font_scale(1.3)
          let _ = t.frames(30, ms=16.0)
          mobile_audit::assert_mobile_native(t, label="type 1.3 " + label, android~)
          mobile_audit::assert_idle_quiet(t, label="type 1.3 " + label)
          t.dispose()
        }
      }
    }
  }
}

test "the four looks: each preset drew what the brief asked, by role" {
  // (the money app: the commit in ink, crisp cards, a hero dark in both looks, the bank's green kept as given)
  for dark in [false, true] {
    let look = my_bank_look().with_dark(dark)
    let th = mobile_tokens::Theme::from_preset(look)
    let t = my_look_phone(fn(p) { let _ = MyBankHome(p) }, look=fn() { look })
    let _ = t.frames(30, ms=16.0)
    debug_assert(my_look_holder(t, "Send").ground == th.ink && my_look_words(t, "Send").ink == th.canvas, "the commit is the ink's")
    let hero = my_look_holder(t, "Total balance")
    debug_assert(hero.ground == mobile_tokens::Theme::from_preset(look.with_dark(true)).well, "the hero is dark in both looks")
    debug_assert(hero.radius == mobile_tokens::r_l - mobile_tokens::roundness_step, "a crisp card: \{hero.radius}")
    debug_assert(my_look_words(t, "Freeze card").ink == th.danger, "a quiet danger's words")
    t.dispose()
  }
  debug_assert(mobile_tokens::Theme::from_preset(my_bank_look()).accent == 0x1A7F5AFFL, "a seed that reads is drawn as given")
  debug_assert(mobile_tokens::Theme::from_preset(my_bank_look().with_dark(true)).accent == 0x459572FFL, "its dark twin worked out of it")
  // (the learning app: the seed made readable, soft corners, the streak card's own button not the accent's)
  for dark in [false, true] {
    let look = my_learn_look().with_dark(dark)
    let th = mobile_tokens::Theme::from_preset(look)
    debug_assert(mobile_tokens::contrast(th.accent, th.canvas) >= mobile_tokens::accent_least, "the brand reads on its canvas")
    debug_assert(mobile_tokens::contrast(th.on_accent, th.accent) >= mobile_tokens::on_color_least, "and its words on it")
    let t = my_look_phone(fn(p) { let _ = MyLearnHome(p) }, look=fn() { look })
    let _ = t.frames(30, ms=16.0)
    let streak = my_look_holder(t, "7 day streak")
    debug_assert(streak.ground == th.accent && my_look_words(t, "7 day streak").ink == th.on_accent, "the streak in the brand's ground")
    debug_assert(streak.radius == mobile_tokens::r_l + mobile_tokens::roundness_step, "a soft card: \{streak.radius}")
    debug_assert(my_look_holder(t, "Continue").ground == th.ink, "in it, an ink button")
    debug_assert(my_look_holder(t, "Start lesson").ground == th.cta && th.cta == th.accent, "the commit in the brand")
    let plus = mobile_tokens::Theme::from_preset(my_learn_plus(look))
    debug_assert(my_look_holder(t, "Plus").ground == plus.accent && plus.accent != th.accent, "the plan's card in its own brand")
    t.dispose()
  }
  let learn = mobile_tokens::Theme::from_preset(my_learn_look())
  debug_assert(learn.accent == 0x429C00FFL && learn.on_accent == 0xFFFFFFFFL, "light: the green darkened to read")
  let learn_dark = mobile_tokens::Theme::from_preset(my_learn_look().with_dark(true))
  debug_assert(learn_dark.accent == 0x64CA33FFL && learn_dark.on_accent == 0x0D0D0DFFL, "dark: bright, its words dark")
  // (the reader: paper, the brand's face for titles, nothing lifted but what pops over; whether the host took the
  // font is a picture's check: a headless tester has no host to give it to)
  my_reader_faces()
  let paper = mobile_tokens::Theme::from_preset(my_reader_look())
  debug_assert(paper.canvas == 0xFDF6EBFFL && paper.heading_face == mobile_tokens::brand_face && paper.body_face == mobile_tokens::ui_face, "paper and its faces")
  debug_assert(paper.shadow_float.ink == 0L && paper.shadow_overlay.ink != 0L && paper.floating == paper.well, "flat")
  // (the tool: graphite, the ink's commit, the focus card's accent its own)
  let tasks = my_tasks_look()
  let t = my_look_phone(fn(p) { let _ = MyTasksToday(p) }, look=fn() { tasks })
  let _ = t.frames(30, ms=16.0)
  let th = mobile_tokens::Theme::from_preset(tasks)
  let orange = mobile_tokens::Theme::from_preset(tasks.with_accent(.Orange))
  debug_assert(my_look_holder(t, "New task").ground == th.ink, "the commit in ink")
  debug_assert(my_look_holder(t, "Focus: 25 minutes").ground == mobile_tokens::tinted(orange, orange.well, orange.accent), "the focus card's wash is the orange's")
  debug_assert(my_look_words(t, "Clear completed").ink == th.danger, "a plain danger's words")
  t.dispose()
  // (the app's root: the same look in the system's dark)
  let rooted = ui::Tester::tree(fn(root : view::View) {
    let _ = MyLookRoot(root, look=tasks, app=fn(v) { let _ = MyTasksToday(v) })
  }, w=393.0, h=852.0, platform=1, dark=true)
  let _ = rooted.frames(30, ms=16.0)
  debug_assert(my_look_holder(rooted, "New task").ground == mobile_tokens::Theme::from_preset(tasks.with_dark(true)).ink, "the root follows the system's dark")
  rooted.dispose()
}

test "a look switched while a screen is up lays nothing out and rests; a face changed sets the words again once" {
  let look = signals::signal(my_bank_look())
  let t = my_look_phone(fn(p) { let _ = MyBankHome(p) }, look=fn() { look.get() })
  let _ = t.frames(30, ms=16.0)
  let turns : Array[(String, (mobile_tokens::MobilePreset) -> mobile_tokens::MobilePreset)] = [
    ("dark", fn(p) { p.with_dark(true) }),
    ("brand", fn(p) { p.with_brand(0x58CC02FFL) }),
    ("paper", fn(p) { p.with_neutral(.Paper) }),
    ("accent commit", fn(p) { p.with_cta(.Accent) }),
    ("soft corners", fn(p) { p.with_roundness(.Soft) }),
    ("lifted", fn(p) { p.with_finish(.Lifted) }),
    ("lively", fn(p) { p.with_feel(.Lively) }),
    ("light", fn(p) { p.with_dark(false) }),
  ]
  for turn in turns {
    look.set((turn.1)(look.get()))
    let _ = t.frame(ms=16.0)
    let perf = t.frame_perf()
    debug_assert(perf.laid == 0 && perf.tree_laid == 0, "\{turn.0}: laid \{perf.laid}")
    let _ = t.frames(4, ms=16.0)
    mobile_audit::assert_idle_quiet(t, label=turn.0)
    mobile_audit::assert_mobile_native(t, label=turn.0)
  }
  // (the faces: the one choice that sets words again, once, then still)
  look.set(look.get().with_faces(heading=.Inter, body=.Inter))
  let _ = t.frames(8, ms=16.0)
  mobile_audit::assert_idle_quiet(t, label="faces")
  mobile_audit::assert_mobile_native(t, label="faces")
  t.dispose()
}
```

Pictures of a look are taken as any other ([PATTERNS.md](PATTERNS.md) §10), the frame providing the preset in place
of the default theme: `mobile_tokens::provide_preset(root, fn() { look.with_dark(dark) })`. Take the same screen and
data in `MobilePreset::default()` and in the product's look, light and dark. The library's own are
`packages/mobile_shots` `looks-<preset>-<light|dark>`.

## The adaptation note

What goes with the pictures, every time a look was asked for. Short, and nothing left out:

```text
Look: mobile_tokens::MobilePreset::brand_consumer(0x58CC02FFL)
Brief: "friendly, playful, our green"

Canvas and neutrals   Soft            warm greys, the page stays white
Accent and commit     seed #58CC02    commit in the accent
Depth                 Lifted          deeper soft shadows
Roundness             Soft            cards 28, control boxes 20
Typeface              Brand / Inter   titles in the brand's face (weights given: 600)
Motion feel           Lively          places and sizes land with a little give

Held by the native floor:
- #58CC02 reads 2.1:1 on white. Drawn #429C00 in light (3.51:1, white words) and #64CA33 in dark (dark words).
- Asked for 32pt icon buttons: drawn 32 (IconButton, Compact tier), each with a 44pt / 48dp target.

Gates: assert_mobile_native and assert_idle_quiet, light and dark, iOS and Android, 320 / 393 / 430 wide; look
switch laid == 0. Not verified: a device's frame pacing.
```

## Review of a styled screen

- Does every axis the brief named show in the picture, and is every unnamed one the nearest preset's?
- Is the look said in one file, as one preset? No colour literal, radius, shadow or spring anywhere else?
- No `Theme` struct literal, no `provide_theme` under the product's look, no component passed a raw colour?
- One solid commit a screen, drawn by `Button`'s `Primary` (or `Ink`), its colour the preset's doing?
- Words on every toned card read, and no accent control stands on the accent?
- Layer A green in the look: both platforms, light and dark, three widths, Dynamic Type 1.3, idle quiet, switch
  `laid == 0`?
- Is the adaptation note there, with each thing held back and what was done instead?
