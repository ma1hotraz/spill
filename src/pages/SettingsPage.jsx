import { useState } from 'react'
import { BellRing, LogOut, RotateCcw, Save, ShieldAlert } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function SettingsPage() {
  const { settings, user, updateSettings, signOut, resetDemo } = useApp()
  const navigate = useNavigate()
  const [form, setForm] = useState(settings)

  const submit = (event) => {
    event.preventDefault()
    updateSettings({ ...form, warningThreshold: Number(form.warningThreshold) })
  }

  const logout = () => {
    signOut()
    navigate('/')
  }

  return (
    <div className="settings-page">
      <form onSubmit={submit}>
        <section className="panel settings-section">
          <header><div><span className="eyebrow">Workspace</span><h3>Founder profile</h3><p>Used to identify your workspace and personalize the command center.</p></div></header>
          <div className="form-grid form-grid--two">
            <label className="field"><span>Account email</span><input value={user?.email || ''} disabled /></label>
            <label className="field"><span>Company or project</span><input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} /></label>
          </div>
        </section>

        <section className="panel settings-section">
          <header><div><span className="eyebrow">Risk engine</span><h3>Detection sensitivity</h3><p>Choose how early tasks move from healthy to warning.</p></div><ShieldAlert size={23} /></header>
          <label className="field"><span>Warning threshold</span><div className="range-control range-control--large"><input type="range" min="30" max="60" step="5" value={form.warningThreshold} onChange={(e) => setForm({ ...form, warningThreshold: e.target.value })} /><strong>{form.warningThreshold}</strong></div><small>Lower values create earlier warnings. Recommended: 45.</small></label>
          <div className="threshold-scale"><span>Earlier alerts</span><span>Balanced</span><span>Only strong signals</span></div>
        </section>

        <section className="panel settings-section">
          <header><div><span className="eyebrow">Notifications</span><h3>Attention rules</h3><p>Keep alerts rare and useful, not noisy.</p></div><BellRing size={23} /></header>
          <div className="toggle-list">
            <label><div><strong>Daily founder digest</strong><span>Receive a concise summary of risk changes and upcoming deadlines.</span></div><input type="checkbox" checked={form.dailyDigest} onChange={(e) => setForm({ ...form, dailyDigest: e.target.checked })} /></label>
            <label><div><strong>Critical risk alerts</strong><span>Alert when a monitored task crosses the critical threshold.</span></div><input type="checkbox" checked={form.criticalAlerts} onChange={(e) => setForm({ ...form, criticalAlerts: e.target.checked })} /></label>
            <label><div><strong>Quiet hours</strong><span>Suppress non-critical reminders outside work hours.</span></div><input type="checkbox" checked={form.quietHours} onChange={(e) => setForm({ ...form, quietHours: e.target.checked })} /></label>
          </div>
        </section>

        <div className="settings-actions"><button className="btn btn--primary"><Save size={16} /> Save settings</button></div>
      </form>

      <section className="panel settings-section settings-section--danger">
        <header><div><span className="eyebrow">Demo controls</span><h3>Workspace actions</h3><p>Restore the sample workspace or sign out of this local frontend demo.</p></div></header>
        <div className="danger-actions"><button className="btn btn--secondary" onClick={resetDemo}><RotateCcw size={16} /> Restore demo data</button><button className="btn btn--danger" onClick={logout}><LogOut size={16} /> Sign out</button></div>
      </section>
    </div>
  )
}
