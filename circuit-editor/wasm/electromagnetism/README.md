# Electromagnetism runtime assets

Run `npm run dev --prefix web` or `npm run build --prefix web`; their `predev`
and `prebuild` lifecycle hooks validate and install this package automatically.
They use the portable Node script at `tools/sync-electromagnetism-engine.mjs`.
Generated package files are intentionally ignored here and recreated before
dev/build, including the Editor CI and Pages builds.

The browser loads `electromagnetism_engine.js` and
`electromagnetism_engine_bg.wasm` lazily from this directory. This is a
wasm-bindgen ESM package, independent from the Emscripten circuit engine in
`build/wasm/`.
