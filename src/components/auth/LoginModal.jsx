import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Eye, EyeOff, LogIn, Sparkles } from 'lucide-react';

function LoginModal({ onSuccess, onBack }) {
  const [username, setUsername] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const [shake, setShake] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = username.trim();
    if (!name) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }
    setIsLoading(true);
    // 模拟加载，让用户感受到"正在进入"的仪式感
    setTimeout(() => {
      localStorage.setItem('zyz_user', JSON.stringify({ name, loginAt: Date.now() }));
      setIsLoading(false);
      onSuccess();
    }, 800);
  };

  return (
    <motion.div
      className="splash-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* 简化的粒子背景（暗色渐变替代，避免粒子重叠） */}
      <div className="splash-screen__bg">
        <div className="splash-screen__orb splash-screen__orb--primary" />
        <div className="splash-screen__orb splash-screen__orb--accent" />
      </div>

      <div className="splash-screen__content">
        <motion.div
          className="login-card"
          initial={{ opacity: 0, scale: 0.92, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* 标题 */}
          <div className="login-card__header">
            <motion.div
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            >
              <Sparkles size={26} className="login-card__icon" />
            </motion.div>
            <h2>登入空间</h2>
            <p>输入昵称就可以进入啦</p>
          </div>

          <form className="login-card__form" onSubmit={handleSubmit}>
            {/* 昵称输入框 —— 浮动标签 */}
            <motion.div
              className={`login-card__input-wrapper ${shake ? 'login-card__input-wrapper--shake' : ''}`}
              animate={
                shake
                  ? { x: [0, -6, 6, -6, 6, -3, 0] }
                  : focusedField === 'username'
                    ? { scale: 1.02 }
                    : { scale: 1 }
              }
              transition={shake ? { duration: 0.4 } : { duration: 0.2 }}
            >
              <span className="login-card__label">昵称</span>
              <input
                className="login-card__input"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onFocus={() => setFocusedField('username')}
                onBlur={() => setFocusedField(null)}
                placeholder="你的称呼..."
                maxLength={20}
                autoFocus
              />
            </motion.div>

            {/* 密码输入框 —— 仪式感（实际不校验密码） */}
            <motion.div
              className="login-card__input-wrapper"
              animate={focusedField === 'password' ? { scale: 1.02 } : { scale: 1 }}
              transition={{ duration: 0.2 }}
            >
              <span className="login-card__label">密码</span>
              <input
                className="login-card__input"
                type={showPassword ? 'text' : 'password'}
                onFocus={() => setFocusedField('password')}
                onBlur={() => setFocusedField(null)}
                placeholder="随便输什么都行..."
                maxLength={20}
              />
              <button
                type="button"
                className="login-card__eye"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? '隐藏密码' : '显示密码'}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </motion.div>

            {/* 进入按钮 */}
            <motion.button
              type="submit"
              className="login-card__button"
              whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(139,92,246,0.4)' }}
              whileTap={{ scale: 0.98 }}
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="login-card__spinner" />
              ) : (
                <>
                  <LogIn size={18} />
                  <span>进 入</span>
                </>
              )}
            </motion.button>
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
