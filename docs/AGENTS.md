# plweb2 — AI Agent 开发指南

本文档为 AI 编码 Agent 提供 plweb2 项目的完整上下文。请先阅读本文档再执行任何代码修改。

---

## 1. 项目概述

- **项目**: plweb2 — 物理实验室 (Physics Lab) 的 Web 社区前端
- **技术栈**: Vue 3 Composition API + TSX + TypeScript + Vite 8.3.5
- **工具链**: Pixi (`pixi.toml` / `pixi.lock`) 提供 Node.js 24.x
- **包管理**: npm (`package-lock.json`)，通过 `pixi run --locked install` 安装依赖
- **Node 要求**: Node.js >=24，以 `package.json` 的 `engines.node` 为准；Pixi 和 CI 使用 24.x
- **项目版本**: 以 `package.json` 为准，`pixi.toml` 不重复声明
- **UI 库**: Naive UI (用于页面组件及 `createDiscreteApi`)
- **PWA**: vite-plugin-pwa + Workbox (injectManifest 策略)
- **支持语言**: 中文, 英文, 德文, 日文, 法文

**关键设计原则**:
- 所有 API 请求走 `getData` (不允许绕过)
- Vue 组件使用 `defineComponent`、Composition API 和 TSX
- 组件样式使用 CSS Modules；确需全局影响的样式明确使用全局选择器或独立 CSS
- 无 Pinia/Vuex — 组件间通信通过 EventEmitter 和 storageManager 进行
- 弹窗类 UI 脱离主 Vue 应用根节点独立挂载

---

## 2. 入口与根组件

### src/main.ts
- 挂载 `router`、`i18n`、`App` 到 `#app`
- 注册全局指令 `v-richText` (接受 `() => Promise<string>` 用于异步富文本渲染)
- 注入 `window.$ErrorLogger` (ErrorLogger 实例) 和 `window.$Logger` (LogManager 实例)
- 引入 `highlight.js` 的 GitHub 主题 CSS

### src/App.tsx
- `<CookieNotice />` 放在 `<RouterView>` 之前
- 使用 `<KeepAlive>` 缓存路由组件 (设置页和编辑器 `keepAlive: false`, 其余 `true`)
- 全局点击委托: 点击 `.RUser` 元素弹出用户卡片 (`showUserCard`)
- 路由视图按 `$route.fullPath` 设置组件 key

---

## 3. 路由系统

**文件**: `src/router/index.ts`
**模式**: `createWebHashHistory()`，以 Vite `base` 解析部署子路径和 hash history

| 路径 | 页面 | keepAlive |
|---|---|---|
| `/` | 首页 Home (同步导入) | true |
| `/b` | 黑洞 | true |
| `/n` | 通知 | true |
| `/m` | 留言 | true |
| `/p/:category/:id` | 实验详情 | true |
| `/c/:category/:id/:name` | 评论 | true |
| `/u/:id` | 个人资料 | true |
| `/f` | 好友 | true |
| `/l/:config` | 作品列表 | true |
| `/s` | 设置 | false |
| `/e/:category?/:id?` | 编辑器 | false |
| `/about` | 关于 | true |
| `/:catchAll(.*)` | 404 | true |

旧路径 `/black-hole`、`/notifications`、`/ExperimentSummary/...`、`/Comments/...`、`/profile/...`、`/friends`、`/list/...` 和 `/settings` 重定向到规范路由。

---

## 4. 路径别名 (在 vite.config.ts 和 tsconfig 中定义)

| 别名 | 路径 |
|---|---|
| `@api` | `src/services/api` |
| `@popup` | `src/services/popup` |
| `@storage` | `src/services/storage` |
| `@services` | `src/services` |
| `@components` | `src/components` |
| `@views` | `src/views` |
| `@i18n` | `src/i18n` |

---

## 5. 服务层详情

### 5.1 API 请求 — `src/services/api/getData.ts`

