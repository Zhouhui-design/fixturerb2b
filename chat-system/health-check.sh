#!/bin/bash
# Chat System Health Check & Alert Script
# 用于定期检查聊天系统健康状态并发送告警

LOG_FILE="/var/log/chat-system-healthcheck.log"
ALERT_LOG="/var/log/chat-system-alerts.log"
CHAT_URL="https://chat.fixturerb2b.top"
ADMIN_EMAIL="admin@fixturerb2b.top"
DINGTALK_WEBHOOK=""  # 可选：填入钉钉 webhook URL

# 日志函数
log() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] $1" | tee -a "$LOG_FILE"
}

# 发送告警
send_alert() {
    local title="$1"
    local message="$2"
    local level="$3"  # WARNING, ERROR, CRITICAL
    
    log "🚨 [$level] $title: $message"
    
    # 记录到告警日志
    echo "$(date '+%Y-%m-%d %H:%M:%S') [$level] $title: $message" >> "$ALERT_LOG"
    
    # 方式 1: 发送邮件
    if command -v mail &> /dev/null; then
        echo "$message" | mail -s "[$level] Chat System: $title" "$ADMIN_EMAIL" 2>/dev/null
        log "📧 邮件告警已发送到 $ADMIN_EMAIL"
    fi
    
    # 方式 2: 钉钉通知（如果配置了）
    if [ -n "$DINGTALK_WEBHOOK" ]; then
        curl -s -X POST "$DINGTALK_WEBHOOK" \
            -H "Content-Type: application/json" \
            -d "{
                \"msgtype\": \"markdown\",
                \"markdown\": {
                    \"title\": \"$title\",
                    \"text\": \"## $title\n\n**级别**: $level\n\n**时间**: $(date '+%Y-%m-%d %H:%M:%S')\n\n**详情**: $message\"
                }
            }" 2>/dev/null
        log "💬 钉钉告警已发送"
    fi
    
    # 方式 3: 写入文件供外部监控系统读取
    echo "{\"timestamp\":\"$(date -Iseconds)\",\"level\":\"$level\",\"title\":\"$title\",\"message\":\"$message\"}" >> /var/log/chat-system-alerts.jsonl
}

# 检查 HTTP 状态
check_http() {
    log "🔍 检查 HTTP 状态..."
    
    # 先尝试本地测试
    local http_code=$(curl -s -o /dev/null -w "%{http_code}" --max-time 10 "http://localhost:3001" 2>/dev/null)
    
    if [ "$http_code" = "200" ]; then
        log "✅ HTTP 状态正常 (本地): $http_code"
        return 0
    fi
    
    # 如果本地失败，尝试域名
    http_code=$(curl -s -o /dev/null -w "%{http_code}" --max-time 10 "$CHAT_URL" 2>/dev/null)
    
    if [ "$http_code" = "200" ]; then
        log "✅ HTTP 状态正常 (域名): $http_code"
        return 0
    else
        send_alert "HTTP 检查失败" "网站返回状态码: $http_code (预期: 200)" "ERROR"
        return 1
    fi
}

# 检查 API 响应
check_api() {
    log "🔍 检查 API 响应..."
    
    # 先尝试本地测试
    local response=$(curl -s --max-time 10 "http://localhost:3001/api/health" 2>/dev/null)
    
    if echo "$response" | grep -q "ok"; then
        log "✅ API 响应正常 (本地)"
        return 0
    fi
    
    # 如果本地失败，尝试域名
    response=$(curl -s --max-time 10 "${CHAT_URL}/api/health" 2>/dev/null)
    
    if echo "$response" | grep -q "ok"; then
        log "✅ API 响应正常 (域名)"
        return 0
    else
        send_alert "API 检查失败" "API 无响应或返回异常: $response" "ERROR"
        return 1
    fi
}

# 检查 WebSocket 连接
check_websocket() {
    log "🔍 检查 WebSocket 连接..."
    
    # 尝试建立 WebSocket 连接（简单测试）
    timeout 5 bash -c "echo '' > /dev/tcp/chat.fixturerb2b.top/443" 2>/dev/null
    
    if [ $? -eq 0 ]; then
        log "✅ WebSocket 端口可访问"
        return 0
    else
        send_alert "WebSocket 检查失败" "无法连接到 WebSocket 端口" "WARNING"
        return 1
    fi
}

