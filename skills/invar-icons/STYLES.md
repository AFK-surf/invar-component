# Styles: one set for many products

A game and a bank want the same bell drawn in two ways. They do not want two sets. This page is the rules by which one
drawing serves both: what a style may say, what it never touches, and what a new icon owes to every style.

## 1 What a style is

A drawing answers *what is it*. A style answers *whose is it*. The two are kept apart, and this is the whole design:

- **The skeleton never changes.** Where a line runs, which part names it, where it hinges: that is the drawing
  (`scripts/icon_shards`), and it is the same in every style. So whatever is read right in one is read right in all, and a page
  does not move when its style does. Its size gives way by a few hundredths at most: a square thing is 13.5 units large and not 14
  where its corners are nearly sharp (`R0Sharp`, `R0Round`, `R1`, `C1`), and a leaning one is smaller by what it needs to stay in
  its box.
- **A style says five things over it**, the same for all icons alike. Each answers one question a pen has to answer
  anyway, so nothing is added that a drawing would not have had.
- **No drawing knows a style, and no style knows a drawing.** There is no list of icons in the renderer and no drawing for a
  style. A solid may be drawn for itself, and that belongs to the thing: `Filled` shows it, and `Toned` finds the body in it.
  Where a style comes out wrong, a rule is wrong, or the drawing did not say what it is (section 5).
- **Few closed choices, no sliders.** Every value was looked at over the whole set. A number in between was not.
- **Colour is no part of it.** An icon takes the ink of its place. Two tones are two strengths of that one ink.

| What is asked | Field | Choices (desktop; on a phone) | It changes | It never changes |
|---|---|---|---|---|
| How heavy is the line? | `stroke` | `S1`, `S1_5`, `S2`; `Fine`, `Regular`, `Bold` | the pen: 1, 1.5 and 1.75 pt at 16 | one pen for all lines; the outer edge of a body, but for a ring so small that its hole would close; the middle of a line, but in a sign of lines alone and in a mark that stands free in a frame, which draw in or out a little by one rule |
| How does it turn a corner and end? | `corner` | `R0Sharp`, `R0Round`, `R1`, `R2`, `R3`, `C1`, `C2`, `C3`; `Sharp`, `Crisp`, `Small`, `Medium`, `Round`, `CutSmall`, `CutMedium`, `CutLarge` | corners: square, round or cut by one straight edge, and the ends of lines with them | rounds that are the form of the thing: wheels, bowls, waves, handles, what lives |
| What stands for its body? | `fill` | `Outlined`, `Filled`, `Toned` | lines, a solid, or lines over the body in 22 % of the ink | what is chosen is still told from what is not (section 3) |
| How does it stand? | `stance` | `Upright`, `Leaning` | the top goes forward by 14 % of the height, as slanted letters do | the way it leans when a page reads from the right |
| How does it move? | `feel` of the suite | `Restrained`, `Lively`, `Brisk` (and `Instant`); `Native`, `Lively`, `Snappy` | how long an act takes and how far it gathers itself and comes back too far; on a phone, where icons have no acts, how quickly one turns into its other state | what it does, where its hinge is, where it ends |

The first four are an `IconVariant`. There are 8 × 3 × 3 × 2 = 144 of them and every icon has a drawing in each. The fifth is the feel
the whole suite moves in: an icon that bounces on a page that does not is a stranger there.

## 2 The six manners

A manner is one word for five choices that belong together (`IconManner`). It is where to start from, not a sixth choice:
nothing knows afterwards that it was used, and each of the five can still be said by itself.

| Manner | For | Line | Corner | Body | Stance | Feel | Why these go together |
|---|---|---|---|---|---|---|---|
| `Plain` | tools, work, anything unsaid | 1.5 | round, 25 % | lines | upright | restrained | the set's own look: it steps back behind the words |
| `Playful` | games, children, rewards | heavy | round, 25 % | two tones | upright | lively | a toy is thick, soft at every edge, filled with colour, and springs |
| `Athletic` | sport, speed, live scores | heavy | cut, 25 % | solid | leaning | brisk | what runs leans into it, has weight, no soft edge, and stops dead |
| `Technical` | instruments, engineering, terminals | fine | cut, 17 % | two tones | upright | brisk | a drawing board: a thin exact line, chamfered parts, the section shaded |
| `Soft` | health, care, home, social | heavy | round, 25 % | lines | upright | lively | full and round but open, so it is warm without being loud |
| `Editorial` | reading, news, shops of fine things | fine | round, 10 % | lines | upright | restrained | as thin as a serif's hairline and nearly square, like set type |

