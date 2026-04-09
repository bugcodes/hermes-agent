# 第十四章：从 OpenClaw 迁移

## 为什么要迁移到 Hermes？

### Hermes 优势

| 特性 | OpenClaw | Hermes Agent |
|------|----------|--------------|
| 技能系统 | ⚠️ 基础 | ✅ 自进化 |
| 记忆系统 | ⚠️ 基础 | ✅ FTS5+ 向量 |
| 工具系统 | ✅ 良好 | ✅ 40+ 工具 |
| 多平台 | ✅ 支持 | ✅ 原生支持 |
| 定时任务 | ⚠️ 基础 | ✅ 完整 cron |
| 子 Agent | ❌ 无 | ✅ 委托系统 |
| MCP 集成 | ❌ 无 | ✅ 完整支持 |
| 云端部署 | ⚠️ 有限 | ✅ 6 种后端 |
| 研究支持 | ❌ 无 | ✅ RL 训练 |

### 迁移收益

- 🚀 **更强的自进化能力** - 技能从经验中学习
- 🧠 **更好的记忆系统** - 跨会话连续性
- 🛠️ **更多的工具** - 40+ 内置工具
- ☁️ **更灵活的部署** - 本地/云/无服务器
- 📊 **研究就绪** - RL 训练环境

---

## 迁移前准备

### 1. 备份 OpenClaw 数据

```bash
# 备份配置
cp -r ~/.openclaw ~/backups/openclaw-config-$(date +%Y%m%d)

# 备份记忆
cp -r ~/Documents/OpenClaw/memory ~/backups/openclaw-memory-$(date +%Y%m%d)

# 备份技能
cp -r ~/Documents/OpenClaw/skills ~/backups/openclaw-skills-$(date +%Y%m%d)

# 备份会话历史
cp -r ~/Documents/OpenClaw/sessions ~/backups/openclaw-sessions-$(date +%Y%m%d)
```

### 2. 记录当前配置

```bash
# 导出 OpenClaw 配置
openclaw config export --output openclaw-config.json

# 列出已安装技能
openclaw skills list --output openclaw-skills.txt

# 列出定时任务
openclaw cron list --output openclaw-cron.txt
```

### 3. 安装 Hermes

```bash
# 安装 Hermes
curl -sSL https://hermes-agent.nousresearch.com/install.sh | bash

# 验证安装
hermes --version

# 初始设置
hermes setup
```

---

## 迁移步骤

### 步骤 1：迁移配置

**OpenClaw 配置：**
```yaml
# ~/.openclaw/config.yaml
telegram:
  botToken: "xxx"
  groupPolicy: "allowlist"

model:
  provider: "openrouter"
  default: "anthropic/claude-3-opus"

security:
  sandbox: true
```

**Hermes 配置：**
```bash
# 设置 Telegram
hermes config set telegram.bot_token "xxx"
hermes config set messaging.dm_policy "pairing"

# 设置模型
hermes config set model.provider "auto"
hermes config set model.default "anthropic/claude-opus-4.6"

# 设置安全
hermes config set security.sandbox_mode "all"
```

---

### 步骤 2：迁移记忆

**OpenClaw 记忆结构：**
```
~/Documents/OpenClaw/memory/
├── MEMORY.md
├── 2026-04-08.md
├── 2026-04-09.md
└── heartbeat-state.json
```

**Hermes 记忆结构：**
```
~/.hermes/memory/
├── user.md
├── projects/
├── notes/
└── honcho/
```

**迁移脚本：**
```bash
#!/bin/bash
# migrate-memory.sh

# 迁移长期记忆
cp ~/Documents/OpenClaw/memory/MEMORY.md ~/.hermes/memory/user.md

# 迁移每日记忆
for file in ~/Documents/OpenClaw/memory/*.md; do
    if [[ "$file" != *"MEMORY.md"* ]]; then
        cp "$file" ~/.hermes/memory/notes/
    fi
done

# 重新索引
hermes memory reindex

echo "记忆迁移完成！"
```

**执行迁移：**
```bash
chmod +x migrate-memory.sh
./migrate-memory.sh
```

---

### 步骤 3：迁移技能

**OpenClaw 技能结构：**
```
~/Documents/OpenClaw/skills/
├── weather/SKILL.md
├── github/SKILL.md
└── healthcheck/SKILL.md
```

**Hermes 技能结构：**
```
~/.hermes/skills/
├── coding/
├── writing/
├── research/
└── custom/
```

**迁移脚本：**
```bash
#!/bin/bash
# migrate-skills.sh

SKILL_DIR=~/Documents/OpenClaw/skills
TARGET_DIR=~/.hermes/skills/custom

mkdir -p "$TARGET_DIR"

for skill in "$SKILL_DIR"/*/; do
    skill_name=$(basename "$skill")
    
    # 转换 SKILL.md 为 Hermes 格式
    if [[ -f "$skill/SKILL.md" ]]; then
        echo "迁移技能：$skill_name"
        
        # 创建 Hermes 技能文件
        cat > "$TARGET_DIR/$skill_name.md" << EOF
# $skill_name

## 迁移自 OpenClaw

$(cat "$skill/SKILL.md")

## Hermes 增强
- 添加质量检查清单
- 添加示例
- 添加版本历史
EOF
    fi
done

echo "技能迁移完成！"
```

