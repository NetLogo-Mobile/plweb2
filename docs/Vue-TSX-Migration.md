# Vue TSX 迁移现状与后续规划

记录日期：2026-12-03（Asia/Shanghai）。迁移代码更新至：`9cb7443`，分支：`arendelle-vue-tsx`。

本文结合先前迁移会话、子任务记录、当前 Git 状态及本次会话中重新运行的检查整理，供后续接手迁移使用。所有进度和审计数字均为上述日期的快照；后续完成一个批次后应更新本文。

## 1. 迁移目标与执行约定

原始目标是尽可能将项目的 Vue SFC 迁移为 Vue TSX，保留 Vue 3、Composition API 和现有服务层。允许在迁移时修复发现的 bug、改善实现，并精简不必要的 npm 依赖、应用兼容的安全升级。

沿用原请求的工作方式：将迁移拆成范围明确的小任务，尽量由实现子任务与独立 review 子任务协作完成，每完成一个可验证的小部分就单独提交。后文中的阶段用于安排依赖顺序，一个阶段可以包含多个小提交。

当前已经采用的实现形式是 `defineComponent` + TSX 渲染函数 + CSS Modules。本文件记录当前状态和未来任务，新增文档本身没有推进应用代码迁移。

## 2. 当前结论

- 项目中的 37 个 SFC 已全部迁移为 TSX 并提交：23 个组件、1 个布局、12 个页面及 App 应用根组件；P7、P8 页面和 P9 App 均按小批次完成。
- `src/` 下已无 `.vue` 文件；Vite SFC 插件、Vue SFC ESLint 规则及 `.vue` 类型声明已移除。
- P9 代码通过生产构建、lib 类型检查、全量 ESLint、i18n 和工具链测试；严格 app 类型检查仍有 KaTeX、i18n、API／服务层诊断，没有 App TSX 诊断。
- P9 入口迁移完成；浏览器主要流程仍待有可用 Chromium 的环境验收，Electron 安装包阶段因网络连接超时未完成。
- 迁移早期会话曾因超时、会话轮数上限及压缩失败中断；之后已按文档和 Git 历史完成剩余迁移。

### 2.1 Git 快照

| 项目             | 状态                                                               |
| ---------------- | ------------------------------------------------------------------ |
| 当前分支         | `arendelle-vue-tsx`                                                |
| 迁移代码快照     | `9cb7443`                                                          |
| 远端跟踪分支     | `origin/arendelle-vue-tsx` 为 `56575ba`；代码快照领先 1 个提交    |
| main 基线        | 本地 `main`、`origin/main` 均为 `d6b1b0d`                          |
| 相对 main 的提交 | 43 个（`9cb7443` 代码快照）                                        |
| 工作区快照       | P9 代码已提交；本文进度更新单独记录                               |

以上为 `9cb7443` 代码提交后的 Git 快照；本文进度更新作为独立文档提交，后续接手时应重新检查分支引用。

### 2.2 已提交批次

