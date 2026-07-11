import { useState, useCallback } from 'react';

const STORAGE_KEY = 'zyz_lang';

export function useLanguage() {
  const [lang, setLang] = useState(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'zh' || stored === 'en') return stored;
    // 浏览器语言检测
    return navigator.language.startsWith('zh') ? 'zh' : 'en';
  });

  const toggleLanguage = useCallback(() => {
    setLang((prev) => {
      const next = prev === 'zh' ? 'en' : 'zh';
      localStorage.setItem(STORAGE_KEY, next);
      return next;
    });
  }, []);

  return { lang, toggleLanguage };
}
