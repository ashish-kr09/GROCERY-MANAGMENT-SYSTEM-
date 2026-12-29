import { useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import PageHeader from '../components/PageHeader'
import StatCard from '../components/StatCard'
import BarChart from '../components/BarChart'
import { CategoryIcon } from '../components/CategoryIcons'
import { money, num, formatDate, shortDay, todayISO, lastNDays } from '../utils/format'

function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good Morning'
  if (h < 17) return 'Good Afternoon'
  return 'Good Evening'
}

export default function Dashboard() {
  const { settings, customers, products, bills, lowStockProducts } = useStore()
  const navigate = useNavigate()
  const sym = settings.currencySymbol
  const today = todayISO()

  const stats = useMemo(() => {
    const totalSales = bills.reduce((s, b) => s + num(b.total), 0)
    const todaySales = bills.filter((b) => b.date === today).reduce((s, b) => s + num(b.total), 0)
    const todayBills = bills.filter((b) => b.date === today).length
    const outstanding = bills.reduce((s, b) => s + num(b.balance), 0)
    const paidTotal = bills.reduce((s, b) => s + num(b.amountPaid), 0)
    const avgBill = bills.length ? totalSales / bills.length : 0
    return { totalSales, todaySales, todayBills, outstanding, paidTotal, avgBill }
  }, [bills, today])

  const categorySummary = useMemo(() => {
    const counts = new Map()
    for (const p of products) {
      const cat = p.category || 'Other'
      counts.set(cat, (counts.get(cat) || 0) + 1)
    }
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([name, count]) => ({ name, count }))
  }, [products])

  const salesSeries = useMemo(() => {
    const days = lastNDays(14)
    const totals = new Map(days.map((d) => [d, 0]))
    for (const b of bills) {
      if (totals.has(b.date)) totals.set(b.date, totals.get(b.date) + num(b.total))
    }
    return days.map((d) => ({
      label: shortDay(d),
      value: Math.round((totals.get(d) || 0) * 100) / 100,
    }))
  }, [bills])

  const topProducts = useMemo(() => {
    const map = new Map()
    for (const b of bills) {
      for (const it of b.items || []) {
        const cur = map.get(it.name) || { name: it.name, qty: 0, revenue: 0 }
        cur.qty += num(it.qty)
        cur.revenue += num(it.qty) * num(it.price)
        map.set(it.name, cur)
      }
    }
    return [...map.values()].sort((a, b) => b.revenue - a.revenue).slice(0, 5)
  }, [bills])

  const recentBills = useMemo(
    () => [...bills].sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || '')).slice(0, 6),
    [bills],
  )

  return (
    <div className="page">
      <PageHeader
        eyebrow={`${getGreeting()} · ${formatDate(today)}`}
        title={settings.shopName}
        subtitle={settings.tagline || 'Fresh groceries, smart inventory & effortless billing.'}
        icon="🥬"
        actions={
          <>
            <Link to="/products" className="btn btn-ghost">Browse Stock</Link>
            <Link to="/billing" className="btn btn-primary">+ New Bill</Link>
          </>
        }
      />

      {/* Kede-style Horizontal Category Icon Strip */}
      <section aria-label="Categories">
        <div className="section-head-row">
          <h2 className="section-title">Categories</h2>
          <Link to="/products" className="kede-arrow-btn" title="View all products" aria-label="View all products">→</Link>
        </div>
        <div className="category-strip">
          <Link to="/products" className="category-tile active">
            <CategoryIcon category="all" size={26} />
            <span className="category-tile-label">All Items</span>
            <span className="category-tile-count">{products.length} items</span>
          </Link>
          {categorySummary.map((cat) => (
            <Link
              key={cat.name}
              to={`/products?category=${encodeURIComponent(cat.name)}`}
              className="category-tile"
            >
              <CategoryIcon category={cat.name} size={26} />
              <span className="category-tile-label">{cat.name}</span>
              <span className="category-tile-count">{cat.count} items</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Key Metrics */}
      <div className="stat-grid">
        <StatCard icon="📈" label="Today's sales" value={money(stats.todaySales, sym)} sub={`${stats.todayBills} bills today`} tone="green" />
        <StatCard icon="👥" label="Customers" value={customers.length} sub="active records" tone="blue" onClick={() => navigate('/customers')} />
        <StatCard icon="📦" label="Products" value={products.length} sub={`${lowStockProducts.length} low on stock`} tone="amber" onClick={() => navigate('/products')} />
        <StatCard icon="⏳" label="Outstanding" value={money(stats.outstanding, sym)} sub="unpaid balances" tone="rose" onClick={() => navigate('/bills')} />
        <StatCard icon="🧾" label="Avg. bill" value={money(stats.avgBill, sym)} sub="per invoice" tone="violet" />
      </div>

      {/* Revenue Highlight Card + Sales Bar Chart */}
      <div className="grid-2">
        <div className="card">
          <div className="card-head">
            <h3>Sales · Last 14 days</h3>
            <span className="badge badge-green">{sym} Revenue</span>
          </div>
          <BarChart
            data={salesSeries}
            height={195}
            color="#55B915"
            valueFormat={(v) => (v ? money(v, sym).replace(/\.00$/, '') : '')}
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {/* Kede Signature Deep-Indigo Summary Card */}
          <div className="kede-indigo-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
              <div>
                <div className="label-up">Total Store Revenue</div>
                <div className="kede-indigo-amount">{money(stats.totalSales, sym)}</div>
                <div className="small muted">{bills.length} total invoices · {money(stats.paidTotal, sym)} collected</div>
              </div>
              <div className="kede-card-dots" aria-hidden="true">
                <span />
                <span />
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10, marginTop: 14, flexWrap: 'wrap' }}>
              <Link to="/billing" className="btn btn-primary btn-sm">+ Create Bill</Link>
              <Link to="/reports" className="btn btn-sm" style={{ background: 'rgba(255,255,255,0.14)', color: '#fff', borderColor: 'rgba(255,255,255,0.22)' }}>
                View Reports →
              </Link>
            </div>
          </div>

          <div className="card" style={{ flex: 1 }}>
            <div className="card-head">
              <h3>Top Products</h3>
              <Link to="/reports" className="kede-arrow-btn" title="Reports" aria-label="Reports">→</Link>
            </div>
            {topProducts.length === 0 ? (
              <p className="muted">No sales yet.</p>
            ) : (
              <ul className="rank-list">
                {topProducts.map((p, i) => (
                  <li key={p.name}>
                    <span className="rank-num">{i + 1}</span>
                    <span className="rank-name">{p.name}</span>
                    <span className="rank-meta muted">{p.qty} sold</span>
                    <span className="price-pill">{money(p.revenue, sym)}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* Recent Bills & Low Stock */}
      <div className="grid-2">
        <div className="card">
          <div className="card-head">
            <h3>Recent Bills</h3>
            <Link to="/bills" className="kede-arrow-btn" title="View all bills" aria-label="View all bills">→</Link>
          </div>
          {recentBills.length === 0 ? (
            <p className="muted">No bills yet. <Link to="/billing" className="link">Create your first bill</Link></p>
          ) : (
            <div className="table-wrap">
              <table className="table compact">
                <thead>
                  <tr><th>Invoice</th><th>Customer</th><th>Date</th><th className="ta-r">Total</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {recentBills.map((b) => (
                    <tr key={b.id}>
                      <td><Link to={`/bills/${b.id}`} className="link">{b.invoiceNo}</Link></td>
                      <td className="strong">{b.customerName}</td>
                      <td className="muted">{formatDate(b.date)}</td>
                      <td className="ta-r strong">{money(b.total, sym)}</td>
                      <td><StatusBadge status={b.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="card">
          <div className="card-head">
            <h3>Low Stock Alerts</h3>
            <Link to="/products" className="kede-arrow-btn" title="Open inventory" aria-label="Open inventory">→</Link>
          </div>
          {lowStockProducts.length === 0 ? (
            <p className="muted">All products are fresh and well stocked. 🎉</p>
          ) : (
            <ul className="rank-list">
              {lowStockProducts.slice(0, 6).map((p) => (
                <li key={p.id}>
                  <span className="rank-name">{p.name}</span>
                  <span className="rank-meta muted">min {p.lowStock ?? settings.lowStockThreshold}</span>
                  <span className={`badge ${num(p.stock) <= 0 ? 'badge-rose' : 'badge-amber'}`}>
                    {p.stock} {p.unit} left
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}

export function StatusBadge({ status }) {
  const map = {
    paid: ['badge-green', 'Paid'],
    partial: ['badge-amber', 'Partial'],
    unpaid: ['badge-rose', 'Unpaid'],
  }
  const [cls, label] = map[status] || ['badge-gray', status]
  return <span className={`badge ${cls}`}>{label}</span>
}
