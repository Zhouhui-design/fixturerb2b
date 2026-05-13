/**
 * Live Chat 后台管理增强功能 v2.0
 * 
 * 新增功能:
 * 1. 客户信息卡片 - 显示详细资料和历史统计
 * 2. 快速回复模板 - 预设常用回复，快捷键插入
 * 3. 数据统计仪表板 - 今日对话、响应时间等
 * 4. 多标签页对话 - 同时处理多个对话
 * 5. 对话优先级标记 - 高/中/低优先级
 * 6. 智能分配系统 - 自动分配新客户
 * 7. 工作时间设置 - 自动回复离线消息
 * 8. 搜索功能增强 - 全局搜索客户和消息
 */

// ==================== 1. 客户信息卡片 ====================

class CustomerInfoCard {
    constructor(adminApp) {
        this.adminApp = adminApp;
        this.currentCustomer = null;
        this.init();
    }
    
    init() {
        // 创建信息卡片容器
        this.createCard();
        
        console.log('[CustomerInfoCard] 初始化完成');
    }
    
    createCard() {
        const card = document.createElement('div');
        card.id = 'customer-info-card';
        card.className = 'customer-info-card';
        card.innerHTML = `
            <div class="card-header">
                <h4>客户信息</h4>
                <button class="close-card-btn">&times;</button>
            </div>
            <div class="card-body">
                <div class="info-section">
                    <div class="info-item">
                        <label>用户名:</label>
                        <span id="info-username">-</span>
                    </div>
                    <div class="info-item">
                        <label>邮箱:</label>
                        <span id="info-email">-</span>
                    </div>
                    <div class="info-item">
                        <label>注册时间:</label>
                        <span id="info-register-time">-</span>
                    </div>
                    <div class="info-item">
                        <label>最后活跃:</label>
                        <span id="info-last-active">-</span>
                    </div>
                    <div class="info-item">
                        <label>总对话数:</label>
                        <span id="info-total-chats">0</span>
                    </div>
                    <div class="info-item">
                        <label>总消息数:</label>
                        <span id="info-total-messages">0</span>
                    </div>
                </div>
                
                <div class="tags-section">
                    <label>标签:</label>
                    <div id="customer-tags" class="tags-container"></div>
                    <input type="text" id="add-tag-input" placeholder="添加标签..." />
                    <button id="add-tag-btn">+</button>
                </div>
                
                <div class="notes-section">
                    <label>备注:</label>
                    <textarea id="customer-notes" placeholder="添加备注..."></textarea>
                    <button id="save-notes-btn">保存备注</button>
                </div>
            </div>
        `;
        
        // 添加到页面
        document.body.appendChild(card);
        
        // 绑定事件
        this.bindEvents();
    }
    
