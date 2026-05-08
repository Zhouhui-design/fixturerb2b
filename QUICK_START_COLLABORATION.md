# 🚀 5分钟快速启动自动化协作系统

## 前提条件

- ✅ 项目已推送到 GitHub
- ✅ 有 GitHub 账号
- ✅ 选择一个通知方式（邮件 或 钉钉）

---

## ⚡ 快速配置（3步完成）

### 步骤 1：配置 GitHub Secrets（2分钟）

1. 访问你的 GitHub 仓库
2. 点击 **Settings** → **Secrets and variables** → **Actions**
3. 点击 **New repository secret**

#### 选项 A：邮件通知（推荐）

添加以下 3 个 Secrets：

```
Name: EMAIL_USERNAME
Value: your-email@gmail.com

Name: EMAIL_PASSWORD  
Value: your-app-password  ← 不是登录密码，是应用专用密码

Name: NOTIFICATION_EMAIL
Value: recipient@example.com  ← 接收通知的邮箱
```

**如何获取 Gmail 应用专用密码**：
1. 访问 https://myaccount.google.com/apppasswords
2. 选择"邮件"和"其他设备"
3. 生成16位密码
4. 复制到 `EMAIL_PASSWORD`

#### 选项 B：钉钉通知

添加以下 1 个 Secret：

```
Name: DINGTALK_WEBHOOK_TOKEN
Value: xxxxxxxxxxxxxx  ← 钉钉机器人的 access_token
```

**如何获取钉钉 Webhook Token**：
1. 钉钉群 → 群设置 → 智能群助手 → 添加机器人
2. 选择"自定义"机器人
3. 安全设置：**必须选择"自定义关键词"**，输入：`协作`
4. 复制 Webhook URL 中的 token 部分
   - URL格式: `https://oapi.dingtalk.com/robot/send?access_token=xxxxx`
   - 只需要 `xxxxx` 这部分

---

### 步骤 2：测试工作流（1分钟）

在终端执行：

```bash
# 修改任意协作文档
echo "## Test Update" >> TASK_HANDOFF_TO_OPENCLAW.md
echo "Testing notification system..." >> TASK_HANDOFF_TO_OPENCLAW.md

# 提交并推送
git add TASK_HANDOFF_TO_OPENCLAW.md
git commit -m "test: trigger collaboration notifier"
git push
```

---

### 步骤 3：验证通知（2分钟）

#### 检查 GitHub Actions

访问：`https://github.com/your-username/fixturerb2b/actions`

应该看到：
- ✅ Collaboration Update Notifier 工作流正在运行或已完成
- ✅ 绿色勾号表示成功

#### 检查通知

**如果配置了邮件**：
- 📧 检查收件箱（包括垃圾邮件文件夹）
- 主题：`[fixr2026.com] 协作文档更新通知`

**如果配置了钉钉**：
- 💬 钉钉群收到消息
- 内容包含更新的文件列表和提交者信息

**GitHub Issue**（自动创建）：
- 📋 访问：`https://github.com/your-username/fixturerb2b/issues`
- 应该看到一个标题为 `📋 协作文文档更新 - 2026-05-08` 的 Issue

---

## ✅ 验证清单

完成以上步骤后，确认以下内容：

- [ ] GitHub Secrets 已配置
- [ ] 测试 commit 已推送
- [ ] GitHub Actions 工作流成功运行
- [ ] 收到至少一种通知（邮件/钉钉/Issue）
- [ ] 通知内容包含正确的文件信息和提交者

如果全部打勾，恭喜！自动化协作系统已成功启动！🎉

---

## 🔧 故障排查

### 问题 1：GitHub Actions 失败

**检查日志**：
1. 访问 Actions 页面
2. 点击失败的工作流
3. 查看错误信息

**常见错误**：
- ❌ `Secret not found` → 检查 Secrets 名称是否正确
- ❌ `Authentication failed` → 检查邮箱密码是否正确
- ❌ `Permission denied` → 检查仓库权限

### 问题 2：没有收到邮件

**检查清单**：
1. ✅ 确认 `EMAIL_USERNAME` 和 `EMAIL_PASSWORD` 正确
2. ✅ 使用应用专用密码，不是登录密码
3. ✅ 检查垃圾邮件文件夹
4. ✅ 确认 `NOTIFICATION_EMAIL` 地址正确

**测试邮件发送**：
```bash
# 手动测试（需要安装 mailutils）
echo "Test" | mail -s "Test" your-email@example.com
```

### 问题 3：没有收到钉钉消息

**检查清单**：
1. ✅ 确认 `DINGTALK_WEBHOOK_TOKEN` 正确
2. ✅ 确认机器人安全设置中添加了关键词"协作"
3. ✅ 确认机器人已添加到群聊
4. ✅ 检查钉钉消息通知设置

---

## 📊 工作原理

```
阿杰完成任务
    ↓
更新任务文档 (TASK_HANDOFF_TO_OPENCLAW.md)
    ↓
git add + git commit + git push
    ↓
GitHub 检测到 push 事件
    ↓
触发 Collaboration Update Notifier 工作流
    ↓
检查工作流配置的路径匹配
    ↓
检测到协作文档更新 ✓
    ↓
并行执行：
  ├─→ 发送邮件通知
  ├─→ 发送钉钉消息
  └─→ 创建 GitHub Issue
    ↓
Lingma 收到通知
    ↓
查看更新内容，继续处理任务
```

---

## 🎯 下一步

### 阿杰的日常操作

```bash
# 1. 完成任务后更新文档
nano TASK_HANDOFF_TO_OPENCLAW.md
# 标记完成：[x] 任务名称

# 2. 提交代码
git add .
git commit -m "feat: 完成 XXX 任务"
git push

# 3. 自动触发通知（无需额外操作）
```

### Lingma 的日常操作

```
1. 收到通知（邮件/钉钉/GitHub Issue）
2. 点击链接查看详细更新
3. 根据任务清单继续优化
4. 完成后同样 commit + push
5. 循环...
```

---

## 💡 高级配置（可选）

### 修改检查频率

编辑 `.github/workflows/collaboration-notifier.yml`：

```yaml
schedule:
  - cron: '0 */2 * * *'  # 改为每2小时检查一次
```

### 添加更多监控文件

```yaml
on:
  push:
    branches: [main]
    paths:
      - 'TASK_HANDOFF_TO_OPENCLAW.md'
      - 'GEO_SEO_TASKS.md'
      - '*.md'  # 监控所有 Markdown 文件
```

### 禁用某个通知渠道

注释掉对应的 step：

```yaml
# - name: Send notification via DingTalk
#   if: steps.check.outputs.has_updates == 'true'
#   ...
```

---

## 📞 需要帮助？

如果遇到问题：

1. 查看完整文档：`COLLABORATION_NOTIFICATION_SYSTEM.md`
2. 检查 GitHub Actions 日志
3. 查看本地日志：`logs/git-collab-notify.log`

---

**祝协作愉快！** 🤝✨
