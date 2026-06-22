import { useMemo } from 'react'
import { useNavigate, useOutletContext } from 'react-router-dom'
import { AlertTriangle, ArrowRight, CalendarClock, CheckCircle2, Clock3, Plus, Radar, TrendingUp } from 'lucide-react'
import { useApp } from '../context/AppContext'
import StatusBadge from '../components/StatusBadge'
import MomentumChart from '../components/MomentumChart'
import { formatDate, relativeTime } from '../lib/risk'

export default function DashboardPage() {
  const { tasks, user } = useApp()
  const { openAddTask } = useOutletContext()
  const navigate = useNavigate()
  const sorted = useMemo(() => [...tasks].sort((a, b) => b.risk.score - a.risk.score), [tasks])
  const critical = tasks.filter((task) => task.risk.status === 'Critical')
  const warning = tasks.filter((task) => task.risk.status === 'Warning')
  const healthy = tasks.filter((task) => task.risk.status === 'Healthy')
  const avgRisk = tasks.length ? Math.round(tasks.reduce((sum, task) => sum + task.risk.score, 0) / tasks.length) : 0
  const top = sorted[0]
  const firstName = user?.name?.split(' ')[0] || 'Founder'

  return (
    <div className="dashboard-page">
      <section className="dashboard-hero">
        <div>
          <span className="eyebrow">Live operating signal</span>
          <h2>{critical.length ? `${critical.length} deadline${critical.length > 1 ? 's' : ''} need your attention.` : `Everything is under control, ${firstName}.`}</h2>
          <p>{critical.length ? 'The highest-risk work is visible below, with the exact signals and recovery path.' : 'No task is currently in critical risk. Keep your check-ins current to protect that lead.'}</p>
        </div>
        <button className="btn btn--yellow" onClick={openAddTask}><Plus size={17} /> Monitor a task</button>
      </section>

      <section className="metric-grid">
        <article className="metric-card"><div><span>Critical now</span><strong>{critical.length}</strong></div><i className="metric-icon metric-icon--critical"><AlertTriangle size={20} /></i><small>{critical.length ? 'Act before the next work block' : 'No immediate intervention'}</small></article>
        <article className="metric-card"><div><span>Drifting</span><strong>{warning.length}</strong></div><i className="metric-icon metric-icon--warning"><Clock3 size={20} /></i><small>{warning.length ? 'Monitor the next check-in' : 'No warning signals'}</small></article>
        <article className="metric-card"><div><span>On track</span><strong>{healthy.length}</strong></div><i className="metric-icon"><CheckCircle2 size={20} /></i><small>{tasks.length ? `${Math.round((healthy.length / tasks.length) * 100)}% of monitored work` : 'Add your first task'}</small></article>
        <article className="metric-card"><div><span>Average risk</span><strong>{avgRisk}</strong></div><i className="metric-icon"><Radar size={20} /></i><small>{avgRisk >= 50 ? 'Portfolio needs focus' : 'Portfolio is controlled'}</small></article>
      </section>

      <section className="dashboard-grid dashboard-grid--primary">
        <article className="panel attention-panel">
          <header className="panel__header"><div><span className="eyebrow">Founder focus list</span><h3>What needs action today</h3></div><button className="text-btn" onClick={() => navigate('/app/tasks')}>View all <ArrowRight size={14} /></button></header>
          <div className="attention-list">
            {sorted.slice(0, 4).map((task, index) => (
              <button key={task.id} className="attention-row" onClick={() => navigate(`/app/tasks/${task.id}`)}>
                <span className="attention-row__index">0{index + 1}</span>
                <div className="attention-row__main"><strong>{task.title}</strong><small>{task.project} · {task.risk.signals[0]}</small></div>
                <div className="attention-row__meta"><StatusBadge status={task.risk.status} score={task.risk.score} small /><span>{task.risk.daysLeft}d left</span></div>
                <ArrowRight size={16} />
              </button>
            ))}
          </div>
        </article>

        <article className="panel signal-panel">
          <header className="panel__header"><div><span className="eyebrow">Portfolio momentum</span><h3>Actual vs expected pace</h3></div><span className="trend-chip"><TrendingUp size={14} /> 7-day signal</span></header>
          <MomentumChart />
          <div className="signal-summary"><div><span>Risk trend</span><strong>{critical.length > 1 ? 'Rising' : 'Stable'}</strong></div><div><span>Next hard deadline</span><strong>{sorted.length ? formatDate([...tasks].sort((a,b) => new Date(a.deadline) - new Date(b.deadline))[0].deadline) : '—'}</strong></div></div>
        </article>
      </section>

      {top && (
        <section className="dashboard-grid dashboard-grid--secondary">
          <article className="panel critical-brief">
            <div className="critical-brief__top"><span className="signal-label"><AlertTriangle size={13} /> Highest risk</span><StatusBadge status={top.risk.status} score={top.risk.score} /></div>
            <h3>{top.title}</h3>
            <p>{top.risk.signals.join(' · ')}</p>
            <div className="critical-brief__facts"><span><CalendarClock size={16} /> Due {formatDate(top.deadline)}</span><span><Clock3 size={16} /> Updated {relativeTime(top.lastUpdate)}</span></div>
            <button className="btn btn--primary" onClick={() => navigate(`/app/tasks/${top.id}`)}>Open recovery plan <ArrowRight size={15} /></button>
          </article>
          <article className="panel deadline-list">
            <header className="panel__header"><div><span className="eyebrow">Upcoming</span><h3>Deadline radar</h3></div></header>
            {[...tasks].sort((a, b) => new Date(a.deadline) - new Date(b.deadline)).slice(0, 5).map((task) => (
              <button key={task.id} onClick={() => navigate(`/app/tasks/${task.id}`)}><time>{formatDate(task.deadline, { weekday: 'short' })}</time><div><strong>{task.title}</strong><small>{task.project}</small></div><StatusBadge status={task.risk.status} small /></button>
            ))}
          </article>
        </section>
      )}
    </div>
  )
}
