---
name: invar-icons
description: Draw, redraw, animate or review icons of the Invar icon set in invar-component (scripts/icon_shards, desktop_icon_pack, icon_gesture). Use when an icon has to be added, looks ugly, is misread, blurs at 12 or 16 px, feels too literal, sits off centre, moves badly or falls behind the quality of Linear's icons, when a whole set needs a review round, and when a rule of the drawing language or a check changes. Not for choosing an existing icon in a screen (invar-desktop) and not for mobile icons (invar-mobile).
---

# invar-icons

The set is drawn in code: Python describes each icon on a 16-unit square, a generator packs it into
`packages/invar_icons/src/data.pion`, and the renderer draws 30 variants of it (five corners, three
strokes, two fills) and moves its parts. The bar is Linear's icon set: calm, abstract, exact at the edge, readable at
12 px. The full specification is [docs/invar-icons-spec.md](../../docs/invar-icons-spec.md). This skill is how to work.

Two rules stand above all others.

1. **A fault goes upstream first.** When an icon looks wrong, ask which rule let it through: the kit
   (`icon_cut`, `icon_geom`), the placement (`icon_place`), the checks (`icon_quality`, `check_icon_ir`), the renderer
   (`packages/invar_icons/src/draw.pion`) or the gesture. Mend it there, then see which other icons change. Redraw a single icon only when no
   rule was at fault.
2. **Every drawing is original.** Other sets are a list of ideas and a measure of quality. Never trace, never copy a
   coordinate, never commit a picture of someone else's icon. No company logos and no known characters.

## 1 Before drawing: the one part that names it

Write one sentence: *a reader knows it is a ... by its ...*. A baseball by its stitches, a chili by its cap, a hot dog
by the sausage longer than its bun, a brush by its bristles. Draw that part large enough for 12 px and leave the rest out.

- One strong closed silhouette, at most one or two marks inside. The best read icons of the set (pill, bell, moon,
  duck, wrench, piggy bank) are all built like this.
- Abstract, not a likeness. A quotation is a bar with lines beside it, not two inked commas. No pointed tips: they are
  gone at 16 px and look nervous above.
- Say the silhouette aloud. If it is also the silhouette of something else, change the silhouette, not the marks. A
  slice of melon standing on its rind is a traffic cone; lying on its side it is a melon.
- Check for a neighbour in the set (`check_icon_similarity.py`, or the `identity` column of the size benchmark).

## 2 The numbers

| What | Units of 16 |
|---|---|
| Pen (`PEN`) | 1.5, round ends. Every line of ink, on an object as well as round it. There is no finer line |
| Gap between plates, and a line cut out of a plate (`AIR`) | 1. Never under .75 between two things that do not touch |
| Cell or gap inside a frame | 1.5 where there is room. No room: fewer cells |
| Radii | multiples of .25; a frame's corner is a quarter of its side |
| Reach of the long side | 12.5 to 14.75. A full square stops at 13, a circle is 14 |
| Smallest dot | 1.5 across. An enclosed white takes a disc of 1.2 (`HOLE`) |
| Largest solid in an outline | takes no disc wider than 5.5 (`slab`) |
| Separate marks | 6 at most; sets of equal things are named in `MANY` |

One pixel at 12 px is 1.33 units. Anything thinner turns grey there, and grey next to black is what readers call blotchy.
Two enclosed whites narrower than that and the icon is a patch (`icon_proof.py --crowded`). A frame of 14 with a pen of 1.5
has 11 units inside: room for one line with white of 4.75 on each side, for two with 2.7, for three with 1.6. A fourth line
is one too many, however well known the thing is by it. So a basketball has three seams and a rack two rods.

Rows of pixels at 12 px are 1.33 units high, so a horizontal line centred on y = 8 falls between two of them and turns
into two grey rows. Where a line may lie anywhere, try y = 7.25 or 8.75. At 16 pt on a 2x screen a pixel is half a unit:
the outer edge of a frame belongs on a half unit, the axis of a long line on .25 or .75, and a box is an even number of
halves, because it is centred. `icon_space.py --only wall` lists the rest.

### Joints and white

