/**
 * 全局Toast通知工具
 * 替代alert()，提供更友好的用户体验
 */

class Toast {
    constructor() {
        this.container = null;
        this.init();
    }
    
    init() {
        // 创建Toast容器
        if (!document.getElementById('toast-container')) {
            const container = document.createElement('div');
            container.id = 'toast-container';
            container.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                z-index: 99999;
                display: flex;
                flex-direction: column;
                gap: 10px;
                max-width: 400px;
            `;
            document.body.appendChild(container);
            this.container = container;
        } else {
            this.container = document.getElementById('toast-container');
        }
    }
    
    /**
     * 显示成功提示
     */
    success(message, duration = 3000) {
        this.show(message, 'success', duration);
    }
    
    /**
     * 显示错误提示
     */
    error(message, duration = 5000) {
        this.show(message, 'error', duration);
    }
    
    /**
     * 显示警告提示
     */
    warning(message, duration = 4000) {
        this.show(message, 'warning', duration);
    }
    
    /**
     * 显示信息提示
     */
    info(message, duration = 3000) {
        this.show(message, 'info', duration);
    }
    
    /**
     * 显示加载提示（需要手动关闭）
     */
    loading(message) {
        return this.show(message, 'loading', 0);
    }
    
    /**
     * 关闭指定的Toast
     */
    close(toastId) {
        const toast = document.getElementById(toastId);
        if (toast) {
            toast.classList.add('toast-hide');
            setTimeout(() => toast.remove(), 300);
        }
    }
    
    /**
     * 关闭所有Toast
     */
    closeAll() {
        if (this.container) {
            this.container.innerHTML = '';
        }
    }
    
    /**
     * 内部方法：显示Toast
     */
    show(message, type = 'info', duration = 3000) {
        const toastId = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        
        const icons = {
            success: '✅',
            error: '❌',
            warning: '⚠️',
            info: 'ℹ️',
            loading: '⏳'
        };
        
        const colors = {
            success: '#10b981',
            error: '#ef4444',
            warning: '#f59e0b',
            info: '#3b82f6',
            loading: '#6b7280'
        };
        
        const toast = document.createElement('div');
        toast.id = toastId;
        toast.className = 'toast-notification';
        toast.style.cssText = `
            background: white;
            border-left: 4px solid ${colors[type]};
            border-radius: 8px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.15);
            padding: 16px 20px;
            display: flex;
            align-items: center;
            gap: 12px;
            animation: slideIn 0.3s ease-out;
            cursor: pointer;
            transition: all 0.3s ease;
        `;
        
        toast.innerHTML = `
            <span style="font-size: 20px;">${icons[type]}</span>
            <span style="flex: 1; color: #374151; font-size: 14px; line-height: 1.5;">${message}</span>
            ${type !== 'loading' ? '<span style="color: #9ca3af; font-size: 18px; cursor: pointer;" onclick="window.toast.close(\'' + toastId + '\')">×</span>' : ''}
        `;
        
        // 点击关闭
        toast.addEventListener('click', (e) => {
            if (e.target.tagName !== 'SPAN' || !e.target.onclick) {
                this.close(toastId);
            }
        });
        
        this.container.appendChild(toast);
        
        // 自动关闭（如果不是loading类型）
        if (duration > 0) {
            setTimeout(() => {
                this.close(toastId);
            }, duration);
        }
        
        return toastId;
    }
}

// 添加CSS动画
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .toast-hide {
        animation: slideOut 0.3s ease-out forwards;
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
    
    .toast-notification:hover {
        transform: translateX(-5px);
        box-shadow: 0 15px 30px rgba(0,0,0,0.2);
    }
    
    /* 移动端适配 */
    @media (max-width: 768px) {
        #toast-container {
            right: 10px;
            left: 10px;
            max-width: none;
        }
    }
`;
document.head.appendChild(style);

// 创建全局实例
window.toast = new Toast();

// 重写alert函数（可选，谨慎使用）
// window.alert = function(message) {
//     window.toast.info(message);
// };

console.log('✅ Toast通知系统已初始化');
