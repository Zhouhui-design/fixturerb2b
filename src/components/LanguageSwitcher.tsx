/**
 * 动态翻译组件 - 参考 business.gov.uk 设计
 * 用于 fixturerb2b.com (React + Vite)
 * 
 * 使用方法：
 * 1. 将此文件复制到 src/components/LanguageSwitcher.tsx
 * 2. 在 App.tsx 中引入: import LanguageSwitcher from './components/LanguageSwitcher';
 * 3. 在 App 组件中使用: <LanguageSwitcher />
 */

import { useState, useEffect, useRef } from 'react';

interface TranslationCache {
  [key: string]: string;
}

interface SupportedLanguages {
  [key: string]: string;
}

const SUPPORTED_LANGUAGES: SupportedLanguages = {
  'zh-CN': '简体中文',
  'en': 'English',
  'ja': '日本語',
  'ko': '한국어',
  'fr': 'Français',
  'de': 'Deutsch',
  'es': 'Español',
  'pt': 'Português',
  'ru': 'Русский',
  'ar': 'العربية',
  'hi': 'हिन्दी',
  'th': 'ไทย',
  'vi': 'Tiếng Việt',
  'id': 'Bahasa Indonesia',
  'tr': 'Türkçe',
  'it': 'Italiano',
  'nl': 'Nederlands',
  'pl': 'Polski',
  'sv': 'Svenska',
  'da': 'Dansk',
  'fi': 'Suomi',
  'no': 'Norsk',
  'cs': 'Čeština',
  'hu': 'Magyar',
  'ro': 'Română',
  'el': 'Ελληνικά',
  'he': 'עברית',
  'uk': 'Українська'
};

const CONFIG = {
  apiUrl: 'https://chat.fixr2026.com/api/translate', // 使用 chat-system 的 API
  cacheKey: 'page_translations_fixturerb2b',
  defaultLang: 'en',
};

