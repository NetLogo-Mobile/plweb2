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

[截图任务](../../.github/workflows/pr-screenshots.yml)在新建、重新打开和更新 PR 时运行。它对比 GitHub 测试合并提交与其第一父提交，通过 Vite 的反向依赖图选择受影响页面；公共资源、删除的依赖等无法可靠定位的改动按全部页面处理，纯文档改动不发新评论。

截图使用 Chromium 访问**线上真实 API**：`vite preview` 沿用开发服务器的 `/api`、`/static` 代理，页面数据是社区当前的实际内容。登录账号来自仓库 Secrets `PLWEB_EMAIL` / `PLWEB_PASSWORD`；GitHub 只向同仓库分支的 PR 提供 Secrets，fork PR 和 Dependabot 按游客视角截图，并跳过只有登录后才存在的通知、好友、设置和编辑器视图。受影响页面按移动端 390×844 和 PC 1440×900 截取每个已知状态：通知分类、好友筛选、个人页和作品页的标签，编辑器的侧栏、作品列表与作品编辑区，以及登录弹窗和 Cookie 提示；账号没有对应内容的状态（如无作品时的作品编辑区）会跳过。页面的内部滚动区域逐屏截图，每个状态最多 4 屏：首屏为 `<状态>-mobile.png` / `<状态>-desktop.png`，后续依次为 `<状态>-p2-mobile.png` 等。状态定义见[截图状态表](../pr-screenshots/screens.mjs)，登录与路由取值见[会话脚本](../pr-screenshots/session.mjs)；新增路由、标签页或弹窗时请同步补充。

本地复现（已按上文安装 Chromium；不设置账号变量时按游客截图，参数为相对仓库根目录的改动路径）：

```sh
PLWEB_EMAIL=you@example.com PLWEB_PASSWORD=... \
  pixi run node scripts/pr-screenshots/plan.mjs src/views/Profile.module.css
PLWEB_EMAIL=you@example.com PLWEB_PASSWORD=... \
  pixi run node scripts/pr-screenshots/capture.mjs
```

输出在 `scripts/tests/reports/pr-screenshots/`。要预览实验室或全站，请在规划前运行 `pixi run npm run build:circuit-editor`，使 Vite 构建包含嵌入页。

截图直接发到 PR 会话：同一次运行的 `publish` 任务校验清单和 PNG 尺寸后，把图片提交到专用分支 `pr-screenshots` 的 `pr-<编号>/` 目录（无父提交的单次快照，只保留每个 PR 的最新图片，用 `--force-with-lease` 防并发覆盖），再把 raw 链接嵌进同一条带 `plweb-pr-screenshots` 标记的机器人评论，每次运行整体替换。发布前会核对 PR 当前提交与截图清单里的提交一致，过期的运行不会覆盖新截图。权限边界：`capture` 任务会构建并运行 PR 代码，只有 `contents: read`；`publish` 任务不执行 PR 代码，只运行 Python 标准库脚本，用 `contents: write` 写截图分支、`pull-requests: write` 更新评论。不要手工提交到截图分支。

## 文件说明

### 测试 Spec

| 文件                         | 说明                                        |
| ---------------------------- | ------------------------------------------- |
| `home.spec.ts`               | 首页渲染、匿名/登录态、项目列表、底部导航   |
| `login.spec.ts`              | 登录弹窗、邮箱密码输入、登录成功/失败       |
| `navigation.spec.ts`         | 路由可访问、404、重定向、浏览器前进后退     |
| `profile.spec.ts`            | 个人主页信息、作品列表、标签页切换          |
| `friends.spec.ts`            | 好友列表、标签切换、底部导航跳转            |
| `notifications.spec.ts`      | 通知列表、分类切换、底部导航                |
| `experiment-summary.spec.ts` | 作品详情展示、评论区、返回导航              |
| `error-handling.spec.ts`     | API 报错/超时/断网、无效路由、XSS、边界输入 |
| `fuzz-testing.spec.ts`       | 1000 次随机点击/跳转，检测崩溃和白屏        |
| `workflow.spec.ts`           | 用户完整流程：首页→作品→个人页→设置等       |

### 工具

| 文件                   | 说明                                                            |
| ---------------------- | --------------------------------------------------------------- |
| `test-helpers.ts`      | 登录注入、页面就绪等待、白屏检测、`mockApiError`/`mockApiAbort` |
| `playwright.config.ts` | Playwright 配置（浏览器、超时、重试）                           |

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
