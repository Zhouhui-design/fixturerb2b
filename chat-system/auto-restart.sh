#!/bin/bash
# Chat System Auto-Restart Script
# 用于监控聊天系统状态，如果宕机则自动重启

LOG_FILE="/var/log/chat-system-monitor.log"
CHAT_DIR="/var/www/chat-system"
SERVICE_NAME="chat-system"
EXPECTED_PORT=3001
MAX_RESTARTS=5
RESTART_COUNT=0

# 日志函数
log() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] $1" | tee -a "$LOG_FILE"
}

# 检查服务是否运行
check_service() {
    # 检查 PM2 进程状态
    local pm2_status=$(pm2 jlist | jq -r ".[] | select(.name==\"$SERVICE_NAME\") | .pm2_env.status")
    
    if [ "$pm2_status" != "online" ]; then
        return 1
    fi
    
    # 检查端口是否在监听
    if ! netstat -tulpn 2>/dev/null | grep -q ":${EXPECTED_PORT}"; then
        return 1
    fi
    
    # 测试 API 是否响应
    local http_code=$(curl -s -o /dev/null -w "%{http_code}" "http://localhost:${EXPECTED_PORT}/api/health" 2>/dev/null)
    if [ "$http_code" != "200" ]; then
        return 1
    fi
    
    return 0
}

# 重启服务
restart_service() {
    log "⚠️  检测到服务异常，正在重启..."
    
    cd "$CHAT_DIR" || exit 1
    
    # 停止旧进程
    pm2 stop "$SERVICE_NAME" 2>/dev/null
    sleep 2
    
    # 清理端口占用
    fuser -k ${EXPECTED_PORT}/tcp 2>/dev/null
    sleep 1
    
    # 启动新进程
    pm2 start server/server.js --name "$SERVICE_NAME"
    sleep 3
    
    # 验证启动
    if check_service; then
        log "✅ 服务重启成功"
        RESTART_COUNT=0
        return 0
    else
        log "❌ 服务重启失败"
        RESTART_COUNT=$((RESTART_COUNT + 1))
        return 1
    fi
}

# 发送告警通知
send_alert() {
    local message="$1"
    
    log "🚨 发送告警: $message"
    
    # 方式 1: 发送邮件（如果配置了）
    if command -v mail &> /dev/null; then
        echo "$message" | mail -s "Chat System Alert" admin@fixturerb2b.top 2>/dev/null
    fi
    
    # 方式 2: 写入告警文件（供外部监控系统读取）
    echo "$(date '+%Y-%m-%d %H:%M:%S') - $message" >> /var/log/chat-system-alerts.log
    
    # 方式 3: 调用 webhook（可选，如钉钉、企业微信）
    # curl -s -X POST "YOUR_WEBHOOK_URL" -H "Content-Type: application/json" -d "{\"text\":\"$message\"}" 2>/dev/null
}

# 主循环
main() {
    log "🔍 开始监控聊天系统 (端口: ${EXPECTED_PORT})"
    
    while true; do
        if ! check_service; then
            log "❌ 服务检测失败"
            
            if [ $RESTART_COUNT -ge $MAX_RESTARTS ]; then
                send_alert "⚠️ 服务在连续 $MAX_RESTARTS 次重启后仍然失败，需要人工干预！"
                log "💤 等待 5 分钟后再次尝试..."
                sleep 300
                RESTART_COUNT=0
            else
                restart_service
                if [ $? -ne 0 ]; then
                    send_alert "⚠️ 服务重启失败 (第 $RESTART_COUNT 次)"
                fi
            fi
        else
            # 服务正常，重置计数器
            if [ $RESTART_COUNT -gt 0 ]; then
                log "✅ 服务已恢复正常"
                RESTART_COUNT=0
            fi
        fi
        
        # 每 30 秒检查一次
        sleep 30
    done
}

# 启动监控
main
