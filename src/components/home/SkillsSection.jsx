import { skills } from '../../data/skills';
import AnimatedSection from '../ui/AnimatedSection';
import BentoCard from '../ui/BentoCard';
import SectionTitle from '../ui/SectionTitle';
import TagBadge from '../ui/TagBadge';

function SkillsSection() {
  return (
    <AnimatedSection className="home-grid__skills" as="section">
      <BentoCard className="skills-card" gridSpan="grid-span-2x2">
        <SectionTitle
          eyebrow="平时常用"
          title="这些是我平时最常用、也最愿意继续打磨的技术栈"
          description="没有刻意做成能力售卖页面，只是把日常使用频率高、投入时间多的方向整理出来，方便自己回顾，也方便访客快速了解我在做什么。"
        />
        <div className="skills-groups">
          {skills.map((group) => (
            <div key={group.category} className="skills-group">
              <h3>{group.category}</h3>
              <div className="skills-group__items">
                {group.items.map((item) => (
                  <TagBadge key={item.name} active={item.highlight}>
                    {item.name}
                    <span className="tag-badge__meta">{item.level}</span>
                  </TagBadge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </BentoCard>
    </AnimatedSection>
  );
}

export default SkillsSection;
