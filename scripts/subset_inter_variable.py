"""Builds the Inter Variable face both libraries carry (packages/{desktop,mobile}_tokens/fonts/InterVariable.ttf, the
same bytes, and packages/desktop_tokens/fonts/InterVariable.woff2).

From Inter Variable 4.1 (`InterVariable.ttf` of https://github.com/rsms/inter/releases/tag/v4.1, SIL Open Font
License 1.1): its optical size held at text (`opsz` 14, so a size's tracking is the type ladder's alone, the same on
every host), its weight axis kept whole (`wght` 100 to 900, every weight drawn from the one file); the single-storey
`a` (cv11) and the open figures (ss01) made the font's own shapes (outline, variations and advance); the hyphen left out
of the tabular figures (tnum: Inter draws `-` as wide as a figure there, so `-$4.80` reads `- $4.80` and `23-14-70` reads
`23 - 14 - 70`; the minus sign `−` and the plus stay as wide as a figure); then only the Latin a screen sets kept (Basic
Latin, Latin-1, Latin Extended-A, typographic punctuation, currency signs, arrows and a few marks), hinting dropped. The
`.woff2` is the same font for the playground's boot page. It keeps its source's time stamp, so the same source makes the
same bytes.

    pip install fonttools brotli
    python3 scripts/subset_inter_variable.py <InterVariable.ttf> packages/desktop_tokens/fonts
    cp packages/desktop_tokens/fonts/InterVariable.ttf packages/mobile_tokens/fonts/

With `--display`, the same font's display end instead (`opsz` 32: tighter, finer, for words set large), its weights
400 to 600, the hyphen left as Inter has it, the `.ttf` alone, for the playground's home page:

    python3 scripts/subset_inter_variable.py --display <InterVariable.ttf> packages/playground/fonts

With `--figures`, what large figures are set in (`InterFigures.ttf`, `numeral_face`): the display end again, its weight
axis whole, and only what an amount needs (the figures, the currency signs, `% + - − . , : / ( )` and a space). Among the
figures one width the `1` is the plain one, in the middle of their width: Inter draws a `1` with a foot there, which
large reads as code:

    python3 scripts/subset_inter_variable.py --figures <InterVariable.ttf> packages/desktop_tokens/fonts
    cp packages/desktop_tokens/fonts/InterFigures.ttf packages/mobile_tokens/fonts/

Both are given a family's name of their own (`CUTS`): a Linux host picks a face by its family, so files of one name are
one face there, and what is set in the display end is drawn in the text end.
"""

import copy
import os
import sys

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools.varLib.iup import iup_delta
from fontTools.ttLib.tables.TupleVariation import TupleVariation

FROZEN = ["cv11", "ss01"]
FEATURES = ["kern", "liga", "calt", "ccmp", "locl", "mark", "mkmk", "tnum", "pnum", "rvrn"]
UNICODES = (
    list(range(0x20, 0x7F))
    + list(range(0xA0, 0x180))
    + [0x0192, 0x0218, 0x0219, 0x021A, 0x021B, 0x02C6, 0x02C7, 0x02D8, 0x02D9, 0x02DA, 0x02DB, 0x02DC, 0x02DD]
    + list(range(0x2010, 0x2023))
    + [0x2026, 0x2030, 0x2032, 0x2033, 0x2039, 0x203A, 0x2044, 0x2070, 0x2074]
    + list(range(0x20A0, 0x20C1))
    + [0x2116, 0x2122, 0x2190, 0x2191, 0x2192, 0x2193, 0x2212, 0x2215, 0x2219, 0x221E, 0x2248, 0x2260, 0x2264, 0x2265]
    + [0x00D7, 0x00F7, 0x2022, 0x25CF, 0xFFFD]
)
# What each cut calls its family; the text end keeps the source's name.
CUTS = {"InterVariableDisplay": "Inter Variable Display", "InterFigures": "Inter Figures"}
FIGURES = [ord(c) for c in "0123456789$¢£¥€₦₩₪₫₱₴₹₺₽₿%+-−.,:/() \u00a0"]


def alternates(font, tag):
    """The single substitutions of feature `tag`: base glyph -> its alternate."""
    gsub = font["GSUB"].table
    out = {}
    for record in gsub.FeatureList.FeatureRecord:
        if record.FeatureTag != tag:
            continue
        for index in record.Feature.LookupListIndex:
            lookup = gsub.LookupList.Lookup[index]
            for sub in lookup.SubTable:
                if lookup.LookupType == 7:
                    sub = sub.ExtSubTable
                for base, alt in (getattr(sub, "mapping", None) or {}).items():
                    out.setdefault(base, alt)
    return out


def freeze(font):
    """Each alternate's outline, variations and advance made its base glyph's, so every lookup on the base (tnum,
    kern) holds at every weight."""
    glyf = font["glyf"]
    table = font["gvar"]
    table.ensureDecompiled()
    store = table.variations
    gvar = {g: list(store[g]) if g in store else [] for g in font.getGlyphOrder()}
    table.variations = gvar
    hmtx = font["hmtx"]
    adv = font["HVAR"].table.AdvWidthMap.mapping if "HVAR" in font and font["HVAR"].table.AdvWidthMap else None
    swaps = {}
    for tag in FROZEN:
        swaps.update(alternates(font, tag))
    taken = {
        base: (copy.deepcopy(glyf[alt]), copy.deepcopy(gvar.get(alt, [])), hmtx[alt], adv[alt] if adv else None)
        for base, alt in swaps.items()
        if alt in glyf
    }
    for base, (shape, deltas, metric, advance) in taken.items():
        glyf[base] = shape
        gvar[base] = deltas
        hmtx[base] = metric
        if adv:
            adv[base] = advance
    return len(taken)


