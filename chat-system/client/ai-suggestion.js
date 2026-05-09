/**
 * Live Chat AI 智能回复建议系统 v4.0
 * 
 * 功能:
 * 1. 基于关键词的智能回复建议
 * 2. 情感分析（简单版）
 * 3. 意图分类
 * 4. 学习管理员回复风格
 * 5. 快速插入建议回复
 */

class AIReplySuggestion {
    constructor() {
        // 关键词到回复的映射
        this.keywordTemplates = this.loadKeywordTemplates();
        
        // 情感词典
        this.sentimentWords = {
            positive: ['好', '谢谢', '满意', '喜欢', '棒', '不错', '感谢', '完美', '优秀'],
            negative: ['不好', '差', '失望', '生气', '投诉', '问题', '错误', '故障', '慢']
        };
        
        // 意图分类规则
        this.intentRules = this.loadIntentRules();
        
        // 历史记录（用于学习）
        this.history = [];
        
        console.log('[AIReplySuggestion] 初始化完成');
    }
    
    /**
     * 加载关键词模板
     */
    loadKeywordTemplates() {
        return {
            // 问候类
            greeting: {
                keywords: ['你好', '您好', 'hi', 'hello', '在吗', '有人吗'],
                replies: [
                    '您好！很高兴为您服务，请问有什么可以帮助您的吗？',
                    '您好！我是客服助手，请问您有什么问题需要咨询？',
                    '您好！欢迎咨询，我会尽力为您解答。'
                ]
            },
            
            // 价格咨询
            price: {
                keywords: ['价格', '多少钱', '报价', '费用', '成本', '价位'],
                replies: [
                    '关于产品价格，请您提供具体型号和数量，我为您查询最新报价。',
                    '我们的价格会根据订单量和定制需求有所不同，请告诉我您的具体要求。',
                    '请您提供产品链接或型号，我立即为您查询准确价格。'
                ]
            },
            
            // 发货物流
            shipping: {
                keywords: ['发货', '物流', '快递', '运输', '多久到', '配送'],
                replies: [
                    '我们通常在订单确认后1-3个工作日内发货，国内一般3-7天送达。',
                    '支持顺丰、圆通、中通等快递，您可以选择 preferred 的物流公司。',
                    '发货后我会提供物流单号，您可以实时追踪包裹状态。'
                ]
            },
            
            // 售后服务
            service: {
                keywords: ['售后', '退货', '换货', '维修', '保修', '质保'],
                replies: [
                    '我们提供7天无理由退换货服务，15天质量问题免费换货，1年质保。',
                    '如有任何问题，请随时联系我们，我们会第一时间为您解决。',
                    '我们的产品享有完善的售后服务，请放心购买。'
                ]
            },
            
            // 支付方式
            payment: {
                keywords: ['支付', '付款', '支付宝', '微信', '银行卡', '怎么付'],
                replies: [
                    '我们支持支付宝、微信支付、银行转账等多种支付方式。',
                    '您可以选择最方便的支付方式，下单时会有详细指引。',
                    '大额订单支持分期付款，详情请咨询客服。'
                ]
            },
            
            // 产品信息
            product: {
                keywords: ['产品', '规格', '参数', '材质', '尺寸', '颜色'],
                replies: [
                    '请您提供具体产品链接或型号，我为您查询详细规格参数。',
                    '我们有多种规格可选，请告诉我您的具体需求。',
                    '产品详情页有完整的技术参数，您也可以直接问我具体问题。'
                ]
            },
            
            // 库存查询
            stock: {
                keywords: ['库存', '有货', '没货', '缺货', '什么时候有'],
                replies: [
                    '请稍等，我为您查询实时库存情况。',
                    '如暂时缺货，我们可以为您预订，到货后第一时间通知您。',
                    '大部分产品都有现货，特殊定制产品需要确认生产周期。'
                ]
            },
            
            // 定制需求
            custom: {
                keywords: ['定制', '定做', '个性化', '特殊要求', '修改'],
                replies: [
                    '我们支持个性化定制，请详细描述您的需求，包括尺寸、颜色、材质等。',
                    '定制产品需要提供设计图纸或样品，我们可以安排专人对接。',
                    '定制周期一般为7-15个工作日，具体取决于复杂程度。'
                ]
            },
            
            // 感谢
            thanks: {
                keywords: ['谢谢', '感谢', 'thank', '多谢'],
                replies: [
                    '不客气！如果还有其他问题，随时欢迎咨询。',
                    '很高兴能帮到您！祝您生活愉快！',
                    '这是我们应该做的，感谢您的信任！'
                ]
            },
            
            // 再见
            goodbye: {
                keywords: ['再见', '拜拜', 'bye', '下次见'],
                replies: [
                    '再见！感谢您的咨询，祝您一切顺利！',
                    '期待再次为您服务，再见！',
                    '祝您生活愉快，有需要随时联系我们！'
                ]
            }
        };
    }
    
