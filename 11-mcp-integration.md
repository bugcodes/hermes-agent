# 第十一章：MCP 集成

## 什么是 MCP？

**MCP（Model Context Protocol）** 是一个开放协议，用于：
- 🔌 统一 AI 模型与外部数据的连接
- 📡 标准化上下文提供
- 🔗 跨平台工具互操作
- 🧩 模块化扩展

**Hermes + MCP：**
- 访问 MCP 服务器提供的工具
- 读取 MCP 服务器提供的资源
- 使用 MCP 服务器提供的提示词
- 与任何 MCP 兼容的服务交互

---

## MCP 架构

```
┌─────────────────────────────────────────────────────┐
│                  Hermes Agent                        │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  │
│  │   Tools     │  │  Resources  │  │   Prompts   │  │
│  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘  │
│         │                │                │          │
│         └────────────────┼────────────────┘          │
│                          │                           │
│              ┌───────────▼───────────┐              │
│              │    MCP Client         │              │
│              └───────────┬───────────┘              │
└──────────────────────────┼──────────────────────────┘
                           │ MCP Protocol
┌──────────────────────────┼──────────────────────────┐
│              ┌───────────▼───────────┐              │
│              │    MCP Server         │              │
│              └───────────┬───────────┘              │
│                          │                           │
│         ┌────────────────┼────────────────┐         │
│         │                │                │         │
│  ┌──────▼──────┐  ┌──────▼──────┐  ┌──────▼──────┐  │
│  │   Tools     │  │  Resources  │  │   Prompts   │  │
│  └─────────────┘  └─────────────┘  └─────────────┘  │
│                                                       │
│              MCP Server 实现                           │
│              (文件系统、数据库、API 等)                  │
└───────────────────────────────────────────────────────┘
```

---

## MCP 核心概念

### 1. Tools（工具）

**定义：** MCP 服务器暴露的可执行函数

**示例：**
```json
{
  "name": "filesystem.read_file",
  "description": "读取文件内容",
  "inputSchema": {
    "type": "object",
    "properties": {
      "path": {
        "type": "string",
        "description": "文件路径"
      }
    },
    "required": ["path"]
  }
}
```

**在 Hermes 中使用：**
```bash
# 列出 MCP 工具
hermes mcp tools list

# 调用 MCP 工具
hermes mcp tools call filesystem.read_file --path "/etc/hosts"
```

---

### 2. Resources（资源）

**定义：** MCP 服务器提供的数据源

**示例：**
```json
{
  "uri": "file:///etc/hosts",
  "name": "Hosts File",
  "description": "System hosts file",
  "mimeType": "text/plain"
}
```

**在 Hermes 中使用：**
```bash
# 列出 MCP 资源
hermes mcp resources list

# 读取 MCP 资源
hermes mcp resources read file:///etc/hosts
```

---

### 3. Prompts（提示词）

**定义：** MCP 服务器提供的预定义提示词模板

**示例：**
```json
{
  "name": "code_review",
  "description": "代码审查提示词",
  "arguments": [
    {
      "name": "code",
      "description": "要审查的代码",
      "required": true
    }
  ]
}
```

**在 Hermes 中使用：**
```bash
# 列出 MCP 提示词
hermes mcp prompts list

# 使用 MCP 提示词
hermes mcp prompts use code_review --code "def hello():..."
```

---

## 内置 MCP 服务器

### 1. 文件系统服务器

```bash
# 启动文件系统 MCP 服务器
hermes mcp start filesystem --root ~/projects

# 可用工具
- read_file: 读取文件
- write_file: 写入文件
- list_directory: 列出目录
- search_files: 搜索文件
```

**配置：**
```yaml
mcp:
  servers:
    filesystem:
      command: "npx"
      args: ["-y", "@modelcontextprotocol/server-filesystem", "~/projects"]
      enabled: true
```

---

### 2. Git 服务器

```bash
# 启动 Git MCP 服务器
hermes mcp start git --repo ~/projects/my-repo

# 可用工具
- git_status: 查看状态
- git_diff: 查看差异
- git_commit: 提交更改
- git_log: 查看日志
- git_branch: 管理分支
```

