# 🚀 GitHub Webhook 实时通知系统 - Pub/Sub 模式

## 📋 概述

这是一个基于 **Publish/Subscribe（发布/订阅）**模式的实时协作通知系统，实现 GitHub 更新**立即触发**与 OpenClaw 的对接。

### 工作原理

```mermaid
graph LR
    A[阿杰 commit + push] --> B[GitHub]
    B --> C[Webhook POST]
    C --> D[Webhook Receiver<br/>Port 3000]
    D --> E{检测协作文档?}
    E -->|是| F[生成通知]
    E -->|否| G[忽略]
    F --> H[Pub: 发布到队列]
    H --> I1[Sub: 小夏读取]
    H --> I2[Sub: 邮件通知]
    H --> I3[Sub: 钉钉通知]
    H --> I4[Sub: GitHub Issue]
    I1 --> J[小夏处理任务]
    I2 --> K[Lingma 收到邮件]
    I3 --> L[钉钉群消息]
    I4 --> M[GitHub Issue]
```

---

## ⚡ 快速部署（5分钟）

### 步骤 1：安装依赖

```bash
cd /home/sardenesy/projects/fixturerb2b

# 确保已安装 Node.js 和 PM2
node --version  # 应该 >= 14
pm2 --version   # 应该 >= 5

# 如果没有 PM2，安装它
npm install -g pm2
```

### 步骤 2：配置环境变量

编辑 `ecosystem.config.js`，设置 webhook secret：

```javascript
env: {
  GITHUB_WEBHOOK_SECRET: 'your-random-secret-key', // 改成随机字符串
  DINGTALK_WEBHOOK: 'https://oapi.dingtalk.com/robot/send?access_token=xxx', // 可选
}
```

### 步骤 3：启动服务

```bash
# 使用 PM2 启动
pm2 start ecosystem.config.js

# 查看状态
pm2 status

# 查看日志
pm2 logs github-webhook-receiver

# 设置开机自启
pm2 startup
pm2 save
```

### 步骤 4：配置 Nginx（可选但推荐）

```bash
# 复制配置文件
sudo cp nginx-webhook.conf /etc/nginx/sites-available/github-webhook.conf

# 创建软链接
sudo ln -s /etc/nginx/sites-available/github-webhook.conf /etc/nginx/sites-enabled/

# 测试配置
sudo nginx -t

# 重启 Nginx
sudo systemctl restart nginx
```

### 步骤 5：配置 SSL 证书

```bash
# 使用 Let's Encrypt 获取证书
sudo certbot --nginx -d webhook.fixr2026.com

# 自动续期
sudo systemctl enable certbot.timer
```

### 步骤 6：配置 GitHub Webhook

1. 访问: https://github.com/your-username/fixturerb2b/settings/hooks
2. 点击 **Add webhook**
3. 填写配置:
   ```
   Payload URL: https://webhook.fixr2026.com/webhook
   Content type: application/json
   Secret: your-random-secret-key (与 ecosystem.config.js 中一致)
   Events: Just the push event
   Active: ✓ Enabled
   ```
4. 点击 **Add webhook**

### 步骤 7：测试

```bash
# 修改任意协作文档
echo "Test webhook" >> TASK_HANDOFF_TO_OPENCLAW.md

# 提交并推送
git add .
git commit -m "test: trigger webhook"
git push

# 查看日志
pm2 logs github-webhook-receiver --lines 50

# 应该看到类似输出:
# [2026-05-08 17:45:00] [INFO] ✅ 检测到协作文档更新！
# [2026-05-08 17:45:00] [INFO] 发送通知: 🔄 协作文档更新
# [2026-05-08 17:45:00] [INFO] 通知已写入队列: /path/to/notification-queue.jsonl
# [2026-05-08 17:45:00] [INFO] 所有通知已发送
```

---

## 🔧 架构说明

### 核心组件

#### 1. Webhook Receiver (`scripts/github-webhook-receiver.js`)

**功能**:
- 接收 GitHub POST 请求
- 验证签名安全性
- 解析 payload
- 检测协作文档更新
- 发布通知到队列

