# 第十二章：定时任务

## 什么是定时任务？

**定时任务（Cron Jobs）** 让 Hermes 能够：
- ⏰ 按计划自动执行任务
- 📅 每日/每周/每月报告
- 🔁 周期性检查和提醒
- 🌙 夜间自动化
- 📊 定期数据同步

**无需人工干预，自动运行。**

---

## Cron 表达式

### 基本格式

```
┌────── 分钟 (0-59)
│ ┌──── 小时 (0-23)
│ │ ┌── 日期 (1-31)
│ │ │ ┌─ 月份 (1-12)
│ │ │ │ ┌ 星期 (0-6, 0=周日)
│ │ │ │ │
* * * * *
```

### 常用示例

| 表达式 | 含义 |
|--------|------|
| `0 9 * * *` | 每天上午 9 点 |
| `0 0 * * *` | 每天午夜 |
| `0 0 * * 0` | 每周日凌晨 |
| `0 0 1 * *` | 每月 1 日午夜 |
| `*/30 * * * *` | 每 30 分钟 |
| `0 */2 * * *` | 每 2 小时 |
| `0 9 * * 1-5` | 工作日每天 9 点 |
| `0 0,12 * * *` | 每天午夜和中午 |

### 特殊字符

| 字符 | 含义 | 示例 |
|------|------|------|
| `*` | 任意值 | `* * * * *` 每分钟 |
| `,` | 分隔多个值 | `0 9,17 * * *` 9 点和 17 点 |
| `-` | 范围 | `0 9-17 * * *` 9 点到 17 点 |
| `/` | 步长 | `*/15 * * * *` 每 15 分钟 |

---

## 定时任务命令

### 创建任务

```bash
# 基本创建
hermes cronjob create "每天发送日报" "0 18 * * *"

# 指定任务内容
hermes cronjob create "周报" "0 9 * * 1" \
  --command "生成上周工作总结"

# 指定交付平台
hermes cronjob create "日报" "0 9 * * *" \
  --deliver telegram:@user

# 完整选项
hermes cronjob create "月度报告" "0 9 1 * *" \
  --command "生成本月报告" \
  --deliver telegram:@channel \
  --timezone "Asia/Shanghai" \
  --enabled true
```

### 列出任务

```bash
# 列出所有任务
hermes cronjob list

# 列出启用的任务
hermes cronjob list --enabled

# 列出禁用的任务
hermes cronjob list --disabled

# JSON 格式
hermes cronjob list --json
```

### 查看任务详情

```bash
# 查看任务
hermes cronjob view <job-id>

# 查看任务历史
hermes cronjob history <job-id>

# 查看下次执行时间
hermes cronjob next <job-id>
```

### 编辑任务

```bash
# 编辑任务
hermes cronjob edit <job-id>

# 更新命令
hermes cronjob update <job-id> --command "新命令"

# 更新 Cron 表达式
hermes cronjob update <job-id> --schedule "0 10 * * *"

# 更新交付方式
hermes cronjob update <job-id> --deliver "discord:@channel"
```

### 启用/禁用任务

```bash
# 暂停任务
hermes cronjob pause <job-id>

# 恢复任务
hermes cronjob resume <job-id>

# 启用任务
hermes cronjob enable <job-id>

# 禁用任务
hermes cronjob disable <job-id>
```

### 删除任务

```bash
# 删除任务
hermes cronjob remove <job-id>

# 删除所有任务（危险！）
hermes cronjob clear --all

# 删除已完成的任务
hermes cronjob clear --completed
```

### 手动触发

```bash
# 立即执行任务
hermes cronjob trigger <job-id>

# 强制执行（即使禁用）
hermes cronjob trigger <job-id> --force
```

---

## 任务类型

### 1. 报告类任务

**日报：**
```bash
hermes cronjob create "日报" "0 18 * * *" \
  --command "
    1. 总结今日完成的工作
    2. 列出遇到的问题
    3. 明日计划
  " \
  --deliver telegram:@user
```

**周报：**
```bash
hermes cronjob create "周报" "0 9 * * 1" \
  --command "
    1. 本周工作总结
    2. 关键指标
    3. 问题和风险
    4. 下周计划
  " \
  --deliver email:boss@example.com
```

**月报：**
```bash
hermes cronjob create "月报" "0 9 1 * *" \
  --command "
    1. 本月目标完成情况
    2. 数据分析
    3. 团队表现
    4. 下月计划
  " \
  --deliver slack:#reports
```

---

### 2. 提醒类任务

