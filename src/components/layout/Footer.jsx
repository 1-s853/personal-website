import { CodeXml, GitFork, Tv } from 'lucide-react';
import { profile } from '../../data/profile';

const iconMap = {
  GitHub: CodeXml,
  Gitee: GitFork,
  B站: Tv,
};

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__content glass-card">
        <p className="site-footer__eyebrow">关于本站</p>
        <h2 className="site-footer__title">一个记录、展示和整理兴趣的个人角落</h2>
        <p className="site-footer__description">
          如果你也喜欢前端、设计、写作或折腾新东西，欢迎交流。
        </p>
        <div className="site-footer__links">
          {profile.socialLinks.map((link) => {
            const Icon = iconMap[link.label];
            if (!Icon) return null;

            return (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                aria-label={link.label}
                className="button button--secondary"
                style={{ borderColor: 'var(--border)' }}
              >
                <Icon size={16} />
                {link.label}
              </a>
            );
          })}
        </div>
        <p className="site-footer__copyright">
          © 2026 {profile.name}. Built with React + Vite + Tailwind.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
