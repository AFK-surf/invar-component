# invar-component

Desktop and mobile components for [Invar](https://github.com/AFK-surf/invar), written in pure Pion.

A calm, neutral desktop language (solid surfaces with hairline edges, or liquid glass where a subtree asks for it),
Inter at a dense desktop type ladder, crisp springs within a 240 Hz frame budget, and one suite preset that turns the
whole library to another style, base colour, accent, font, icon set or material without laying anything out again.

## Packages

| Package | What it holds |
|---|---|
| `packages/desktop_tokens` | Every value: the theme and the suite preset (`SuitePreset`: 8 styles, 7 base colours, 18 accent and chart colours, heading and body faces, 4 icon styles, solid or liquid glass, light or dark, a 7-character `--preset` code), the type, spacing, corner, glyph and control ladders, shadows, the four motion tempos, liquid glass, optical shifts |
| `packages/desktop_ui` | Components. Atoms (`a_*.pion`, `text.pion`, `base.pion`) are the only files that paint; molecules and organisms lay them out |
| `packages/desktop_icon_pack` | Multi-library vector icon engine: Lucide (`lucide-static@1.94.0`, ISC), Tabler (`@tabler/icons@3.60.0`, MIT), Phosphor (`@phosphor-icons/core@2.1.1`, MIT), and Remix Icon (`remixicon@4.8.0`, Apache-2.0) across 221 semantic glyphs (884 total) with precomputed mathematical optical offsets |

Every component follows the Pion-JSX protocol: first argument `parent : view::View`, returns `view::View`. Rules for
changing the library: [AGENTS.md](AGENTS.md). Gates: `bash scripts/gates.sh`.

Building with the libraries (for people and agents): [skills/invar-desktop](skills/invar-desktop/SKILL.md) for desktop
windows (the design language, every token's number, the motion contract, whole-screen recipes and a catalog of all 137
components) and [skills/invar-mobile](skills/invar-mobile/SKILL.md) for phone screens.

## Use

```toml
[dependencies]
desktop_tokens = { git = "https://github.com/AFK-surf/invar-component.git", rev = "<sha>", subdir = "packages/desktop_tokens" }
desktop_ui = { git = "https://github.com/AFK-surf/invar-component.git", rev = "<sha>", subdir = "packages/desktop_ui" }
```

```pion
let preset = signals::signal(desktop_tokens::SuitePreset::default())
desktop_tokens::provide_suite(root, fn() { preset.get() })
// …or from a code: desktop_tokens::SuitePreset::decode("d…")
```

## License

MIT, see [LICENSE](LICENSE). Bundled fonts and icons keep their own licenses, see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md):
Inter and Barlow (SIL Open Font License 1.1, `packages/desktop_tokens/fonts/OFL-Inter.txt`,
`packages/desktop_ui/fonts/OFL-Barlow.txt`), Lucide (ISC / Feather MIT), Tabler Icons (MIT), Phosphor Icons (MIT),
and Remix Icon 4.8.0 (Apache-2.0).
