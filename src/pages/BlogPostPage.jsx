import { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getPostBySlug } from '../utils/loadPosts';
import AnimatedSection from '../components/ui/AnimatedSection';
import TagBadge from '../components/ui/TagBadge';

function BlogPostPage() {
  const { slug } = useParams();

  const post = useMemo(() => getPostBySlug(slug), [slug]);

  if (!post) {
    return (
      <section className="page page--detail">
        <div className="empty-state glass-card">
          <p className="card-eyebrow">暂未整理</p>
          <h1>这篇文章还没有准备好</h1>
          <p>
            当前阶段优先把站点本身慢慢搭起来，后面再把文章内容一点点补进来。
          </p>
          <Link to="/blog" className="section-link" style={{ marginTop: '1.5rem', display: 'inline-flex' }}>
            ← 返回博客列表
          </Link>
        </div>
      </section>
    );
  }

  return (
    <AnimatedSection className="page page--detail" as="article">
      <div className="post-detail glass-card">
        <p className="card-eyebrow">{post.date} · {post.readingTime}</p>
        <h1>{post.title}</h1>
        <p className="post-detail__lead">{post.excerpt}</p>

        <div className="post-detail__tags">
          {post.tags.map((tag) => (
            <TagBadge key={tag}>{tag}</TagBadge>
          ))}
        </div>

        <div
          className="post-detail__body"
          dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        />
      </div>
    </AnimatedSection>
  );
}

export default BlogPostPage;
