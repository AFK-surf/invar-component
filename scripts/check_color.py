#!/usr/bin/env python3
"""Colour gate: every colour of the libraries is said in OKLCH, off one palette.

  COLOR_PALETTE_DRIFT  packages/desktop_tokens/src/palette.pion and packages/mobile_tokens/src/palette.pion differ (the
                       two paradigms never import each other, so the one palette is kept twice, byte for byte)
  COLOR_HEX            a colour written as `0xRRGGBBAAL` in desktop_tokens, desktop_ui, mobile_tokens or mobile_ui (tests
                       and comments aside). Say `palette(hue, step, dark)`, `grey(l)`, `grey_cast(l, c, h)` or
                       `from_oklch(l, c, h)`, at an opacity with `at_alpha`. Black and white, the ends of the scale, are
                       allowed at any opacity; so is a brand's seed (`pub let <name>_seed`): a brand says its colour in sRGB.
  COLOR_TAG_STRIP      masking or bit-shifting a colour in a way that strips Display P3 high bits (`& 0xFFFFFF00L`,
                       or outside explicit low-level colour codec files `& 0xFFFFFFFFL` / `>> 24` / `>> 16` / `>> 8`)
                       in desktop_tokens, desktop_ui, mobile_tokens, mobile_ui or playground (tests and comments aside).
                       Use `color::with_alpha` / `at_alpha` instead.
  COLOR_ALPHA_MASK     manually clearing the low 8-bit alpha channel via `& -256L` or `& ~0xFFL` in desktop_tokens,
                       desktop_ui, mobile_tokens, mobile_ui or playground (tests and comments aside). Use
                       `color::with_alpha` / `at_alpha` instead.

usage: python3 scripts/check_color.py [--root DIR]
"""
import argparse
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PALETTES = ("packages/desktop_tokens/src/palette.pion", "packages/mobile_tokens/src/palette.pion")
PACKAGES = ("desktop_tokens", "desktop_ui", "mobile_tokens", "mobile_ui")
TAG_STRIP_PACKAGES = ("desktop_tokens", "desktop_ui", "mobile_tokens", "mobile_ui", "playground")
# Low-level sRGB formatting/serialization/HSB/dark-cutout codec files that legitimately inspect packed sRGB channels.
RAW_CHANNEL_ALLOWLIST = frozenset({
    "packages/desktop_tokens/src/palette.pion",
    "packages/mobile_tokens/src/palette.pion",
    "packages/desktop_tokens/src/color_picker.pion",
    "packages/mobile_tokens/src/color_picker.pion",
    "packages/desktop_tokens/src/preset.pion",
    "packages/mobile_tokens/src/preset.pion",
    "packages/playground/src/colors_words.pion",
})
HEX = re.compile(r"\b0x([0-9A-Fa-f]{6})[0-9A-Fa-f]{2}L\b")
TAG_STRIP_MASK = re.compile(r"&\s*0xFFFFFF00L\b|\b0xFFFFFF00L\s*&", re.I)
ALPHA_MASK = re.compile(r"&\s*-256L\b|-256L\s*&|&\s*~\s*0xFFL\b|~\s*0xFFL\s*&", re.I)
TAG_STRIP_RAW_CHANNEL = re.compile(
    r"&\s*0xFFFFFFFFL\b|\b0xFFFFFFFFL\s*&|>>\s*(?:24|16|8)\b",
    re.I,
)
SEED = re.compile(r"^pub let \w+_seed : Int64 = 0x[0-9A-Fa-f]{8}L$")


def strip_comments_preserve_lines(text):
    """Strip // and ///| line comments while preserving newline positions for accurate line numbers."""
    return "\n".join(line.split("//", 1)[0] for line in text.splitlines())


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
    for package in TAG_STRIP_PACKAGES:
        src = os.path.join(root, "packages", package, "src")
        for name in sorted(os.listdir(src)) if os.path.isdir(src) else []:
            if not name.endswith(".pion") or name.endswith("_test.pion"):
                continue
            rel = f"packages/{package}/src/{name}"
            with open(os.path.join(src, name), encoding="utf-8") as f:
                stripped = strip_comments_preserve_lines(f.read())
            for m in TAG_STRIP_MASK.finditer(stripped):
                line_no = stripped.count("\n", 0, m.start()) + 1
                out.append(
                    f"COLOR_TAG_STRIP {rel}:{line_no}: "
                    "strips Display P3 high bits via 0xFFFFFF00L mask (use color::with_alpha / at_alpha)"
                )
            for m in ALPHA_MASK.finditer(stripped):
                line_no = stripped.count("\n", 0, m.start()) + 1
                out.append(
                    f"COLOR_ALPHA_MASK {rel}:{line_no}: "
                    "manually clears low 8-bit alpha via bitmask (use color::with_alpha / at_alpha)"
                )
            if rel not in RAW_CHANNEL_ALLOWLIST:
                for m in TAG_STRIP_RAW_CHANNEL.finditer(stripped):
                    line_no = stripped.count("\n", 0, m.start()) + 1
                    out.append(
                        f"COLOR_TAG_STRIP {rel}:{line_no}: "
                        "extracts or truncates raw 32-bit sRGB channels outside codec allowlist (strips Display P3 tag)"
                    )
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
