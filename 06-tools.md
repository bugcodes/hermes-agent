# 第六章：工具系统

## 什么是工具？

工具是 Hermes 与外部世界交互的能力。每个工具都是一个函数，让 Agent 能够：

- 🔍 搜索网络
- 💻 执行代码
- 📁 操作文件
- 🌐 自动化浏览器
- 💬 发送消息
- 🎨 生成图片
- 📅 管理定时任务
- 🏠 控制智能家居

---

## 工具分类

### 核心工具（所有平台通用）

| 工具 | 功能 | 状态 |
|------|------|------|
| `web_search` | AI 原生网络搜索 | ✅ |
| `web_extract` | 网页内容提取 | ✅ |
| `terminal` | 终端命令执行 | ✅ |
| `process` | 进程管理 | ✅ |
| `read_file` | 读取文件 | ✅ |
| `write_file` | 写入文件 | ✅ |
| `patch` | 文件补丁（模糊匹配） | ✅ |
| `search_files` | 文件/内容搜索 | ✅ |
| `vision_analyze` | 图像分析 | ✅ |
| `image_generate` | 图像生成 | ✅ |
| `text_to_speech` | 文本转语音 | ✅ |
| `todo` | 任务规划 | ✅ |
| `memory` | 持久化记忆 | ✅ |
| `session_search` | 会话历史搜索 | ✅ |
| `clarify` | 澄清问题 | ✅ |
| `execute_code` | 代码执行 | ✅ |
| `delegate_task` | 任务委托 | ✅ |
| `cronjob` | 定时任务管理 | ✅ |
| `send_message` | 跨平台消息 | ✅ |

### 浏览器自动化工具

| 工具 | 功能 |
|------|------|
| `browser_navigate` | 导航到 URL |
| `browser_snapshot` | 获取页面快照 |
| `browser_click` | 点击元素 |
| `browser_type` | 输入文本 |
| `browser_scroll` | 滚动页面 |
| `browser_back` | 返回上一页 |
| `browser_press` | 长按元素 |
| `browser_get_images` | 获取页面图片 |
| `browser_vision` | 视觉分析页面 |
| `browser_console` | 执行 JavaScript |

### 技能管理工具

| 工具 | 功能 |
|------|------|
| `skills_list` | 列出所有技能 |
| `skill_view` | 查看技能详情 |
| `skill_manage` | 创建/编辑/删除技能 |

### 智能家居工具（Home Assistant）

| 工具 | 功能 |
|------|------|
| `ha_list_entities` | 列出实体 |
| `ha_get_state` | 获取状态 |
| `ha_list_services` | 列出服务 |
| `ha_call_service` | 调用服务 |

### RL 训练工具（研究用）

| 工具 | 功能 |
|------|------|
| `rl_list_environments` | 列出环境 |
| `rl_select_environment` | 选择环境 |
| `rl_get_current_config` | 获取配置 |
| `rl_edit_config` | 编辑配置 |
| `rl_start_training` | 开始训练 |
| `rl_check_status` | 检查状态 |
| `rl_stop_training` | 停止训练 |
| `rl_get_results` | 获取结果 |
| `rl_list_runs` | 列出运行 |
| `rl_test_inference` | 测试推理 |

---

## 工具集（Toolsets）

工具集是预定义的工具组合，用于特定场景。

### 内置工具集