# 检查服务器资源
check_server_resources() {
    log "🔍 检查服务器资源..."
    
    # 检查磁盘空间
    local disk_usage=$(df -h / | awk 'NR==2 {print $5}' | sed 's/%//')
    if [ "$disk_usage" -gt 90 ]; then
        send_alert "磁盘空间不足" "磁盘使用率: ${disk_usage}%" "WARNING"
    else
        log "✅ 磁盘空间正常: ${disk_usage}%"
    fi
    
    # 检查内存使用
    local mem_usage=$(free | awk '/Mem:/ {printf "%.0f", $3/$2 * 100}')
    if [ "$mem_usage" -gt 90 ]; then
        send_alert "内存使用过高" "内存使用率: ${mem_usage}%" "WARNING"
    else
        log "✅ 内存使用正常: ${mem_usage}%"
    fi
    
    # 检查 CPU 负载
    local load_avg=$(uptime | awk -F'load average:' '{print $2}' | awk -F',' '{print $1}' | tr -d ' ')
    local cpu_count=$(nproc)
    local load_threshold=$((cpu_count * 2))
    
    if (( $(echo "$load_avg > $load_threshold" | bc -l) )); then
        send_alert "CPU 负载过高" "平均负载: $load_avg (阈值: $load_threshold)" "WARNING"
    else
        log "✅ CPU 负载正常: $load_avg"
    fi
}

# 检查 PM2 进程
check_pm2_process() {
    log "🔍 检查 PM2 进程..."
    
    local status=$(pm2 jlist 2>/dev/null | jq -r '.[] | select(.name=="chat-system") | .pm2_env.status')
    
    if [ "$status" = "online" ]; then
        log "✅ PM2 进程状态: online"
        return 0
    else
        send_alert "PM2 进程异常" "进程状态: $status (预期: online)" "CRITICAL"
        return 1
    fi
}

# 检查端口监听
check_port() {
    log "🔍 检查端口监听..."
    
    if netstat -tulpn 2>/dev/null | grep -q ":3001"; then
        log "✅ 端口 3001 正在监听"
        return 0
    else
        send_alert "端口监听异常" "端口 3001 未监听" "CRITICAL"
        return 1
    fi
}

# 生成健康报告
generate_report() {
    log "📊 生成健康报告..."
    
    local report_file="/var/log/chat-system-health-report-$(date '+%Y%m%d').txt"
    
    {
        echo "======================================"
        echo "Chat System Health Report"
        echo "Generated: $(date '+%Y-%m-%d %H:%M:%S')"
        echo "======================================"
        echo ""
        echo "Service Status:"
        pm2 list
        echo ""
        echo "Port Status:"
        netstat -tulpn | grep 3001
        echo ""
        echo "Recent Logs:"
        tail -20 /var/www/chat-system/pm2-logs/chat-system-out.log 2>/dev/null
        echo ""
        echo "Disk Usage:"
        df -h /
        echo ""
        echo "Memory Usage:"
        free -h
        echo ""
        echo "CPU Load:"
        uptime
        echo ""
        echo "======================================"
    } > "$report_file"
    
    log "📄 报告已保存到: $report_file"
}

# 主函数
main() {
    log "=========================================="
    log "开始健康检查"
    log "=========================================="
    
    local errors=0
    
    check_http || errors=$((errors + 1))
    check_api || errors=$((errors + 1))
    check_websocket || errors=$((errors + 1))
    check_pm2_process || errors=$((errors + 1))
    check_port || errors=$((errors + 1))
    check_server_resources
    
    if [ $errors -eq 0 ]; then
        log "✅ 所有检查通过"
    else
        send_alert "健康检查完成" "发现 $errors 个问题，请查看日志" "WARNING"
    fi
    
    # 每天生成一次报告（在凌晨 2 点）
    if [ "$(date '+%H')" = "02" ] && [ "$(date '+%M')" -lt "5" ]; then
        generate_report
    fi
    
    log "=========================================="
    log "健康检查完成"
    log "=========================================="
}

# 执行检查
main
