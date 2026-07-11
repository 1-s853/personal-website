import { useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getAllPosts } from '../../utils/loadPosts';
import AnimatedSection from '../ui/AnimatedSection';
import BentoCard from '../ui/BentoCard';
import SectionTitle from '../ui/SectionTitle';
import TagBadge from '../ui/TagBadge';

function BlogPreview() {
  const posts = useMemo(() => getAllPosts(), []);

  return (
    <AnimatedSection className="home-grid__blog" as="section">
      <SectionTitle
        eyebrow="最近写了什么"
        title="最近的一些随手记录与阶段总结"
        description="不一定都很系统，有些只是当下想记下来、以后想再回头看的东西。"
      />
      <div className="blog-preview-grid">
        {posts.map((post) => (
          <Link key={post.slug} to={`/blog/${post.slug}`} style={{ display: 'block', minHeight: '100%' }}>
            <BentoCard className="blog-card" gridSpan="grid-span-2x1">
              <div className="blog-card__meta">
                <span>{post.date}</span>
                <span>{post.readingTime || ''}</span>
              </div>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              <div className="blog-card__tags">
                {post.tags.map((tag) => (
                  <TagBadge key={tag}>{tag}</TagBadge>
                ))}
              </div>
            </BentoCard>
          </Link>
        ))}
      </div>
      <Link className="section-link" to="/blog">
        查看全部文章
        <ArrowRight size={16} />
      </Link>
    </AnimatedSection>
  );
}

export default BlogPreview;
