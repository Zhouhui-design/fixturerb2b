#!/bin/bash

###############################################################################
# fixr2026.com 协作通知系统
# 
# 功能：
# 1. 监控任务文档的更新
# 2. 检测到更新时发送通知
# 3. 记录变更历史
#
# 使用方法：
# ./notify-collaboration.sh start   # 启动后台监控
# ./notify-collaboration.sh stop    # 停止监控
# ./notify-collaboration.sh check   # 手动检查一次
###############################################################################

# 配置
PROJECT_DIR="/home/sardenesy/projects/fixturerb2b"
TASK_FILES=(
    "TASK_HANDOFF_TO_OPENCLAW.md"
    "GEO_SEO_TASKS.md"
    "LINGMA_TO_OPENCLAW_UPDATE_*.md"
)
LOG_FILE="$PROJECT_DIR/logs/collaboration-notify.log"
STATE_FILE="$PROJECT_DIR/logs/.last-check-state"
NOTIFICATION_METHOD="email" # email | dingtalk | wechat | none

# 创建日志目录
mkdir -p "$PROJECT_DIR/logs"

# 日志函数
log() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] $1" | tee -a "$LOG_FILE"
}

# 获取文件最后修改时间
get_file_mtime() {
    local file="$1"
    if [ -f "$file" ]; then
        stat -c %Y "$file" 2>/dev/null || stat -f %m "$file" 2>/dev/null
    else
        echo "0"
    fi
}

# 保存当前状态
save_state() {
    local state=""
    for file in "${TASK_FILES[@]}"; do
        local full_path="$PROJECT_DIR/$file"
        local mtime=$(get_file_mtime "$full_path")
        state="$state$file:$mtime\n"
    done
    echo -e "$state" > "$STATE_FILE"
}

# 加载上次状态
load_state() {
    if [ -f "$STATE_FILE" ]; then
        cat "$STATE_FILE"
    else
        save_state
        log "首次初始化状态文件"
    fi
}

# 检查文件是否有更新
check_updates() {
    local has_update=false
    local updated_files=()
    
    # 加载上次状态
    local last_state=$(load_state)
    
    # 检查每个文件
    for file in "${TASK_FILES[@]}"; do
        local full_path="$PROJECT_DIR/$file"
        
        # 跳过通配符文件，单独处理
        if [[ "$file" == *"*"* ]]; then
            for matched_file in $PROJECT_DIR/$file; do
                if [ -f "$matched_file" ]; then
                    local current_mtime=$(get_file_mtime "$matched_file")
                    local basename=$(basename "$matched_file")
                    local last_mtime=$(echo "$last_state" | grep "$basename" | cut -d: -f2)
                    
                    if [ "$current_mtime" != "$last_mtime" ] && [ "$last_mtime" != "" ]; then
                        has_update=true
                        updated_files+=("$basename")
                        log "检测到更新: $basename"
                    fi
                fi
            done
        else
            if [ -f "$full_path" ]; then
                local current_mtime=$(get_file_mtime "$full_path")
                local last_mtime=$(echo "$last_state" | grep "^$file:" | cut -d: -f2)
                
                if [ "$current_mtime" != "$last_mtime" ] && [ "$last_mtime" != "" ]; then
                    has_update=true
                    updated_files+=("$file")
                    log "检测到更新: $file"
                fi
            fi
        fi
    done
    
    # 如果有更新，保存新状态并发送通知
    if [ "$has_update" = true ]; then
        save_state
        
        local files_list=$(printf "%s, " "${updated_files[@]}")
        files_list=${files_list%, }
        
        log "========================================="
        log "发现 ${#updated_files[@]} 个文件更新: $files_list"
        log "========================================="
        
        # 发送通知
        send_notification "${updated_files[@]}"
        
        return 0
    else
        log "无更新"
        return 1
    fi
}

# 发送通知
send_notification() {
    local files=("$@")
    local timestamp=$(date '+%Y-%m-%d %H:%M:%S')
    local subject="[fixr2026.com] 协作文档更新通知 - $timestamp"
    local body="检测到以下协作文档已更新：\n\n"
    
    for file in "${files[@]}"; do
        body+="✓ $file\n"
        
        # 提取最近的更新内容（最后50行）
        local full_path="$PROJECT_DIR/$file"
        if [ -f "$full_path" ]; then
            body+="\n最近更新的內容：\n"
            body+="$(tail -50 "$full_path" | head -20)\n"
            body+="\n---\n\n"
        fi
    done
    
    body+="\n请查看完整文档了解详细信息。\n"
    body+="项目路径: $PROJECT_DIR\n"
    
    case "$NOTIFICATION_METHOD" in
        email)
            send_email_notification "$subject" "$body"
            ;;
        dingtalk)
            send_dingtalk_notification "$subject" "$body"
            ;;
        wechat)
            send_wechat_notification "$subject" "$body"
            ;;
        none)
            log "通知已生成（未发送，NOTIFICATION_METHOD=none）"
            log "主题: $subject"
            log "内容预览: $(echo "$body" | head -5)"
            ;;
    esac
}

