# E2E 测试

使用 Playwright 进行端到端测试，**直连真实后端 API**。

## 运行

先按[项目 README](../../README.md#set-up-an-environment)准备依赖，以下命令均从仓库根目录执行。

首次运行时安装要使用的浏览器，例如 Chromium（Linux 上需要同时安装系统依赖时加 `--with-deps`）：

```sh
pixi run npx playwright install chromium
```

迭代时选择与改动相关的 spec，例如路由变更：

```sh
pixi run npx playwright test --config scripts/tests/playwright.config.ts --project=chromium scripts/tests/navigation.spec.ts
```

测试配置会自动启动开发服务器，或复用已运行的服务器。测试需要能访问真实后端；排查失败时区分后端可用性与应用回归。

省略 spec 路径可运行该浏览器的完整测试。需要运行所有浏览器时，先用 `pixi run npx playwright install` 安装全部浏览器，再省略 `--project=chromium`。浏览器项目和服务器配置以 [playwright.config.ts](./playwright.config.ts) 为准。

## PR 页面预览

[截图任务](../../.github/workflows/pr-screenshots.yml)独立于上述真实后端测试。新建、重新打开和更新 PR 时，它对比 GitHub 测试合并提交与其第一父提交，通过 Vite 的反向依赖图选择受影响页面。公共资源、删除的依赖等无法可靠定位的改动按全部页面处理；纯文档改动不发新评论。预览使用 Chromium 和模拟社区数据，按移动端与 PC 输出受影响页面每个已知状态的全部滚动屏幕（不只首屏）。页面的内部滚动区域会逐屏截图：首屏为 `<状态>-mobile.png` / `<状态>-desktop.png`，后续屏幕依次为 `<状态>-p2-mobile.png` 等，发布评论按状态合并展示。受影响的页面会分别截取其已知状态：通知、好友、个人页和作品页的各个标签，编辑器的侧栏、作品列表与作品编辑区，以及登录弹窗和 Cookie 提示。状态定义见[截图状态表](../pr-screenshots/screens.mjs)；新增路由、标签页或弹窗时，请在[截图样例](../pr-screenshots/fixtures.mjs)和状态表中同步补充。未列入已知状态的临时交互或操作结果仍可能没有保障，也不代表真实线上内容。

本地复现（已按上文安装 Chromium，参数为相对仓库根目录的改动路径）：

```sh
pixi run node scripts/pr-screenshots/plan.mjs src/views/Profile.module.css
pixi run node scripts/pr-screenshots/capture.mjs
```

输出在 `scripts/tests/reports/pr-screenshots/`。要预览实验室或全站，请在规划前运行 `pixi run npm run build:circuit-editor`，使 Vite 构建包含嵌入页。

[发布任务](../../.github/workflows/publish-pr-screenshots.yml)合入默认分支后生效。它只运行默认分支的代码，校验截图产物和当前 PR 提交，更新同一条机器人评论。专用分支 `pr-screenshots` 首次发布时自动创建，只保留每个 PR 的最新截图；不要手工提交或禁止 Actions 对该分支强推。每周一 02:17 UTC 按 `merged_at` 清理合并**超过 7 天**的 PR，未合并的 PR 不清理。图片分支不保留父提交，以免旧图留在分支历史中；GitHub 实际回收对象的时间由平台决定。

## 文件说明

### 测试 Spec

| 文件 | 说明 |
|------|------|
| `home.spec.ts` | 首页渲染、匿名/登录态、项目列表、底部导航 |
| `login.spec.ts` | 登录弹窗、邮箱密码输入、登录成功/失败 |
| `navigation.spec.ts` | 路由可访问、404、重定向、浏览器前进后退 |
| `profile.spec.ts` | 个人主页信息、作品列表、标签页切换 |
| `friends.spec.ts` | 好友列表、标签切换、底部导航跳转 |
| `notifications.spec.ts` | 通知列表、分类切换、底部导航 |
| `experiment-summary.spec.ts` | 作品详情展示、评论区、返回导航 |
| `error-handling.spec.ts` | API 报错/超时/断网、无效路由、XSS、边界输入 |
| `fuzz-testing.spec.ts` | 1000 次随机点击/跳转，检测崩溃和白屏 |
| `workflow.spec.ts` | 用户完整流程：首页→作品→个人页→设置等 |

### 工具

| 文件 | 说明 |
|------|------|
| `test-helpers.ts` | 登录注入、页面就绪等待、白屏检测、`mockApiError`/`mockApiAbort` |
| `playwright.config.ts` | Playwright 配置（浏览器、超时、重试） |

### 模拟 API 错误

测试中需要模拟后端报错时，使用 `mockApiError` 或 `mockApiAbort`：

```ts
import { mockApiError, mockApiAbort } from './test-helpers'

// 模拟登录接口返回 401
await mockApiError(page, '**/api/Users/Authenticate', 401, 'Invalid credentials')

// 模拟网络断开
await mockApiAbort(page, '**/api/Contents/**')
```

也可直接用 `page.route()` 做更精细的 mock。
