import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Eye, EyeOff, LogIn, RefreshCw, User } from 'lucide-react';
import VantaBackground from '../ui/VantaBackground';
import t from '../../i18n/translations';

// DiceBear 头像 URL（通过服务器代理，解决中国大陆访问问题）
function getAvatarUrl(name) {
  const seed = name || 'visitor';
  return `/dicebear/9.x/bottts-neutral/svg?seed=${encodeURIComponent(seed)}&backgroundColor=8B5CF6,06B6D4,1e1b4b,0f172a`;
}

// 头像粒子环
function AvatarParticles() {
  return (
    <div className="avatar-particles" aria-hidden="true">
      {Array.from({ length: 18 }).map((_, i) => {
        const angle = (i / 18) * Math.PI * 2;
        const radius = 47; // 略大于头像半径(44px)
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        const size = 3 + (i % 3) * 2;
        return (
          <motion.div
            key={i}
            className="avatar-particle"
            style={{
              left: `calc(50% + ${x}px)`,
              top: `calc(50% + ${y}px)`,
              width: size,
              height: size,
            }}
            animate={{
              opacity: [0.15, 1, 0.15],
              scale: [0.6, 1.4, 0.6],
            }}
            transition={{
              duration: 2.5 + (i % 3) * 0.8,
              repeat: Infinity,
              delay: i * 0.12,
              ease: 'easeInOut',
            }}
          />
        );
      })}
    </div>
  );
}

function LoginModal({ onSuccess, onBack, lang }) {
  const [username, setUsername] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [shake, setShake] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [avatarSeed, setAvatarSeed] = useState(() => Date.now().toString(36));
  const [avatarUrl, setAvatarUrl] = useState(() => getAvatarUrl('visitor'));

  // 用户名变化时更新头像
  useEffect(() => {
    const trimmed = username.trim();
    setAvatarUrl(getAvatarUrl(trimmed || 'visitor'));
  }, [username]);

  // 刷新随机头像
  const refreshAvatar = useCallback(() => {
    setAvatarSeed(Date.now().toString(36));
    setAvatarUrl(getAvatarUrl(username.trim() || `visitor-${Date.now()}`));
  }, [username]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = username.trim();
    if (!name) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      localStorage.setItem(
        'zyz_user',
        JSON.stringify({
          name,
          avatar: getAvatarUrl(name),
          loginAt: Date.now(),
        })
      );
      setIsLoading(false);
      onSuccess();
    }, 800);
  };

  return (
    <motion.div
      className="splash-screen splash-screen--login"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Vanta 3D 背景 */}
      <VantaBackground className="splash-screen__bg" color={0x6366f1} backgroundColor={0x060612} />

      <div className="splash-screen__content">
        <motion.div
          className="login-card"
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* 头像区域 */}
          <div className="login-card__avatar-area">
            {/* 粒子环绕头像 */}
            <AvatarParticles />

            <motion.div
              className="login-card__avatar-ring"
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            >
              <svg width="104" height="104" viewBox="0 0 104 104" fill="none">
                <circle cx="52" cy="52" r="50" stroke="url(#avatarRingGrad)" strokeWidth="1.5" strokeDasharray="6 4" />
                <defs>
                  <linearGradient id="avatarRingGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#8B5CF6" />
                    <stop offset="100%" stopColor="#06B6D4" />
                  </linearGradient>
                </defs>
              </svg>
            </motion.div>

            <motion.div
              className="login-card__avatar"
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 300, damping: 15 }}
            >
              <img
                src={avatarUrl}
                alt={lang === 'zh' ? '头像' : 'Avatar'}
                className="login-card__avatar-img"
              />
              <button
                className="login-card__avatar-refresh"
                onClick={refreshAvatar}
                aria-label={t[lang].login.changeAvatar}
                title={t[lang].login.changeAvatar}
                type="button"
              >
                <RefreshCw size={11} />
              </button>
            </motion.div>

            <motion.p
              className="login-card__avatar-hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              {t[lang].login.avatarHint}
            </motion.p>
          </div>

          {/* 标题 */}
          <div className="login-card__header">
            <h2>{t[lang].login.title}</h2>
            <p>{t[lang].login.subtitle}</p>
          </div>

          {/* 表单 */}
          <form className="login-card__form" onSubmit={handleSubmit}>
            {/* 昵称输入 */}
            <motion.div
              className={`login-card__input-wrapper ${shake ? 'login-card__input-wrapper--shake' : ''}`}
              animate={shake ? { x: [0, -6, 6, -6, 6, -3, 0] } : { scale: 1 }}
              transition={shake ? { duration: 0.4 } : { duration: 0.2 }}
            >
              <span className="login-card__label">
                <User size={11} style={{ marginRight: 4 }} />
                {t[lang].login.nickname}
              </span>
              <input
                className="login-card__input"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onFocus={() => {}}
                onBlur={() => {}}
                placeholder={t[lang].login.nicknamePlaceholder}
                maxLength={20}
                autoFocus
              />
            </motion.div>

            {/* 密码输入（仪式感） */}
            <motion.div
              className="login-card__input-wrapper"
              whileFocus={{ scale: 1 }}
            >
              <span className="login-card__label">{t[lang].login.password}</span>
              <input
                className="login-card__input"
                type={showPassword ? 'text' : 'password'}
                placeholder={t[lang].login.passwordPlaceholder}
                maxLength={20}
              />
              <button
                type="button"
                className="login-card__eye"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? (lang === 'zh' ? '隐藏密码' : 'Hide') : (lang === 'zh' ? '显示密码' : 'Show')}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </motion.div>

            {/* 进入按钮 */}
            <motion.button
              type="submit"
              className="login-card__button"
              whileHover={{ scale: 1.03, boxShadow: '0 0 40px rgba(139,92,246,0.55)' }}
              whileTap={{ scale: 0.97 }}
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="login-card__spinner" />
              ) : (
                <>
                  <LogIn size={18} />
                  <span>{t[lang].login.enter}</span>
                </>
              )}
            </motion.button>
          </form>

          {/* 返回 */}
          <motion.button
            className="login-card__back"
            onClick={onBack}
            whileHover={{ x: -3, color: '#94A3B8' }}
          >
            <ArrowLeft size={14} />
            {t[lang].login.back}
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default LoginModal;
