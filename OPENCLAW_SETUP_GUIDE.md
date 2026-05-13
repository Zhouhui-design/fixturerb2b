# OpenClaw（阿杰）- 独立站运维配置指南

> **创建时间**: 2026年5月10日  
> **用途**: 为OpenClaw提供完整的系统访问权限和运维指令

---

## 🔑 API密钥信息

### 管理员API密钥
```
密钥: openclaw_admin_key_1778393084160
用户ID: 69f5de9b3f1076ffbb845d19
用户名: OpenClaw
角色: admin
权限: read, write, delete, manage_users, view_analytics
```

**重要**: 此密钥具有管理员级别的完全访问权限，请妥善保管。

---

## 🌐 系统访问信息

### 1. 聊天系统API
- **基础URL**: `https://chat.fixturerb2b.top`
- **WebSocket**: `wss://chat.fixturerb2b.top` (通过Nginx代理)
- **健康检查**: `GET /api/health`

### 2. 主站
- **域名**: `https://fixr2026.com`
- **服务器IP**: `167.99.134.217` (DigitalOcean 法兰克福)

### 3. SSH访问
```bash
ssh root@167.99.134.217
```

### 4. MongoDB数据库
- **数据库名**: `chat_system`
- **连接方式**: 通过SSH隧道或本地mongosh

---

## 📋 OpenClaw核心任务清单

### ✅ 每日监控任务

#### 1. Live Chat消息监控
**目标**: 实时监控客户消息并及时回复

**执行步骤**:
```bash
# 1. 检查未读消息
ssh root@167.99.134.217 "mongosh --quiet --eval \"
  db.messages.find({
    to: ObjectId('69f5de9b3f1076ffbb845d19'),
    isRead: false
  }).sort({timestamp: -1}).limit(10).forEach(msg => {
    print('From: ' + msg.from + ', Content: ' + msg.content);
  });
\" chat_system"

# 2. 获取客户列表
curl -s https://chat.fixturerb2b.top/api/user/conversations?userId=69f5de9b3f1076ffbb845d19&tenantId=fixturerb2b | jq '.conversations[] | {userId, username, lastMessage}'
```

**自动回复策略**:
- 工作时间（8:00-18:00 UTC+8）: 立即回复
- 非工作时间: 发送自动回复 "感谢您的留言，我们将在工作时间内尽快回复您"

#### 2. 系统健康检查
**执行频率**: 每5分钟

**检查项目**:
```bash
# 1. 聊天服务器状态
curl -s https://chat.fixturerb2b.top/api/health | jq '.status'

# 2. PM2进程状态
ssh root@167.99.134.217 "pm2 list | grep chat-system"

# 3. 磁盘空间
ssh root@167.99.134.217 "df -h / | tail -1"

# 4. Nginx状态
ssh root@167.99.134.217 "systemctl status nginx | grep Active"
```

**告警阈值**:
- 服务器响应时间 > 3秒 → 发送告警
- 磁盘使用率 > 80% → 清理日志
- PM2进程离线 → 自动重启

#### 3. 邮件监控
**邮箱**: info@fixturerb2b.top (Gmail)

**监控内容**:
- 新的报价请求
- 联系表单提交
- 系统错误通知

**处理方式**:
- 报价请求 → 转发到飞书/Lark
- 联系表单 → 记录到数据库并回复确认邮件
- 系统错误 → 立即通知管理员

---

## 🔧 常用运维命令

### 聊天系统管理

#### 查看最近的消息
```bash
ssh root@167.99.134.217 "mongosh --quiet --eval \"
  db.messages.find().sort({timestamp: -1}).limit(20).forEach(msg => {
    print('[' + msg.timestamp + '] From: ' + msg.from + ' To: ' + msg.to + ': ' + (msg.content || '[file]'));
  });
\" chat_system"
```

#### 标记消息为已读
```bash
ssh root@167.99.134.217 "mongosh --quiet --eval \"
  db.messages.updateMany(
    {to: ObjectId('69f5de9b3f1076ffbb845d19'), isRead: false},
    {\$set: {isRead: true}}
  );
\" chat_system"
```

