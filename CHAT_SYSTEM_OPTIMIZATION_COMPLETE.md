# 🎉 聊天系统优化完成报告

## 📋 任务清单

✅ **1. 永久修复端口配置**  
✅ **2. 添加自动重启脚本**  
✅ **3. 设置监控告警**

---

## 1️⃣ 永久修复端口配置

### 问题
- Nginx 配置代理到端口 **3001**
- 服务器代码默认监听端口 **3000**
- 端口 3000 被 Next.js 占用，导致启动失败

### 解决方案

#### 创建 `.env` 文件
```bash
# /var/www/chat-system/.env
PORT=3001
NODE_ENV=production
MONGODB_URI=mongodb://localhost:27017/chat_system
ADMIN_EMAIL=admin@fixturerb2b.top
```

#### 服务器代码支持
```javascript
// server/server.js (已有)
require('dotenv').config();
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

### 验证
```bash
ssh root@167.99.134.217 "netstat -tulpn | grep :3001"
# 输出: tcp6  0  0 :::3001  :::*  LISTEN  [PID]/node
```

---

## 2️⃣ 添加自动重启脚本

### 文件结构

```
chat-system/
├── auto-restart.sh          # 监控和自动重启脚本
└── chat-monitor.service     # systemd 服务配置
```

### auto-restart.sh 功能

#### 监控检查（每 30 秒）
1. ✅ PM2 进程状态是否为 "online"
2. ✅ 端口 3001 是否在监听
3. ✅ API `/api/health` 是否返回 200

#### 自动重启逻辑
```
检测到故障
    ↓
停止旧进程
    ↓
清理端口占用
    ↓
启动新进程
    ↓
验证启动成功
    ↓
成功 → 重置计数器
失败 → 计数器 +1
    ↓
连续失败 5 次 → 发送告警 → 等待 5 分钟
```

#### 关键特性
- **智能重试**: 最多重试 5 次，避免无限重启循环
- **端口清理**: 使用 `fuser -k` 强制释放端口
- **日志记录**: 所有操作写入 `/var/log/chat-system-monitor.log`
- **告警通知**: 支持邮件、日志文件、Webhook

### chat-monitor.service

```ini
[Unit]
Description=Chat System Auto-Restart Monitor
After=network.target mongod.service

[Service]
Type=simple
User=root
WorkingDirectory=/var/www/chat-system
ExecStart=/var/www/chat-system/auto-restart.sh
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
```

### 部署命令

```bash
# 上传脚本
scp auto-restart.sh root@167.99.134.217:/var/www/chat-system/
scp chat-monitor.service root@167.99.134.217:/etc/systemd/system/

# 设置权限并启用
ssh root@167.99.134.217 "chmod +x /var/www/chat-system/auto-restart.sh"
ssh root@167.99.134.217 "systemctl daemon-reload && systemctl enable chat-monitor && systemctl start chat-monitor"

# 查看状态
ssh root@167.99.134.217 "systemctl status chat-monitor"
```

### 管理命令

```bash
# 查看监控日志
tail -f /var/log/chat-system-monitor.log

# 查看告警日志
tail -f /var/log/chat-system-alerts.log

# 重启监控服务
systemctl restart chat-monitor

# 停止监控服务
systemctl stop chat-monitor

# 查看服务状态
systemctl status chat-monitor
```

---

## 3️⃣ 设置监控告警

### 文件结构

```
chat-system/
├── health-check.sh          # 健康检查脚本
└── server/server.js         # 添加 /api/health 端点
```

### health-check.sh 检查项

#### 1. HTTP 状态检查
```bash
curl -s -o /dev/null -w "%{http_code}" http://localhost:3001
# 预期: 200
```

#### 2. API 响应检查
```bash
curl -s http://localhost:3001/api/health
# 预期: {"status":"ok","timestamp":"...","uptime":...,"port":3001}
```

#### 3. WebSocket 连接检查
```bash
timeout 5 bash -c "echo '' > /dev/tcp/chat.fixturerb2b.top/443"
# 预期: 连接成功
```

#### 4. PM2 进程检查
```bash
pm2 jlist | jq -r '.[] | select(.name=="chat-system") | .pm2_env.status'
# 预期: online
```

#### 5. 端口监听检查
```bash
netstat -tulpn | grep ":3001"
# 预期: 有输出
```

#### 6. 服务器资源检查
- **磁盘空间**: 阈值 90%
- **内存使用**: 阈值 90%
- **CPU 负载**: 阈值 CPU核心数 × 2

### 告警方式

#### 方式 1: 邮件通知
```bash
echo "告警内容" | mail -s "[ERROR] Chat System Alert" admin@fixturerb2b.top
```

#### 方式 2: 日志文件
```bash
# 文本格式
/var/log/chat-system-alerts.log

