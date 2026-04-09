# 第十章：开发者指南

## 为 Hermes 开发技能

### 技能结构

```markdown
# 技能名称

## 元数据
- 版本：1.0.0
- 作者：你的名字
- 分类：coding/writing/research
- 标签：python, web, api

## 触发条件
描述何时触发此技能

## 角色定义
定义 Agent 的角色和身份

## 核心指令
详细的执行步骤

## 工作流程
1. 第一步...
2. 第二步...

## 质量检查清单
- [ ] 检查项 1
- [ ] 检查项 2

## 示例
输入示例和输出示例

## 相关知识
背景知识和参考资料
```

### 创建技能

```bash
# 交互式创建
hermes skills create

# 从模板创建
hermes skills create --template coding

# 从对话创建
hermes skills create-from-session <session-id>
```

### 技能模板

**编码技能模板：**
```markdown
# {{技能名称}}

## 触发条件
- 用户请求{{领域}}代码
- 涉及{{领域}}问题解答
- 需要{{领域}}代码审查

## 角色定义
你是一位资深{{领域}}开发者，精通：
- {{技术栈}}
- 最佳实践
- 性能优化
- 调试技巧

## 核心指令
1. 始终使用{{规范}}
2. 遵循{{标准}}
3. 添加必要的注释
4. 提供使用示例
5. 考虑边界情况

## 质量检查
- [ ] 代码可运行
- [ ] 测试覆盖
- [ ] 性能考虑
- [ ] 安全性检查
```

---

## 为 Hermes 开发工具

### 工具接口

```python
from hermes.tools import BaseTool

class MyCustomTool(BaseTool):
    name = "my_custom_tool"
    description = "工具描述"
    
    parameters = {
        "param1": {
            "type": "string",
            "description": "参数 1 描述",
            "required": True
        },
        "param2": {
            "type": "integer",
            "description": "参数 2 描述",
            "required": False,
            "default": 10
        }
    }
    
    async def execute(self, param1: str, param2: int = 10) -> str:
        # 工具实现
        result = await self.do_something(param1, param2)
        return result
```

### 注册工具

```python
# tools/my_custom_tool.py
from hermes.tools import register_tool

@register_tool
class MyCustomTool(BaseTool):
    # ... 工具实现
```

### 工具测试

```python
# tests/test_my_tool.py
import asyncio
from tools.my_custom_tool import MyCustomTool

async def test_my_tool():
    tool = MyCustomTool()
    result = await tool.execute("test input", 5)
    assert result is not None
    print(f"测试通过：{result}")

asyncio.run(test_my_tool())
```

---

## 为 Hermes 开发插件

### 插件结构

```
my-plugin/
├── __init__.py
├── plugin.py        # 主插件类
├── tools/           # 插件工具
│   └── my_tool.py
├── skills/          # 插件技能
│   └── my_skill.md
└── requirements.txt
```

### 插件模板

```python
# plugin.py
from hermes.plugins import HermesPlugin
from .tools.my_tool import MyTool

class MyPlugin(HermesPlugin):
    name = "my-plugin"
    version = "1.0.0"
    description = "插件描述"
    
    def on_load(self):
        """插件加载时调用"""
        self.logger.info(f"{self.name} 已加载")
        
    def on_unload(self):
        """插件卸载时调用"""
        self.logger.info(f"{self.name} 已卸载")
    
    def get_tools(self):
        """返回插件提供的工具"""
        return [MyTool()]
    
    def get_skills(self):
        """返回插件提供的技能"""
        return ["my_skill"]
    
    def get_hooks(self):
        """返回钩子函数"""
        return {
            'pre_tool_call': self.before_tool_call,
            'post_tool_call': self.after_tool_call
        }
    
    async def before_tool_call(self, tool_name: str, params: dict):
        """工具调用前的钩子"""
        self.logger.info(f"即将调用工具：{tool_name}")
    
    async def after_tool_call(self, tool_name: str, result: str):
        """工具调用后的钩子"""
        self.logger.info(f"工具 {tool_name} 调用完成")
```

### 安装插件

```bash
# 从本地安装
hermes plugins install ./my-plugin

# 从 GitHub 安装
hermes plugins install github:user/my-plugin

# 从市场安装
hermes plugins install market-plugin-name
```

---

## 开发终端后端

### 后端接口

