#!/bin/bash
# Sitemap 健康检查脚本
# 用途: 定期检查 sitemap 是否可访问且格式正确

SITE_URL="https://fixr2026.com"
LOG_FILE="/home/sardenesy/projects/fixturerb2b/logs/sitemap-check.log"

echo "=== Sitemap Health Check ===" >> $LOG_FILE
echo "Date: $(date)" >> $LOG_FILE

# 检查主 sitemap
echo "Checking main sitemap..." >> $LOG_FILE
MAIN_STATUS=$(curl -s -o /dev/null -w "%{http_code}" $SITE_URL/sitemap.xml)
if [ "$MAIN_STATUS" = "200" ]; then
    echo "✅ Main sitemap: OK (HTTP $MAIN_STATUS)" >> $LOG_FILE
else
    echo "❌ Main sitemap: FAILED (HTTP $MAIN_STATUS)" >> $LOG_FILE
fi

# 检查俄语 sitemap
echo "Checking Russian sitemap..." >> $LOG_FILE
RU_STATUS=$(curl -s -o /dev/null -w "%{http_code}" $SITE_URL/sitemap-ru.xml)
if [ "$RU_STATUS" = "200" ]; then
    echo "✅ Russian sitemap: OK (HTTP $RU_STATUS)" >> $LOG_FILE
else
    echo "❌ Russian sitemap: FAILED (HTTP $RU_STATUS)" >> $LOG_FILE
fi

# 检查 sitemap 中的 URL 数量
MAIN_URLS=$(curl -s $SITE_URL/sitemap.xml | grep -c "<loc>")
RU_URLS=$(curl -s $SITE_URL/sitemap-ru.xml | grep -c "<loc>")

echo "Main sitemap URLs: $MAIN_URLS" >> $LOG_FILE
echo "Russian sitemap URLs: $RU_URLS" >> $LOG_FILE

# 验证 XML 格式
echo "Validating XML format..." >> $LOG_FILE
if curl -s $SITE_URL/sitemap.xml | xmllint --noout - 2>/dev/null; then
    echo "✅ Main sitemap XML: Valid" >> $LOG_FILE
else
    echo "❌ Main sitemap XML: Invalid" >> $LOG_FILE
fi

if curl -s $SITE_URL/sitemap-ru.xml | xmllint --noout - 2>/dev/null; then
    echo "✅ Russian sitemap XML: Valid" >> $LOG_FILE
else
    echo "❌ Russian sitemap XML: Invalid" >> $LOG_FILE
fi

echo "" >> $LOG_FILE
