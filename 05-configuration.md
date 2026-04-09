# 第五章：配置详解

## 配置文件位置

Hermes 使用两个主要配置文件：

| 文件 | 位置 | 用途 |
|------|------|------|
| `.env` | `~/.hermes/.env` | 环境变量（API Keys） |
| `config.yaml` | `~/.hermes/config.yaml` | 行为配置 |

**CLI 配置（可选）：**
- `cli-config.yaml` - 命令行行为配置

---

## 环境变量配置（.env）

### LLM 提供商配置

#### OpenRouter（推荐）

```bash
# OpenRouter 提供 200+ 模型的统一访问
# 获取 Key: https://openrouter.ai/keys
OPENROUTER_API_KEY=your_key_here

# 默认模型在 config.yaml 中配置
# 使用 'hermes model' 或 'hermes setup' 更改
```

#### Google AI Studio / Gemini

```bash
# 原生 Gemini API
# 获取 Key: https://aistudio.google.com/app/apikey
GOOGLE_API_KEY=your_google_key
GEMINI_API_KEY=your_gemini_key  # 别名

# 可选：自定义 Base URL
GEMINI_BASE_URL=https://generativelanguage.googleapis.com/v1beta/openai
```

#### z.ai / GLM（智谱 AI）

```bash
# z.ai 提供 GLM 模型访问（GLM-4-Plus 等）
# 获取 Key: https://z.ai 或 https://open.bigmodel.cn
GLM_API_KEY=your_key_here
GLM_BASE_URL=https://api.z.ai/api/paas/v4
```

#### Kimi / Moonshot（月之暗面）

```bash
# Kimi Code 提供 Moonshot AI 编码模型
# 获取 Key: https://platform.kimi.ai
# sk-kimi- 开头的 Key 默认使用 api.kimi.com
KIMI_API_KEY=your_key_here
KIMI_BASE_URL=https://api.kimi.com/coding/v1

# 旧版 Moonshot Key 需要覆盖 Base URL
# KIMI_BASE_URL=https://api.moonshot.ai/v1
```

#### MiniMax

```bash
# MiniMax 全球端点
# 获取 Key: https://www.minimax.io
MINIMAX_API_KEY=your_key_here
MINIMAX_BASE_URL=https://api.minimax.io/v1

# MiniMax 中国端点（大陆用户）
# MINIMAX_CN_API_KEY=your_key_here
# MINIMAX_CN_BASE_URL=https://api.minimaxi.com/v1
```

#### OpenCode Zen / Go

```bash
# OpenCode Zen - 精选模型（GPT, Claude, Gemini 等）
# 按量付费，获取 Key: https://opencode.ai/auth
OPENCODE_ZEN_API_KEY=your_key_here
OPENCODE_ZEN_BASE_URL=https://opencode.ai/zen/v1

# OpenCode Go - 开放模型（GLM-5, Kimi K2.5, MiniMax M2.5）
# $10/月订阅，获取 Key: https://opencode.ai/auth
OPENCODE_GO_API_KEY=your_key_here
```

#### Hugging Face Inference

```bash
# Hugging Face 提供 20+ 开放模型统一端点
# 免费额度：$0.10/月
# 获取 Token: https://huggingface.co/settings/tokens
# 需要权限："Make calls to Inference Providers"
HF_TOKEN=your_token_here
```

#### Qwen OAuth

```bash
# Qwen OAuth 复用本地 Qwen CLI 登录
# 无需 API Key - 凭证来自 ~/.qwen/oauth_creds.json
# 运行：qwen auth qwen-oauth

# 可选：自定义 Base URL
HERMES_QWEN_BASE_URL=https://portal.qwen.ai/v1
```

---

### 工具 API Keys

#### Exa（AI 原生搜索）

```bash
# Exa - AI 原生网络搜索和内容提取
# 获取 Key: https://exa.ai
EXA_API_KEY=your_key_here
```

#### Parallel（网络搜索与提取）

```bash
# Parallel - AI 原生网络搜索和提取
# 获取 Key: https://parallel.ai
PARALLEL_API_KEY=your_key_here
```

#### ElevenLabs（语音转录）

```bash
# ElevenLabs - 语音备忘录转录
# 获取 Key: https://elevenlabs.io
ELEVENLABS_API_KEY=your_key_here
```

#### GitHub（Copilot 集成）

```bash
# GitHub Token - Copilot / GitHub Models
# 获取 Token: https://github.com/settings/tokens
GITHUB_TOKEN=your_token_here
```

---

### 消息网关配置