**核心函数**:
- `getData<Path>(path, body)` — 通用类型化请求函数
- `login(arg1, arg2, is_token?)` — 登录专用函数

**调用约定**:
- 所有请求 POST 到 `getPath('/@api' + normalizedPath)`
- 自动携带 header: `x-API-Token`, `x-API-AuthCode`, `x-API-Version`
- 自动执行 `beforeRequest` / `afterRequest` 拦截器 (速率限制, 加载提示, 历史记录)
- 非 2xx 或 API 返回非 200 时自动记录到 `$ErrorLogger` 并弹出错误通知
- 调用方只需处理应用层业务逻辑错误

**可缓存路径** (离线回退):
`GetProfile`, `GetSummary`, `GetComments`, `GetMessages`, `GetLibrary`, `GetUser`

**请求流程**: `getData` → `getPath(path)` → `fetch` → `beforeRequest` → `afterRequest` → 离线缓存回退

### 5.2 拦截器 — `src/services/api/Interceptor.ts`

- 速率限制: 根据请求方法限制频率 (通过 `requestHistoryMap` 存储)
- 加载消息: 通过全局加载状态和 Naive UI loading bar 实现
- Quantum Models: 专门跳过某些路径的销毁操作
- 每个请求在完成后会记录到 `requestHistoryMap` (localStorage)

### 5.3 缓存 — `src/services/api/cache.ts`

- 基于 localStorage 的 API 响应缓存
- 以用户 ID 为键
- 支持排序后的序列化 (t, p, et, pg 字段排序)
- 与 `getData` 中的 `CACHEABLE_PATHS` 配合使用

### 5.4 设备信息 — `src/services/api/getDevice.ts`

- 使用 FingerprintJS 生成 `visitorId`
- 收集: userAgent, screen 尺寸, cpu cores, memory, platform, language, timezone, colorDepth, deviceMemory, connection, webdriver
- 存储到 `visitorId` 缓存中 (365 天)

### 5.5 日志记录 — `src/services/api/logWriter.ts`

- 会话日志: 上报会话开始/结束 (包含页面浏览数据)
- 行为日志: 上报用户行为 (使用通用数据键值对)
- 事件日志: 上报 UI 事件
- 以二进制格式发送 (降低传输开销)

---

## 6. 本地存储系统

**文件**: `src/services/storage/index.ts`
**默认导出**: `storageManager`
**仓库别名**: `@storage`

### 6.1 存储格式

所有值存储为: `{ value: any, time: number (Date.now()), maxAgeMs?: number }`

### 6.2 方法

| 方法 | 说明 |
|---|---|
| `getObj(key, maxAgeMs?)` | `{ status: "success"\|"expired"\|"empty", value: T\|null }` |
| `getStr(key, maxAgeMs?)` | 同上, 但返回字符串 |
| `setObj(key, value, maxAgeMs?)` | 存储任意对象 |
| `setStr(key, value, maxAgeMs?)` | 存储字符串 |
| `remove(key)` | 删除 |
| `clear()` | 调用 `localStorage.clear()` |

### 6.3 已注册键 (`localStorages` 联合类型)

```
userInfo | tagConfig | userConfig | visitorId
| requestHistoryMap | apiResponseCache
| userIDAndAvatarIDMap | userAuthInfo | cookieConsent
```

**⚠ 新增键**: 必须在 `localStorages` 类型中添加声明。

### 6.4 使用模式

```ts
import sm from '@storage/index';

// 读 (安全: 自动处理 JSON 解析失败和过期)
const result = sm.getObj('userInfo');
if (result.status === 'success') {
  const value = result.value;
}

// 写
sm.setObj('userConfig', { lang: 'zh' });

// 带过期时间写 (单位: 毫秒)
sm.setObj('visitorId', 'abc123', 365 * 24 * 60 * 60 * 1000);
```

---

## 7. 事件系统

**文件**: `src/services/eventEmitter.ts`
**默认导出**: `Emitter` 单例

### 事件类型

