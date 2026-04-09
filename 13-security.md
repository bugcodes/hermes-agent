# 第十三章：安全指南

## 安全架构概览

```
┌─────────────────────────────────────────────────────────────┐
│                      安全层                                  │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐         │
│  │  认证授权   │  │  沙盒隔离   │  │  审计日志   │         │
│  └─────────────┘  └─────────────┘  └─────────────┘         │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐         │
│  │  数据加密   │  │  访问控制   │  │  密钥管理   │         │
│  └─────────────┘  └─────────────┘  └─────────────┘         │
└─────────────────────────────────────────────────────────────┘
```

---

## 认证与授权

### DM 配对（推荐）

**什么是 DM 配对？**
- 首次使用时需要用户确认
- 之后只有授权用户可以对话
- 防止未授权访问

**启用 DM 配对：**
```bash
hermes config set messaging.dm_policy "pairing"
```

**配对流程：**
```
1. 用户发送消息到 Bot
2. Bot 回复："需要配对确认"
3. 用户在主会话确认
4. Bot 记住授权用户
5. 后续消息正常处理
```

**查看已授权用户：**
```bash
hermes gateway list-paired
```

**移除授权用户：**
```bash
hermes gateway unpair <user-id>
```

---

### 允许列表模式

**只允许特定用户：**
```bash
hermes config set messaging.dm_policy "allowlist"
hermes config set messaging.allowed_users "user1,user2,user3"
```

**开放模式（不推荐）：**
```bash
hermes config set messaging.dm_policy "open"
```

---

## 沙盒模式

### 沙盒级别

| 级别 | 描述 | 适用场景 |
|------|------|----------|
| `all` | 所有会话沙盒化 | 生产环境 |
| `non-main` | 仅非主会话沙盒化 | 开发环境 |
| `off` | 关闭沙盒 | 本地测试 |

**启用沙盒：**
```bash
hermes config set security.sandbox_mode "all"
```

### 沙盒功能

**文件系统限制：**
```bash
# 仅允许访问工作区
hermes config set security.fs_workspace_only true

# 设置工作区
hermes config set workspace.path "~/hermes-workspace"

# 允许特定路径
hermes config set fs.allowed_paths "~/projects,/tmp"
```

**网络限制：**
```bash
# 允许的域名
hermes config set network.allowed_hosts "api.example.com,github.com"

# 禁止的端口
hermes config set network.blocked_ports "22,23,3389"
```

**命令限制：**
```bash
# 禁止的命令
hermes config set terminal.blocked_commands "rm -rf,dd,mkfs"

# 需要审批的命令
hermes config set security.require_approval "true"
hermes config set security.approval_commands "sudo,rm,chmod"
```

---

## 密钥管理

### 环境变量存储

**正确做法：**
```bash
# 使用 .env 文件
echo "OPENROUTER_API_KEY=sk-xxx" >> ~/.hermes/.env
echo "TELEGRAM_BOT_TOKEN=xxx" >> ~/.hermes/.env

# 设置文件权限
chmod 600 ~/.hermes/.env
```

**错误做法：**
```bash
# ❌ 硬编码在代码中
API_KEY = "sk-xxx"

# ❌ 提交到 Git
git add .env

# ❌ 明文存储
echo "API_KEY=xxx" > ~/api_keys.txt
```

### 密钥轮换

```bash
# 定期轮换密钥
hermes secrets rotate openrouter

# 查看密钥年龄
hermes secrets age

# 密钥过期提醒
hermes config set secrets.rotation_days 90
```

### 密钥加密

```bash
# 启用加密存储
hermes config set secrets.encrypt true

# 设置加密密码
export HERMES_SECRETS_PASSWORD="your-strong-password"

# 加密现有密钥
hermes secrets encrypt
```

---

## 访问控制

### 工具权限

```bash
# 只允许特定工具
hermes config set tools.allowed "web_search,read_file,write_file"

# 禁止特定工具
hermes config set tools.disabled "terminal,execute_code"

# 按平台设置工具权限
hermes config set telegram.tools.allowed "web_search,read_file"
hermes config set discord.tools.allowed "web_search"
```

### 文件权限

```bash
# 读取权限
hermes config set fs.read_allowed_paths "~/projects,~/documents"

# 写入权限
hermes config set fs.write_allowed_paths "~/projects/output"

# 禁止访问
hermes config set fs.denied_paths "/etc,/root,/System"
```

### 网络权限

```bash
# 允许的 API
hermes config set network.allowed_endpoints "api.openrouter.ai,api.github.com"

# 禁止的内网访问
hermes config set network.block_internal true

# 允许的 IP 范围
hermes config set network.allowed_ips "192.168.1.0/24"
```

---

## 命令审批

### 审批模式

| 模式 | 描述 |
|------|------|
| `always` | 所有命令需要审批 |
| `sensitive` | 仅敏感命令需要审批 |
| `off` | 无需审批 |

**启用审批：**
```bash
hermes config set security.require_approval "sensitive"
```

### 敏感命令列表

```bash
# 查看敏感命令
hermes config get security.sensitive_commands

# 添加敏感命令
hermes config append security.sensitive_commands "curl,wget"

# 移除敏感命令
hermes config remove security.sensitive_commands "ls"
```

### 审批流程

