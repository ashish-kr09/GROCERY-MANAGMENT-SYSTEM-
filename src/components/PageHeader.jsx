export default function PageHeader({ title, subtitle, actions, icon, eyebrow }) {
  return (
    <section className="page-header kede-hero no-print">
      <div className="page-header-text">
        {icon && <span className="page-icon">{icon}</span>}
        <div>
          {eyebrow && <div className="page-eyebrow">{eyebrow}</div>}
          <h1 className="page-title">{title}</h1>
          {subtitle && <p className="page-subtitle">{subtitle}</p>}
        </div>
      </div>
      {actions && <div className="page-actions">{actions}</div>}
    </section>
  )
}
