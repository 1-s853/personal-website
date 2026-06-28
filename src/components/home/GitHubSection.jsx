import { GitFork, Star, BookOpen } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';
import SectionTitle from '../ui/SectionTitle';
import GlassCard from '../ui/GlassCard';
import { useGitHub } from '../../hooks/useGitHub';
import { profile } from '../../data/profile';

const LANGUAGE_COLORS = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  CSS: '#563d7c',
  HTML: '#e34c26',
  Vue: '#41b883',
  Shell: '#89e051',
  Rust: '#dea584',
  Go: '#00ADD8',
  Java: '#b07219',
};

function GitHubSection() {
  const { profile: ghProfile, repos, loading } = useGitHub(profile.githubUsername);

  if (!profile.githubUsername) {
    return (
      <AnimatedSection className="home-grid__github">
        <SectionTitle
          eyebrow="开源"
          heading="Open Source"
          description="配置 GitHub 用户名后自动展示个人开源项目和贡献数据"
        />
        <GlassCard className="bento-card" style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
          <p style={{ color: 'var(--fg-muted)' }}>
            在 <code style={{ color: 'var(--accent)' }}>src/data/profile.js</code> 中填写 <code>githubUsername</code> 即可启用此区域
          </p>
        </GlassCard>
      </AnimatedSection>
    );
  }

  return (
    <AnimatedSection className="home-grid__github">
      <SectionTitle eyebrow="开源" heading="Open Source" />
      <GlassCard className="bento-card">
        {/* GitHub Stats */}
        <div className="github-section__stats">
          <div className="github-stat">
            <BookOpen size={16} />
            <span>{ghProfile.public_repos} repos</span>
          </div>
          <div className="github-stat">
            <Star size={16} />
            <span>{ghProfile.followers} followers</span>
          </div>
          <div className="github-stat">
            <GitFork size={16} />
            <span>{ghProfile.following} following</span>
          </div>
        </div>

        {/* Repos */}
        {loading ? (
          <p style={{ color: 'var(--fg-muted)' }}>加载中...</p>
        ) : repos.length > 0 ? (
          <div className="github-repos">
            {repos.map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                className="github-repo-card"
              >
                <div className="github-repo-card__header">
                  <BookOpen size={16} style={{ color: 'var(--accent)' }} />
                  <span className="github-repo-card__name">{repo.name}</span>
                </div>
                <p className="github-repo-card__desc">
                  {repo.description || '暂无描述'}
                </p>
                <div className="github-repo-card__meta">
                  {repo.language && (
                    <span className="github-repo-card__lang">
                      <span
                        className="github-repo-card__dot"
                        style={{ background: LANGUAGE_COLORS[repo.language] || '#8b949e' }}
                      />
                      {repo.language}
                    </span>
                  )}
                  <span>
                    <Star size={14} style={{ verticalAlign: 'middle' }} /> {repo.stargazers_count}
                  </span>
                  <span>
                    <GitFork size={14} style={{ verticalAlign: 'middle' }} /> {repo.forks_count}
                  </span>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <p style={{ color: 'var(--fg-muted)' }}>
            暂无公开仓库数据，请检查 GitHub 用户名是否正确。
          </p>
        )}
      </GlassCard>
    </AnimatedSection>
  );
}

export default GitHubSection;
