#!/bin/bash
# OpenClaw API测试脚本
# 用途: 验证API密钥和系统连接

API_KEY="openclaw_admin_key_1778393084160"
ADMIN_USER_ID="69f5de9b3f1076ffbb845d19"
BASE_URL="https://chat.fixturerb2b.top"

echo "=========================================="
echo "OpenClaw API 连接测试"
echo "=========================================="
echo ""

# 1. 测试健康检查
echo "1️⃣ 测试服务器健康状态..."
HEALTH=$(curl -s -H "Authorization: Bearer $API_KEY" "$BASE_URL/api/health")
echo "响应: $HEALTH"
echo ""

# 2. 获取对话列表
echo "2️⃣ 获取客户对话列表..."
CONVERSATIONS=$(curl -s -H "Authorization: Bearer $API_KEY" \
  "$BASE_URL/api/user/conversations?userId=$ADMIN_USER_ID&tenantId=fixturerb2b")
echo "对话数量: $(echo $CONVERSATIONS | jq '.conversations | length')"
echo ""

# 3. 检查未读消息
echo "3️⃣ 检查未读消息..."
UNREAD=$(ssh root@167.99.134.217 "mongosh --quiet --eval \"
  db.messages.countDocuments({
    to: ObjectId('$ADMIN_USER_ID'),
    isRead: false
  });
\" chat_system")
echo "未读消息数: $UNREAD"
echo ""

# 4. 查看最近的消息
echo "4️⃣ 最近5条消息:"
ssh root@167.99.134.217 "mongosh --quiet --eval \"
  db.messages.find().sort({timestamp: -1}).limit(5).forEach(msg => {
    print('From: ' + msg.from.substring(0,8) + '... To: ' + msg.to.substring(0,8) + '... Content: ' + (msg.content || '[file]'));
  });
\" chat_system"
echo ""

# 5. 检查PM2进程
echo "5️⃣ PM2进程状态:"
ssh root@167.99.134.217 "pm2 list | grep chat-system"
echo ""

# 6. 检查磁盘空间
echo "6️⃣ 磁盘使用情况:"
ssh root@167.99.134.217 "df -h / | tail -1"
echo ""

echo "=========================================="
echo "✅ 测试完成！"
echo "=========================================="
