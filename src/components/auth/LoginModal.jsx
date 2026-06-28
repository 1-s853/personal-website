import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, LogIn, Sparkles, User } from 'lucide-react';

function LoginModal({ onSuccess, onBack }) {
  const [username, setUsername] = useState('');
  const [shake, setShake] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = username.trim();
    if (!name) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }
    // 存入 localStorage
    localStorage.setItem('zyz_user', JSON.stringify({ name, loginAt: Date.now() }));
    onSuccess();
  };

  return (
    <motion.div
      className="splash-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* 背景 */}
      <div className="splash-screen__bg">
        <div className="splash-screen__orb splash-screen__orb--primary" />
        <div className="splash-screen__orb splash-screen__orb--accent" />
        <div className="splash-screen__grid" />
      </div>

      {/* 登录卡片 */}
      <div className="splash-screen__content">
        <motion.div
          className="login-card"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="login-card__header">
            <Sparkles size={24} className="login-card__icon" />
            <h2>登入空间</h2>
            <p>输入一个昵称，这会是你在本站的称呼</p>
          </div>

          <form className="login-card__form" onSubmit={handleSubmit}>
            <motion.div
              className={`login-card__input-wrapper ${shake ? 'login-card__input-wrapper--shake' : ''}`}
              animate={shake ? { x: [0, -6, 6, -6, 6, -3, 0] } : {}}
              transition={{ duration: 0.4 }}
            >
              <User size={18} className="login-card__input-icon" />
              <input
                className="login-card__input"
                type="text"
                placeholder="你的昵称..."
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoFocus
                maxLength={20}
              />
            </motion.div>

            <button type="submit" className="login-card__button">
              <LogIn size={18} />
              <span>进 入</span>
            </button>
          </form>

          <button className="login-card__back" onClick={onBack}>
            <ArrowLeft size={14} />
            返回
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default LoginModal;