```python
from hermes.terminals import BaseTerminal

class MyCustomTerminal(BaseTerminal):
    name = "my-custom-terminal"
    
    def __init__(self, config: dict):
        super().__init__(config)
        # 初始化后端
        
    async def execute(self, command: str, timeout: int = 180) -> str:
        """执行命令"""
        # 实现命令执行逻辑
        pass
    
    async def upload_file(self, local_path: str, remote_path: str):
        """上传文件"""
        pass
    
    async def download_file(self, remote_path: str, local_path: str):
        """下载文件"""
        pass
    
    async def cleanup(self):
        """清理资源"""
        pass
```

### 后端示例：SSH

```python
import paramiko
from hermes.terminals import BaseTerminal

class SSHTerminal(BaseTerminal):
    name = "ssh"
    
    def __init__(self, config: dict):
        super().__init__(config)
        self.host = config.get('ssh_host')
        self.user = config.get('ssh_user')
        self.port = config.get('ssh_port', 22)
        self.key_path = config.get('ssh_key')
        self.client = None
        
    async def connect(self):
        """建立 SSH 连接"""
        self.client = paramiko.SSHClient()
        self.client.set_missing_host_key_policy(paramiko.AutoAddPolicy())
        self.client.connect(
            hostname=self.host,
            port=self.port,
            username=self.user,
            key_filename=self.key_path
        )
        
    async def execute(self, command: str, timeout: int = 180) -> str:
        """执行命令"""
        if not self.client:
            await self.connect()
            
        stdin, stdout, stderr = self.client.exec_command(command)
        output = stdout.read().decode('utf-8')
        error = stderr.read().decode('utf-8')
        
        if error:
            raise Exception(f"命令执行失败：{error}")
            
        return output
```

---

## 开发记忆后端

### 记忆接口

```python
from hermes.memory import BaseMemoryBackend

class MyMemoryBackend(BaseMemoryBackend):
    name = "my-memory-backend"
    
    async def get(self, key: str) -> str:
        """获取记忆"""
        pass
    
    async def set(self, key: str, value: str):
        """设置记忆"""
        pass
    
    async def delete(self, key: str):
        """删除记忆"""
        pass
    
    async def search(self, query: str, limit: int = 10) -> list:
        """搜索记忆"""
        pass
    
    async def list_keys(self, prefix: str = "") -> list:
        """列出所有键"""
        pass
```

### 后端示例：数据库

```python
import sqlite3
from hermes.memory import BaseMemoryBackend

class DatabaseMemoryBackend(BaseMemoryBackend):
    name = "database"
    
    def __init__(self, config: dict):
        super().__init__(config)
        self.db_path = config.get('db_path', '~/.hermes/memory.db')
        self._init_db()
        
    def _init_db(self):
        """初始化数据库"""
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS memories (
                key TEXT PRIMARY KEY,
                value TEXT,
                created_at TIMESTAMP,
                updated_at TIMESTAMP
            )
        ''')
        conn.commit()
        conn.close()
        
    async def get(self, key: str) -> str:
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        cursor.execute('SELECT value FROM memories WHERE key = ?', (key,))
        result = cursor.fetchone()
        conn.close()
        return result[0] if result else None
        
    async def set(self, key: str, value: str):
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        cursor.execute('''
            INSERT OR REPLACE INTO memories 
            (key, value, updated_at) 
            VALUES (?, ?, datetime('now'))
        ''', (key, value))
        conn.commit()
        conn.close()
```

---

## 开发 LLM 提供商

### 提供商接口

```python
from hermes.llm import BaseLLMProvider

class MyLLMProvider(BaseLLMProvider):
    name = "my-llm-provider"
    
    def __init__(self, config: dict):
        super().__init__(config)
        self.api_key = config.get('api_key')
        self.base_url = config.get('base_url')
        
    async def chat(self, messages: list, model: str, **kwargs) -> str:
        """发送聊天请求"""
        pass
    
    async def complete(self, prompt: str, model: str, **kwargs) -> str:
        """发送补全请求"""
        pass
    
    async def stream_chat(self, messages: list, model: str, **kwargs):
        """流式聊天"""
        pass
```

### 提供商示例

