/**
 * Live Chat 数据分析仪表板 v4.0
 * 
 * 功能:
 * 1. 关键指标统计
 * 2. 图表可视化
 * 3. 数据导出
 * 4. 实时刷新
 */

class AnalyticsDashboard {
    constructor() {
        this.stats = {};
        this.charts = {};
        this.refreshInterval = null;
        this.init();
    }
    
    init() {
        this.createDashboard();
        this.loadData();
        this.startAutoRefresh();
        
        console.log('[AnalyticsDashboard] 初始化完成');
    }
    
    createDashboard() {
        const dashboard = document.createElement('div');
        dashboard.id = 'analytics-dashboard';
        dashboard.className = 'analytics-dashboard';
        
        dashboard.innerHTML = `
            <div class="dashboard-header">
                <h3>📊 数据分析</h3>
                <div class="header-actions">
                    <select id="time-range">
                        <option value="today">今天</option>
                        <option value="week">本周</option>
                        <option value="month">本月</option>
                    </select>
                    <button id="refresh-btn" title="刷新">🔄</button>
                    <button id="export-btn" title="导出">📥</button>
                    <button id="close-dashboard-btn" title="关闭">&times;</button>
                </div>
            </div>
            
            <div class="dashboard-content">
                <!-- 关键指标卡片 -->
                <div class="metrics-grid">
                    <div class="metric-card">
                        <div class="metric-icon">💬</div>
                        <div class="metric-info">
                            <div class="metric-value" id="metric-conversations">0</div>
                            <div class="metric-label">总对话数</div>
                        </div>
                    </div>
                    
                    <div class="metric-card">
                        <div class="metric-icon">⏱️</div>
                        <div class="metric-info">
                            <div class="metric-value" id="metric-response-time">0s</div>
                            <div class="metric-label">平均响应</div>
                        </div>
                    </div>
                    
                    <div class="metric-card">
                        <div class="metric-icon">😊</div>
                        <div class="metric-info">
                            <div class="metric-value" id="metric-satisfaction">0%</div>
                            <div class="metric-label">满意度</div>
                        </div>
                    </div>
                    
                    <div class="metric-card">
                        <div class="metric-icon">👥</div>
                        <div class="metric-info">
                            <div class="metric-value" id="metric-customers">0</div>
                            <div class="metric-label">活跃客户</div>
                        </div>
                    </div>
                </div>
                
                <!-- 图表区域 -->
                <div class="charts-section">
                    <div class="chart-container">
                        <h4>对话趋势</h4>
                        <canvas id="conversation-trend-chart"></canvas>
                    </div>
                    
                    <div class="chart-container">
                        <h4>时段分布</h4>
                        <canvas id="hourly-distribution-chart"></canvas>
                    </div>
                </div>
                
                <!-- 详细数据表格 -->
                <div class="data-table-section">
                    <h4>客服绩效排行</h4>
                    <table id="performance-table">
                        <thead>
                            <tr>
                                <th>排名</th>
                                <th>客服</th>
                                <th>对话数</th>
                                <th>平均响应</th>
                                <th>满意度</th>
                            </tr>
                        </thead>
                        <tbody id="performance-tbody">
                        </tbody>
                    </table>
                </div>
            </div>
        `;
        
        document.body.appendChild(dashboard);
        
        // 绑定事件
        this.bindEvents();
    }
    