    /**
     * 加载意图分类规则
     */
    loadIntentRules() {
        return [
            { intent: 'greeting', patterns: [/你好|您好|hi|hello/i] },
            { intent: 'price_inquiry', patterns: [/价格|多少钱|报价|费用/i] },
            { intent: 'shipping_inquiry', patterns: [/发货|物流|快递|运输/i] },
            { intent: 'service_request', patterns: [/售后|退货|换货|维修/i] },
            { intent: 'payment_inquiry', patterns: [/支付|付款|支付宝|微信/i] },
            { intent: 'product_inquiry', patterns: [/产品|规格|参数|材质/i] },
            { intent: 'stock_check', patterns: [/库存|有货|没货/i] },
            { intent: 'customization', patterns: [/定制|定做|个性化/i] },
            { intent: 'thanks', patterns: [/谢谢|感谢|thank/i] },
            { intent: 'goodbye', patterns: [/再见|拜拜|bye/i] }
        ];
    }
    
    /**
     * 分析消息并生成建议
     */
    analyzeAndSuggest(message) {
        if (!message || typeof message !== 'string') {
            return { suggestions: [], sentiment: 'neutral', intent: 'unknown' };
        }
        
        // 1. 情感分析
        const sentiment = this.analyzeSentiment(message);
        
        // 2. 意图分类
        const intent = this.classifyIntent(message);
        
        // 3. 生成回复建议
        const suggestions = this.generateSuggestions(message, intent);
        
        // 4. 记录历史
        this.recordHistory({
            message,
            sentiment,
            intent,
            suggestions,
            timestamp: Date.now()
        });
        
        return {
            suggestions,
            sentiment,
            intent,
            confidence: this.calculateConfidence(intent)
        };
    }
    
    /**
     * 情感分析
     */
    analyzeSentiment(message) {
        let positiveScore = 0;
        let negativeScore = 0;
        
        // 检查正面词汇
        this.sentimentWords.positive.forEach(word => {
            if (message.includes(word)) {
                positiveScore++;
            }
        });
        
        // 检查负面词汇
        this.sentimentWords.negative.forEach(word => {
            if (message.includes(word)) {
                negativeScore++;
            }
        });
        
        // 判断情感倾向
        if (positiveScore > negativeScore) {
            return 'positive';
        } else if (negativeScore > positiveScore) {
            return 'negative';
        } else {
            return 'neutral';
        }
    }
    
    /**
     * 意图分类
     */
    classifyIntent(message) {
        for (const rule of this.intentRules) {
            for (const pattern of rule.patterns) {
                if (pattern.test(message)) {
                    return rule.intent;
                }
            }
        }
        
        return 'general';
    }
    
    /**
     * 生成回复建议
     */
    generateSuggestions(message, intent) {
        const suggestions = [];
        
        // 查找匹配的模板
        const templateKey = Object.keys(this.keywordTemplates).find(key => {
            const template = this.keywordTemplates[key];
            return template.keywords.some(keyword => 
                message.toLowerCase().includes(keyword.toLowerCase())
            );
        });
        
        if (templateKey && this.keywordTemplates[templateKey]) {
            // 返回该类别的所有回复模板
            const replies = this.keywordTemplates[templateKey].replies;
            suggestions.push(...replies.map((reply, index) => ({
                text: reply,
                category: templateKey,
                confidence: 0.9 - (index * 0.1), // 第一个建议置信度最高
                source: 'template'
            })));
        } else {
            // 如果没有匹配，提供通用建议
            suggestions.push({
                text: '我理解您的问题，让我为您详细解答...',
                category: 'general',
                confidence: 0.5,
                source: 'ai'
            });
        }
        
        // 限制返回数量（最多3个）
        return suggestions.slice(0, 3);
    }
    
    /**
     * 计算置信度
     */
    calculateConfidence(intent) {
        if (intent === 'general') {
            return 0.5;
        }
        return 0.85;
    }
    
    /**
     * 记录历史
     */
    recordHistory(record) {
        this.history.push(record);
        
        // 保留最近100条记录
        if (this.history.length > 100) {
            this.history = this.history.slice(-100);
        }
    }
    
    /**
     * 从反馈中学习（简化版）
     */
    learnFromFeedback(originalMessage, selectedReply, wasHelpful) {
        if (wasHelpful) {
            // 如果用户选择了某个建议且标记为有用，提高其权重
            console.log(`[AI Learning] Positive feedback for: ${selectedReply.substring(0, 50)}...`);
            // TODO: 在实际实现中，这里应该更新模型权重
        }
    }
    
    /**
     * 获取统计信息
     */
    getStats() {
        return {
            totalAnalyzed: this.history.length,
            intents: this.countIntents(),
            sentiments: this.countSentiments()
        };
    }
    