| 提交      | 内容                                                                                                    | review 与修正                                                                                     |
| --------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `7efe656` | 增加 `@vitejs/plugin-vue-jsx`；注册 `vueJsx()`；显式设置 app 的 JSX 选项；让 ESLint、格式化脚本覆盖 TSX | 经过独立 review；修复 ESLint 原先未匹配 `.tsx` 的问题；lockfile 变化核对为 JSX 插件依赖图内的变化 |
| `3a7172e` | `CookieNotice`、`NotFound` 迁移为 TSX；更新 App 与路由引用；CookieNotice 样式拆为 CSS Module            | 经过独立 review                                                                                   |
| `e2d0575` | `Tag`、`TagLarger` 迁移为 TSX 和 CSS Modules；更新调用方                                                | 经过独立 review；将标签名、目标链接改为计算属性，修复 props 或语言变化后结果可能过期的问题        |
| `cc0d85b` | `Footer` 迁移为 TSX 和 CSS Module；更新四个页面的引用                                                   | 经过独立 review；修复 CSS 选择器优先级变化导致通知图标上边距异常的回归                            |
| `d0884b4` | ActionSheet 迁移为 TSX 和 CSS Module；更新独立挂载服务                                                  | 经过两轮独立 review；补充原生键盘按钮、焦点管理、Tab 循环、Escape 关闭和异常时清理                |
| `9d75cd6` | ApiErrorDialog 迁移为 TSX 和 CSS Module；更新重试服务与 popup README                                    | 经过两轮独立 review；增加 dialog 标题关联、修复无 retry 时不关闭及 retry 结果判定                 |
| `f95337c` | `BiLayout` 迁移为 TSX 和 CSS Module；更新 Profile 与 ExperimentSummary 引用                             | 独立 review 通过；保留页面全局 CSS，并核对横屏滚动容器样式                                        |
| `cbea309` | `infiniteScroll` 迁移为 TSX 和 CSS Module；更新四个列表调用方                                           | 独立 review 通过；保留 IntersectionObserver 生命周期、`reset` 暴露方法及全局滚动容器样式钩子      |
| `1145205` | `Header` 与 `CommentComposer` 迁移为 TSX 和 CSS Modules；更新调用方                                     | 两项均经独立 review；因共用 `Comments.vue` 集成引用而同批提交                                     |
| `aa5057a` | 好友 `item` 迁移为 TSX 和 CSS Module                                                                     | 独立 review 通过                                                                                   |
| `e7fd58a` | 项目 `item` 迁移为 TSX 和 CSS Module                                                                     | 独立 review 通过                                                                                   |
| `17f3dc1` | 项目 `brief` 迁移为 TSX 和 CSS Module                                                                    | 独立 review 通过                                                                                   |
| `f957d1c` | 项目 `detailed` 迁移为 TSX 和 CSS Module                                                                 | 独立 review 通过                                                                                   |
| `d024f63` | `MessageItem` 迁移为 TSX 和 CSS Module；更新 `MessageList` 引用                                         | 独立 review 通过；事件、头像响应性和 CSS Modules 选择器核对无显著问题                              |
| `eb30da1` | `NotificationItem` 迁移为 TSX 和 CSS Module；更新 `NotificationList` 引用                               | 独立 review 通过；通知路由、富文本、头像布局和重复 ID 替换均核对无显著问题                          |
| `ccd160f` | 项目 `wortList` 迁移为 TSX；更新 `WorkList` 引用                                                        | 独立 review 通过；保留响应式查询、分页、错误重试和 `NGrid` 列表布局                                 |
| `54d169c` | 好友 `list` 迁移为 TSX；更新 `Friends` 引用                                                             | 独立 review 通过；保留关系查询、分页、错误记录、懒加载和列数参数                                   |
| `a4b2c48` | `MessageList` 迁移为 TSX；更新 Comments、ExperimentSummary 和 Profile 引用                              | 独立 review 通过；保留删除回滚、游标分页、新评论前置及登录行为                                      |
| `9a8ce31` | `NotificationList` 迁移为 TSX；更新 `Notifications` 引用                                                | 独立 review 通过；保留模板填充、语言选择、分页及错误重试                                            |
| `9e9409d` | `Block`、`TopicBlock` 迁移为 TSX 和 CSS Modules；更新首页及 BlackHole 引用                              | 独立 review 通过；核对响应式项目数、封面回退、路由及点击冒泡行为                                    |
| `7d4a590` | `loginModel` 迁移为 TSX 和 CSS Module；更新独立挂载服务引用                                             | 独立 review 通过；保留 i18n、Naive UI tabs／input、登录结果处理及关闭清理                          |
| `3cee217` | `userProfileDialog` 迁移为 TSX 和 CSS Module；更新独立挂载服务引用                                      | 独立 review 通过；保留用户卡片、关注交互和长按复制；修正关闭弹窗后遗漏关注事件日志的问题              |
| `e11b431` | `About` 页面迁移为 TSX 和 CSS Module；更新路由引用                                                     | 独立 review 通过；保留动画时序、DOM 节点移动和全局样式                                              |
| `cec1614` | `Settings` 页面迁移为 TSX 和 CSS Module；更新路由引用                                                  | 独立 review 通过；保留共享配置、持久化、选项回调及控件行为                                          |
| `9ab147d` | `BlackHole` 页面迁移为 TSX 和 CSS Module；更新路由引用                                                | 独立 review 通过；保留请求／重试、全局布局样式及激活日志                                            |
| `3cf31de` | `WorkList` 页面迁移为 TSX 和 CSS Module；更新路由引用                                                 | 独立 review 通过；保留筛选标题、响应式布局及路由配置重建行为                                        |
| `aa61d55` | `Friends` 页面迁移为 TSX 和 CSS Module；更新路由引用                                                  | 独立 review 通过；保留六个懒加载标签页、关系类型和激活时登录检查                                    |
| `22f07e3` | `Notifications` 页面迁移为 TSX 和 CSS Module；更新路由引用                                            | 独立 review 通过；保留分类 ID、未读状态和登录检查顺序                                               |
| `d48c019` | `Comments` 页面迁移为 TSX 和 CSS Module；更新路由引用                                                 | 独立 review 通过；保留标题解析、回复预填、评论提交及列表刷新                                        |
| `0d9b89c` | `Home` 页面迁移为 TSX 和 CSS Module；更新路由引用                                                    | 独立 review 通过；保留认证与首页数据并行加载、事件监听和区块渲染                                    |
| `dec5806` | `Profile` 页面迁移为 TSX 和 CSS Module；更新路由引用                                                 | 独立 review 通过；保留个人页请求顺序、头像处理、操作菜单、评论和 BiLayout 插槽                      |
| `7a8d21a` | `ExperimentSummary` 页面迁移为 TSX 和 CSS Module；更新路由引用                                        | 独立 review 通过；保留富文本指令、封面操作、权限、导航和评论；修正 CSS Module 类绑定                |
| `af84d7c` | `Editor` 页面迁移为 TSX 和 CSS Module；更新路由引用                                                  | 独立 review 通过；保留编辑器、预览、加载分页、选择与发布流程                                        |
| `daf5a9d` | 为 `Editor` 的分类作品数组及首项访问增加严格类型安全保护                                              | 独立复核通过；默认空数组和非空首项选择行为保持一致                                                   |
| `9cb7443` | `App` 迁移为 TSX；更新入口；删除 Vue SFC 插件、lint 规则、类型声明及剩余 `.vue` 配置                 | 核对 `RouterView`、`KeepAlive`、完整路径 key、CookieNotice、全局点击委托和根样式；生产构建通过       |

