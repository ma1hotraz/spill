import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Activity, AlertTriangle, CheckCircle2, Filter, Gauge, Plus } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { relativeTime } from '../lib/risk'

const iconMap = { risk: AlertTriangle, blocker: AlertTriangle, progress: Gauge, created: Plus }

export default function ActivityPage() {
  const { activity, tasks } = useApp()
  const navigate = useNavigate()
  const [filter, setFilter] = useState('All')
  const visible = useMemo(() => filter === 'All' ? activity : activity.filter((item) => item.type === filter.toLowerCase()), [activity, filter])

  return (
    <div className="activity-page">
      <section className="page-toolbar">
        <div className="segmented">{['All', 'Risk', 'Progress', 'Blocker', 'Created'].map((item) => <button key={item} className={filter === item ? 'active' : ''} onClick={() => setFilter(item)}>{item}</button>)}</div>
        <div className="table-control-group"><Filter size={16} /><span>{visible.length} events</span></div>
      </section>
      <section className="panel activity-panel">
        <header className="panel__header"><div><span className="eyebrow">Audit trail</span><h3>Workspace events</h3></div><span>Newest first</span></header>
        <div className="activity-timeline">
          {visible.map((item) => {
            const task = tasks.find((candidate) => candidate.id === item.taskId)
            const Icon = iconMap[item.type] || Activity
            return <button key={item.id} onClick={() => task && navigate(`/app/tasks/${task.id}`)}><span className={`activity-icon activity-icon--${item.type}`}><Icon size={16} /></span><div><strong>{item.text}</strong><span>{task?.title || 'Deleted task'} · {relativeTime(item.createdAt)}</span></div><CheckCircle2 size={15} /></button>
          })}
          {!visible.length && <div className="empty-state"><Activity size={30} /><h3>No events in this filter.</h3><p>Updates will appear here as tasks change.</p></div>}
        </div>
      </section>
    </div>
  )
}
