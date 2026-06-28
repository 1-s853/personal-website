import { useMemo, useState } from 'react';
import { projects } from '../data/projects';
import ProjectFilter from '../components/projects/ProjectFilter';
import ProjectCard from '../components/projects/ProjectCard';
import AnimatedSection from '../components/ui/AnimatedSection';
import SectionTitle from '../components/ui/SectionTitle';

const categories = ['all', 'web', 'mobile', 'ai', 'other'];

function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') {
      return projects;
    }

    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  return (
    <AnimatedSection className="page page--projects" as="section">
      <SectionTitle
        eyebrow="项目归档"
        title="一些做过的项目与正在进行的小实验"
        description="这里收集的是我愿意留下来的作品、练习和想法，它们不一定都很正式，但都代表了某一阶段真实在意的内容。"
      />
      <ProjectFilter
        categories={categories}
        activeCategory={activeCategory}
        onChange={setActiveCategory}
      />
      <div className="projects-grid">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </AnimatedSection>
  );
}

export default ProjectsPage;
