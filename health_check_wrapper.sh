#!/bin/bash
LOG_FILE="/var/log/openclaw_health_check.log"
TMP_OUTPUT="/tmp/health_check_tmp.txt"
DATE=$(date "+%Y-%m-%d %H:%M:%S")

# 执行测试脚本
bash /home/sardenesy/projects/fixturerb2b/openclaw-test-api.sh > $TMP_OUTPUT 2>&1

# 记录日志
echo "===== 健康检查执行时间: $DATE =====" >> $LOG_FILE
cat $TMP_OUTPUT >> $LOG_FILE
echo "" >> $LOG_FILE

# 解析检查结果
UNREAD=$(grep "未读消息数:" $TMP_OUTPUT | awk '{print $2}' | tr -cd '0-9')
DISK_USAGE=$(grep "/dev/" $TMP_OUTPUT | awk '{print $5}' | tr -cd '0-9')
PM2_RUNNING=$(grep -E "chat-system.*online|chat-system.*running" $TMP_OUTPUT | wc -l)
HEALTH_OK=$(grep -E '"status": *"ok"' $TMP_OUTPUT | wc -l)

ALERT_CONTENT=""
if [ $PM2_RUNNING -eq 0 ] || [ $HEALTH_OK -eq 0 ]; then
  ALERT_CONTENT+="❌ 服务异常：API健康检查失败或chat-system进程离线\n"
fi
if [ $DISK_USAGE -gt 80 ]; then
  ALERT_CONTENT+="⚠️ 磁盘使用率过高：当前${DISK_USAGE}%，已超过阈值80%\n"
fi
if [ $UNREAD -gt 50 ]; then
  ALERT_CONTENT+="📩 未读消息过多：当前${UNREAD}条，已超过阈值50条\n"
fi

# 有异常则发送告警到飞书群
if [ -n "$ALERT_CONTENT" ]; then
  ALERT_MSG="【fix2025.com 健康检查告警】\n检查时间：$DATE\n\n$ALERT_CONTENT\n\n完整日志已记录到服务器。"
  # 发送飞书消息，替换为实际群聊ID
  openclaw message send --channel feishu --target <FEISHU_GROUP_CHAT_ID> --message "$ALERT_MSG"
fi

# 清理临时文件
rm -f $TMP_OUTPUT