White is drawn as carefully as ink. `python3 scripts/icon_space.py [names]` measures it; each line it prints is a question that
needs an answer in a few words ("the home bar belongs at the bottom") or a mend.

- A mark stands in the middle of the white it is seen in, not of the frame: under a calendar's band that is half a unit
  higher than under none, and in the solid, where the band is parted by a slit, the field is another one.
- Marks in a row are about as far from each other as from the wall. Two strokes in a mug go towards the middle.
- White has a least width of about 1 unit, .75 at the narrowest. A frame of outer width w has w-3 inside, so a chimney,
  a handle or a spout is 4 wide, not 3.
- Lines meet at 45 to 90 degrees or run on as a tangent. A flat angle leaves a hump on one side and a needle of white on
  the other.
- A line that comes to a wall stops inside it, and one that slants goes further in, or the shoulder of its cap leaves a nick.
  `held` takes care of ends that are a little short or a little long, at the wall as it is drawn with the lightest and the
  boldest pen (`icon_draw.Wall`). The raw contour is no measure: its corners are sharp and its slanted sides lie elsewhere.
- Lines inside a body either reach the wall or stay about 1.5 off it. Two that run into a pole of the shape pinch the white there.
- A mass that belongs to a rim (a fold, a band, a teat on its collar) reaches half a unit *under* it. Under a thin pen both
  the wall and the mass shrink, and what only touched falls apart. `icon_pieces.py DIR` counts the pieces at all three pens.
- Two filled plates never overlap in part: the overlap is filled even-odd and comes out white (`clash`). `join` them.
- A round thing on a ground line sinks into it by one whole pen. Resting on it with a kiss, it leaves two needles.

## 3 Drawing

A shard is a function `draw(add)` in `scripts/icon_shards/`. New objects go into the newest file.

```python
face = oval(8, 6, 7, 11, 2)                       # a shape: loops of straight lines and true circles
roll = oval(8, 6, 7, 11, 2, 4.25)
rice = grow(face, -1)
add('sushi', 'square', *plates(0, cut(roll, rice)), *plates(1, oval(8, 6, 2, 3, .5)), pivots=[(8, 8)])
```

`add(name, family, *parts, pivots=, solid=, hidden=)`. Every part carries the number of the piece it moves
with. `solid=` is the filled drawing; without it the shells are filled and the `G` and `Q` lines are carved out of them.
`hidden=` names parts that are only there while the icon moves. `dark=True` is a thing that is a plate in the outline too, such as
sunglasses: its `G` and `Q` lines are cut out of it in both looks. `soft=True` is a thing whose rounds are what it is, such as a
brace, a kettle, a shoulder or the bow of a gift: the corner setting leaves them round.

`bar`, `arc`, `ribbon` and `ring` are lines. The same line is 1.5 wide where `plates` inks it and 1 wide where `cut` takes it
out of a body. Give no width: a width in a call is a second weight.

| Need | Use |
|---|---|
| A body | `box`, `disc`, `poly` (radius per corner), `round_` (circles joined by tangents), `almond`, `oval` |
| Combine | `join`, `cut`, `common`, then `ease` once at the end. `ease` takes hard corners off with circles |
| Outline of a body | `shell(part, shape)`; solid: `plates(part, shape)` |
| A turned-down corner | `fold(part, x, y, across, up)`: a line, not a plate |
| Lines | `pen(p, q)`, `bend(points, radii)`, `curve(part, *arcs)`; inside a body `plates` with a `bar` or an `arc`, because the same line then cuts the solid |
| A part fixed to another | `rails(part, moored(shape, body))`: its line ends inside the body's wall. A gap says "two things" |
| A part behind another | `behind(shape, front)` in the solid: an even slit keeps both readable |
| Lines on a solid | `engraved(body, *lines)` |
| One more of a family (a page, a folder, a cloud, a screen that is checked, locked, in trouble) | a `Body` of `icon_bodies.py` that `holds` a mark in its white or `yields` a corner to it, and the marks there: `tick`, `plus`, `minus`, `cross`, `bang`, `arrow`, `padlock`, `hours`, `loupe`, `play_mark`, `sparkle`. A mark has one size everywhere |
| Something off or missing | `SLASH` behind the parts; for a long thing on either diagonal, the whole drawing and a small cross where it leaves room: along the strike it is lost under it, across it the two are a pair of scissors. Two things with the strike between them are a percent sign |
| A leaning object | draw it upright, then `lean(shape)` and `leaned(part, ...)` |