**端口**: 3000（可配置）

**API 端点**:
- `POST /webhook` - 接收 GitHub webhook
- `GET /health` - 健康检查

#### 2. 通知队列 (`logs/notification-queue.jsonl`)

**格式**: JSON Lines（每行一个 JSON 对象）

**示例**:
```json
{"repo":"user/fixturerb2b","author":"OpenClaw","type":"modified","files":["TASK_HANDOFF_TO_OPENCLAW.md"],"commit_sha":"abc123","timestamp":"2026-05-08T17:45:00.000Z","title":"🔄 协作文档更新","content":"...","processed":false,"created_at":"2026-05-08T17:45:00.000Z"}
```

**消费者**:
- 小夏（Kaka）定期读取并处理
- 其他 Agent 可以订阅

#### 3. PM2 进程管理 (`ecosystem.config.js`)

**功能**:
- 自动重启
- 日志轮转
- 内存限制
- 开机自启

#### 4. Nginx 反向代理 (`nginx-webhook.conf`)

**功能**:
- HTTPS 加密
- 域名访问
- 负载均衡（未来扩展）
- 安全防护

---

## 📊 Pub/Sub 数据流

### Publisher（发布者）

**GitHub** → 推送代码时触发 webhook

```
Event: push
Payload: {
  "ref": "refs/heads/main",
  "commits": [...],
  "repository": {...}
}
```

### Subscriber（订阅者）

#### 订阅者 1: 小夏（Kaka）

**职责**: 
- 定期读取 `notification-queue.jsonl`
- 解析通知内容
- 分配任务给对应 Agent
- 更新任务文档状态

**实现**（伪代码）:
```javascript
// 小夏的监听脚本
setInterval(() => {
  const queue = readJSONL('logs/notification-queue.jsonl');
  const unprocessed = queue.filter(n => !n.processed);
  
  unprocessed.forEach(notification => {
    processNotification(notification);
    markAsProcessed(notification);
  });
}, 60000); // 每分钟检查一次
```

#### 订阅者 2: Lingma

**接收方式**:
- 邮件通知
- 钉钉消息
- GitHub Issue

**响应**:
- 查看通知内容
- 继续代码优化
- 完成后 push 触发新通知

#### 订阅者 3: 其他 Agent

- **波特/艾拉**: 接收内容创作任务
- **里奥**: 接收获客任务
- **拓也**: 接收日本业务任务

---

## 🔐 安全配置

### 1. Webhook 签名验证

**必须配置** `GITHUB_WEBHOOK_SECRET`，防止伪造请求。

```javascript
// 验证逻辑
const hmac = crypto.createHmac('sha256', WEBHOOK_SECRET);
const digest = 'sha256=' + hmac.update(payload).digest('hex');

if (signature !== digest) {
  return res.status(401).send('Invalid signature');
}
```

### 2. HTTPS 加密

**强制使用 HTTPS**，防止中间人攻击。

```nginx
# Nginx 配置
listen 443 ssl http2;
ssl_protocols TLSv1.2 TLSv1.3;
```

### 3. IP 白名单（可选）

只允许 GitHub 的 IP 访问：

```nginx
# GitHub webhook IPs: https://api.github.com/meta
allow 192.30.252.0/22;
allow 185.199.108.0/22;
deny all;
```

### 4. Rate Limiting

防止恶意请求：

```nginx
limit_req_zone $binary_remote_addr zone=webhook:10m rate=10r/m;

location /webhook {
  limit_req zone=webhook burst=5 nodelay;
  ...
}
```

---

## 🛠️ 运维管理

### 常用命令

```bash
# 查看服务状态
pm2 status

# 查看日志
pm2 logs github-webhook-receiver

# 重启服务
pm2 restart github-webhook-receiver

# 停止服务
pm2 stop github-webhook-receiver

# 删除服务
pm2 delete github-webhook-receiver

# 监控资源使用
pm2 monit

# 查看历史日志
tail -f logs/webhook-receiver.log

# 查看通知队列
tail -f logs/notification-queue.jsonl
```

