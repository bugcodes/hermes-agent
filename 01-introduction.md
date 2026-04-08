# 第一章：简介与核心特性

## 什么是 Hermes Agent？

**Hermes Agent 是由 [Nous Research](https://nousresearch.com) 打造的自进化 AI 助手。**

它是唯一内置学习循环的 Agent——它会从经验中创造技能，在使用过程中改进技能，定期提醒自己持久化知识，搜索过去的对话，并跨会话构建对你的深度模型。

## 核心特性

### 1. 真实的终端界面

完整的 TUI（文本用户界面），支持：
- 多行编辑
- 斜杠命令自动补全
- 对话历史
- 中断并重定向
- 流式工具输出

### 2. 多平台支持

Hermes 生活在你的生活中：
- **Telegram** - 随时随地对话
- **Discord** - 社区集成
- **Slack** - 团队协作
- **WhatsApp** - 即时通讯
- **Signal** - 加密通讯
- **CLI** - 本地终端

所有平台都由单个网关进程支持，包括语音备忘录转录和跨平台对话连续性。

### 3. 闭环学习系统

这是 Hermes 的核心优势：

**Agent 策划的记忆**
- 定期提醒持久化知识
- 复杂任务后自主创造技能
- 技能在使用过程中自我改进
- FTS5 会话搜索 + LLM 摘要，实现跨会话回忆
- 与 [Honcho](https://github.com/plastic-labs/honcho) 辩证用户模型兼容
- 兼容 [agentskills.io](https://agentskills.io) 开放标准

### 4. 定时自动化

内置 cron 调度器，支持交付到任何平台：
- 每日报告
- 夜间备份
- 每周审计
- 全部使用自然语言，无人值守运行

### 5. 委托与并行化

**子 Agent 系统**
- 为并行工作流生成隔离的子 Agent
- 编写 Python 脚本通过 RPC 调用工具
- 将多步骤流程压缩为零上下文成本的轮次

### 6. 云端部署

Hermes 不仅能在你的笔记本电脑上运行：

**六种终端后端**
1. **本地** - 直接运行在本地机器
2. **Docker** - 容器化部署
3. **SSH** - 远程服务器
4. **Daytona** - 云开发环境
5. **Singularity** - HPC 环境
6. **Modal** - 无服务器架构

**Daytona 和 Modal 提供无服务器持久化**
- Agent 环境在空闲时休眠
- 按需唤醒
- 空闲时几乎零成本
- 可在 $5 VPS 或 GPU 集群上运行

### 7. 研究就绪

为 AI 研究人员设计的功能：
- 批量轨迹生成
- Atropos RL 环境
- 用于训练下一代工具调用模型的轨迹压缩

## 模型支持

使用你想要的任何模型：

| 提供商 | 模型数量 | 特点 |
|--------|----------|------|
| [Nous Portal](https://portal.nousresearch.com) | 精选 | Nous 自有模型 |
| [OpenRouter](https://openrouter.ai) | 200+ | 最全面 |
| [z.ai/GLM](https://z.ai) | 多款 | 智谱 AI |
| [Kimi/Moonshot](https://platform.moonshot.ai) | 多款 | 月之暗面 |
| [MiniMax](https://www.minimax.io) | 多款 | 迷你 макс |
| OpenAI | GPT 系列 | 官方支持 |
| 自有端点 | 任意 | 完全自定义 |

**切换模型只需一条命令：**
```bash
hermes model
```

无需代码修改，无需供应商锁定。

## 快速对比

| 特性 | Hermes | 其他 Agent |
|------|--------|------------|
| 自进化技能 | ✅ | ❌ |
| 跨会话记忆 | ✅ | 部分支持 |
| 多平台原生 | ✅ | 有限 |
| 云端部署 | ✅ 6 种后端 | 有限 |
| 定时任务 | ✅ 内置 cron | 需外部工具 |
| 子 Agent 委托 | ✅ | 有限 |
| 研究工具 | ✅ RL 环境 | ❌ |
| 开源许可 | ✅ MIT |  varies |

## 下一步

- [第二章：快速安装](02-quickstart.md) - 2 分钟完成安装
- [第三章：CLI 使用](03-cli-usage.md) - 终端界面详解
- [第四章：消息网关](04-messaging.md) - Telegram/Discord 等集成

---

*继续阅读：[快速安装 →](02-quickstart.md)*
