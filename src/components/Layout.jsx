import { useState } from 'react'
import { NavLink, Link, Outlet, useLocation } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { StoreLogoIcon, NavSvgIcon } from './CategoryIcons'

const NAV = [
  { to: '/', label: 'Home', end: true },
  { to: '/products', label: 'Inventory' },
  { to: '/billing', label: 'Billing' },
  { to: '/customers', label: 'Customers' },
  { to: '/bills', label: 'Bills' },
  { to: '/reports', label: 'Reports' },
  { to: '/settings', label: 'Settings' },
]

const BOTTOM_TABS = [
  { to: '/', label: 'Home', end: true },
  { to: '/products', label: 'Stock' },
  { to: '/billing', label: 'Bill' },
  { to: '/customers', label: 'People' },
  { to: '/bills', label: 'Orders' },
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
    return item ? item.label : 'Home'
  })()

  return (
    <div className={`app-shell ${mobileOpen ? 'nav-open' : ''}`}>
      {/* Kede Clean Top Header */}
      <header className="kede-header no-print">
        <div className="kede-header-inner">
          <div className="kede-header-left">
            <button
              className="kede-circle-btn menu-btn"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Toggle menu"
            >
              ☰
            </button>
            <Link to="/" className="kede-brand" title={pageTitle}>
              <span className="kede-logo-badge">
                <StoreLogoIcon size={21} />
              </span>
              <span className="brand-text">
                <span className="brand-name">{settings.shopName}</span>
                <span className="brand-sub">Fresh Grocery Manager</span>
              </span>
            </Link>
          </div>

          <nav className="kede-nav" aria-label="Primary">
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

          <div className="kede-header-right">
            <button
              className="kede-circle-btn"
              onClick={() => setTheme(dark ? 'light' : 'dark')}
              aria-label="Toggle dark mode"
              title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {dark ? '☀️' : '🌙'}
            </button>
            <Link to="/billing" className="btn-kede-cta">
              <span>+ New Bill</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile slide-over drawer */}
      <aside className="mobile-drawer no-print" aria-label="Mobile navigation">
        <div className="drawer-head">
          <div className="kede-brand">
            <span className="kede-logo-badge">
              <StoreLogoIcon size={20} />
            </span>
            <span className="brand-text">
              <span className="brand-name">{settings.shopName}</span>
              <span className="brand-sub">Fresh Grocery Manager</span>
            </span>
          </div>
          <button className="kede-circle-btn" onClick={() => setMobileOpen(false)} aria-label="Close menu">×</button>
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
              <NavSvgIcon route={n.to} size={17} />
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
          <Link to="/billing" className="btn btn-primary btn-block btn-lg" onClick={() => setMobileOpen(false)}>
            + New Bill
          </Link>
        </div>
      </aside>

      <div className="sidebar-overlay no-print" onClick={() => setMobileOpen(false)} />

      <div className="main">
        <main className="content">
          <Outlet />
        </main>

        <footer className="app-footer no-print">
          <span><strong>{settings.shopName}</strong> · Fresh Grocery Management</span>
          <span className="muted">Offline-first · data stays in your browser</span>
        </footer>
      </div>

      {/* Kede-style 5-Tab Bottom Navigation on Mobile */}
      <nav className="kede-bottom-nav no-print" aria-label="Quick navigation">
        {BOTTOM_TABS.map((tab) => (
          <NavLink
            key={tab.to}
            to={tab.to}
            end={tab.end}
            className={({ isActive }) => `kede-tab-item ${isActive ? 'active' : ''}`}
          >
            <NavSvgIcon route={tab.to} size={20} />
            <span>{tab.label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