```bash
# Telegram Bot Token
TELEGRAM_BOT_TOKEN=your_bot_token

# Discord Bot Token
DISCORD_BOT_TOKEN=your_bot_token

# Slack Bot Token
SLACK_BOT_TOKEN=xoxb-your_bot_token

# WhatsApp Cloud API
WHATSAPP_PHONE_NUMBER_ID=your_phone_id
WHATSAPP_TOKEN=your_token

# Signal（需要本地 Signal 客户端）
SIGNAL_PHONE_NUMBER=+8613800000000

# Email（IMAP/SMTP）
EMAIL_IMAP_SERVER=imap.example.com
EMAIL_SMTP_SERVER=smtp.example.com
EMAIL_ADDRESS=your_email@example.com
EMAIL_PASSWORD=your_password
```

---

### 消息网关高级配置

```bash
# 消息工作目录（默认：~/hermes-messages）
MESSAGING_CWD=~/hermes-messages

# 主平台（用于跨平台同步）
MESSAGING_HOME_PLATFORM=telegram

# 启用跨平台同步
MESSAGING_SYNC_CROSS_PLATFORM=true

# 语音转录
MESSAGING_VOICE_TRANSCRIPTION=true

# DM 配对策略（pairing | open | allowlist）
MESSAGING_DM_POLICY=pairing

# 沙盒模式（all | non-main | off）
HERMES_SANDBOX_MODE=all

# 工作区限制（仅允许 workspace 内文件访问）
HERMES_FS_WORKSPACE_ONLY=true
```

---

## YAML 配置文件（config.yaml）

### 模型配置

```yaml
model:
  # 默认模型
  default: "anthropic/claude-opus-4.6"
  
  # 推理提供商
  # "auto" - 自动检测（默认）
  # "openrouter" - OpenRouter
  # "nous" - Nous Portal OAuth
  # "anthropic" - 直接 Anthropic API
  # "gemini" - Google AI Studio
  # "zai" - z.ai / GLM
  # "kimi-coding" - Kimi / Moonshot
  # "minimax" - MiniMax
  # "custom" - 自定义端点（LM Studio, Ollama 等）
  provider: "auto"
  
  # API Base URL（自定义端点时使用）
  base_url: "https://openrouter.ai/api/v1"
```

### OpenRouter 路由配置

```yaml
model:
  provider_routing:
    # 排序策略："price" | "throughput" | "latency"
    sort: "throughput"
    
    # 只允许这些提供商
    # only: ["anthropic", "google"]
    
    # 跳过这些提供商
    # ignore: ["deepinfra", "fireworks"]
    
    # 按此顺序尝试提供商
    # order: ["anthropic", "google", "together"]
    
    # 要求提供商支持所有参数
    # require_parameters: true
    
    # 数据策略："allow" | "deny"
    # data_collection: "deny"
```

### 智能模型路由

```yaml
# 简单请求使用便宜模型，复杂请求使用主模型
smart_model_routing:
  enabled: true
  max_simple_chars: 160
  max_simple_words: 28
  cheap_model:
    provider: openrouter
    model: google/gemini-2.5-flash
```

### 终端配置

#### 本地执行（默认）

```yaml
terminal:
  backend: "local"
  cwd: "."  # 当前目录
  timeout: 180  # 命令超时（秒）
  lifetime_seconds: 300  # 终端生命周期
  docker_mount_cwd_to_workspace: false  # 安全：默认关闭
  # sudo_password: ""  # ⚠️ 安全警告：明文存储！
```

#### SSH 远程执行

```yaml
terminal:
  backend: "ssh"
  cwd: "/home/myuser/project"  # 远程服务器路径
  timeout: 180
  lifetime_seconds: 300
  ssh_host: "my-server.example.com"
  ssh_user: "myuser"
  ssh_port: 22
  ssh_key: "~/.ssh/id_rsa"  # 可选 - 未指定则使用 ssh-agent
```

#### Docker 容器

```yaml
terminal:
  backend: "docker"
  cwd: "/workspace"  # 容器内路径
  timeout: 180
  lifetime_seconds: 300
  docker_image: "nikolaik/python-nodejs:python3.11-nodejs20"
  docker_mount_cwd_to_workspace: true  # 明确选择挂载
```

### Git Worktree 隔离

```yaml
# 启用后，每个 CLI 会话创建隔离的 git worktree
# 允许多个 Agent 在同一仓库并发工作
worktree: true    # 始终创建 worktree
worktree: false   # 默认 - 仅 -w 标志时创建
```

---

## CLI 配置（cli-config.yaml）