`a4b2c48` 同时更新了共享调用方 `Profile.vue` 中 `Block` 的 TSX 导入；对应组件实现在 `9e9409d` 中提交。

`bb5256b`（`chore: prune lockfile metadata`）是迁移开始前的独立提交，不计入 TSX 迁移成果。

### 2.3 Playwright 测试端口调整

- `scripts/tests/playwright.config.ts` 将测试专用 webServer 和 `baseURL` 设为 `http://127.0.0.1:48080`；启动命令显式传入 `--host 127.0.0.1 --port 48080 --strictPort`。普通 `npm run dev` 配置未修改。
- 原端口 5173 位于本机 Windows TCP 排除范围 `5141–5240`，绑定时返回 `EACCES`。检查时 48080 不在排除范围内、没有监听进程，且 loopback 和全接口绑定均成功。
- Playwright webServer 使用新端口已成功启动；运行 `error-handling.spec.ts` 的 8 项 Chromium 用例均因缺少匹配版本的 Chromium 可执行文件，在启动浏览器阶段失败，未进入用例逻辑。安装 Playwright Chromium 后需重跑。

## 3. 文件迁移清单

初始共有 37 个 Vue SFC：23 个组件、12 个页面、App 和 BiLayout。当前磁盘上为 37 个 TSX，没有 Vue SFC。

| 统计口径     | 数量    | 文件数量占比 |
| ------------ | ------- | ------------ |
| 已提交的迁移 | 37 / 37 | 100%         |
| 尚未迁移     | 0 / 37  | 0%           |

这些比例只表示文件数量，不用于估算迁移所需工时。

### 3.1 已转换的 37 个文件