| 事件名 | 载荷 | 触发时机 |
|---|---|---|
| `loginRequired` | 无 | 需要登录时 |
| `updateTagConfig` | `ContentTag[]` | 标签配置更新 |
| `updateUserConfig` | `Record<string, unknown>` | 用户配置更新 |
| `notificationUnreadChanged` | `boolean` | 未读通知状态变化 |
| `userLogin` | `ResultOf<Users["Authenticate"]>` | 用户登录成功 |

### 使用模式

```ts
import Emitter from '@services/eventEmitter';

Emitter.on('loginRequired', () => { /* 显示登录弹窗 */ });
Emitter.emit('userLogin', loginResult);
```

---

## 8. 错误日志系统

**文件**: `src/services/errorLogger.ts`
**默认导出**: `ErrorLogger` 类

### 初始化
构造函数会自动设置:
- Vue 全局错误处理器 (`app.config.errorHandler`)
- `window.onerror`
- `unhandledrejection` 监听器

### 主要方法

| 方法 | 说明 |
|---|---|
| `captureError(context)` | 捕获并去重错误 (相同签名 2.5 秒内去重) |
| `captureApiError(method, path, statusCode, ...)` | 记录 API 错误 |
| `addBreadcrumb(category, message, data)` | 添加面包屑 (最多 50 条) |
| `writeLog(message, category, data)` | 调试日志 (仅 debug 模式) |
| `exportToTxt()` | 导出日志为 .txt 下载 |
| `getLogs()` / `filterLogs()` / `getBreadcrumbs()` | 诊断方法 |
| `clearLogs()` | 清空日志 |
| `getStatistics()` | 错误统计 |

**持久化**: 通过 localStorage(`"error_logs"`) 跨页面刷新持久化

---

## 9. 头像与缓存

**文件**: `src/services/getUserCurentAvatarByID.ts`

### 使用方式

```ts
import { getAvatarUrl, saveCache } from '@services/getUserCurentAvatarByID';

// 获取头像 URL
const url = await getAvatarUrl(userId);

// 修改缓存后必须调用
saveCache();
```

### 缓存机制
- 内存 Map (72 小时过期) + localStorage 持久化
- 缓存键: `userIDAndAvatarIDMap`
- 过期后自动调用 `/Users/GetUser` API 刷新

---

## 10. 弹窗系统

**文件**: `src/services/popup/index.ts` (入口), `src/services/popup/naiveui.ts`

### 弹窗组件 (独立挂载, 脱离主 Vue 根)

| 文件 | 功能 | 挂载方式 |
|---|---|---|
| `loginModel.ts` | 登录弹窗 | `createApp` + `mount` 到独立 div |
| `userProfileDialog.ts` | 用户卡片 | `createApp` + `mount` 到独立 div |
| `actionSheet.ts` | 操作面板 | `createApp` + `mount` 到独立 div |
| `apiError.ts` | API 错误对话框 | 单例, `createApp` + `mount` |

### Naive UI 离散 API (`naiveui.ts`)
```ts
import { showMessage, showNotification, showDialog, showModal, showLoadingBar } from '@popup/naiveui';
```
这些无需挂载, 使用 `createDiscreteApi` 直接调用。

---

## 11. 工具函数

**文件**: `src/services/utils.ts`

| 函数 | 说明 |
|---|---|
| `getPath(path)` | 替换路径中的 `@api`, `@static`, `@base`, `@root` 为运行时值 |
| `getUserUrl(user)` | 构建用户头像 URL |
| `getAnonymousAvatarByNickname(nickname)` | 生成 4 位数字昵称的 SVG data URL 头像 |
| `getCoverUrl(data)` | 构建实验封面 URL |
| `copyText(text)` | 复制到剪贴板 |
| `encodeAPITargetLink(input)` / `decodeHrefToQueryObj(base64)` | API targetLink 编解码 |
| `formatDate(id, showRelative?, type?)` | 从十六进制 ID 格式化日期 (支持相对时间) |
| `removeToken(obj)` | 遮盖对象中的 token/authCode 字段 |
| `checkLogin(showLoginLeader?)` | 检查登录状态 (可显示引导弹窗) |

