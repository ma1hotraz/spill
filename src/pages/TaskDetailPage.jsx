import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  AlertTriangle, ArrowLeft, ArrowRight, CalendarClock, Check, CheckCircle2,
  Clock3, Gauge, MessageSquareWarning, MoreHorizontal, Trash2, UserRound,
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { buildRecoveryPlan, formatDate, relativeTime } from '../lib/risk'
import StatusBadge from '../components/StatusBadge'
import ProgressRing from '../components/ProgressRing'
import MomentumChart from '../components/MomentumChart'
import Modal from '../components/Modal'

export default function TaskDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { tasks, updateTask, deleteTask, completedActions, toggleAction, activity } = useApp()
  const task = tasks.find((item) => item.id === id)
  const [checkInOpen, setCheckInOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [form, setForm] = useState(() => ({
    progress: task?.progress ?? 0,
    expectedProgress: task?.expectedProgress ?? 0,
    confidence: task?.confidence ?? 3,
    blocker: task?.blocker ?? '',
    note: '',
  }))

  const plan = useMemo(() => task ? buildRecoveryPlan(task, task.risk) : [], [task])
  const taskActivity = activity.filter((item) => item.taskId === id).slice(0, 5)
  const done = completedActions[id] || []

  if (!task) {
    return <div className="panel empty-state"><AlertTriangle size={30} /><h2>Task not found</h2><p>It may have been removed from this workspace.</p><Link className="btn btn--primary" to="/app/tasks">Back to tasks</Link></div>
  }

  const submitCheckIn = (event) => {
    event.preventDefault()
    const before = task.progress
    updateTask(task.id, {
      progress: Number(form.progress),
      expectedProgress: Number(form.expectedProgress),
      confidence: Number(form.confidence),
      blocker: form.blocker,
    }, `Progress updated from ${before}% to ${form.progress}%${form.note ? ` — ${form.note}` : '.'}`)
    setCheckInOpen(false)
  }

  const handleDelete = () => {
    if (window.confirm('Remove this task and its activity history?')) {
      deleteTask(task.id)
      navigate('/app/tasks')
    }
  }

  return (
    <div className="task-detail-page">
      <div className="detail-breadcrumb"><button onClick={() => navigate('/app/tasks')}><ArrowLeft size={15} /> All tasks</button><span>/</span><span>{task.project}</span></div>

      <section className="detail-hero panel">
        <div className="detail-hero__main">
          <div className="detail-title-row"><div><span className="eyebrow">{task.project}</span><h2>{task.title}</h2></div><StatusBadge status={task.risk.status} score={task.risk.score} /></div>
          <p>{task.notes || 'No completion definition has been added yet.'}</p>
          <div className="detail-meta">
            <span><UserRound size={15} /> {task.owner}</span>
            <span><CalendarClock size={15} /> Due {formatDate(task.deadline)} · {task.risk.daysLeft}d left</span>
            <span><Clock3 size={15} /> Updated {relativeTime(task.lastUpdate)}</span>
          </div>
        </div>
        <div className="detail-hero__actions">
          <button className="btn btn--yellow" onClick={() => setCheckInOpen(true)}><Gauge size={16} /> Update progress</button>
          <div className="more-menu-wrap"><button className="icon-btn icon-btn--border" onClick={() => setMenuOpen((value) => !value)} aria-label="More task actions"><MoreHorizontal size={19} /></button>{menuOpen && <div className="more-menu"><button onClick={handleDelete}><Trash2 size={15} /> Delete task</button></div>}</div>
        </div>
      </section>

      <section className="detail-grid detail-grid--top">
        <article className="panel risk-explainer">
          <header className="panel__header"><div><span className="eyebrow">Live diagnosis</span><h3>Why this task is {task.risk.status.toLowerCase()}</h3></div><span className="risk-score-big">{task.risk.score}<small>/100</small></span></header>
          <div className="risk-meter"><i style={{ width: `${task.risk.score}%` }} /></div>
          <div className="signal-list">
            {task.risk.signals.map((signal, index) => <div key={signal}><span>{String(index + 1).padStart(2, '0')}</span><strong>{signal}</strong>{index === 0 && task.risk.status !== 'Healthy' ? <em>Primary driver</em> : null}</div>)}
          </div>
        </article>
        <article className="panel pace-card">
          <header className="panel__header"><div><span className="eyebrow">Delivery pace</span><h3>Progress against plan</h3></div></header>
          <div className="pace-card__visual"><ProgressRing value={task.progress} /><div><span>Expected today</span><strong>{task.expectedProgress}%</strong><small>{task.risk.progressGap > 0 ? `${task.risk.progressGap}% pace gap` : 'Ahead of expected pace'}</small></div></div>
          <MomentumChart compact />
        </article>
      </section>

      <section className="detail-grid detail-grid--main">
        <article className="panel recovery-panel">
          <header className="panel__header"><div><span className="eyebrow">Recommended response</span><h3>Recovery plan</h3><p>Complete the smallest actions that materially improve the chance of delivery.</p></div><span className="completion-count">{done.length}/{plan.length} done</span></header>
          <div className="recovery-actions">
            {plan.map((action, index) => {
              const complete = done.includes(action.id)
              return (
                <button key={action.id} className={complete ? 'recovery-action recovery-action--done' : 'recovery-action'} onClick={() => toggleAction(task.id, action.id)}>
                  <span className="action-check">{complete ? <Check size={15} /> : index + 1}</span>
                  <div><strong>{action.title}</strong><p>{action.detail}</p><small>{action.impact} impact · {action.effort}</small></div>
                  <ArrowRight size={16} />
                </button>
              )
            })}
          </div>
          <div className="recovery-footnote"><MessageSquareWarning size={17} /><span>SP recommends actions from the current task signals. Founder judgment remains the final decision.</span></div>
        </article>

        <aside className="detail-side">
          <article className="panel blocker-card">
            <span className="eyebrow">Active blocker</span>
            {task.blocker ? <><AlertTriangle size={24} /><h3>{task.blocker}</h3><p>Resolve, reassign, or escalate this before the next check-in.</p></> : <><CheckCircle2 size={24} /><h3>No blocker reported.</h3><p>The current risk is driven by pace, inactivity, confidence, or time remaining.</p></>}
          </article>
          <article className="panel recent-task-activity"><header className="panel__header"><div><span className="eyebrow">History</span><h3>Recent activity</h3></div></header>{taskActivity.length ? taskActivity.map((item) => <div key={item.id}><i /><p><strong>{item.text}</strong><span>{relativeTime(item.createdAt)}</span></p></div>) : <p>No task updates yet.</p>}</article>
        </aside>
      </section>

      <Modal open={checkInOpen} onClose={() => setCheckInOpen(false)} eyebrow="20-second check-in" title="Update the delivery signal" size="medium">
        <form className="checkin-form" onSubmit={submitCheckIn}>
          <label className="field"><span>Actual progress</span><div className="range-control range-control--large"><input type="range" min="0" max="100" step="5" value={form.progress} onChange={(e) => setForm({ ...form, progress: e.target.value })} /><strong>{form.progress}%</strong></div></label>
          <label className="field"><span>Expected progress by now</span><div className="range-control"><input type="range" min="0" max="100" step="5" value={form.expectedProgress} onChange={(e) => setForm({ ...form, expectedProgress: e.target.value })} /><strong>{form.expectedProgress}%</strong></div></label>
          <label className="field"><span>Confidence to hit deadline</span><div className="confidence-control">{[1,2,3,4,5].map((value) => <button type="button" key={value} className={Number(form.confidence) === value ? 'active' : ''} onClick={() => setForm({ ...form, confidence: value })}>{value}</button>)}</div><small>1 = unlikely · 5 = very confident</small></label>
          <label className="field"><span>Current blocker</span><textarea rows="3" value={form.blocker} onChange={(e) => setForm({ ...form, blocker: e.target.value })} placeholder="Leave empty when there is no active blocker" /></label>
          <label className="field"><span>Optional update note</span><input value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} placeholder="What changed since the last check-in?" /></label>
          <div className="modal__actions"><button type="button" className="btn btn--secondary" onClick={() => setCheckInOpen(false)}>Cancel</button><button className="btn btn--primary">Recalculate risk <ArrowRight size={15} /></button></div>
        </form>
      </Modal>
    </div>
  )
}
