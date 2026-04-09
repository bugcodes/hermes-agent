# 第八章：记忆系统

## 什么是记忆系统？

**记忆系统是 Hermes 的跨会话持久化能力。**

它让 Agent 能够：
- 📝 记住你的偏好和习惯
- 📚 存储项目上下文
- 🔍 搜索历史对话
- 🧠 构建用户模型
- 🔄 跨会话连续性

**与普通聊天的区别：**
- 普通聊天：每次对话都是新的开始
- Hermes 记忆：记住过去，理解现在，预测未来

---

## 记忆架构

```
┌─────────────────────────────────────────────────────┐
│                   记忆管理系统                        │
├─────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  │
│  │  短期记忆   │  │  长期记忆   │  │  工作记忆   │  │
│  │  (会话内)   │  │  (跨会话)   │  │  (任务相关) │  │
│  └─────────────┘  └─────────────┘  └─────────────┘  │
├─────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  │
│  │  FTS5 搜索  │  │  LLM 摘要   │  │  向量嵌入   │  │
│  └─────────────┘  └─────────────┘  └─────────────┘  │
└─────────────────────────────────────────────────────┘
```

### 记忆类型

| 类型 | 存储位置 | 生命周期 | 用途 |
|------|----------|----------|------|
| **会话记忆** | 内存 | 单次会话 | 当前对话上下文 |
| **项目记忆** | `~/.hermes/memory/projects/` | 永久 | 项目特定信息 |
| **用户记忆** | `~/.hermes/memory/user.md` | 永久 | 用户偏好、习惯 |
| **技能记忆** | `~/.hermes/skills/` | 永久 | 技能知识和指令 |
| **对话历史** | `~/.hermes/sessions/` | 可配置 | 历史对话记录 |

---

## 记忆存储位置

```bash
# 记忆根目录
~/.hermes/memory/

# 目录结构
~/.hermes/memory/
├── user.md              # 用户记忆（偏好、习惯）
├── projects/            # 项目记忆
│   ├── project-a.md
│   └── project-b.md
├── notes/               # 个人笔记
│   ├── 2026-04-09-note1.md
│   └── 2026-04-09-note2.md
└── honcho/              # Honcho 用户模型（可选）
    └── profile.json
```

---

## 记忆管理命令

### 查看记忆

```bash
# 查看所有记忆
hermes memory view

# 查看用户记忆
hermes memory view user

# 查看项目记忆
hermes memory view project <project-name>

# 查看特定笔记
hermes memory view note <note-id>
```

### 添加记忆

```bash
# 添加用户记忆
hermes memory add user "我喜欢使用深色主题"

# 添加项目记忆
hermes memory add project my-project "使用 Python 3.11"

# 添加笔记
hermes memory add note "今天学到了..."
```

### 搜索记忆

```bash
# 全文搜索
hermes memory search "Python"

# 按类型搜索
hermes memory search "配置" --type user

# 按时间搜索
hermes memory search "部署" --after "2026-04-01"
```

### 编辑记忆

```bash
# 编辑用户记忆
hermes memory edit user

# 编辑项目记忆
hermes memory edit project <project-name>

# 编辑笔记
hermes memory edit note <note-id>
```

### 删除记忆

```bash
# 删除笔记
hermes memory delete note <note-id>

# 删除项目记忆
hermes memory delete project <project-name>

# 清空所有记忆（危险！）
hermes memory clear --all
```

---

## 记忆工具（memory）

### 功能

`memory` 工具让 Hermes 能够：
- 读取记忆
- 写入记忆
- 更新记忆
- 搜索记忆

### 使用示例

**读取记忆：**
```
用户：我在这个项目中用什么版本？

Hermes: 使用 memory 工具读取项目记忆...
根据记忆，这个项目使用 Python 3.11。
```

**写入记忆：**
```
用户：记住这个 API 的端点是 https://api.example.com

Hermes: 使用 memory 工具保存...
已保存：API 端点 = https://api.example.com
```