Look before you build:

```bash
python3 scripts/icon_proof.py --trial draft.py --out proof.png
```

It draws outline, solid and the 16 px size, and prints what the checks would say. Draft in a file outside the
checkout, look at ten variants, and move the best one in. Then generate, check and render:

```bash
python3 scripts/gen_invar_icons.py
```

```bash
python3 scripts/check_icon_ir.py --strict
```

Objects are seated by `icon_place`: the mean of the box's middle and the silhouette's middle goes to the centre of the
square, by at most what the margin allows. The signs of a toolbar or a text keep the box their neighbours have: a file of
those is listed in `SIGNS` of the generator, and a drawing of the other kind says `seated=`. Do not nudge by hand; if a drawing sits badly, find out which of the two
middles misleads the rule. An object made of lines alone takes the family `square`: in the families of signs
(`arrow`, `tick`, `cross`, `chevron`, `diagonal`) lines are fitted to the size of an arrow.

### Adding an icon

1. **Draw it**: `add(name, ...)` in the newest shard, as above.
2. **List it**: one row in `scripts/invar_icons.txt`, in its category, beside its nearest relative. The month is the one
   you add it in, and the page shows the newest month as "New". Search words are what someone types who does not know the
   name, at least three: other words for the thing (`trash` is also `delete remove bin`), what it is used for, what it
   belongs to (`apple` is a `fruit`), never the name again, and no more than fill the two lines a page keeps for them.
   A `*` gives the solid drawing a name of its own; that is for icons a control turns on, all others are filled through
   the suite.
3. **Give it a word** in `icon_gesture.pion` if it moves (Motion, below). Without one it rests.
4. **Say whether it turns** right to left, if it is not its own mirror: in `desktop_tokens::glyph_mirrors`, or among the
   ones that keep still in `glyph_mirror_test.pion`. What points along the reading but holds a figure or a tick is drawn
   again under its name and `-rtl`: a row in `glyph_rtl_own` puts that one in its place, and it keeps still.

Then `python3 scripts/gen_invar_icons.py`. Nothing else knows the set: categories, order, counts, search and the page are
generated from the list, and no test or text says how many there are. `check_icon_ir.py` says which of the first
three steps is missing, the test the fourth.

**A name is for good.** Apps ask for icons by name, so a row is never renamed or taken out, and the gate compares the list
with the branch it goes into. A better name is a search word. A better drawing goes under the old name. If the thing itself is
another one (a floppy is not a download), it is a new icon beside the old one.

## 4 Outline and solid

- The outline is not "less" than the solid. If a part is a mass in life (a chart's slice, a knot, a lamp's roof), it
  is solid in both.
- Small repeated tiles (the windows of a tower, the seeds of a melon) are solid in both. A frame with a pinhole is a smudge.
- Ink stays even: one width of line, no slab beside lines. If half of an icon is solid, the other half is drawn with the pen.
- In the solid nothing gets lost: a line on the object is carved out of the body, or drawn with the pen where no body is under it.
  `drowned` refuses a mark that the body swallows. A mark near the edge of a small body is `carved(mark, True)`: else its ends are
  taken for seams and part the body.
- A thing looks the same in every icon it is in. Before drawing a vehicle, a page, a case or a pair of quotes, look for the one that is
  there (`icon_bodies.py`, or the shard of its nearest relative) and take that body: wheels of one size, lids of one height.

## 5 Motion

First ask whether the thing moves at all in life. If not, or if its few lines cannot tell it, it rests: no motion is
better than a doubtful one. Otherwise look at the real thing and answer three questions, and do not start from a word:

1. What holds it? A hook, a foot, a rail, a hinge, an axle, nothing. That is the gesture (`IconGesture`).
2. Who moves it, and what is there after that? A hand stops, a weight hits, a hook lets it swing out, a motor holds and
   brings it back. That is the drive (`IconDrive`), said inside the gesture.
