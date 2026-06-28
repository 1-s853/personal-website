import { Link, NavLink } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { profile } from '../../data/profile';

const navItems = [
  { label: '首页', to: '/' },
  { label: '作品', to: '/projects' },
  { label: '博客', to: '/blog' },
  { label: '关于', to: '/#about' },
  { label: '联系', to: '/#contact' },
];

function Navbar({ userName }) {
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
            <span className="site-nav__user">
              你好，{userName}
            </span>
          )}
          <button className="menu-button" type="button" aria-label="打开导航菜单">
            <Menu size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