| 目录                    | TSX 文件                                                                                                                | 状态   |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------- | ------ |
| `src/components/utils/`    | `CookieNotice.tsx`、`Tag.tsx`、`TagLarger.tsx`、`Footer.tsx`、`Header.tsx`、`infiniteScroll.tsx`、`CommentComposer.tsx` | 已提交 |
| `src/components/popup/`    | `actionSheet.tsx`、`ApiErrorDialog.tsx`、`loginModel.tsx`、`userProfileDialog.tsx`                                        | 已提交 |
| `src/components/friends/`  | `item.tsx`、`list.tsx`                                                                                                   | 已提交 |
| `src/components/messages/` | `MessageItem.tsx`、`MessageList.tsx`、`NotificationItem.tsx`、`NotificationList.tsx`                                     | 已提交 |
| `src/components/projects/` | `brief.tsx`、`detailed.tsx`、`item.tsx`、`wortList.tsx`                                                                   | 已提交 |
| `src/components/blocks/`   | `Block.tsx`、`TopicBlock.tsx`                                                                                            | 已提交 |
| `src/layout/`              | `BiLayout.tsx`                                                                                                           | 已提交 |
| `src/views/`               | `About.tsx`、`BlackHole.tsx`、`Comments.tsx`、`Editor.tsx`、`ExperimentSummary.tsx`、`Friends.tsx`、`Home.tsx`、`Notifications.tsx`、`NotFound.tsx`、`Profile.tsx`、`Settings.tsx`、`WorkList.tsx` | 已提交 |
| `src/`                     | `App.tsx`                                                                                                                 | 已提交 |

### 3.2 剩余文件

没有剩余 Vue SFC。Vite、ESLint、TypeScript、格式化脚本和入口引用中针对 `.vue` 的配置均已清理。

## 4. 当前验证基线

以下为 P9 代码（`9cb7443`）的最新检查结果：

| 检查命令 | 结果 | 说明 |
| --- | --- | --- |
| `npm run build` | 通过 | 包括 TSX 类型构建、Vite 生产构建及 PWA service worker 构建 |
| `npm exec -- vue-tsc --noEmit --pretty false -p tsconfig.lib.json` | 通过 | 源码 lib 类型检查通过 |
| `npm exec -- vue-tsc --noEmit --pretty false -p tsconfig.app.json` | 失败 | 现存诊断位于 KaTeX、i18n、API／服务层；`App.tsx` 无诊断 |
| `npm run eslint` | 通过 | 0 错误、14 个警告；i18n 键检查通过 |
| App 定向 ESLint 和 Prettier | 通过 | App TSX／CSS Module 格式通过，定向 lint 无错误 |
| `npm run test:toolchain` | 通过 | 2 项工具链测试通过 |
| `npm run electron:build` | 部分通过 | 渲染器、Electron main/preload 及 PWA 构建成功；electron-builder 下载阶段因 `ETIMEDOUT` 失败 |
| Profile Playwright 用例 | 未能启动浏览器 | 9 项用例因缺少匹配的 Chromium 可执行文件未进入用例逻辑（P8 记录） |
| `npm ls @vitejs/plugin-vue eslint-plugin-vue vue-eslint-parser --depth=0` | 通过 | 无 Vue SFC 构建／lint 依赖残留 |
| `git diff --check` | 通过 | P9 代码提交前检查无空白错误 |

以下 Playwright 历史记录基于 P3 迁移提交 `f95337c`、`cbea309`、`1145205` 后的代码。P9 收尾时已重跑全量 ESLint、工具链测试、生产构建和 lib 类型检查，结果见上表；下表保留其余历史检查结果：

