"""Builds the Inter faces invar-mobile carries (packages/mobile_tokens/fonts/Inter-*.ttf).

From the five static Inter 4.1 fonts (https://github.com/rsms/inter, SIL Open Font License 1.1): the single-storey
`a` (cv11) and the open figures (ss01) made each font's own shapes, the hyphen left out of the tabular figures (tnum:
Inter draws `-` as wide as a figure there, so `-£4.80` reads `- £4.80` and `23-14-70` reads `23 - 14 - 70`; the minus
sign `−` and the plus stay as wide as a figure), then only the Latin a UI sets kept (Basic Latin, Latin-1, Latin
Extended-A, typographic punctuation, currency signs and a few marks), hinting dropped. Each face keeps its source's
time stamp, so the same sources make the same bytes.

    pip install fonttools
    python3 scripts/subset_inter.py <dir of Inter-{Regular,Medium,SemiBold,Bold,Black}.ttf> packages/mobile_tokens/fonts
"""

import copy
import os
import sys

from fontTools import subset
from fontTools.ttLib import TTFont

WEIGHTS = ["Regular", "Medium", "SemiBold", "Bold", "Black"]
FROZEN = ["cv11", "ss01"]
FEATURES = ["kern", "liga", "calt", "ccmp", "locl", "mark", "mkmk", "tnum", "pnum"]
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
    """Each alternate's outline and advance made its base glyph's, so every lookup on the base (tnum, kern) holds."""
    glyf = font["glyf"]
    hmtx = font["hmtx"]
    swaps = {}
    for tag in FROZEN:
        swaps.update(alternates(font, tag))
    shapes = {base: (copy.deepcopy(glyf[alt]), hmtx[alt]) for base, alt in swaps.items() if alt in glyf}
    for base, (shape, metric) in shapes.items():
        glyf[base] = shape
        hmtx[base] = metric
    return len(shapes)


# What the tabular figures (tnum) leave as they are: the hyphen-minus keeps its own narrow advance.
UNTABULAR = [0x002D]


def untabulate(font):
    """The tnum substitutions of the characters in UNTABULAR dropped, so they keep their own advance set tabular."""
    cmap = font.getBestCmap()
    names = {cmap[c] for c in UNTABULAR if c in cmap}
    gsub = font["GSUB"].table
    dropped = 0
    for record in gsub.FeatureList.FeatureRecord:
        if record.FeatureTag != "tnum":
            continue
        for index in record.Feature.LookupListIndex:
            lookup = gsub.LookupList.Lookup[index]
            for sub in lookup.SubTable:
                if lookup.LookupType == 7:
                    sub = sub.ExtSubTable
                mapping = getattr(sub, "mapping", None)
                if not mapping:
                    continue
                for name in names & set(mapping):
                    del mapping[name]
                    dropped += 1
    return dropped


def main(src, dst):
    os.makedirs(dst, exist_ok=True)
    for weight in WEIGHTS:
        font = TTFont(os.path.join(src, f"Inter-{weight}.ttf"), recalcTimestamp=False)
        swapped = freeze(font)
        untabular = untabulate(font)
        options = subset.Options()
        options.layout_features = FEATURES
        options.hinting = False
        options.desubroutinize = True
        options.name_IDs = [0, 1, 2, 3, 4, 5, 6, 13, 14, 16, 17]
        options.notdef_outline = True
        options.glyph_names = False
        subsetter = subset.Subsetter(options)
        subsetter.populate(unicodes=UNICODES)
        subsetter.subset(font)
        out = os.path.join(dst, f"Inter-{weight}.ttf")
        font.save(out)
        print(f"{out}: {os.path.getsize(out)} bytes, {len(font.getGlyphOrder())} glyphs, {swapped} alternates frozen, {untabular} left untabular")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
