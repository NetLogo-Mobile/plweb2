# Global 区 E2E 与账号分区研究

本文记录一次针对 E2E 稳定性与 CN/Global 分区的排查结论与可行方案，供后续实现参考。结论基于前端源码、后端服务源码（`NetLogo-Mobile/Physics-Lab-Turtle-Services`）以及在线实测（2026-12-12，中国区/全球区）。

## 1. 现象

在 CI 上运行 Playwright（直连真实后端）时，历史上有大量真实后端 spec 以 30s 超时失败。表现：同一 spec 文件里部分通过、部分 30s 超时；mock 类 spec（`session.spec`、`api-errors.spec`）始终全过。

## 2. 根因一：CN 区按 IP 限流封禁

- 后端对同一来源 IP 每秒请求数有限制（约 5 次/秒），超过即封禁该 IP 一段时间；封禁期内所有请求超时。
- 首页/启动会并发多个请求，CI 运行器的多个并行 worker 共享同一出口 IP，瞬时速率远超阈值，于是整批 spec 超时。
- 前端此前**没有全局出站节流**。

### 已实施（PR #268）

- `src/services/api/requestScheduler.ts`：全局滑动窗口限流器（4 次 / 约 1.1 秒），超出排队而非丢弃；`getData` 与 `login` 的 fetch 前 `await acquireRequestSlot()`。
- Playwright CI `workers: 1`，避免多 worker 共享 IP 叠加。
- 效果：真实后端 spec 失败数从 147 降到个位数，整轮耗时从约 1.4 小时降到约 15 分钟。

## 3. 根因二：CN/Global 是两个区域，账号与内容不直接互通

后端 `UserController` 的分区逻辑（`Quantum API/Controllers/UserController.cs`）：

- `POST /Users/SwitchRegion` `{ Region: "US" | "China", Transfer?: bool }`：把当前账号迁移/复制到目标区，返回该区的 `{ Token, AuthCode }`。非管理员且目标区已在 `User.Regions` 中时 `Transfer` 被强制为 `false`。
- `POST /Users/MigrateTo`（服务端间、需 `CrossService`）：在目标区落地账号数据。
- `POST /Users/ExchangeToken`：OAuth 授权码带 `.<Region>` 后缀，跨区时中转到对应区域换 token。

实测结论：

- 用 CN 手机号/邮箱直接请求 US 区 `/Users/Authenticate` 返回业务 `403 Login.Invalid`（**同一密码不能直接登另一区**），需要先经 `SwitchRegion` 迁移或走跨区 OAuth。
- US 区对无浏览器 UA/Origin 的裸请求会被 Cloudflare 拦截（`error code: 1010`）；带上正常 `User-Agent` / `Origin` / `Referer` 即正常返回业务 JSON。
- US 区**没有** CN 区那种 IP 限流封禁：切到 US 后请求稳定、快速，失败不再是 30s 超时。

## 4. 剩余失败：测试数据与“假登录态”是 CN 专属

切换 E2E 到 Global 区（`API_TARGET=https://physics-api-us.turtlesim.com`，静态资源仍用 CN CDN）后，剩余失败集中在两类：

1. **假 token 失效**：`scripts/tests/test-helpers.ts` 的 `injectLoginState` 注入硬编码的假 `Token`/`userInfo`。US 区把它判为无效会话 → 视为游客 → 访问 `GetRelations`/`GetLibrary`/`GetProfile` 等被 `Login.Required` → 应用弹出登录框（`login-overlay`）遮挡页面 → 点击/断言超时。这解释了 friends/profile/workflow 里大量 `.click` 超时与登录框拦截。
2. **CN 专属测试数据**：`TEST_USER_ID` / `TEST_EXPERIMENT_ID` 等指向 CN 区作品/用户；US 区 `GetSummary` 对应 ID 返回 `404 Standard.404`（内容不共享）。

另有两处与本主题无关的通用脆弱点，已单独修复：`.n-tabs` 在 Global 页会渲染两个节点（strict 模式冲突，改 `.first()`）；登录失败断言原先匹配已被替换的字面量。

## 5. 可行方案

要让 PR 的 E2E 在 Global 区稳定通过，需要一个 **Global 区可用的真实登录态和测试数据**，二选一：

### 方案 A：CI 用真实 Global 账号（推荐）

1. 准备一个测试账号（如 `xiegushi2022+6@outlook.com`），先在其主区登录，再用 `SwitchRegion(Region="US")` 迁移到 Global 区，得到 Global 的 `Token`/`AuthCode`。
2. CI 通过 secret 注入该账号凭据，E2E 用一个 fixture 走真实 `Users/Authenticate`（token 登录）建立会话，替代 `injectLoginState` 的假 token。
3. 用该账号在 Global 区发布一个公开测试作品，作为 `TEST_EXPERIMENT_ID`；或改为测试时动态创建。
4. `TEST_USER_ID` 改用该账号在 Global 区的用户 ID。

### 方案 B：保持 CN 区 + 节流 + 重试

若坚持 CN 区：依赖已实施的全局节流 + `workers: 1` + `retries`，并接受后端封禁期的随机超时为已知 flaky。稳定性不如方案 A。

### 选择 Global 区时仍需保留的改动

- 代理目标可通过环境变量切换（`vite.config.ts` 的 `API_TARGET` / `STATIC_TARGET`，默认 CN）。
- 登录受限（`Login.Required`）在公开页面被视作预期的登录门禁：引导登录并静默，不记为 API 错误（已在各视图调用点处理）。

## 6. 实测命令

```sh
# 用 Global 区 API + CN 静态资源本地跑 E2E
API_TARGET=https://physics-api-us.turtlesim.com \
STATIC_TARGET=https://physics-static-cn.turtlesim.com \
npx playwright test --config scripts/tests/playwright.config.ts --project=chromium
```

需要登录态的 spec 依赖 `test-helpers.ts` 的注入方式；切 Global 区前需按方案 A 改造为真实账号登录。