| 检查命令                                                                                                            | 结果         | 说明                                                                                                   |
| ------------------------------------------------------------------------------------------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------ |
| `npm run build`                                                                                                     | 通过         | 完成 `vue-tsc --build --force`、Vite 生产构建和 PWA service worker 构建                                |
| `npm exec -- vue-tsc --noEmit --pretty false -p tsconfig.lib.json`                                                  | 通过         | 覆盖当时源代码中的 Vue 和 TSX 文件                                                                     |
| `npm run eslint`                                                                                                    | 通过         | 0 错误、17 个已有警告；随后 i18n 键与翻译检查通过                                                      |
| `npm run test:toolchain`                                                                                            | 通过         | 2 项：Workbox 资源收集与忽略规则、Electron 打包文件匹配                                                |
| `npm exec -- vue-tsc --noEmit --pretty false -p tsconfig.app.json`                                                  | 失败         | 当时错误集中在 KaTeX、Vue 页面和服务代码；本次没有 `.tsx` 文件诊断                                      |
| `git diff --check`                                                                                                  | 通过         | 检查了已跟踪文件的未提交 diff                                                                          |
| `npm exec -- playwright test --config scripts/tests/playwright.config.ts error-handling.spec.ts --project=chromium` | 浏览器未启动 | webServer 在 `127.0.0.1:48080` 成功启动；8 项测试因缺少 Playwright Chromium 可执行文件而未进入用例逻辑 |
| CommentComposer 定向 Playwright（Edge）交互检查                                                                     | 通过         | 检查提交／IME、响应式样式和聚焦后的滚动定位                                                            |
| Electron 完整打包与启动                                                                                             | 本次未执行   | 文件匹配测试不能代表完整桌面包已验收                                                                   |

### 4.1 类型检查的两个口径

根 `tsconfig.json` 引用 `tsconfig.lib.json`、`tsconfig.node.json` 和 `tsconfig.tests.json`，没有引用 `tsconfig.app.json`。lib 配置通过 `@vue/tsconfig` 继承了 Vue JSX 选项，但关闭了部分严格检查，包括隐式 `any` 和空值检查。

因此，生产构建成功并不表示更严格的 app 配置已经通过。历史记录中也已有相同类别的严格检查问题，包括：

- KaTeX auto-render 源码的数组索引、节点可能为空问题。
- 当时的 `loginModel.vue`、`wortList.vue`、`Editor.vue`、`ExperimentSummary.vue`、`Home.vue`、`Profile.vue` 检查中的空值和可选字段问题；前两个组件现已迁移为 TSX。
- i18n、上游类型、API 请求头、编辑器服务、WASM 模块声明和工具函数的类型问题。

后续应记录并逐步消除这些问题。迁移批次至少保证构建使用的检查通过，同时核对严格检查中本批次涉及文件的诊断，避免引入新的类型错误。

### 4.2 其他已有提示

P9 收尾全量 ESLint 有 14 个警告，主要涉及复杂度、函数长度和回调嵌套。构建仍有大体积 chunk、WASM 依赖中 Node 模块的浏览器兼容提示，以及 PWA 使用的构建选项弃用提示。这些均未阻止本次构建，后续优化应按具体问题独立安排。

## 5. 依赖治理现状

项目保留 JSX 插件及其运行依赖；P9 迁移中已删除不再使用的 Vue SFC 插件和 SFC lint 工具。P2 所列的其他依赖精简与安全修复尚未实施。历史审计曾报告完整依赖树有 10 个受影响条目，本次重新审计结果如下：

| 命令                   | 当前结果                        |
| ---------------------- | ------------------------------- |
| `npm audit --omit=dev` | 5 个受影响条目：4 高危、1 中危  |
| `npm audit`            | 12 个受影响条目：7 高危、5 中危 |

生产审计涉及 `vue-i18n`、`@intlify/core-base`、`@intlify/shared`、`@intlify/message-compiler` 和传递依赖 `uuid`。完整依赖树还涉及 `@humanfs/node`、`@xmldom/xmldom`、`ajv`、`brace-expansion`、`fast-uri`、`tar` 和 `terser`。这些数字按 npm 报告的受影响包条目统计，不等同于相互独立的漏洞数量；审计结果会随公告更新。

npm 对本次所有条目均报告有可用修复。后续优先应用兼容升级，检查 lockfile 变化及传递依赖约束，再复跑构建、工具链测试和审计。确有必要的重大版本升级单独处理。

另一个已确认的整理点是：`naive-ui` 仍位于 `devDependencies`，但实际在页面和弹窗中以组件形式使用。后续应核对依赖归类。其他包的删除应先核对源码、脚本、Vite、PWA 和 Electron 配置中的用途。

## 6. 后续执行规划

### P0：恢复任务边界（已完成）

