import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe } from 'lucide-react';
import VantaBackground from '../ui/VantaBackground';
import LoginModal from '../auth/LoginModal';
import t from '../../i18n/translations';

function SplashScreen({ onEnter, lang, onToggleLang }) {
  const [showLogin, setShowLogin] = useState(false);
  const [displayText, setDisplayText] = useState('');
  const [textComplete, setTextComplete] = useState(false);

  const welcomeText = t[lang].splash.title;

  // 打字机效果（语言切换时重新播放）
  useEffect(() => {
    let i = 0;
    setDisplayText('');
    setTextComplete(false);
    const timer = setInterval(() => {
      if (i <= welcomeText.length) {
        setDisplayText(welcomeText.slice(0, i));
        i++;
      } else {
        clearInterval(timer);
        setTextComplete(true);
      }
    }, 100);
    return () => clearInterval(timer);
  }, [welcomeText]);

  return (
    <AnimatePresence mode="wait">
      {!showLogin ? (
        <motion.div
          className="splash-screen"
          key="splash"
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: [0.64, 0, 0.78, 0] }}
        >
          {/* Vanta.js 3D 网状背景 */}
          <VantaBackground className="splash-screen__bg" />

          {/* 语言切换按钮 */}
          <motion.button
            className="lang-toggle"
            onClick={onToggleLang}
            aria-label="Switch language"
            title={lang === 'zh' ? 'Switch to English' : '切换到中文'}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.4 }}
          >
            <Globe size={14} />
            <span>{lang === 'zh' ? 'EN' : '中'}</span>
          </motion.button>

          {/* 内容 */}
          <div className="splash-screen__content">
            {/* 浮动的 3D 盒子图标 */}
            <motion.div
              className="splash-screen__decor"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1, y: [-8, 8, -8] }}
              transition={{
                opacity: { duration: 0.6 },
                scale: { duration: 0.6 },
                y: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
              }}
            >
              <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="url(#splashGrad)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <defs>
                  <linearGradient id="splashGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#8B5CF6" />
                    <stop offset="100%" stopColor="#06B6D4" />
                  </linearGradient>
                </defs>
                <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2" />
                <line x1="12" y1="22" x2="12" y2="15.5" />
                <polyline points="22 8.5 12 15.5 2 8.5" />
                <polygon points="12 5 18 8.5 18 13.5 12 17 6 13.5 6 8.5 12 5" opacity="0.4" />
              </svg>
            </motion.div>

            {/* 标签 */}
            <motion.p
              className="splash-screen__tag"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              {t[lang].splash.tag}
            </motion.p>

            {/* 欢迎文字 */}
            <h1 className="splash-screen__title">
              <span className="splash-screen__title-text">
                {displayText}
                {!textComplete && <span className="splash-screen__caret">|</span>}
              </span>
            </h1>

            {/* 副标题 */}
            <motion.p
              className="splash-screen__subtitle"
              initial={{ opacity: 0, y: 16 }}
              animate={textComplete ? { opacity: 1, y: 0 } : { opacity: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
            >
              {t[lang].splash.subtitle}
            </motion.p>

            {/* 进入按钮 */}
            <motion.div
              className="splash-screen__actions"
              initial={{ opacity: 0, y: 24 }}
              animate={textComplete ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <motion.button
                className="splash-screen__button"
                onClick={() => setShowLogin(true)}
                disabled={!textComplete}
                whileHover={textComplete ? { scale: 1.04, boxShadow: '0 0 50px rgba(139,92,246,0.5)' } : {}}
                whileTap={textComplete ? { scale: 0.97 } : {}}
              >
                <span>{t[lang].splash.enter}</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      ) : (
        <LoginModal key="login" lang={lang} onSuccess={onEnter} onBack={() => setShowLogin(false)} />
      )}
    </AnimatePresence>
  );
}

export default SplashScreen;