**会议提醒：**
```bash
hermes cronjob create "晨会提醒" "30 8 * * 1-5" \
  --command "提醒：15 分钟后晨会" \
  --deliver telegram:@team
```

**截止日期提醒：**
```bash
hermes cronjob create "项目截止提醒" "0 9 * * *" \
  --command "
    检查项目截止日期：
    - 项目 A: 还剩 3 天
    - 项目 B: 还剩 1 周
  " \
  --deliver telegram:@user
```

**生日提醒：**
```bash
hermes cronjob create "生日提醒" "0 9 * * *" \
  --command "
    今天过生日的人：
    - 张三 🎂
  " \
  --deliver telegram:@family
```

---

### 3. 数据同步任务

**备份任务：**
```bash
hermes cronjob create "每日备份" "0 2 * * *" \
  --command "
    1. 备份数据库
    2. 备份文件
    3. 上传到云存储
  " \
  --deliver telegram:@admin
```

**数据同步：**
```bash
hermes cronjob create "数据同步" "0 */6 * * *" \
  --command "
    1. 从 API 拉取数据
    2. 处理数据
    3. 写入数据库
  " \
  --deliver telegram:@dev
```

**日志清理：**
```bash
hermes cronjob create "日志清理" "0 3 * * 0" \
  --command "
    1. 删除 30 天前的日志
    2. 压缩旧日志
    3. 报告清理结果
  "
```

---

### 4. 监控任务

**健康检查：**
```bash
hermes cronjob create "健康检查" "*/5 * * * *" \
  --command "
    1. 检查 API 状态
    2. 检查数据库连接
    3. 检查磁盘空间
  " \
  --deliver telegram:@ops
```

**指标收集：**
```bash
hermes cronjob create "指标收集" "*/15 * * * *" \
  --command "
    1. 收集 CPU 使用率
    2. 收集内存使用率
    3. 收集请求数
    4. 发送到监控系统
  "
```

**错误监控：**
```bash
hermes cronjob create "错误监控" "0 * * * *" \
  --command "
    1. 检查错误日志
    2. 统计错误数
    3. 发送异常报告
  " \
  --deliver telegram:@ops
```

---

### 5. 内容发布任务

**社交媒体发布：**
```bash
hermes cronjob create "Twitter 发布" "0 10 * * *" \
  --command "
    1. 生成今日内容
    2. 添加话题标签
    3. 发布到 Twitter
  " \
  --deliver twitter:@account
```

**博客发布：**
```bash
hermes cronjob create "博客发布" "0 9 * * 3" \
  --command "
    1. 检查草稿
    2. 最终审查
    3. 发布博客
  " \
  --deliver telegram:@user
```

**新闻推送：**
```bash
hermes cronjob create "新闻推送" "0 8 * * 1-5" \
  --command "
    1. 收集行业新闻
    2. 筛选重要新闻
    3. 生成摘要
    4. 发送到群组
  " \
  --deliver telegram:@news
```

---

## 交付方式

### Telegram

```bash
# 个人消息
hermes cronjob create "提醒" "0 9 * * *" \
  --deliver telegram:@username

# 群组消息
hermes cronjob create "通知" "0 9 * * *" \
  --deliver telegram:@groupname

# 频道消息
hermes cronjob create "广播" "0 9 * * *" \
  --deliver telegram:@channel
```

### Discord

```bash
# 频道消息
hermes cronjob create "通知" "0 9 * * *" \
  --deliver discord:#general

# DM 消息
hermes cronjob create "提醒" "0 9 * * *" \
  --deliver discord:@user
```

### Slack

```bash
# 频道消息
hermes cronjob create "报告" "0 9 * * *" \
  --deliver slack:#reports

# DM 消息
hermes cronjob create "提醒" "0 9 * * *" \
  --deliver slack:@user
```

### Email

```bash
hermes cronjob create "周报" "0 9 * * 1" \
  --deliver email:boss@example.com
```

### 多平台交付

```bash
hermes cronjob create "重要通知" "0 9 * * *" \
  --deliver telegram:@user,discord:@user,email:user@example.com
```

---

## 任务配置

### 配置文件

```yaml
# ~/.hermes/cronjobs.yaml
cronjobs:
  - id: daily-report
    name: "日报"
    schedule: "0 18 * * *"
    command: |
      1. 总结今日工作
      2. 列出问题
      3. 明日计划
    deliver:
      - telegram:@user
    timezone: "Asia/Shanghai"
    enabled: true
    
  - id: weekly-report
    name: "周报"
    schedule: "0 9 * * 1"
    command: |
      1. 本周总结
      2. 关键指标
      3. 下周计划
    deliver:
      - email:boss@example.com
    timezone: "Asia/Shanghai"
    enabled: true
```