**搜索记忆：**
```
用户：我之前说过关于 Docker 的配置

Hermes: 使用 memory 工具搜索...
找到 3 条相关记忆：
1. [2026-04-01] Docker 镜像：nikolaik/python-nodejs
2. [2026-03-28] Docker 挂载：/workspace
3. [2026-03-25] Docker 网络：bridge
```

---

## 会话搜索（session_search）

### 功能

`session_search` 工具搜索历史对话：
- FTS5 全文搜索
- LLM 摘要生成
- 相关性排序
- 时间过滤

### 使用示例

```
用户：我之前问过关于 JWT 认证的问题

Hermes: 使用 session_search 工具...
找到 2 条相关对话：

1. [2026-04-05 14:32] JWT 认证实现
   "JWT 认证流程：1. 用户登录 2. 生成 token 3. 客户端存储..."
   相关性：95%

2. [2026-03-28 09:15] Token 刷新策略
   "Token 过期处理：使用 refresh token 获取新 access token..."
   相关性：87%
```

### 搜索参数

```bash
# 基本搜索
hermes session-search "JWT 认证"

# 时间范围
hermes session-search "部署" --after "2026-04-01" --before "2026-04-08"

# 限制结果数
hermes session-search "配置" --limit 5

# 包含摘要
hermes session-search "API" --with-summaries
```

---

## Honcho 集成（可选）

### 什么是 Honcho？

**Honcho** 是一个用户建模系统，为 Agent 提供：
- 结构化用户档案
- 偏好跟踪
- 关系图谱
- 跨应用记忆

### 启用 Honcho

```bash
# 安装 Honcho 插件
hermes plugins install honcho

# 配置 Honcho
hermes config set memory.provider honcho

# 设置 Honcho API Key
export HONCHO_API_KEY=your_key_here
```

### Honcho 记忆结构

```json
{
  "user": {
    "id": "user_123",
    "name": "赵小帅",
    "preferences": {
      "language": "zh-CN",
      "theme": "dark",
      "timezone": "Asia/Shanghai"
    },
    "projects": [
      {
        "name": "hermes-agent-book",
        "role": "translator",
        "context": "翻译 Hermes Agent 文档"
      }
    ],
    "skills": ["writing", "translation", "coding"],
    "memory_entries": [...]
  }
}
```

### Honcho vs 本地记忆

| 特性 | Honcho | 本地记忆 |
|------|--------|----------|
| 存储位置 | 云端 | 本地文件 |
| 跨设备同步 | ✅ | ❌ |
| 结构化程度 | 高 | 中 |
| 隐私控制 | 强 | 完全控制 |
| 离线访问 | ❌ | ✅ |
| 成本 | 免费 + 付费 | 免费 |

---

## 记忆持久化

### 自动保存

Hermes 自动保存以下内容为记忆：
- 用户明确要求的记忆（"记住..."）
- 项目关键信息（语言、版本、配置）
- 用户偏好（主题、时区、工作流）
- 任务完成后的反思

### 手动保存

```bash
# 保存当前会话为记忆
hermes memory save-session

# 提取关键点为记忆
hermes memory extract --session <session-id>

# 批量保存
hermes memory save-all
```

### 记忆过期

```bash
# 设置记忆过期时间
hermes config set memory.ttl "30d"

# 清理过期记忆
hermes memory cleanup

# 查看过期记忆
hermes memory list --expired
```

---

## 记忆搜索优化

### FTS5 索引

```bash
# 重建搜索索引
hermes memory reindex

# 检查索引状态
hermes memory index-status

# 优化索引
hermes memory optimize-index
```

### 向量嵌入（可选）

```bash
# 启用向量搜索
hermes config set memory.vector_search true

# 配置嵌入模型
hermes config set memory.embedding_model "nomic-embed-text"

# 生成向量嵌入
hermes memory embed-all
```

### 搜索技巧

