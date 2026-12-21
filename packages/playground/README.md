# Invar Components playground

The web and desktop playground of Invar's component libraries: every Desktop and Mobile component (from this
repository's `packages/desktop_*` and `packages/mobile_*`) on a card and a fully interactive detail, the
sidebar's sections with the continuous hover preview, Mobile Preview with a live camera, six languages, light,
dark and liquid glass.

Live: <https://afk-surf.github.io/invar-component/>

## Pins

- `AFK-surf/invar` `e7ee456b054c8af9b9f31346f9b8892c9581ceb4`, in every `invar.git` line of `pion.toml`.
- `mobile_tokens`, `mobile_icon_pack`, `mobile_ui`, `mobile_pages`, `mobile_audit` and `desktop_*` are local path
  dependencies within this repository.
- Pion `PION_SHA` in `pion-env.sh`: the compiler the pinned Invar revision's CI builds with.

## Commands (from the repository root)

```sh
bash packages/playground/tool.sh check | checkw | test [filter] | fmt | fmtcheck
bash packages/playground/verify.sh [out_dir]   # macOS arm64: every gate below, the site left in <out_dir>/site
```

`verify.sh` runs the format check, native and `wasm32` checks, every unit test, `storage_test.cjs`,
`test_deploy.cjs`, `test_deploy_webgpu.py`, the WebGPU build (`web.sh`), a release by `deploy.py`, then real Chrome on
WebGPU against it: `webgpu_smoke.mjs` (WebGPU backend, no console error, a picture that is not blank) and
`r17_verify.mjs` (a reload's first paint against the GPU's first frame, at most 1 of 255 apart). Node and Chrome for
Testing are fetched into `~/.cache/invar-component-tools` when the machine has none.

## Publishing

`<out_dir>/site` is the whole of the `gh-pages` branch (`.nojekyll` included): content-hashed assets with their
`.gz` / `.gzb` / `.br` twins and the boot `index.html`. Its storage keys (`invar-component-playground-*`,
`invar-component-pg-*`) are this site's own, apart from other playgrounds served from the same origin.

## Desktop

- `src/desktop_registry.pion`: `desktop_catalog()` lists the Desktop components (`DesktopEntry`: id, names, section,
  how its stage is built), filed by `desktop_sections`. It is empty, so `desktop_ready()` is false.
- `src/desktop_route.pion`: `#/desktop` is the Desktop library, `#/desktop/<id>` one component's stage
  (`St::desktop_detail`); an unknown id opens the library.
- `src/affect_desktop.pion` shows Coming soon while the registry is empty and the registered components once it is
  not; the sidebar's Desktop row (`affect_sidebar.pion`, `side_desktop`) trades its Coming soon for their count.