- [x] 重新检查 Git 状态、HEAD、远端跟踪引用和本文进度，确认接手期间是否有新改动。
- [x] 阅读两个弹窗的新文件、旧文件及服务入口，确认转换范围。
- [x] 将原中断任务的关键要求及后续清单整理到本文；历史日志中的 `running` 是过期状态，两个原子任务已超时退出。

### P1：优先收尾两个弹窗（已完成）

ActionSheet 和 ApiErrorDialog 已分别作为小批次完成独立 review、验证和提交。具体提交为 `d0884b4` 和 `9d75cd6`。

| 批次           | 重点验收                                                                                                                                                  |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ActionSheet    | 独立 `createApp` 挂载；选项文字和颜色；点击选项的回调与关闭顺序；点击遮罩关闭；面板阻止冒泡；键盘按钮、焦点循环、Escape 关闭及回焦；卸载和容器清理        |
| ApiErrorDialog | ref 标题／正文实时更新；重复报错复用单例；重试时 loading 和按钮禁用；Status／void retry 成功判定、失败反馈；取消／遮罩关闭；i18n 注入；卸载及单例状态清理 |

已更新 `src/services/popup/readme.md` 中两个 TSX 组件路径。ActionSheet 回调若抛错仍会关闭并清理；ApiErrorDialog 无重试回调时确认按钮会关闭，异步重试返回过期结果时不会覆盖已经关闭或更新的弹窗。

### P2：依赖安全修复与类型问题整理

- [ ] 优先修复生产依赖审计条目，再处理开发和打包链条目；记录升级前后的审计结果。
- [ ] 核对 `naive-ui` 等依赖归类，调查可删除依赖，并以独立小提交落实有证据的精简。
- [ ] 对候选依赖逐项核对 package scripts、源码、Vite/Electron 配置和 CI 后再决定：`prettier` 的依赖归类、`autoprefixer`、直接依赖 `playwright`、`vite-plugin-electron-renderer` 及可能冗余的 Rollup 平台包。它们只是历史审计提出的检查点，尚未确认可删除。
- [ ] 核对 CI 是否缺少 PR 构建门禁，并检查 README 中可能过时的 lint 命令。
- [ ] 保留严格 app 检查的问题清单，区分第三方源码兼容问题与应用自身类型问题。
- [ ] 与后续组件迁移相邻的应用类型问题，在对应批次修复；配置或第三方兼容调整单独 review。

### P3–P9：按依赖关系推进 SFC 迁移

P3 公共组件与布局、P4 展示项与卡片、P5 列表与内容区块、P6 独立弹窗、P7 基础／列表页面、P8 核心业务页面和 P9 应用入口均已完成。P7、P8 按页面分别 review 和提交；P9 完成 App TSX 迁移及 SFC 工具链清理。

| 阶段                        | 范围                                                                                          | 重点                                                                                                                                         |
| --------------------------- | --------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| P3 公共组件与布局（已完成） | `Header`、`BiLayout`、`infiniteScroll`、`CommentComposer`                                     | 已保留插槽、响应式布局、滚动加载、输入／IME 事件、焦点行为及外部 `BiLayout.css` 集成                                                         |
| P4 展示项与卡片（已完成）   | projects 的 `brief`、`detailed`、`item`；friends 的 `item`；`MessageItem`、`NotificationItem` | 独立 review 通过；核对 props 响应性、导航、事件冒泡、图片路径、富文本指令和 i18n                                                            |
| P5 列表与内容区块（已完成） | `wortList`、friends 的 `list`、`MessageList`、`NotificationList`、`Block`、`TopicBlock`       | 各子任务均经独立 review 通过；复用无限滚动并保留分页、错误反馈、路由和点击行为                                                               |
| P6 其他独立弹窗（已完成）   | `loginModel`、`userProfileDialog`                                                             | 独立 review 通过；保留 i18n 插件注入、Naive UI 插槽和双向绑定、登录反馈、用户卡片交互及卸载清理                                            |
| P7 基础页面与列表页面（已完成） | `About`、`Settings`、`BlackHole`、`Friends`、`Notifications`、`WorkList`、`Comments`        | 七个页面分别独立 review 和提交；验证路由、激活逻辑、分页、设置持久化和标签页行为                                                             |
| P8 核心业务页面（已完成）      | `Home`、`Profile`、`ExperimentSummary`、`Editor`                                              | 四个页面分别独立 review 和提交；核对登录、个人资料、富文本、评论、封面上传、编辑／发布及严格类型问题                                          |
| P9 应用入口与清理（已完成） | `App`、`src/main.ts` 的入口引用及剩余配置                                                     | `RouterView` 插槽、`KeepAlive`、`route.fullPath` key、用户卡片点击委托、全局样式和挂载流程；移除 SFC 插件、lint 规则和声明文件 |

