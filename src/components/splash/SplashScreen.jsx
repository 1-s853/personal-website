import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Particles from '@tsparticles/react';
import LoginModal from '../auth/LoginModal';

const welcomeText = '欢迎来到 zyz 的学习网';

const particleOptions = {
  background: { color: { value: 'transparent' } },
  fpsLimit: 60,
  particles: {
    color: { value: '#ffffff' },
    links: {
      enable: true,
      color: '#8b5cf6',
      distance: 140,
      opacity: 0.25,
    },
    move: {
      enable: true,
      speed: 1.2,
      direction: 'none',
      random: true,
      straight: false,
    },
    number: { value: 60, density: { enable: true } },
    opacity: { value: 0.4 },
    size: { value: { min: 1, max: 3 } },
  },
  interactivity: {
    events: {
      onHover: { enable: true, mode: 'repulse' },
      onClick: { enable: true, mode: 'push' },
    },
    modes: {
      repulse: { distance: 120, duration: 0.4 },
      push: { quantity: 3 },
    },
  },
  detectRetina: true,
};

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

  return (
    <AnimatePresence>
      {!showLogin ? (
        <motion.div
          className="splash-screen"
          key="splash"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* 粒子背景 */}
          <div className="splash-screen__bg">
            <Particles id="splash-particles" options={particleOptions} />
          </div>

          {/* 内容 */}
          <div className="splash-screen__content">
            {/* 浮动装饰粒子图标 */}
            <motion.div
              className="splash-screen__decor"
              animate={{ y: [-6, 6, -6] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2" />
                <line x1="12" y1="22" x2="12" y2="15.5" />
                <polyline points="22 8.5 12 15.5 2 8.5" />
              </svg>
            </motion.div>

            <motion.p
              className="splash-screen__tag"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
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
              animate={{ opacity: textComplete ? 1 : 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
            >
              记录学习、收藏灵感、整理作品的数字角落
            </motion.p>

            <motion.div
              className="splash-screen__actions"
              initial={{ opacity: 0, y: 20 }}
              animate={textComplete ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <button
                className="splash-screen__button"
                onClick={() => setShowLogin(true)}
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
          onSuccess={onEnter}
          onBack={() => setShowLogin(false)}
        />
      )}
    </AnimatePresence>
  );
}

export default SplashScreen;
