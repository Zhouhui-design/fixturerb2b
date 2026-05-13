# 给OpenClaw（阿杰）的部署指令

> **时间**: 2026年5月10日 14:51  
> **任务**: 验证管理员后台修复

---

## 🎯 任务概述

Lingma已经完成了管理员后台的4个问题修复，现在需要你进行验证测试。

---

## ✅ 修复内容

1. **F5刷新自动登录** - 现在按F5不会重新出现登录界面
2. **客户列表显示** - 左侧显示客户名称+类型标签（注册客户/游客客户）
3. **消息接收** - 可以收到Live Chat消息
4. **服务器依赖** - 修复了缺失的npm包

---

## 🧪 验证测试步骤

### 测试1: 访问管理员后台

```bash
# 1. 打开浏览器访问
https://chat.fixr2026.com/admin.html

# 2. 如果显示登录界面，输入账号密码登录
# 3. 登录成功后，按F5刷新页面
# 4. 预期结果: 直接进入后台，不显示登录界面

# 5. 打开浏览器控制台（F12），查看日志
# 预期看到:
# [Admin] Found saved session: {...}
# [Admin] Auto-login successful
```

### 测试2: 检查客户列表

```bash
# 1. 在管理员后台左侧查看客户列表
# 2. 预期结果:
#    - 显示客户名称（Fgbhh、Fbbj等）
#    - 每个客户名称旁边有标签:
#      * [注册客户] - 绿色背景
#      * [游客客户] - 橙色背景
#    - 显示在线/离线状态指示器
#    - 显示未读消息数量徽章
```

### 测试3: 发送测试消息

```bash
# 1. 打开新浏览器标签页
# 2. 访问: https://fixr2026.com
# 3. 点击右下角Live Chat按钮
# 4. 输入:
#    - 名称: TestUser
#    - 邮箱: test@example.com
# 5. 发送消息: "这是测试消息"
# 6. 切换回管理员后台
# 7. 预期结果:
#    - 左侧出现新客户 "TestUser"
#    - 标签显示 "游客客户"（橙色）
#    - 显示最后消息: "这是测试消息"
#    - 未读消息: 1
# 8. 点击客户名称
# 9. 预期结果:
#    - 右侧显示完整聊天记录
```

### 测试4: 验证API数据

```bash
# SSH登录服务器
ssh root@167.99.134.217

# 测试健康检查
curl -s http://localhost:3001/api/health | jq '.'
# 预期: {"status":"ok",...}

# 测试对话列表API
curl -s 'http://localhost:3001/api/user/conversations?userId=69f5de9b3f1076ffbb845d19&tenantId=fixturerb2b' | jq '.conversations[0]'
# 预期: 包含 isRegistered 字段

# 查看服务状态
pm2 list
# 预期: chat-system online
```

---

##  关键文件位置

### 服务器文件

```
/var/www/chat-system/client/admin.html          ← 管理员前端页面
/var/www/chat-system/server/routes/user.js      ← 用户API路由
/var/www/chat-system/server/server.js           ← 主服务器文件
/var/www/chat-system/server/security.js         ← 安全模块
```

### 本地源代码

```
/home/sardenesy/projects/fixturerb2b/chat-system/client/admin.html
/home/sardenesy/projects/fixturerb2b/chat-system/server/routes/user.js
/home/sardenesy/projects/fixturerb2b/chat-system/server/server.js
```

---

##  故障排查

### 问题A: 仍然显示登录界面

```javascript
// 在浏览器控制台执行
localStorage.removeItem('admin_user');
location.reload();
// 然后重新登录
```

### 问题B: 客户列表为空

```bash
# SSH检查API
ssh root@167.99.134.217 "curl -s 'http://localhost:3001/api/user/conversations?userId=69f5de9b3f1076ffbb845d19&tenantId=fixturerb2b' | jq '.'"

# 如果返回错误，重启服务
ssh root@167.99.134.217 "pm2 restart chat-system"
```

### 问题C: 收不到消息

```bash
# 检查数据库消息
ssh root@167.99.134.217 "mongosh --quiet --eval \"
  db.messages.find({to: ObjectId('69f5de9b3f1076ffbb845d19')})
    .sort({timestamp: -1})
    .limit(5)
    .forEach(msg => {
      print('From: ' + msg.from + ', Content: ' + msg.content);
    });
\" chat_system"

# 检查Socket连接
# 在管理员后台控制台查看:
# 应该看到: [Admin] Socket connected: xxx
```

---

## 📊 预期数据

### 当前客户列表（示例）

```json
[
  {
    "userId": "69fc2eea7887f94ec6f285df",
    "username": "Fgbhh",
    "isRegistered": false,
    "lastMessage": "你好",
    "unreadCount": 2
  },
  {
    "userId": "69fc298a3986ee9408da75fb",
    "username": "Fbbj",
    "isRegistered": false,
    "lastMessage": "/uploads/documents/file-xxx.webm",
    "unreadCount": 1
  }
]
```

### 当前统计数据

- 总消息数: 138条
- 发送给管理员: 131条
- 客户对话数: 30个
- 未读消息: 0条（测试前）

---

##  报告格式

测试完成后，请提供以下报告：

```markdown
# 管理员后台验证报告

## 测试结果

- [ ] 自动登录: 通过/失败
- [ ] 客户列表: 通过/失败
- [ ] 消息接收: 通过/失败
- [ ] 服务器状态: 通过/失败

## 发现的问题

[如有问题，详细描述]

## 截图

[如有必要，附上截图]

## 建议

[优化建议]
```

---

##  日常运维任务

### 每2小时

```bash
# 检查未读消息
ssh root@167.99.134.217 "mongosh --quiet --eval \"
  const count = db.messages.countDocuments({
    to: ObjectId('69f5de9b3f1076ffbb845d19'),
    isRead: false
  });
  print('未读消息: ' + count);
\" chat_system"
```

### 每5分钟

```bash
# 健康检查
curl -s https://chat.fixr2026.com/api/health
```

### 每日

```bash
# 生成日报
echo "今日消息数: $(ssh root@167.99.134.217 "mongosh --quiet --eval \"db.messages.countDocuments({timestamp: {\$gte: new Date(new Date().setHours(0,0,0,0))}})\" chat_system")"
```

---

##  紧急联系方式

- **Lingma**: 直接在对话中提问
- **服务器**: ssh root@167.99.134.217
- **文档**: /home/sardenesy/projects/fixturerb2b/

---

**祝测试顺利！** 🚀
