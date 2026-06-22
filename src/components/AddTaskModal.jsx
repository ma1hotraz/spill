import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, CalendarDays, Gauge, UserRound } from 'lucide-react'
import Modal from './Modal'
import { useApp } from '../context/AppContext'

const toDateInput = (date) => {
  const copy = new Date(date)
  copy.setMinutes(copy.getMinutes() - copy.getTimezoneOffset())
  return copy.toISOString().slice(0, 10)
}

export default function AddTaskModal({ open, onClose }) {
  const { addTask } = useApp()
  const navigate = useNavigate()
  const defaultDeadline = useMemo(() => {
    const date = new Date()
    date.setDate(date.getDate() + 7)
    return toDateInput(date)
  }, [])
  const [form, setForm] = useState({
    title: '', project: '', owner: 'You', deadline: defaultDeadline,
    priority: 'High', expectedProgress: 20, notes: '',
  })
  const [error, setError] = useState('')

  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }))

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.title.trim() || !form.project.trim() || !form.deadline) {
      setError('Add a task name, project, and deadline to start monitoring.')
      return
    }
    const deadline = new Date(`${form.deadline}T17:00:00`).toISOString()
    const id = addTask({
      ...form,
      title: form.title.trim(),
      project: form.project.trim(),
      deadline,
      expectedProgress: Number(form.expectedProgress),
    })
    setForm({ title: '', project: '', owner: 'You', deadline: defaultDeadline, priority: 'High', expectedProgress: 20, notes: '' })
    setError('')
    onClose()
    navigate(`/app/tasks/${id}`)
  }

  return (
    <Modal open={open} onClose={onClose} eyebrow="New monitored task" title="Set the deadline. Define the pace." size="large">
      <form className="task-form" onSubmit={handleSubmit}>
        <div className="form-grid form-grid--two">
          <label className="field field--wide">
            <span>Task name</span>
            <input autoFocus value={form.title} onChange={(e) => update('title', e.target.value)} placeholder="e.g. Ship enterprise proposal" />
          </label>
          <label className="field">
            <span>Project</span>
            <input value={form.project} onChange={(e) => update('project', e.target.value)} placeholder="e.g. Q3 Revenue" />
          </label>
          <label className="field field--icon">
            <span><UserRound size={14} /> Owner</span>
            <select value={form.owner} onChange={(e) => update('owner', e.target.value)}>
              <option>You</option><option>Maya</option><option>Noah</option><option>Arjun</option>
            </select>
          </label>
          <label className="field field--icon">
            <span><CalendarDays size={14} /> Hard deadline</span>
            <input type="date" min={toDateInput(new Date())} value={form.deadline} onChange={(e) => update('deadline', e.target.value)} />
          </label>
          <label className="field">
            <span>Priority</span>
            <select value={form.priority} onChange={(e) => update('priority', e.target.value)}>
              <option>Medium</option><option>High</option><option>Critical</option>
            </select>
          </label>
          <label className="field field--icon">
            <span><Gauge size={14} /> Expected progress today</span>
            <div className="range-control">
              <input type="range" min="0" max="100" step="5" value={form.expectedProgress} onChange={(e) => update('expectedProgress', e.target.value)} />
              <strong>{form.expectedProgress}%</strong>
            </div>
          </label>
          <label className="field field--wide">
            <span>Definition of done</span>
            <textarea rows="3" value={form.notes} onChange={(e) => update('notes', e.target.value)} placeholder="What exact outcome must exist by the deadline?" />
          </label>
        </div>
        <div className="baseline-note">
          <Gauge size={18} />
          <div><strong>Monitoring begins immediately.</strong><span>SP compares expected pace, update frequency, blockers, confidence, and deadline pressure.</span></div>
        </div>
        {error && <p className="form-error">{error}</p>}
        <div className="modal__actions">
          <button type="button" className="btn btn--secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn--primary" type="submit">Start monitoring <ArrowRight size={16} /></button>
        </div>
      </form>
    </Modal>
  )
}