**执行迁移：**
```bash
chmod +x migrate-skills.sh
./migrate-skills.sh
```

---

### 步骤 4：迁移定时任务

**OpenClaw 定时任务：**
```bash
openclaw cron list
# 输出：
# - 每日学习提醒 (0 20 * * *)
# - 周报 (0 9 * * 1)
```

**Hermes 迁移：**
```bash
# 迁移学习提醒
hermes cronjob create "每日学习提醒" "0 20 * * *" \
  --command "提醒大哥开始 Java 学习" \
  --deliver telegram:@user

# 迁移周报
hermes cronjob create "周报" "0 9 * * 1" \
  --command "生成本周工作总结" \
  --deliver telegram:@user
```

**批量迁移脚本：**
```bash
#!/bin/bash
# migrate-cron.sh

openclaw cron list --json | jq -r '.[]' | while read -r job; do
    name=$(echo "$job" | jq -r '.name')
    schedule=$(echo "$job" | jq -r '.schedule')
    command=$(echo "$job" | jq -r '.command')
    
    hermes cronjob create "$name" "$schedule" \
      --command "$command" \
      --deliver telegram:@user
done

echo "定时任务迁移完成！"
```

---

### 步骤 5：迁移工具配置

**OpenClaw 工具配置：**
```yaml
# ~/.openclaw/tools.yaml
tools:
  exec:
    enabled: true
    timeout: 180
  fs:
    allowedPaths: ["~/projects", "/tmp"]
```

**Hermes 配置：**
```bash
# 终端配置
hermes config set terminal.backend "local"
hermes config set terminal.timeout 180

# 文件系统配置
hermes config set fs.allowed_paths "~/projects,/tmp"
hermes config set security.fs_workspace_only true
```

---

### 步骤 6：迁移消息网关

**OpenClaw 网关配置：**
```yaml
# ~/.openclaw/gateway.yaml
telegram:
  botToken: "xxx"
  groupPolicy: "allowlist"
  allowedUsers: ["user1", "user2"]

discord:
  botToken: "xxx"
  guildId: "xxx"
```

**Hermes 配置：**
```bash
# Telegram
hermes config set telegram.bot_token "xxx"
hermes config set messaging.dm_policy "allowlist"
hermes config set messaging.allowed_users "user1,user2"

# Discord
hermes config set discord.bot_token "xxx"
hermes config set discord.guild_id "xxx"

# 启动网关
hermes gateway start
```

---

## 迁移后验证

### 1. 验证配置

```bash
# 检查配置
hermes config show

# 验证连接
hermes auth check

# 测试模型
hermes model test
```

### 2. 验证记忆

```bash
# 查看记忆
hermes memory view user

# 搜索记忆
hermes memory search "OpenClaw"

# 验证索引
hermes memory index-status
```

### 3. 验证技能

```bash
# 列出技能
hermes skills list

# 测试技能
hermes skills test custom/weather

# 触发技能
使用天气技能：北京天气如何？
```

### 4. 验证定时任务

```bash
# 列出任务
hermes cronjob list

# 手动触发
hermes cronjob trigger <job-id>

# 查看下次执行
hermes cronjob next <job-id>
```

### 5. 验证网关

```bash
# 查看状态
hermes gateway status

# 测试消息
hermes message send telegram:@user "迁移测试"

# 查看日志
hermes logs --gateway
```

---

## 常见问题

### Q1: 技能不工作？

**A:** 检查技能格式：
```bash
# 验证技能
hermes skills validate custom/skill-name

# 查看技能详情
hermes skills view custom/skill-name
```

### Q2: 记忆找不到？

**A:** 重建索引：
```bash
hermes memory reindex
```

### Q3: 网关无法启动？

**A:** 检查配置和 Token：
```bash
hermes gateway status
hermes auth check
```

### Q4: 定时任务不执行？

**A:** 检查任务状态：
```bash
hermes cronjob view <job-id>
hermes cronjob history <job-id>
```

---

## 回滚方案

### 如果迁移失败

```bash
# 1. 停止 Hermes
hermes gateway stop

# 2. 恢复 OpenClaw 配置
rm -rf ~/.hermes
cp -r ~/backups/openclaw-config-* ~/.openclaw

# 3. 恢复记忆
rm -rf ~/Documents/OpenClaw/memory
cp -r ~/backups/openclaw-memory-* ~/Documents/OpenClaw/memory

# 4. 恢复技能
rm -rf ~/Documents/OpenClaw/skills
cp -r ~/backups/openclaw-skills-* ~/Documents/OpenClaw/skills

# 5. 重启 OpenClaw
openclaw gateway restart
```

---

## 迁移检查清单

### 迁移前

- [ ] 备份所有数据
- [ ] 记录当前配置
- [ ] 准备回滚方案
- [ ] 通知用户维护窗口

### 迁移中

- [ ] 迁移配置
- [ ] 迁移记忆
- [ ] 迁移技能
- [ ] 迁移定时任务
- [ ] 迁移网关配置

### 迁移后

- [ ] 验证配置
- [ ] 验证记忆
- [ ] 验证技能
- [ ] 验证定时任务
- [ ] 验证网关
- [ ] 测试完整流程
- [ ] 通知用户完成

---

## 下一步

- [第十五章：常见问题](15-faq.md) - FAQ

---

*继续阅读：[常见问题 →](15-faq.md)*
