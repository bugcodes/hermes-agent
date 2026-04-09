# 第十五章：常见问题

## 安装与设置

### Q: Hermes 支持哪些操作系统？

**A:** Hermes 支持：
- ✅ macOS (Intel/Apple Silicon)
- ✅ Linux (Ubuntu, Debian, CentOS, Arch)
- ✅ Windows (WSL2 推荐)
- ✅ Docker (任何支持 Docker 的系统)

---

### Q: 安装失败怎么办？

**A:** 尝试以下步骤：

```bash
# 1. 检查 Python 版本
python --version  # 需要 3.10+

# 2. 检查 pip
pip --version

# 3. 清理缓存
pip cache purge

# 4. 重新安装
pip uninstall hermes-agent
pip install hermes-agent

# 5. 查看日志
hermes logs --install
```

---

### Q: 如何设置默认模型？

**A:** 使用以下命令：

```bash
# 设置默认模型
hermes config set model.default "anthropic/claude-opus-4.6"

# 切换模型
hermes model

# 临时使用不同模型
hermes --model "google/gemini-2.5-flash" "问题"
```

---

### Q: 如何配置 Telegram Bot？

**A:** 步骤如下：

```bash
# 1. 联系 @BotFather 创建 Bot
# 2. 获取 Bot Token
# 3. 配置 Hermes
hermes config set telegram.bot_token "your-token"

# 4. 启动网关
hermes gateway start

# 5. 测试
hermes message send telegram:@your_username "测试"
```

---

## 使用问题

### Q: 如何查看历史对话？

**A:** 使用会话搜索：

```bash
# 搜索会话
hermes session-search "关键词"

# 列出最近会话
hermes sessions list --limit 10

# 查看会话详情
hermes sessions view <session-id>
```

---

### Q: 如何让 Hermes 记住信息？

**A:** 使用记忆功能：

```bash
# 直接告诉 Hermes
记住：我喜欢使用深色主题

# 或使用命令
hermes memory add user "我喜欢使用深色主题"

# 查看记忆
hermes memory view user
```

---

### Q: 如何创建技能？

**A:** 三种方式：

```bash
# 1. 交互式创建
hermes skills create

# 2. 从对话创建
hermes skills create-from-session <session-id>

# 3. 手动创建
# 在 ~/.hermes/skills/custom/ 创建 .md 文件
```

---

### Q: 如何让技能自动触发？

**A:** 技能会自动触发，当：
- 用户请求匹配技能描述
- 关键词匹配触发条件
- 任务类型匹配技能领域

**手动触发：**
```bash
使用 [技能名] 技能：[任务]
```

---

## 工具问题

### Q: 工具调用失败怎么办？

**A:** 排查步骤：

```bash
# 1. 检查工具是否启用
hermes tools list

# 2. 检查 API Key
hermes auth check

# 3. 测试工具
hermes tools test web_search

# 4. 查看详细日志
hermes logs --tool web_search --level debug
```

---

### Q: 如何禁用某些工具？

**A:** 使用配置：

```bash
# 禁用特定工具
hermes config set tools.disabled "terminal,execute_code"

# 只允许特定工具
hermes config set tools.allowed "web_search,read_file"
```

---

### Q: 浏览器自动化不工作？

**A:** 检查以下：

```bash
# 1. 检查浏览器后端
hermes config get browser.backend

# 2. 测试浏览器
hermes browser navigate https://example.com

# 3. 查看日志
hermes logs --browser
```

---

## 记忆问题

### Q: 记忆搜索不到内容？

**A:** 重建索引：

```bash
hermes memory reindex
```

---

### Q: 如何备份记忆？

**A:** 使用备份命令：

```bash
# 备份记忆
hermes memory backup --output ~/backups/memory.tar.gz

# 恢复记忆
hermes memory restore --input ~/backups/memory.tar.gz
```

---

### Q: 记忆太多怎么办？

**A:** 清理记忆：

```bash
# 查看记忆大小
hermes memory stats

# 清理过期记忆
hermes memory cleanup

# 删除特定记忆
hermes memory delete note <note-id>
```

---

## 定时任务问题

### Q: 定时任务不执行？

**A:** 检查以下：

```bash
# 1. 检查任务状态
hermes cronjob view <job-id>

# 2. 检查是否启用
hermes cronjob list --enabled

# 3. 手动触发测试
hermes cronjob trigger <job-id>

# 4. 查看日志
hermes logs --cronjob <job-id>
```

---

### Q: 如何修改定时任务时间？

**A:** 更新任务：

```bash
hermes cronjob update <job-id> --schedule "0 10 * * *"
```

---

### Q: 如何临时禁用任务？

**A:** 暂停任务：

```bash
hermes cronjob pause <job-id>

# 恢复
hermes cronjob resume <job-id>
```

---

## 安全问题

### Q: 如何启用沙盒模式？

**A:** 使用配置：

```bash
hermes config set security.sandbox_mode "all"
```

---

### Q: 如何限制文件访问？

**A:** 设置路径限制：

```bash
# 仅允许工作区
hermes config set security.fs_workspace_only true

# 设置允许路径
hermes config set fs.allowed_paths "~/projects,/tmp"
```

---

### Q: 如何查看安全日志？

**A:** 查看审计日志：

```bash
hermes logs --audit --limit 50
```

---

## 性能问题

