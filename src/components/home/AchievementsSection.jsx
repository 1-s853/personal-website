import {
  Cloud, Globe, Languages,
  Star, Trophy, Zap, Award
} from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';
import SectionTitle from '../ui/SectionTitle';
import GlassCard from '../ui/GlassCard';
import { achievements } from '../../data/achievements';

const iconMap = {
  cloud: Cloud,
  github: Globe,
  language: Languages,
  globe: Globe,
  trophy: Trophy,
  star: Star,
  zap: Zap,
};

function AchievementCard({ achievement }) {
  const Icon = iconMap[achievement.icon] || Award;

  return (
    <div className="achievement-card">
      <div className="achievement-card__icon">
        <Icon size={28} strokeWidth={1.5} />
      </div>
      <h3 className="achievement-card__title">{achievement.title}</h3>
      <p className="achievement-card__org">{achievement.organization}</p>
    </div>
  );
}

function AchievementsSection() {
  return (
    <AnimatedSection className="home-grid__achievements">
      <SectionTitle
        eyebrow="成就"
        heading="Achievements & Certifications"
        description="一些在学习和工作中获得的认可"
      />
      <GlassCard className="bento-card">
        <div className="achievements-grid">
          {achievements.map((item) => (
            <AchievementCard key={item.id} achievement={item} />
          ))}
        </div>
      </GlassCard>
    </AnimatedSection>
  );
}

export default AchievementsSection;