**配置：**
```yaml
mcp:
  servers:
    git:
      command: "npx"
      args: ["-y", "@modelcontextprotocol/server-git"]
      env:
        REPO_PATH: "~/projects/my-repo"
      enabled: true
```

---

### 3. 数据库服务器

```bash
# 启动 PostgreSQL MCP 服务器
hermes mcp start postgres --connection "postgresql://user:pass@localhost/db"

# 可用工具
- query: 执行 SQL 查询
- list_tables: 列出表
- describe_table: 描述表结构
- insert: 插入数据
- update: 更新数据
```

**配置：**
```yaml
mcp:
  servers:
    postgres:
      command: "npx"
      args: ["-y", "@modelcontextprotocol/server-postgres"]
      env:
        DATABASE_URL: "postgresql://user:pass@localhost/db"
      enabled: true
```

---

### 4. GitHub 服务器

```bash
# 启动 GitHub MCP 服务器
hermes mcp start github --token $GITHUB_TOKEN

# 可用工具
- list_issues: 列出问题
- create_issue: 创建问题
- list_prs: 列出 PR
- create_pr: 创建 PR
- get_file: 获取文件
- update_file: 更新文件
```

**配置：**
```yaml
mcp:
  servers:
    github:
      command: "npx"
      args: ["-y", "@modelcontextprotocol/server-github"]
      env:
        GITHUB_TOKEN: "$GITHUB_TOKEN"
      enabled: true
```

---

### 5. 浏览器服务器

```bash
# 启动浏览器 MCP 服务器
hermes mcp start browser

# 可用工具
- navigate: 导航到 URL
- screenshot: 截图
- click: 点击元素
- type: 输入文本
- evaluate: 执行 JavaScript
```

**配置：**
```yaml
mcp:
  servers:
    browser:
      command: "npx"
      args: ["-y", "@modelcontextprotocol/server-browser"]
      enabled: true
```

---

## 配置 MCP 服务器

### 配置文件位置

```bash
~/.hermes/mcp.yaml
```

### 配置示例

```yaml
mcp:
  # 全局设置
  enabled: true
  timeout: 30  # 秒
  
  # 服务器列表
  servers:
    # 文件系统服务器
    filesystem:
      command: "npx"
      args: ["-y", "@modelcontextprotocol/server-filesystem"]
      args: ["~/projects", "~/documents"]
      enabled: true
      timeout: 60
      
    # Git 服务器
    git:
      command: "npx"
      args: ["-y", "@modelcontextprotocol/server-git"]
      env:
        REPO_PATH: "~/projects/hermes-agent"
      enabled: true
      
    # 自定义服务器
    my-custom-server:
      command: "python"
      args: ["-m", "my_mcp_server"]
      env:
        API_KEY: "$MY_API_KEY"
      enabled: true
```

---

## 使用 MCP 工具

### 列出可用工具

```bash
# 列出所有 MCP 工具
hermes mcp tools list

# 列出特定服务器的工具
hermes mcp tools list --server filesystem

# 搜索工具
hermes mcp tools search "file"
```

### 调用工具

```bash
# 基本调用
hermes mcp tools call filesystem.read_file --path "/etc/hosts"

# 带多个参数
hermes mcp tools call filesystem.write_file \
  --path "./test.txt" \
  --content "Hello World"

# JSON 输出
hermes mcp tools call git.status --json
```

### 在对话中使用

```
用户：帮我读取 package.json 文件

Hermes: 使用 MCP 工具 filesystem.read_file...
[文件内容]

用户：查看 git 状态

Hermes: 使用 MCP 工具 git.status...
[git 状态]
```

---

## 读取 MCP 资源

### 列出资源

```bash
# 列出所有资源
hermes mcp resources list

# 按类型过滤
hermes mcp resources list --type file

# 搜索资源
hermes mcp resources search "config"
```

### 读取资源

```bash
# 读取资源
hermes mcp resources read file:///etc/hosts

# 带参数读取
hermes mcp resources read git://HEAD~1:README.md

# 保存资源到文件
hermes mcp resources read file:///etc/hosts --output ./hosts
```

---

## 使用 MCP 提示词

### 列出提示词

```bash
# 列出所有提示词
hermes mcp prompts list

# 查看提示词详情
hermes mcp prompts view code_review
```