| 工具集 | 包含工具 | 用途 |
|--------|----------|------|
| `web` | web_search, web_extract | 网络研究 |
| `search` | web_search | 仅搜索 |
| `vision` | vision_analyze | 图像分析 |
| `image_gen` | image_generate | 图像生成 |
| `terminal` | terminal, process | 终端执行 |
| `file` | read_file, write_file, patch, search_files | 文件操作 |
| `browser` | 10 个浏览器工具 | 浏览器自动化 |
| `skills` | skills_list, skill_view, skill_manage | 技能管理 |
| `cronjob` | cronjob | 定时任务 |
| `messaging` | send_message | 跨平台消息 |
| `tts` | text_to_speech | 语音合成 |
| `todo` | todo | 任务规划 |
| `memory` | memory | 持久化记忆 |
| `session_search` | session_search | 会话搜索 |
| `clarify` | clarify | 澄清问题 |
| `code_execution` | execute_code | 代码执行 |
| `delegation` | delegate_task | 任务委托 |
| `homeassistant` | 4 个 HA 工具 | 智能家居 |
| `rl` | 10 个 RL 工具 | 强化学习 |

### 使用工具集

```bash
# 指定工具集启动
hermes --toolset web

# 多个工具集
hermes --toolset web,browser,terminal

# 在配置中设置默认工具集
hermes config set default_toolset "full_stack"
```

### 自定义工具集

在 `~/.hermes/config.yaml` 中定义：

```yaml
toolsets:
  my_research:
    description: "我的研究工具集"
    tools:
      - web_search
      - web_extract
      - browser_navigate
      - browser_snapshot
      - read_file
      - write_file
    includes: []  # 可以包含其他工具集
```

---

## 核心工具详解

### 1. Web 搜索（web_search）

**功能：** AI 原生网络搜索，返回结构化结果

**示例：**
```
用户：搜索最新的 AI Agent 框架

Hermes: 使用 web_search 工具搜索...
搜索结果：
1. LangChain - https://langchain.com
2. AutoGen - https://microsoft.github.io/autogen
3. Hermes Agent - https://nousresearch.com/hermes-agent
```

**参数：**
- `query` - 搜索关键词
- `num_results` - 结果数量（默认 10）
- `time_range` - 时间范围（可选）

---

### 2. 网页提取（web_extract）

**功能：** 提取网页主要内容，去除广告和导航

**示例：**
```
用户：提取这篇文章的主要内容
URL: https://example.com/article

Hermes: 使用 web_extract 工具...
提取内容：
[文章标题]
[正文内容]
[作者信息]
```

---

### 3. 终端执行（terminal）

**功能：** 在指定后端执行 shell 命令

**后端选项：**
- `local` - 本地执行
- `ssh` - 远程服务器
- `docker` - Docker 容器

**示例：**
```
用户：列出当前目录的文件

Hermes: 执行 terminal 工具...
$ ls -la
total 48
drwxr-xr-x  5 user  staff   160 Apr 9 10:00 .
drwxr-xr-x  3 user  staff    96 Apr 9 09:00 ..
```

**安全特性：**
- 超时限制（默认 180 秒）
- 工作目录限制
- 沙盒模式（可选）

---

### 4. 文件操作（read_file / write_file / patch）

**read_file：**
```
用户：读取 package.json

Hermes: 使用 read_file 工具...
{
  "name": "my-project",
  "version": "1.0.0",
  "dependencies": {...}
}
```

**write_file：**
```
用户：创建一个 README.md 文件

Hermes: 使用 write_file 工具...
已创建：README.md
```

**patch（模糊匹配）：**
```
用户：把 version 改成 2.0.0

Hermes: 使用 patch 工具...
已更新：package.json
- "version": "1.0.0"
+ "version": "2.0.0"
```

---

### 5. 视觉分析（vision_analyze）

**功能：** 分析图像内容

**示例：**
```
用户：[发送图片] 这是什么？

Hermes: 使用 vision_analyze 工具...
这是一张日落时分的海滩照片：
- 天空：橙红色渐变
- 海面：平静，有倒影
- 前景：沙滩和岩石
- 时间：约傍晚 6-7 点
```

---

### 6. 图像生成（image_generate）

**功能：** 根据描述生成图像

**示例：**
```
用户：生成一张科技感的 AI 助手图片

Hermes: 使用 image_generate 工具...
正在生成图像...
[图像已生成]
```