```yaml
# 复制此文件到 cli-config.yaml 并自定义
# 环境变量（.env）优先级更高

# 模型配置
model:
  default: "anthropic/claude-opus-4.6"
  provider: "auto"
  base_url: "https://openrouter.ai/api/v1"

# 终端配置
terminal:
  backend: "local"
  cwd: "."
  timeout: 180
```

---

## 配置管理命令

### 查看当前配置

```bash
# 查看所有配置
hermes config show

# 查看特定配置
hermes config get model.default
hermes config get terminal.backend
```

### 修改配置

```bash
# 设置默认模型
hermes config set model.default "anthropic/claude-sonnet-4-5"

# 更改终端后端
hermes config set terminal.backend "ssh"

# 设置 SSH 主机
hermes config set terminal.ssh_host "my-server.com"
```

### 重置配置

```bash
# 重置为默认值
hermes config reset model.default

# 重置所有配置
hermes config reset --all
```

---

## 配置验证

### 检查配置有效性

```bash
# 检查配置文件语法
hermes config validate

# 检查 API Keys
hermes auth check
```

### 测试连接

```bash
# 测试 LLM 连接
hermes model test

# 测试网关连接
hermes gateway test

# 测试工具连接
hermes tools test
```

---

## 安全最佳实践

### 1. API Key 管理

```bash
# ✅ 正确：使用 .env 文件
echo "OPENROUTER_API_KEY=sk-xxx" >> ~/.hermes/.env

# ❌ 错误：硬编码在代码中
# export OPENROUTER_API_KEY="sk-xxx"
```

### 2. 文件权限

```bash
# 设置 .env 文件权限（仅所有者可读写）
chmod 600 ~/.hermes/.env
chmod 600 ~/.hermes/config.yaml
```

### 3. 沙盒模式

```bash
# 启用沙盒模式（推荐）
hermes config set security.sandbox_mode "all"

# 限制文件系统访问
hermes config set security.fs_workspace_only "true"
```

### 4. DM 配对

```bash
# 启用 DM 配对（只允许授权用户）
hermes config set messaging.dm_policy "pairing"

# 查看已授权用户
hermes gateway list-paired
```

---

## 故障排除

### 配置不生效

```bash
# 1. 检查配置文件位置
ls -la ~/.hermes/

# 2. 检查配置文件语法
hermes config validate

# 3. 重启 Hermes
hermes restart
```

### API Key 无效

```bash
# 1. 检查 Key 是否正确
echo $OPENROUTER_API_KEY

# 2. 测试连接
hermes model test

# 3. 重新设置 Key
hermes config set openrouter.api_key "new-key"
```

### 终端后端无法连接

```bash
# SSH 后端
ssh -i ~/.ssh/id_rsa user@host

# Docker 后端
docker ps
docker images

# 检查配置
hermes config get terminal.backend
hermes config get terminal.ssh_host
```

---

## 配置示例

### 个人开发环境

```bash
# .env
OPENROUTER_API_KEY=sk-xxx
TELEGRAM_BOT_TOKEN=xxx:xxx

# config.yaml
model:
  default: "anthropic/claude-opus-4.6"
  provider: "auto"

terminal:
  backend: "local"
  cwd: "."

messaging:
  home_platform: "telegram"
  dm_policy: "pairing"
```

### 团队协作环境

```bash
# .env
OPENROUTER_API_KEY=sk-xxx
SLACK_BOT_TOKEN=xoxb-xxx
GITHUB_TOKEN=ghp_xxx

# config.yaml
model:
  default: "anthropic/claude-sonnet-4-5"
  provider: "openrouter"

terminal:
  backend: "docker"
  docker_image: "hermes-agent/team-env:latest"

worktree: true

messaging:
  home_platform: "slack"
  sync_cross_platform: true
```

### 研究环境

```bash
# .env
OPENROUTER_API_KEY=sk-xxx
EXA_API_KEY=xxx
HF_TOKEN=xxx

# config.yaml
model:
  default: "nousresearch/hermes-3-llama-3.1-405b"
  provider: "openrouter"

terminal:
  backend: "ssh"
  ssh_host: "gpu-cluster.example.com"
  ssh_user: "researcher"

smart_model_routing:
  enabled: true
  cheap_model:
    provider: openrouter
    model: "google/gemini-2.5-flash"
```

---

## 下一步

- [第六章：工具系统](06-tools.md) - 40+ 工具详解
- [第七章：技能系统](07-skills.md) - 自进化技能
- [第十三章：安全指南](13-security.md) - 安全最佳实践

---

*继续阅读：[工具系统 →](06-tools.md)*
