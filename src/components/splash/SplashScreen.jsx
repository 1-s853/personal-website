import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LoginModal from '../auth/LoginModal';

const welcomeText = '欢迎来到 zyz 的学习网';

function SplashScreen({ onEnter }) {
  const [showLogin, setShowLogin] = useState(false);
  const [displayText, setDisplayText] = useState('');
  const [textComplete, setTextComplete] = useState(false);

  // 打字机效果
  useEffect(() => {
    let i = 0;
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
  }, []);

  const handleStartClick = () => {
    setShowLogin(true);
  };

  const handleLoginSuccess = () => {
    onEnter();
  };

  return (
    <AnimatePresence>
      {!showLogin ? (
        <motion.div
          className="splash-screen"
          key="splash"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* 背景动效 */}
          <div className="splash-screen__bg">
            <div className="splash-screen__orb splash-screen__orb--primary" />
            <div className="splash-screen__orb splash-screen__orb--accent" />
            <div className="splash-screen__orb splash-screen__orb--small" />
            <div className="splash-screen__grid" />
          </div>

          {/* 内容 */}
          <div className="splash-screen__content">
            <motion.p
              className="splash-screen__tag"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              &lt;/&gt; 个人数字空间
            </motion.p>

            <h1 className="splash-screen__title">
              {displayText}
              {!textComplete && <span className="splash-screen__caret">|</span>}
            </h1>

            <motion.p
              className="splash-screen__subtitle"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: textComplete ? 1 : 0, y: textComplete ? 0 : 16 }}
              transition={{ delay: 0.2, duration: 0.7 }}
            >
              记录学习、收藏灵感、整理作品的数字角落
            </motion.p>

            <motion.div
              className="splash-screen__actions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: textComplete ? 1 : 0, y: textComplete ? 0 : 20 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <button
                className="splash-screen__button"
                onClick={handleStartClick}
                disabled={!textComplete}
              >
                <span>开始进入</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </motion.div>
          </div>
        </motion.div>
      ) : (
        <LoginModal
          key="login"
          onSuccess={handleLoginSuccess}
          onBack={() => setShowLogin(false)}
        />
      )}
    </AnimatePresence>
  );
}

export default SplashScreen;