The feel is always said with the rest, over whatever the preset had: `Restrained`, `Lively`, `Brisk` on the desktop, and `Native`,
`Lively`, `Snappy` on a phone. An app that wants another one says it after the manner (`with_feel`).

One word is enough for a whole app. On desktop and on a phone:

```pion
desktop_tokens::provide_look(root, fn(p) { p.with_icon_manner(desktop_tokens::IconManner::Athletic) })
```

```pion
mobile_tokens::provide_look(root, fn(p) { p.with_icon_manner(mobile_tokens::IconManner::Athletic) })
```

One of the five otherwise, and the rest of the manner as it is:

```pion
desktop_tokens::provide_look(root, fn(p) {
  let p = p.with_icon_manner(desktop_tokens::IconManner::Playful)
  { ..p, icon_variant: { ..p.icon_variant, stance: desktop_tokens::IconStance::Leaning } }
})
```

```pion
mobile_tokens::provide_look(root, fn(p) {
  let upright = { ..mobile_tokens::IconManner::Athletic.variant(), stance: mobile_tokens::IconStance::Upright }
  p.with_icon_manner(mobile_tokens::IconManner::Athletic).with_icons(mobile_tokens::MobileIcons::Invar(upright))
})
```

### Choosing one

Go by what the product is *for* and not by what it looks like now. Ask in this order, and stop at the first yes.

1. Do people read or work in it for hours, or does the brief say nothing? `Plain`.
2. Is it about winning, speed or a body at work? `Athletic`.
3. Is it played with, or for children? `Playful`.
4. Does it measure, build or control something? `Technical`.
5. Is it near to people: their health, home, friends? `Soft`.
6. Is it mostly set type, with pictures? `Editorial`.

- **One manner for one app.** Two in one window are two products. A part of a page may have its own only where it *is*
  another product: a preview, a game inside a chat.
- **The icons follow the rest of the suite.** Round icons beside square buttons, or a hairline beside words of 700, are wrong however
  good each is. Fine lines want light titles and room; heavy ones want heavy titles. Set the corner of the controls first.
- **Small sizes decide.** At 12 px `Filled` and heavy lines read best and `Technical` is at its limit: an app with rows of 12 px icons
  takes `Plain`, or says the pen one step heavier.
- A brand that "wants something of its own" is best served by one of the five turned, and not by all of them.

## 3 What each choice keeps to

These are the rules the renderer follows (`packages/invar_icons/src/draw.pion`). Whoever changes one looks at the whole set in all six manners.

**Line.** The pen grows with the root of the size (`invar_pen`), so an icon at 24 stands beside words as one at 16 does.
A mass follows the pen: beside a hairline it is a little slimmer, and no part gets thinner as the pen gets thicker.

**Corner.**
- `scripts/icon_corners.py` says once for every drawing which bends are corners. A round is a corner only if it is tight, turns
  between 15 and 168 degrees and lies between two lines that go on without it.
- A cut is one straight edge, as long as the radius of the round it stands for, whatever the angle, and between .83 and 1.5 units
  of 16: cuts of many lengths in one icon look like damage. It takes a fifth of a side at most, or a square becomes an octagon.
- A tip, any corner sharper than seventy-five degrees, is cut straight across. That of a mass is cut no farther in than its
  round would come: a star is as large in every style.
- Ends of lines are square in `R0Sharp` and `C1` to `C3`. A square end goes on past its last point by .785 of half a pen: so it has the ink of
  a round one and lines do not look longer. It stops in the middle of a line it meets, so no corner looks out behind it.
- Lines that end in one place are one line, and turn one corner there.

**Body.**
- A solid is built and not inverted: plates with air between them ([SKILL.md](SKILL.md), Outline and solid).
- A glyph that is told whether it is chosen (`Glyph(filled=)`, and with it a phone's tab bar; there a heart, a bookmark and the
  empty stars of a rating too) is not filled before it is, whatever the style says, and solid then. In `Toned` the one at rest has
  its paler body under its lines.
- The desktop's tabs, sidebar and segmented control draw both states as the style says. In `Filled` they are solid at rest too, and
  so is a star or a heart that is given (`AnimatedGlyph(active=)`): there the ink says which is chosen.
- In two tones the outline stands over *its own solid* in the paler ink. A white that the lines close in is body as a whole or
  not at all, and the solid says which: the ring of a life buoy is, its middle is not. The body goes on under its lines as far as
  their middle, so no hair of ground stands between them at any pen.
- 22 % is as pale as is still seen on both grounds, and as dark as a hairline beside it at 16 px allows. At 30 % the body was as loud as the line.

