# Motion: whether an icon moves, and how

The bar is a good messenger's icons: a thing does once what it does in life, and is still again. The words
(`IconGesture`, `IconDrive`, `IconLaw`), their laws and their times are listed in `docs/invar-icons-spec.md`, Animation. This page is how to
choose them, and what has gone wrong.

## 1 Does it move at all?

About half of the set stands still, and that is no gap. **No motion is better than a doubtful one.** Ask in this order; the first no ends it.

1. **Does the thing do something in life**, by itself or in somebody's hand? A bell rings, a drawer opens. A letter, a state, a
   house, a chair, a flag of a country does nothing: `Rest`. A status that stirs looks as if it had changed.
2. **Is it the thing's own act**, the one it is there for? A kettle steams. It can also be lifted, but that says nothing about a kettle.
3. **Is what moves drawn**, as a part of its own? If the act needs a part that is not there, it may be a `hidden` one
   (the letter that falls in a tray). If it needs a second drawing, it rests.
4. **Can these few lines tell it at 16 px?** The way has to be about a unit or more. Less is a flicker.
5. **Is there room for it?** Nothing leaves the box, and nothing that stands clear comes to touch, at the heaviest pen too.
6. **Does it look right?** Film it and look. If you have to explain it, it rests.

An act answers an event: something was done, sent, switched. It never plays because a pointer passes or a page comes into view.

## 2 From the thing to the words

Look at the real thing, or a film of it, and answer three questions. Never start from a word.

1. **What holds it?** A hook, a foot, a rail, a hinge, an axle, nothing. That is the gesture (`IconGesture`).
2. **Who moves it, and what is there after that?** A hand stops, a weight hits, a hook lets it swing out, a motor holds and
   brings it back. That is the drive (`IconDrive`), said inside the gesture.
3. **Where is the hinge, the source or the end of the rail?** That is the pivot, and it is part of the drawing.

| The thing | Words |
|---|---|
| a sign, a letter, a state, a building, furniture | `Rest`: a status that stirs looks changed |
| goes the way it points | `Carry(Sign,..)` for the whole, `Go(Sign,..)` for the last part, `Pair` for two that go opposite ways |
| hangs | `Rock(Hook(ms),..)`, `Hinge(Hook(ms),..)` for a part: one pivot, on the hook; long things swing slowly. With a clapper `Ring`: the clapper is part 1 and swings later, and the parts after it are what it sends out. A balance `Weigh`: its beam is part 1 |
| is swung or worked by hand | `Rock(Swung,..)`, `Hinge(Scribbles,..)`, `Carry(Rubs,..)`: the pivot is where the hand holds it. A glass with something in it `Slosh`: what stays level is the last part |
| is lifted and falls, or is driven into something | `Go(Weight,..)`, `Hinge(Weight,..)`, `Hinge(Blow(..),..)`: fastest where it hits |
| grows, or is held by one end and gives: a leaf, a flower, a tree, a tail, a ribbon | `Sway(drive, degrees, twist)`: the pivot is where it is held, and what stands (a pot, an island, a seal) is part 0, with a pivot of its own. A drawing that turns as a stick about its foot is a signpost. One whose end lies in a corner of the box (`leaf`) has no room for as many degrees |
| goes, and part of it hangs loose: arms in the water, the tail of a kite, the hairs of a brush | `Trail(drive, x, y, degrees, ms)`: as `Carry`, about the pivot of part 0. What is loose is the last part, with its pivot at its root, and its end is so many ms late |
| is worn on a head, and a weight hangs from its soft tail: a cap with a bobble | `Dangle(degrees)`: part 0 is what sits on the head, with its pivot inside the head, low and in the middle. The tail with its weight is the last part, with its pivot where it starts to hang. Not `Sway`: a cap that bends of itself is a spring, and nobody sees who moved it |
| is cloth, fast along one edge | `Flutter(20)`: the pivot is on that edge, and the mast is part 0 |
| has wheels | `Ride(1.5)`, less than nothing to the left: `spokes(...)` gives each wheel its line, in `hidden`, with the hub for its pivot. Never `Carry`: a car that slides on wheels that stand still is a toy that is pushed. The other parts are the wind it leaves behind, so small wheels without spokes are of part 0 |
| is played in two hands | `Keys(6)`: each key is a part of its own, in the order they are pressed, with its pivot in its middle |
| is pressed or tipped and lets something out | `Press(drive, law, far, x, y, degrees)`: `Button` for a head under a finger, `Motor` for a pot in a hand. The head, or the pot, is the last part and what stands under it part 0. What comes out are the parts between, with the mouth for their pivot; where they are not there at rest, `hidden`. The mouth of a pot is where its spout is when it is tipped |
| lies loose on something and shakes with it | `Rattle(6)`: what stands is part 0 |
| is polished | `Shine(26)`: each face is a hidden part, and the light in it is worked out |
| sits on an axle | `Spin` by an angle at which it lands on itself, `Hinge(Axle,..)`, `Rotor`, `Globe`, and `Facets` for what is cut: the outline stands, its edges come round. What is round about an upright axle, a cup or a vase: `Swivel`, with its right handle as part 1, its left one as part 2 and what is on its face, in the solid alone if need be, as part 3 |
| flies on a fire | `Launch(face, lean)`: rolls once about its own length as it climbs. The hull is part 0 and bulges everywhere, its fins are parts 1 and 2, its fire part 3 with the pivot where it comes out, and what is on its side comes after that. A fire on the axle stays clear of the fins that go round before it, and jets beside it go round with the ship. In the solid a fin ends where the hull begins (`steady`, both), for two areas that lie on each other are a hole |
| is held by a hilt | `Wield(Flick, lean, hilt)`: rolled once about its own length. The blade is part 0, with its pivot in the hand, and the hilt part 1 |
| is a ball that rolls away | `Roll` by an angle after which it looks as it did, 180 where it has the same on its back: the ball is part 0, and what is on it areas of part 1 |
| looks out of an open box | `Peek`: part 1 ducks behind the rim and pops up. It is drawn as far as it is seen, with a level lower edge, and its pivot is on that edge. The parts after it are loose: each is thrown up, turned once and caught, with its pivot in its own middle and white round it for the turn |
| opens and shuts | `Open(drive, from, to, lean)` out of the plane, with the angle it is drawn at and the angle it goes to; `Hinge(Hand,..)` in the plane; `Stretch` for what grows out of an edge; `Fold` for wings and curtains, each part with its pivot where it is fast. What a leaf bares is drawn too, as a part in `hidden`, from the leaf's free edge towards its hinge |
| is turned over | `Open(Over, 0, 180, lean)`: the page is a hidden part, drawn along the axis of the wall it lies on. That hides it at both ends, so it is never seen to come or go |
| runs in a gap of what it stands in | `Knobs`: the two ends of the rail are parts 0 and 1, each with its pivot on its outer end, and the knob is part 2 |
| burns | `Flicker(0.1)` for all of them: every closed line is a flame of its own, and how fast and how far it licks follows from its height |
| looks for something in a window | `Aim`: the window is part 0, what reads is the last part, or stays unseen |
| flows | `Flow` with a law: an open line runs along its own way, a drop goes whole. The pivot is where it comes from, on the line of the body. A gleam or a ray that is only seen for a moment is a `hidden` part and `Gleams` |
| sends | `Wave`, all parts about the source |
| is written, or stands in rows and bars | `Draw`, `Mark` with its pen, `Write`, `Grow`, `Rise`, `Laid` |

