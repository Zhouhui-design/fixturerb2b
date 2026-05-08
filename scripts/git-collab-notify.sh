#!/bin/bash

###############################################################################
# Git-based 协作通知系统（推荐方案）
# 
# 原理：
# 1. 阿杰完成任务后 commit + push
# 2. Git hook 检测特定文件的变更
# 3. 自动发送通知给 Lingma
#
# 优势：
# - 利用现有 Git 工作流
# - 完整的版本历史
# - 无需额外服务
# - 可靠且简单
###############################################################################

PROJECT_DIR="/home/sardenesy/projects/fixturerb2b"
LOG_FILE="$PROJECT_DIR/logs/git-collab-notify.log"

mkdir -p "$PROJECT_DIR/logs"

log() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] $1" | tee -a "$LOG_FILE"
}

# 检查最近的 commits 中是否包含协作文档的更新
check_git_updates() {
    log "检查 Git commits..."
    
    # 获取最近10个 commits
    local recent_commits=$(git log --oneline -10 2>/dev/null)
    
    if [ -z "$recent_commits" ]; then
        log "错误: 无法获取 Git 日志"
        return 1
    fi
    
    # 检查是否包含任务文档的更新
    local collab_files=(
        "TASK_HANDOFF_TO_OPENCLAW.md"
        "GEO_SEO_TASKS.md"
        "LINGMA_TO_OPENCLAW"
    )
    
    local found_update=false
    local update_details=""
    
    for file in "${collab_files[@]}"; do
        # 检查该文件是否在最近的 commits 中被修改
        local commits_with_file=$(git log --oneline --all -- "$file" -5 2>/dev/null)
        
        if [ -n "$commits_with_file" ]; then
            # 检查是否是最近24小时内的更新
            local recent_update=$(git log --since="24 hours ago" --oneline -- "$file" 2>/dev/null)
            
            if [ -n "$recent_update" ]; then
                found_update=true
                update_details+="\n文件: $file\n"
                update_details+="更新记录:\n$recent_update\n"
                update_details+="---\n"
                
                log "检测到 $file 的更新"
            fi
        fi
    done
    
    if [ "$found_update" = true ]; then
        log "========================================="
        log "发现协作文档更新！"
        log "========================================="
        log -e "$update_details"
        
        # 生成详细报告
        generate_update_report "$update_details"
        
        return 0
    else
        log "最近24小时内无协作文档更新"
        return 1
    fi
}

# 生成更新报告
generate_update_report() {
    local details="$1"
    local timestamp=$(date '+%Y-%m-%d_%H-%M-%S')
    local report_file="$PROJECT_DIR/logs/update-report-$timestamp.md"
    
    cat > "$report_file" << EOF
# 协作文档更新报告

**时间**: $(date '+%Y-%m-%d %H:%M:%S')

## 更新概览

$details

## 最近的 Commits

\`\`\`
$(git log --oneline -10)
\`\`\`

## 操作建议

1. 查看更新的文档了解详细内容
2. 根据更新内容调整下一步工作计划
3. 在文档中标记任务完成状态

---
*此报告由自动化脚本生成*
EOF
    
    log "更新报告已保存: $report_file"
    
    # 这里可以添加通知发送逻辑
    # send_notification "$report_file"
}

# 手动触发检查
manual_check() {
    log "手动触发协作更新检查"
    check_git_updates
    
    if [ $? -eq 0 ]; then
        echo ""
        echo "✅ 发现更新！请查看日志了解详情"
        echo "日志位置: $LOG_FILE"
    else
        echo ""
        echo "ℹ️  暂无新更新"
    fi
}

# 设置 Git post-commit hook
setup_git_hook() {
    local hook_dir="$PROJECT_DIR/.git/hooks"
    local hook_file="$hook_dir/post-commit"
    
    log "设置 Git post-commit hook..."
    
    # 创建 hook 脚本
    cat > "$hook_file" << 'HOOK_EOF'
#!/bin/bash

# Git post-commit hook for collaboration notification
# 每次 commit 后自动检查是否更新了协作文档

PROJECT_DIR="$(git rev-parse --show-toplevel)"
LOG_FILE="$PROJECT_DIR/logs/git-hook-notify.log"

mkdir -p "$PROJECT_DIR/logs"

# 获取本次 commit 修改的文件
changed_files=$(git diff-tree --no-commit-id --name-only -r HEAD)

# 检查是否包含协作文档
collab_pattern="(TASK_HANDOFF_TO_OPENCLAW|GEO_SEO_TASKS|LINGMA_TO_OPENCLAW)"

if echo "$changed_files" | grep -qE "$collab_pattern"; then
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] 检测到协作文档更新" >> "$LOG_FILE"
    echo "修改的文件:" >> "$LOG_FILE"
    echo "$changed_files" >> "$LOG_FILE"
    echo "---" >> "$LOG_FILE"
    
    # 这里可以触发外部通知
    # curl -X POST "your-webhook-url" -d "{\"files\": \"$changed_files\"}"
fi
HOOK_EOF
    
    chmod +x "$hook_file"
    log "Git hook 已设置: $hook_file"
}

# 显示帮助
show_help() {
    echo "Git-based 协作通知系统"
    echo ""
    echo "用法: $0 {check|setup-hook|help}"
    echo ""
    echo "命令:"
    echo "  check       - 手动检查最近的更新"
    echo "  setup-hook  - 设置 Git post-commit hook"
    echo "  help        - 显示帮助信息"
    echo ""
    echo "工作流程:"
    echo "  1. 阿杰完成任务后 commit + push"
    echo "  2. Git hook 自动检测协作文档变更"
    echo "  3. 生成更新报告并发送通知"
    echo "  4. Lingma 收到通知后处理"
    echo ""
    echo "示例:"
    echo "  $0 check          # 检查更新"
    echo "  $0 setup-hook     # 设置 Git hook"
}

# 主函数
main() {
    case "$1" in
        check)
            manual_check
            ;;
        setup-hook)
            setup_git_hook
            ;;
        help|"")
            show_help
            ;;
        *)
            echo "未知命令: $1"
            show_help
            exit 1
            ;;
    esac
}

main "$@"
