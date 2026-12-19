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
| `packages/desktop_icon_pack` | Glyphs: open-source Lucide (`lucide-static@1.94.0`, ISC License), and the icon styles it carries |

Every component follows the Pion-JSX protocol: first argument `parent : view::View`, returns `view::View`. Rules for
changing the library: [AGENTS.md](AGENTS.md). Gates: `bash scripts/gates.sh`.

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

MIT, see [LICENSE](LICENSE). Bundled fonts and icons keep their own licenses, named beside them: Inter and Barlow
(SIL Open Font License 1.1, `packages/desktop_tokens/fonts/OFL-Inter.txt`, `packages/desktop_ui/fonts/OFL-Barlow.txt`),
Lucide (ISC License).