export default function LanguageSwitcher() {
  const [currentLang, setCurrentLang] = useState<string>(CONFIG.defaultLang);
  const [isTranslating, setIsTranslating] = useState<boolean>(false);
  const [translationCache, setTranslationCache] = useState<TranslationCache>({});
  const barRef = useRef<HTMLDivElement>(null);

  // 初始化：从URL或localStorage获取语言
  useEffect(() => {
    const hashLang = window.location.hash.replace('#lang-', '');
    if (hashLang && SUPPORTED_LANGUAGES[hashLang]) {
      setCurrentLang(hashLang);
    } else {
      const savedLang = localStorage.getItem('preferred_language_fixturerb2b');
      if (savedLang && SUPPORTED_LANGUAGES[savedLang]) {
        setCurrentLang(savedLang);
      }
    }

    // 加载缓存
    loadTranslationCache();
  }, []);

  // 当语言改变时，翻译页面
  useEffect(() => {
    if (currentLang !== CONFIG.defaultLang) {
      translatePage(currentLang);
    }
  }, [currentLang]);

  // 将语言条实际高度写入 CSS 变量 --lang-bar-h，供导航栏与正文定位
  // （窄屏时右侧免责声明会换行撑高，不能写死高度；翻译中语言条卸载则归零）
  useEffect(() => {
    const el = barRef.current;
    if (isTranslating || !el) {
      document.documentElement.style.setProperty('--lang-bar-h', '0px');
      return;
    }
    const apply = () => {
      document.documentElement.style.setProperty('--lang-bar-h', `${el.offsetHeight}px`);
    };
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(el);
    return () => ro.disconnect();
  }, [isTranslating]);

  // 加载翻译缓存
  const loadTranslationCache = () => {
    try {
      const cached = localStorage.getItem(CONFIG.cacheKey);
      if (cached) {
        setTranslationCache(JSON.parse(cached));
      }
    } catch (error) {
      console.error('Failed to load translation cache:', error);
    }
  };

  // 保存翻译缓存
  const saveTranslationCache = (cache: TranslationCache) => {
    try {
      const keys = Object.keys(cache);
      if (keys.length > 1000) {
        const limitedCache: TranslationCache = {};
        keys.slice(-1000).forEach(key => {
          limitedCache[key] = cache[key];
        });
        localStorage.setItem(CONFIG.cacheKey, JSON.stringify(limitedCache));
      } else {
        localStorage.setItem(CONFIG.cacheKey, JSON.stringify(cache));
      }
    } catch (error) {
      console.error('Failed to save translation cache:', error);
    }
  };

  // 切换语言
  const changeLanguage = async (lang: string) => {
    if (lang === currentLang) return;

    setCurrentLang(lang);
    localStorage.setItem('preferred_language_fixturerb2b', lang);
    window.location.hash = `lang-${lang}`;
    
    setIsTranslating(true);
    await translatePage(lang);
    setIsTranslating(false);
  };

  // 翻译页面
  const translatePage = async (targetLang: string) => {
    console.log(`Translating page to ${targetLang}...`);
    
    const textElements = findTextElements();
    const translations: TranslationCache = { ...translationCache };
    
    for (const element of textElements) {
      const text = element.textContent?.trim();
      if (!text || text.length < 2) continue;
      
      const cacheKey = `${text}_${targetLang}`;
      if (translations[cacheKey]) {
        element.textContent = translations[cacheKey];
        continue;
      }
      
      try {
        const translated = await translateText(text, targetLang);
        if (translated) {
          translations[cacheKey] = translated;
          element.textContent = translated;
        }
      } catch (error) {
        console.error('Translation failed:', error);
      }
      
      // 避免API限流
      await sleep(100);
    }
    
    setTranslationCache(translations);
    saveTranslationCache(translations);
    console.log(`Translation complete: ${Object.keys(translations).length} elements translated`);
  };

  // 查找需要翻译的文本元素
  const findTextElements = (): HTMLElement[] => {
    const elements: HTMLElement[] = [];
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode: (node) => {
          const parent = node.parentElement;
          if (!parent || 
              parent.tagName === 'SCRIPT' || 
              parent.tagName === 'STYLE' ||
              parent.tagName === 'INPUT' ||
              parent.tagName === 'TEXTAREA' ||
              parent.id === 'language-switcher-react') {
            return NodeFilter.FILTER_REJECT;
          }
          return node.textContent && node.textContent.trim().length > 0 ? 
            NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
        }
      }
    );

    let node;
    while (node = walker.nextNode()) {
      if (node.parentElement) {
        elements.push(node.parentElement);
      }
    }

    return [...new Set(elements)];
  };

  // 翻译文本
  const translateText = async (text: string, targetLang: string): Promise<string | null> => {
    try {
      const response = await fetch(CONFIG.apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          text: text,
          targetLang: targetLang,
          sourceLang: 'auto'
        })
      });

      if (!response.ok) {
        throw new Error('Translation API error');
      }

      const data = await response.json();
      return data.translated || text;
    } catch (error) {
      console.error('Translation error:', error);
      return null;
    }
  };

  // 工具函数：延迟
  const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

  // 如果正在翻译，显示加载指示器
  if (isTranslating) {
    return (
      <div style={{
        position: 'fixed',
        top: '70px',
        right: '20px',
        background: 'rgba(0,0,0,0.8)',
        color: 'white',
        padding: '10px 20px',
        borderRadius: '8px',
        fontSize: '14px',
        zIndex: 10001,
      }}>
        ⏳ Translating...
      </div>
    );
  }

  return (
    <>
      {/* 语言切换器 */}
      <div
        id="language-switcher-react"
        ref={barRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          padding: '10px 20px',
          zIndex: 10000,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        }}
      >
        {/* 左侧：语言选择器 */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '18px' }}>🌐</span>
          <select
            value={currentLang}
            onChange={(e) => changeLanguage(e.target.value)}
            style={{
              padding: '6px 12px',
              border: 'none',
              borderRadius: '6px',
              background: 'rgba(255,255,255,0.9)',
              color: '#2d3748',
              fontSize: '14px',
              cursor: 'pointer',
              outline: 'none',
            }}
          >
            {Object.entries(SUPPORTED_LANGUAGES).map(([code, name]) => (
              <option key={code} value={code}>
                {name}
              </option>
            ))}
          </select>
        </div>

        {/* 右侧：免责声明 */}
        <div style={{ fontSize: '12px', opacity: 0.9, maxWidth: '400px', textAlign: 'right' }}>
          <div>💡 AI auto-translation, for reference only</div>
          <div style={{ fontSize: '11px' }}>AI自动翻译，仅供参考</div>
        </div>
      </div>
    </>
  );
}