    /**
     * 统计意图分布
     */
    countIntents() {
        const counts = {};
        this.history.forEach(record => {
            counts[record.intent] = (counts[record.intent] || 0) + 1;
        });
        return counts;
    }
    
    /**
     * 统计情感分布
     */
    countSentiments() {
        const counts = {};
        this.history.forEach(record => {
            counts[record.sentiment] = (counts[record.sentiment] || 0) + 1;
        });
        return counts;
    }
}

// ==================== UI 组件 ====================

class AISuggestionUI {
    constructor(aiEngine) {
        this.aiEngine = aiEngine;
        this.isVisible = false;
        this.currentSuggestions = [];
        this.init();
    }
    
    init() {
        this.createSuggestionPanel();
        this.bindEvents();
        
        console.log('[AISuggestionUI] 初始化完成');
    }
    
    createSuggestionPanel() {
        const panel = document.createElement('div');
        panel.id = 'ai-suggestion-panel';
        panel.className = 'ai-suggestion-panel';
        panel.innerHTML = `
            <div class="panel-header">
                <span>🤖 AI 智能建议</span>
                <button class="close-btn">&times;</button>
            </div>
            <div class="panel-body">
                <div id="suggestions-list" class="suggestions-list"></div>
                <div class="panel-footer">
                    <span class="confidence-indicator"></span>
                    <button class="refresh-btn">🔄 刷新</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(panel);
    }
    
    bindEvents() {
        // 监听输入框变化
        const textarea = document.querySelector('.message-input-area textarea');
        if (textarea) {
            let debounceTimer;
            textarea.addEventListener('input', (e) => {
                clearTimeout(debounceTimer);
                debounceTimer = setTimeout(() => {
                    if (e.target.value.trim().length > 2) {
                        this.showSuggestions(e.target.value);
                    } else {
                        this.hide();
                    }
                }, 500); // 500ms 防抖
            });
        }
        
        // 关闭按钮
        const closeBtn = document.querySelector('.close-btn');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.hide());
        }
        
        // 刷新按钮
        const refreshBtn = document.querySelector('.refresh-btn');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', () => {
                const textarea = document.querySelector('.message-input-area textarea');
                if (textarea && textarea.value.trim()) {
                    this.showSuggestions(textarea.value);
                }
            });
        }
    }
    
    showSuggestions(message) {
        const result = this.aiEngine.analyzeAndSuggest(message);
        this.currentSuggestions = result.suggestions;
        
        const panel = document.getElementById('ai-suggestion-panel');
        const list = document.getElementById('suggestions-list');
        const confidenceIndicator = document.querySelector('.confidence-indicator');
        
        if (!panel || !list) return;
        
        // 渲染建议列表
        list.innerHTML = result.suggestions.map((suggestion, index) => `
            <div class="suggestion-item" data-index="${index}">
                <div class="suggestion-text">${suggestion.text}</div>
                <div class="suggestion-meta">
                    <span class="category">${this.getCategoryName(suggestion.category)}</span>
                    <span class="confidence">${Math.round(suggestion.confidence * 100)}%</span>
                </div>
                <button class="use-btn" data-index="${index}">使用</button>
            </div>
        `).join('');
        
        // 显示置信度
        if (confidenceIndicator) {
            confidenceIndicator.textContent = `置信度: ${Math.round(result.confidence * 100)}%`;
        }
        
        // 绑定使用按钮事件
        list.querySelectorAll('.use-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = parseInt(e.target.dataset.index);
                this.useSuggestion(index);
            });
        });
        
        // 显示面板
        panel.classList.add('show');
        this.isVisible = true;
    }
    
    hide() {
        const panel = document.getElementById('ai-suggestion-panel');
        if (panel) {
            panel.classList.remove('show');
        }
        this.isVisible = false;
    }
    
    useSuggestion(index) {
        const suggestion = this.currentSuggestions[index];
        if (!suggestion) return;
        
        const textarea = document.querySelector('.message-input-area textarea');
        if (textarea) {
            textarea.value = suggestion.text;
            textarea.focus();
        }
        
        // 记录反馈
        this.aiEngine.learnFromFeedback('', suggestion.text, true);
        
        // 隐藏面板
        this.hide();
    }
    
    getCategoryName(category) {
        const names = {
            greeting: '问候',
            price: '价格',
            shipping: '物流',
            service: '售后',
            payment: '支付',
            product: '产品',
            stock: '库存',
            custom: '定制',
            thanks: '感谢',
            goodbye: '告别',
            general: '通用'
        };
        
        return names[category] || category;
    }
}

// ==================== 导出 ====================

window.AIReplySuggestion = AIReplySuggestion;
window.AISuggestionUI = AISuggestionUI;

console.log('✅ AI 智能回复建议系统已加载');