#### 查看在线用户
```bash
ssh root@167.99.134.217 "mongosh --quiet --eval \"
  db.users.find({isOnline: true}).forEach(user => {
    print(user.username + ' - Last seen: ' + user.lastSeen);
  });
\" chat_system"
```

### 服务器管理

#### 重启聊天服务
```bash
ssh root@167.99.134.217 "pm2 restart chat-system"
```

#### 查看服务日志
```bash
ssh root@167.99.134.217 "pm2 logs chat-system --lines 50 --nostream"
```

#### 清理旧日志
```bash
ssh root@167.99.134.217 "find /root/.pm2/logs -name '*.log' -mtime +7 -delete"
```

#### 备份数据库
```bash
ssh root@167.99.134.217 "mongodump --db chat_system --out /backup/chat_system_\$(date +%Y%m%d)"
```

### 网站部署

#### 构建并部署前端
```bash
cd /home/sardenesy/projects/fixturerb2b
npm run build
scp -r dist/* root@167.99.134.217:/var/www/fixr2026.com/
ssh root@167.99.134.217 "chown -R www-data:www-data /var/www/fixr2026.com && systemctl reload nginx"
```

#### 验证部署
```bash
curl -s -o /dev/null -w '%{http_code}' https://fixr2026.com
```

---

## 🤖 自动化脚本示例

### 1. 自动回复脚本
```javascript
// auto-reply.js
const mongoose = require('mongoose');

async function checkAndReply() {
  await mongoose.connect('mongodb://localhost:27017/chat_system');
  
  const Message = mongoose.model('Message');
  const unreadMessages = await Message.find({
    to: '69f5de9b3f1076ffbb845d19',
    isRead: false
  }).sort({timestamp: 1});
  
  for (const msg of unreadMessages) {
    // 生成智能回复
    const reply = generateReply(msg.content);
    
    // 发送回复
    await Message.create({
      from: '69f5de9b3f1076ffbb845d19',
      to: msg.from,
      content: reply,
      timestamp: new Date(),
      tenantId: 'fixturerb2b'
    });
    
    // 标记为已读
    msg.isRead = true;
    await msg.save();
    
    console.log(`Replied to ${msg.from}: ${reply}`);
  }
}

function generateReply(content) {
  // 简单的关键词匹配
  if (content.includes('价格') || content.includes('price')) {
    return '感谢您的咨询！我们的产品价格根据定制需求而定。请提供您的具体要求，我们将为您提供详细报价。';
  }
  
  if (content.includes('交货') || content.includes('delivery')) {
    return '我们的标准交货时间为2-4周，具体取决于订单数量和定制要求。';
  }
  
  return '感谢您的留言！我们的客服团队将在工作时间内尽快回复您。';
}

checkAndReply();
```

### 2. 健康检查脚本
```bash
#!/bin/bash
# health-check.sh

LOG_FILE="/var/log/openclaw-healthcheck.log"

echo "[$(date)] Starting health check..." >> $LOG_FILE

# Check chat server
CHAT_STATUS=$(curl -s -o /dev/null -w '%{http_code}' https://chat.fixturerb2b.top/api/health)
if [ "$CHAT_STATUS" != "200" ]; then
  echo "[$(date)] WARNING: Chat server returned $CHAT_STATUS" >> $LOG_FILE
  # Send alert email
  echo "Chat server health check failed" | mail -s "Alert: Chat Server Down" admin@fixturerb2b.top
fi

# Check main site
SITE_STATUS=$(curl -s -o /dev/null -w '%{http_code}' https://fixr2026.com)
if [ "$SITE_STATUS" != "200" ]; then
  echo "[$(date)] WARNING: Main site returned $SITE_STATUS" >> $LOG_FILE
fi

# Check disk space
DISK_USAGE=$(df -h / | tail -1 | awk '{print $5}' | sed 's/%//')
if [ "$DISK_USAGE" -gt 80 ]; then
  echo "[$(date)] WARNING: Disk usage at ${DISK_USAGE}%" >> $LOG_FILE
  # Clean old logs
  find /root/.pm2/logs -name '*.log' -mtime +7 -delete
fi

echo "[$(date)] Health check completed" >> $LOG_FILE
```