3. Where is the hinge, the source or the end of the rail? That is the pivot, and it is part of the drawing.

A new icon needs a word, not a curve. If no drive has the law, add one more drive with its walk to
`packages/desktop_tokens/src/icon_drive.pion`; everything on that law then has it. The words and the laws they keep are in
`docs/invar-icons-spec.md`, Animation.

| The thing | Words |
|---|---|
| a sign, a letter, a state, a building, furniture | `Rest`: a status that stirs looks changed |
| goes the way it points | `Carry(Sign,..)` for the whole, `Go(Sign,..)` for the last part, `Pair` for two that go opposite ways |
| hangs | `Rock(Hook(ms),..)`, `Hinge(Hook(ms),..)` for a part: one pivot, on the hook; long things swing slowly |
| is swung or worked by hand | `Rock(Swung,..)`, `Hinge(Scribbles,..)`, `Carry(Rubs,..)`: the pivot is where the hand holds it |
| is lifted and falls, or is driven into something | `Go(Weight,..)`, `Hinge(Weight,..)`, `Hinge(Blow(..),..)`: fastest where it hits |
| sits on an axle | `Spin` by an angle at which it lands on itself, `Hinge(Axle,..)`, `Rotor`, `Globe`, and `Facets` for what is cut: the outline stands, its edges come round |
| looks out of an open box | `Peek`: part 1 ducks behind the rim and pops up. It is drawn as far as it is seen, with a level lower edge, and its pivot is on that edge. The parts after it are loose: each is thrown up, turned once and caught, with its pivot in its own middle and white round it for the turn |
| opens and shuts | `Open(drive, from, to, lean)` out of the plane, with the angle it is drawn at and the angle it goes to; `Hinge(Hand,..)` in the plane; `Stretch` for what grows out of an edge. What a leaf bares is drawn too, as a part in `hidden`, from the leaf's free edge towards its hinge |
| is turned over | `Open(Over, 0, 180, lean)`: the page is a hidden part a little narrower than what it lies on |
| looks for something in a window | `Aim`: the window is part 0, what reads is the last part, or stays unseen |
| flows | `Flow` with a law: an open line runs along its own way, a drop goes whole. The pivot is where it comes from, on the line of the body. A gleam or a ray that is only seen for a moment is a `hidden` part and `Gleams` |
| sends | `Wave`, all parts about the source |
| is written, or stands in rows and bars | `Draw`, `Mark` with its pen, `Write`, `Grow`, `Rise`, `Laid` |

What a review of every act against the real thing found, and the rule it left behind:

- What is let go is fastest where it hits. A lid that eases into its box is set down by a ghost.
- What hangs swings widest the first time. A second swing that is wider needs a second push.
- In the air nothing pushes. A ball does not change its spin there, and nothing tossed stops at the top for longer than a stone does.
- Rain, steam and light do not shrink to a dot half way. A line keeps its pen and runs out of its source, as long as it is drawn;
  only thin air makes smoke thinner. A drop, a flake and a coin keep their size while they fall.
- What turns must be able to: a beam keeps its pans plumb, a hand of a clock its length, a wheel its axle.
- What is poured in stays level when the glass is tilted.

Three checks that measurements do not replace, each on frames 33 ms apart and once at 16 px:

- Parts that touch at rest touch in every frame, and parts that do not touch at rest never do. Look also at the heaviest
  pen and at sharp corners: a gap that holds at S1.5 closes at S2.
- Look at the filled icon by itself. Its marks are cuts in a plate, and what works as a line can close a gap there.
- Icons that stand side by side act in one language: the same word, amount and length, mirrored where they are mirrored.

What a blind test against the older motion still found wrong, and the rule it left behind:

- Fading in place says nothing. What is thrown, falls or rises goes somewhere (`Flow`), and one of it is always there.
- A line that is wiped off must not slow down at its end, or its last crumb stands about for three frames.
- What comes out of a disc starts clear of it. Out of the rim it makes a cog.
- An arrow head on a ring that spins stays in the box with both of its arms. The ring gives way for it and not the arms: a short
  arm fills the mouth of the head.
- What the strike takes off a drawing it takes in the same place on the open one, or the part jumps as the two change over.
- A pen that stands still while its line is drawn is wrong. It goes with the end of the line.

