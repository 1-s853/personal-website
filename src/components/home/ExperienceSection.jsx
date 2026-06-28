import AnimatedSection from '../ui/AnimatedSection';
import SectionTitle from '../ui/SectionTitle';
import GlassCard from '../ui/GlassCard';
import TagBadge from '../ui/TagBadge';
import { experiences } from '../../data/experience';

function ExperienceSection() {
  return (
    <AnimatedSection className="home-grid__experience">
      <SectionTitle eyebrow="经历" heading="Work Experience" />
      <GlassCard className="bento-card">
        <div className="timeline">
          {experiences.map((exp) => (
            <div className="timeline-item" key={exp.id}>
              <div className="timeline-item__header">
                <h3 className="timeline-item__title">{exp.title}</h3>
                <span className="timeline-item__date">{exp.period}</span>
              </div>
              <p className="timeline-item__org">{exp.organization}</p>
              <p className="timeline-item__desc">{exp.description}</p>
              <div className="about-card__meta">
                {exp.tags.map((tag) => (
                  <TagBadge key={tag}>{tag}</TagBadge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </AnimatedSection>
  );
}

export default ExperienceSection;