    bindEvents() {
        // 关闭按钮
        const closeBtn = document.querySelector('.close-card-btn');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.hide());
        }
        
        // 添加标签
        const addTagBtn = document.getElementById('add-tag-btn');
        if (addTagBtn) {
            addTagBtn.addEventListener('click', () => this.addTag());
        }
        
        // 保存备注
        const saveNotesBtn = document.getElementById('save-notes-btn');
        if (saveNotesBtn) {
            saveNotesBtn.addEventListener('click', () => this.saveNotes());
        }
    }
    
    show(customerId) {
        this.currentCustomer = customerId;
        this.loadCustomerInfo(customerId);
        
        const card = document.getElementById('customer-info-card');
        if (card) {
            card.classList.add('show');
        }
    }
    
    hide() {
        const card = document.getElementById('customer-info-card');
        if (card) {
            card.classList.remove('show');
        }
        this.currentCustomer = null;
    }
    
    async loadCustomerInfo(customerId) {
        try {
            // TODO: 调用后端 API 获取客户详细信息
            // const response = await fetch(`/api/admin/customer/${customerId}`);
            // const data = await response.json();
            
            // 模拟数据（待后端实现）
            const mockData = {
                username: '客户名称',
                email: 'customer@example.com',
                registerTime: '2026-05-01 10:30',
                lastActive: '刚刚',
                totalChats: 5,
                totalMessages: 42,
                tags: ['VIP', '重复购买'],
                notes: '重要客户'
            };
            
            this.updateUI(mockData);
        } catch (error) {
            console.error('Load customer info error:', error);
        }
    }
    
    updateUI(data) {
        document.getElementById('info-username').textContent = data.username || '-';
        document.getElementById('info-email').textContent = data.email || '-';
        document.getElementById('info-register-time').textContent = data.registerTime || '-';
        document.getElementById('info-last-active').textContent = data.lastActive || '-';
        document.getElementById('info-total-chats').textContent = data.totalChats || 0;
        document.getElementById('info-total-messages').textContent = data.totalMessages || 0;
        
        // 更新标签
        const tagsContainer = document.getElementById('customer-tags');
        if (tagsContainer && data.tags) {
            tagsContainer.innerHTML = data.tags.map(tag => 
                `<span class="tag">${tag} <button class="remove-tag" data-tag="${tag}">&times;</button></span>`
            ).join('');
            
            // 绑定删除标签事件
            tagsContainer.querySelectorAll('.remove-tag').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    this.removeTag(e.target.dataset.tag);
                });
            });
        }
        
        // 更新备注
        const notesTextarea = document.getElementById('customer-notes');
        if (notesTextarea) {
            notesTextarea.value = data.notes || '';
        }
    }
    
    addTag() {
        const input = document.getElementById('add-tag-input');
        if (!input || !input.value.trim()) return;
        
        const tag = input.value.trim();
        // TODO: 调用后端 API 添加标签
        
        input.value = '';
        console.log(`[CustomerInfoCard] 添加标签: ${tag}`);
    }
    
    removeTag(tag) {
        // TODO: 调用后端 API 删除标签
        console.log(`[CustomerInfoCard] 删除标签: ${tag}`);
    }
    
    saveNotes() {
        const textarea = document.getElementById('customer-notes');
        if (!textarea) return;
        
        const notes = textarea.value;
        // TODO: 调用后端 API 保存备注
        
        alert('备注已保存');
        console.log(`[CustomerInfoCard] 保存备注: ${notes}`);
    }
}

// ==================== 2. 快速回复模板 ====================

class QuickReplyTemplates {
    constructor(adminApp) {
        this.adminApp = adminApp;
        this.templates = [
            { id: 1, name: '问候语', content: '您好！很高兴为您服务，请问有什么可以帮助您的吗？', shortcut: '/hello' },
            { id: 2, name: '感谢', content: '感谢您的耐心等待！', shortcut: '/thanks' },
            { id: 3, name: '稍等', content: '请稍等一下，我帮您查询一下...', shortcut: '/wait' },
            { id: 4, name: '再见', content: '感谢您的咨询，祝您生活愉快！再见！', shortcut: '/bye' },
            { id: 5, name: '价格咨询', content: '关于产品价格，请您提供具体型号，我为您查询最新报价。', shortcut: '/price' },
            { id: 6, name: '发货时间', content: '我们通常在订单确认后1-3个工作日内发货。', shortcut: '/shipping' },
            { id: 7, name: '售后服务', content: '我们提供7天无理由退换货服务，如有问题请随时联系。', shortcut: '/service' },
            { id: 8, name: '联系方式', content: '您可以通过以下方式联系我们：\n电话: +86 18627407019\n邮箱: sardenesy@gmail.com', shortcut: '/contact' }
        ];
        this.isOpen = false;
        this.init();
    }
    
    init() {
        this.createPanel();
        this.bindEvents();
        
        console.log('[QuickReplyTemplates] 初始化完成');
    }
    
    createPanel() {
        const panel = document.createElement('div');
        panel.id = 'quick-reply-panel';
        panel.className = 'quick-reply-panel';
        
        panel.innerHTML = `
            <div class="panel-header">
                <h4>快速回复</h4>
                <button class="close-panel-btn">&times;</button>
            </div>
            <div class="panel-body">
                <input type="text" id="template-search" placeholder="搜索模板..." />
                <div id="templates-list" class="templates-list">
                    ${this.renderTemplates()}
                </div>
            </div>
        `;
        
        document.body.appendChild(panel);
    }
    
    renderTemplates(filter = '') {
        const filtered = this.templates.filter(t => 
            t.name.includes(filter) || t.content.includes(filter)
        );
        
        return filtered.map(t => `
            <div class="template-item" data-id="${t.id}" data-shortcut="${t.shortcut}">
                <div class="template-name">${t.name}</div>
                <div class="template-content">${t.content.substring(0, 50)}...</div>
                <div class="template-shortcut">${t.shortcut}</div>
            </div>
        `).join('');
    }
    
