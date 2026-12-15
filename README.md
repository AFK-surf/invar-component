# invar-mobile

Native-feeling mobile components for [Invar](https://github.com/AFK-surf/invar), for iOS and Android.

One visual language on both platforms: solid floating surfaces, system type at HIG text styles, critically damped springs, 1:1 gestures, no glass, no web idioms. Platform only changes hit size (44pt / 48dp), back behaviour and haptics.

## Packages

| Package | What it holds |
|---|---|
| `packages/mobile_tokens` | Theme (light / dark), text styles, radii, shadows, spacing, hit sizes, safe area, springs, haptics, `moved_by_way` |
| `packages/mobile_ui` | The components: Button, IconButton, NavBar + NavStack, TabBar + MobileShell, ChipRow / Segmented, List rows and groups, ReorderList, ContextMenu, Sheet, ConfirmationDialog, Composer, SearchField, Toggle, Toast, EmptyState |
| `packages/mobile_audit` | Test assertions: `assert_mobile_native`, `assert_idle_quiet`, `assert_host_driven_motion` |
| `packages/mobile_pages` | Four complete example screens built only from the components, with their tests |
| `packages/mobile_shots` | Off-screen 3x pictures of every component and page (native renderer; not a workspace member) |

See [CATALOG.md](CATALOG.md) for every component on one page.

## Use

Add the packages you need to your `pion.toml`, pinned to a commit:

```toml
[dependencies]
mobile_tokens = { git = "https://github.com/AFK-surf/invar-mobile.git", rev = "<sha>", subdir = "packages/mobile_tokens" }
mobile_ui = { git = "https://github.com/AFK-surf/invar-mobile.git", rev = "<sha>", subdir = "packages/mobile_ui" }
```

Every component follows the Pion-JSX protocol: first argument `parent : view::View`, returns `view::View`, content through `children~`.

## Toolchain

The workspace is pinned to one Invar revision (see `pion.toml`) and one Pion compiler build. Fetch the prebuilt compiler and point the build at it:

```sh
export PION_SHA=7f48b0a8e9f928e2113240dda13ac2cf67b6d0f1   # the build CI uses, see .github/workflows/ci.yml
scripts/ci-fetch-pion-prebuilt.sh darwin-arm64 "$HOME/.cache/pion-toolchain"   # or linux-x86_64
export PIONC="$HOME/.cache/pion-toolchain/pionc" PION_QBE="$HOME/.cache/pion-toolchain/qbe" \
  PION_RT_LIB="$HOME/.cache/pion-toolchain/libpionrt.a"
```

## Gates

```sh
bash scripts/gates.sh
```

Runs `fmt --check`, `check` (native and `wasm32`), the whole test suite, a no-glass grep and the publishing hygiene check. CI runs the same script on Linux and macOS.

## Pictures

`packages/mobile_shots` renders each component and page at 3x (393 x 852 points) in light and dark, iOS and Android, plus 320 and 430 point widths:

```sh
$PIONC build packages/mobile_shots
MOBILE_SHOTS_OUT=shots_out MOBILE_SHOTS_ONLY=sheet ./mobile_shots-*   # leave MOBILE_SHOTS_ONLY unset for all
```

Names: `tokens`, `button`, `icon_button`, `navbar`, `tabbar`, `chips`, `list`, `menu`, `sheet`, `composer`, `search`, `toggle`, `toast`, `empty`, `pages`. Rendering needs the Metal host (macOS).

## License

MIT, see [LICENSE](LICENSE).
