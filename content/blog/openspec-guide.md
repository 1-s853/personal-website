---
title: OpenSpec 基础文档：让 AI 编码从"凭感觉"到"有规范"
date: 2026-07-11
excerpt: 全面了解 OpenSpec 规范驱动开发框架——从安装配置到工作流实战，让 AI 编码助手写出可预测、高质量的代码。
tags: [AI编程, 规范驱动开发, 开发工具]
---

## 概述

**OpenSpec** 是由 [Fission-AI](https://github.com/Fission-AI) 开发的开源**规范驱动开发（Spec-Driven Development, SDD）**框架，专为 AI 编码助手设计。

在 AI 编码助手日益普及的今天，开发者常常面临 AI"随意发挥"的问题——即所谓的 **Vibe Coding**（凭感觉写代码），导致产出不可预测、质量参差不齐。OpenSpec 通过强制执行**"先写规范，再写代码"**的工程化流程，从根本上解决了这一问题。

### 关键数据

| 指标 | 说明 |
|---|---|
| GitHub Stars | 27,000+（2025年底开源，半年内达成） |
| Thoughtworks 技术雷达 | 2026年4月收录，评级"Trial"（建议团队评估采用） |
| 支持 AI 工具 | 20+ 主流工具（Claude Code、Cursor、Copilot、Windsurf 等） |
| Y Combinator | 2025年 Launch 项目 |

---

## 核心理念

### 四大设计原则

| 原则 | 说明 |
|---|---|
| **轻量级（Lightweight）** | 无需 API 密钥，极简设置，零依赖启动 |
| **棕地优先（Brownfield-first）** | 不仅适用于全新项目（0→1），更擅长对已有项目进行增量修改（1→n） |
| **工具无关（Tool-agnostic）** | 解耦 AI 编码工具，不锁定到特定平台 |
| **人类在回路（Human-in-the-loop）** | 规范由人审查批准，AI 按规范执行——保证质量门槛 |

### 解决的问题

```
传统 AI 编码流程：
  用户: "加个深色模式"
  AI:   [直接写代码，猜测需求]
  结果: 可能遗漏边界情况、与现有架构冲突、需要大量返工

OpenSpec 流程：
  用户: "加个深色模式"
  AI:   [生成 proposal.md，明确范围、影响面、验收条件]
  用户: [审查规范，补充遗漏点]
  AI:   [按规范严格实现，逐项打勾]
  结果: 一次到位，减少返工，完整追溯
```

---

## 安装与初始化

### 环境要求

- **Node.js** ≥ 20.19.0
- 任意支持 Markdown 的代码编辑器

### 全局安装

```bash
# 使用 npm 全局安装
npm install -g @fission-ai/openspec@latest

# 验证安装
openspec --version
```

### 项目初始化

```bash
# 进入你的项目目录
cd your-project

# 初始化 OpenSpec
openspec init
```

初始化完成后，项目根目录下会生成 `openspec/` 目录结构。

### 初始化后的第一步

建议立即用 AI 工具探索项目并生成初始规范：

```
/opsx:explore   ← 让 AI 理解你的项目现状
```

或者手动编写 `openspec/project.md` 来描述项目约定和技术栈。

---

## 目录结构

```
your-project/
├── openspec/
│   ├── project.md              # 项目约定、技术栈、编码规范
│   ├── config.yaml             # 项目配置（可选）
│   │
│   ├── specs/                  # ★ 单一真相源 —— 系统当前状态
│   │   └── <capability>/       #     按能力/领域分目录
│   │       ├── spec.md         #       需求与场景
│   │       └── design.md       #       技术模式与架构决策
│   │
│   └── changes/                # ★ 变更管理 —— 提议与进行中的变更
│       ├── <change-name>/      #     每个变更一个目录
│       │   ├── proposal.md     #       "为什么"和"改什么"
│       │   ├── design.md       #       "怎么改"（可选）
│       │   ├── tasks.md        #       实施检查清单
│       │   └── specs/          #       规范增量（Delta Specs）
│       │       └── <capability>/
│       │           └── spec.md
│       │
│       └── archive/            # 已完成的变更归档
│           └── YYYY-MM-DD-<name>/
│               └── ...
```

### 两个核心目录

| 目录 | 用途 | 类比 |
|---|---|---|
| `specs/` | **当前真相**——描述系统"现在"的行为 | 代码的"文档快照" |
| `changes/` | **提议更新**——描述系统"将要"变成什么样 | 代码的"PR + Diff" |

### 各文件职责

| 文件 | 必须？ | 职责 |
|---|---|---|
| `proposal.md` | ✅ 必须 | 变更的动机、范围、影响面、风险评估 |
| `specs/` (delta) | ✅ 必须 | 规范增量：ADDED / MODIFIED / REMOVED / RENAMED |
| `tasks.md` | ✅ 必须 | 实施步骤清单，`- [ ]` 格式的 checkbox |
| `design.md` | ❌ 可选 | 技术方案：架构决策、数据流、依赖引入等 |
| `project.md` | 推荐 | 项目级约定（技术栈、编码规范） |
| `config.yaml` | ❌ 可选 | 项目配置 |

### 设计决策：何时需要 design.md？

在以下情况下强烈建议编写 `design.md`：

- 变更涉及多个模块/服务
- 引入新的第三方依赖
- 涉及安全、性能关键路径
- 需要数据迁移或数据库 Schema 变更
- 有多个可行方案需要决策记录

---

## 核心工作流

### 四步工作流

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│  ① 起草提案   │ ──► │  ② 审查对齐   │ ──► │  ③ AI 实施   │ ──► │  ④ 归档更新   │
│  /opsx:propose│     │  人工审查     │     │  /opsx:apply │     │  /opsx:archive│
└──────────────┘     └──────────────┘     └──────────────┘     └──────────────┘
     生成:                 动作:                动作:                动作:
  • proposal.md       阅读并修改提案        逐个完成任务         合并增量到 specs/
  • specs/ (delta)    补充遗漏需求         勾选 checkbox        移动到 archive/
  • design.md         确认技术方案         编写代码
  • tasks.md
```

### 详细步骤

#### 步骤 1：起草提案 `/opsx:propose`

```bash
# 在 AI 对话中输入（以 Cursor 为例）
/opsx:propose add-user-logout
```

AI 将自动生成：

- **`proposal.md`** — 为什么要做、做什么、影响哪些模块
- **`specs/<capability>/spec.md`** — 增量规范，包含 ADDED/MODIFIED 需求和场景
- **`design.md`** — 技术实现方案（如需要）
- **`tasks.md`** — 分步实施清单

#### 步骤 2：审查对齐（人工操作）

这是 **"人类在回路"** 的关键环节：

1. 打开生成的 `proposal.md`，确认动机和范围是否正确
2. 检查 `specs/` 中的需求场景是否覆盖了所有边界情况
3. 审阅 `tasks.md` 的实施步骤是否合理
4. **反复迭代**直到团队一致同意

> 💡 **提示：** 这一步是 OpenSpec 价值最大的环节——在写代码之前就把问题想清楚。

#### 步骤 3：AI 实施 `/opsx:apply`

```bash
/opsx:apply
```

AI 将：

- 读取 `tasks.md` 中的任务清单
- 按顺序逐个实现
- 每完成一个任务，自动将 `- [ ]` 改为 `- [x]`
- 支持**断点续传**——中断后再次执行会从上次停止的地方继续

> 如果有多个并行变更，可以通过 `/opsx:apply <change-name>` 指定目标变更。

#### 步骤 4：归档更新 `/opsx:archive`

```bash
/opsx:archive
```

归档过程：

1. 验证所有产物（proposal、specs、tasks）是否存在
2. 检查 tasks.md 完成率并给出提示
3. 将增量规范合并到 `openspec/specs/` 主规范中
4. 将变更目录移动到 `openspec/changes/archive/YYYY-MM-DD-<name>/`

归档后，`specs/` 目录始终反映系统的最新状态，形成**活的文档**。

---

## 规范格式详解

### 增量规范（Delta Spec）格式

增量规范使用以下四个顶层标题来标记变更类型：

```markdown
## ADDED Requirements
### Requirement: 用户登出
用户必须能够安全地从系统中登出。

#### Scenario: 正常登出
- **GIVEN** 用户已登录
- **WHEN** 用户点击"登出"按钮
- **THEN** 用户会话被清除
- **AND** 用户被重定向到登录页

---

## MODIFIED Requirements
### Requirement: 用户认证
<!-- ⚠️ 必须包含完整的更新后需求，而非仅 diff -->

系统必须支持通过邮箱和密码进行用户认证，并在连续失败 5 次后锁定账户。

#### Scenario: 登录成功
- **GIVEN** 用户输入正确的邮箱和密码
- **WHEN** 用户点击"登录"
- **THEN** 系统创建会话并跳转到首页

#### Scenario: 账户锁定
- **GIVEN** 用户已连续失败 4 次登录
- **WHEN** 用户第 5 次输入错误密码
- **THEN** 账户被锁定 30 分钟
- **AND** 用户收到锁定通知邮件

---

## REMOVED Requirements
### Requirement: 旧版密码策略
- **Reason**: 密码策略已整合到安全合规模块
- **Migration**: 现有用户密码不受影响，新注册用户使用 `security/password-policy` 中的规则

---

## RENAMED Requirements
- **FROM**: `### Requirement: 登录功能`
- **TO**: `### Requirement: 用户认证`
```

### 场景编写规范

每个需求（Requirement）**必须**包含至少一个场景（Scenario），采用 GIVEN/WHEN/THEN 格式：

| 关键字 | 含义 | 示例 |
|---|---|---|
| **GIVEN** | 前置条件 | 用户已登录 |
| **WHEN** | 触发动作 | 用户点击登出按钮 |
| **THEN** | 预期结果 | 会话被清除 |
| **AND** | 补充条件/结果 | 重定向到登录页 |

### 场景编写示例（端到端）

```markdown
### Requirement: 用户资料编辑
用户必须能够编辑自己的个人资料信息。

#### Scenario: 成功更新用户名
- **GIVEN** 用户已登录
- **AND** 用户当前用户名为 "oldname"
- **WHEN** 用户将用户名修改为 "newname" 并保存
- **THEN** 用户名更新为 "newname"
- **AND** 显示"保存成功"提示

#### Scenario: 用户名重复
- **GIVEN** 系统中已存在用户名 "taken"
- **WHEN** 用户尝试将用户名改为 "taken"
- **THEN** 系统拒绝更新
- **AND** 显示"用户名已被占用"错误提示

#### Scenario: 用户名包含非法字符
- **GIVEN** 用户已登录
- **WHEN** 用户输入包含 `@#$` 的用户名
- **THEN** 系统拒绝更新
- **AND** 显示"用户名只能包含字母、数字和下划线"
```

---

## 命令参考

### Slash 命令（在 AI 对话中使用）

这些命令**在 AI 编码工具的聊天窗口**中输入，而非终端。

| 命令 | 用途 | 产物 |
|---|---|---|
| `/opsx:explore` | 探索模式——让 AI 理解项目现状，无副作用 | 无（仅对话） |
| `/opsx:propose` | 一步生成所有规划产物 | proposal + specs + design + tasks |
| `/opsx:apply` | 按 tasks.md 逐步实施，自动勾选 | 代码变更 |
| `/opsx:archive` | 归档完成变更，合并规范，清理目录 | 更新 specs/，移动至 archive/ |
| `/opsx:verify` | 验证实现与规范的匹配度 | 验证报告 |
| `/opsx:sync` | 手动合并增量规范到主规范 | 更新 specs/ |
| `/opsx:bulk-archive` | 批量归档多个变更 | 更新 specs/ |

### 扩展工作流命令（OPSX 实验性）

较新版本提供的扩展命令，适合需要更多控制的高级用户：

| 命令 | 用途 |
|---|---|
| `/opsx:new` | 手动创建变更目录（分步模式） |
| `/opsx:continue` | 逐步创建下一个产物 |
| `/opsx:ff` | Fast-forward——一次创建所有产物 |

### CLI 命令（在终端中使用）

| 命令 | 用途 |
|---|---|
| `openspec init` | 初始化 OpenSpec |
| `openspec list` | 列出所有活跃变更 |
| `openspec show <name>` | 查看变更详情 |
| `openspec validate <name>` | 验证变更结构完整性 |
| `openspec archive <name>` | 命令行归档 |
| `openspec view` | 交互式仪表盘 |

---

## 支持的 AI 工具

OpenSpec 是**工具无关**的，目前已支持 20+ 主流 AI 编码助手：

### 原生 Slash 命令支持

| 工具 | 安装方式 |
|---|---|
| **Claude Code** | `openspec init` 自动生成 `.claude/commands/` |
| **Cursor** | `openspec init` 自动生成 `.cursor/commands/` |
| **GitHub Copilot** | `openspec init` 自动生成 `.github/prompts/` |
| **Windsurf** | 原生集成 |
| **Codex** | 原生集成 |
| **Gemini CLI** | 原生集成 |
| **Cline** | `.clinerules` 集成 |
| **RooCode** | 原生集成 |
| **Kilo Code** | 原生集成 |
| **CodeBuddy** | 原生集成 |
| **Amp / Jules** | 通过 `AGENTS.md` 读取指令 |

### MCP Server

还提供 MCP（Model Context Protocol）服务器，使支持 MCP 的工具可以直接连接：

```bash
# 安装 MCP Server
npx @igor-olikh/openspec-mcp-server
```

支持通过 MCP 连接的工具：Claude Desktop、IBM Bob、Codex 等。

---

## 与其他方案对比

| 维度 | OpenSpec | spec-kit (GitHub) | Kiro (AWS) | Vibe Coding |
|---|---|---|---|---|
| **适用场景** | 棕地项目 (1→n) | 绿地项目 (0→1) | 新功能开发 | 随意对话 |
| **学习曲线** | 低 | 中高 | 中 | 无 |
| **工具锁定** | 无（20+工具） | 无 | 锁定 Kiro IDE | 取决于工具 |
| **规范管理** | 增量式 delta specs | 完整规范 | 无集中管理 | 无 |
| **人类审查** | 内建 | 需要手动组织 | 弱 | 无 |
| **跨规范更新** | 强 | 一般 | 弱 | N/A |
| **归档追溯** | 完整 | 有限 | 无 | 无 |
| **安装依赖** | 仅 Node.js | Node.js + Python | Kiro IDE | 无 |

### 选择建议

- **已有项目迭代** → OpenSpec
- **全新项目从零开始** → spec-kit 或 OpenSpec
- **不需要规范化流程** → 直接用 AI 对话即可
- **团队协作、需要审计追溯** → OpenSpec

---

## 最佳实践

### 规范先行

```
❌ 错误做法：
  用户: "加个搜索功能"
  AI: [直接写代码，猜你需要什么]

✅ 正确做法：
  用户: /opsx:propose add-search
  AI: [生成完整的 proposal + specs]
  用户: [审查、补充边界条件]
  AI: [按规范精确实现]
```

### 小步快跑

每个变更应保持**小而聚焦**：

```
❌ 错误：一个变更包含"重构用户系统 + 加搜索 + 改UI + 优化性能"
✅ 正确：拆分为 4 个独立变更，逐个推进
```

### 场景覆盖要全面

每个需求至少覆盖 3 类场景：

| 场景类型 | 示例 |
|---|---|
| **正常路径（Happy Path）** | 用户输入正确信息，操作成功 |
| **异常路径（Error Path）** | 输入非法数据，系统拒绝 |
| **边界条件（Edge Case）** | 空状态、极限值、并发操作 |

### 利用 explore 模式

在正式提议之前，先用 `/opsx:explore` 探索：

```
/opsx:explore
我想给用户加上双因素认证，帮我看看现有认证系统是怎么实现的
```

### 保持规范更新

- 每次归档后检查 `specs/` 是否准确反映系统现状
- 当发现代码与规范不一致时，先更新规范再修改代码（或反过来用 `/opsx:sync`）
- 将 `openspec/` 目录纳入 Git 版本控制

### 善用 archive 追溯

归档的变更目录包含完整的历史记录，可用于：

- 新成员 Onboarding——了解功能是如何演进的
- Code Review——理解某段代码为什么这样写
- 技术决策追溯——为什么选择了某个方案

---

## 进阶话题

### 变更的优先级与依赖

当多个变更并行时，在 `proposal.md` 中可声明依赖关系：

```markdown
## Dependencies
- 依赖 `add-auth-middleware`（认证中间件必须先实现）
- 与 `add-logging` 无冲突，可并行开发
```

### 自定义 Schema

OpenSpec 支持社区自定义规范模式，满足不同团队的偏好：

| Schema 类型 | 适用场景 | 来源 |
|---|---|---|
| **spec-driven** | 默认模式，适合大多数项目 | 官方内置 |
| **minimalist** | 极简风格，减少模板负担 | 社区 |
| **event-driven** | 事件驱动架构 | 社区 |
| **behaviour-driven** | BDD 风格，强调行为 | 社区 |
| **intent-driven** | 意图驱动，聚焦用户目标 | [intent-driven-dev/openspec-schemas](https://github.com/intent-driven-dev/openspec-schemas) |

### MCP 集成

通过 MCP Server，可以将 OpenSpec 集成到任何支持 MCP 的 AI 工具中：

```json
{
  "mcpServers": {
    "openspec": {
      "command": "npx",
      "args": ["-y", "@igor-olikh/openspec-mcp-server"]
    }
  }
}
```

### CI/CD 集成

可以将 `openspec validate` 集成到 CI 管道中，自动检查规范完整性：

```yaml
# GitHub Actions 示例
- name: Validate OpenSpec changes
  run: |
    for dir in openspec/changes/*/; do
      if [ -d "$dir" ] && [ "$(basename $dir)" != "archive" ]; then
        openspec validate "$(basename $dir)"
      fi
    done
```

### 中文支持

OpenSpec 社区有中文翻译版本：

- [OpenSpec-cn](https://github.com/studyzy/OpenSpec-cn) — 官方文档中文翻译
- [OpenSpec-tw](https://github.com/Minidoracat/OpenSpec-tw) — 繁体中文版本

---

## 常见问题

### Q1: OpenSpec 适合小型项目吗？

**适合。** OpenSpec 的设计原则之一是"轻量级"——你可以选择性地使用部分功能。对于小型项目，甚至可以只用 `proposal.md` + `tasks.md`，跳过完整的 specs 流程。

### Q2: 如果我的团队不用 AI 编码工具，OpenSpec 还有价值吗？

**有价值。** OpenSpec 的规范结构和变更管理流程本身就是良好的工程实践。即使不使用 AI 实施，`specs/` 作为活的文档、`changes/` 作为变更追溯系统，对传统开发团队同样有益。

### Q3: 如何处理紧急 Hotfix？

紧急修复可以走**简化流程**：

1. 手动在 `openspec/changes/` 下创建目录和最小 `proposal.md`
2. 直接编码修复
3. 修复完成后运行 `/opsx:archive` 补全规范记录

### Q4: 规范与实际代码不一致怎么办？

运行 `/opsx:verify` 检查差异，然后：

- 如果规范过时：通过 `/opsx:propose` 更新规范
- 如果代码偏差：通过 `/opsx:apply` 按规范修正代码
- 也可以使用 `/opsx:sync` 手动同步

### Q5: 多个团队成员同时操作 OpenSpec 会冲突吗？

每个变更在独立的目录中，大部分情况下不会冲突。在 archive 阶段合并 `specs/` 时可能产生冲突，类似于合并代码冲突，通过 Git 常规解决即可。

---

## 参考资源

| 资源 | 链接 |
|---|---|
| 官方仓库 | [github.com/Fission-AI/OpenSpec](https://github.com/Fission-AI/OpenSpec) |
| 官方文档 | [docs/README.md](https://github.com/Fission-AI/OpenSpec/blob/main/docs/README.md) |
| 快速入门 | [docs/getting-started.md](https://github.com/Fission-AI/OpenSpec/blob/main/docs/getting-started.md) |
| AI 指令参考 | [openspec/AGENTS.md](https://github.com/Fission-AI/OpenSpec/blob/main/openspec/AGENTS.md) |
| 示例集 | [docs/examples.md](https://github.com/Fission-AI/OpenSpec/blob/main/docs/examples.md) |
| 中文翻译 | [studyzy/OpenSpec-cn](https://github.com/studyzy/OpenSpec-cn) |
| npm 包 | [@fission-ai/openspec](https://www.npmjs.com/package/@fission-ai/openspec) |
| MCP Server | [igor-olikh/openspec-mcp-server](https://github.com/igor-olikh/openspec-mcp-server) |
| 社区 Discord | `discord.gg/YctCnvvshC` |

---

> 📝 **文档说明：** 本文档基于 OpenSpec v0.17.x 版本编写，后续版本可能有新增功能和命令。建议定期查阅[官方文档](https://github.com/Fission-AI/OpenSpec/tree/main/docs)获取最新信息。