- **Lines that run along their own way** (rain, steam, a scan, a signature, a gleam) are the set's favourite act: the line is taken in at one end and comes
  out again at the other, without a break and without a jump. Use it for whatever flows, shines or is drawn. Not for a body: a wall that is
  wiped off and written again is a drawing being redone.
- **Things of one kind act alike.** Before giving a word, look what its neighbours have
  (`packages/desktop_tokens/src/icon_gesture.pion`): a volume mark and a megaphone send, every box of a loudspeaker beats, a bin
  and a pot lift their lid the one way, `arrow-down` does what `arrow-up` does, downwards. If one of a kind is changed, all are.
- **A new icon needs a word, not a curve.** If no drive has the law, add one more drive with its walk to
  `packages/desktop_tokens/src/icon_drive.pion`; everything on that law then has it. A curve for one icon is a fault.

## 3 Making it: a mailbox

The flag on a mailbox is put up when there is post in it, and so it is drawn.

1. *Does it do something?* Its flag goes down and up again. That is what it is for, it is one line, and its end goes more than
   five units. Yes.
2. *What holds it?* A pin at the foot of the flag, so it turns about that in the plane: `Hinge`. *Who moves it?* It is laid down, stays
   there a moment and is put up: `Motor` goes, holds and comes back. *Where is the hinge?* Where the flag meets the box, on the axis of its line.
3. In the shard the flag is the last part, and its hinge is the pivot of that part:

   ```python
   add('mailbox', 'square', *shell(0, hood), *shell(0, door), post, flag, pivots=[(8, 13.5), (11.25, 4.75)], solid=…)
   ```

4. One line in `icon_gesture_table`, beside its like. Degrees go with the clock:

   ```pion frag
   (["mailbox"], Hinge(Motor,-90.0)),
   ```

5. Generate, check (`check_icon_ir.py` knows how many parts a word needs and whether its hinge is written down), build the pictures
   again ([SKILL.md](SKILL.md), Adding an icon) and film it, as below.

That is all of it. Times, how far it passes its place, what a feel does to it, what happens in the solid, in two tones, leaning, right to left
and with reduced motion belong to the words and are never said for an icon.

## 4 Looking at it

A few icons by themselves, a picture every 33 ms (`step-0.png`, `step-8.png` and so on):