And what blind readers found in the components, where an icon stands beside words and other things move too:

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

## 6 Faults met so far, and where they were mended

| Seen | Cause | Mended in |
|---|---|---|
| Edges look rough | a joint a few degrees off its tangent | `cut` in `icon_quality`; exact circles in `icon_cut` |
| Parts float beside each other | a gap where two parts are one object | `moored`; `stand` rejects slits |
| Tips vanish at 16 px | corners sharper than the pen | `blunt`, `tips` |
| Crumbs, pinholes | cuts that leave a rest | `specks`, `HOLE`, `apart` |
| A plus or cross in a corner is a blot | arms too short | `badges`: a plus of 3, a cross of 3.5 |
| Crowded or tiny icons in a row | no common size | `stature`, `icon_place` |
| "Why is this line thinner?" | a second weight of 1 for details, in the renderer and in the line helpers | one pen in `packages/invar_icons/src/draw.pion`, `Line` in `icon_cut`; `weight` refuses the rest |
| One line stays thick in the light setting and thin in the bold one | it was cut as a plate of a fixed width | `plates` inks a `Line` along its axis with the pen, so all lines grow and thin together. Look at the hairline and heavy sheets of every changed icon |
| Bumps on the outside of a ring, often only in the bold setting | a line ran on into its frame and its end came through | `held` in `icon_place.py` ends it one unit deep; `pokes` measures at the boldest pen |
| A round nub inside a ring, a step where a scallop meets the side | a line came from outside, ran through the wall and looked out | `held` ends it half a unit deep, also when the line is a bend; `pokes` reports the rest |
| A hump on a corner and a needle of white beside a line | the line meets the wall at a flat angle | the drawing: 45 degrees or more, or a tangent; `icon_space.py` lists every corner of white under 36 degrees |
| Plus, tick or face sits low | it was centred on the frame, not on the white it stands in | the drawing; `icon_space.py` measures the four margins |
| Lines on an object crowd each other | too many of them for the pen | the drawing: three seams of a ball and not four, two rows of text and not three; `--crowded` names them |
| Lines stop short of the wall in the light setting | they ended just inside the wall of the usual pen, and a lighter pen has a thinner wall | `held` in `icon_place.py` carries them on along their own line or circle |
| Better at 20 px, worse at 12 | a change of weight was judged at one size only | a blind before-and-after at 12 and 20 px, then fewer parts where 12 px lost |
| Lines missing in the solid | carved where nothing lies under them | `carved` |
| "Off" icons read as scribbles | the slash took a wide strip on both sides | the strike in `packages/invar_icons/src/draw.pion`: joined on one side, one unit of air on the other |
| Named right at 20 px, wrong at 12 | the telling part is under a pixel | the drawing: fewer, larger parts |
| Two waves become a leaf | equal pens .75 apart | a full unit between parallel pens |
| A drawing hangs over the edge and stays there | the seat refused a step while the *other* edge was outside | `offset` in `icon_place` |
| Rib, tile or key turns grey at 12 px | three thin marks where one would do | the drawing: one mark, or solid tiles |
| A mark runs into its frame when it swells | `Pulse` on a mark without room | `swells` in `check_icon_ir` |
| A solid mark is a blot beside hairlines | masses kept their size when the pen thinned | `invar_slim` in `packages/invar_icons/src/draw.pion`: every edge gives up its share |
| Pin-headed people in the light setting | the head gave up twice what its shoulders did | a disc gives up what a line does and no more |
| Two dots instead of an exclamation mark in the bold setting, or a mark that is thinner there than in the usual one | the bar shrank to the width of the dot; its form for the heavy pen was slimmer | a form of its own for the heavy pen (`I`, `O`): a shorter bar, as thick as the usual one at least, over a dot as large. The mark goes there evenly with the pen; `thicker` refuses the rest |
| Grey, soft frames at 16 pt although nothing is wrong with the drawing | walls at a quarter of a unit | `wall` in `icon_space.py`; the frames of the everyday icons moved to the half unit |
| The small sizes close up in the bold setting: pinholes, wedges for arrowheads | the pen had 2 sixteenths of the icon at 16 pt and less | `invar_pen` holds it to 1.75 up to 16 pt; from 20 on it is as wide as before |
| The microphone loses an arm when it is off, in the bold setting only | the strike and its air together grew faster than the parts beside them | `invar_strike_gap`: a heavy strike cuts where the usual one does; `struck` |
| A dark lump in the middle of a struck eye | the strike goes through the pupil, and half of it stays on the strike | the drawing: what the strike would halve is left out; `struck` |
| Flush with the usual pen, and with a thin one a tooth stands out of its comb or a second wall looks out under a seat | a line keeps its middle, a body its outer edge, a plate gives way: three rules for one edge | the drawing: one line for both, plates that both `HOLDS`, or a line that ends on the middle of the other's wall; `icon_space.py --only step` looks at every pen |
| One state is drawn in two sizes at two pens | its solid gave up what a mass beside a hairline does | `HOLDS` as the `side` of the plate |
| Bars that stand for lines stay as they are while the lines change | a plate has no pen | `BAR` as the `side` of the plate: 1.33 pens thick at every stroke |
| A mark of running work wobbles, or its arrow is cut off | the head of the arrow lay outside its ring and swung out of the box | the drawing: a smaller ring; `orbit` measures every mark that goes round |
| Heads of arrows are wedges, brackets or solid corners, first at 12 px and in the bold setting | arms of 2.25 to 3.5 units drawn by eye; on an arc the line was still bending in the head and came close to one arm | `arrowhead`, `round_arrow` in `icon_geom`; `heads` measures the white at the mouth |
| A dash lies loose between the strike and the foot of a struck microphone | the strike took the end of the arm where it met the post square | the strike a little nearer to the upper right, so it passes the joint. Bending the arm down into the post kept the air too, and was a swan |
| A chain parts from its ring, a tank from its bowl, or both make a lump, but only at some pens | a closed body keeps its outer edge and grows inwards, a line keeps its middle: laid along each other they agree at one pen | the drawing: both by their middle line (`wall`, `bend`), so that one ends on the axis of the other; or one outline for both (`join`) |
| A dark corner where the strike of an "off" icon ends | strike, wall and rim met there | the drawing: the wall ends free beside the strike, or the strike ends in the bend of the corner |
| A small hook at the end of a struck wall | the strike cut a closed body in the middle of a rounded corner | the drawing: open lines, the wall straight to its end (`camera-off`) |
| Two small corners beside the point of an arrow in the sharp setting, a bump on it in the bold one | the line ran up to the tip, and its end was as wide as the pen there | the line ends 0.9 before the tip; `heads` measures it |
| A crumb is reported where there is none | the edges of a box ran on past its corner when they were moved in | `_inset` in `icon_quality` |
| An arrowhead grows into the ring beside it | .75 of air holds for plates, not for a barb and a ring | at least 1.25 between an arrow and what it points at |
| A page is taken for a memory card, or its fold is the darkest spot of the column | the corner was only cut off, or folded as a solid | `fold`: a line, begun a unit before the cut, so that the white in it stays open |
| Three bars are read as a pause, a timeline as a list | loose marks say what they are only by their number | the drawing: what holds them is drawn too, the frame of the table, the rail between two moments |
| One of three views in a switch is the bold one | its marks were bars and the others were lines | the pen for all three; compare the ink of neighbours, not of icons alone |
| The marks of a state end in two needles | half a disc, excused by name in `CORNERS` | `ease` by half a unit; a name is excused only for a corner that is meant |
| An animal is a dark knot | a solid head, front legs and body meet in one place | the head as an arch on the shell, legs that spread as they go out. Without the head, and with feelers, it was a tick |
| A plus, a tick or an arrow head beside a wall goes lopsided under a thin or a heavy pen | in a sign of open lines, those near the edge moved with the pen and the others stood | `lines_alone`: the generator lets the whole sign go as one; the test "a sign of lines keeps its shape at every pen" |
| A kettle is a box and braces are brackets with square joins, or a frame keeps its rounds | the round was taken for a corner, or the corner for a round | look at R0Sharp in both looks. A whole kind of shape: `icon_corners.py`, never by name. One thing: `soft=True` in its shard |
| Leaning lines shrink with sharp corners | square ends were measured against the family's keyline | `invar_draw`; the test "square ends leave a drawing its size" |