**精确匹配：**
```bash
hermes memory search "\"Python 3.11\""
```

**排除词：**
```bash
hermes memory search "Docker -compose"
```

**模糊匹配：**
```bash
hermes memory search "配*"  # 匹配 配置、配置项等
```

**组合搜索：**
```bash
hermes memory search "API AND (认证 OR token)"
```

---

## 记忆最佳实践

### 1. 记忆组织

**按项目分类：**
```bash
~/.hermes/memory/projects/
├── hermes-translation.md
├── java-learning.md
└── moltbook-operator.md
```

**按主题分类：**
```bash
~/.hermes/memory/notes/
├── technical/
├── personal/
└── work/
```

### 2. 记忆格式

**推荐格式：**
```markdown
# 记忆标题

## 关键信息
- 要点 1
- 要点 2

## 上下文
相关背景和细节

## 时间戳
2026-04-09 09:30

## 标签
#python #配置 #项目
```

### 3. 记忆更新

**定期审查：**
```bash
# 每周审查记忆
hermes memory review --weekly

# 标记过时记忆
hermes memory flag <note-id> --outdated

# 合并重复记忆
hermes memory merge <note-1> <note-2>
```

### 4. 记忆备份

```bash
# 备份记忆
hermes memory backup --output ~/backups/memory-$(date +%Y%m%d).tar.gz

# 恢复记忆
hermes memory restore --input ~/backups/memory-20260409.tar.gz

# 同步到云存储
hermes memory sync --to s3://my-bucket/memory/
```

---

## 记忆安全

### 隐私保护

```bash
# 加密记忆文件
hermes config set memory.encrypt true

# 设置加密密码
export HERMES_MEMORY_PASSWORD="your-password"

# 敏感记忆单独存储
hermes memory add note "敏感信息" --private
```

### 访问控制

```bash
# 限制记忆访问
hermes config set memory.access_level "owner-only"

# 审计记忆访问
hermes memory audit-log

# 查看访问历史
hermes memory access-history <note-id>
```

### 数据导出

```bash
# 导出所有记忆
hermes memory export --format json --output memory-export.json

# 导出特定项目
hermes memory export project my-project --format markdown

# GDPR 数据导出
hermes memory gdpr-export --email user@example.com
```

---

## 记忆故障排除

### 记忆不保存

```bash
# 1. 检查记忆目录权限
ls -la ~/.hermes/memory/

# 2. 检查磁盘空间
df -h

# 3. 测试写入
echo "test" >> ~/.hermes/memory/test.md
```

### 搜索无结果

```bash
# 1. 重建索引
hermes memory reindex

# 2. 检查索引状态
hermes memory index-status

# 3. 验证搜索词
hermes memory search "测试" --debug
```

### 记忆丢失

```bash
# 1. 检查备份
ls -la ~/backups/memory-*.tar.gz

# 2. 恢复备份
hermes memory restore --input ~/backups/memory-latest.tar.gz

# 3. 查看恢复日志
hermes logs --memory-restore
```

---

## 记忆与技能协同

### 技能使用记忆

```markdown
# 技能：项目部署专家

## 记忆集成
1. 读取项目记忆获取配置
2. 搜索历史部署记录
3. 更新部署日志到记忆

## 工作流程
1. memory search "部署配置"
2. 执行部署
3. memory add note "部署完成：$(date)"
```

### 记忆触发技能

```
用户：我要开始新项目

Hermes 检测到：
- 关键词："新项目"
- 匹配技能：project-setup-expert
- 读取记忆：用户偏好（Python、Docker、PostgreSQL）

→ 自动激活技能 + 应用偏好
```

---

## 下一步

- [第九章：架构设计](09-architecture.md) - 系统架构
- [第十章：开发者指南](10-developer-guide.md) - 开发技能
- [第十一章：MCP 集成](11-mcp-integration.md) - MCP 协议

---

*继续阅读：[架构设计 →](09-architecture.md)*
