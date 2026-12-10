// Renders trailing word in editorial italic serif without altering text content.
function renderEditorialTitle(title) {
  if (typeof title !== 'string') return title
  const idx = title.lastIndexOf(' ')
  if (idx === -1) return title
  return (
    <>
      {title.slice(0, idx)}{' '}
      <em className="serif-italic">{title.slice(idx + 1)}</em>
    </>
  )
}

export default function PageHeader({ title, subtitle, actions, icon }) {
  return (
    <section className="page-header orbid-hero-band no-print">
      <div className="page-header-text">
        <h1 className="page-title">
          {icon && <span className="page-icon">{icon}</span>}
          <span>{renderEditorialTitle(title)}</span>
        </h1>
        {subtitle && <p className="page-subtitle">{subtitle}</p>}
      </div>
      {actions && <div className="page-actions">{actions}</div>}
    </section>
  )
}