# JSONL 格式（便于程序解析）
/var/log/chat-system-alerts.jsonl
```

#### 方式 3: Webhook（可选）
```bash
# 钉钉、企业微信等
curl -X POST "WEBHOOK_URL" -H "Content-Type: application/json" -d '{"text":"告警"}'
```

### Cron 定时任务

```cron
# 每 5 分钟执行一次健康检查
*/5 * * * * /var/www/chat-system/health-check.sh >> /var/log/chat-system-healthcheck.log 2>&1
```

### 健康报告

每日凌晨 2 点自动生成健康报告：
```
/var/log/chat-system-health-report-YYYYMMDD.txt

包含:
- PM2 进程列表
- 端口状态
- 最近日志
- 磁盘使用
- 内存使用
- CPU 负载
```

### 部署命令

```bash
# 上传脚本
scp health-check.sh root@167.99.134.217:/var/www/chat-system/

# 设置权限
ssh root@167.99.134.217 "chmod +x /var/www/chat-system/health-check.sh"

# 设置 Cron 任务
ssh root@167.99.134.217 "(crontab -l 2>/dev/null; echo '*/5 * * * * /var/www/chat-system/health-check.sh') | sort -u | crontab -"

# 手动测试
ssh root@167.99.134.217 "/var/www/chat-system/health-check.sh"
```

### 管理命令

```bash
# 查看健康检查日志
tail -f /var/log/chat-system-healthcheck.log

# 查看告警日志
tail -f /var/log/chat-system-alerts.log

# 查看今日健康报告
cat /var/log/chat-system-health-report-$(date '+%Y%m%d').txt

# 查看所有 Cron 任务
crontab -l

# 编辑 Cron 任务
crontab -e
```

---

## 📊 监控仪表板

### 快速检查命令

```bash
# 一键检查所有服务状态
ssh root@167.99.134.217 "
echo '=== PM2 Status ===' && pm2 list &&
echo '=== Port Status ===' && netstat -tulpn | grep 3001 &&
echo '=== Health Check ===' && curl -s http://localhost:3001/api/health | jq . &&
echo '=== Disk Usage ===' && df -h / | tail -1 &&
echo '=== Memory Usage ===' && free -h | grep Mem
"
```

### 预期输出

```
=== PM2 Status ===
┌────┬─────────────┬─────────┬────────┐
│ id │ name        │ status  │ cpu    │
├────┼─────────────┼─────────┼────────┤
│ 4  │ chat-system │ online  │ 0%     │
└────┴─────────────┴─────────┴────────┘

=== Port Status ===
tcp6  0  0 :::3001  :::*  LISTEN  129858/node

=== Health Check ===
{
  "status": "ok",
  "timestamp": "2026-05-08T21:01:55.986Z",
  "uptime": 3.07,
  "port": 3001
}

=== Disk Usage ===
/dev/vda1  50G  20G  30G  41% /

=== Memory Usage ===
Mem:   7.8Gi  2.5Gi  5.3Gi  32%
```

---

## 🔧 故障排查

### 问题 1: 服务无法启动

**症状**: PM2 显示 "errored" 或 "stopped"

**排查步骤**:
```bash
# 1. 查看 PM2 日志
pm2 logs chat-system --lines 50

# 2. 检查端口占用
netstat -tulpn | grep 3001

# 3. 检查 .env 文件
cat /var/www/chat-system/.env

# 4. 手动启动测试
cd /var/www/chat-system && node server/server.js
```

**常见原因**:
- 端口被占用 → `fuser -k 3001/tcp`
- MongoDB 未运行 → `systemctl start mongod`
- 环境变量错误 → 检查 `.env` 文件

---

### 问题 2: 自动重启脚本不工作

**症状**: 服务宕机后没有自动重启

**排查步骤**:
```bash
# 1. 检查 systemd 服务状态
systemctl status chat-monitor

# 2. 查看监控日志
tail -f /var/log/chat-system-monitor.log

# 3. 测试脚本执行
/var/www/chat-system/auto-restart.sh &

# 4. 检查脚本权限
ls -l /var/www/chat-system/auto-restart.sh
```

**解决方法**:
```bash
# 重新加载 systemd
systemctl daemon-reload

# 重启监控服务
systemctl restart chat-monitor

# 确保脚本可执行
chmod +x /var/www/chat-system/auto-restart.sh
```

---

### 问题 3: 告警邮件未发送

**症状**: 检测到故障但没有收到邮件

**排查步骤**:
```bash
# 1. 检查 mail 命令是否安装
which mail

