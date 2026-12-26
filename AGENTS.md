# AGENTS.md — plweb2 开发指南

这里记录 AI 编码 Agent 的工作约定和阅读入口。按任务选择相关文档，无需预先通读所有链接。项目介绍与贡献流程见 [README.md](./README.md)。

## 必须遵守的规则

- 修改保持聚焦，沿用所改模块的风格；行为变化应有相应验证。
- 文档只补充源码、类型和注释没有表达的约定、设计理由或操作知识。已有说明用链接引用，避免维护实现清单。
- 交付前必须完成[独立只读审查](#独立只读审查)，文档修改同样适用。
- Vue 组件使用 `defineComponent`、Composition API 和 TSX。组件局部样式使用 CSS Modules；跨组件样式需要的全局选择器应显式标记。
- 界面文案通过 `useI18n()` 翻译；新增或修改翻译键时同步所有语言文件。
- 登录态统一通过 [会话服务](./src/services/session.ts) 的 `isLoggedIn()` 判断（凭据 `userAuthInfo` 与档案 `userInfo` 必须同时存在且属于同一账号），不要只读 `userInfo`；`isLoginRequired(result)` 为真时引导登录，不要弹 API 错误。
- 应用层复用现有 API、存储、事件和弹窗服务。公共资源路径和组件调用边界遵循 [README 的项目结构与接口约定](./README.md#project-structure--interfaces)，具体服务按下表查阅。

## 按任务查阅

| 任务 | 阅读入口 |
|---|---|
| 页面、路由与组件 | [项目结构与接口约定](./README.md#project-structure--interfaces)、[路由入口](./src/router/index.ts) |
| 后端 API 接入与缓存 | [API 服务说明](./src/services/api/readme.md) |
| 登录态与权限区分 | [会话服务](./src/services/session.ts)、[API 服务说明](./src/services/api/readme.md) |
| 错误分类与用户提示 | [错误目录](./src/services/api/errors.ts)、[错误文案](./src/i18n/apiErrorText.ts)、[API 服务说明](./src/services/api/readme.md#surfacing-errors-to-the-user) |
| 后端协议与类型 | [API 类型说明](./src/pl-serve-type-main/README.md) |
| 本地存储 | [存储服务说明](./src/services/storage/readme.md) |
| 事件与弹窗 | [事件入口](./src/services/eventEmitter.ts)、[弹窗入口](./src/services/popup/index.ts) |
| 国际化 | [国际化入口](./src/i18n/index.ts)、[语言键检查](./scripts/check-i18n.mjs) |
| 富文本与 WASM | [富文本模块说明](./src/services/pltxt2htm/README.md) |
| 深链与原生应用跳转 | [URL Schemes 参考](./docs/URL-Schemes.md) |
| 徽章与装备接口 | [接口对接说明](./docs/Badge-System.md) |
| PWA 与 Web 构建 | [Vite 配置](./vite.config.ts)、[Service Worker](./src/sw.ts) |
| Electron 开发与打包 | [Electron 指南](./README.md#build-as-electron-app) |
| E2E 测试 | [测试说明与运行方法](./scripts/tests/README.md) |

## 开发环境

按 [README 的环境准备步骤](./README.md#set-up-an-environment) 安装依赖，从仓库根目录通过 Pixi 运行任务。开发启动见 [README](./README.md#start-coding)；完整任务定义见 [pixi.toml](./pixi.toml) 和 [package.json](./package.json)。

## 工作流程

1. 根据任务定位相关模块，阅读对应文档、实现及调用方。
2. 完成修改；行为变化时补充或调整能验证该行为的测试。
3. 只格式化本次修改的文件或代码段。`pixi run format` 会扫描整个项目的代码，使用前确认范围，避免产生无关改动。
4. 按下表验证，并检查最终 diff；仅在约定、设计理由或操作方式变化时同步相关文档。
5. 按[独立只读审查](#独立只读审查)委派审查，处理确认的问题并重跑受影响的检查。
6. 交付时说明改动效果、验证与独立审查结果，以及未完成的检查与原因。

## 独立只读审查

完成修改并执行适用检查后，必须委派未参与本次实现的独立子 agent 审查最终改动。主 agent 的自查不能替代此步骤。

- 向审查者提供用户请求、适用约定、确切 diff 和验证结果；区分本次改动与用户已有修改。
- 审查者保持只读，不得编辑文件或执行 Git 写操作。
- 独立检查正确性、回归、边界条件和测试缺口；文档改动检查准确性、链接及规则一致性。
- 发现问题时给出严重度、文件位置、依据及可行的触发示例；没有发现时说明已检查的范围。
- 主 agent 复核发现，修复确认的问题并重跑受影响的检查。通常一轮审查即可；高严重度修复或实质设计变化后应再次独立审查。

独立审查不替代自动检查，主 agent 对最终结果负责。无法运行独立子 agent 时，应明确报告审查未完成，不得声称已通过。

## 验证方式与检查成本

迭代时按影响范围选择检查；代码修改交付前完成 [README 的提交前检查](./README.md#start-a-pull-request)。

| 改动范围 | 验证方式 |
|---|---|
| 应用代码或样式 | `pixi run --locked lint`、`pixi run --locked build` |
| 翻译键 | `pixi run --locked lint-i18n` |
| 依赖、锁文件或构建工具链 | `pixi run --locked test-toolchain`，以及受影响的 Web 或 Electron 构建 |
| 页面、路由或交互行为 | 按 [E2E 测试说明](./scripts/tests/README.md#运行) 运行相关 spec |
| 仅文档 | 核对本地链接、命令与过期引用，运行 `git diff --check` |

优先使用相关 spec 和较快的检查迭代。完整构建、所有浏览器的 E2E 和 Electron 打包按改动范围及提交前要求执行；E2E 的环境条件与运行方法统一维护在测试 README 中。
