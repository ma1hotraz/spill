import { useState } from 'react'
import { ArrowRight, BellRing, Gauge, Target } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Logo from '../components/Logo'
import { useApp } from '../context/AppContext'

export default function OnboardingPage() {
  const { user, finishOnboarding } = useApp()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: user?.name || '', company: '', focus: 'Product launches' })

  const submit = (event) => {
    event.preventDefault()
    finishOnboarding(form)
    navigate('/app/dashboard')
  }

  return (
    <div className="onboarding-page">
      <header><Logo /></header>
      <main>
        <div className="onboarding-intro"><span className="eyebrow">60-second setup</span><h1>Configure your<br />deadline control room.</h1><p>SP starts with realistic demo tasks so you can understand the workflow before adding your own.</p></div>
        <form className="onboarding-card" onSubmit={submit}>
          <div className="form-grid form-grid--two">
            <label className="field"><span>Your name</span><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Shashank" /></label>
            <label className="field"><span>Company or project</span><input required value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} placeholder="Northstar Labs" /></label>
            <label className="field field--wide"><span>Most time-sensitive work</span><select value={form.focus} onChange={(e) => setForm({ ...form, focus: e.target.value })}><option>Product launches</option><option>Client delivery</option><option>Fundraising</option><option>Sales and proposals</option><option>Operations</option></select></label>
          </div>
          <div className="onboarding-benefits">
            <div><Gauge size={20} /><strong>Live pace scoring</strong><span>Detect deviation before the deadline.</span></div>
            <div><Target size={20} /><strong>Focused recovery</strong><span>See only the actions that change the outcome.</span></div>
            <div><BellRing size={20} /><strong>Critical alerts</strong><span>Get notified when attention is truly required.</span></div>
          </div>
          <button className="btn btn--primary btn--full">Enter workspace <ArrowRight size={16} /></button>
        </form>
      </main>
    </div>
  )
}