```bash
DESKTOP_SHOTS_OUT=out DESKTOP_SHOTS_ONLY=icons INVAR_AUDIT=frames INVAR_CHAPTER="mailbox bell" INVAR_EVERY=8 "$SHOTS"
```

`INVAR_LOOK` draws them in another look, by its number among `icon_variants()`: `Plain` 18, `Playful` 34, `Athletic` 124,
`Technical` 68, `Soft` 8, `Editorial` 24, and 0 is sharp corners with the heaviest pen. `INVAR_FEEL=lively` or `brisk` moves them
in that feel. An icon is 96 pixels large there. Six times smaller it is one of 16 px, its line a fifth thinner than an app draws
it. Look for this:

- Parts that touch at rest touch in every frame, and parts that do not touch at rest never do. Look also at the heaviest
  pen and at sharp corners: a gap that holds at S1.5 closes at S2.
- Look at the filled icon by itself. Its marks are cuts in a plate, and what works as a line can close a gap there.
- Icons that stand side by side act in one language: the same word, amount and length, mirrored where they are mirrored.
- The heaviest and liveliest style (`INVAR_LOOK=34 INVAR_FEEL=lively`) goes furthest past its place: look whether that still fits.

Then the whole set, before it is handed in:

```bash
python3 scripts/check_icon_motion.py --out out --shots "$SHOTS"
```

It draws every icon 240 times a second, 203 large pictures: nothing may lose three quarters of its ink, change by more than a
fifth between two frames, act so little that nobody sees it (a hundredth of its ink), or end anywhere but on its drawing. It does
not see whether an act is true. `INVAR_LOOK` and `INVAR_FEEL` have it do the same in another style. The limits are those of the
default style, and a finer line or a quicker act goes a little past them: there only a name counts that it did not give before
the change.

## 5 What reviews found, and the rule each left behind

Against the real thing:

- **Ask what stays where it is.** A thing that goes as one block is a picture that is pushed. In nearly every act something is held, stands or
  lags: the stalk, the pot, the base under a handset, the glass around its bubbles, the road under a wheel. Those are part 0 or the pivot, and the
  act is what the rest does against them. If nothing in the drawing stays, or answers later, it has no weight.
- What acts on a thing comes first and what follows from it after: the head goes down and then the spray leaves it, a key goes in and
  then the pad tips.
- What is let go is fastest where it hits. A lid that eases into its box is set down by a ghost.
- What hangs swings widest the first time. A second swing that is wider needs a second push.
- In the air nothing pushes. A ball does not change its spin there, and nothing tossed stops at the top for longer than a stone does.
- Rain, steam and light do not shrink to a dot half way. A line keeps its pen and runs out of its source, as long as it is drawn;
  only thin air makes smoke thinner. A drop, a flake and a coin keep their size while they fall.
- What turns must be able to: a beam keeps its pans plumb, a hand of a clock its length, a wheel its axle.
- What is poured in stays level when the glass is tilted.

By readers who did not know what had been changed:

- Fading in place says nothing. What is thrown, falls or rises goes somewhere (`Flow`), and one of it is always there.
- A line that is wiped off must not slow down at its end, or its last crumb stands about for three frames.
- What comes out of a disc starts clear of it. Out of the rim it makes a cog.
- An arrow head on a ring that spins stays in the box with both of its arms. The ring gives way for it and not the arms: a short
  arm fills the mouth of the head.
- What the strike takes off a drawing it takes in the same place on the open one, or the part jumps as the two change over.
- A pen that stands still while its line is drawn is wrong. It goes with the end of the line.

In the components, where an icon stands beside words and other things move too:

- Where a place is chosen, something moves there already. An icon that is written again beside it is a flicker. Only a
  body that turns may act, and by the smallest amount that says it: one tooth. A lid that opens each time a place is
  chosen was turned down twice.
- Two pictures over each other are a fault for every frame they last, and so is a frame with none. Find the part both
  drawings share (a ring, a corner, a shaft) and rebuild the rest from it.
- A fill comes from the line inwards. Grown in the middle it is a second, smaller icon in the first. It closes about the
  point furthest from its edge, or one side is thick before the others, and it ends when it is full: a swell after that
  is motion for an eye that has moved on.
- Two halves that meet do so in the last seventh of their way. Met at the very end, where every ease is slow, a hair of
  ground stands between them for a tenth of a second. Met in the last third, their one body has dents in its sides, and
  readers liked that less than the hair.
- Two soft edges over each other are one hard edge. A plate that grows under its line ends under it, not on its rim, or
  the mark is seen a pixel larger for as long as it moves. Measure the width of the ink in every frame of the film.
- The struck drawing is the plain one with a strike. When a bell got a right wall of its own, airier beside the strike,
  readers saw one bell turn into another, and took the old one in every pair.
- A part goes when the thing that takes it arrives there: a pupil that shuts before the strike is an accident.
- Two parallel lines that come nearer than the air of the set read as one of double width. Take one away before that.
- A line shorter than half its pen is a dot nobody drew. Leave it out, at the start and at the end.