**Stance.** An icon leans about its middle and is drawn as much smaller as it needs to stay in its box. Right to left it is mirrored first and
leant after, for the letters beside it lean the one way too. One that is turned is leant after its turn, so what opens ends level.
What work turns round without end on the desktop (`desktop_tokens::icon_spins`: `status-updating`, `status-busy`, `status-waiting`, `progress-ring`)
stands upright, as a spinner does: its lean would go round with it. It does so however it is drawn, at rest and at work, by its bare
shapes and as a file, or it would jump as the work begins (`IconVariant::for_icon` says how one icon is drawn in a look). A phone turns
no icon round, and there these lean like any other.

**Feel.** `MotionFeel::tempo` stretches the time of an act (`Lively` 1.15, `Brisk` .8), `MotionFeel::give` what it does besides its way: how far it winds
up, passes its place and swings back (1.45 and .4). A door opens as wide in every feel. A thing that turns to land on itself still does.

## 4 The sixty-second check

Look at any new or changed icon in all six manners before it goes in: one row for each, light and dark.

```bash
DESKTOP_SHOTS_OUT=out DESKTOP_SHOTS_ONLY=icons-manners INVAR_MANNERS_ICONS="mailbox bell star" "$SHOTS"
```

`manners-sheet-light.png` and `manners-sheet-dark.png` are the rows ([SKILL.md](SKILL.md), Adding an icon, says how `$SHOTS` is built).
`manners-apps` beside them shows six small apps, each in its manner, and
`manners-apps-plain` the same six in the set's own look. Ask of the row:

1. Is it the same thing six times? The telling part has to be there in the solid and at the fine line.
2. `Playful`, `Technical`: is every white body or air as it is in life? A cup is full, the hole in its handle is not.
3. `Athletic`: is anything a lump, or a round thing cut like a nut? Does a solid look like something else (a filled magnifier is a bat)?
4. `Technical`: do its cuts look alike, and is no part of the drawing nothing but corners?
5. `Editorial`: does a line end in the air that meets a wall in the others?

The rows stand still. If the icon moves, film it in `Playful` as well, where the pen is heaviest and an act goes furthest
([MOTION.md](MOTION.md), Looking at it): does it still fit its box?

## 5 What a drawing says for it

Nothing, nine times in ten: `gen_invar_icons.py` finds corners and bodies by itself. The corners go straight into `data.pion`, the
bodies are kept in `scripts/icon_tones.txt` (made, never edited). Where it cannot know, the shard says what the *thing* is, never
what a style should do:

| In `add(…)` | Say it when | For example |
|---|---|---|
| `soft=True`, or `soft=(0,)` with the numbers of the parts | a round is what the thing is, though it is as tight as a corner | a kettle, a brace; the cloud over a lightning that keeps its corners |
| `turned=[(x, y)]` | one white is body in life and its solid has a window there, or the other way round. A point in that white | the glass of an instant photo, what an empty battery has inside |
| `body=…` | the lines are too open to say what they go round | the basket of a shopping cart, a hand |
| `body=()` | it goes round nothing, though its lines close | a bird cage, a steering wheel |

Beasts, faces and hands need no `soft`. The category says it for them, and for a hand its name: every round of 1.25 units or more
is their form, and only a tighter point is a corner. What is body in them may still have to be said.

If you want to write the name of an icon into the renderer or into `icon_tones.py`, stop: the drawing is wrong or a rule is.

## 6 A new choice, or a new manner

**A manner** is cheap, and still rarely right. It has to be made of choices that are there; it has to be told from all the others at arm's length
in a row of 16 px icons; and it needs a kind of product none of the six serves. Then: a line in `IconManner` of `desktop_tokens` and
of `mobile_tokens` (the test in `packages/playground` holds the two alike), its row above, its word in the Playground.

**A choice on an axis** touches everything. It is right only if no product can be served without it.

1. The rule goes into `InvarLook` and is carried out in `invar_finish` or where the pen is laid, for all drawings alike and with no name in it.
2. It is looked at over the whole set, in every pen, light and dark, at 16 and 24, by readers who sort what they find by cause
   ([REVIEW.md](REVIEW.md)). The six manners took thirty such rounds.
3. It goes at the *end* of `icon_variants()`: a shared code says the number of a look, and those that are out there have to read as they did.
4. Twenty-four icons that all move at once are drawn within one frame at 240 Hz, 4.17 ms (`scripts/check_icon_frames.py`).
   `packages/desktop_bench` measures the default style: set the new one in its `icons_bench.pion` with `provide_look` and measure
   it the same way.
5. The default look does not change by a single grey level. If it does, that is a change of the set and is reviewed as one.
