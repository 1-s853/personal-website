import HeroSection from '../components/hero/HeroSection';
import AboutSection from '../components/home/AboutSection';
import SkillsSection from '../components/home/SkillsSection';
import ExperienceSection from '../components/home/ExperienceSection';
import EducationSection from '../components/home/EducationSection';
import GitHubSection from '../components/home/GitHubSection';
import FeaturedProject from '../components/home/FeaturedProject';
import AchievementsSection from '../components/home/AchievementsSection';
import BlogPreview from '../components/home/BlogPreview';
import ContactSection from '../components/home/ContactSection';

function HomePage({ userName }) {
  return (
    <div className="page page--home">
      <HeroSection userName={userName} />
      <div className="home-grid">
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <EducationSection />
        <GitHubSection />
        <FeaturedProject />
        <AchievementsSection />
        <BlogPreview />
        <ContactSection />
      </div>
    </div>
  );
}

export default HomePage;
