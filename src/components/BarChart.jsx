import { useId } from 'react'

// Kede-style rounded leaf-green bar chart with subtle horizontal grid guides.
export default function BarChart({ data = [], height = 200, color = '#55B915', valueFormat = (v) => v, showValues = true }) {
  const gradId = `kede-bar-${useId().replace(/:/g, '')}`
  const max = Math.max(1, ...data.map((d) => d.value))
  const n = data.length || 1
  const barGap = 12
  const chartW = 600
  const barW = Math.min(48, (chartW - barGap * (n - 1)) / n)
  const totalW = n * barW + (n - 1) * barGap
  const offsetX = Math.max(0, (chartW - totalW) / 2)

  if (data.length === 0) {
    return <div className="muted chart-empty">No data to display</div>
  }

  return (
    <div className="bar-chart">
      <svg viewBox={`0 0 ${chartW} ${height + 32}`} width="100%" height={height + 32} role="img" aria-label="bar chart">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#77DE31" />
            <stop offset="100%" stopColor={color} />
          </linearGradient>
        </defs>

        {/* soft horizontal guide lines */}
        {[0.33, 0.66, 1].map((g) => (
          <line
            key={g}
            x1="0"
            x2={chartW}
            y1={height * (1 - g)}
            y2={height * (1 - g)}
            stroke="currentColor"
            strokeOpacity="0.06"
            strokeDasharray="4 4"
            strokeWidth="1"
          />
        ))}
        <line x1="0" x2={chartW} y1={height} y2={height} stroke="currentColor" strokeOpacity="0.12" strokeWidth="1" />

        {data.map((d, i) => {
          const h = max > 0 ? (d.value / max) * (height - 20) : 0
          const x = offsetX + i * (barW + barGap)
          const y = height - h
          const rx = Math.min(10, barW / 2)
          return (
            <g key={d.label + i} className="kede-bar-col">
              {/* subtle track */}
              <rect
                x={x}
                y={16}
                width={barW}
                height={Math.max(4, height - 16)}
                rx={rx}
                fill="currentColor"
                opacity="0.035"
              />
              {d.value > 0 ? (
                <rect
                  className="kede-bar-rect"
                  x={x}
                  y={y}
                  width={barW}
                  height={Math.max(6, h)}
                  rx={rx}
                  fill={`url(#${gradId})`}
                >
                  <title>{`${d.label}: ${valueFormat(d.value)}`}</title>
                </rect>
              ) : (
                <rect x={x} y={height - 4} width={barW} height={4} rx={2} fill="currentColor" opacity="0.12">
                  <title>{`${d.label}: ${valueFormat(d.value)}`}</title>
                </rect>
              )}
              {showValues && d.value > 0 && (
                <text x={x + barW / 2} y={Math.max(11, y - 6)} textAnchor="middle" className="chart-value">
                  {valueFormat(d.value)}
                </text>
              )}
              <text x={x + barW / 2} y={height + 20} textAnchor="middle" className="chart-label">
                {d.label}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}
