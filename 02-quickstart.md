# 第二章：快速安装

## 系统要求

| 系统 | 支持状态 | 备注 |
|------|----------|------|
| **Linux** | ✅ 完全支持 | 推荐 Ubuntu 20.04+ |
| **macOS** | ✅ 完全支持 | Intel 和 Apple Silicon |
| **WSL2** | ✅ 完全支持 | Windows 用户推荐 |
| **Windows 原生** | ❌ 不支持 | 请使用 WSL2 |

## 一键安装

**Linux/macOS/WSL2：**

```bash
curl -fsSL https://raw.githubusercontent.com/NousResearch/hermes-agent/main/scripts/install.sh | bash
```

安装程序会自动处理：
- ✅ Python 环境
- ✅ Node.js 依赖
- ✅ 所有系统依赖
- ✅ `hermes` 命令配置

**无需任何前置条件，只需要 git！**

> **Windows 用户：** 原生 Windows 不受支持。请安装 [WSL2](https://learn.microsoft.com/en-us/windows/wsl/install) 然后运行上述命令。

## 安装后

```bash
# 重新加载 shell 配置
source ~/.bashrc    # 如果使用 bash
# 或者
source ~/.zshrc     # 如果使用 zsh

# 启动 Hermes
hermes
```

## 快速开始

### 1. 开始对话

```bash
hermes              # 交互式 CLI - 开始对话
```

### 2. 选择模型

```bash
hermes model        # 选择 LLM 提供商和模型
```

### 3. 配置工具

```bash
hermes tools        # 配置启用的工具
```

### 4. 完整设置向导

```bash
hermes setup        # 一次性配置所有内容
```

## 常用命令速查

| 命令 | 说明 |
|------|------|
| `hermes` | 启动交互式 CLI |
| `hermes model` | 选择模型 |
| `hermes tools` | 配置工具 |
| `hermes config set` | 设置配置项 |
| `hermes gateway` | 启动消息网关 |
| `hermes setup` | 完整设置向导 |
| `hermes claw migrate` | 从 OpenClaw 迁移 |
| `hermes update` | 更新到最新版本 |
| `hermes doctor` | 诊断问题 |

## CLI vs 消息平台对比

Hermes 有两个入口点：
1. **终端 UI** - 运行 `hermes`
2. **消息网关** - Telegram、Discord、Slack、WhatsApp、Signal、Email

许多斜杠命令在两个界面中是通用的：

| 操作 | CLI | 消息平台 |
|------|-----|----------|
| 开始对话 | `hermes` | `hermes gateway setup` + `hermes gateway start` |
| 新对话 | `/new` 或 `/reset` | `/new` 或 `/reset` |
| 切换模型 | `/model [provider:model]` | `/model [provider:model]` |
| 设置人格 | `/personality [name]` | `/personality [name]` |
| 重试/撤销 | `/retry`, `/undo` | `/retry`, `/undo` |
| 压缩上下文 | `/compress`, `/usage` | `/compress`, `/usage` |
| 浏览技能 | `/skills` | `/skills` |
| 中断工作 | `Ctrl+C` 或发送新消息 | `/stop` 或发送新消息 |

## 从 OpenClaw 迁移

如果你来自 OpenClaw，Hermes 可以自动导入你的设置：

```bash
# 交互式迁移（完整预设）
hermes claw migrate

# 预览将迁移的内容
hermes claw migrate --dry-run

# 仅迁移用户数据（不含密钥）
hermes claw migrate --preset user-data

# 覆盖现有冲突
hermes claw migrate --overwrite
```

**迁移内容包括：**
- ✅ SOUL.md - 人格文件
- ✅ Memories - MEMORY.md 和 USER.md 条目
- ✅ Skills - 用户创建的技能
- ✅ 命令白名单 - 审批模式
- ✅ 消息设置 - 平台配置、允许的用户
- ✅ API 密钥 - Telegram、OpenRouter、OpenAI 等
- ✅ TTS 资源 - 工作区音频文件
- ✅ 工作区指令 - AGENTS.md

## 贡献者快速开始

```bash
# 克隆仓库
git clone https://github.com/NousResearch/hermes-agent.git
cd hermes-agent

# 安装 uv
curl -LsSf https://astral.sh/uv/install.sh | sh

# 创建虚拟环境
uv venv venv --python 3.11
source venv/bin/activate

# 安装依赖
uv pip install -e ".[all,dev]"

# 运行测试
python -m pytest tests/ -q
```

**可选：RL 训练**
```bash
# 初始化 Tinker-Atropos 子模块
git submodule update --init tinker-atropos
uv pip install -e "./tinker-atropos"
```

## 获取帮助

- 📚 [完整文档](https://hermes-agent.nousresearch.com/docs/)
- 💬 [Discord 社区](https://discord.gg/NousResearch)
- 🐛 [问题反馈](https://github.com/NousResearch/hermes-agent/issues)
- 💡 [讨论区](https://github.com/NousResearch/hermes-agent/discussions)

## 下一步

- [第三章：CLI 使用指南](03-cli-usage.md) - 命令、快捷键、人格、会话
- [第四章：消息网关](04-messaging.md) - Telegram、Discord、Slack 等集成
- [第五章：配置详解](05-configuration.md) - 配置文件、提供商、模型

---

*继续阅读：[CLI 使用指南 →](03-cli-usage.md)*