### 环境变量

```bash
# 设置时区
export HERMES_CRON_TIMEZONE="Asia/Shanghai"

# 设置默认交付方式
export HERMES_CRON_DELIVER="telegram:@user"

# 启用/禁用
export HERMES_CRON_ENABLED="true"
```

---

## 任务监控

### 查看执行历史

```bash
# 查看任务历史
hermes cronjob history <job-id>

# 查看最近执行
hermes cronjob history <job-id> --limit 10

# 查看失败的执行
hermes cronjob history <job-id> --status failed
```

### 执行统计

```bash
# 查看统计
hermes cronjob stats <job-id>

# 所有任务统计
hermes cronjob stats --all
```

**输出示例：**
```
任务：日报
总执行次数：127
成功：125
失败：2
成功率：98.4%
平均执行时间：3.2s
上次执行：2026-04-09 18:00:00
下次执行：2026-04-10 18:00:00
```

### 告警配置

```bash
# 设置失败告警
hermes cronjob alert <job-id> \
  --on-failure \
  --deliver telegram:@admin

# 设置超时告警
hermes cronjob alert <job-id> \
  --on-timeout \
  --timeout 300 \
  --deliver telegram:@admin

# 设置连续失败告警
hermes cronjob alert <job-id> \
  --consecutive-failures 3 \
  --deliver telegram:@admin
```

---

## 故障排除

### 任务未执行

```bash
# 1. 检查任务状态
hermes cronjob view <job-id>

# 2. 检查是否启用
hermes cronjob list --enabled

# 3. 查看日志
hermes logs --cronjob <job-id>

# 4. 检查网关状态
hermes gateway status
```

### 任务执行失败

```bash
# 1. 查看详细错误
hermes cronjob history <job-id> --status failed

# 2. 手动触发测试
hermes cronjob trigger <job-id>

# 3. 查看错误日志
hermes logs --cronjob <job-id> --level debug
```

### 交付失败

```bash
# 1. 检查交付配置
hermes cronjob view <job-id>

# 2. 测试交付
hermes message send telegram:@user "测试"

# 3. 检查网关
hermes gateway status
```

---

## 最佳实践

### 1. 任务命名

```bash
# ✅ 好的命名
hermes cronjob create "daily-report-18:00" ...
hermes cronjob create "weekly-backup-sunday" ...

# ❌ 差的命名
hermes cronjob create "任务 1" ...
hermes cronjob create "test" ...
```

### 2. 错误处理

```yaml
# 在任务中包含错误处理
command: |
  try:
    1. 执行主要任务
  except Exception as e:
    2. 记录错误
    3. 发送告警
```

### 3. 超时设置

```bash
# 设置合理超时
hermes cronjob create "长任务" "0 2 * * *" \
  --timeout 600  # 10 分钟
```

### 4. 日志记录

```bash
# 启用详细日志
hermes config set cronjob.logging "verbose"

# 定期清理日志
hermes cronjob create "日志清理" "0 3 * * 0" \
  --command "清理 30 天前的 cronjob 日志"
```

### 5. 备份配置

```bash
# 导出任务配置
hermes cronjob export --output cronjobs-backup.yaml

# 导入任务配置
hermes cronjob import --input cronjobs-backup.yaml
```

---

## 高级特性

### 任务依赖

```yaml
# 任务 B 在任务 A 完成后执行
cronjobs:
  - id: task-a
    schedule: "0 1 * * *"
    command: "执行任务 A"
    
  - id: task-b
    schedule: "0 2 * * *"
    command: "执行任务 B"
    depends_on:
      - task-a
```

### 条件执行

```yaml
# 仅在工作日执行
cronjobs:
  - id: weekday-task
    schedule: "0 9 * * 1-5"
    command: "工作日任务"
    
# 仅在周末执行
cronjobs:
  - id: weekend-task
    schedule: "0 10 * * 0,6"
    command: "周末任务"
```

### 动态任务

```bash
# 根据条件创建任务
hermes cronjob create-dynamic \
  --condition "project.active" \
  --schedule "0 9 * * *" \
  --command "项目报告"
```

---

## 下一步

- [第十三章：安全指南](13-security.md) - 安全最佳实践
- [第十四章：OpenClaw 迁移](14-openclaw-migration.md) - 从 OpenClaw 迁移
- [第十五章：常见问题](15-faq.md) - FAQ

---

*继续阅读：[安全指南 →](13-security.md)*
