import { Code2, Sparkles } from 'lucide-react';
import { profile } from '../../data/profile';
import AnimatedSection from '../ui/AnimatedSection';
import BentoCard from '../ui/BentoCard';
import TagBadge from '../ui/TagBadge';

function AboutSection() {
  return (
    <AnimatedSection id="about" className="home-grid__about" as="section">
      <BentoCard className="about-card" gridSpan="grid-span-2x1">
        <div className="about-card__avatar" aria-hidden="true">
          <Sparkles size={28} />
        </div>
        <div className="about-card__content">
          <p className="card-eyebrow">关于这里</p>
          <h3>{profile.role}</h3>
          {profile.longIntro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <div className="about-card__meta">
            <TagBadge active>{profile.location}</TagBadge>
            <TagBadge>
              <Code2 size={14} />
              长期个人项目
            </TagBadge>
          </div>
        </div>
      </BentoCard>
    </AnimatedSection>
  );
}

export default AboutSection;
