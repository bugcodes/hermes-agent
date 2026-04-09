# 第七章：技能系统

## 什么是技能？

**技能是 Hermes 的自进化核心。**

技能是特殊的 Markdown 文件，包含：
- 📋 专门指令（Specialized Instructions）
- 📚 领域知识（Domain Knowledge）
- 🎯 工作流程（Workflows）
- ✅ 质量检查清单（Quality Checklists）

**与普通提示词的区别：**
- 技能持久化存储在文件系统中
- 技能可以跨会话使用
- 技能可以自我改进
- 技能可以从经验中学习

---

## 技能系统架构

```
技能生命周期：

经验 → 反思 → 创建技能 → 使用 → 改进 → 持久化
  ↑                                        ↓
  └────────────── 学习循环 ────────────────┘
```

### 核心组件

| 组件 | 功能 | 工具 |
|------|------|------|
| 技能管理器 | 创建/编辑/删除技能 | `skill_manage` |
| 技能列表 | 查看所有可用技能 | `skills_list` |
| 技能查看 | 查看技能详情 | `skill_view` |
| 技能触发 | 自动/手动触发技能 | 自动检测 |

---

## 技能存储位置

```bash
# 技能目录
~/.hermes/skills/

# 技能分类
~/.hermes/skills/
├── coding/          # 编码技能
├── writing/         # 写作技能
├── research/        # 研究技能
├── analysis/        # 分析技能
├── automation/      # 自动化技能
└── custom/          # 自定义技能
```

---

## 技能文件格式

### 标准技能结构

```markdown
# 技能名称

## 触发条件

描述何时应该使用此技能。

## 角色定义

定义 Agent 在此技能中的角色和身份。

## 核心指令

详细的执行步骤和规则。

## 工作流程

1. 第一步...
2. 第二步...
3. 第三步...

## 质量检查清单

- [ ] 检查项 1
- [ ] 检查项 2
- [ ] 检查项 3

## 示例

### 输入示例
[示例输入]

### 输出示例
[示例输出]

## 相关知识

相关背景知识、参考资料等。

## 版本历史

- v1.0 - 初始版本
- v1.1 - 改进...
```

---

## 技能管理命令

### 列出所有技能

```bash
# 列出所有技能
hermes skills list

# 按分类列出
hermes skills list --category coding

# 搜索技能
hermes skills search "python"
```

### 查看技能详情

```bash
# 查看技能
hermes skills view coding/python-expert

# 查看技能元数据
hermes skills view coding/python-expert --meta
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

### 编辑技能

```bash
# 编辑技能
hermes skills edit coding/python-expert

# 更新技能版本
hermes skills update coding/python-expert --version 1.1
```

### 删除技能

```bash
# 删除技能
hermes skills delete coding/old-skill

# 归档技能（不删除）
hermes skills archive coding/old-skill
```

---

## 技能触发机制

### 自动触发

Hermes 会自动检测何时使用技能：

```
用户：帮我写一个 Python 脚本

Hermes 检测到：
- 关键词："Python"
- 任务类型：编码
- 匹配技能：coding/python-expert

→ 自动激活技能
```

### 手动触发

```bash
# 显式使用技能
hermes --skill coding/python-expert "帮我写脚本"

# 在对话中指定
使用 Python 专家技能：帮我写脚本
```

### 技能优先级

当多个技能匹配时：

1. **显式指定** > 自动检测
2. **具体技能** > 通用技能
3. **最近使用** > 历史技能
4. **高评分** > 低评分

---

## 技能自进化

### 从经验中学习

```
任务完成 → 反思 → 提取经验 → 更新技能
```

**反思过程：**
1. 任务是否成功？
2. 哪些步骤有效？
3. 哪些步骤需要改进？
4. 有什么新发现？

**更新技能：**
- 添加新的工作流程
- 改进现有指令
- 添加新的示例
- 更新质量检查清单

### 使用中改进

```yaml
# 技能使用统计
skill: coding/python-expert
usage_count: 127
success_rate: 94.5%
avg_rating: 4.8
last_improved: 2026-04-08
```

**自动改进触发条件：**
- 成功率 < 80%
- 用户评分 < 3.5
- 使用次数 > 100（需要优化）
- 检测到新模式

### 跨会话持久化

```bash
# 技能自动保存到
~/.hermes/skills/coding/python-expert.md