### 日志轮转

PM2 自动管理日志，但建议定期清理：

```bash
# 清理旧日志（保留7天）
find logs -name "*.log" -mtime +7 -delete
```

### 监控告警

可以使用以下工具监控：

1. **PM2 Plus** - PM2 官方监控
2. **UptimeRobot** - 可用性监控
3. **Prometheus + Grafana** - 高级监控

---

## 🐛 故障排查

### 问题 1: Webhook 没有触发

**检查清单**:
1. ✅ GitHub webhook 配置正确
2. ✅ 服务器防火墙允许 3000 端口
3. ✅ Nginx 配置正确且已重启
4. ✅ SSL 证书有效
5. ✅ 查看 PM2 日志是否有错误

**调试命令**:
```bash
# 测试 webhook receiver 是否运行
curl http://localhost:3000/health

# 查看 PM2 日志
pm2 logs github-webhook-receiver --lines 100

# 检查端口占用
netstat -tulpn | grep 3000
```

### 问题 2: 签名验证失败

**原因**: Secret 不匹配

**解决**:
1. 检查 `ecosystem.config.js` 中的 `GITHUB_WEBHOOK_SECRET`
2. 检查 GitHub webhook 配置中的 Secret
3. 确保两者完全一致（包括大小写）

### 问题 3: 通知队列文件不存在

**原因**: 日志目录权限问题

**解决**:
```bash
# 创建目录
mkdir -p logs

# 设置权限
chmod 755 logs
```

### 问题 4: Nginx 502 Bad Gateway

**原因**: Webhook receiver 未运行

**解决**:
```bash
# 检查 PM2 状态
pm2 status

# 如果未运行，启动它
pm2 start ecosystem.config.js

# 重启 Nginx
sudo systemctl restart nginx
```

---

## 📈 性能优化

### 1. 使用 Redis 作为消息队列（生产环境推荐）

替换文件队列为 Redis：

```javascript
const redis = require('redis');
const client = redis.createClient(process.env.REDIS_URL);

async function pushToRedis(notification) {
  await client.lPush('collaboration-notifications', JSON.stringify(notification));
}
```

### 2. 批量处理通知

小夏可以批量读取和处理：

```javascript
// 每次读取最多10条
const notifications = await client.lRange('collaboration-notifications', 0, 9);
```

### 3. 异步发送通知

使用消息队列解耦：

```
GitHub → Webhook Receiver → RabbitMQ/Kafka → Multiple Subscribers
```

---

## 🎯 最佳实践

### 1. Commit 消息规范

阿杰在提交时使用清晰的消息：

```bash
git commit -m "feat: 完成 GA4 配置

- 添加 Measurement ID
- 配置自定义事件
- 验证实时数据

详见: GEO_SEO_TASKS.md"
```

### 2. 任务文档更新规范

在文档中明确标记：

```markdown
#### 1. GA4配置
- [x] 已完成 (2026-05-08 17:45)
  - Measurement ID: G-XXXXXXXXXX
  - 由 @OpenClaw 完成
  - 已通知 @Lingma
```

### 3. 定期检查队列

小夏应该定期清理已处理的通知：

```bash
# 每周清理一次
0 0 * * 0 find /path/to/logs -name "notification-queue.jsonl" -exec truncate -s 0 {} \;
```

---

## 🚀 扩展方向

### 1. 支持更多事件类型

- Pull Request
- Issue Comment
- Release

### 2. 集成 Slack/Teams

添加更多通知渠道。

### 3. 数据分析

统计协作效率：
- 平均响应时间
- 任务完成率
- Agent 活跃度

### 4. Web UI 仪表板

可视化的协作看板。

---

## 📞 技术支持

遇到问题？

1. 查看日志: `pm2 logs github-webhook-receiver`
2. 检查配置: `cat ecosystem.config.js`
3. 测试连接: `curl https://webhook.fixr2026.com/health`

---

**祝协作愉快！** 🤝✨
