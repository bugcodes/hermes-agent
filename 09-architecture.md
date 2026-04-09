# 第九章：架构设计

## Hermes 系统架构概览

```
┌─────────────────────────────────────────────────────────────────────┐
│                        用户接口层                                     │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐   │
│  │   CLI   │  │Telegram │  │Discord  │  │ Slack   │  │ WhatsApp│   │
│  └────┬────┘  └────┬────┘  └────┬────┘  └────┬────┘  └────┬────┘   │
│       │            │            │            │            │         │
│       └────────────┴────────────┴────────────┴────────────┘         │
│                              │                                       │
│                      ┌───────▼───────┐                              │
│                      │  消息网关     │                              │
│                      │  Gateway      │                              │
│                      └───────┬───────┘                              │
└──────────────────────────────┼──────────────────────────────────────┘
                               │
┌──────────────────────────────┼──────────────────────────────────────┐
│                      核心 Agent 层                                   │
│                              │                                       │
│  ┌───────────────────────────▼───────────────────────────┐          │
│  │                  Agent 核心引擎                        │          │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐   │          │
│  │  │  LLM 接口   │  │  工具管理器  │  │  技能系统   │   │          │
│  │  └─────────────┘  └─────────────┘  └─────────────┘   │          │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐   │          │
│  │  │  记忆系统   │  │  会话管理   │  │  规划器     │   │          │
│  │  └─────────────┘  └─────────────┘  └─────────────┘   │          │
│  └───────────────────────────┬───────────────────────────┘          │
│                              │                                       │
└──────────────────────────────┼──────────────────────────────────────┘
                               │
┌──────────────────────────────┼──────────────────────────────────────┐
│                      后端执行层                                      │
│                              │                                       │
│  ┌─────────────┐  ┌─────────▼─────────┐  ┌─────────────┐           │
│  │  本地终端   │  │  远程终端 (SSH)   │  │ Docker 容器  │           │
│  └─────────────┘  └───────────────────┘  └─────────────┘           │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐                 │
│  │  Daytona    │  │   Modal     │  │ Singularity │                 │
│  └─────────────┘  └─────────────┘  └─────────────┘                 │
│                                                                      │
│  ┌─────────────────────────────────────────────────────────────┐    │
│  │                     外部服务                                 │    │
│  │  LLM Providers  │  Web Search  │  Storage  │  Messaging    │    │
│  └─────────────────────────────────────────────────────────────┘    │
└──────────────────────────────────────────────────────────────────────┘
```

---

## 核心组件

### 1. 消息网关（Gateway）

**职责：**
- 多平台消息收发
- 平台协议适配
- 消息队列管理
- 用户认证授权

**架构：**
```python
class MessageGateway:
    - Platform Adapters (Telegram, Discord, Slack...)
    - Message Queue (Async)
    - Session Manager
    - DM Policy Engine
    - Voice Transcription
```

**数据流：**
```
用户消息 → 平台适配器 → 消息队列 → Agent 核心
Agent 回复 → 消息队列 → 平台适配器 → 用户
```

---

### 2. Agent 核心引擎

**职责：**
- LLM 对话管理
- 工具调用协调
- 技能触发
- 记忆读写
- 任务规划

**核心循环：**
```
1. 接收用户输入
2. 读取相关记忆
3. LLM 分析意图
4. 决定工具/技能
5. 执行工具
6. 处理结果
7. 生成回复
8. 保存记忆
```

**组件：**
```python
class AgentCore:
    - LLM Interface (OpenRouter, Direct API)
    - Tool Manager (40+ tools)
    - Skill System (auto-trigger)
    - Memory System (FTS5 + Vector)
    - Planner (task decomposition)
    - Session Manager (context tracking)
```

---

### 3. 工具系统

**架构：**
```python
class ToolManager:
    - Tool Registry (tool name → implementation)
    - Toolsets (predefined tool groups)
    - Execution Engine (sync/async)
    - Result Cache
    - Rate Limiter
```

**工具分类：**
| 类别 | 工具数 | 示例 |
|------|--------|------|
| Web | 2 | web_search, web_extract |
| 文件 | 4 | read_file, write_file, patch, search_files |
| 终端 | 2 | terminal, process |
| 浏览器 | 10 | browser_navigate, browser_click... |
| 视觉 | 2 | vision_analyze, image_generate |
| 技能 | 3 | skills_list, skill_view, skill_manage |
| 记忆 | 2 | memory, session_search |
| 消息 | 1 | send_message |
| 定时 | 1 | cronjob |
| 代码 | 1 | execute_code |
| 委托 | 1 | delegate_task |
| 其他 | 12 | todo, clarify, tts, ha_*... |