### 3. 定时任务配置
```bash
# 添加到crontab
crontab -e

# 每5分钟运行健康检查
*/5 * * * * /path/to/health-check.sh

# 每小时检查未读消息
0 * * * * node /path/to/auto-reply.js

# 每天凌晨2点备份数据库
0 2 * * * mongodump --db chat_system --out /backup/chat_system_$(date +\%Y\%m\%d)

# 每周日凌晨3点清理7天前的备份
0 3 * * 0 find /backup -type d -mtime +7 -exec rm -rf {} \;
```

---

## 📊 监控仪表板

### 关键指标

| 指标 | 正常范围 | 告警阈值 |
|------|---------|---------|
| 服务器响应时间 | < 1秒 | > 3秒 |
| 磁盘使用率 | < 70% | > 80% |
| 内存使用率 | < 80% | > 90% |
| 未读消息数 | < 10 | > 50 |
| PM2进程状态 | online | offline |
| Nginx状态 | active | inactive |

### 日报模板

```markdown
# FixturRB2B 独立站运维日报
**日期**: 2026-05-10

## 系统状态
- ✅ 聊天服务器: 正常运行
- ✅ 主站: 正常运行
- ✅ 数据库: 正常运行
- ✅ 磁盘空间: 45% (正常)

## 今日数据
- 新消息数: 23
- 已回复: 20
- 待回复: 3
- 新客户: 5

## 异常事件
- 无

## 明日计划
- 优化自动回复逻辑
- 添加更多关键词识别
```

---

## 🔐 安全注意事项

### 1. API密钥管理
- ✅ 不要在代码中硬编码密钥
- ✅ 使用环境变量存储敏感信息
- ✅ 定期轮换密钥（建议每季度）
- ❌ 不要将密钥提交到Git仓库

### 2. 访问控制
- 仅允许必要的IP地址访问SSH
- 启用fail2ban防止暴力破解
- 定期审查访问日志

### 3. 数据备份
- 每日自动备份MongoDB
- 每周备份到远程存储
- 保留至少30天的备份

---

## 📞 紧急联系方式

### 技术支持
- **Lingma**: 当前AI助手
- **OpenClaw (阿杰)**: 运维负责人
- **管理员邮箱**: admin@fixturerb2b.top

### 服务器提供商
- **DigitalOcean**: https://cloud.digitalocean.com
- **支持工单**: https://cloud.digitalocean.com/support

---

## 🚀 快速开始

### 首次设置OpenClaw

1. **安装依赖**
   ```bash
   npm install mongoose socket.io-client nodemailer
   ```

2. **配置环境变量**
   ```bash
   export CHAT_API_KEY="openclaw_admin_key_1778393084160"
   export ADMIN_USER_ID="69f5de9b3f1076ffbb845d19"
   export SMTP_HOST="smtp.gmail.com"
   export SMTP_USER="info@fixturerb2b.top"
   export SMTP_PASS="your_app_password"
   ```

3. **测试连接**
   ```bash
   curl -H "Authorization: Bearer openclaw_admin_key_1778393084160" \
        https://chat.fixturerb2b.top/api/health
   ```

4. **启动监控**
   ```bash
   pm2 start auto-reply.js --name "openclaw-monitor"
   pm2 save
   ```

---

## 📚 相关文档

- [Live Chat系统架构](./LIVE_CHAT_MESSAGE_DIAGNOSIS.md)
- [服务器部署指南](./DEPLOYMENT_GUIDE.md)
- [数据库迁移指南](./DATABASE_MIGRATION_GUIDE.md)
- [HTTPS/SSL配置](./HTTPS_SSL_UPGRADE_GUIDE.md)

---

**最后更新**: 2026年5月10日  
**维护者**: OpenClaw (阿杰)
