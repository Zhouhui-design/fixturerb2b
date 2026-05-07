/**
 * 实时通话翻译管理器
 * 功能：
 * 1. 语音通话实时翻译（ASR + 翻译 + TTS）
 * 2. 视频通话实时字幕显示
 * 3. 双语字幕切换
 */

class RealtimeCallTranslation {
    constructor(callManager) {
        this.callManager = callManager;
        this.chatApp = callManager.chatApp;
        
        // 翻译配置
        this.config = {
            sourceLang: 'auto',      // 源语言（自动检测）
            targetLang: 'zh',        // 目标语言（中文）
            enableASR: true,         // 启用语音识别
            enableTranslation: true, // 启用翻译
            enableTTS: false,        // 启用TTS播放（可选）
            subtitleDuration: 3000,  // 字幕显示时长（毫秒）
            asrInterval: 2000        // ASR识别间隔（毫秒）
        };
        
        // 状态
        this.isTranslating = false;
        this.mediaRecorder = null;
        this.recognition = null;
        this.audioChunks = [];
        this.subtitleTimer = null;
        
        // UI元素
        this.subtitleElement = null;
        this.translationToggle = null;
        
        this.init();
    }
    
    init() {
        this.createSubtitleUI();
        this.createTranslationToggle();
        this.loadConfig();
    }
    
    /**
     * 创建字幕UI
     */
    createSubtitleUI() {
        // 在通话界面中添加字幕层
        const callModal = document.getElementById('call-modal');
        if (!callModal) return;
        
        const subtitleDiv = document.createElement('div');
        subtitleDiv.id = 'call-subtitle';
        subtitleDiv.className = 'call-subtitle hidden';
        subtitleDiv.innerHTML = `
            <div class="subtitle-original" id="subtitle-original"></div>
            <div class="subtitle-translated" id="subtitle-translated"></div>
        `;
        
        // 插入到视频容器下方
        const callContent = callModal.querySelector('.call-modal-Content');
        if (callContent) {
            callContent.insertBefore(subtitleDiv, callContent.firstChild);
        }
        
        this.subtitleElement = subtitleDiv;
    }
    
    /**
     * 创建翻译开关按钮
     */
    createTranslationToggle() {
        const callControls = document.querySelector('.call-controls');
        if (!callControls) return;
        
        const toggleBtn = document.createElement('button');
        toggleBtn.id = 'translation-toggle-btn';
        toggleBtn.className = 'call-btn translation-btn';
        toggleBtn.innerHTML = `
            <span id="translation-icon">🌐</span>
            <span>翻译</span>
        `;
        toggleBtn.title = '开启/关闭实时翻译';
        
        toggleBtn.addEventListener('click', () => this.toggleTranslation());
        
        // 插入到挂断按钮之前
        const endCallBtn = document.getElementById('end-call-btn');
        if (endCallBtn) {
            callControls.insertBefore(toggleBtn, endCallBtn);
        } else {
            callControls.appendChild(toggleBtn);
        }
        
        this.translationToggle = toggleBtn;
    }
    
    /**
     * 切换翻译开关
     */
    async toggleTranslation() {
        if (this.isTranslating) {
            this.stopTranslation();
        } else {
            await this.startTranslation();
        }
    }
    
    /**
     * 开始实时翻译
     */
    async startTranslation() {
        try {
            console.log('[RealtimeTranslation] Starting real-time translation...');
            
            // 检查浏览器支持
            if (!('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)) {
                window.toast?.warning('您的浏览器不支持语音识别，请使用Chrome或Edge');
                return;
            }
            
            // 初始化语音识别
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            this.recognition = new SpeechRecognition();
            
            this.recognition.continuous = true;
            this.recognition.interimResults = true;
            this.recognition.lang = this.config.sourceLang === 'auto' ? 'en-US' : this.config.sourceLang;
            
            // 识别结果处理
            this.recognition.onresult = async (event) => {
                let finalTranscript = '';
                let interimTranscript = '';
                
                for (let i = event.resultIndex; i < event.results.length; i++) {
                    const transcript = event.results[i][0].transcript;
                    if (event.results[i].isFinal) {
                        finalTranscript += transcript;
                    } else {
                        interimTranscript += transcript;
                    }
                }
                
                // 显示临时字幕
                if (interimTranscript) {
                    this.showSubtitle(interimTranscript, '', true);
                }
                
                // 翻译最终结果
                if (finalTranscript) {
                    await this.translateAndShow(finalTranscript);
                }
            };
            
            this.recognition.onerror = (event) => {
                console.error('[RealtimeTranslation] Recognition error:', event.error);
                if (event.error === 'no-speech') {
                    // 没有检测到语音，忽略
                    return;
                }
                window.toast?.error('语音识别错误: ' + event.error);
            };
            
            this.recognition.onend = () => {
                // 如果仍在通话中，重新启动识别
                if (this.isTranslating && this.callManager.isCallActive) {
                    try {
                        this.recognition.start();
                    } catch (e) {
                        // 忽略重复启动错误
                    }
                }
            };
            
            // 启动识别
            this.recognition.start();
            this.isTranslating = true;
            
            // 更新UI
            this.updateTranslationUI(true);
            window.toast?.success('实时翻译已开启');
            
        } catch (error) {
            console.error('[RealtimeTranslation] Start error:', error);
            window.toast?.error('启动翻译失败: ' + error.message);
        }
    }
    
    /**
     * 停止实时翻译
     */
    stopTranslation() {
        if (this.recognition) {
            try {
                this.recognition.stop();
            } catch (e) {
                // 忽略错误
            }
            this.recognition = null;
        }
        
        this.isTranslating = false;
        this.hideSubtitle();
        this.updateTranslationUI(false);
        window.toast?.info('实时翻译已关闭');
    }
    
    /**
     * 翻译并显示字幕
     */
    async translateAndShow(originalText) {
        try {
            // 调用翻译API
            const response = await fetch('/api/translate/text', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    text: originalText,
                    sourceLang: this.config.sourceLang,
                    targetLang: this.config.targetLang
                })
            });
            
