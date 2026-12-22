"""Builds the Inter Variable face the library carries (packages/desktop_tokens/fonts/InterVariable.{ttf,woff2}).

From Inter Variable 4.1 (`InterVariable.ttf` of https://github.com/rsms/inter/releases/tag/v4.1, SIL Open Font
License 1.1): its optical size held at text (`opsz` 14, so a size's tracking is the type ladder's alone, the same on
every host), its weight axis kept whole (`wght` 100 to 900, every weight drawn from the one file); the single-storey
`a` (cv11) and the open figures (ss01) made the font's own shapes (outline, variations and advance), then only the
Latin a screen sets kept (Basic Latin, Latin-1, Latin Extended-A, typographic punctuation, currency signs, arrows and a
few marks), hinting dropped. The `.woff2` is the same font for the playground's boot page.

    pip install fonttools brotli
    python3 scripts/subset_inter_variable.py <InterVariable.ttf> packages/desktop_tokens/fonts

With `--display`, the same font's display end instead (`opsz` 32: tighter, finer, for words set large), its weights
400 to 600, the `.ttf` alone, for the playground's home page:

    python3 scripts/subset_inter_variable.py --display <InterVariable.ttf> packages/playground/fonts
"""

import copy
import os
import sys

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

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


def main(src, dst, display=False):
    os.makedirs(dst, exist_ok=True)
    font = TTFont(src)
    font = instancer.instantiateVariableFont(font, {"opsz": 32, "wght": (400, 600)} if display else {"opsz": 14})
    swapped = freeze(font)
    options = subset.Options()
    options.layout_features = FEATURES
    options.hinting = False
    options.desubroutinize = True
    options.name_IDs = ["*"]
    options.name_languages = [0x0409]
    options.notdef_outline = True
    options.glyph_names = False
    subsetter = subset.Subsetter(options)
    subsetter.populate(unicodes=UNICODES)
    subsetter.subset(font)
    name = "InterVariableDisplay" if display else "InterVariable"
    for flavor, ext in ((None, "ttf"),) if display else ((None, "ttf"), ("woff2", "woff2")):
        font.flavor = flavor
        out = os.path.join(dst, f"{name}.{ext}")
        font.save(out)
        print(f"{out}: {os.path.getsize(out)} bytes, {len(font.getGlyphOrder())} glyphs, {swapped} alternates frozen")


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if a != "--display"]
    main(args[0], args[1], display="--display" in sys.argv)