```
用户请求 → 检测敏感命令 → 发送审批请求 → 用户确认 → 执行

审批请求格式：
⚠️ 敏感命令审批

命令：rm -rf ./temp
位置：/home/user/projects

是否执行？
[✅ 确认] [❌ 取消]
```

---

## 审计日志

### 启用审计

```bash
hermes config set security.audit_log true
hermes config set audit.log_path "~/.hermes/audit.log"
```

### 审计内容

```json
{
  "timestamp": "2026-04-09T10:00:00Z",
  "user": "user123",
  "action": "tool_call",
  "tool": "terminal",
  "command": "ls -la",
  "result": "success",
  "duration_ms": 150
}
```

### 查看审计日志

```bash
# 查看最近日志
hermes logs --audit --limit 50

# 按用户过滤
hermes logs --audit --user user123

# 按动作过滤
hermes logs --audit --action tool_call

# 导出日志
hermes logs export --audit --format json --output audit.json
```

### 日志保留

```bash
# 设置保留期限
hermes config set audit.retention_days 90

# 清理旧日志
hermes audit cleanup

# 归档日志
hermes audit archive --output audit-2026-04.tar.gz
```

---

## 数据安全

### 加密存储

```bash
# 启用记忆加密
hermes config set memory.encrypt true

# 启用会话加密
hermes config set sessions.encrypt true

# 设置加密算法
hermes config set security.encryption_algorithm "aes-256-gcm"
```

### 数据备份

```bash
# 备份所有数据
hermes backup create --output ~/backups/hermes-$(date +%Y%m%d).tar.gz

# 备份到云存储
hermes backup create --to s3://my-bucket/hermes/

# 恢复数据
hermes backup restore --input ~/backups/hermes-20260409.tar.gz
```

### 数据删除

```bash
# 安全删除文件
hermes secure-delete ./sensitive-file.txt

# 清空回收站
hermes secure-delete --empty-trash

# 擦除空闲空间
hermes secure-delete --wipe-free-space
```

---

## 网络安全

### TLS/SSL

```bash
# 强制 HTTPS
hermes config set network.require_tls true

# 验证证书
hermes config set network.verify_certs true

# 自定义 CA
hermes config set network.ca_bundle "/path/to/ca-bundle.crt"
```

### 防火墙规则

```bash
# 入站规则
hermes firewall add-rule --direction inbound --port 8080 --allow

# 出站规则
hermes firewall add-rule --direction outbound --host api.example.com --allow

# 查看规则
hermes firewall list-rules
```

### 速率限制

```bash
# 全局速率限制
hermes config set rate_limit.global "100/minute"

# 每用户速率限制
hermes config set rate_limit.per_user "20/minute"

# 每工具速率限制
hermes config set rate_limit.tools.web_search "10/minute"
```

---

## 漏洞防护

### XSS 防护

```bash
# 启用 XSS 过滤
hermes config set security.xss_filter true

# 清理输出
hermes config set security.sanitize_output true
```

### 注入防护

```bash
# 命令注入防护
hermes config set security.command_injection_protection true

# SQL 注入防护
hermes config set security.sql_injection_protection true

# 路径遍历防护
hermes config set security.path_traversal_protection true
```

### CSRF 防护

```bash
# 启用 CSRF Token
hermes config set security.csrf_protection true

# Token 过期时间
hermes config set security.csrf_token_expiry 3600
```

---

## 安全最佳实践

### 1. 最小权限原则

```bash
# ✅ 只授予必要权限
hermes config set tools.allowed "web_search,read_file"

# ❌ 授予所有权限
hermes config set tools.allowed "*"
```

### 2. 定期更新

```bash
# 更新 Hermes
hermes update

# 更新插件
hermes plugins update-all

# 检查安全更新
hermes security check-updates
```

### 3. 监控异常

```bash
# 启用异常检测
hermes config set security.anomaly_detection true

# 设置告警
hermes config set security.alert_on_anomaly true

# 查看异常
hermes security list-anomalies
```

### 4. 安全审查

```bash
# 定期安全审查
hermes security audit

# 检查配置
hermes security check-config

# 生成报告
hermes security report --output security-report.pdf
```

### 5. 事件响应

```bash
# 发现入侵时
hermes security lockdown  # 立即锁定

# 撤销所有会话
hermes sessions revoke-all

# 轮换所有密钥
hermes secrets rotate-all

# 查看入侵证据
hermes logs --audit --since "2026-04-08"
```

---

## 安全清单

### 部署前检查

- [ ] 启用沙盒模式
- [ ] 启用 DM 配对
- [ ] 设置文件权限（600）
- [ ] 配置密钥加密
- [ ] 启用审计日志
- [ ] 设置速率限制
- [ ] 配置防火墙
- [ ] 启用 TLS

### 定期检查

- [ ] 每周审查审计日志
- [ ] 每月轮换密钥
- [ ] 每月更新系统
- [ ] 每季度安全审查
- [ ] 每半年渗透测试

### 事件响应

- [ ] 制定响应计划
- [ ] 准备恢复流程
- [ ] 备份关键数据
- [ ] 测试恢复流程

---

## 下一步

- [第十四章：OpenClaw 迁移](14-openclaw-migration.md) - 从 OpenClaw 迁移
- [第十五章：常见问题](15-faq.md) - FAQ

---

*继续阅读：[OpenClaw 迁移 →](14-openclaw-migration.md)*
