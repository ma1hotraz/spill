import { Link } from 'react-router-dom'

export default function Logo({ compact = false, to = '/' }) {
  return (
    <Link className={`brand ${compact ? 'brand--compact' : ''}`} to={to} aria-label="Slippage Prevention home">
      <span className="brand__mark">SP</span>
      {!compact && <span className="brand__name">Slippage<br />Prevention</span>}
    </Link>
  )
}
