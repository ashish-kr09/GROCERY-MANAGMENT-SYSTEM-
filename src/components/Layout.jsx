import { useState } from 'react'
import { NavLink, Link, Outlet, useLocation } from 'react-router-dom'
import { useStore } from '../context/StoreContext'

const NAV = [
  { to: '/', label: 'Dashboard', icon: '▦', end: true },
  { to: '/customers', label: 'Customers', icon: '👥' },
  { to: '/products', label: 'Inventory', icon: '📦' },
  { to: '/billing', label: 'New Bill', icon: '🧾' },
  { to: '/bills', label: 'Bills', icon: '📄' },
  { to: '/reports', label: 'Reports', icon: '📊' },
  { to: '/settings', label: 'Settings', icon: '⚙' },
]

export default function Layout() {
  const { settings, setTheme, lowStockProducts, customers, bills } = useStore()
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const dark = settings.theme === 'dark'

  const pageTitle = (() => {
    const item = NAV.find((n) => (n.end ? location.pathname === '/' : location.pathname.startsWith(n.to)))
    if (location.pathname.startsWith('/customers')) return 'Customers'
    if (location.pathname.startsWith('/products')) return 'Inventory'
    if (location.pathname.startsWith('/billing')) return 'Billing'
    if (location.pathname.startsWith('/bills')) return 'Bills'
    return item ? item.label : 'Dashboard'
  })()

  return (
    <div className={`app-shell ${mobileOpen ? 'nav-open' : ''}`}>
      {/* Orbid 3-Zone Floating Header */}
      <header className="orbid-header no-print">
        <div className="orbid-header-inner">
          <div className="orbid-header-left">
            <button
              className="icon-btn menu-btn"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Toggle menu"
            >
              ☰
            </button>
            <Link to="/" className="brand-pill" title={pageTitle}>
              <span className="brand-mark">🛒</span>
              <span className="brand-text">
                <span className="brand-name">{settings.shopName}</span>
                <span className="brand-sub">Grocery Management</span>
              </span>
            </Link>
          </div>

          <nav className="nav-pill" aria-label="Primary">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.end}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                <span className="nav-label">{n.label}</span>
                {n.to === '/customers' && customers.length > 0 && <span className="nav-badge">{customers.length}</span>}
                {n.to === '/products' && lowStockProducts.length > 0 && (
                  <span className="nav-badge warn">{lowStockProducts.length}</span>
                )}
                {n.to === '/bills' && bills.length > 0 && <span className="nav-badge">{bills.length}</span>}
              </NavLink>
            ))}
          </nav>

          <div className="orbid-header-right">
            <button
              className="icon-btn theme-btn"
              onClick={() => setTheme(dark ? 'light' : 'dark')}
              aria-label="Toggle dark mode"
              title="Toggle dark mode"
            >
              {dark ? '☀️' : '🌙'}
            </button>
            <Link to="/billing" className="btn btn-orbid-cta">
              <span>+ New Bill</span>
              <span className="cta-arrow" aria-hidden="true">↪</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile slide-over drawer */}
      <aside className="mobile-drawer no-print" aria-label="Mobile navigation">
        <div className="drawer-head">
          <div className="brand-pill flat">
            <span className="brand-mark">🛒</span>
            <span className="brand-text">
              <span className="brand-name">{settings.shopName}</span>
              <span className="brand-sub">Grocery Management</span>
            </span>
          </div>
          <button className="icon-btn" onClick={() => setMobileOpen(false)} aria-label="Close menu">×</button>
        </div>
        <nav className="drawer-nav">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.end}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              <span className="nav-icon">{n.icon}</span>
              <span className="nav-label">{n.label}</span>
              {n.to === '/customers' && customers.length > 0 && <span className="nav-badge">{customers.length}</span>}
              {n.to === '/products' && lowStockProducts.length > 0 && (
                <span className="nav-badge warn">{lowStockProducts.length}</span>
              )}
              {n.to === '/bills' && bills.length > 0 && <span className="nav-badge">{bills.length}</span>}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-footer">
          <Link to="/billing" className="btn btn-primary btn-block" onClick={() => setMobileOpen(false)}>
            + New Bill <span className="cta-arrow" aria-hidden="true">↪</span>
          </Link>
        </div>
      </aside>

      <div className="sidebar-overlay no-print" onClick={() => setMobileOpen(false)} />

      <div className="main">
        <main className="content">
          <Outlet />
        </main>

        <footer className="app-footer no-print">
          <span>{settings.shopName}</span>
          <span className="muted">Offline-first · data stays in your browser</span>
        </footer>
      </div>
    </div>
  )
}