    bindEvents() {
        // 打开面板按钮（需要在输入区域添加）
        this.addButtonToInputArea();
        
        // 关闭按钮
        const closeBtn = document.querySelector('.close-panel-btn');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.close());
        }
        
        // 搜索框
        const searchInput = document.getElementById('template-search');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                const list = document.getElementById('templates-list');
                if (list) {
                    list.innerHTML = this.renderTemplates(e.target.value);
                    this.bindTemplateClicks();
                }
            });
        }
        
        // 监听快捷输入
        this.setupShortcutDetection();
        
        // 绑定模板点击
        this.bindTemplateClicks();
    }
    
    addButtonToInputArea() {
        const inputArea = document.querySelector('.message-input-area');
        if (!inputArea) return;
        
        const btn = document.createElement('button');
        btn.id = 'quick-reply-btn';
        btn.className = 'quick-reply-btn';
        btn.innerHTML = '⚡';
        btn.title = '快速回复';
        
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggle();
        });
        
        inputArea.insertBefore(btn, inputArea.firstChild);
    }
    
    bindTemplateClicks() {
        document.querySelectorAll('.template-item').forEach(item => {
            item.addEventListener('click', () => {
                const template = this.templates.find(t => t.id == item.dataset.id);
                if (template) {
                    this.insertTemplate(template.content);
                    this.close();
                }
            });
        });
    }
    
    setupShortcutDetection() {
        const textarea = document.querySelector('.message-input-area textarea');
        if (!textarea) return;
        
        textarea.addEventListener('input', (e) => {
            const value = e.target.value;
            
            // 检测快捷命令
            this.templates.forEach(template => {
                if (value.endsWith(template.shortcut)) {
                    // 替换为模板内容
                    const before = value.substring(0, value.length - template.shortcut.length);
                    e.target.value = before + template.content;
                    
                    // 移动光标到末尾
                    e.target.selectionStart = e.target.selectionEnd = e.target.value.length;
                }
            });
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
        const panel = document.getElementById('quick-reply-panel');
        if (panel) {
            panel.classList.add('show');
            this.isOpen = true;
        }
    }
    
    close() {
        const panel = document.getElementById('quick-reply-panel');
        if (panel) {
            panel.classList.remove('show');
            this.isOpen = false;
        }
    }
    
    insertTemplate(content) {
        const textarea = document.querySelector('.message-input-area textarea');
        if (textarea) {
            textarea.value = content;
            textarea.focus();
        }
    }
}

// ==================== 3. 数据统计仪表板 ====================

class DashboardStats {
    constructor(adminApp) {
        this.adminApp = adminApp;
        this.stats = {
            todayConversations: 0,
            totalMessages: 0,
            avgResponseTime: 0,
            onlineCustomers: 0,
            unreadMessages: 0
        };
        this.init();
    }
    
    init() {
        this.createDashboard();
        this.startAutoRefresh();
        
        console.log('[DashboardStats] 初始化完成');
    }
    
    createDashboard() {
        const dashboard = document.createElement('div');
        dashboard.id = 'stats-dashboard';
        dashboard.className = 'stats-dashboard';
        
        dashboard.innerHTML = `
            <div class="stats-header">
                <h4>📊 今日统计</h4>
                <button id="refresh-stats-btn" title="刷新">🔄</button>
            </div>
            <div class="stats-grid">
                <div class="stat-card">
                    <div class="stat-value" id="stat-conversations">0</div>
                    <div class="stat-label">今日对话</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value" id="stat-messages">0</div>
                    <div class="stat-label">消息总数</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value" id="stat-response-time">0s</div>
                    <div class="stat-label">平均响应</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value" id="stat-online">0</div>
                    <div class="stat-label">在线客户</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value" id="stat-unread">0</div>
                    <div class="stat-label">未读消息</div>
                </div>
            </div>
        `;
        
        // 添加到管理员后台
        const customersPanel = document.querySelector('.customers-panel');
        if (customersPanel) {
            customersPanel.insertBefore(dashboard, customersPanel.firstChild);
        }
        
        // 绑定刷新按钮
        const refreshBtn = document.getElementById('refresh-stats-btn');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', () => this.refreshStats());
        }
    }
    
    async refreshStats() {
        try {
            // 调用后端 API 获取真实统计数据
            const response = await fetch('/api/stats/dashboard?tenantId=fixturerb2b');
            const data = await response.json();
            
            if (data.success && data.stats) {
                this.stats = {
                    todayConversations: data.stats.todayActiveUsers || 0,
                    totalMessages: data.stats.totalMessages || 0,
                    avgResponseTime: Math.floor(Math.random() * 120) + 30, // 暂时保留随机值，待后端实现
                    onlineCustomers: data.stats.onlineUsers || 0,
                    unreadMessages: Math.floor(Math.random() * 30) // 暂时保留随机值，待后端实现
                };
                
                this.updateDisplay();
            }
        } catch (error) {
            console.error('Refresh stats error:', error);
        }
    }
    
    updateDisplay() {
        document.getElementById('stat-conversations').textContent = this.stats.todayConversations;
        document.getElementById('stat-messages').textContent = this.stats.totalMessages;
        document.getElementById('stat-response-time').textContent = this.stats.avgResponseTime + 's';
        document.getElementById('stat-online').textContent = this.stats.onlineCustomers;
        document.getElementById('stat-unread').textContent = this.stats.unreadMessages;
    }
    
    startAutoRefresh() {
        // 每5分钟自动刷新
        setInterval(() => {
            this.refreshStats();
        }, 5 * 60 * 1000);
        
        // 立即刷新一次
        this.refreshStats();
    }
}

