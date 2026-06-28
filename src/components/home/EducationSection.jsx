import AnimatedSection from '../ui/AnimatedSection';
import SectionTitle from '../ui/SectionTitle';
import GlassCard from '../ui/GlassCard';
import { education } from '../../data/education';

function EducationSection() {
  return (
    <AnimatedSection className="home-grid__education">
      <SectionTitle eyebrow="学习" heading="Education" />
      <GlassCard className="bento-card">
        <div className="timeline">
          {education.map((edu) => (
            <div className="timeline-item" key={edu.id}>
              <div className="timeline-item__header">
                <h3 className="timeline-item__title">{edu.degree}</h3>
                <span className="timeline-item__date">{edu.period}</span>
              </div>
              <p className="timeline-item__org">{edu.school}</p>
              <p className="timeline-item__desc">{edu.description}</p>
            </div>
          ))}
        </div>
      </GlassCard>
    </AnimatedSection>
  );
}

export default EducationSection;