P7–P9 范围原先覆盖剩余的 11 个页面和 App，目前全部完成。当前源码不再包含 Vue SFC，相关 Vite、ESLint、TypeScript、package scripts 和模块声明均已清理。

迁移相关组件时还要保留这些具体行为：`CommentComposer` 的 IME 输入、更新事件和焦点控制；`infiniteScroll` 的 `IntersectionObserver` 生命周期及暴露的重置方法；CSS Modules 转换时核对全局选择器、跨组件样式和测试选择器。列表迁移需保留分页重试和重复加载锁定。

### P10：集成验收与文档同步

- [ ] 在可用 Chromium 的环境中完成首页、导航、个人页、作品详情、评论、好友、通知、设置、编辑器和独立弹窗的主要流程回归。当前检查环境缺少匹配的 Playwright Chromium。
- [x] 复跑生产构建、ESLint、i18n、工具链测试及两个口径的类型检查，并记录严格检查仍未解决的问题。
- [ ] PWA 构建通过；Electron 渲染器、main 和 preload 构建通过，但 electron-builder 取包阶段因网络 `ETIMEDOUT` 失败，需在网络可用时重试。
- [x] 复查源码 SFC、组件导入、动态路由和 SFC 配置；更新组件数量、提交和验收状态。
- [x] 更新 `docs/AGENTS.md` 的 TSX、App 入口、布局和新增页面约定；README 与服务说明中没有需要同步的 SFC 实现说明。
- [ ] 同步可用的项目技能说明。

`skills-lock.json` 记录了 `plweb-skill`、代码 review 和 Vue 相关技能，但工作区和当前会话技能目录均没有相应的 `SKILL.md`。技能安装位置及更新入口尚待恢复和核实；请使用者提供或恢复对应技能文件后再同步。

## 7. 实现、review 与验收方法

### 7.1 批次协作和提交边界

1. 为实现任务明确组件、样式和允许修改的调用方，说明验收场景。
2. 并行任务分配互不重叠的文件；路由、入口、package.json、lockfile 和共享配置由单一任务协调修改。
3. 实现完成后交给另一 review 任务，检查行为、Vue 响应性、事件、生命周期、插槽、样式与类型；修复后复核实质性问题。
4. 运行与本批次有关的检查；每个组件批次应通过类型检查、lint、构建，并完成相关交互验收。依赖批次增加工具链测试和审计。
5. 提交前检查 `git status`、diff 和近期提交，只暂存本批次文件；记录提交、review 结论和验证结果。
6. 更新本文及任务清单，留下下一步可以直接执行的明确范围。

### 7.2 Vue TSX review 重点

- 渲染函数中正确访问 ref；由 props 或 locale 派生的值保持响应性。
- 把模板事件修饰符转换为等价的 TSX 处理；检查冒泡、默认行为、异步重复触发和关闭顺序。
- 正确转换 Naive UI 的具名插槽、双向绑定及 `onUpdate:*` 事件。
- 核对富文本指令、组件 ref、暴露方法及异步加载后的更新。
- 为事件订阅、滚动处理和其他资源提供匹配的生命周期清理，并考虑 `KeepAlive` 的激活／停用。
- 从 scoped CSS 转为 CSS Modules 时，核对选择器优先级、外部样式引用、全局路由类和跨组件样式。
- 独立弹窗继续核对插件安装、DOM 容器清理和单例状态；API 调用继续走现有 `getData` 服务。
- 静态资源继续使用 `getPath`，界面文案继续接入现有 i18n。