    bindEvents() {
        // 关闭按钮
        const closeBtn = document.getElementById('close-dashboard-btn');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.hide());
        }
        
        // 刷新按钮
        const refreshBtn = document.getElementById('refresh-btn');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', () => this.loadData());
        }
        
        // 导出按钮
        const exportBtn = document.getElementById('export-btn');
        if (exportBtn) {
            exportBtn.addEventListener('click', () => this.exportData());
        }
        
        // 时间范围选择
        const timeRange = document.getElementById('time-range');
        if (timeRange) {
            timeRange.addEventListener('change', () => this.loadData());
        }
    }
    
    async loadData() {
        try {
            // TODO: 调用后端 API 获取真实数据
            // const response = await fetch('/api/analytics/stats');
            // this.stats = await response.json();
            
            // 模拟数据
            this.stats = this.generateMockData();
            
            this.updateMetrics();
            this.renderCharts();
            this.renderPerformanceTable();
            
        } catch (error) {
            console.error('Load analytics data error:', error);
        }
    }
    
    generateMockData() {
        return {
            totalConversations: Math.floor(Math.random() * 500) + 100,
            avgResponseTime: Math.floor(Math.random() * 120) + 30,
            satisfactionRate: Math.floor(Math.random() * 20) + 80,
            activeCustomers: Math.floor(Math.random() * 200) + 50,
            conversationTrend: Array.from({length: 7}, () => Math.floor(Math.random() * 100) + 20),
            hourlyDistribution: Array.from({length: 24}, (_, i) => {
                // 工作时间对话更多
                if (i >= 9 && i <= 18) {
                    return Math.floor(Math.random() * 50) + 30;
                }
                return Math.floor(Math.random() * 20) + 5;
            }),
            performance: [
                { name: '客服A', conversations: 156, responseTime: 45, satisfaction: 95 },
                { name: '客服B', conversations: 142, responseTime: 52, satisfaction: 92 },
                { name: '客服C', conversations: 128, responseTime: 58, satisfaction: 89 },
                { name: '客服D', conversations: 115, responseTime: 65, satisfaction: 87 },
                { name: '客服E', conversations: 98, responseTime: 72, satisfaction: 85 }
            ]
        };
    }
    
    updateMetrics() {
        document.getElementById('metric-conversations').textContent = this.stats.totalConversations;
        document.getElementById('metric-response-time').textContent = this.stats.avgResponseTime + 's';
        document.getElementById('metric-satisfaction').textContent = this.stats.satisfactionRate + '%';
        document.getElementById('metric-customers').textContent = this.stats.activeCustomers;
    }
    
    renderCharts() {
        this.renderConversationTrendChart();
        this.renderHourlyDistributionChart();
    }
    
    renderConversationTrendChart() {
        const canvas = document.getElementById('conversation-trend-chart');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        const data = this.stats.conversationTrend;
        const labels = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
        
        // 设置画布大小
        canvas.width = canvas.offsetWidth;
        canvas.height = 200;
        
        // 清空画布
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // 绘制折线图
        const padding = 40;
        const chartWidth = canvas.width - padding * 2;
        const chartHeight = canvas.height - padding * 2;
        const maxValue = Math.max(...data);
        
        // 绘制坐标轴
        ctx.strokeStyle = '#e0e0e0';
        ctx.beginPath();
        ctx.moveTo(padding, padding);
        ctx.lineTo(padding, canvas.height - padding);
        ctx.lineTo(canvas.width - padding, canvas.height - padding);
        ctx.stroke();
        
        // 绘制数据线
        ctx.strokeStyle = '#667eea';
        ctx.lineWidth = 3;
        ctx.beginPath();
        
        data.forEach((value, index) => {
            const x = padding + (index / (data.length - 1)) * chartWidth;
            const y = canvas.height - padding - (value / maxValue) * chartHeight;
            
            if (index === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        });
        
        ctx.stroke();
        
        // 绘制数据点
        ctx.fillStyle = '#667eea';
        data.forEach((value, index) => {
            const x = padding + (index / (data.length - 1)) * chartWidth;
            const y = canvas.height - padding - (value / maxValue) * chartHeight;
            
            ctx.beginPath();
            ctx.arc(x, y, 5, 0, Math.PI * 2);
            ctx.fill();
        });
        
        // 绘制标签
        ctx.fillStyle = '#666';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        
        labels.forEach((label, index) => {
            const x = padding + (index / (labels.length - 1)) * chartWidth;
            ctx.fillText(label, x, canvas.height - padding + 20);
        });
    }
    
    renderHourlyDistributionChart() {
        const canvas = document.getElementById('hourly-distribution-chart');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        const data = this.stats.hourlyDistribution;
        
        // 设置画布大小
        canvas.width = canvas.offsetWidth;
        canvas.height = 200;
        
        // 清空画布
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // 绘制柱状图
        const padding = 40;
        const chartWidth = canvas.width - padding * 2;
        const chartHeight = canvas.height - padding * 2;
        const maxValue = Math.max(...data);
        const barWidth = chartWidth / data.length * 0.8;
        const barSpacing = chartWidth / data.length * 0.2;
        
        data.forEach((value, index) => {
            const x = padding + index * (barWidth + barSpacing);
            const barHeight = (value / maxValue) * chartHeight;
            const y = canvas.height - padding - barHeight;
            
            // 绘制柱子
            const gradient = ctx.createLinearGradient(x, y, x, y + barHeight);
            gradient.addColorStop(0, '#667eea');
            gradient.addColorStop(1, '#764ba2');
            
            ctx.fillStyle = gradient;
            ctx.fillRect(x, y, barWidth, barHeight);
        });
    }
    
    renderPerformanceTable() {
        const tbody = document.getElementById('performance-tbody');
        if (!tbody) return;
        
        tbody.innerHTML = this.stats.performance.map((agent, index) => `
            <tr>
                <td>${index + 1}</td>
                <td>${agent.name}</td>
                <td>${agent.conversations}</td>
                <td>${agent.responseTime}s</td>
                <td>${agent.satisfaction}%</td>
            </tr>
        `).join('');
    }
    
    startAutoRefresh() {
        // 每5分钟自动刷新
        this.refreshInterval = setInterval(() => {
            this.loadData();
        }, 5 * 60 * 1000);
    }
    
    stopAutoRefresh() {
        if (this.refreshInterval) {
            clearInterval(this.refreshInterval);
        }
    }
    
    exportData() {
        const data = {
            stats: this.stats,
            exportTime: new Date().toISOString()
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `analytics-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
        
        alert('数据已导出');
    }
    
    show() {
        const dashboard = document.getElementById('analytics-dashboard');
        if (dashboard) {
            dashboard.classList.add('show');
            this.loadData();
        }
    }
    
    hide() {
        const dashboard = document.getElementById('analytics-dashboard');
        if (dashboard) {
            dashboard.classList.remove('show');
        }
    }
}

// ==================== 导出 ====================

window.AnalyticsDashboard = AnalyticsDashboard;

console.log('✅ 数据分析仪表板已加载');