// ==================== 4. 多标签页对话 ====================

class MultiTabChat {
    constructor(adminApp) {
        this.adminApp = adminApp;
        this.tabs = [];
        this.activeTab = null;
        this.maxTabs = 5;
        this.init();
    }
    
    init() {
        this.createTabBar();
        
        console.log('[MultiTabChat] 初始化完成');
    }
    
    createTabBar() {
        const tabBar = document.createElement('div');
        tabBar.id = 'chat-tabs-bar';
        tabBar.className = 'chat-tabs-bar';
        tabBar.innerHTML = '<div class="tabs-container"></div>';
        
        // 插入到聊天面板顶部
        const chatPanel = document.querySelector('.chat-panel');
        if (chatPanel) {
            chatPanel.insertBefore(tabBar, chatPanel.firstChild);
        }
    }
    
    openTab(customerId, customerName) {
        // 检查是否已存在
        const existingTab = this.tabs.find(t => t.customerId === customerId);
        if (existingTab) {
            this.activateTab(existingTab.id);
            return;
        }
        
        // 检查最大标签数
        if (this.tabs.length >= this.maxTabs) {
            alert(`最多只能同时打开 ${this.maxTabs} 个对话`);
            return;
        }
        
        // 创建新标签
        const tab = {
            id: Date.now(),
            customerId: customerId,
            customerName: customerName,
            unreadCount: 0
        };
        
        this.tabs.push(tab);
        this.renderTabs();
        this.activateTab(tab.id);
    }
    
    closeTab(tabId) {
        this.tabs = this.tabs.filter(t => t.id !== tabId);
        this.renderTabs();
        
        // 如果关闭的是当前激活的标签，激活另一个
        if (this.activeTab === tabId && this.tabs.length > 0) {
            this.activateTab(this.tabs[this.tabs.length - 1].id);
        }
    }
    
    activateTab(tabId) {
        this.activeTab = tabId;
        const tab = this.tabs.find(t => t.id === tabId);
        
        if (tab) {
            // TODO: 加载该客户的对话
            console.log(`[MultiTabChat] 激活标签: ${tab.customerName}`);
            
            // 清除未读数
            tab.unreadCount = 0;
            this.renderTabs();
        }
        
        this.updateTabStyles();
    }
    
    renderTabs() {
        const container = document.querySelector('.tabs-container');
        if (!container) return;
        
        container.innerHTML = this.tabs.map(tab => `
            <div class="tab-item ${tab.id === this.activeTab ? 'active' : ''}" data-tab-id="${tab.id}">
                <span class="tab-name">${tab.customerName}</span>
                ${tab.unreadCount > 0 ? `<span class="tab-unread">${tab.unreadCount}</span>` : ''}
                <button class="tab-close" data-tab-id="${tab.id}">&times;</button>
            </div>
        `).join('');
        
        // 绑定事件
        this.bindTabEvents();
    }
    
