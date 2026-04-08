# 第四章：消息网关

## 什么是消息网关？

消息网关让你可以通过 Telegram、Discord、Slack、WhatsApp、Signal 等平台与 Hermes 对话，而不是局限于终端。

## 支持的平台

| 平台 | 状态 | 特点 |
|------|------|------|
| **Telegram** | ✅ 完全支持 | 推荐，功能最全 |
| **Discord** | ✅ 完全支持 | 社区集成 |
| **Slack** | ✅ 完全支持 | 团队协作 |
| **WhatsApp** | ✅ 支持 | 即时通讯 |
| **Signal** | ✅ 支持 | 加密通讯 |
| **Email** | ✅ 支持 | 异步通讯 |
| **Home Assistant** | ✅ 支持 | 智能家居 |

## 快速设置

### 1. 启动网关设置

```bash
hermes gateway setup
```

### 2. 选择平台

根据提示选择要配置的平台。

### 3. 完成认证

不同平台有不同的认证流程：

**Telegram：**
1. 联系 @BotFather 创建 Bot
2. 获取 Bot Token
3. 在 Hermes 中输入 Token

**Discord：**
1. 创建 Discord 应用
2. 获取 Bot Token
3. 邀请 Bot 到服务器

**Slack：**
1. 创建 Slack 应用
2. 获取 Bot Token
3. 安装到工作区

### 4. 启动网关

```bash
hermes gateway start
```

## 平台特定命令

### Telegram

| 命令 | 说明 |
|------|------|
| `/start` | 开始对话 |
| `/new` | 新对话 |
| `/status` | 查看状态 |
| `/sethome` | 设置工作目录 |

### Discord

| 命令 | 说明 |
|------|------|
| `/hermes new` | 新对话 |
| `/hermes status` | 查看状态 |
| `/hermes stop` | 停止任务 |

### Slack

| 命令 | 说明 |
|------|------|
| `/hermes` | 开始对话 |
| `/hermes new` | 新对话 |

## 跨平台对话连续性

Hermes 支持跨平台对话连续性：

```bash
# 设置主平台
hermes config set messaging.home_platform telegram

# 启用对话同步
hermes config set messaging.sync_cross_platform true
```

这样你在 Telegram 开始的对话，可以在 Discord 继续。

## 语音备忘录

Hermes 支持语音备忘录转录：

**Telegram：**
1. 发送语音消息
2. Hermes 自动转录
3. 基于转录内容回复

**配置：**
```bash
hermes config set messaging.voice_transcription true
hermes config set transcription.provider elevenlabs
```

## 安全设置

### DM 配对

启用 DM 配对，只允许授权用户与 Bot 对话：

```bash
hermes config set messaging.dm_policy pairing
```

### 命令审批

启用敏感命令审批：

```bash
hermes config set security.require_approval true
```

### 平台隔离

不同平台使用不同配置：

```bash
hermes config set telegram.workdir ~/telegram-tasks
hermes config set discord.workdir ~/discord-tasks
```

## 故障排除

### 网关无法启动

```bash
# 检查配置
hermes gateway status

# 查看日志
hermes gateway logs

# 重启网关
hermes gateway restart
```

### 消息不响应

1. 检查 Bot 是否在线
2. 检查用户权限
3. 查看网关日志
4. 重启网关

### Token 失效

```bash
# 重新配置平台
hermes gateway setup [platform]

# 更新 Token
hermes config set [platform].bot_token [new-token]
```

## 最佳实践

### 1. 平台选择

- **个人使用：** Telegram（功能最全）
- **团队协作：** Slack/Discord
- **企业环境：** Slack/Teams
- **隐私优先：** Signal

### 2. 安全配置

- 始终启用 DM 配对
- 敏感命令要求审批
- 定期审查授权用户

### 3. 性能优化

- 长任务使用异步交付
- 大文件使用云存储链接
- 定期清理对话历史

## 下一步

- [第五章：配置详解](05-configuration.md) - 配置文件、选项
- [第六章：工具系统](06-tools.md) - 40+ 工具详解
- [第十三章：安全指南](13-security.md) - 安全最佳实践

---

*继续阅读：[配置详解 →](05-configuration.md)*
