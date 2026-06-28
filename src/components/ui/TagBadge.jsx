function TagBadge({ children, active = false }) {
  return (
    <span className={`tag-badge ${active ? 'tag-badge--active' : ''}`.trim()}>
      {children}
    </span>
  );
}

export default TagBadge;