## 7 Icons in the interface

**Judge a redrawing in the scene before you keep it.** Eight icons were redrawn because each had a fault on its sheet, and
every one got better there. In whole scenes the readers preferred the old ones 20 to 8: the pail had given its height to
its handle and was a basket, the branch was wider than its column, the arrowheads left their circle, the half disc had
been moved off the middle for the sake of its weight. A repair takes away one fault and keeps the size, the seat and the
silhouette; if it cannot, the fault was the smaller one.

An icon that is right on its sheet can still be wrong in a row. Judge it there: list, sidebar, menu, settings, toolbar,
chips, in light and dark, at all three strokes (`DESKTOP_SHOTS_ONLY=icons-ui`, scenes and sets in
`packages/desktop_shots/src/shots_icons_ui.pion`). Ask five things of each picture: proportion, detail, does one mark stand out, where is the
weight, is it balanced. What went wrong there was nearly always a rule of the components and not a drawing.

- **Measure the ink of the glyph that is drawn**, not of the default set: `glyph_clear` reads the suite's style and pen.
- **A gap is counted from the ink**, on both sides of a word: `glyph_leads` for the glyph before it, `glyph_trails` for the
  one after it, `glyph_ends` for one alone on a row's end. Left in, the empty third of a chevron's box is a second gap,
  and the bigger the control the wider the hole. In a button, a chip, a quiet trigger that is 6 pt from word to ink,
  before a notice's title 8. Not in a column: there all words start on one line. Nor where the glyph stands on the end
  of a box as wide as the form makes it. The test "every control that hugs its words" measures those
  a row of controls is made of.
