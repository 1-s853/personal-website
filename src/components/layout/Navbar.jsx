import { Link, NavLink } from 'react-router-dom';
import { LogOut, Menu, Moon, Sun } from 'lucide-react';
import { profile } from '../../data/profile';

const navItems = [
  { label: '首页', to: '/' },
  { label: '作品', to: '/projects' },
  { label: '博客', to: '/blog' },
  { label: '联系', to: '/contact' },
];

function Navbar({ userName, theme, onToggleTheme, onLogout }) {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="site-logo" to="/">
          {profile.brand}
        </Link>
        <nav className="site-nav" aria-label="主导航">
          {navItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              className={({ isActive }) =>
                `site-nav__link ${isActive ? 'site-nav__link--active' : ''}`.trim()
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="site-nav__right">
          {userName && (
            <>
              <span className="site-nav__user">你好，{userName}</span>
              <button
                className="theme-toggle"
                onClick={onLogout}
                aria-label="退出登录"
                title="退出登录"
              >
                <LogOut size={16} />
              </button>
            </>
          )}
          <button
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? '切换到亮色模式' : '切换到暗色模式'}
            title={theme === 'dark' ? '亮色模式' : '暗色模式'}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className="menu-button" type="button" aria-label="打开导航菜单">
            <Menu size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
