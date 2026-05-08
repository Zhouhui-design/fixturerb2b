/**
 * Live Chat 系统功能增强补丁 v2.0
 * 
 * 新增功能:
 * 1. "正在输入"提示
 * 2. 消息已读回执
 * 3. 图片预览功能
 * 4. 表情符号选择器
 * 5. 消息撤回（2分钟内）
 * 6. 性能优化（分页加载、虚拟滚动）
 */

// ==================== 1. "正在输入"提示 ====================

class TypingIndicator {
    constructor(chatApp) {
        this.chatApp = chatApp;
        this.typingTimeout = null;
        this.isTyping = false;
        this.remoteTypingUsers = new Map(); // 存储远程用户的输入状态
        this.init();
    }
    
    init() {
        // 监听输入框事件
        const textarea = document.getElementById('message-input');
        if (textarea) {
            textarea.addEventListener('input', () => this.handleTyping());
            textarea.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    this.stopTyping();
                }
            });
        }
        
        // 监听 Socket 事件
        if (this.chatApp.socket) {
            this.chatApp.socket.on('user_typing', (data) => {
                this.showRemoteTyping(data.userId, data.username);
            });
            
            this.chatApp.socket.on('user_stop_typing', (data) => {
                this.hideRemoteTyping(data.userId);
            });
        }
        
        this.log('正在输入指示器初始化完成');
    }
    
    handleTyping() {
        if (!this.isTyping && this.chatApp.currentChat) {
            this.isTyping = true;
            this.emitTypingEvent();
        }
        
        // 清除之前的超时
        if (this.typingTimeout) {
            clearTimeout(this.typingTimeout);
        }
        
        // 3秒后停止输入状态
        this.typingTimeout = setTimeout(() => {
            this.stopTyping();
        }, 3000);
    }
    
    stopTyping() {
        if (this.isTyping) {
            this.isTyping = false;
            this.emitStopTypingEvent();
        }
        
        if (this.typingTimeout) {
            clearTimeout(this.typingTimeout);
            this.typingTimeout = null;
        }
    }
    
    emitTypingEvent() {
        if (this.chatApp.socket && this.chatApp.currentChat) {
            this.chatApp.socket.emit('typing_start', {
                to: this.chatApp.currentChat,
                username: this.chatApp.currentUser.username
            });
        }
    }
    
    emitStopTypingEvent() {
        if (this.chatApp.socket && this.chatApp.currentChat) {
            this.chatApp.socket.emit('typing_stop', {
                to: this.chatApp.currentChat,
                username: this.chatApp.currentUser.username
            });
        }
    }
    
    showRemoteTyping(userId, username) {
        this.remoteTypingUsers.set(userId, { username, timestamp: Date.now() });
        this.updateTypingDisplay();
        
        // 5秒后自动隐藏
        setTimeout(() => {
            this.hideRemoteTyping(userId);
        }, 5000);
    }
    
    hideRemoteTyping(userId) {
        this.remoteTypingUsers.delete(userId);
        this.updateTypingDisplay();
    }
    
    updateTypingDisplay() {
        const typingIndicator = document.getElementById('typing-indicator');
        if (!typingIndicator) return;
        
        if (this.remoteTypingUsers.size > 0) {
            const users = Array.from(this.remoteTypingUsers.values());
            const usernames = users.map(u => u.username).join(', ');
            
            typingIndicator.innerHTML = `
                <div class="typing-dots">
                    <span class="typing-dot"></span>
                    <span class="typing-dot"></span>
                    <span class="typing-dot"></span>
                </div>
                <span class="typing-text">${usernames} 正在输入...</span>
            `;
            typingIndicator.classList.add('show');
        } else {
            typingIndicator.classList.remove('show');
        }
    }
    
    log(message) {
        console.log(`[TypingIndicator] ${message}`);
    }
}

// ==================== 2. 消息已读回执 ====================

class MessageReadReceipt {
    constructor(chatApp) {
        this.chatApp = chatApp;
        this.readMessages = new Set(); // 本地已读消息ID
        this.init();
    }
    
