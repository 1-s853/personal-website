function SectionTitle({ eyebrow, title, description, align = 'left' }) {
  const alignmentClass = align === 'center' ? 'section-title section-title--center' : 'section-title';

  return (
    <div className={alignmentClass}>
      {eyebrow ? <p className="section-title__eyebrow">{eyebrow}</p> : null}
      <h2 className="section-title__heading">{title}</h2>
      {description ? <p className="section-title__description">{description}</p> : null}
    </div>
  );
}

export default SectionTitle;
