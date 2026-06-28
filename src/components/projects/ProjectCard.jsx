import { ArrowUpRight } from 'lucide-react';
import BentoCard from '../ui/BentoCard';
import TagBadge from '../ui/TagBadge';

function ProjectCard({ project }) {
  return (
    <BentoCard className="project-card" gridSpan="grid-span-1x1">
      <div className="project-card__cover" role="img" aria-label={project.title} />
      <div className="project-card__content">
        <div className="project-card__meta">
          <span>{project.year}</span>
          <span>{project.category.toUpperCase()}</span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="project-card__tags">
          {project.tags.map((tag) => (
            <TagBadge key={tag}>{tag}</TagBadge>
          ))}
        </div>
        <div className="project-card__links">
          {project.liveUrl && project.liveUrl !== '#' && (
            <a href={project.liveUrl}>
              看看页面
              <ArrowUpRight size={16} />
            </a>
          )}
          {project.codeUrl && project.codeUrl !== '#' && (
            <a href={project.codeUrl}>
              翻翻代码
              <ArrowUpRight size={16} />
            </a>
          )}
        </div>
      </div>
    </BentoCard>
  );
}

export default ProjectCard;
