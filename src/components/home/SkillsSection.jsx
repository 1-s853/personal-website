import { useRef, useState, useEffect } from 'react';
import AnimatedSection from '../ui/AnimatedSection';
import SectionTitle from '../ui/SectionTitle';
import GlassCard from '../ui/GlassCard';
import { skillCategories } from '../../data/skills';

function SkillBar({ name, level }) {
  const [width, setWidth] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setWidth(level);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [level]);

  return (
    <div className="skill-progress" ref={ref}>
      <span className="tag-badge">{name}</span>
      <div className="skill-progress__bar">
        <div
          className="skill-progress__fill"
          style={{ width: `${width}%` }}
        />
      </div>
      <span className="skill-progress__label">{level}%</span>
    </div>
  );
}

function SkillsSection() {
  return (
    <AnimatedSection className="home-grid__skills">
      <SectionTitle
        eyebrow="技术栈"
        heading="Skills & Tech Stack"
        description="日常使用频率高、投入时间多的技术方向"
      />
      <GlassCard className="bento-card">
        <div className="skills-groups">
          {skillCategories.map((cat) => (
            <div className="skills-group" key={cat.id}>
              <h3>{cat.title}</h3>
              <div className="skills-group__items">
                {cat.skills.map((skill) => (
                  <SkillBar key={skill.name} name={skill.name} level={skill.level} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </AnimatedSection>
  );
}

export default SkillsSection;
