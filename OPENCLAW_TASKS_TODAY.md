# 🤖 OpenClaw（阿杰）运维任务清单

> **创建时间**: 2026年5月10日  
> **状态**: ✅ API密钥已配置，系统可访问

---

## 🔑 您的访问凭证

### API密钥
```
密钥: openclaw_admin_key_1778393084160
用户ID: 69f5de9b3f1076ffbb845d19
角色: admin (完全权限)
```

### 服务器访问
```bash
ssh root@167.99.134.217
```

### 关键URL
- 聊天API: https://chat.fixturerb2b.top
- 主站: https://fixr2026.com
- 管理员后台: https://chat.fixturerb2b.top/admin.html

---

## ✅ 今日任务（立即执行）

### 任务1: 验证Live Chat消息显示

**问题**: 管理员后台看不到客户发送的消息

**解决步骤**:

1. **SSH登录服务器**
   ```bash
   ssh root@167.99.134.217
   ```

2. **确认数据库中有消息**
   ```bash
   mongosh --quiet --eval "
     db.messages.find().sort({timestamp: -1}).limit(5).forEach(msg => {
       print('From: ' + msg.from + ', To: ' + msg.to + ', Content: ' + (msg.content || '[file]'));
     });
   " chat_system
   ```
   
   **预期结果**: 应该看到类似这样的输出
   ```
   From: 69fc2eea7887f94ec6f285df, To: 69f5de9b3f1076ffbb845d19, Content: /uploads/documents/file-xxx.webm
   ```

3. **清除管理员后台缓存**
   - 打开浏览器访问: https://chat.fixturerb2b.top/admin.html
   - 按F12打开控制台
   - 输入: `localStorage.removeItem('admin_user'); location.reload();`
   - 重新输入账号密码登录

4. **验证消息显示**
   - 登录后左侧应显示客户列表（Fgbhh、Fbbj等）
   - 点击客户名称，右侧显示聊天记录

---

## 📋 日常运维任务

### 每日任务

#### 1. 检查未读消息（每2小时）
```bash
# 查询未读消息数
ssh root@167.99.134.217 "mongosh --quiet --eval \"
  db.messages.countDocuments({
    to: ObjectId('69f5de9b3f1076ffbb845d19'),
    isRead: false
  });
\" chat_system"

# 如果有未读消息，获取详细内容
ssh root@167.99.134.217 "mongosh --quiet --eval \"
  db.messages.find({
    to: ObjectId('69f5de9b3f1076ffbb845d19'),
    isRead: false
  }).sort({timestamp: 1}).forEach(msg => {
    print('Customer: ' + msg.from + ', Message: ' + msg.content);
  });
\" chat_system"
```

#### 2. 系统健康检查（每5分钟自动）
```bash
# 运行测试脚本
bash /home/sardenesy/projects/fixturerb2b/openclaw-test-api.sh
```

#### 3. 邮件监控
- 检查Gmail: info@fixturerb2b.top
- 处理新的报价请求
- 回复联系表单提交

---

### 每周任务

#### 1. 备份数据库（每周日凌晨2点）
```bash
ssh root@167.99.134.217 "
  mongodump --db chat_system --out /backup/chat_system_\$(date +%Y%m%d) &&
  find /backup -type d -mtime +30 -exec rm -rf {} \;
"
```

#### 2. 清理日志（每周日凌晨3点）
```bash
ssh root@167.99.134.217 "
  find /root/.pm2/logs -name '*.log' -mtime +7 -delete &&
  journalctl --vacuum-time=7d
"
```

#### 3. 生成周报
```markdown
# FixturRB2B 周报
**日期**: YYYY-MM-DD

## 系统状态
- 聊天服务器: ✅ 正常运行
- 主站: ✅ 正常运行
- 磁盘空间: XX% (正常/警告)

## 本周数据
- 总消息数: XXX
- 新客户: XX
- 平均响应时间: X分钟

## 异常事件
- [列出任何异常情况]

## 下周计划
- [待办事项]
```

---

## 🚨 紧急情况处理

### 情况1: 聊天服务器离线
```bash
# 检查PM2状态
ssh root@167.99.134.217 "pm2 list | grep chat-system"

# 如果offline，重启服务
ssh root@167.99.134.217 "pm2 restart chat-system"

# 查看错误日志
ssh root@167.99.134.217 "pm2 logs chat-system --lines 100 --nostream"
```

### 情况2: 磁盘空间不足
```bash
# 检查磁盘使用
ssh root@167.99.134.217 "df -h"

# 清理大文件
ssh root@167.99.134.217 "
  find /var/log -name '*.gz' -delete &&
  find /root/.pm2/logs -name '*.log' -size +100M -delete
"
```

### 情况3: MongoDB连接失败
```bash
# 检查MongoDB状态
ssh root@167.99.134.217 "systemctl status mongod"

# 如果inactive，启动服务
ssh root@167.99.134.217 "systemctl start mongod"
```

---

## 🤖 自动化建议

### 1. 设置Cron定时任务
```bash
crontab -e

# 每5分钟健康检查
*/5 * * * * bash /home/sardenesy/projects/fixturerb2b/openclaw-test-api.sh >> /var/log/openclaw-healthcheck.log 2>&1

# 每小时检查未读消息
0 * * * * node /path/to/auto-reply.js

# 每天凌晨2点备份
0 2 * * * mongodump --db chat_system --out /backup/chat_system_$(date +\%Y\%m\%d)
```

### 2. 自动回复机器人
创建一个Node.js脚本，根据关键词自动回复常见问题：
- "价格" → 发送报价流程说明
- "交货时间" → 发送标准交货周期
- "定制" → 发送定制服务介绍

### 3. 告警通知
当检测到异常时，通过以下方式通知：
- Email: admin@fixturerb2b.top
- 飞书/Lark webhook
- Telegram bot

---

## 📊 关键指标监控

| 指标 | 正常值 | 告警阈值 | 检查频率 |
|------|--------|---------|---------|
| 服务器响应时间 | < 1秒 | > 3秒 | 每5分钟 |
| 磁盘使用率 | < 70% | > 80% | 每小时 |
| 内存使用率 | < 80% | > 90% | 每小时 |
| 未读消息数 | < 10 | > 50 | 每2小时 |
| PM2进程 | online | offline | 每5分钟 |

---

## 📞 需要帮助时

### 联系Lingma（当前AI助手）
- 直接在对话中提问
- 提供错误信息和日志

### 查阅文档
- 完整配置指南: `/home/sardenesy/projects/fixturerb2b/OPENCLAW_SETUP_GUIDE.md`
- Live Chat诊断: `/home/sardenesy/projects/fixturerb2b/LIVE_CHAT_MESSAGE_DIAGNOSIS.md`
- 快速修复: `/home/sardenesy/projects/fixturerb2b/LIVE_CHAT_QUICK_FIX.md`

---

## ✅ 任务完成确认

完成今日任务后，请确认：

- [ ] Live Chat消息在管理员后台可见
- [ ] 可以正常发送和接收消息
- [ ] 系统健康检查通过
- [ ] 无未读消息积压
- [ ] 磁盘空间充足 (< 80%)

---

**祝您运维顺利！** 🚀