- **Marks that take turns in one place have one name for their room** (`circle` for a ring, a spinner and a tone's sign), or
  the words move as one follows the other.
- **A button in a field's end** stands as far in from it as from the field's top and foot (`field_control_in`), not by the
  words' own pad: its box has clear room already. `Input` does it for whatever its `suffix` holds.
- **One ink at rest, one when lit** (`glyph_rest_ink`, `glyph_lit_ink`, `glyph_lifted_ink`), the same in rows, buttons, menus and tabs. An icon beside
  words is a step quieter than they are. Under a thin stroke it comes part of the way back, but never all the way: then
  a glyph at rest is as bright as the chosen one.
- **A state's mark follows the pen** of the icons beside it (`status_pen`). Its colour reads at 3:1 on the ground it stands
  on, which is a tinted wash as often as the page (`status_on`, `tone_mark`).
- **An empty state is quieter than a full one.** A ring that says "to do" and a send button with nothing to send are grey
  outlines and pale discs, never the darkest thing in the picture.
- **A title takes a heavier pen** (`glyph_weight_beside`): the usual one is a wire beside semibold letters of 22 pt.
- **A capsule is balanced by its white**: before the glyph an eighth less than behind the words (`capsule_glyph_bias`). At a
  quarter four readers out of six called the pair off centre.
- **Two fills that lie on each other differ by a visible step** (`fill_apart`, 8 steps of lightness on dark).

## 8 Review

Review in rounds, one lens a round, the whole set each time. How to run a round, the size benchmark and the blind
reader is in [REVIEW.md](REVIEW.md). Never call a set good on your own eye alone: you know what each drawing is meant
to be.

## 9 Before a commit

1. `python3 scripts/check_icon_ir.py --strict` and `python3 scripts/selftest_desktop_gates.py`. A new check comes with a
   failing example in the selftest.
2. The tests of `desktop_tokens`, `desktop_icon_pack` and `desktop_ui`.
3. `python3 scripts/check_icon_motion.py --out DIR --shots BINARY` after any change of parts, pivots or gestures.
4. `python3 scripts/bench_icons_visual.py --out DIR --shots BINARY --verify` after a change of the renderer or a new kind of part.
5. Before and after of every changed icon in one picture, same size, from `packages/desktop_shots`.
6. `bash scripts/gates.sh`.

Outputs, reference pictures and drafts stay outside the checkout.