### 7.3 常用验证命令

从仓库根目录执行，按批次选取：

```powershell
git status --short --branch
git diff --check
npm exec -- vue-tsc --noEmit --pretty false -p tsconfig.lib.json
npm run eslint
npm run build
npm run test:toolchain
npm exec -- vue-tsc --noEmit --pretty false -p tsconfig.app.json
npm audit --omit=dev
npm audit
```

严格 app 检查当前预期会报告第 4 节的已有问题；审计命令发现漏洞时会返回非零状态。每次执行后记录实际结果。

现有 Playwright 配置位于 `scripts/tests/playwright.config.ts`，可针对相关页面选择 spec，例如：

```powershell
npm exec -- playwright test --config scripts/tests/playwright.config.ts navigation.spec.ts --project=chromium
```

E2E 配置位于 `scripts/tests/playwright.config.ts`，测试专用 Vite server 使用 `127.0.0.1:48080` 和 `--strictPort`；普通开发服务器配置保持不变。原端口 5173 位于 Windows 当前 TCP 排除范围 `5141–5240`，导致绑定返回 `EACCES`。调整后 webServer 已成功启动，但本次运行 `error-handling.spec.ts` 的 8 项 Chromium 用例都因缺少 Playwright Chromium 可执行文件而未进入浏览器测试。安装匹配版本的浏览器后应重跑。部分场景直连真实后端、依赖登录状态；具体页面测试可使用已有 `test-helpers.ts` 或 `page.route()` 构造错误、空数据和重试场景。

### 7.4 完成标准

每个迁移批次完成的标准为：代码转换和调用方更新落地，review 中的问题已处理，相关检查及交互场景通过，提交和文档有记录。当前 37 个源 SFC 均已迁移；整项验收仍受浏览器和 Electron 下载网络条件限制。

源码 SFC 迁移已全部完成，无需保留 SFC 插件。整项收尾的剩余工作是浏览器主要流程回归、Electron 包装验证、技能文件恢复，以及独立的依赖治理任务；严格类型检查遗留问题已记录。对修复行为或升级产生的变化，在对应提交中记录原因和验收方式。

## 8. 迁移会话交接摘要

原迁移主任务在多次请求超时、会话轮数达到限制及压缩失败后中断。原始导出包含主会话与 12 个子任务记录；本地压缩包经核对与导出目录包含相同文件，文件校验值一致，没有独有内容。后续迁移以本文、Git 历史和当前源代码为准，不依赖会话导出。

原始任务的执行约定是：以范围明确的小批次推进，转换和行为 review 尽量分开；每批完成后做相关类型检查、lint、构建和交互验收；提交时仅纳入该批次文件，并更新进度记录。路由、入口、package、lockfile 和共享配置应由单一任务协调。

原组件行为要点：ActionSheet 点击遮罩关闭，点击选项先调用 `onSelect(index)` 再关闭，点击面板本身不关闭；ApiErrorDialog 是独立挂载的单例，重复调用更新文案和重试回调，并通过 i18n 注入提供按钮文案。失败重试应允许更新当前错误并保留弹窗，成功才关闭。当前收尾批次在此基础上补上了键盘操作、对话框标题关联及无 API 返回值的重试处理。

历史依赖调查还有待确认项：核实 `prettier` 的依赖归类、`autoprefixer`、直接依赖 `playwright`、`vite-plugin-electron-renderer` 和可能冗余的 Rollup 平台包；同时确认 PR 构建门禁及 README lint 命令。它们不是已经批准删除或修改的结论，逐项以当前源码和配置验证后再处理。

后续迁移还应保留 `CommentComposer` 的 IME／更新事件／焦点行为，`infiniteScroll` 的 observer 和外部重置接口，以及 CSS Modules 改造时对全局样式和测试选择器的核对。这些要点已纳入 P3 和 review 清单。

原始导出和压缩包经核对仅包含相同的会话记录，没有唯一资料；摘要完成后已从工作区删除，不影响后续任务状态。`skills-lock.json` 列出的项目技能未能在本工作区找到对应的 `SKILL.md`，技能同步仍需在恢复其来源后处理。