    init() {
        // 监听 Socket 事件
        if (this.chatApp.socket) {
            // 接收已读通知
            this.chatApp.socket.on('message_read', (data) => {
                this.handleReadReceipt(data.messageId, data.readerId);
            });
            
            // 请求已读状态
            this.chatApp.socket.on('request_read_status', (data) => {
                this.sendReadReceipt(data.messageIds);
            });
        }
        
        this.log('消息已读回执初始化完成');
    }
    
    markAsRead(messageId) {
        if (this.readMessages.has(messageId)) return;
        
        this.readMessages.add(messageId);
        
        // 发送已读通知
        if (this.chatApp.socket && this.chatApp.currentChat) {
            this.chatApp.socket.emit('mark_read', {
                messageId: messageId,
                to: this.chatApp.currentChat
            });
        }
        
        // 更新UI
        this.updateMessageStatus(messageId, 'read');
    }
    
    sendReadReceipt(messageIds) {
        messageIds.forEach(id => {
            this.markAsRead(id);
        });
    }
    
    handleReadReceipt(messageId, readerId) {
        this.updateMessageStatus(messageId, 'read');
    }
    
    updateMessageStatus(messageId, status) {
        const messageElement = document.querySelector(`[data-message-id="${messageId}"]`);
        if (!messageElement) return;
        
        const statusElement = messageElement.querySelector('.message-status');
        if (statusElement) {
            if (status === 'read') {
                statusElement.innerHTML = '<span class="read-indicator">✓✓</span>';
            } else if (status === 'delivered') {
                statusElement.innerHTML = '<span>✓</span>';
            }
        }
    }
    
    log(message) {
        console.log(`[MessageReadReceipt] ${message}`);
    }
}

// ==================== 3. 图片预览功能 ====================

class ImagePreview {
    constructor() {
        this.init();
    }
    
    init() {
        // 监听消息容器中的图片点击
        document.addEventListener('click', (e) => {
            const img = e.target.closest('.message-image');
            if (img) {
                this.showPreview(img.src);
            }
        });
        
        this.log('图片预览初始化完成');
    }
    
    showPreview(imageUrl) {
        // 创建模态框
        const modal = document.createElement('div');
        modal.className = 'image-modal';
        modal.innerHTML = `
            <div class="image-modal-close">&times;</div>
            <img src="${imageUrl}" alt="Preview" />
        `;
        
        // 添加到页面
        document.body.appendChild(modal);
        
        // 关闭事件
        const closeBtn = modal.querySelector('.image-modal-close');
        closeBtn.addEventListener('click', () => {
            this.closePreview(modal);
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.closePreview(modal);
            }
        });
        
        // ESC 键关闭
        const escHandler = (e) => {
            if (e.key === 'Escape') {
                this.closePreview(modal);
                document.removeEventListener('keydown', escHandler);
            }
        };
        document.addEventListener('keydown', escHandler);
    }
    
    closePreview(modal) {
        modal.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
    
    log(message) {
        console.log(`[ImagePreview] ${message}`);
    }
}

// ==================== 4. 表情符号选择器 ====================

class EmojiPicker {
    constructor(chatApp) {
        this.chatApp = chatApp;
        this.isOpen = false;
        this.emojis = [
            '😀', '😃', '😄', '😁', '😆', '😅', '🤣', '😂',
            '🙂', '🙃', '😉', '😊', '😇', '🥰', '😍', '🤩',
            '😘', '😗', '😚', '😙', '😋', '😛', '😜', '🤪',
            '😝', '🤑', '🤗', '🤭', '🤫', '🤔', '🤐', '🤨',
            '😐', '😑', '😶', '😏', '😒', '🙄', '😬', '🤥',
            '😌', '😔', '😪', '🤤', '😴', '😷', '🤒', '🤕',
            '👍', '👎', '👏', '🙌', '🤝', '❤️', '💔', '💯',
            '✨', '🎉', '🎊', '🔥', '⭐', '💫', '💥', '❗'
        ];
        this.init();
    }
    
