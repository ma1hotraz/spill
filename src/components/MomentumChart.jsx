export default function MomentumChart({ compact = false }) {
  const actual = '0,78 44,66 88,69 132,54 176,60 220,45 264,48 308,31 352,38 396,24'
  const expected = '0,72 44,65 88,58 132,51 176,44 220,37 264,30 308,23 352,16 396,10'
  return (
    <div className={`momentum-chart ${compact ? 'momentum-chart--compact' : ''}`}>
      <svg viewBox="0 0 400 92" preserveAspectRatio="none" role="img" aria-label="Actual momentum compared with expected pace">
        {[16, 36, 56, 76].map((y) => <line key={y} x1="0" x2="400" y1={y} y2={y} className="chart-grid" />)}
        <polyline points={expected} className="chart-line chart-line--expected" />
        <polyline points={actual} className="chart-line chart-line--actual" />
        <line x1="308" x2="308" y1="5" y2="86" className="chart-marker" />
        <circle cx="308" cy="31" r="5" className="chart-dot" />
      </svg>
      {!compact && (
        <div className="chart-legend">
          <span><i className="legend-line legend-line--actual" />Actual momentum</span>
          <span><i className="legend-line legend-line--expected" />Expected pace</span>
        </div>
      )}
    </div>
  )
}
