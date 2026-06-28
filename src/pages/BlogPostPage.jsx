import { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { blogPosts } from '../data/blog-posts';
import AnimatedSection from '../components/ui/AnimatedSection';
import TagBadge from '../components/ui/TagBadge';

function ContentBlock({ block }) {
  if (block.type === 'heading') {
    return <h2 className="post-detail__heading">{block.text}</h2>;
  }
  return <p>{block.text}</p>;
}

function BlogPostPage() {
  const { slug } = useParams();

  const post = useMemo(() => blogPosts.find((item) => item.slug === slug), [slug]);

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

        <div className="post-detail__body">
          {post.content.map((block, index) => (
            <ContentBlock key={index} block={block} />
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}

export default BlogPostPage;
