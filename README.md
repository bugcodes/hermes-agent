# 🦞 Hermes Agent 完全指南

> **Hermes Agent 是由 Nous Research 打造的自进化 AI 助手**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Version: v0.8.0](https://img.shields.io/badge/version-v0.8.0-blue.svg)](https://github.com/NousResearch/hermes-agent)
[![中文翻译](https://img.shields.io/badge/翻译 - 完成-green.svg)](https://github.com/bugcodes/hermes-agent)

---

## 📖 在线阅读

**🌐 GitHub Pages:** https://bugcodes.github.io/hermes-agent/

---

## 📚 本书内容

本书记录了 Hermes Agent 的完整使用方法，从安装到高级特性，帮助读者全面掌握这个自进化 AI 助手。

### 核心特性

| 特性 | 描述 |
|------|------|
| 🧠 **自进化技能** | 从经验中创造技能，使用中自我改进 |
| 💬 **多平台支持** | Telegram/Discord/Slack/WhatsApp/Signal |
| ☁️ **云端部署** | 6 种终端后端，$5 VPS 即可运行 |
| 🛠️ **40+ 工具** | Web 搜索、文件操作、浏览器自动化等 |
| 📅 **定时任务** | 完整的 cron 调度系统 |
| 🔗 **MCP 集成** | 与任何 MCP 兼容服务交互 |
| 📊 **研究就绪** | RL 训练环境，轨迹生成 |

---

## 📑 章节目录

### 基础篇
1. [简介与核心特性](01-introduction.md) - 什么是 Hermes Agent
2. [快速安装](02-quickstart.md) - 5 分钟快速开始
3. [CLI 使用指南](03-cli-usage.md) - 命令行操作
4. [消息网关](04-messaging.md) - 多平台消息

### 进阶篇
5. [配置详解](05-configuration.md) - 完整配置选项
6. [工具系统](06-tools.md) - 40+ 工具详解
7. [技能系统](07-skills.md) - 自进化技能
8. [记忆系统](08-memory.md) - 持久化记忆

### 高级篇
9. [架构设计](09-architecture.md) - 系统架构
10. [开发者指南](10-developer-guide.md) - 开发技能/工具/插件
11. [MCP 集成](11-mcp-integration.md) - MCP 协议
12. [定时任务](12-cron-scheduling.md) - cron 调度

### 实战篇
13. [安全指南](13-security.md) - 安全最佳实践
14. [OpenClaw 迁移](14-openclaw-migration.md) - 迁移指南
15. [常见问题](15-faq.md) - FAQ

---

## 🚀 快速开始

### 安装 Hermes

```bash
# 使用安装脚本
curl -sSL https://hermes-agent.nousresearch.com/install.sh | bash

# 或使用 pip
pip install hermes-agent
```

### 初始设置

```bash
# 运行设置向导
hermes setup

# 配置模型
hermes config set model.default "anthropic/claude-opus-4.6"

# 配置 Telegram
hermes config set telegram.bot_token "your-bot-token"

# 启动网关
hermes gateway start
```

### 开始对话

```bash
# CLI 方式
hermes "你好，帮我写一个 Python 脚本"

# 或使用 Telegram/Discord 等平台
# 直接发送消息给 Bot
```

---

## 📊 项目统计

| 指标 | 数据 |
|------|------|
| **总章节** | 16 章 |
| **总行数** | 7,587 行 |
| **总大小** | ~135 KB |
| **估计字数** | ~120,000 字 |
| **翻译时间** | 2026-04-09 |
| **翻译者** | 赵小帅 |
| **原文版本** | v0.8.0 |
| **完成度** | 100% ✅ |

---

## 🔗 相关资源

| 资源 | 链接 |
|------|------|
| **官方文档** | https://hermes-agent.nousresearch.com/docs/ |
| **GitHub 仓库** | https://github.com/NousResearch/hermes-agent |
| **Discord 社区** | https://discord.gg/NousResearch |
| **技能市场** | https://agentskills.io |
| **Nous Research** | https://nousresearch.com |

---

## 📝 翻译说明

- **原文版本：** v0.8.0 (2026.4.8)
- **翻译者：** 赵小帅
- **翻译时间：** 2026 年 4 月 9 日
- **翻译风格：** 技术文档直译，保留代码示例
- **许可证：** MIT（与原文相同）

---

## 🤝 贡献

欢迎贡献！

1. Fork 本仓库
2. 创建分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建 Pull Request

---

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

---

## 🙏 致谢

- [Nous Research](https://nousresearch.com) - 创建 Hermes Agent
- [agentskills.io](https://agentskills.io) - 技能市场
- 所有贡献者和社区成员

---

*🎉 开始使用 Hermes 构建你的自进化 AI 助手吧！* 🚀
