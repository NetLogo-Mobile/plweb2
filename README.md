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

### set up an enviroment

1. Install [Node.js](https://nodejs.org/) (v22).We recommend you install [nvm](https://github.com/nvm-sh/nvm) (Node Version Manager) and run `nvm install 22`.
2. [Optional] Install [nrm](https://github.com/Pana/nrm) (NPM Registry Manager) and run `nrm use taobao`.This will speed up the installation if you are in China.
3. Clone the repository and run `npm install` to install dependencies. You can ignore all warnings.

### start coding

Before you modify the code youd better run `npm run dev` to start the dev server.This will automatically apply your notifications to the browser.And you can also preview the current version on your smart phone or other devices.Most importantly, if you want to add some features related to the API,please read the [API Interface Documentation](./src/services//api/readme.md).

The dev server now uses `http://localhost:48080` for both `npm run dev` and `npm run electron:dev`. Vite, Playwright, and CI share the port from `config.devPort` in `package.json`; change it there to keep them aligned. If the port is occupied, startup fails instead of selecting another port.

**If you are using agents**, please install skills using `npx skills update`.And read AGENTS.md in docs.


## Build as Electron App

This project can be packaged as a desktop application using [Electron](https://www.electronjs.org/).

### Prerequisites

Run `npm install` to install all dependencies, including `vite-plugin-electron`.

### Development (with hot reload)

```bash
npm run electron:dev
```

This runs `vite --mode electron` with the electron plugin active — it starts the Vite dev server for the renderer, builds main/preload, and launches the Electron window with hot reload.

### Production Build

```bash
npm run electron:build
```

This runs `vite build --mode electron` to build renderer + main + preload, then `electron-builder` to package the app. The output is placed under `dist_electron/`:

| Output | Description |
|--------|-------------|
| `dist_electron/win-unpacked/` | Portable unpacked application |
| `dist_electron/Physics Lab Web Setup *.exe` | NSIS installer for Windows |

### Preview production build

```bash
npm run electron:preview
```

### Configuration

- `electron/main/index.ts` — Electron main process (window creation, IPC handlers)
- `electron/preload/index.ts` — Preload script (context bridge to expose Node.js APIs)
- `vite.config.ts` — Standard Vite config with `vite-plugin-electron` (active in `--mode electron`)
- `electron-builder.yml` — electron-builder packaging settings (installer type, icons)

> **Note:** In Electron mode, the PWA service worker is automatically skipped. All Web APIs (API calls, OSS resources) work the same as in the browser.
### start a pull request

Run `npm run eslint` to check ESLint and translation keys, and `npm run format` to format the code. Run `npm run build` to check TypeScript/TSX with `tsc` and build the application. After that you can start a pull request.

## Project structure & interfaces

- `public/`: **Add pictures and icons here**, DO NOT import them in code using relative paths.If you add a new page, please remember to add the route in `src/router/index.ts`.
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