---

## 12. 国际化

**文件**: `src/i18n/index.ts` (导出 `i18n` 实例, `AppLanguage`, `detectBrowserLanguage` 等)

### AppLanguage 枚举
`"Chinese"` | `"English"` | `"German"` | `"Japanese"` | `"French"`

### 使用

```ts
const { t } = useI18n();
t('cookieNotice.title');
```

### 语言文件结构 (以 en.ts 为例, 176 行)
分区: `login`, `cookieNotice`, `user`, `blackhole`, `worklist`, `profile`, `comments`, `notfound`, `notifications`, `friends`, `messagesI18n`, `errors`, `expeSummary`, `date`, `userCard`, `settings`, `footer`, `ui`

### 特殊工具
- `getTagName.ts` (753 行): 根据 tag 数组和当前语言返回本地化标签名
- `translateErrorMessage.ts`: 服务器错误码 → 中文消息映射
- `scripts/check-i18n.mjs`: 确保各语言文件的键同步

### 日期格式 (每种语言独立定义)
`time`, `monthDay`, `yearMonthDay`, `date` 四种格式

---

## 13. 配置

### `src/config/system.config.ts`
- `version`: "1.0.0"
- `contributorsMain`, `contributors`: 贡献者列表
- `links`: GitHub, 论坛 URL
- `allowedOrigin`: 允许的跨域来源

### `src/config/user.config.ts`
- 设置定义数组, 目前仅 "general" 分区
- 设置项: `language` (link 类型, 切换 i18n locale), `debugger` (link 类型, 开关), `exportLogs` (button 类型)

---

## 14. 类型定义

### 主类型
- `src/pl-serve-type-main/type/`: 后端 API 类型定义 (enum, interface) — 与后端协议紧耦合, **谨慎修改**
  - `enum.ts`, `enums.ts`: 枚举
  - `unit.ts`: 基元类型别名
  - `shape.ts`: 可复用接口
  - `serve.ts`: 服务相关接口
  - `main.ts`: API 参数/返回值结构体
  - `index.ts`: 重新导出所有类型
- API 路径类型: `src/services/api/types.ts` (PathMap, ApiPath, APIParam, APIResult)

### 全局声明
- `src/global.d.ts`: 扩展 `Window` 接口 (`$Logger`, `$ErrorLogger`)
- `src/types/global.d.ts`: 扩展 `ErrorConstructor`
- KaTeX 使用 `katex/contrib/auto-render` 官方入口和包内类型，无需本地 shim 或直接声明 `@types/katex`

---

## 15. TypeScript 配置

| 配置 | 用途 | 严格模式 |
|---|---|---|
| `tsconfig.app.json` | 主应用类型检查 | 全严格 (strict, noUnusedLocals, noUnusedParameters, noUncheckedIndexedAccess 等) |
| `tsconfig.lib.json` | 库兼容性检查 | 部分宽松 (noImplicitAny: false, strictNullChecks: false) |
| `tsconfig.node.json` | Vite 配置 | Node 模式 |

**路径映射** (在 tsconfig.app.json 和 tsconfig.lib.json 中一致):
```json
"@api/*": ["src/services/api/*"],
"@popup/*": ["src/services/popup/*"],
"@storage/*": ["src/services/storage/*"],
"@services/*": ["src/services/*"],
"@i18n/*": ["src/i18n/*"]
```

---

## 16. Vue TSX 组件约定

### 目录结构
```
src/components/
  blocks/       — Block.tsx, TopicBlock.tsx
  friends/      — item.tsx, list.tsx
  messages/     — MessageItem.tsx, MessageList.tsx, NotificationItem.tsx, NotificationList.tsx
  popup/        — actionSheet.tsx, ApiErrorDialog.tsx, loginModel.tsx, userProfileDialog.tsx
  projects/     — brief.tsx, detailed.tsx, item.tsx, wortList.tsx
  utils/        — CommentComposer.tsx, CookieNotice.tsx, Footer.tsx, Header.tsx,
                  infiniteScroll.tsx, Tag.tsx, TagLarger.tsx
src/layout/     — BiLayout.tsx, useResponsive.ts
src/views/      — TSX pages; App.tsx is the application root
```