# 发送邮件通知
send_email_notification() {
    local subject="$1"
    local body="$2"
    
    # 使用 mail 命令发送（需要配置 mailutils）
    if command -v mail &> /dev/null; then
        echo -e "$body" | mail -s "$subject" "your-email@example.com"
        log "邮件通知已发送"
    else
        log "警告: mail 命令不可用，跳过邮件发送"
        log "请安装: sudo apt-get install mailutils"
    fi
}

# 发送钉钉通知
send_dingtalk_notification() {
    local subject="$1"
    local body="$2"
    
    # 钉钉 Webhook URL（需要替换为实际的 webhook）
    local DINGTALK_WEBHOOK="https://oapi.dingtalk.com/robot/send?access_token=YOUR_TOKEN"
    
    local message="{
        \"msgtype\": \"text\",
        \"text\": {
            \"content\": \"$subject\\n\\n$body\"
        }
    }"
    
    curl -s -X POST "$DINGTALK_WEBHOOK" \
        -H 'Content-Type: application/json' \
        -d "$message" > /dev/null
    
    log "钉钉通知已发送"
}

# 发送微信通知（通过 Server酱）
send_wechat_notification() {
    local subject="$1"
    local body="$2"
    
    # Server酱 Key（需要替换为实际的 key）
    local SERVERCHAN_KEY="YOUR_SERVERCHAN_KEY"
    
    curl -s -X POST "https://sc.ftqq.com/${SERVERCHAN_KEY}.send" \
        -d "title=$subject" \
        -d "desp=$body" > /dev/null
    
    log "微信通知已发送"
}

# 启动后台监控
start_monitor() {
    local interval=${1:-300} # 默认5分钟检查一次
    
    log "启动协作通知监控（间隔: ${interval}秒）"
    log "监控文件: ${TASK_FILES[*]}"
    log "日志文件: $LOG_FILE"
    
    # 检查是否已经在运行
    if [ -f "$PROJECT_DIR/logs/.monitor.pid" ]; then
        local pid=$(cat "$PROJECT_DIR/logs/.monitor.pid")
        if ps -p $pid > /dev/null; then
            log "监控已在运行 (PID: $pid)"
            return 1
        fi
    fi
    
    # 启动后台进程
    (
        echo $$ > "$PROJECT_DIR/logs/.monitor.pid"
        while true; do
            check_updates
            sleep $interval
        done
    ) &
    
    local pid=$!
    echo $pid > "$PROJECT_DIR/logs/.monitor.pid"
    log "监控已启动 (PID: $pid)"
}

# 停止监控
stop_monitor() {
    if [ -f "$PROJECT_DIR/logs/.monitor.pid" ]; then
        local pid=$(cat "$PROJECT_DIR/logs/.monitor.pid")
        if ps -p $pid > /dev/null; then
            kill $pid
            rm "$PROJECT_DIR/logs/.monitor.pid"
            log "监控已停止 (PID: $pid)"
        else
            log "监控进程不存在，清理 PID 文件"
            rm "$PROJECT_DIR/logs/.monitor.pid"
        fi
    else
        log "监控未运行"
    fi
}

# 显示状态
show_status() {
    echo "=== 协作通知系统状态 ==="
    echo ""
    
    # 检查监控进程
    if [ -f "$PROJECT_DIR/logs/.monitor.pid" ]; then
        local pid=$(cat "$PROJECT_DIR/logs/.monitor.pid")
        if ps -p $pid > /dev/null; then
            echo "✓ 监控运行中 (PID: $pid)"
        else
            echo "✗ 监控未运行（PID 文件存在但进程不存在）"
        fi
    else
        echo "✗ 监控未运行"
    fi
    
    echo ""
    echo "监控文件:"
    for file in "${TASK_FILES[@]}"; do
        local full_path="$PROJECT_DIR/$file"
        if [ -f "$full_path" ]; then
            local mtime=$(stat -c '%y' "$full_path" 2>/dev/null || stat -f '%Sm' "$full_path" 2>/dev/null)
            echo "  ✓ $file (最后修改: $mtime)"
        else
            echo "  ✗ $file (不存在)"
        fi
    done
    
    echo ""
    echo "通知方式: $NOTIFICATION_METHOD"
    echo "日志文件: $LOG_FILE"
    
    if [ -f "$STATE_FILE" ]; then
        echo ""
        echo "上次检查状态:"
        cat "$STATE_FILE"
    fi
}

# 主函数
main() {
    case "$1" in
        start)
            start_monitor ${2:-300}
            ;;
        stop)
            stop_monitor
            ;;
        check)
            check_updates
            ;;
        status)
            show_status
            ;;
        restart)
            stop_monitor
            sleep 2
            start_monitor ${2:-300}
            ;;
        *)
            echo "用法: $0 {start|stop|restart|check|status} [interval_seconds]"
            echo ""
            echo "命令:"
            echo "  start [interval]  - 启动监控（默认间隔300秒）"
            echo "  stop              - 停止监控"
            echo "  restart [interval]- 重启监控"
            echo "  check             - 手动检查一次"
            echo "  status            - 显示状态"
            echo ""
            echo "示例:"
            echo "  $0 start          # 启动监控，每5分钟检查一次"
            echo "  $0 start 60       # 启动监控，每1分钟检查一次"
            echo "  $0 check          # 立即检查一次"
            echo "  $0 status         # 查看状态"
            exit 1
            ;;
    esac
}

main "$@"