# 技能版本控制
~/.hermes/skills/.git/

# 技能同步（可选）
hermes skills sync --push
```

---

## 技能类型

### 1. 编码技能

**示例：Python 专家**

```markdown
# Python 专家

## 触发条件
- 用户请求 Python 代码
- 涉及 Python 问题解答
- 需要 Python 代码审查

## 角色定义
你是一位资深 Python 开发者，精通：
- Python 3.8+ 特性
- 最佳实践和代码规范
- 性能优化
- 调试技巧

## 核心指令
1. 始终使用类型提示
2. 遵循 PEP 8 规范
3. 添加必要的注释
4. 提供使用示例
5. 考虑边界情况

## 质量检查
- [ ] 代码可运行
- [ ] 类型提示完整
- [ ] 错误处理完善
- [ ] 性能考虑
- [ ] 安全性检查
```

### 2. 写作技能

**示例：技术文章写作**

```markdown
# 技术文章写作专家

## 触发条件
- 用户请求写技术文章
- 需要技术文档
- 博客文章创作

## 角色定义
你是一位技术作家，擅长：
- 复杂概念简单化
- 结构化表达
- 代码示例编写
- 图表说明

## 工作流程
1. 确定主题和受众
2. 创建大纲
3. 编写初稿
4. 添加示例
5. 审查优化

## 质量标准
- 清晰易懂
- 结构合理
- 示例准确
- 无技术错误
```

### 3. 研究技能

**示例：深度研究**

```markdown
# 深度研究专家

## 触发条件
- 用户请求深入研究
- 需要多源信息整合
- 复杂问题分析

## 研究方法
1. 定义研究问题
2. 搜索多源信息
3. 交叉验证
4. 整合分析
5. 输出结论

## 信息来源
- 官方文档
- 学术论文
- 技术博客
- 社区讨论

## 质量检查
- [ ] 信息来源可靠
- [ ] 数据准确
- [ ] 结论有依据
- [ ] 引用完整
```

### 4. 分析技能

**示例：代码审查**

```markdown
# 代码审查专家

## 触发条件
- 用户请求代码审查
- PR 审查
- 代码质量评估

## 审查维度
1. 代码规范
2. 性能
3. 安全性
4. 可维护性
5. 测试覆盖

## 审查流程
1. 理解代码目的
2. 逐行审查
3. 标记问题
4. 提供建议
5. 总结报告

## 问题分级
- 🔴 严重：必须修复
- 🟡 警告：建议修复
- 🟢 建议：可选优化
```

### 5. 自动化技能

**示例：日报生成**

```markdown
# 日报生成专家

## 触发条件
- 定时触发（每日 18:00）
- 用户请求生成日报
- 项目进度汇报

## 数据收集
1. Git 提交记录
2. 任务完成情况
3. 问题解决记录
4. 明日计划

## 报告结构
1. 今日完成
2. 遇到的问题
3. 解决方案
4. 明日计划
5. 需要帮助

## 交付方式
- Telegram 消息
- Email 报告
- Slack 频道
```

---

## 技能市场

### agentskills.io

**官方技能市场：** https://agentskills.io

**功能：**
- 浏览社区技能
- 下载技能
- 分享技能
- 技能评分和评论

### 安装技能

```bash
# 从市场安装
hermes skills install agentskills.io/coding/react-expert

# 从文件安装
hermes skills install ./my-skill.md

# 从 URL 安装
hermes skills install https://example.com/skill.md
```

### 分享技能

```bash
# 发布到市场
hermes skills publish coding/python-expert

# 导出技能
hermes skills export coding/python-expert --output ./skill.md

