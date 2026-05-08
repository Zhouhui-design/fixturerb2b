# 🤖 Lingma ↔ OpenClaw 自动化协作系统

## 📋 目录

1. [方案对比](#方案对比)
2. [推荐方案：GitHub Actions](#推荐方案github-actions)
3. [快速开始](#快速开始)
4. [工作流程](#工作流程)
5. [配置说明](#配置说明)
6. [常见问题](#常见问题)

---

## 方案对比

| 方案 | 实现难度 | 实时性 | 可靠性 | 维护成本 | 推荐度 |
|------|---------|--------|--------|---------|--------|
| **GitHub Actions** | ⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐ | ⭐⭐⭐⭐⭐ |
| Git Hook + 文件监控 | ⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐ | ⭐⭐⭐⭐ |
| 简单文件监控脚本 | ⭐ | ⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐ |

---

## ✅ 推荐方案：GitHub Actions

### 优势

- ✅ **零维护** - GitHub 托管，无需服务器
- ✅ **自动触发** - push 时自动运行
- ✅ **定时检查** - 每6小时自动扫描
- ✅ **多渠道通知** - 邮件/钉钉/GitHub Issue
- ✅ **完整历史** - 所有通知都有记录
- ✅ **免费** - GitHub Actions 每月2000分钟免费额度

### 工作原理

```mermaid
graph LR
    A[阿杰完成任务] --> B[Commit + Push]
    B --> C[GitHub Actions 触发]
    C --> D{检测协作文档更新?}
    D -->|是| E[发送通知]
    D -->|否| F[跳过]
    E --> G[邮件通知]
    E --> H[钉钉通知]
    E --> I[创建 GitHub Issue]
    G --> J[Lingma 收到通知]
    H --> J
    I --> J
    J --> K[Lingma 处理任务]
```

---

## 🚀 快速开始

### 步骤 1：确认文件已创建

以下文件已自动创建：

```
.github/workflows/collaboration-notifier.yml  ← GitHub Actions 配置
scripts/git-collab-notify.sh                  ← Git Hook 脚本（可选）
scripts/notify-collaboration.sh               ← 文件监控脚本（可选）
```

### 步骤 2：配置 GitHub Secrets

访问你的 GitHub 仓库 → Settings → Secrets and variables → Actions

添加以下 Secrets：

#### 必需配置（至少选择一个通知方式）

**选项 A：邮件通知**
```
EMAIL_USERNAME=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
NOTIFICATION_EMAIL=recipient@example.com
```

**选项 B：钉钉通知**
```
DINGTALK_WEBHOOK_TOKEN=your-dingtalk-webhook-token
```

**获取钉钉 Webhook Token**:
1. 钉钉群 → 群设置 → 智能群助手 → 添加机器人 → 自定义
2. 安全设置选择"自定义关键词"，输入：`协作`
3. 复制 Webhook URL 中的 `access_token` 部分

### 步骤 3：测试工作流

```bash
# 修改任意协作文档
echo "Test update" >> TASK_HANDOFF_TO_OPENCLAW.md

# 提交并推送
git add TASK_HANDOFF_TO_OPENCLAW.md
git commit -m "test: trigger collaboration notifier"
git push

# 查看 GitHub Actions 运行状态
# https://github.com/your-username/fixturerb2b/actions
```

### 步骤 4：验证通知

推送后1-2分钟内，你应该收到：
- ✅ 邮件通知（如果配置了）
- ✅ 钉钉消息（如果配置了）
- ✅ GitHub Issue 自动创建

---

## 📊 工作流程

### 阿杰的工作流程

```bash
# 1. 完成任务
# 2. 更新任务文档
nano TASK_HANDOFF_TO_OPENCLAW.md
# 标记任务完成：[x]

# 3. 提交代码
git add .
git commit -m "feat: 完成 GA4 配置和 SSL 检查"
git push

# 4. 自动触发通知
# GitHub Actions 检测到协作文档更新
# 自动发送邮件/钉钉通知给 Lingma
```

### Lingma 的工作流程

```
1. 收到通知（邮件/钉钉/GitHub Issue）
2. 查看更新内容
3. 根据任务清单继续优化代码
4. 完成后 commit + push
5. 循环...
```

---

## ⚙️ 配置说明

### 修改检查频率

编辑 `.github/workflows/collaboration-notifier.yml`：

```yaml
schedule:
  - cron: '0 */6 * * *'  # 每6小时检查一次
```

常用cron表达式：
- `0 */2 * * *` - 每2小时
- `0 */6 * * *` - 每6小时（默认）
- `0 0 * * *` - 每天午夜
- `0 9 * * 1` - 每周一上午9点

### 修改监控的文件

编辑 `.github/workflows/collaboration-notifier.yml`：

```yaml
on:
  push:
    branches: [main]
    paths:
      - 'TASK_HANDOFF_TO_OPENCLAW.md'
      - 'GEO_SEO_TASKS.md'
      - 'LINGMA_TO_OPENCLAW_*.md'
      # 添加更多文件...
```

### 禁用某个通知渠道

注释掉对应的 step：

```yaml
# - name: Send notification via DingTalk
#   if: steps.check.outputs.has_updates == 'true'
#   uses: zcong1993/actions-ding@master
#   ...
```

---

## 🔧 替代方案

如果不想使用 GitHub Actions，可以使用以下备选方案：

### 方案 2：Git Hook（本地通知）

```bash
# 设置 Git post-commit hook
chmod +x scripts/git-collab-notify.sh
./scripts/git-collab-notify.sh setup-hook

# 手动检查
./scripts/git-collab-notify.sh check
```

**优点**：
- 即时触发（commit 后立即检查）
- 不依赖外部服务

**缺点**：
- 只在本地生效
- 需要保持终端运行

### 方案 3：文件监控脚本（后台运行）

```bash
# 启动后台监控（每5分钟检查一次）
chmod +x scripts/notify-collaboration.sh
./scripts/notify-collaboration.sh start 300

# 查看状态
./scripts/notify-collaboration.sh status

# 停止监控
./scripts/notify-collaboration.sh stop
```

**优点**：
- 完全自主控制
- 可自定义通知方式

**缺点**：
- 需要保持进程运行
- 服务器重启后需重新启动

---

## ❓ 常见问题

### Q1: 没有收到通知？

**检查清单**：
1. ✅ 确认 GitHub Secrets 已正确配置
2. ✅ 检查 GitHub Actions 是否成功运行
   - 访问: `https://github.com/your-repo/actions`
3. ✅ 查看 Actions 日志中的错误信息
4. ✅ 确认推送的是 main 分支
5. ✅ 确认修改的是监控列表中的文件

### Q2: 如何测试通知是否正常？

```bash
# 方法1：手动触发工作流
# GitHub → Actions → Collaboration Update Notifier → Run workflow

# 方法2：创建测试 commit
echo "Test" >> TASK_HANDOFF_TO_OPENCLAW.md
git add .
git commit -m "test: notification test"
git push
```

### Q3: 可以添加微信通知吗？

可以！使用 Server酱：

1. 访问 https://sct.ftqq.com/ 注册
2. 获取 SendKey
3. 添加到 GitHub Secrets: `SERVERCHAN_KEY`
4. 在工作流中添加 step:

```yaml
- name: Send WeChat notification
  if: steps.check.outputs.has_updates == 'true'
  run: |
    curl -X POST "https://sctapi.ftqq.com/${{ secrets.SERVERCHAN_KEY }}.send" \
      -d "title=协作文档更新" \
      -d "desp=${{ steps.check.outputs.updated_files }}"
```

### Q4: 如何查看历史通知？

**方式1**: GitHub Issues
- 访问: `https://github.com/your-repo/issues?q=label:collaboration`

**方式2**: GitHub Actions 日志
- 访问: `https://github.com/your-repo/actions`

**方式3**: 本地日志文件
```bash
cat logs/git-collab-notify.log
cat logs/collaboration-notify.log
```

### Q5: 通知太频繁怎么办？

调整检查频率或添加过滤条件：

```yaml
# 改为每天检查一次
schedule:
  - cron: '0 9 * * *'  # 每天上午9点

# 或者只在特定时间发送通知
- name: Check time
  run: |
    HOUR=$(date +%H)
    if [ $HOUR -lt 9 ] || [ $HOUR -gt 18 ]; then
      echo "非工作时间，跳过通知"
      exit 0
    fi
```

---

## 📝 最佳实践

### 1. Commit 消息规范

阿杰在提交时使用清晰的 commit 消息：

```bash
# ✅ 好的 commit 消息
git commit -m "feat: 完成 Google Business Profile 设置

- 创建商家档案
- 上传10张产品照片
- 设置营业时间为 9:00-18:00
- 添加服务区域：美国、欧洲、日本

详见: GEO_SEO_TASKS.md"

# ❌ 不好的 commit 消息
git commit -m "update"
```

### 2. 任务文档更新规范

在任务文档中明确标记状态：

```markdown
#### 1. GA4配置
- [x] 已完成 (2026-05-08)
  - Measurement ID: G-XXXXXXXXXX
  - 验证实时数据正常
  - 配置了5个自定义事件
```

### 3. 定期清理

每周清理旧的 GitHub Issues：

```bash
# 关闭已处理的 issues
gh issue close $(gh issue list --label collaboration --state open --json number -q '.[].number')
```

---

## 🎯 总结

**推荐使用 GitHub Actions 方案**，因为：

1. ✅ 完全自动化，无需人工干预
2. ✅ 可靠稳定，GitHub 保证99.9%可用性
3. ✅ 免费使用，每月2000分钟额度足够
4. ✅ 多渠道通知，确保不错过任何更新
5. ✅ 完整历史记录，方便追溯

**立即开始**：
1. 配置 GitHub Secrets
2. 推送一次测试 commit
3. 验证通知是否正常
4. 开始高效协作！🚀

---

**最后更新**: 2026-05-08  
**维护者**: Lingma & OpenClaw