### 组件规范
- 使用 `defineComponent` + TypeScript TSX
- 局部样式使用与组件同名的 CSS Module (`Component.module.css`)
- CSS Modules 不会自动作用于普通 DOM 子树；跨组件选择器应显式标记 `:global(...)`
- 国际化使用 `useI18n()` (不使用 `this.$t`)
- 组件名使用 PascalCase, 文件名保持一致
- 弹窗 UI 组件位于 `src/components/popup/`；`src/services/popup/` 中的服务负责独立挂载
- 内置 `<keep-alive>` 缓存路由组件 (见路由表)
- 项目源码当前不保留 Vue SFC；如未来重新引入 SFC，需同步恢复 Vite、ESLint 和 TypeScript 支持配置

### 布局组件
- `src/layout/BiLayout.tsx`: 响应式双列布局 (宽屏左右, 竖屏上下)
- `src/layout/useResponsive.ts`: 提供 `width`, `height`, `isPortrait`, `isCompact`, `isUltraCompact`, `blockItemsPerRow` 响应式状态

---

## 17. PWA / Service Worker

**文件**: `src/sw.ts` (injectManifest 策略)

### 功能
- Workbox 预缓存所有构建产物
- 静态图片回退 (默认头像/封面)
- CORS 跨域请求支持
- 缓存策略: CacheFirst (最多 10000 项, 最长 300 天过期)

### 构建
- PWA 配置在 `vite.config.ts` 中
- `dev-dist/` 为开发时 PWA 构建输出目录

---

## 18. 环境变量

```ini
# 开发 (.env)
VITE_API_URL=/api
VITE_STATIC_URL=/static

# 生产 (.env.production)
VITE_API_URL=https://physics-api-cn.turtlesim.com
VITE_STATIC_URL=https://physics-lab.oss-cn-hongkong.aliyuncs.com
```

**代理** (dev): `/api` → physics-api-cn, `/static` → physics-static-cn

---

## 19. 富文本系统 (pltxt2htm)

**文件**: `src/services/pltxt2htm/`

- 基于 WASM 的 pltxt 转 HTML 解析器
- 集成 KaTeX (LaTeX 数学公式)、highlight.js (代码高亮)、Mermaid (图表)
- 详细文档见 `src/services/pltxt2htm/README.md`

---

## 20. 开发命令

