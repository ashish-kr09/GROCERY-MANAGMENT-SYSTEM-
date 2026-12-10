import { useId } from 'react'

// Lightweight SVG barcode-style bar chart — matches Orbid vertical stripe bars.
export default function BarChart({ data = [], height = 200, color = 'currentColor', valueFormat = (v) => v, showValues = true }) {
  const patternId = useId().replace(/:/g, '')
  const max = Math.max(1, ...data.map((d) => d.value))
  const n = data.length || 1
  const barGap = 8
  const chartW = 600
  const barW = (chartW - barGap * (n - 1)) / n

  if (data.length === 0) {
    return <div className="muted chart-empty">No data to display</div>
  }

  return (
    <div className="bar-chart">
      <svg viewBox={`0 0 ${chartW} ${height + 30}`} width="100%" height={height + 30} role="img" aria-label="bar chart">
        <defs>
          <pattern id={`barcode-${patternId}`} width="4" height="10" patternUnits="userSpaceOnUse">
            <line x1="1" y1="0" x2="1" y2="10" stroke={color} strokeWidth="1.6" />
          </pattern>
        </defs>
        {/* subtle baseline & top guide */}
        <line x1="0" x2={chartW} y1={height} y2={height} stroke="currentColor" strokeOpacity="0.16" strokeWidth="1" />
        {[0.33, 0.66, 1].map((g) => (
          <line key={g} x1="0" x2={chartW} y1={height * (1 - g)} y2={height * (1 - g)} stroke="currentColor" strokeOpacity="0.07" strokeWidth="1" />
        ))}
        {data.map((d, i) => {
          const h = max > 0 ? (d.value / max) * (height - 14) : 0
          const x = i * (barW + barGap)
          const y = height - h
          return (
            <g key={d.label + i} className="barcode-col">
              {d.value > 0 ? (
                <rect x={x} y={y} width={barW} height={Math.max(2, h)} fill={`url(#barcode-${patternId})`} opacity={0.92}>
                  <title>{`${d.label}: ${valueFormat(d.value)}`}</title>
                </rect>
              ) : (
                <rect x={x} y={height - 3} width={barW} height={3} fill="currentColor" opacity={0.14}>
                  <title>{`${d.label}: ${valueFormat(d.value)}`}</title>
                </rect>
              )}
              {showValues && d.value > 0 && (
                <text x={x + barW / 2} y={Math.max(10, y - 5)} textAnchor="middle" className="chart-value">
                  {valueFormat(d.value)}
                </text>
              )}
              <text x={x + barW / 2} y={height + 19} textAnchor="middle" className="chart-label">
                {d.label}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}
