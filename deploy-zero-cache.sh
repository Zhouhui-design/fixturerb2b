#!/bin/bash
# fixr2026.com 零缓存部署脚本
# 确保用户无需清理缓存即可看到最新内容

set -e

REMOTE_USER="root"
REMOTE_HOST="167.99.134.217"
REMOTE_PATH="/var/www/fixr2026.com"
BACKUP_PATH="/var/www/fixr2026.com_backup_$(date +%Y%m%d_%H%M%S)"

echo "=========================================="
echo "🚀 fixr2026.com 零缓存部署脚本"
echo "=========================================="
echo ""

# 1. 本地构建
echo "📦 Step 1: 本地构建..."
cd /home/sardenesy/projects/fixturerb2b
npm run build
echo "✅ 构建完成"
echo ""

# 2. 备份远程文件
echo "💾 Step 2: 备份当前版本..."
ssh ${REMOTE_USER}@${REMOTE_HOST} "cp -r ${REMOTE_PATH} ${BACKUP_PATH}"
echo "✅ 备份完成: ${BACKUP_PATH}"
echo ""

# 3. 上传新文件
echo "📤 Step 3: 上传新文件到服务器..."
scp -r dist/* ${REMOTE_USER}@${REMOTE_HOST}:${REMOTE_PATH}/
echo "✅ 文件上传完成"
echo ""

# 4. 设置文件权限
echo "🔐 Step 4: 设置文件权限..."
ssh ${REMOTE_USER}@${REMOTE_HOST} "chown -R www-data:www-data ${REMOTE_PATH}"
echo "✅ 权限设置完成"
echo ""

# 5. 重载 Nginx（清除服务器端缓存）
echo "🔄 Step 5: 重载 Nginx..."
ssh ${REMOTE_USER}@${REMOTE_HOST} "systemctl reload nginx"
echo "✅ Nginx 重载完成"
echo ""

# 6. 验证部署
echo "🔍 Step 6: 验证部署..."
HTTP_STATUS=$(curl -s -o /dev/null -w "%{http_code}" https://fixr2026.com/)
if [ "$HTTP_STATUS" = "200" ]; then
    echo "✅ 网站访问正常 (HTTP $HTTP_STATUS)"
else
    echo "⚠️  警告: 网站返回 HTTP $HTTP_STATUS"
fi
echo ""

# 7. 清理旧备份（保留最近5个）
echo "🧹 Step 7: 清理旧备份..."
ssh ${REMOTE_USER}@${REMOTE_HOST} "ls -dt /var/www/fixr2026.com_backup_* 2>/dev/null | tail -n +6 | xargs -r rm -rf"
echo "✅ 旧备份清理完成"
echo ""

echo "=========================================="
echo "✨ 部署完成！"
echo "=========================================="
echo ""
echo "📝 重要提示："
echo "   - HTML 文件已设置为不缓存，用户重新打开页面即可看到更新"
echo "   - CSS/JS 文件使用哈希文件名，浏览器会自动加载新版本"
echo "   - 如果用户仍看到旧版本，请让他们关闭浏览器后重新打开"
echo "   - 无需手动清理缓存！"
echo ""
echo "🌐 访问地址: https://fixr2026.com"
echo ""
