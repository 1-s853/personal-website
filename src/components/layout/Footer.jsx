import { CodeXml, GitFork, Mail, Tv } from 'lucide-react';
import { profile } from '../../data/profile';

const iconMap = {
  GitHub: CodeXml,
  Gitee: GitFork,
  B站: Tv,
};

function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="site-footer__content glass-card">
        <p className="site-footer__eyebrow">联系</p>
        <h2 className="site-footer__title">这是我用来记录、展示和整理兴趣的个人角落</h2>
        <p className="site-footer__description">
          如果你也喜欢前端、设计、写作或折腾新东西，欢迎来信交流。
        </p>
        <a className="button button--primary" href={`mailto:${profile.email}`}>
          <Mail size={18} />
          {profile.email}
        </a>
        <div className="site-footer__links">
          {profile.socialLinks.map((link) => {
            const Icon = iconMap[link.label] ?? PencilLine;

            return (
              <a key={link.label} href={link.href} target="_blank" rel="noreferrer" aria-label={link.label}>
                <Icon size={16} />
                {link.label}
              </a>
            );
          })}
        </div>
        <p className="site-footer__copyright">© 2026 {profile.name}. 仅作为个人记录与展示使用。</p>
      </div>
    </footer>
  );
}

export default Footer;
