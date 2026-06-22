import { useMemo, useState } from 'react'
import { useNavigate, useOutletContext } from 'react-router-dom'
import { ArrowDownUp, Filter, Plus, Search, SlidersHorizontal } from 'lucide-react'
import { useApp } from '../context/AppContext'
import StatusBadge from '../components/StatusBadge'
import { formatDate, relativeTime } from '../lib/risk'

export default function TasksPage() {
  const { tasks } = useApp()
  const { openAddTask } = useOutletContext()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('All')
  const [sort, setSort] = useState('Risk')

  const visible = useMemo(() => {
    const filtered = tasks.filter((task) => {
      const matchQuery = `${task.title} ${task.project} ${task.owner}`.toLowerCase().includes(query.toLowerCase())
      const matchStatus = status === 'All' || task.risk.status === status
      return matchQuery && matchStatus
    })
    return [...filtered].sort((a, b) => {
      if (sort === 'Deadline') return new Date(a.deadline) - new Date(b.deadline)
      if (sort === 'Progress') return b.progress - a.progress
      return b.risk.score - a.risk.score
    })
  }, [tasks, query, status, sort])

  return (
    <div>
      <section className="page-toolbar">
        <div className="segmented" aria-label="Filter tasks by status">
          {['All', 'Critical', 'Warning', 'Healthy'].map((item) => <button key={item} className={status === item ? 'active' : ''} onClick={() => setStatus(item)}>{item}<span>{item === 'All' ? tasks.length : tasks.filter((task) => task.risk.status === item).length}</span></button>)}
        </div>
        <button className="btn btn--yellow" onClick={openAddTask}><Plus size={16} /> Monitor task</button>
      </section>

      <section className="task-table-panel panel">
        <div className="table-controls">
          <label className="search-field"><Search size={17} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search task, project, or owner" /></label>
          <div className="table-control-group"><Filter size={16} /><select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Status filter"><option>All</option><option>Critical</option><option>Warning</option><option>Healthy</option></select></div>
          <div className="table-control-group"><ArrowDownUp size={16} /><select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort tasks"><option>Risk</option><option>Deadline</option><option>Progress</option></select></div>
        </div>

        <div className="task-table" role="table" aria-label="Monitored tasks">
          <div className="task-table__head" role="row"><span>Task</span><span>Owner</span><span>Progress</span><span>Deadline</span><span>Risk</span><span>Updated</span></div>
          {visible.map((task) => (
            <button className="task-table__row" role="row" key={task.id} onClick={() => navigate(`/app/tasks/${task.id}`)}>
              <span className="task-cell task-cell--title"><strong>{task.title}</strong><small>{task.project} · {task.priority}</small></span>
              <span className="task-cell task-cell--owner"><i>{task.owner.slice(0, 1)}</i>{task.owner}</span>
              <span className="task-cell task-cell--progress"><b>{task.progress}%</b><span><i style={{ width: `${task.progress}%` }} /></span><small>Expected {task.expectedProgress}%</small></span>
              <span className="task-cell"><strong>{formatDate(task.deadline)}</strong><small>{task.risk.daysLeft} days left</small></span>
              <span className="task-cell"><StatusBadge status={task.risk.status} score={task.risk.score} small /><small>{task.risk.signals[0]}</small></span>
              <span className="task-cell"><strong>{relativeTime(task.lastUpdate)}</strong><small>Last check-in</small></span>
            </button>
          ))}
          {!visible.length && <div className="empty-state"><SlidersHorizontal size={28} /><h3>No tasks match these filters.</h3><p>Clear the search or choose another risk state.</p><button className="btn btn--secondary" onClick={() => { setQuery(''); setStatus('All') }}>Reset filters</button></div>}
        </div>
      </section>
    </div>
  )
}