### Q: Hermes 响应慢怎么办？

**A:** 优化建议：

```bash
# 1. 使用更快的模型
hermes config set model.default "google/gemini-2.5-flash"

# 2. 启用缓存
hermes config set tools.cache_enabled true

# 3. 减少上下文
hermes config set context.max_tokens 4096

# 4. 检查资源使用
hermes status
```

---

### Q: 如何减少 Token 使用？

**A:** 优化策略：

```bash
# 1. 启用智能路由
hermes config set smart_model_routing.enabled true

# 2. 限制上下文长度
hermes config set context.max_tokens 4096

# 3. 使用缓存
hermes config set tools.cache_enabled true

# 4. 定期清理会话
hermes sessions cleanup --older-than 30d
```

---

## 部署问题

### Q: 如何部署到云服务器？

**A:** 使用 SSH 后端：

```bash
# 配置 SSH
hermes config set terminal.backend "ssh"
hermes config set terminal.ssh_host "your-server.com"
hermes config set terminal.ssh_user "username"

# 或使用 Docker
hermes config set terminal.backend "docker"
```

---

### Q: 如何使用无服务器部署？

**A:** 使用 Modal：

```bash
# 配置 Modal
hermes config set terminal.backend "modal"
hermes config set modal.token "your-token"

# 部署
hermes deploy modal
```

---

### Q: 如何让 Hermes 24 小时运行？

**A:** 使用 systemd：

```bash
# 创建服务文件
sudo nano /etc/systemd/system/hermes.service

# 内容：
[Unit]
Description=Hermes Agent
After=network.target

[Service]
Type=simple
User=youruser
ExecStart=/usr/local/bin/hermes gateway start
Restart=always

[Install]
WantedBy=multi-user.target

# 启用服务
sudo systemctl enable hermes
sudo systemctl start hermes
```

---

## 开发问题

### Q: 如何开发自定义工具？

**A:** 参考开发者指南：

```python
from hermes.tools import BaseTool

class MyTool(BaseTool):
    name = "my_tool"
    description = "工具描述"
    
    async def execute(self, param: str) -> str:
        # 实现
        return result
```

---

### Q: 如何开发插件？

**A:** 参考插件模板：

```python
from hermes.plugins import HermesPlugin

class MyPlugin(HermesPlugin):
    name = "my-plugin"
    
    def get_tools(self):
        return [MyTool()]
```

---

### Q: 如何贡献代码？

**A:** 
1. Fork 仓库
2. 创建分支
3. 提交更改
4. 创建 Pull Request

**仓库：** https://github.com/NousResearch/hermes-agent

---

## 其他问题

### Q: Hermes 是免费的吗？

**A:** 
- Hermes 软件：✅ 免费（开源）
- LLM API：⚠️ 按使用付费（OpenRouter 等）
- 云部署：⚠️ 按使用付费（Modal 等）

---

### Q: 如何获取支持？

**A:** 
- 📖 文档：https://hermes-agent.nousresearch.com/docs/
- 💬 Discord: https://discord.gg/NousResearch
- 🐛 GitHub Issues: https://github.com/NousResearch/hermes-agent/issues

---

### Q: 如何报告 Bug？

**A:** 
1. 查看是否已有相同 issue
2. 创建新 issue
3. 提供详细信息：
   - Hermes 版本
   - 操作系统
   - 复现步骤
   - 错误日志

---

### Q: 如何更新 Hermes？

**A:** 

```bash
# 自动更新
hermes update

# 手动更新
pip install --upgrade hermes-agent

# 检查版本
hermes --version
```

---

## 快速参考

### 常用命令

```bash
# 帮助
hermes --help

# 状态
hermes status

# 配置
hermes config show

# 记忆
hermes memory view

# 技能
hermes skills list

# 工具
hermes tools list

# 定时任务
hermes cronjob list

# 网关
hermes gateway status

# 日志
hermes logs --limit 50
```

---

### 配置文件位置

```
~/.hermes/
├── config.yaml      # 主配置
├── .env             # 环境变量
├── memory/          # 记忆
├── skills/          # 技能
├── sessions/        # 会话
└── logs/            # 日志
```

---

### 故障排除流程

```
1. 查看状态：hermes status
2. 检查配置：hermes config show
3. 验证连接：hermes auth check
4. 查看日志：hermes logs --level debug
5. 测试功能：hermes test <component>
6. 重启服务：hermes restart
```

---

## 附录

### A. 资源链接

- **官方文档：** https://hermes-agent.nousresearch.com/docs/
- **GitHub 仓库：** https://github.com/NousResearch/hermes-agent
- **Discord 社区：** https://discord.gg/NousResearch
- **技能市场：** https://agentskills.io
- **Nous Research：** https://nousresearch.com

### B. 版本历史

- v0.8.0 (2026.4.8) - 当前版本
- v0.7.0 - MCP 集成
- v0.6.0 - 技能系统 2.0
- v0.5.0 - 记忆系统升级
- v0.4.0 - 多平台支持
- v0.3.0 - 工具系统
- v0.2.0 - 定时任务
- v0.1.0 - 初始版本

### C. 致谢

感谢所有贡献者、用户和社区成员！

---

*🎉 恭喜！你已完成《Hermes Agent 完全指南》的学习！*

*开始使用 Hermes 构建你的自进化 AI 助手吧！* 🚀