# What the tabular figures (tnum) leave as they are: the hyphen-minus keeps its own narrow advance.
UNTABULAR = [0x002D]


def untabulate(font):
    """The tnum substitutions of the characters in UNTABULAR dropped, and of every shape another feature gives them (the
    hyphen raised beside figures, `calt`), so they keep their own advance set tabular."""
    gsub = font["GSUB"].table
    tabular = {i for r in gsub.FeatureList.FeatureRecord if r.FeatureTag == "tnum" for i in r.Feature.LookupListIndex}
    maps = []
    for index, lookup in enumerate(gsub.LookupList.Lookup):
        for sub in lookup.SubTable:
            mapping = getattr(sub.ExtSubTable if lookup.LookupType == 7 else sub, "mapping", None)
            if mapping:
                maps.append((index in tabular, mapping))
    cmap = font.getBestCmap()
    names = {cmap[c] for c in UNTABULAR if c in cmap}
    while True:
        more = {v for tab, m in maps if not tab for k, v in m.items() if k in names and isinstance(v, str)} - names
        if not more:
            break
        names |= more
    dropped = 0
    for tab, mapping in maps:
        for name in names & set(mapping) if tab else ():
            del mapping[name]
            dropped += 1
    return dropped


def whole_deltas(font, name):
    """The variations of glyph `name` with a delta for every point (its four phantom points last), none left inferred."""
    glyf = font["glyf"]
    coords, control = glyf._getCoordinatesAndControls(name, font["hmtx"].metrics)
    out = []
    for var in font["gvar"].variations.get(name, []):
        deltas = iup_delta(var.coordinates, coords, control.endPts) if None in var.coordinates else var.coordinates
        out.append((dict(var.axes), [(round(x), round(y)) for x, y in deltas]))
    return out


def plain_one(font):
    """The `1` among the figures one width (tnum) drawn as the plain `1`, in the middle of their width at every weight."""
    glyf, hmtx, gvar = font["glyf"], font["hmtx"], font["gvar"]
    one = font.getBestCmap()[ord("1")]
    wide = alternates(font, "tnum")[one]
    plain, cell = whole_deltas(font, one), whole_deltas(font, wide)
    xs = [x for x, _ in glyf[one].coordinates]
    points, first, last = len(xs), xs.index(min(xs)), xs.index(max(xs))

    # (the middle of the cell less the middle of the plain figure's ink, at the default weight and as each varies)
    shape = copy.deepcopy(glyf[one])
    shift = round((hmtx[wide][0] - xs[first] - xs[last]) / 2)
    shape.coordinates.translate((shift, 0))
    shape.recalcBounds(glyf)
    variations = []
    for axes, deltas in plain:
        half = (deltas[first][0] + deltas[last][0]) / 2
        variations.append(TupleVariation(axes, [(round(x - half), y) for x, y in deltas[:points]] + [(0, 0)] * 4))
    for axes, deltas in cell:
        grown = deltas[-3][0] - deltas[-4][0]
        variations.append(TupleVariation(axes, [(round(grown / 2), 0)] * points + [(0, 0), (grown, 0), (0, 0), (0, 0)]))
    glyf[wide] = shape
    gvar.variations[wide] = variations
    hmtx[wide] = (hmtx[wide][0], shape.xMin)


def called(font, family):
    """The font's family, full, unique and PostScript names made `family`'s, all else in its name table left alone."""
    names = font["name"]
    script = family.replace(" ", "")
    unique = names.getDebugName(3).rsplit(";", 1)[0]
    for name_id, words in ((1, family), (3, f"{unique};{script}-Regular"), (4, family), (6, script), (25, script)):
        names.setName(words, name_id, 3, 1, 0x0409)


def main(src, dst, display=False, figures=False):
    os.makedirs(dst, exist_ok=True)
    font = TTFont(src, recalcTimestamp=False)
    font = instancer.instantiateVariableFont(font, {"opsz": 32} if figures else {"opsz": 32, "wght": (400, 600)} if display else {"opsz": 14})
    swapped = freeze(font)
    untabular = 0 if display else untabulate(font)
    if figures:
        plain_one(font)
    options = subset.Options()
    options.layout_features = ["kern", "tnum"] if figures else FEATURES
    options.hinting = False
    options.desubroutinize = True
    options.name_IDs = ["*"]
    options.name_languages = [0x0409]
    options.notdef_outline = True
    options.glyph_names = False
    subsetter = subset.Subsetter(options)
    subsetter.populate(unicodes=FIGURES if figures else UNICODES)
    subsetter.subset(font)
    name = "InterFigures" if figures else "InterVariableDisplay" if display else "InterVariable"
    if name in CUTS:
        called(font, CUTS[name])
    for flavor, ext in ((None, "ttf"),) if display or figures else ((None, "ttf"), ("woff2", "woff2")):
        font.flavor = flavor
        out = os.path.join(dst, f"{name}.{ext}")
        font.save(out)
        print(f"{out}: {os.path.getsize(out)} bytes, {len(font.getGlyphOrder())} glyphs, {swapped} alternates frozen, {untabular} left untabular")


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    main(args[0], args[1], display="--display" in sys.argv, figures="--figures" in sys.argv)