### 使用提示词

```bash
# 使用提示词
hermes mcp prompts use code_review \
  --code "def hello(): print('world')"

# 带输出格式
hermes mcp prompts use code_review \
  --code "..." \
  --format markdown
```

---

## 开发 MCP 服务器

### 服务器模板

```python
# my_mcp_server.py
from mcp.server import Server
from mcp.server.stdio import stdio_server
from mcp.types import Tool, Resource, Prompt

app = Server("my-server")

@app.list_tools()
async def list_tools():
    return [
        Tool(
            name="my_tool",
            description="我的工具",
            inputSchema={
                "type": "object",
                "properties": {
                    "param1": {"type": "string"}
                }
            }
        )
    ]

@app.call_tool()
async def call_tool(name: str, arguments: dict):
    if name == "my_tool":
        result = await do_something(arguments["param1"])
        return [{"type": "text", "text": result}]

@app.list_resources()
async def list_resources():
    return [
        Resource(
            uri="my://resource",
            name="My Resource",
            description="我的资源"
        )
    ]

@app.read_resource()
async def read_resource(uri: str):
    if uri == "my://resource":
        return "资源内容"

async def main():
    async with stdio_server() as streams:
        await app.run(
            streams[0],
            streams[1],
            app.create_initialization_options()
        )

if __name__ == "__main__":
    import asyncio
    asyncio.run(main())
```

### 运行服务器

```bash
# 直接运行
python my_mcp_server.py

# 通过 npx 运行
npx -y my-mcp-server

# 通过 Hermes 运行
hermes mcp start my-server --command "python my_mcp_server.py"
```

---

## MCP 安全

### 权限控制

```yaml
mcp:
  security:
    # 允许的工具
    allowed_tools:
      - filesystem.read_file
      - git.status
      
    # 禁止的工具
    denied_tools:
      - filesystem.write_file
      - git.commit
      
    # 资源访问控制
    resources:
      allowed_patterns:
        - "file:///projects/*"
      denied_patterns:
        - "file:///etc/*"
        - "file:///home/*"
```

### 沙盒模式

```bash
# 启用 MCP 沙盒
hermes config set mcp.sandbox true

# 限制服务器权限
hermes config set mcp.servers.filesystem.root "~/projects"
```

### 审计日志

```bash
# 启用 MCP 审计
hermes config set mcp.audit_log true

# 查看审计日志
hermes logs --mcp

# 导出审计日志
hermes logs export --mcp --format json
```

---

## MCP 故障排除

### 服务器无法启动

```bash
# 1. 检查命令
which npx
which python

# 2. 检查依赖
npm list -g @modelcontextprotocol/server-filesystem

# 3. 查看日志
hermes logs --mcp --level debug
```

### 工具调用失败

```bash
# 1. 测试工具
hermes mcp tools call filesystem.read_file --path "/etc/hosts"

# 2. 检查权限
ls -la /etc/hosts

# 3. 查看服务器状态
hermes mcp status
```

### 资源读取失败

```bash
# 1. 验证 URI
hermes mcp resources list

# 2. 检查访问权限
hermes mcp resources read file:///path/to/file

# 3. 查看服务器日志
hermes logs --server filesystem
```

---

## 最佳实践

### 1. 服务器选择

- **本地文件：** 使用 filesystem 服务器
- **代码管理：** 使用 git 服务器
- **数据库：** 使用 postgres/mysql 服务器
- **云服务：** 使用 github/aws 服务器

### 2. 性能优化

```yaml
mcp:
  # 启用缓存
  cache:
    enabled: true
    ttl: 300  # 5 分钟
    
  # 批量操作
  batch:
    enabled: true
    max_size: 100
```

### 3. 错误处理

```python
# 在 MCP 服务器中
try:
    result = await do_something()
except Exception as e:
    return [{"type": "text", "text": f"错误：{str(e)}"}]
```

---

## 下一步

- [第十二章：定时任务](12-cron-scheduling.md) - cron 调度
- [第十三章：安全指南](13-security.md) - 安全最佳实践
- [第十四章：OpenClaw 迁移](14-openclaw-migration.md) - 从 OpenClaw 迁移

---

*继续阅读：[定时任务 →](12-cron-scheduling.md)*
