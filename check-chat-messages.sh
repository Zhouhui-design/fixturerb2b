#!/bin/bash
# Live Chat 消息诊断脚本

echo "=========================================="
echo "Live Chat 消息诊断工具"
echo "=========================================="
echo ""

# 1. 检查服务器状态
echo "1️⃣  检查服务器状态..."
HEALTH=$(curl -s http://localhost:3001/api/health | jq -r '.status')
if [ "$HEALTH" = "ok" ]; then
    echo "✅ 服务器运行正常 (端口 3001)"
else
    echo "❌ 服务器异常: $HEALTH"
fi
echo ""

# 2. 检查管理员用户
echo "2️⃣  检查管理员用户..."
ADMIN_INFO=$(mongosh --quiet --eval "db.users.findOne({username: 'Admin', isAdmin: true})" chat_system)
if [ -n "$ADMIN_INFO" ]; then
    ADMIN_ID=$(echo "$ADMIN_INFO" | grep "_id:" | sed 's/.*ObjectId('\''//' | sed 's/'\'').*//')
    echo "✅ 管理员用户存在"
    echo "   ID: $ADMIN_ID"
else
    echo "❌ 管理员用户不存在"
fi
echo ""

# 3. 检查最近的消息
echo "3️⃣  检查最近5条消息..."
MESSAGE_COUNT=$(mongosh --quiet --eval "db.messages.countDocuments()" chat_system)
echo "   总消息数: $MESSAGE_COUNT"
echo ""
echo "   最近5条消息:"
mongosh --quiet --eval "
db.messages.find().sort({timestamp: -1}).limit(5).forEach(msg => {
    print('   - From: ' + msg.from + ', To: ' + msg.to + ', Content: ' + (msg.content ? msg.content.substring(0, 50) : '[file]') + ', Time: ' + msg.timestamp);
})
" chat_system
echo ""

# 4. 检查发送给管理员的消息
echo "4️⃣  检查发送给管理员的消息..."
if [ -n "$ADMIN_ID" ]; then
    ADMIN_MESSAGES=$(mongosh --quiet --eval "db.messages.countDocuments({to: ObjectId('$ADMIN_ID')})" chat_system)
    echo "   发送给管理员的消息数: $ADMIN_MESSAGES"
    
    if [ "$ADMIN_MESSAGES" -gt 0 ]; then
        echo ""
        echo "   最近3条发给管理员的消息:"
        mongosh --quiet --eval "
        db.messages.find({to: ObjectId('$ADMIN_ID')}).sort({timestamp: -1}).limit(3).forEach(msg => {
            print('   - From: ' + msg.from + ', Content: ' + (msg.content ? msg.content.substring(0, 50) : '[file]'));
        })
        " chat_system
    fi
fi
echo ""

# 5. 检查PM2进程
echo "5️⃣  检查PM2进程..."
pm2 list | grep chat-system
echo ""

# 6. 检查最近的日志
echo "6️⃣  检查最近的服务器日志..."
echo "   最后10条send_message日志:"
pm2 logs chat-system --lines 100 --nostream 2>/dev/null | grep -E "send_message|Resolved|receive_message" | tail -10
echo ""

echo "=========================================="
echo "诊断完成！"
echo "=========================================="
echo ""
echo "📋 如果看到消息但管理员后台看不到，可能的原因："
echo "   1. 管理员后台的 userId 与数据库中的不一致"
echo "   2. Socket.IO 连接断开，需要刷新页面"
echo "   3. 浏览器缓存问题，需要清除缓存"
echo ""
echo "🔧 建议操作："
echo "   1. 在管理员后台按 F12 打开控制台，查看是否有错误"
echo "   2. 检查 localStorage 中的 admin_user.userId 是否等于 $ADMIN_ID"
echo "   3. 刷新管理员后台页面 (chat.fixturerb2b.top/admin.html)"
