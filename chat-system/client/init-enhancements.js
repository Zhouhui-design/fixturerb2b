/**
 * Live Chat 增强功能初始化脚本
 * 
 * 在 ChatApp 初始化后调用此脚本以启用所有增强功能
 */

(function() {
    'use strict';
    
    // 等待 ChatApp 初始化完成
    function initEnhancements() {
        if (!window.chatApp) {
            console.warn('[Enhancements] ChatApp not ready, retrying...');
            setTimeout(initEnhancements, 500);
            return;
        }
        
        console.log('[Enhancements] Initializing chat enhancements...');
        
        const chatApp = window.chatApp;
        
        // 1. 初始化"正在输入"提示
        try {
            chatApp.typingIndicator = new window.ChatEnhancements.TypingIndicator(chatApp);
            console.log('✅ Typing Indicator initialized');
        } catch (e) {
            console.error('❌ Failed to initialize Typing Indicator:', e);
        }
        
        // 2. 初始化消息已读回执
        try {
            chatApp.readReceipt = new window.ChatEnhancements.MessageReadReceipt(chatApp);
            console.log('✅ Message Read Receipt initialized');
        } catch (e) {
            console.error('❌ Failed to initialize Read Receipt:', e);
        }
        
        // 3. 初始化图片预览
        try {
            chatApp.imagePreview = new window.ChatEnhancements.ImagePreview();
            console.log('✅ Image Preview initialized');
        } catch (e) {
            console.error('❌ Failed to initialize Image Preview:', e);
        }
        
        // 4. 初始化表情符号选择器
        try {
            chatApp.emojiPicker = new window.ChatEnhancements.EmojiPicker(chatApp);
            console.log('✅ Emoji Picker initialized');
        } catch (e) {
            console.error('❌ Failed to initialize Emoji Picker:', e);
        }
        
        // 5. 初始化消息撤回功能
        try {
            chatApp.messageRecall = new window.ChatEnhancements.MessageRecall(chatApp);
            console.log('✅ Message Recall initialized');
        } catch (e) {
            console.error('❌ Failed to initialize Message Recall:', e);
        }
        
        // 6. 初始化消息分页加载
        try {
            chatApp.messagePagination = new window.ChatEnhancements.MessagePagination(chatApp);
            console.log('✅ Message Pagination initialized');
        } catch (e) {
            console.error('❌ Failed to initialize Message Pagination:', e);
        }
        
        console.log('[Enhancements] All enhancements initialized successfully! 🎉');
        
        // 添加全局访问方法（用于调试）
        window.chatEnhancements = {
            typingIndicator: chatApp.typingIndicator,
            readReceipt: chatApp.readReceipt,
            imagePreview: chatApp.imagePreview,
            emojiPicker: chatApp.emojiPicker,
            messageRecall: chatApp.messageRecall,
            messagePagination: chatApp.messagePagination
        };
    }
    
    // 页面加载完成后初始化
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initEnhancements);
    } else {
        initEnhancements();
    }
    
})();
