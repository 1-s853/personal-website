import { Link } from 'react-router-dom';
import BentoCard from '../ui/BentoCard';
import TagBadge from '../ui/TagBadge';

function BlogCard({ post }) {
  return (
    <Link to={`/blog/${post.slug}`} style={{ display: 'block', minHeight: '100%' }}>
      <BentoCard className="blog-list-card" gridSpan="grid-span-2x1">
        <div className="blog-list-card__meta">
          <span>{post.date}</span>
          <span>{post.readingTime}</span>
        </div>
        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>
        <div className="blog-list-card__tags">
          {post.tags.map((tag) => (
            <TagBadge key={tag}>{tag}</TagBadge>
          ))}
        </div>
      </BentoCard>
    </Link>
  );
}

export default BlogCard;
