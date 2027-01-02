# plweb2 v2

This project is the new version of [plweb2](https://plweb.turtlesim.com), a web application for [Physics Lab AR](https://turtlesim.com/products/physics-lab/index-cn.html) (Chen, J. & Zhao, L. (2017)). It only provides basic community support and DOES NOT CONTAIN EXPERIMENT-RELATED FUNCTIONS.

And most importantly, we sincerely thanks to the previous contributors: Arenfelle, sfls-huangzeyuan, and other warm-hearted people who help us fin many bugs in the physicslab's community.

- technologies used: vue3, typescript, vite, [richtext render based on c++ wasm](https://github.com/SekaiArendelle/pltxt2htm)
- other development tools:
    + Vector icon library: https://icomoon.io/app/#/select
    + vue3 component library: https://www.naiveui.com/zh-CN/os-theme/components/t
- recommended IDE plugins: prettier, errorlens, vue3-official
- recommended browser plugins: vue.js devtools

## Contribution

To start a contribution follow these steps

### set up an environment

1. Install [Pixi](https://pixi.sh/latest/installation/). The project requires Node.js >=24; Pixi provides a locked Node.js 24.x toolchain, and npm manages JavaScript dependencies.
2. Install [Git LFS](https://git-lfs.com/) and run `git lfs install`. Clone with `git clone --recurse-submodules`, then enter the repository root. For an existing clone, run `git submodule update --init --recursive` and `git -C vendor/phy-engine-web lfs pull` before building. The editor's prebuilt WASM and model binaries are stored in LFS; a source-only checkout cannot run it.
3. [Optional] If you need a faster npm registry, configure it with `pixi run npm config set registry <registry-url>`. For example, use `https://registry.npmmirror.com` in China.
4. Run `pixi run --locked install`. This provisions the toolchain from `pixi.lock` and installs JavaScript dependencies with `npm ci`.

### start coding

Run `pixi run dev` to start the dev server. This will automatically apply your notifications to the browser, and you can also preview the current version on your smartphone or other devices. If you want to add API-related features, please read the [API Interface Documentation](./src/services/api/readme.md).

The dev server now uses `http://localhost:48080` for both `pixi run dev` and `pixi run electron-dev`. Vite, Playwright, and CI share the port from `config.devPort` in `package.json`; change it there to keep them aligned. If the port is occupied, startup fails instead of selecting another port.

**If you are using agents**, read [AGENTS.md](./AGENTS.md) and follow its links as needed for your task.


## Build as Electron App

This project can be packaged as a desktop application using [Electron](https://www.electronjs.org/).

### Prerequisites

Run `pixi run install` to install all dependencies, including `vite-plugin-electron`, using the Pixi-managed Node.js and npm.

### Development (with hot reload)

```bash
pixi run electron-dev
```

This runs `vite --mode electron` with the electron plugin active — it starts the Vite dev server for the renderer, builds main/preload, and launches the Electron window with hot reload.

### Production Build

```bash
pixi run electron-build
```

This runs `vite build --mode electron` to build renderer + main + preload, then `electron-builder` to package the app. The output is placed under `dist_electron/`:

| Output | Description |
|--------|-------------|
| `dist_electron/win-unpacked/` | Portable unpacked application |
| `dist_electron/Physics Lab Web Setup *.exe` | NSIS installer for Windows |

### Preview production build

```bash
pixi run electron-preview
```

### Configuration

- `electron/main/index.ts` — Electron main process (window creation, IPC handlers)
- `electron/preload/index.ts` — Preload script (context bridge to expose Node.js APIs)
- `vite.config.ts` — Standard Vite config with `vite-plugin-electron` (active in `--mode electron`)
- `electron-builder.yml` — electron-builder packaging settings (installer type, icons)

> **Note:** In Electron mode, the PWA service worker is automatically skipped. All Web APIs (API calls, OSS resources) work the same as in the browser.
### start a pull request

Run `pixi run lint`, `pixi run test-toolchain`, and `pixi run build` to check ESLint and i18n, verify build toolchain compatibility, and type-check with `tsc` and build the application. Then open a pull request for review. Changes merged into `main` are automatically deployed to production.

Use `pixi run eslint-fix` for automatic ESLint fixes and `pixi run format` for Prettier formatting. Other npm scripts can be run with `pixi run npm run <script>`.

Playwright CI installs the Pixi environment with `--locked` and runs `pixi run --locked test-toolchain` to validate the committed toolchain and lockfile.

### Configure OpenCode review and Auto Fix

In **Settings → Secrets and variables → Actions**, configure up to three independent API endpoints. Replace `N` with `1`, `2` or `3`:

| Setting | Where | Value |
|---|---|---|
| `OPENCODE_BASE_URL_N` | Repository secret or variable (secret wins) | HTTPS API root, e.g. `https://api.example.com/v1`, without `/chat/completions` or `/responses` |
| `OPENCODE_API_KEY_N` | Repository secret | API key, without `Bearer ` |
| `OPENCODE_MODEL_N` | Repository variable, optional | Provider's exact model ID, e.g. `vendor/model`. If omitted, the first ID from `GET <base>/models` is used. Set this explicitly if discovery is unavailable or the first model cannot use tools. |
| `OPENCODE_API_MODE_N` | Repository variable, optional | `chat` for OpenAI Chat Completions, `responses` for OpenAI Responses, or `gemini` for native Gemini. Defaults to `chat` except for roots ending in `/v1beta`, which default to `gemini`. |

Choose the protocol for each endpoint, not by model name. Include the API version in the root (typically `/v1` for OpenAI or `/v1beta` for Gemini). Explicit mode settings take precedence. The runner never appends another version or tries other protocols after a rejection. Gemini uses the `x-goog-api-key` header and a model ID such as `gemini-example`, not a full generation URL.

For example, for a pirten group using `openai-responses`, set `OPENCODE_API_MODE_2=responses` if it is group 2. The endpoint must accept HTTPS POST requests from GitHub Actions; a working WebSocket client alone does not establish that. Check the group and upstream HTTP status in workflow warnings on failure. Response bodies are not logged.

Every complete URL/key pair runs in numeric order, even after a successful pass. Missing pairs are skipped. Without any pairs, both workflows succeed silently without installing OpenCode, commenting or opening a PR. There is no built-in model fallback. Use only trusted endpoints: each receives project context and can incur usage charges.

Both agents are prompted to batch independent tools and finish without asking questions. Results identify each group's model using the API response, or explicitly label the requested ID if the endpoint does not report one.

- **Review:** opening or updating a same-repository PR produces one comment with the successful reviews. Each pass targets 100 turns or fewer. Forks are skipped. If all configured passes fail, the check fails without a comment.
- **Auto Fix:** applying the `autofix` label to an issue runs the same sequence on one working tree. Subsequent passes refine the existing changes. Agents are asked to leave browser tests to CI. Only label issues you have reviewed: the coding agent can execute commands. A failed group's partial edits are discarded and the next configured group runs from the last successful state; if at least one group succeeds and there are changes, the workflow opens one PR and comments on the issue with its link and the model list. If every configured group fails, no PR is opened. The repository must allow GitHub Actions to create PRs.

## Project structure & interfaces

- `public/`: **Add pictures and icons here**, DO NOT import them in code using relative paths.If you add a new page, please remember to add the route in `src/router/index.ts`.
- Circuit editing: `vendor/phy-engine-web` is pinned to a Phy-Engine-Web commit. `npm run build:circuit-editor` builds its Web/WASM editor into the ignored `public/circuit-editor/` runtime. The `/lab` route embeds it same-origin; community API requests cross a typed `postMessage` bridge and are executed by this portal's `getData` service. Because the editor shares the portal origin, it is trusted code with access to portal origin storage; the bridge allowlist is a protocol restriction, not a security sandbox. Keep the pinned editor source reviewed and trusted. See [editor update PRs](./docs/Editor-Sync.md) for the automated pin, review and recovery process. After updating the submodule pointer, run `npm run build`.
- `src/views`: Pages, each page corresponds to a route.
- `src/components/popup`: Donnot import these components in other components, use funtions from @services/pupup instead.These components are seperate from the root vue instance.
- Each interface contains readme firls on `src/services/*`: We have frtch richtext-render popup-compoments storage errorlogger and evebt-emitter interface.
- **DONNOT derectly import static files with its path**, use `getPath` function from @services/utils instead
- We use i18n , so donnot use hardcoded strings in components
- It is highly recommended to make this configurable variables set in `services/congig`
- We use pl-server main from @maizi20 for ts checks, But it May not always be accurate see more informations at api interface docks

## Aknowledgement

- pl-server-main: https://github.com/maizi20/pl-serve-type
- pltxt2htm: https://github.com/SekaiArendelle/pltxt2htm
- fingerprintjs, date-fns, highlight.js, katex, md-editor-v3, mermaid, naive-ui, vue3, vue-i18n, vue-router, workbox
- @cloudflare/workers-types, @faker-js/faker, @playwright/test, @types/node, @typescript-eslint/eslint-plugin, @typescript-eslint/parser, @vitejs/plugin-vue-jsx, @vue/tsconfig, electron, electron-builder, eslint, prettier, typescript, vite, vite-plugin-electron, vite-plugin-pwa