**参数：**
- `prompt` - 图像描述
- `size` - 尺寸（默认 1024x1024）
- `style` - 风格（可选）

---

### 7. 浏览器自动化（browser_*）

**完整工作流示例：**

```
用户：帮我在这个网站上找到定价页面

Hermes: 
1. browser_navigate: https://example.com
2. browser_snapshot: 获取页面结构
3. browser_click: 点击"Pricing"链接
4. browser_snapshot: 确认定价页面
5. 返回结果：https://example.com/pricing
```

**高级功能：**
- 支持 iframe
- 长按操作（browser_press）
- 视觉导航（browser_vision）
- JavaScript 执行（browser_console）

---

### 8. 任务委托（delegate_task）

**功能：** 创建子 Agent 处理复杂子任务

**示例：**
```
用户：分析这个 GitHub 仓库的代码质量

Hermes: 委托给子 Agent 处理...
[子 Agent 创建]
[子 Agent 执行分析]
[子 Agent 返回结果]

分析报告：
- 代码覆盖率：85%
- 代码风格：符合 PEP8
- 潜在问题：3 个
- 建议：...
```

**优势：**
- 隔离上下文
- 并行执行
- 零上下文成本

---

### 9. 代码执行（execute_code）

**功能：** 运行 Python 脚本调用工具

**示例：**
```python
# 批量处理文件
import os

for file in os.listdir('.'):
    if file.endswith('.md'):
        # 调用工具处理
        process_file(file)
```

**优势：**
- 减少 LLM 往返次数
- 适合批量操作
- 可编程控制

---

### 10. 定时任务（cronjob）

**功能：** 创建和管理定时任务

**命令：**
```bash
# 创建定时任务
hermes cronjob create "每天 9 点发送日报" "0 9 * * *"

# 列出所有任务
hermes cronjob list

# 暂停任务
hermes cronjob pause <id>

# 恢复任务
hermes cronjob resume <id>

# 删除任务
hermes cronjob remove <id>
```

**示例任务：**
- 每日报告（9:00 AM）
- 夜间备份（2:00 AM）
- 每周审计（周日 21:00）
- 心跳检查（每 30 分钟）

---

### 11. 跨平台消息（send_message）

**功能：** 发送消息到任意支持的平台

**支持平台：**
- Telegram
- Discord
- Slack
- WhatsApp
- Signal
- Email
- SMS

**示例：**
```
用户：发送消息到 Telegram 群组

Hermes: 使用 send_message 工具...
消息已发送：Telegram @group
```

---

### 12. 记忆系统（memory）

**功能：** 跨会话持久化记忆

**记忆类型：**
- 个人笔记
- 用户模型
- 项目上下文
- 技能知识

**示例：**
```
用户：记住这个项目使用 Python 3.11

Hermes: 已保存到记忆...
[记忆已存储]

[下次会话]
用户：这个项目用什么版本？
Hermes: 根据记忆，这个项目使用 Python 3.11
```

---

### 13. 会话搜索（session_search）

**功能：** 搜索历史对话

**示例：**
```
用户：我之前说过关于 Docker 的内容

Hermes: 使用 session_search 工具...
找到 3 条相关对话：

1. [2026-04-01] Docker 配置讨论
   "我建议使用 nikolaik/python-nodejs 镜像..."

2. [2026-03-28] Docker 部署问题
   "挂载工作目录到 /workspace..."

3. [2026-03-25] Docker 安全问题
   "启用沙盒模式..."
```

---

### 14. 澄清问题（clarify）

**功能：** 向用户提出澄清问题

**类型：**
- 多项选择
- 开放式问题

**示例：**
```
用户：帮我优化代码

Hermes: 使用 clarify 工具...
请问你想优化哪方面？

A) 性能优化
B) 代码可读性
C) 安全性
D) 其他（请说明）
```

---

## 工具调用流程

### 单次调用

