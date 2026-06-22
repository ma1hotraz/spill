import { AlertTriangle, Check, Clock3 } from 'lucide-react'

const icons = {
  Healthy: Check,
  Warning: Clock3,
  Critical: AlertTriangle,
}

export default function StatusBadge({ status, score, small = false }) {
  const Icon = icons[status] || Clock3
  return (
    <span className={`status-badge status-badge--${status?.toLowerCase()} ${small ? 'status-badge--small' : ''}`}>
      <Icon size={small ? 12 : 14} strokeWidth={2.5} />
      {status}{score !== undefined ? ` · ${score}` : ''}
    </span>
  )
}