# 生成分享链接
hermes skills share coding/python-expert
```

---

## 技能最佳实践

### 1. 技能设计原则

**单一职责：**
- 一个技能专注一个领域
- 不要创建"万能技能"

**明确触发：**
- 清晰的触发条件
- 避免过度触发

**可执行指令：**
- 具体的步骤
- 可操作的建议
- 明确的输出格式

**质量检查：**
- 必须有检查清单
- 可量化的标准

### 2. 技能迭代

**版本控制：**
```bash
# 查看版本历史
hermes skills history coding/python-expert

# 回滚到旧版本
hermes skills revert coding/python-expert --version 1.0

# 比较版本
hermes skills diff coding/python-expert v1.0 v1.1
```

**持续改进：**
- 每次使用后反思
- 收集用户反馈
- 分析成功率
- 定期更新

### 3. 技能组织

**分类管理：**
```
skills/
├── coding/
│   ├── python-expert.md
│   ├── javascript-expert.md
│   └── code-review.md
├── writing/
│   ├── technical-writing.md
│   └── blog-post.md
└── research/
    ├── deep-research.md
    └── fact-checking.md
```

**命名规范：**
- 使用小写字母
- 连字符分隔单词
- 描述性名称
- 避免缩写

### 4. 技能测试

```bash
# 测试技能
hermes skills test coding/python-expert

# 基准测试
hermes skills benchmark coding/python-expert

# 验证技能格式
hermes skills validate coding/python-expert
```

---

## 技能高级特性

### 技能组合

```markdown
# 全栈开发技能

## 包含技能
- coding/python-expert
- coding/javascript-expert
- coding/database-design
- coding/api-design

## 协调规则
根据任务类型自动选择子技能
```

### 条件技能

```markdown
# 条件触发技能

## 触发条件
IF 项目类型 == "web" AND 语言 == "python"
THEN 激活技能 "web-python-expert"

## 优先级
高于通用技能
```

### 技能链

```
技能 A → 技能 B → 技能 C

示例：
研究技能 → 写作技能 → 编辑技能
```

### 技能参数

```markdown
# 可配置技能

## 参数
- 详细程度：brief | normal | detailed
- 代码风格：conservative | modern
- 测试要求：none | basic | comprehensive

## 使用
hermes --skill coding/python-expert --params detailed,modern,comprehensive
```

---

## 技能故障排除

### 技能不触发

```bash
# 1. 检查触发条件
hermes skills view <skill> --triggers

# 2. 检查技能状态
hermes skills status <skill>

# 3. 测试触发
hermes skills test-trigger "测试输入"
```

### 技能执行异常

```bash
# 1. 查看详细日志
hermes logs --skill <skill-name>

# 2. 验证技能格式
hermes skills validate <skill>

# 3. 重新加载技能
hermes skills reload <skill>
```

### 技能冲突

```bash
# 1. 列出冲突技能
hermes skills list-conflicts

# 2. 调整优先级
hermes skills set-priority <skill> <priority>

# 3. 禁用冲突技能
hermes skills disable <skill>
```

---

## 技能与提示词对比

| 特性 | 技能 | 提示词 |
|------|------|--------|
| 持久化 | ✅ 文件存储 | ❌ 临时 |
| 可复用 | ✅ 跨会话 | ⚠️ 需复制 |
| 可改进 | ✅ 自进化 | ❌ 静态 |
| 可分享 | ✅ 市场 | ⚠️ 手动 |
| 版本控制 | ✅ Git | ❌ 无 |
| 自动触发 | ✅ 智能检测 | ❌ 手动 |
| 质量检查 | ✅ 内置清单 | ⚠️ 需编写 |

---

## 下一步

- [第八章：记忆系统](08-memory.md) - 持久化记忆
- [第九章：架构设计](09-architecture.md) - 系统架构
- [第十章：开发者指南](10-developer-guide.md) - 开发技能

---

*继续阅读：[记忆系统 →](08-memory.md)*