            const result = await response.json();
            
            if (result.success) {
                // 显示双语字幕
                this.showSubtitle(originalText, result.translatedText);
                
                // 如果启用TTS，播放翻译后的语音
                if (this.config.enableTTS && result.translatedText) {
                    this.speak(result.translatedText);
                }
            } else {
                // 翻译失败，只显示原文
                this.showSubtitle(originalText, '');
            }
        } catch (error) {
            console.error('[RealtimeTranslation] Translation error:', error);
            // 出错时只显示原文
            this.showSubtitle(originalText, '');
        }
    }
    
    /**
     * 显示字幕
     */
    showSubtitle(original, translated, isInterim = false) {
        if (!this.subtitleElement) return;
        
        const originalEl = document.getElementById('subtitle-original');
        const translatedEl = document.getElementById('subtitle-translated');
        
        if (originalEl) {
            originalEl.textContent = original;
            originalEl.style.opacity = isInterim ? '0.6' : '1';
        }
        
        if (translatedEl) {
            translatedEl.textContent = translated;
            translatedEl.style.display = translated ? 'block' : 'none';
        }
        
        // 显示字幕容器
        this.subtitleElement.classList.remove('hidden');
        
        // 清除之前的定时器
        if (this.subtitleTimer) {
            clearTimeout(this.subtitleTimer);
        }
        
        // 设置自动隐藏（仅对最终结果）
        if (!isInterim && translated) {
            this.subtitleTimer = setTimeout(() => {
                this.hideSubtitle();
            }, this.config.subtitleDuration);
        }
    }
    
    /**
     * 隐藏字幕
     */
    hideSubtitle() {
        if (this.subtitleElement) {
            this.subtitleElement.classList.add('hidden');
        }
    }
    
    /**
     * TTS播放
     */
    speak(text) {
        if (!('speechSynthesis' in window)) {
            console.warn('[RealtimeTranslation] TTS not supported');
            return;
        }
        
        // 取消之前的播放
        window.speechSynthesis.cancel();
        
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = this.config.targetLang === 'zh' ? 'zh-CN' : this.config.targetLang;
        utterance.rate = 1.0;
        utterance.pitch = 1.0;
        
        window.speechSynthesis.speak(utterance);
    }
    
    /**
     * 更新翻译UI状态
     */
    updateTranslationUI(isActive) {
        if (!this.translationToggle) return;
        
        const icon = document.getElementById('translation-icon');
        if (icon) {
            icon.textContent = isActive ? '✅' : '🌐';
        }
        
        if (isActive) {
            this.translationToggle.classList.add('active');
        } else {
            this.translationToggle.classList.remove('active');
        }
    }
    
    /**
     * 加载配置
     */
    loadConfig() {
        const saved = localStorage.getItem('callTranslationConfig');
        if (saved) {
            try {
                this.config = { ...this.config, ...JSON.parse(saved) };
            } catch (e) {
                console.error('[RealtimeTranslation] Load config error:', e);
            }
        }
    }
    
    /**
     * 保存配置
     */
    saveConfig() {
        localStorage.setItem('callTranslationConfig', JSON.stringify(this.config));
    }
    
    /**
     * 清理资源
     */
    cleanup() {
        this.stopTranslation();
        this.hideSubtitle();
    }
}

// 导出类
window.RealtimeCallTranslation = RealtimeCallTranslation;
console.log('✅ RealtimeCallTranslation module loaded');
