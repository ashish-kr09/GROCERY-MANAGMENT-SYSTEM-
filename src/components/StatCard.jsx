export default function StatCard({ icon, label, value, sub, tone = 'default', onClick }) {
  return (
    <div className={`stat-card tone-${tone} ${onClick ? 'clickable' : ''}`} onClick={onClick} role={onClick ? 'button' : undefined}>
      <div className="stat-top">
        <span className="stat-dot" aria-hidden="true" />
        <span className="stat-label">{label}</span>
        {icon && <span className="stat-icon">{icon}</span>}
      </div>
      <div className="stat-body">
        <div className="stat-value">{value}</div>
        {sub && <div className="stat-sub">{sub}</div>}
      </div>
    </div>
  )
}
