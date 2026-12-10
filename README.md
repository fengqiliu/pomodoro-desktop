# Pomodoro

> 一款扁平风格的桌面番茄钟，专注、安静、不打扰。

**v2.0** —— 基于 **Tauri 2** 的单窗口桌面番茄钟（380×580，不可缩放，产品名 `Pomodoro`，标识符 `com.flat.pomodoro`）。前端 React 18 + TypeScript + Vite；桌面端由 Rust 原生计时模块负责倒计时截止与完成事件，浏览器开发模式自动回退到 JavaScript 计时。默认语言为简体中文，内置 English。

v2.0 重点：前端由单文件重构为「引擎 hook + 组件」模块化架构，新增数据备份（剪贴板导出/导入）、历史自动裁剪、窗口标题倒计时、应用内快捷键（Space/R/S）与 Toast 提示。随后完成 DDD 分层重构：前端按 domain / application / infrastructure / presentation 分层，Rust 按限界上下文拆分（`lib.rs` 为组合根），行为与 localStorage / IPC 契约保持不变，详见 `docs/DDD重构方案.md`。

## 功能

- **三阶段计时** —— 专注 / 短休息 / 长休息，环形进度条随阶段变色
- **可配置时长** —— 专注 25 分钟、短休 5 分钟、长休 15 分钟，每完成 4 个番茄进入长休（均可调）
- **任务清单** —— 添加（可填预估番茄数，专注后达到预估时提示一键标记完成）/ 完成 / 删除（删除与「清除已完成」后 5 秒内可点「撤销」或按 `Ctrl/⌘+Z` 恢复，任务回到原位）/ 双击（或聚焦后按 Enter / Space / F2）编辑标题与目标番茄数 / 上下移排序；选一个为「当前专注任务」（跨重启保留，可在计时页直接切换或一键标记完成并支持撤销），自动累计每个任务吃掉的番茄数并显示 `🍅 x/y` 进度
- **任务分类、归档与搜索** —— 创建任务时可选分类标签（工作 / 学习 / 生活 / 其它），任务行内点击徽章可循环切换；状态栏可按「全部 / 进行中 / 已归档」筛选；支持关键字即时搜索与一键清除；筛选或搜索状态下仍可上下移动排序（自动跳过被隐藏的任务）；已完成任务在标题下方显示完成时间（「今天 14:32」「昨天 09:05」「11月4日」，跨年时带年份），数据来自勾选完成时记录的时间戳（`completedAt`）
- **打断记录** —— 专注开始后（含暂停中），计时环中央出现「💭 走神 N」「👤 被打扰 M」两个按钮，按番茄工作法区分内部 / 外部打断，点一下或按 `I`（走神）/ `E`（被打扰）记录；次数按天保存在历史中，统计页「本周简报」显示本周打断次数及分类，备份导出/导入时一并保留
- **每日目标** —— 设定每日番茄目标（默认 8 个，1–30 可调，0 为关闭），计时页实时展示今日 `x/目标` 进度，达成瞬间弹出 🎉 庆祝
- **统计分析与周报** —— 柱状图按「番茄数 / 专注分钟」切换，支持悬停/聚焦柱条查看当日详情（日期、番茄数、分钟数与打断分布）；展示今日 / 本周汇总、当前与历史最佳连续天数、历史累计番茄与专注时长；「本周简报」支持一键导出 CSV（含每日番茄、专注分钟及走神 / 被打扰次数，另附合计与日均行）；展开「趋势与月度」可查看 30 天滑动均线趋势图、月度汇总**任务分类专注分布（多色分段占比条与统计）** 与**预估准确度**（已用番茄计时完成且填过预估的任务，对比预估与实际番茄数，给出偏差百分比和估算建议）
- **白噪音** —— 内置白 / 棕 / 粉 / 雨声 / 海浪共五种噪音（WebAudio 算法合成，无音频文件）；雨声采用 Poisson 雨滴撞击脉冲叠加，海浪采用 4s 潮汐包络动态调制；启动/停止均有 350ms 线性淡入淡出，切换类型无缝衔接；可调音量，可开启「随专注自动播放」
- **完成提示音** —— 阶段结束时播放清脆的钟声，设置面板支持一键试听预览
- **深色 / 浅色主题** —— 默认跟随系统，可手动切换
- **窗口置顶** —— 一键钉在最前（Tauri 窗口能力）
- **全局快捷键** —— 开始 / 暂停，默认 `CommandOrControl+Shift+P`，可在设置中修改
- **系统托盘与通知** —— 关闭窗口后继续驻留托盘；托盘悬停提示实时显示剩余时间与阶段；可显示/隐藏、退出，并在阶段结束时发送原生通知
- **本地持久化** —— 全部状态保存在 localStorage，跨重启保留；每日自动重置今日计数
- **数据备份** —— 设置中一键导出/导入（剪贴板 JSON 往返，浏览器与桌面端通用）
- **应用内快捷键** —— `Space` 开始/暂停、`R` 重置、`S` 跳过、`I` 记一次走神、`E` 记一次被打扰、`Ctrl/⌘+Z` 撤销刚才的删除；在输入框中或聚焦按钮、复选框、开关时 `Space` 交给该控件，不会误触发计时；窗口标题实时显示倒计时
- **键盘与读屏友好** —— 按钮、输入框、任务完成框与任务标题均可用 Tab 到达并显示焦点环；任务完成框支持 Space / Enter 切换，任务标题按 Enter / Space / F2 进入编辑（均不会误触发计时），Enter 保存或 Esc 取消后焦点回到标题；设置弹窗为模态对话框（`role="dialog"`），打开时焦点移入、Tab 在弹窗内循环、关闭后焦点回到设置按钮；顶栏白噪音 / 置顶按钮提供开关状态；切换类控件提供 `aria-pressed` / `aria-checked` / `aria-expanded` 选中状态；尊重系统「减少动态效果」设置
- **中文安装包** —— Windows NSIS 安装器已本地化为简体中文（含语言选择框），详见 `docs/NSIS-中文化.md`