```
用户请求
    ↓
LLM 分析 → 决定使用工具
    ↓
工具执行
    ↓
结果返回 LLM
    ↓
LLM 生成回复
    ↓
用户收到回复
```

### 多次调用（复杂任务）

```
用户请求
    ↓
LLM 分析 → 工具 1
    ↓
工具 1 结果 → LLM
    ↓
LLM 分析 → 工具 2
    ↓
工具 2 结果 → LLM
    ↓
...（多次往返）
    ↓
最终回复
```

### 代码执行优化

```
用户请求
    ↓
LLM 生成 Python 脚本
    ↓
execute_code 执行
    ↓
脚本调用多个工具
    ↓
一次性返回所有结果
    ↓
最终回复
```

**优势：** 减少 LLM 往返次数，降低成本和延迟

---

## 工具安全

### 沙盒模式

```bash
# 启用沙盒
hermes config set security.sandbox_mode "all"

# 沙盒级别
# "all" - 所有会话沙盒化
# "non-main" - 仅非主会话
# "off" - 关闭沙盒
```

### 工作区限制

```bash
# 仅允许访问工作区文件
hermes config set security.fs_workspace_only "true"

# 设置工作区
hermes config set workspace.path "~/hermes-workspace"
```

### 命令审批

```bash
# 敏感命令需要审批
hermes config set security.require_approval "true"

# 审批模式
# "always" - 始终审批
# "sensitive" - 仅敏感命令
# "off" - 无需审批
```

### 工具权限

```bash
# 禁用特定工具
hermes config set tools.disabled ["terminal", "execute_code"]

# 只允许特定工具
hermes config set tools.allowed ["web_search", "read_file"]
```

---

## 工具性能优化

### 1. 批量操作

```python
# ❌ 低效：逐个处理
for file in files:
    read_file(file)

# ✅ 高效：批量处理
read_files_batch(files)
```

### 2. 缓存结果

```bash
# 启用结果缓存
hermes config set tools.cache_enabled "true"
hermes config set tools.cache_ttl "3600"  # 1 小时
```

### 3. 并行执行

```python
# 使用子 Agent 并行
delegate_task("分析文件 A")
delegate_task("分析文件 B")
delegate_task("分析文件 C")
```

### 4. 智能路由

```yaml
# 简单请求使用便宜模型
smart_model_routing:
  enabled: true
  max_simple_chars: 160
  cheap_model: "google/gemini-2.5-flash"
```

---

## 故障排除

### 工具无法调用

```bash
# 1. 检查工具是否启用
hermes tools list

# 2. 检查 API Key
hermes auth check

# 3. 测试工具
hermes tools test web_search
```

### 工具执行超时

```bash
# 增加超时时间
hermes config set tools.timeout "300"

# 检查后端状态
hermes gateway status
```

### 工具结果异常

```bash
# 查看详细日志
hermes logs --tool web_search

# 重置工具配置
hermes config reset tools
```

---

## 最佳实践

### 1. 选择合适的工具集

- **研究任务：** `web`, `browser`, `file`
- **编码任务：** `terminal`, `file`, `code_execution`
- **创意任务：** `image_gen`, `tts`, `vision`
- **自动化任务：** `cronjob`, `messaging`, `delegation`

### 2. 安全优先

- 始终启用沙盒模式
- 限制文件系统访问
- 敏感命令要求审批
- 定期审查工具权限

### 3. 性能优化

- 批量操作优于循环调用
- 使用代码执行减少往返
- 启用结果缓存
- 合理使用子 Agent 委托

### 4. 成本控制

- 简单任务使用便宜模型
- 缓存重复查询结果
- 避免不必要的工具调用
- 监控工具使用量

---

## 下一步

- [第七章：技能系统](07-skills.md) - 自进化技能
- [第八章：记忆系统](08-memory.md) - 持久化记忆
- [第九章：架构设计](09-architecture.md) - 系统架构

---

*继续阅读：[技能系统 →](07-skills.md)*