```python
import aiohttp
from hermes.llm import BaseLLMProvider

class CustomLLMProvider(BaseLLMProvider):
    name = "custom"
    
    async def chat(self, messages: list, model: str, **kwargs) -> str:
        async with aiohttp.ClientSession() as session:
            async with session.post(
                f"{self.base_url}/chat/completions",
                headers={"Authorization": f"Bearer {self.api_key}"},
                json={
                    "model": model,
                    "messages": messages,
                    **kwargs
                }
            ) as response:
                data = await response.json()
                return data['choices'][0]['message']['content']
```

---

## 调试技巧

### 日志调试

```bash
# 启用调试日志
hermes config set logging.level "debug"

# 查看特定组件日志
hermes logs --component tools
hermes logs --component memory
hermes logs --component gateway
```

### 断点调试

```python
# 在工具中设置断点
import pdb

async def execute(self, param: str) -> str:
    pdb.set_trace()  # 断点
    result = await self.do_something(param)
    return result
```

### 性能分析

```bash
# 启用性能分析
hermes config set profiling.enabled true

# 查看性能报告
hermes profile show

# 导出性能数据
hermes profile export --format json
```

---

## 测试指南

### 单元测试

```python
# tests/test_tools.py
import pytest
from tools.my_tool import MyTool

@pytest.mark.asyncio
async def test_my_tool():
    tool = MyTool()
    result = await tool.execute("test")
    assert result == "expected"

@pytest.mark.asyncio
async def test_my_tool_error():
    tool = MyTool()
    with pytest.raises(Exception):
        await tool.execute("")
```

### 集成测试

```python
# tests/test_integration.py
import pytest
from hermes import Agent

@pytest.mark.asyncio
async def test_agent_flow():
    agent = Agent()
    response = await agent.ask("测试问题")
    assert response is not None
    assert len(response) > 0
```

### 端到端测试

```python
# tests/test_e2e.py
import pytest
from hermes.e2e import E2ETest

@pytest.mark.asyncio
async def test_full_workflow():
    test = E2ETest()
    await test.setup()
    
    # 测试完整工作流
    await test.send_message("你好")
    response = await test.get_response()
    assert "你好" in response
    
    await test.cleanup()
```

---

## 发布指南

### 发布技能到市场

```bash
# 1. 验证技能
hermes skills validate my-skill

# 2. 测试技能
hermes skills test my-skill

# 3. 发布到市场
hermes skills publish my-skill --market agentskills.io

# 4. 查看发布状态
hermes skills status my-skill
```

### 发布插件到市场

```bash
# 1. 打包插件
hermes plugins package ./my-plugin

# 2. 测试插件
hermes plugins test ./my-plugin-1.0.0.tar.gz

# 3. 发布到市场
hermes plugins publish ./my-plugin-1.0.0.tar.gz --market

# 4. 查看发布状态
hermes plugins status my-plugin
```

### 版本管理

```bash
# 更新版本号
hermes version bump minor  # 1.0.0 → 1.1.0

# 查看版本历史
hermes version history

# 回滚版本
hermes version rollback 1.0.0
```

---

## API 参考

### 技能 API

```python
from hermes.skills import SkillManager

manager = SkillManager()

# 列出技能
skills = manager.list()

# 获取技能详情
skill = manager.get("coding/python-expert")

# 创建技能
manager.create("my-skill", content=markdown_content)

# 更新技能
manager.update("my-skill", new_content)

# 删除技能
manager.delete("my-skill")

# 搜索技能
results = manager.search("python")
```

### 工具 API

```python
from hermes.tools import ToolManager

manager = ToolManager()

# 列出工具
tools = manager.list()

# 执行工具
result = await manager.execute("web_search", query="AI")

# 批量执行
results = await manager.batch_execute([
    ("web_search", {"query": "AI"}),
    ("read_file", {"path": "test.txt"})
])
```

### 记忆 API

```python
from hermes.memory import MemoryManager

manager = MemoryManager()

# 添加记忆
manager.add("user", "我喜欢深色主题")

# 获取记忆
value = manager.get("user.theme")

# 搜索记忆
results = manager.search("主题")

# 删除记忆
manager.delete("user.theme")
```

---

## 下一步

- [第十一章：MCP 集成](11-mcp-integration.md) - MCP 协议
- [第十二章：定时任务](12-cron-scheduling.md) - cron 调度
- [第十三章：安全指南](13-security.md) - 安全最佳实践

---

*继续阅读：[MCP 集成 →](11-mcp-integration.md)*
