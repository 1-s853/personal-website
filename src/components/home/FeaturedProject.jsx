import { ArrowUpRight } from 'lucide-react';
import { projects } from '../../data/projects';
import AnimatedSection from '../ui/AnimatedSection';
import BentoCard from '../ui/BentoCard';
import SectionTitle from '../ui/SectionTitle';
import TagBadge from '../ui/TagBadge';

const featuredProject = projects.find((project) => project.featured) ?? projects[0];
const secondaryProjects = projects.filter((project) => project.id !== featuredProject.id).slice(0, 3);

function FeaturedProject() {
  return (
    <AnimatedSection className="home-grid__projects" as="section">
      <div className="featured-project-layout">
        <BentoCard className="featured-project" gridSpan="grid-span-2x2">
          <div className="featured-project__image" role="img" aria-label={featuredProject.title} />
          <div className="featured-project__overlay" />
          <div className="featured-project__content">
            <SectionTitle
              eyebrow="最近在做"
              title={featuredProject.title}
              description={featuredProject.summary}
            />
            <p>{featuredProject.description}</p>
            <div className="featured-project__tags">
              {featuredProject.tags.map((tag) => (
                <TagBadge key={tag}>{tag}</TagBadge>
              ))}
            </div>
            <div className="featured-project__links">
              {featuredProject.liveUrl && featuredProject.liveUrl !== '#' && (
                <a href={featuredProject.liveUrl}>
                  看看页面
                  <ArrowUpRight size={16} />
                </a>
              )}
              {featuredProject.codeUrl && featuredProject.codeUrl !== '#' && (
                <a href={featuredProject.codeUrl}>
                  翻翻代码
                  <ArrowUpRight size={16} />
                </a>
              )}
            </div>
          </div>
        </BentoCard>

        <div className="project-preview-list">
          {secondaryProjects.map((project) => (
            <BentoCard key={project.id} className="project-preview-card" gridSpan="grid-span-1x1">
              <p className="card-eyebrow">{project.year}</p>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-preview-card__tags">
                {project.tags.slice(0, 2).map((tag) => (
                  <TagBadge key={tag}>{tag}</TagBadge>
                ))}
              </div>
            </BentoCard>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}

export default FeaturedProject;
