#!/usr/bin/env python3
"""Colour gate: every colour of the libraries is said in OKLCH, off one palette.

  COLOR_PALETTE_DRIFT  packages/desktop_tokens/src/palette.pion and packages/mobile_tokens/src/palette.pion differ (the
                       two paradigms never import each other, so the one palette is kept twice, byte for byte)
  COLOR_HEX            a colour written as `0xRRGGBBAAL` in desktop_tokens, desktop_ui, mobile_tokens or mobile_ui (tests
                       and comments aside). Say `palette(hue, step, dark)`, `grey(l)`, `grey_cast(l, c, h)` or
                       `from_oklch(l, c, h)`, at an opacity with `at_alpha`. Black and white, the ends of the scale, are
                       allowed at any opacity; so is a brand's seed (`pub let <name>_seed`): a brand says its colour in sRGB.

usage: python3 scripts/check_color.py [--root DIR]
"""
import argparse
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PALETTES = ("packages/desktop_tokens/src/palette.pion", "packages/mobile_tokens/src/palette.pion")
PACKAGES = ("desktop_tokens", "desktop_ui", "mobile_tokens", "mobile_ui")
HEX = re.compile(r"\b0x([0-9A-Fa-f]{6})[0-9A-Fa-f]{2}L\b")
SEED = re.compile(r"^pub let \w+_seed : Int64 = 0x[0-9A-Fa-f]{8}L$")


def faults(root):
    out = []
    texts = []
    for rel in PALETTES:
        path = os.path.join(root, rel)
        texts.append(open(path, "rb").read() if os.path.exists(path) else None)
    if texts[0] is None or texts[0] != texts[1]:
        out.append(f"COLOR_PALETTE_DRIFT {PALETTES[0]} and {PALETTES[1]} are not the same file")
    for package in PACKAGES:
        src = os.path.join(root, "packages", package, "src")
        for name in sorted(os.listdir(src)) if os.path.isdir(src) else []:
            if not name.endswith(".pion") or name.endswith("_test.pion"):
                continue
            with open(os.path.join(src, name), encoding="utf-8") as f:
                for n, line in enumerate(f, 1):
                    code = line.split("//", 1)[0].rstrip()
                    if SEED.match(code) or code.startswith("///|"):
                        continue
                    for m in HEX.finditer(code):
                        if m[1].upper() not in ("000000", "FFFFFF"):
                            out.append(f"COLOR_HEX packages/{package}/src/{name}:{n}: {m[0]}")
    return out


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--root", default=ROOT)
    found = faults(os.path.abspath(parser.parse_args().root))
    for f in found:
        print("check_color: " + f)
    print(f"check_color: {len(found)} violation(s) (FAILED)" if found else "check_color: passed (0 violations)")
    return 1 if found else 0


if __name__ == "__main__":
    sys.exit(main())