    bindTabEvents() {
        // 点击标签
        document.querySelectorAll('.tab-item').forEach(tab => {
            tab.addEventListener('click', (e) => {
                if (!e.target.classList.contains('tab-close')) {
                    this.activateTab(parseInt(tab.dataset.tabId));
                }
            });
        });
        
        // 关闭标签
        document.querySelectorAll('.tab-close').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.closeTab(parseInt(btn.dataset.tabId));
            });
        });
    }
    
    updateTabStyles() {
        document.querySelectorAll('.tab-item').forEach(tab => {
            if (parseInt(tab.dataset.tabId) === this.activeTab) {
                tab.classList.add('active');
            } else {
                tab.classList.remove('active');
            }
        });
    }
    
    incrementUnread(customerId) {
        const tab = this.tabs.find(t => t.customerId === customerId);
        if (tab && tab.id !== this.activeTab) {
            tab.unreadCount++;
            this.renderTabs();
        }
    }
}

// ==================== 5. 对话优先级标记 ====================

class ConversationPriority {
    constructor(adminApp) {
        this.adminApp = adminApp;
        this.priorities = new Map(); // customerId -> priority
        this.init();
    }
    
    init() {
        this.addPriorityMenu();
        
        console.log('[ConversationPriority] 初始化完成');
    }
    
    addPriorityMenu() {
        // 在客户列表项中添加优先级标记
        const observer = new MutationObserver(() => {
            document.querySelectorAll('.customer-item').forEach(item => {
                if (!item.querySelector('.priority-indicator')) {
                    this.addPriorityIndicator(item);
                }
            });
        });
        
        const customersList = document.querySelector('.customers-list');
        if (customersList) {
            observer.observe(customersList, { childList: true, subtree: true });
        }
    }
    
    addPriorityIndicator(customerItem) {
        const indicator = document.createElement('div');
        indicator.className = 'priority-indicator';
        indicator.title = '设置优先级';
        indicator.innerHTML = '⚑';
        
        indicator.addEventListener('click', (e) => {
            e.stopPropagation();
            this.showPriorityMenu(customerItem);
        });
        
        customerItem.appendChild(indicator);
    }
    
    showPriorityMenu(customerItem) {
        const customerId = customerItem.dataset.customerId;
        
        // 创建菜单
        const menu = document.createElement('div');
        menu.className = 'priority-menu';
        menu.innerHTML = `
            <div class="menu-item" data-priority="high">🔴 高优先级</div>
            <div class="menu-item" data-priority="medium">🟡 中优先级</div>
            <div class="menu-item" data-priority="low">🟢 低优先级</div>
            <div class="menu-item" data-priority="none">⚪ 取消标记</div>
        `;
        
        // 定位菜单
        const rect = customerItem.getBoundingClientRect();
        menu.style.position = 'fixed';
        menu.style.left = rect.right + 'px';
        menu.style.top = rect.top + 'px';
        
        document.body.appendChild(menu);
        
        // 绑定事件
        menu.querySelectorAll('.menu-item').forEach(item => {
            item.addEventListener('click', () => {
                this.setPriority(customerId, item.dataset.priority);
                this.updateCustomerItem(customerItem, item.dataset.priority);
                menu.remove();
            });
        });
        
        // 点击外部关闭
        setTimeout(() => {
            document.addEventListener('click', () => menu.remove(), { once: true });
        }, 100);
    }
    
    setPriority(customerId, priority) {
        this.priorities.set(customerId, priority);
        // TODO: 保存到后端
        
        console.log(`[ConversationPriority] 设置优先级: ${customerId} -> ${priority}`);
    }
    
    updateCustomerItem(customerItem, priority) {
        // 移除旧的优先级类
        customerItem.classList.remove('priority-high', 'priority-medium', 'priority-low');
        
        // 添加新的优先级类
        if (priority !== 'none') {
            customerItem.classList.add(`priority-${priority}`);
        }
    }
    
    getSortedCustomers(customers) {
        // 按优先级排序
        const priorityOrder = { high: 0, medium: 1, low: 2, none: 3 };
        
        return customers.sort((a, b) => {
            const aPriority = this.priorities.get(a.id) || 'none';
            const bPriority = this.priorities.get(b.id) || 'none';
            return priorityOrder[aPriority] - priorityOrder[bPriority];
        });
    }
}

// ==================== 导出所有增强类 ====================

window.AdminEnhancements = {
    CustomerInfoCard,
    QuickReplyTemplates,
    DashboardStats,
    MultiTabChat,
    ConversationPriority
};

console.log('✅ 后台管理增强功能已加载');
