#!/bin/bash

# 聊天系统翻译功能快速测试脚本
# 用途: 验证API是否正常工作

echo "========================================"
echo "聊天系统翻译功能测试"
echo "========================================"
echo ""

# 服务器地址
SERVER="https://chat.fixr2026.com"

# 测试1: 检查服务器是否在线
echo "📡 测试1: 检查服务器状态..."
HTTP_STATUS=$(curl -s -o /dev/null -w "%{http_code}" "$SERVER")
if [ "$HTTP_STATUS" = "200" ]; then
    echo "✅ 服务器在线 (HTTP $HTTP_STATUS)"
else
    echo "❌ 服务器异常 (HTTP $HTTP_STATUS)"
    exit 1
fi
echo ""

# 测试2: 检查管理员页面
echo "📡 测试2: 检查管理员页面..."
ADMIN_STATUS=$(curl -s -o /dev/null -w "%{http_code}" "$SERVER/admin.html")
if [ "$ADMIN_STATUS" = "200" ]; then
    echo "✅ 管理员页面正常 (HTTP $ADMIN_STATUS)"
else
    echo "❌ 管理员页面异常 (HTTP $ADMIN_STATUS)"
fi
echo ""

# 测试3: 检查翻译API是否存在
echo "📡 测试3: 检查翻译API路由..."
API_CHECK=$(curl -s -X POST "$SERVER/api/translate/audio-to-text" \
  -H "Content-Type: application/json" \
  -d '{"audioUrl":"","targetLang":"source"}')
  
if echo "$API_CHECK" | grep -q "error"; then
    echo "✅ 翻译API已注册 (返回错误信息是正常的，因为缺少音频URL)"
    echo "   响应: $API_CHECK"
else
    echo "⚠️  翻译API可能未正确配置"
    echo "   响应: $API_CHECK"
fi
echo ""

# 测试4: 检查文件上传API
echo "📡 测试4: 检查文件上传API..."
UPLOAD_CHECK=$(curl -s -X POST "$SERVER/api/upload" \
  -H "Content-Type: application/json" \
  -d '{}')
  
if echo "$UPLOAD_CHECK" | grep -q "error\|Error"; then
    echo "✅ 文件上传API已注册"
else
    echo "⚠️  文件上传API响应异常"
fi
echo ""

# 测试5: 检查WebSocket连接
echo "📡 测试5: 检查WebSocket支持..."
WS_TEST=$(curl -s -I "$SERVER" | grep -i "upgrade")
if [ -n "$WS_TEST" ]; then
    echo "✅ WebSocket支持正常"
else
    echo "⚠️  WebSocket支持未知（需要浏览器测试）"
fi
echo ""

# 总结
echo "========================================"
echo "测试完成！"
echo "========================================"
echo ""
echo "📋 下一步操作:"
echo "1. 打开浏览器访问: $SERVER"
echo "2. 强制刷新: Ctrl+F5 (Windows) 或 Cmd+Shift+R (Mac)"
echo "3. 登录客户端和管理员账号"
echo "4. 按照 TESTING_GUIDE.md 进行完整测试"
echo ""
echo "📖 相关文档:"
echo "   - FEATURE_SUMMARY.md: 功能完整总结"
echo "   - TESTING_GUIDE.md: 详细测试指南"
echo "   - TRANSLATION_OPTIMIZATION_REPORT.md: 优化报告"
echo ""