先安装 [Pixi](https://pixi.sh/latest/installation/)，在仓库根目录运行 `pixi run --locked install`。该命令自动从 `pixi.lock` 配置 Node.js 工具链，再运行 `npm ci`，无需全局安装 Node.js 或 npm。

| 命令 | 说明 |
|---|---|
| `pixi run dev` | 启动开发服务器 (host 0.0.0.0) |
| `pixi run build` | `tsc --build --force` + `vite build` |
| `pixi run preview` | 预览 production build |
| `pixi run lint` | 检查 ESLint 和 i18n 键同步性 |
| `pixi run eslint-fix` | 自动修复 ESLint 问题并检查 i18n 键同步性 |
| `pixi run format` | 运行 Prettier 格式化 |
| `pixi run lint-i18n` | 检查 i18n 键同步性 |
| `pixi run test-toolchain` | 验证 Workbox 预缓存和 Electron 文件匹配兼容性 |
| `pixi run electron-dev` | 启动 Electron 开发环境 |
| `pixi run electron-build` | 构建并打包 Electron 应用 |
| `pixi run electron-preview` | 预览 Electron 构建 |

其他 npm 脚本使用 `pixi run npm run <script>`，更新 Agent skills 使用 `pixi run npx skills update`。CI 使用 `--locked` 检查清单与锁文件是否一致，并运行 `pixi run --locked test-toolchain`。

### 依赖维护

- 运行库 (包括 Naive UI 和 `src/sw.ts` 直接导入的五个 Workbox 包) 放在 `dependencies`，Prettier 等开发工具放在 `devDependencies`
- 项目仅含 TypeScript/TSX，使用现有 TypeScript 的 `tsc` 检查类型，无需 `vue-tsc`；如重新引入 Vue SFC，需恢复相应工具链
- Playwright 测试和 CLI 使用 `@playwright/test`，无需重复直接声明 `playwright`
- `@rollup/rollup-linux-x64-gnu` 暂保留为历史 CI 安装兼容项，移除前应验证 Linux 上的干净 `npm ci`
- `minimatch` / Workbox `glob` 的 overrides 有配套兼容性要求，变更时运行 `npm run test:toolchain`

---

## 21. 常见开发模式

### 新增一个页面
1. 在 `src/views/` 中创建 `.tsx` 文件，使用 `defineComponent` 和 Composition API
2. 在 `src/router/index.ts` 中添加路由 (懒加载)
3. 添加 i18n 翻译到所有 5 个语言文件
4. 保持 `keepAlive` 一致性
5. 页面样式放在对应的 `.module.css` 文件；跨组件样式显式保留全局选择器

### 新增一个 API 端点
1. 在 `src/services/api/types.ts` 的 `ApiPath` 中补充类型
2. 使用 `getData` 调用
3. 如需缓存, 在 `CACHEABLE_PATHS` (getData.ts) 中添加路径

### 新增一个 localStorage 键
1. 在 `src/services/storage/index.ts` 的 `localStorages` 类型中添加
2. 使用 `storageManager.setObj/getObj` 操作

### 新增一个事件
1. 在 `src/services/eventEmitter.ts` 的 `Events` 类型中添加
2. 在其他文件中 `Emitter.on` / `Emitter.emit`

### 新增一个 i18n 翻译键
1. 在所有 5 个语言文件中添加相同的键 (zh, en, de, ja, fr)
2. 运行 `pixi run lint-i18n` 检查同步性
3. 在模板中使用 `t('section.key')`

### 新增一个弹窗
1. 创建 TSX 组件在 `src/components/popup/`
2. 创建对应的 `.ts` 文件在 `src/services/popup/`
3. 使用 `createApp(Component).mount(div)` 独立挂载
4. 在 `src/services/popup/index.ts` 中重新导出

---

## 22. 查看现有文档

| 文档 | 位置 | 内容 |
|---|---|---|
| API 设计说明 | `src/services/api/readme.md` | 接口设计原理 (中英双语) |
| 存储管理器说明 | `src/services/storage/readme.md` | 存储层用法 (中英双语) |
| 富文本解析器说明 | `src/services/pltxt2htm/README.md` | pltxt2htm 使用方法 |
| 后端类型定义说明 | `src/pl-serve-type-main/README.md` | API 类型文档 ，你也可以看看plweb相关的skill，如果你找不到skill在哪，请务必提示使用者|
| 项目 README | `README.md`, `README-zh.md` | 项目简介 (中英双语) |
| i18n 检查脚本 | `scripts/check-i18n.mjs` | 确保语言键同步 |

注意，再更新任何内容后，请注意更新skills

---

## 23. 构建与部署要点

- 构建命令: `pixi run build` (先 `tsc --build --force` 检查 TSX/TypeScript, 再 `vite build`)
- 构建产物在 `dist/` 目录
- PWA service worker 使用 injectManifest 策略, 自定义 `src/sw.ts`
- Git 页面部署: 哈希路由和 Vite `base` 配置适配 GitHub Pages
- 类型检查严格: `noUnusedLocals` 和 `noUnusedParameters` 为 true, 引入未使用的变量/参数会导致构建失败
- `@vue/tsconfig/tsconfig.dom.json` 作为基础配置
