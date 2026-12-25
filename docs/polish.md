# Going on with the look and the motion

For whoever takes up how the two libraries and their site look and move, person or agent. The rules are in
[AGENTS.md](../AGENTS.md) and the two it names ([Desktop](../packages/desktop_ui/AGENTS.md),
[Mobile](../packages/mobile_ui/AGENTS.md)) and are not said again here. This is the rest: how to see it, how one round goes, how
a change is judged, the one way each need is answered, how it is checked, what is open, and what stays as it is on purpose.

Keep the lists true. What is done goes out of them in the commit that does it; what is found goes in, with where it is and
how it is seen.

## See it first

```sh
. packages/playground/pion-env.sh      # the compiler CI builds with, as $PIONC; Linux and macOS
export PG_SHOTS=/tmp/after             # where the pictures go

# a page at rest; every page of a library; every frame of a press
PG_AT="#/desktop/question-card" $PIONC run packages/playground_window
PG_AT="#/components/*?pg=dark" PG_SIZE=390x844 $PIONC run packages/playground_window
PG_AT="#/desktop/question-card" PG_DO="tap =Both;wait 600" PG_FILM=1 $PIONC run packages/playground_window
```

What it takes is in [the Playground's README](../packages/playground/README.md). For before and after, the same commands run
in a worktree of `main` (`git worktree add ../before origin/main`; one from before `PG_AT` takes this
`packages/playground_window/src/main.pion`). Same size, same data, or it is no comparison.

On Linux code in Geist Mono on the Colors page comes out as boxes and a video as a black field: nothing to compare there.

Look at the picture itself, not at the code that should have made it. A film is read frame by frame
(`ffmpeg -i x.mp4 f%03d.png`), above all the first frame after the press and the last three.

At rest:

- What is read down a column starts on one line: words under words, whatever stands before them.
- What is nested stands evenly in what holds it, and corners inside corners share their middle.
- Nothing nearly touches and nothing is nearly in line. It does or it does not.
- Quiet is not faint: a caption is read, a hairline is seen, in both looks.
- No word is cut, in six languages, where there is room to say it shorter.

On the way:

- Nothing is there or gone in one frame, and nothing steps: what stands round a change goes with it.
- No words over words, and no edge through a word that is still read.
- Only what changed moves. What is as it was stands still.
- Pressed again half way it goes on from where it is drawn.

## One round

1. **Take one thing**: what you were asked for, else the first of [What is open](#what-is-open) that nobody is on.
2. **See it**, as a picture or a film of `main`. What cannot be seen, nor put into a failing test, is no fault: its line goes.
3. **Find its root.** Who else has it? What do they share? Is there a way for it already ([below](#one-need-one-way))? The
   layer it is said in is where it is mended.
4. **Write the test that is red**, beside the component, in the plainest scene that shows it.
5. **Mend it there**, and take out what stood in for it elsewhere. If the change adds more ways of doing a thing than it
   removes, think again.
6. **See it again**: the page itself, then every page of the library where what changed is shared (a minute), in the dark, at
   390 pt, in German, with letters at 1.3.
7. **Check it** ([below](#check-it)), and have it read by somebody who did not make it.
8. **Commit it**: one root a commit, its test and its docs with it, the title saying what is so now.

Several at once work each in a clone of their own, on files the others leave alone; what all share (`m_reshape.pion`,
`m_rows_way.pion`, `base.pion`) is one's alone at a time. What each found goes to one place, and one of them puts it together and
runs it whole.

## How a change is judged

1. **The eye before the rule.** What reads as one thing stands as one. A ring's figure and the words under it are in its
   middle together: the figure was once centred alone, by the book, and it was plainly wrong. So were the letters of faces
   that lie over one another, moved to the middle of what is left to see of each: a letter stands in the middle of its disc.
   Where a guide and the picture part, the picture holds.
2. **One thing to a page.** A stage shows its component as it is used, once. A second specimen whose purpose is not plain at
   a glance goes; a state is come to by the component's own controls.
3. **The ground by case.** What draws a surface of its own stands on the quiet grey; what is fills, words or lines, on the
   canvas. One row a component, in `packages/playground/src/stage_ground.pion`, held by its test.
4. **The root, once.** A fault seen in one component is looked for in what it shares: a token, an atom, the reshape, Invar.
   It is mended there, and what stood in for it elsewhere goes in the same commit. Two components mended alike by hand are
   mended in the wrong place.
5. **Every part earns its place.** What no test turns red without is taken out. No new public name where one there will do,
   no mechanism for one caller, no gate for one case.
6. **The edges come with it**, by the shared way and with a test: nothing, one, a thousand; zero, below zero, no number, nine
   digits; the longest language and the shortest; 320 pt wide; letters at 1.3 and 2; right to left; dark; Reduce Motion; two
   changes before a frame; a change while its page is put away; the component held smaller than it is laid out.
7. **New is not better.** Two pictures alike in size and data, unnamed and shuffled, to readers who do not know which is
   which. What the old one wins is taken back or made anew. Agents will do for readers, but they are not people: say which
   they were.

Much of this comes from the [`stageshow`](https://github.com/benjitaylor/skills) guide. One of its rules was tried here and
taken back: an amount or a ring's figure centred on its digits alone.

## One need, one way

| What is wanted | The way | Not |
|---|---|---|
| a part opens, closes or is another height, and what stands round it makes room | Desktop `reshape_turns`, `reshape_for`, a line `reshape_line`, what is there but folded `reshape_hides`; Mobile `reshape_go` | a height on a spring of its own, `motion::moves_for`, a `CardMorph` for a card in a page |
| a control as wide as its words | Desktop `reshape_worded` | a width on a spring |
| rows come and go | `rows_way_each`, in both | `each` with a fade |
| words turn into others in one place | `words_turn`; Desktop a line by itself `words_turning` | two texts faded over one another |
| a figure changes | its digits roll: `FigureLabel`, `figure_roll` | words that turn |
| how big a thing is laid out | in a layout `base_sized(v, told)`; followed `laid_size_told()` | the four numbers `on_layout` tells, which are as drawn |
| a thing with a motion of its own in a card that moves | `motion_owns(v)`; its ground alone, `placed=false` | a second `drawn_off` on the node |
| whether it stood anywhere before the change | `base_stood(v)` | `was_placed()`, which is true of a page put away |
| what a chart or a figure ends on | the box's own edge: `control_flush` for a control, nothing for a chart | a margin that takes back a component's padding |
| what a phone's page keeps at its sides | `page_side(v)` | `page_x` written again |
| a page of the site opened anew | `St::stage_fresh` in `packages/playground/src/state.pion` | its signals set one by one |

## Check it

| What | How | About |
|---|---|---|
| one component | `$PIONC test -p desktop_ui --filter "<words of its tests>"` | seconds |
| a library | `$PIONC test -p mobile_ui` | 1 min |
| a page of the site, or what a page shows | `$PIONC test packages/playground --only-pkg --filter audit72` | 1 min |
| all gates, on Linux | `bash scripts/gates.sh` | 2 min |
| the site's own tests, which the gates run on macOS alone | `$PIONC test packages/playground --only-pkg` | 1½ min |
| every frame drawn whole | `INVAR_LOOKS_EVERY=1 bash scripts/gates.sh` | 4 min |
| what a frame costs, in a release build | `$PIONC run --release packages/desktop_bench` (`mobile_bench`), here and in a worktree of `main`; the two side by side: `python3 packages/desktop_bench/report.py now.json --compare before.json` | 2 min each |

Four cores; the first build adds to it. Both CI jobs stop at 3 minutes and that is not raised: a test that builds a scene of
its own for a case another scene could hold is time taken from everyone. What Pion does not say by itself:

- `$PIONC fmt --check` ends well on a file that does not parse. Compile too.
- `is` is a word of the language and no name for an argument.
- `View::padding` is left, top, right, bottom; `padding_logical` is top, end, bottom, start.
- A test says what it saw with `abort(...)`; what it prints is not shown.
- What the Tester refuses is most often a true fault: words over words, sizes or gaps that go back, a page laid out over and
  over in one moment. What it can be told to let by is for a scene, never for a component.

## What is open

Each was seen; none is only suspected. The first list is worth the most: one mend clears several components.

### Shared roots

- **A finger is told in the window's points.** Held at another scale (a phone drawn small on a page), what reads how far a
  finger went takes it for its own points: a swipe row, a slide action, an index bar, a swipe deck, swiped tabs, a mood
  pad; on the Desktop a clip timeline (at half size its ruler pressed at 23 s goes to 10.9), a list put in another order, and
  by reading a board, a switch and a side drawer. The charts, the voice message and `SlideMark` work it out for themselves.
  The root is Invar's `view::Drag`, which could tell it in the points of the node it is on; what works it out here goes then.
- **Rows that stay jump, on the Desktop.** `rows_way_each` (`m_rows_way.pion`) gives a way to what comes and goes alone. In
  another order, or with as many others in their place, the rows that stay are at their new places in one frame; in another
  order and another number they pass through one another (a `PromptHistory` sorted otherwise). The phone's goes from place
  to place.
- **A glyph after words that turn lies over them.** The chevron of `Button(trailing_icon=)`, `MenuButton` and `ModelPicker`
  goes to its new place over the words still leaving. It belongs in `reshape_worded`: behind their end till they are gone.
- **Words that turn in the change that puts a row in elsewhere.** The rows that were there are drawn over the new one for some
  100 ms (a button's, a toggle's or a change's tag's words). Two ways set out at one moment, and the later goes by the
  earlier. One mend was tried and refused by the Tester.
- **Too many told of one write.** Past 64 readers a Tester stops. Some forty new names under a plot, a `CodeBlock` of thirty
  lines whose language turns (each line reads `lang`; `code_block_lines` could carry it), a `CommentThread` of twelve.
- **A row said in points where words grow.** A `BillingSchedule`'s lanes at letters of 2, "Thought for 3s" in an answer at 1.5.
  The way is `row_grown`.

### Desktop

- `BarChart` draws a value below zero out of its plot, over the names under it. It wants an axis at zero.
- `AmountDisplay` in a box made narrower is not fitted again, and runs out of it.
- `OptionFormCard` knows its choices by their place: two that change at once trade their words.
- `ModelRouter`'s names step sideways as the widest kind comes or goes; grouped inspector sections step as one does.
- A `Tag`'s own words do not turn, and what stands beside it steps. "Clear all" of a `FilterBar` is there and gone in one
  frame.
- A wizard of four named steps runs past its end at 300 pt. A `Pagination` in a card of 240 pt fits in none of its forms.
- A tooltip's card stays where its point stood when the points change under a pointer that stays.
- Names over names: a `RangeBar` whose two ends are nine digits; a `StatCard` with a unit in 120 pt.
- Room not said once: a card's action stands 10 pt from its top and 16 from its side; words in a `WellRow` stand 12 pt in and
  in a `Card` 16; the × of a promo 2 pt under its title's middle.
- Three rows put in ahead of one that stays, in the frame something over the list opens as well, are seen at up to half
  their ink under it for four frames: `rows_way_waits` goes by the list's own spring, and the two changes go on the slower.
- `CommentsPanel` given other threads while its page is put away keeps the height it had. It waits for Invar (below).

### Mobile

- `AgentComposer` closes in one frame as its words or its last attachment go, and the page over it steps.
- A `FieldGroup`'s help line comes and goes in one frame where there is no error.
- Letters at 1.6 and 2: the seven figures in the middle of a `ShareChart` are cut, and at 320 pt its names have no room. At
  320 pt the words of a `ColorPicker` are cut.
- An `AmountPair` whose figure stands on two lines moves 10 pt in one frame as the two trade; an open menu of units fades where
  it stood.
- The chevrons that turn (`disclosure_group.pion`, `branch_list.pion`, `stacked_menu.pion`) end 5 pt short of the marks of the
  rows beside them. One helper in `a_accessory.pion`, for all three.
- One ink of code reads `Lc` 57.9 in the dark, under the 60 of words.
- A `Button` in a column that stretches it, without `fill`, is seen as wide as its words and takes a finger over the whole column
  (`pressable_extend_by` in `a_pressable.pion`).
- The button back to the newest (`fab.pion`) goes down behind the composer, and shows again under it for some 60 ms.
- `MessageBubble` has no failed, no retry, no run of several from one person, and does not say whose words they are to a screen
  reader.
- In `packages/mobile_pages` a draft of six lines grows over the last message, the Activity page loads in another shape than
  what comes, and the list of chats is cut square over the tab bar.

### The site

- Cards that show a stand-in drawn for them and not the component: Date Sheet, Time Sheet, Composer Drawer, Dock Window, Mood
  Sheet, Option Form Card, the dots of Color Picker.
- At 390 pt words are cut on Direction Provider, Data Table, Kanban, Change Summary and Prompt Library. At 320, and in windows
  from 1201 to 1270, some lines on the library's cards. At letters of 1.3 the German names in the sidebar.
- Words in English on a German, Japanese, Korean or Spanish page: those of many demos with no row in `i18n_words.pion`, and
  all of the phone library's own. Some twenty phone demos name a control in English in every language, which only a screen
  reader says. One key with two meanings is told by one word: "Save" beside a download mark is "Merken" in German. A test
  over the sources, of some fifteen lines, would hold the first two.
- What a page says and does not do: Spinner is "in three sizes" and takes any; Button offers five of its seven kinds; Context
  Menu says press and hold, and opens by a plain press on a button. Email Draft is filed under "Code and diffs".
- "Related components" are the first four of the group by the alphabet, so nearly every Content page shows the same four.
- A stage sets the whole of what it shows in its middle, so a switch over a specimen moves under the hand that pressed it, half
  as far as the specimen grows: Data List 56 pt, Metric Card 23, Form 22, Inline Diff 20.
- The phone's top bar cuts a long component's name: it stands in the middle between one button and two.
- A `DataTable` that scrolls cuts its last row hard at the foot of its card.
- On Snap Carousel's card the next card is cut square 22 pt short of the stage's side; on its page it runs to it.
- A mouse does not swipe Swipe Tabs where it is put down on words, nor Snap Carousel at all. How it should is to be settled first.
- The palette does not find a component by the line on its card. Tried as plain keywords it answers "date" with 92 for 37.
- From Icons to a component by the palette the controls in the bar step 80 pt.
- The first press on the phone's Sketch Drawer, and Swap on the Desktop's Amount Pair, are refused by the Tester.

### Not looked at yet

- Any real device. All of it was drawn by the offscreen renderer on Linux: no macOS, iOS, Android or browser, no hand on a
  glass, no eye on a 120 Hz screen.
- People. Every blind reading so far was by agents.
- Motion in the looks past the default ones, and in high contrast.

## Left as it is, on purpose

- In a stack of faces each lies over the end of the letter before it: that letter stays in the middle of its own disc.
- A capsule with a glyph has less room at the glyph's end than at the words' (`capsule_sides`).
- A cover grid's rows stand further apart than its columns: a caption belongs to its picture.
- The light that runs over "Slide to unlock" and "Slide to confirm".
- Copy is wider than Edit beside it: it keeps the room of "Copied".
- The phone's skeleton has uneven sides: its bars stand where the real card's lines do, so nothing moves as it loads.
- The Desktop's pill tabs stand with the pill's edge on the column; the plain ones with their words.
- The strength of a password is said at the field's end, and its bars keep their width.
- The home walls end in the middle of a card: it is a picture's edge.
- A sheet's or an alert's page opens on the one button that brings it.
- Each person on a Kanban board has a colour of their own, in the dark too.
- `figure_roll` is written once in each library, as the two share no code. `figure_follow_ms` (90) is not
  `words_turn_rest_ms` (300): a figure under a hand is not a word.
- Code pressed on a narrow page of long code moves what is under the stage: it is read whole there.

## In Invar itself

A fault whose root is in Invar is mended there, never worked round here twice. Eight are mended on the branch
`claude/charming-mendel-4uw764` of [AFK-surf/invar](https://github.com/AFK-surf/invar), each with its test, not merged yet.
Once a pin here holds them, this goes in the same commit:

| Here | Stands in for |
|---|---|
| `figure_spaced` in `packages/mobile_ui/src/figure_label.pion` | the spaces words in pieces end in |
| each line of `packages/mobile_ui/src/amount_field.pion` dimmed by itself | what is drawn over a list left out of its fade |
| `asked` and `lays_anew` in `packages/desktop_ui/src/review_center.pion` | a list in a scrolling page as tall as it was counted |
| `base_stood` in both libraries | `was_placed()` true of what is laid out nowhere |

Then centred words of two lines can be evened (`balance`), in `Label`, in `Tooltip` and in the home page's lead.

Not mended yet, there: how far a finger went in what is held smaller; `Scroll::spring_to` to an end that still grows; a list whose
rows are taken away while its page is put away stays too tall; `max_width(within=true)` pays no heed to its own margins; code in
a line read right to left is not kept apart; a password's dots stand 1.5 pt under the middle.

## Landing it

- **Open a pull request only when you are asked to.** The work so far lies on the branch `claude/charming-mendel-4uw764` of this
  repository, with `main` merged into it; go on there until it is merged, and take `main` in often, a conflict settled by
  hand and the whole suite after it. A second branch, `claude/kind-thompson-ypns14`, is on how agents are taught the library
  (`skills/`, the presets, a page of settings) and touches some of the same files: whoever lands second settles that.
  This paragraph goes with the merge.
- **A commit has a person as its author and no trailer**: `python3 scripts/check_hygiene.py --commits origin/main` refuses the
  rest. An agent's own commits on a branch are written again before a pull request: on a new branch from `main`,
  `git merge --squash`, then `git commit --author` with the name and the `users.noreply.github.com` address of the person who
  asked for it. `main` takes a pull request as one commit in any case.
- **Pictures** of what changed to the eye, before and after, go into the pull request, never into the repository.
- **macOS.** The gates there run the Playground's tests natively. From Linux say that it has not been done.
- A public name turned or gone has its row at the end of [upgrade.md](upgrade.md), in the same commit.