## 技术栈

| 层 | 技术 |
| --- | --- |
| 桌面框架 | Tauri 2 |
| 前端 | React 18、TypeScript 5、Vite 6 |
| 后端 | Rust（edition 2021） |
| 原生插件 | `tauri-plugin-global-shortcut`、`tauri-plugin-notification` |
| 音频 | WebAudio API（噪音合成 + 钟声） |
| 国际化 | 手写字典（无第三方库） |
| 测试 | Vitest + 自研 DDD 架构守卫（`scripts/check-architecture.mjs`） |
| 代码格式 | Prettier 3（`.prettierrc.json`，CI 校验） |

## 前置要求

- **Node.js** 20+（Vitest 4 要求；CI 使用 Node 20）
- **Rust** 稳定版工具链（`rustup` 安装）
- **Tauri 2 系统依赖** —— 因平台而异，详见 [Tauri 官方前置说明](https://tauri.app/start/prerequisites/)
  - macOS：Xcode Command Line Tools
  - Windows：Microsoft C++ Build Tools、WebView2（Win 11 已预装）
  - Linux：`webkit2gtk`、`libayatana-appindicator` 等系统库

## 快速开始

```bash
npm install
npm run tauri dev     # 启动完整桌面应用（自动拉起 Vite + 原生窗口）
```

只想调试前端界面、不启动原生窗口时：

```bash
npm run dev           # 仅 Vite，端口 1420，可在普通浏览器打开
```

> 浏览器模式下，置顶 / 全局快捷键等原生功能会自动降级为 no-op（见 `src/infrastructure/platform/`），其余功能正常。便于在没有 Rust 环境的机器上迭代 UI。

## 常用命令

```bash
npm install           # 安装依赖
npm run dev           # 仅前端开发（浏览器，:1420）
npm test              # DDD 架构守卫（R1–R7）+ Vitest 回归测试（20 套 186 例）
npm run typecheck     # tsc --noEmit —— TypeScript 静态检查（项目未配置 lint；格式由 Prettier 保证）
npm run format        # Prettier 全量格式化（format:check 仅检查，CI 使用）
npm run build         # tsc -b && vite build → dist/
npm run preview       # 预览构建产物

npm run tauri dev     # 桌面应用开发模式
npm run tauri build   # 打包桌面应用（先自动执行 npm run build）
npx tauri build --bundles nsis   # 只重打 NSIS 安装包（Rust 已缓存时更快）
cargo test --manifest-path src-tauri/Cargo.toml --lib  # Rust 测试（引擎 5 例 + 完成审计日志 4 例）

python3 gen_icons.py  # 重新生成应用图标（需 Pillow），输出到 src-tauri/icons/
```

> Prettier 只从**当前工作目录**读取 `.prettierignore`（排除 `docs/`、`*.md`、`src-tauri/`、`dist/`、`package-lock.json`），请在仓库根目录运行；编辑器或钩子按单文件格式化时，也应先切到仓库根目录。

## 项目结构

```
pomodoro-desktop/
├── src/                    # 前端（DDD 分层）
│   ├── domain/             # 纯领域规则：timer/ tasks/（筛选、分类、预估准确度） stats/（周报/CSV、趋势、打断） settings/（含 *.test.ts）
│   ├── application/        # 端口 ports.ts + 用例 backupService / completePhase（含测试）
│   ├── infrastructure/     # 适配器：platform/（惰性加载 Tauri API，含托盘） storage/ audio/（五种噪音 + 钟声）
│   ├── presentation/       # App.tsx 组装 + hooks/（状态/副作用/计时引擎）+ i18n.ts
│   │   ├── components/     # 各组件及同名 CSS（TasksView = TaskAddForm + TaskFilterBar + TaskItem）
│   │   ├── App.css         # 主题变量、全局元素与跨组件共享样式
│   │   └── a11y.css        # 焦点环与 reduced-motion，最后加载
│   ├── shared/date.ts      # todayKey() / getMillisUntilNextMidnight() 共享日期工具
│   ├── main.tsx            # React 入口（在 App 之后导入 a11y.css）
│   └── index.css           # 浏览器重置（7 行）
├── src-tauri/              # Rust/Tauri 外壳（限界上下文 + 组合根）
│   ├── src/lib.rs          # 组合根：插件、命令注册、托盘装配、关闭到托盘
│   ├── src/timer/          # 计时上下文：engine.rs（引擎+单测） commands.rs（IPC 适配器） completion_log.rs（审计日志）
│   ├── src/tray/           # 托盘上下文：托盘菜单、窗口显隐与悬停提示
│   ├── src/main.rs         # Windows 下隐藏控制台窗口
│   ├── tauri.conf.json     # 窗口与打包配置（含 NSIS 中文化）
│   ├── capabilities/default.json   # 原生权限白名单
│   ├── nsis/SimpChinese.nsh        # NSIS 安装器简体中文翻译（27 条 Tauri 自定义消息）
│   └── icons/              # 应用图标
├── docs/                   # 项目文档
│   ├── 需求规格说明书.md   # SRS：功能/非功能需求（含验收标准）、数据与界面需求
│   ├── 概要设计说明.md     # HLD：总体架构、模块设计、关键机制、接口与测试设计
│   ├── DDD重构方案.md      # DDD 分层目标与依赖规则、模块映射（旧→新）、迁移与验证
│   ├── NSIS-中文化.md      # NSIS 安装包中文化配置说明
│   └── superpowers/        # 迭代设计文档（specs/）与实施计划（plans/）
├── .github/workflows/ci.yml  # CI：格式检查 + 前端全量校验 + cargo test（推送/PR 触发）
├── .prettierrc.json / .prettierignore  # 格式规范与排除范围
├── .git-blame-ignore-revs  # git blame 跳过一次性全量格式化提交
├── AGENTS.md               # AI 协作指引（Codex）：与 CLAUDE.md 内容保持一致，修改时两份同步
├── CLAUDE.md               # AI 协作指引（Claude）：架构约定、常用命令、无障碍约定
├── gen_icons.py            # 图标生成脚本（Pillow 绘制扁平番茄时钟）
├── index.html
├── vite.config.ts          # 固定 1420 端口（Tauri 期望）
├── package.json
└── LICENSE
```

## 工作原理（要点）

- **分层架构（DDD）**：前端按 `domain/`（纯规则）/ `application/`（端口与用例）/ `infrastructure/`（适配器）/ `presentation/`（组装与展示）分层；计时机制收敛在 `presentation/hooks/usePomodoroEngine.ts`（倒计时、原生桥接、代际取消），阶段结束的业务规则通过 `onPhaseComplete` 回调注入并由 `hooks/usePomodoroSession.ts` 持有；持久化、跨日守卫、快捷键、设置弹窗、备份等副作用同样收敛在 `presentation/hooks/*`，`App.tsx` 只做组装；领域与应用层不含 IO/React/Tauri，可被 Vitest 直接测试。新增功能先找对应层，不往 `App.tsx` 堆。
- **平台抽象层**：`infrastructure/platform/` 通过 `__TAURI_INTERNALS__` 判断是否在桌面环境，并惰性动态导入 Tauri API（window/shortcut/notification/nativeTimer 四个适配器）——这样在普通浏览器里不会因无法解析 `@tauri-apps/*` 而崩溃。新增原生功能请走这一层（实现 `application/ports.ts` 端口），不要在组件里直接 import。
- **持久化与每日重置**：状态写入带版本后缀的 localStorage 键（`pomodoro-state-v3`、`pomodoro-history-v1` 等）。日报会在启动、午夜、窗口恢复、完成专注和持久化前校验日期，避免长期驻留托盘时跨日污染数据。**修改持久化结构时，递增键的后缀**，不做迁移。
- **番茄循环**：今日统计与长休息循环分别记录。`cycleFocusCount` 在每次完成专注后推进、触发长休息后归零，并会跨日期延续，因此“每 N 个番茄长休息”不受每日统计重置影响。
- **历史自动裁剪**：`domain/stats` 在启动、记录和导入时把历史裁剪到近 60 天，防止 localStorage 无界增长（图表只用近 7 天）。
- **数据备份**：设置面板可导出/导入 JSON 备份（经剪贴板往返，桌面与浏览器通用）。导入时 `application/backupService.parseBackup` 校验载荷、按默认值合并状态并裁剪历史，坏数据不会写入存储。
- **测试**：计时规则位于 `src/domain/timer/`，通过 Vitest 覆盖长休息周期、跳过阶段、跨日重置和延迟回调的剩余时间计算；`focusHistory.test.ts` 与 `weeklyReport.test.ts` 覆盖历史裁剪、连击累计、周报汇总与 CSV 转义；`task.test.ts`、`backupService.test.ts`、`i18n.test.ts` 与 `noiseEngine.test.ts` 分别覆盖任务规则（含分类筛选、搜索、预估编辑与分布计算）、备份往返、双语字典（含五种噪音 / 四种分类标签）、噪音缓冲区合成与缓存；`useAppShortcuts.test.ts` 覆盖快捷键解析（Ctrl/⌘+Z 撤销；输入框内与聚焦控件上不抢占 Space）；`useTaskList.test.tsx` 覆盖当前专注任务持久化与快捷完成撤销；`focusTrap.test.ts` 覆盖弹窗内 Tab 循环。前端共 20 个测试文件 186 例，Rust 9 例（引擎 5 + 完成审计日志 4）；`npm test` 会先执行 DDD 分层架构守卫（R1–R7，92 源文件）；推送/PR 时 GitHub Actions（`.github/workflows/ci.yml`）依次执行 Prettier 格式检查、架构守卫、测试、类型检查、构建与 cargo test。
- **双计时适配器**：桌面端通过 `native_timer_start` / `pause` / `cancel` 命令让 Rust 按墙上时间判断完成；启动时会把完成通知的标题与正文交给原生 worker，worker 先发送系统通知、再发送完成事件，因此托盘中不依赖 WebView 的 JS interval 或通知回调。浏览器模式仍使用相同的结束时间戳算法本地完成。React 只负责界面刷新、阶段规则、统计和自动衔接。
- **原生层**：`src-tauri/src/lib.rs` 作为组合根，只负责装配——注册全局快捷键与通知插件、三个 `native_timer_*` 命令与 `set_tray_tooltip` 命令、注入完成审计日志、托盘 setup 与关闭到托盘；业务逻辑在 `timer/`（`engine.rs` 引擎 + `commands.rs` IPC 适配器 + `completion_log.rs` 审计日志端口）与 `tray/`（托盘菜单、窗口显隐与悬停提示）两个限界上下文。全局开始/暂停快捷键由 App 注册，编辑时仅保存草稿，点击「完成」后才尝试应用。每次计时完成，`commands.rs` 会向 `<app_data_dir>/completion-log.jsonl` 追加一行 JSON（`completedAtMs`/`durationMs`/`generation`/`notificationSent`），best-effort 供诊断审计。
- **主题与样式组织**：CSS 变量在 `App.css` 的 `:root`（浅色）与 `[data-theme="dark"]`（深色）定义；阶段强调色 `--accent`（红/绿/蓝）在每次渲染时以行内样式覆盖。样式按归属拆分：只被一个组件使用的类写在该组件同名 CSS 中，跨组件共享的留在 `App.css`；`a11y.css` 在 `main.tsx` 中紧随 App 导入，保证焦点环在同优先级规则中最后生效。类名仍是全局的，新增类时注意不要与其他组件重名。

## 配置

在应用内「设置」面板调整：语言、专注/短休/长休时长、长休间隔、每日目标（默认 8 个番茄）、提示音开关、白噪音类型（白/棕/粉/雨声/海浪）/ 音量 / 随专注自动播放、全局快捷键；「数据」分组还提供备份导出 / 导入。「恢复默认」可一键重置。任务视图可通过分类徽章与状态筛选栏（全部 / 进行中 / 已归档）快速定位任务。

## 文档

| 文档 | 说明 |
| --- | --- |
| [docs/需求规格说明书.md](docs/需求规格说明书.md) | SRS —— 功能需求（按域编号、含验收标准）、非功能需求、数据/界面需求、验收与测试要求、范围外 |
| [docs/概要设计说明.md](docs/概要设计说明.md) | HLD —— 分层架构与模块设计、关键机制（墙上时间倒计时、双计时适配器、代际取消、每日重置等）、数据与接口设计、错误处理与测试设计 |
| [docs/DDD重构方案.md](docs/DDD重构方案.md) | DDD 重构方案 —— 分层目标与依赖规则、前后端模块映射（旧→新）、IPC 契约保持、迁移步骤、验证结果与遗留项 |
| [docs/NSIS-中文化.md](docs/NSIS-中文化.md) | Windows NSIS 安装包简体中文本地化的配置说明 |

## 许可证

本项目采用 **Apache License 2.0** 开源，详见根目录的 `LICENSE` 文件。
