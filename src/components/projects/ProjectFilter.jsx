function ProjectFilter({ categories, activeCategory, onChange }) {
  return (
    <div className="project-filter" role="tablist" aria-label="项目分类筛选">
      {categories.map((category) => {
        const isActive = activeCategory === category;
        const labelMap = {
          all: '全部',
          web: '网页',
          mobile: '移动端',
          ai: 'AI',
          other: '其他',
        };

        return (
          <button
            key={category}
            type="button"
            className={`project-filter__button ${isActive ? 'project-filter__button--active' : ''}`.trim()}
            onClick={() => onChange(category)}
          >
            {labelMap[category]}
          </button>
        );
      })}
    </div>
  );
}

export default ProjectFilter;
