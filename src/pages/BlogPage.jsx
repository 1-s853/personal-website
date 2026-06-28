import { blogPosts } from '../data/blog-posts';
import BlogCard from '../components/blog/BlogCard';
import AnimatedSection from '../components/ui/AnimatedSection';
import SectionTitle from '../components/ui/SectionTitle';

function BlogPage() {
  return (
    <AnimatedSection className="page page--blog" as="section">
      <SectionTitle
        eyebrow="随手写写"
        title="一些关于开发、设计和日常折腾的记录"
        description="这里更多是个人笔记和阶段性总结，写给未来的自己，也顺便分享给刚好路过的人。"
      />
      <div className="blog-list">
        {blogPosts.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>
    </AnimatedSection>
  );
}

export default BlogPage;