---

### 4. 技能系统

**架构：**
```python
class SkillSystem:
    - Skill Registry (skill name → markdown file)
    - Trigger Detector (keyword/pattern matching)
    - Skill Executor (apply instructions)
    - Skill Improver (reflection → update)
    - Skill Market Interface (agentskills.io)
```

**技能生命周期：**
```
经验 → 反思 → 创建 → 使用 → 改进 → 持久化
                              ↓
                          市场分享
```

---

### 5. 记忆系统

**架构：**
```python
class MemorySystem:
    - Storage Backend (Markdown files)
    - FTS5 Index (full-text search)
    - Vector Index (optional, embeddings)
    - LLM Summarizer
    - Honcho Interface (optional)
    - Backup/Sync
```

**记忆类型：**
- 用户记忆（偏好、习惯）
- 项目记忆（上下文、配置）
- 笔记（临时记录）
- 会话历史（对话记录）
- Honcho 档案（结构化用户模型）

---

### 6. 终端后端

**架构：**
```python
class TerminalBackend:
    - Local Executor (subprocess)
    - SSH Executor (paramiko)
    - Docker Executor (docker-py)
    - Daytona Client (API)
    - Modal Client (SDK)
    - Singularity Executor
```

**后端对比：**

| 后端 | 隔离性 | 性能 | 成本 | 适用场景 |
|------|--------|------|------|----------|
| Local | 低 | 高 | 免费 | 个人开发 |
| SSH | 中 | 高 | 服务器成本 | 远程开发 |
| Docker | 高 | 中 | 免费 | 测试/隔离 |
| Daytona | 高 | 高 | $5+/月 | 云开发 |
| Modal | 高 | 高 | 按量付费 | 无服务器 |
| Singularity | 高 | 中 | 免费 | HPC |

---

## 数据流

### 完整请求流程

```
1. 用户发送消息
   ↓
2. 消息网关接收（平台适配）
   ↓
3. 消息入队（异步队列）
   ↓
4. Agent 核心出队处理
   ↓
5. 读取相关记忆（memory search）
   ↓
6. LLM 分析意图
   ↓
7. 触发技能（如果匹配）
   ↓
8. 决定工具调用
   ↓
9. 执行工具（终端/网络/文件...）
   ↓
10. 处理工具结果
    ↓
11. LLM 生成回复
    ↓
12. 保存记忆（关键信息）
    ↓
13. 回复入队
    ↓
14. 消息网关发送（平台适配）
    ↓
15. 用户收到回复
```

---

## 并发模型

### 异步架构

```python
# 主循环（异步）
async def main_loop():
    while True:
        # 处理消息队列
        messages = await message_queue.get_batch()
        
        # 并行处理多个会话
        tasks = [process_message(msg) for msg in messages]
        await asyncio.gather(*tasks)
        
        # 处理定时任务
        await cron_scheduler.tick()
        
        # 记忆持久化
        await memory_manager.persist()
```

### 会话隔离

```
会话 A ──→ Agent 实例 A ──→ 独立上下文
会话 B ──→ Agent 实例 B ──→ 独立上下文
会话 C ──→ Agent 实例 C ──→ 独立上下文
                    ↓
              共享记忆系统
```

### 子 Agent 委托

```
主 Agent
    │
    ├─→ 子 Agent A（任务 A，隔离上下文）
    ├─→ 子 Agent B（任务 B，隔离上下文）
    └─→ 子 Agent C（任务 C，隔离上下文）
            ↓
        结果聚合
```

---

## 配置系统

### 配置层次

```
1. 默认配置（代码中）
   ↓
2. 全局配置（~/.hermes/config.yaml）
   ↓
3. 环境变量（~/.hermes/.env）
   ↓
4. 会话配置（--config 标志）
   ↓
5. 运行时覆盖（hermes config set）
```

### 配置热重载

```bash
# 配置变更自动生效
hermes config set model.default "new-model"

# 手动重载配置
hermes config reload

# 查看配置来源
hermes config show --source
```

---

## 插件系统

### 插件架构

```python
class PluginManager:
    - Plugin Registry
    - Lifecycle Manager (load/unload)
    - Hook System (pre/post hooks)
    - Configuration Interface
```

### 内置插件

