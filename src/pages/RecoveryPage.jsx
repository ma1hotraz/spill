import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { AlertTriangle, ArrowRight, Check, ShieldCheck } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { buildRecoveryPlan, formatDate } from '../lib/risk'
import StatusBadge from '../components/StatusBadge'

export default function RecoveryPage() {
  const { tasks, completedActions, toggleAction } = useApp()
  const navigate = useNavigate()
  const atRisk = useMemo(() => [...tasks].filter((task) => task.risk.status !== 'Healthy').sort((a, b) => b.risk.score - a.risk.score), [tasks])

  return (
    <div className="recovery-page">
      <section className="recovery-summary">
        <div><span className="eyebrow">Intervention queue</span><h2>{atRisk.length} task{atRisk.length === 1 ? '' : 's'} can still be recovered.</h2><p>Work from highest risk downward. Complete only the actions that change the delivery outcome.</p></div>
        <div className="recovery-summary__number"><strong>{atRisk.filter((task) => task.risk.status === 'Critical').length}</strong><span>Critical now</span></div>
      </section>

      <div className="recovery-stack">
        {atRisk.map((task) => {
          const plan = buildRecoveryPlan(task, task.risk)
          const complete = completedActions[task.id] || []
          return (
            <article key={task.id} className="panel recovery-task-card">
              <header>
                <div><span className="eyebrow">{task.project}</span><h3>{task.title}</h3><p>{task.risk.signals.slice(0, 3).join(' · ')}</p></div>
                <div><StatusBadge status={task.risk.status} score={task.risk.score} /><small>Due {formatDate(task.deadline)}</small></div>
              </header>
              <div className="recovery-task-card__body">
                <div className="mini-plan">
                  {plan.slice(0, 3).map((action, index) => {
                    const done = complete.includes(action.id)
                    return <button key={action.id} className={done ? 'mini-plan__item mini-plan__item--done' : 'mini-plan__item'} onClick={() => toggleAction(task.id, action.id)}><span>{done ? <Check size={14} /> : index + 1}</span><div><strong>{action.title}</strong><small>{action.impact} impact · {action.effort}</small></div></button>
                  })}
                </div>
                <div className="recovery-progress"><strong>{complete.length}/{plan.length}</strong><span>actions complete</span><div><i style={{ width: `${Math.min(100, (complete.length / plan.length) * 100)}%` }} /></div><button className="text-btn" onClick={() => navigate(`/app/tasks/${task.id}`)}>Open full plan <ArrowRight size={14} /></button></div>
              </div>
            </article>
          )
        })}
        {!atRisk.length && <div className="panel empty-state"><ShieldCheck size={34} /><h3>No recovery plans needed.</h3><p>All monitored tasks are currently healthy.</p><button className="btn btn--primary" onClick={() => navigate('/app/tasks')}>View all tasks</button></div>}
      </div>
      {atRisk.length > 0 && <div className="recovery-guidance"><AlertTriangle size={17} /><span>Do not attempt every action at once. Start with the highest-impact blocker or scope decision.</span></div>}
    </div>
  )
}