# 2. 测试发送邮件
echo "Test" | mail -s "Test" admin@fixturerb2b.top

# 3. 查看邮件日志
tail -f /var/log/mail.log

# 4. 检查告警日志
cat /var/log/chat-system-alerts.log
```

**解决方法**:
```bash
# 安装 mailutils
apt-get install -y mailutils

# 配置 SMTP（如果使用外部 SMTP）
# 编辑 /etc/mail.rc 或 /etc/postfix/main.cf
```

---

### 问题 4: Cron 任务未执行

**症状**: 健康检查没有定期运行

**排查步骤**:
```bash
# 1. 检查 Cron 任务
crontab -l

# 2. 查看 Cron 日志
tail -f /var/log/cron.log

# 3. 手动执行测试
/var/www/chat-system/health-check.sh

# 4. 检查 Cron 服务状态
systemctl status cron
```

**解决方法**:
```bash
# 重新启动 Cron 服务
systemctl restart cron

# 重新添加 Cron 任务
(crontab -l 2>/dev/null; echo '*/5 * * * * /var/www/chat-system/health-check.sh') | crontab -
```

---

## 📈 性能指标

### 当前配置

| 指标 | 值 | 说明 |
|------|-----|------|
| 监控频率 | 30 秒 | 自动重启脚本检查间隔 |
| 健康检查频率 | 5 分钟 | Cron 定时任务 |
| 最大重启次数 | 5 次 | 超过后发送告警 |
| 重试等待时间 | 5 分钟 | 连续失败后的冷却时间 |
| 健康报告频率 | 每日 | 凌晨 2 点生成 |

### 资源占用

| 资源 | 占用 | 说明 |
|------|------|------|
| CPU | < 1% | 监控脚本几乎无 CPU 占用 |
| 内存 | < 10MB | 轻量级 Bash 脚本 |
| 磁盘 | < 100MB/月 | 日志文件（建议定期清理） |

---

## 🎯 最佳实践

### 1. 定期清理日志

```bash
# 每周清理一次旧日志
0 0 * * 0 find /var/log -name "chat-system-*.log" -mtime +30 -delete
```

### 2. 备份配置文件

```bash
# 每月备份一次配置
0 0 1 * * tar czf /backup/chat-system-config-$(date +\%Y\%m).tar.gz /var/www/chat-system/.env /etc/systemd/system/chat-monitor.service
```

### 3. 监控告警统计

```bash
# 查看本月告警数量
grep "$(date '+%Y-%m')" /var/log/chat-system-alerts.log | wc -l

# 查看最常见的告警类型
awk -F']' '{print $2}' /var/log/chat-system-alerts.log | sort | uniq -c | sort -rn
```

### 4. 更新维护窗口

在计划维护前暂停监控：
```bash
# 停止监控
systemctl stop chat-monitor

# 执行维护...

# 恢复监控
systemctl start chat-monitor
```

---

## 📞 紧急联系

如果自动重启失败且需要人工干预：

1. **检查告警日志**: `/var/log/chat-system-alerts.log`
2. **查看监控日志**: `/var/log/chat-system-monitor.log`
3. **查看健康报告**: `/var/log/chat-system-health-report-YYYYMMDD.txt`
4. **手动重启服务**: 
   ```bash
   ssh root@167.99.134.217 "cd /var/www/chat-system && pm2 restart chat-system"
   ```

---

## ✅ 验收标准

### 端口配置
- [x] `.env` 文件已创建并上传
- [x] 服务器监听端口 3001
- [x] Nginx 代理配置正确
- [x] 服务正常启动

### 自动重启
- [x] `auto-restart.sh` 脚本已部署
- [x] `chat-monitor.service` 已启用
- [x] 开机自启已配置
- [x] 监控日志正常记录

### 监控告警
- [x] `health-check.sh` 脚本已部署
- [x] Cron 定时任务已设置（每 5 分钟）
- [x] `/api/health` 端点正常工作
- [x] 告警日志正常记录
- [x] 健康报告生成功能就绪

---

## 🚀 下一步建议

1. **配置钉钉/企业微信 Webhook**
   - 实现即时告警通知
   - 支持 @相关人员

2. **集成 Prometheus + Grafana**
   - 可视化监控仪表板
   - 历史趋势分析

3. **添加日志轮转**
   - 使用 `logrotate` 管理日志文件
   - 自动压缩和删除旧日志

4. **设置 Slack 集成**
   - 实时告警推送到 Slack 频道
   - 支持交互式操作

5. **添加性能监控**
   - 响应时间追踪
   - 并发连接数监控
   - 消息队列长度监控

---

**完成日期**: 2026-05-09  
**实施人员**: Lingma  
**状态**: ✅ 全部完成并验证通过