| 插件 | 功能 | 状态 |
|------|------|------|
| memory-honcho | Honcho 记忆后端 | ✅ |
| memory-vector | 向量搜索支持 | ✅ |
| tts-elevenlabs | ElevenLabs TTS | ✅ |
| tts-openai | OpenAI TTS | ✅ |
| homeassistant | 智能家居控制 | ✅ |
| rl-training | RL 训练环境 | ✅ |

### 开发插件

```python
# 插件模板
class MyPlugin(HermesPlugin):
    name = "my-plugin"
    version = "1.0.0"
    
    def on_load(self):
        # 插件加载时
        pass
    
    def on_unload(self):
        # 插件卸载时
        pass
    
    def get_tools(self):
        # 提供工具
        return [MyTool()]
    
    def get_hooks(self):
        # 注册钩子
        return {
            'pre_tool_call': self.before_tool,
            'post_tool_call': self.after_tool
        }
```

---

## 安全架构

### 沙盒模式

```
┌─────────────────────────────────────┐
│         沙盒环境                     │
│  ┌─────────────────────────────┐    │
│  │    Agent 代码               │    │
│  └─────────────────────────────┘    │
│              │                       │
│  ┌───────────▼───────────┐          │
│  │    系统调用过滤        │          │
│  └───────────┬───────────┘          │
│              │                       │
│  ┌───────────▼───────────┐          │
│  │    文件系统限制        │          │
│  │    (仅 workspace)      │          │
│  └───────────────────────┘          │
└─────────────────────────────────────┘
```

### 权限控制

```bash
# 工具权限
tools.allowed: ["web_search", "read_file"]
tools.disabled: ["terminal", "execute_code"]

# 文件系统权限
fs.workspace_only: true
fs.allowed_paths: ["~/projects", "/tmp"]

# 网络权限
network.allowed_hosts: ["api.example.com"]
network.blocked_ports: [22, 23, 3389]
```

### 命令审批

```
敏感命令 → 审批队列 → 用户确认 → 执行
    ↓
无需审批命令 → 直接执行

审批模式：
- always: 所有命令审批
- sensitive: 仅敏感命令
- off: 无需审批
```

---

## 性能优化

### 缓存策略

```python
# 工具结果缓存
class ToolCache:
    - LRU Cache (最近使用)
    - TTL Cache (时间过期)
    - Semantic Cache (相似查询)

# 缓存命中率：~60%
# 平均延迟降低：~40%
```

### 批量处理

```python
# 批量工具调用
async def batch_tools(calls):
    # 并行执行独立调用
    results = await asyncio.gather(*calls)
    return results

# 批量记忆写入
async def batch_memory_writes(entries):
    # 合并写入，减少 I/O
    await memory_store.batch_put(entries)
```

### 智能路由

```yaml
# 简单请求 → 便宜模型
smart_model_routing:
  enabled: true
  max_simple_chars: 160
  cheap_model: "google/gemini-2.5-flash"

# 复杂请求 → 主模型
# 默认模型：anthropic/claude-opus-4.6
```

---

## 监控与日志

### 日志级别

```bash
# 设置日志级别
hermes config set logging.level "debug"

# 日志级别：
# - error: 错误
# - warn: 警告
# - info: 信息（默认）
# - debug: 调试
# - trace: 追踪
```

### 指标收集

```python
# 收集指标
metrics = {
    'tool_calls_total': Counter,
    'tool_latency_seconds': Histogram,
    'memory_reads_total': Counter,
    'session_count': Gauge,
    'skill_triggers_total': Counter,
}
```

### 日志分析

```bash
# 查看工具使用统计
hermes logs --stats tools

# 查看会话历史
hermes logs --sessions --limit 10

# 导出日志
hermes logs export --format json --output logs.json
```

---

## 扩展性

### 水平扩展

```
负载均衡器
    │
    ├─→ Hermes 实例 1
    ├─→ Hermes 实例 2
    ├─→ Hermes 实例 3
    ↓
共享记忆存储（S3/数据库）
```

### 垂直扩展

```bash
# 增加模型能力
hermes config set model.default "larger-model"

# 增加工具
hermes plugins install new-tool-plugin

# 增加技能
hermes skills install market-skill
```

---

## 下一步

- [第十章：开发者指南](10-developer-guide.md) - 开发技能
- [第十一章：MCP 集成](11-mcp-integration.md) - MCP 协议
- [第十二章：定时任务](12-cron-scheduling.md) - cron 调度

---

*继续阅读：[开发者指南 →](10-developer-guide.md)*