    init() {
        // 创建表情选择器
        this.createPicker();
        
        // 绑定按钮事件
        const emojiBtn = document.getElementById('emoji-btn');
        if (emojiBtn) {
            emojiBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggle();
            });
        }
        
        // 点击外部关闭
        document.addEventListener('click', () => {
            if (this.isOpen) {
                this.close();
            }
        });
        
        this.log('表情符号选择器初始化完成');
    }
    
    createPicker() {
        const picker = document.createElement('div');
        picker.id = 'emoji-picker';
        picker.className = 'emoji-picker';
        
        picker.innerHTML = this.emojis.map(emoji => 
            `<button class="emoji-btn" data-emoji="${emoji}">${emoji}</button>`
        ).join('');
        
        // 插入到聊天区域
        const chatArea = document.querySelector('.chat-area');
        if (chatArea) {
            chatArea.appendChild(picker);
        }
        
        // 绑定表情点击事件
        picker.addEventListener('click', (e) => {
            const btn = e.target.closest('.emoji-btn');
            if (btn) {
                this.insertEmoji(btn.dataset.emoji);
            }
        });
    }
    
    toggle() {
        if (this.isOpen) {
            this.close();
        } else {
            this.open();
        }
    }
    
    open() {
        const picker = document.getElementById('emoji-picker');
        if (picker) {
            picker.classList.add('show');
            this.isOpen = true;
        }
    }
    
    close() {
        const picker = document.getElementById('emoji-picker');
        if (picker) {
            picker.classList.remove('show');
            this.isOpen = false;
        }
    }
    
    insertEmoji(emoji) {
        const textarea = document.getElementById('message-input');
        if (textarea) {
            const start = textarea.selectionStart;
            const end = textarea.selectionEnd;
            const text = textarea.value;
            
            textarea.value = text.substring(0, start) + emoji + text.substring(end);
            textarea.selectionStart = textarea.selectionEnd = start + emoji.length;
            textarea.focus();
        }
        
        this.close();
    }
    
    log(message) {
        console.log(`[EmojiPicker] ${message}`);
    }
}

// ==================== 5. 消息撤回功能 ====================

class MessageRecall {
    constructor(chatApp) {
        this.chatApp = chatApp;
        this.RECALL_TIME_LIMIT = 2 * 60 * 1000; // 2分钟
        this.init();
    }
    
    init() {
        // 为发送的消息添加右键菜单
        document.addEventListener('contextmenu', (e) => {
            const message = e.target.closest('.message.sent');
            if (message) {
                e.preventDefault();
                this.showRecallMenu(message, e.clientX, e.clientY);
            }
        });
        
        // 监听 Socket 事件
        if (this.chatApp.socket) {
            this.chatApp.socket.on('message_recalled', (data) => {
                this.handleRecall(data.messageId);
            });
        }
        
        this.log('消息撤回功能初始化完成');
    }
    
    showRecallMenu(messageElement, x, y) {
        const messageId = messageElement.dataset.messageId;
        const timestamp = parseInt(messageElement.dataset.timestamp);
        const now = Date.now();
        
        // 检查是否在2分钟内
        if (now - timestamp > this.RECALL_TIME_LIMIT) {
            alert('消息已超过2分钟，无法撤回');
            return;
        }
        
        // 创建菜单
        const menu = document.createElement('div');
        menu.className = 'context-menu';
        menu.style.position = 'fixed';
        menu.style.left = x + 'px';
        menu.style.top = y + 'px';
        menu.style.background = 'white';
        menu.style.borderRadius = '8px';
        menu.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
        menu.style.padding = '8px 0';
        menu.style.zIndex = '10000';
        
        menu.innerHTML = `
            <div class="menu-item" style="padding: 8px 16px; cursor: pointer; hover: background: #f0f0f0;">
                撤回消息
            </div>
        `;
        
        document.body.appendChild(menu);
        
        // 点击撤回
        menu.querySelector('.menu-item').addEventListener('click', () => {
            this.recallMessage(messageId);
            menu.remove();
        });
        
        // 点击外部关闭
        setTimeout(() => {
            document.addEventListener('click', () => menu.remove(), { once: true });
        }, 100);
    }
    
