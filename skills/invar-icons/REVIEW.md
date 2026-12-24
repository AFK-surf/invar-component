# Reviewing the icon set

## Rounds

Each round has one lens and looks at all icons with it. Mixed lenses miss things: whoever looks for beauty does not see
that a row jumps. After each round ask what the rules could have caught, add that check, and run the set again.

| Round | Lens | Look at | Ask |
|---|---|---|---|
| 1 | Proportion | the whole sheet, blurred | which icon is larger, smaller, wider than its row? |
| 2 | Vision | outline and solid at 16 px | which is darker or paler than its neighbours? Is any line thinner or thicker than the next? |
| 3 | Detail | eight times enlarged | is every gap even, every joint tangent, every corner on the ladder? |
| 3b | Joints and white | eight times enlarged, twenty to a sheet, every icon, each pen | does a line end short, look out, or meet a wall flat? Is each mark in the middle of its white? |
| 4 | Motion | rest and four frames of each gesture | does anything tear, collide, or move that should stand? |
| 5 | Balance | centre lines over each icon | where does the weight pull? |
| 6 | Offset | rows of mixed icons beside words | does the icon stand on the line of the text? |
| 7 | Accuracy | without names | what is it? |
| 8 to 10 | the same again at 12 px, in every stroke and corner, in the solid | | what broke when something else was mended? |
| 11, 12 | Beauty | beside the reference set | would it be accepted there? |

A set of hundreds is read in parts. Split it by source file, give each reader a copy of `scripts` of their own, and let every
icon be looked at, not only what a tool lists. Merge the files in one place, render once with the real renderer and look at
every changed icon again there: a filled icon with a white hole and a wrench closed to a lump were accepted by readers whose
viewer drew them right.

## The benchmark by size

`scripts/icon_bench.py` measures an overview sheet beside a reference set at 10, 12, 14, 16 and 20 px, through the same
pipe and at four offsets to the pixel grid. The reference is an array of 32 x 32 tiles kept outside the checkout; without it
the bars written down in the script are used. The first command draws the sheets ([SKILL.md](SKILL.md), Adding an icon, says how
`$SHOTS` is built): `overview-light.png`, `-dark`, `-filled`, `-sharp`, `-hairline`, `-heavy` and `-small`.

```bash
DESKTOP_SHOTS_OUT=out DESKTOP_SHOTS_ONLY=icons INVAR_AUDIT=overview "$SHOTS"
python3 scripts/icon_bench.py before/overview-light.png out/overview-light.png --reference tiles.npy
```

- `detail`: how much of the drawing can be read back from so few pixels
- `vision`: how dark the ink stays
- `proportion`: long side, ink and largest white within the reference's range
- `identity`: distance from the most similar icon

The bar is the weakest tenth of the reference, so an equally good set scores 90 %. The numbers find outliers. They do
not see beauty and do not know what a thing is: a set whose drawings were half replaced scored the same.

## The blind reader

What decides is a reader who has never seen the names.

1. Lay out the sheets. `--panel` mixes own icons with the reference, shuffled anew for every size, and writes the key
   *beside* the folder. Move the key away before anyone opens the folder.

   ```bash
   python3 scripts/icon_bench.py overview-light.png --reference tiles.npy --panel DIR --count 124 --seed 7
   ```

2. Give the folder to a fresh reader (a person, or an agent without this conversation). Smallest size first, never back.
   For each icon: what it is in one to three words, how certain (3 at once, 2 after thinking, 1 a guess), and marks from
   1 to 5 for beauty, detail, proportion and weight. A reason in ten words for every mark of 2 or less.
   Do not say which set is yours, what was changed or what you hope for.
3. Join the answers with the key. Compare per size and per mark against the reference *read by the same reader*: marks
   of two readers are not on one scale.
4. Sort what to redraw: named wrong at every size, then named wrong only at 12 px, then marks of 2 or less.
   Redraw the silhouette for the first group, enlarge the telling part for the second.
5. Next round: a fresh reader, a new seed, the changed icons, a sample of unchanged ones as a control, and the reference.
6. Two questions need two samples. *Did the redraw help?* The changed icons, before and after, with unchanged ones as a
   control. *How good is the set?* Icons drawn at random from the whole set beside the reference. A panel of weak icons
   answers only the first and makes the set look worse than it is.

### Before against after

For a change that touches many icons at once (a pen, a corner, a seat), marks are too coarse. Put the old and the new
version side by side at 12 and at 20 px, the sides thrown by lot for every pair, and ask which one is better looking and
which one is clearer, with "the same" allowed. Give the second reader the same pairs with the sides exchanged, so a liking
for the left side cancels out. Count per size. A change that wins at 20 px and loses at 12 is not finished: one pen for all
lines did that on its first day, and the crowded drawings had to lose a part each before it held at both sizes.

Read the result with care. A reference cut from screenshots has been compressed and rescaled, which costs it marks. The
larger sizes are read by someone who has seen the smaller ones. One reader is one opinion, so trust a pattern and not a
decimal.

## Every stroke and corner

Lay the light, hairline, heavy, sharp and solid renders of the same icons in five rows and read down the columns. A fault
that only one row has is a fault of the renderer, not of the drawing: the haft of an axe lost a good part of its length in the
sharp row, and eight more icons with leaning lines were bent. Mend it in `packages/invar_icons/src/draw.pion`, with a test over every icon.

## In the interface

Render the same scenes with the same data from the old code and the new (an old checkout with the new
`shots_icons_ui.pion`), throw the sides by lot per picture, and give each reader one stroke and one theme. Ask for five
marks (proportion, detail, standout, gravity, balance) and for faults with a place, a measure in pixels and a mend.
Beside another product, put both through the same compression, crop the same kind of row, and say that both are
strangers to you.

- Tell the reader the scale (pixels to a point) or every measure needs guessing.
- A fault that readers of different pictures name on their own (the chips, four of six) goes first. Two readers who
  want opposite things (a stronger warning, a quieter one) mean that it is near the middle: leave it.
- Check a wish against what the user has already said. "The bold B should be bolder" came back in every wave, and the
  set has one pen because a thicker B was the first thing they saw.

## Reporting

Say per round what was looked at, what was found, what changed upstream, what was redrawn, and what is still weak or
unchecked. Show old above new in one picture, all changed icons, not the best ones.
