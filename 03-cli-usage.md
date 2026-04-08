# 第三章：CLI 使用指南

## 启动 Hermes

```bash
hermes
```

启动后你会看到欢迎界面和对话提示符。

## 核心命令

### 对话管理

| 命令 | 说明 |
|------|------|
| `/new` | 开始新对话 |
| `/reset` | 重置当前对话 |
| `/retry` | 重试最后一次回复 |
| `/undo` | 撤销最后一次回复 |
| `/stop` | 停止当前任务 |

### 模型切换

```bash
# 查看可用模型
hermes model

# 切换到特定模型
/model openai:gpt-4o
/model anthropic:claude-sonnet-4
/model openrouter:nousresearch/hermes-3

# 设置默认模型
hermes model set openai:gpt-4o
```

### 人格系统

```bash
# 查看可用人格
/personality

# 切换人格
/personality assistant
/personality coder
/personality writer

# 创建自定义人格
/personality create [name]
```

### 上下文管理

```bash
# 压缩上下文（节省 token）
/compress

# 查看 token 使用量
/usage

# 查看历史洞察
/insights --days 7
```

### 技能系统

```bash
# 浏览所有技能
/skills

# 使用特定技能
/<skill-name> [arguments]

# 例如使用翻译技能
/translate "Hello" --to zh
```

## 快捷键

| 快捷键 | 功能 |
|--------|------|
| `Ctrl+C` | 中断当前任务 |
| `Ctrl+D` | 退出 Hermes |
| `Tab` | 自动补全命令 |
| `↑/↓` | 浏览历史消息 |
| `Ctrl+L` | 清屏 |

## 多会话管理

```bash
# 列出所有会话
/sessions

# 切换到特定会话
/session [session-id]

# 删除会话
/session delete [session-id]

# 导出会话
/session export [session-id] --format json
```

## 工具使用

### 启用/禁用工具

```bash
# 查看所有工具
/tools

# 启用特定工具
/tools enable browser
/tools enable file_system

# 禁用特定工具
/tools disable shell
```

### 常用工具示例

**文件操作：**
```
请读取 ~/Documents/test.txt 的内容
```

**网页浏览：**
```
请访问 https://example.com 并总结内容
```

**代码执行：**
```
请运行 python 脚本计算 1+1
```

## 最佳实践

### 1. 有效提示

✅ **好的提示：**
```
请分析这个项目的架构，重点关注：
1. 目录结构
2. 依赖关系
3. 入口点
```

❌ **不好的提示：**
```
分析一下这个项目
```

### 2. 上下文管理

- 定期使用 `/compress` 压缩上下文
- 长对话时使用 `/new` 开始新会话
- 重要信息让 Hermes 记录到记忆

### 3. 技能使用

- 复杂任务先让 Hermes 创建技能
- 重复使用的操作保存为技能
- 定期审查和优化技能

## 故障排除

### 常见问题

**Q: 命令不响应？**
```bash
# 检查连接
hermes doctor

# 重启 Hermes
Ctrl+D 退出后重新运行 hermes
```

**Q: Token 使用过快？**
```bash
# 压缩上下文
/compress

# 查看使用情况
/usage

# 切换到更便宜的模型
/model [cheaper-model]
```

**Q: 工具执行失败？**
```bash
# 检查工具权限
/tools

# 重新启用工具
/tools enable [tool-name]
```

## 下一步

- [第四章：消息网关](04-messaging.md) - Telegram、Discord 等集成
- [第五章：配置详解](05-configuration.md) - 配置文件、选项
- [第七章：技能系统](07-skills.md) - 创建和管理技能

---

*继续阅读：[消息网关 →](04-messaging.md)*