    recallMessage(messageId) {
        if (this.chatApp.socket) {
            this.chatApp.socket.emit('recall_message', {
                messageId: messageId,
                to: this.chatApp.currentChat
            });
        }
    }
    
    handleRecall(messageId) {
        const messageElement = document.querySelector(`[data-message-id="${messageId}"]`);
        if (messageElement) {
            messageElement.innerHTML = '<em style="color: #999;">此消息已撤回</em>';
            messageElement.classList.add('recalled');
        }
    }
    
    log(message) {
        console.log(`[MessageRecall] ${message}`);
    }
}

// ==================== 6. 性能优化 - 消息分页加载 ====================

class MessagePagination {
    constructor(chatApp) {
        this.chatApp = chatApp;
        this.currentPage = 1;
        this.pageSize = 50;
        this.hasMore = true;
        this.isLoading = false;
        this.init();
    }
    
    init() {
        // 监听滚动事件
        const container = document.getElementById('messages-container');
        if (container) {
            container.addEventListener('scroll', () => {
                if (container.scrollTop === 0 && this.hasMore && !this.isLoading) {
                    this.loadMoreMessages();
                }
            });
        }
        
        this.log('消息分页加载初始化完成');
    }
    
    async loadMoreMessages() {
        if (this.isLoading || !this.hasMore) return;
        
        this.isLoading = true;
        this.showLoadingIndicator();
        
        try {
            const response = await fetch(`/api/messages/history?userId=${this.chatApp.currentChat}&page=${this.currentPage}&limit=${this.pageSize}`);
            const data = await response.json();
            
            if (data.messages && data.messages.length > 0) {
                this.prependMessages(data.messages);
                this.currentPage++;
            } else {
                this.hasMore = false;
            }
        } catch (error) {
            console.error('Load more messages error:', error);
        } finally {
            this.isLoading = false;
            this.hideLoadingIndicator();
        }
    }
    
    prependMessages(messages) {
        const container = document.getElementById('messages-container');
        if (!container) return;
        
        const scrollTop = container.scrollHeight;
        
        messages.reverse().forEach(msg => {
            const element = this.createMessageElement(msg);
            container.insertBefore(element, container.firstChild);
        });
        
        // 保持滚动位置
        const newScrollTop = container.scrollHeight - scrollTop;
        container.scrollTop = newScrollTop;
    }
    
    createMessageElement(msg) {
        // 复用现有的消息创建逻辑
        return this.chatApp.displayMessage(msg, msg.from === this.chatApp.currentUser.userId ? 'sent' : 'received', false);
    }
    
    showLoadingIndicator() {
        const container = document.getElementById('messages-container');
        if (container) {
            const indicator = document.createElement('div');
            indicator.id = 'loading-indicator';
            indicator.innerHTML = '<div class="loading-spinner"></div>';
            indicator.style.textAlign = 'center';
            indicator.style.padding = '10px';
            container.insertBefore(indicator, container.firstChild);
        }
    }
    
    hideLoadingIndicator() {
        const indicator = document.getElementById('loading-indicator');
        if (indicator) {
            indicator.remove();
        }
    }
    
    reset() {
        this.currentPage = 1;
        this.hasMore = true;
        this.isLoading = false;
    }
    
    log(message) {
        console.log(`[MessagePagination] ${message}`);
    }
}

// ==================== 导出所有增强类 ====================

window.ChatEnhancements = {
    TypingIndicator,
    MessageReadReceipt,
    ImagePreview,
    EmojiPicker,
    MessageRecall,
    MessagePagination
};

console.log('✅ Live Chat 功能增强补丁已加载');
