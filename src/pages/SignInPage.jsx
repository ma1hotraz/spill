import { useState } from 'react'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import Logo from '../components/Logo'
import { useApp } from '../context/AppContext'

export default function SignInPage() {
  const { signIn, onboardingComplete } = useApp()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState(location.state?.email || '')
  const [error, setError] = useState('')

  const submit = (event) => {
    event.preventDefault()
    if (!email.includes('@')) {
      setError('Enter a valid work email.')
      return
    }
    signIn(email)
    navigate(onboardingComplete ? '/app/dashboard' : '/onboarding')
  }

  return (
    <div className="auth-page">
      <div className="auth-panel auth-panel--brand">
        <Link to="/"><Logo /></Link>
        <div className="auth-brand-copy"><span className="signal-label">Built for deadline pressure</span><h1>Catch the drift.<br />Protect the outcome.</h1><p>A focused control system for founders who cannot afford surprise delays.</p></div>
        <ul><li><CheckCircle2 size={17} /> Live risk scoring</li><li><CheckCircle2 size={17} /> Root-cause signals</li><li><CheckCircle2 size={17} /> Actionable recovery plans</li></ul>
      </div>
      <div className="auth-panel auth-panel--form">
        <div className="auth-form-wrap">
          <span className="eyebrow">Founder access</span>
          <h2>Welcome to SP.</h2>
          <p>Enter your email to open the product. Authentication is simulated in this frontend build.</p>
          <form onSubmit={submit}>
            <label className="field"><span>Work email</span><input autoFocus type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@company.com" /></label>
            {error && <p className="form-error">{error}</p>}
            <button className="btn btn--primary btn--full">Continue <ArrowRight size={16} /></button>
          </form>
          <small>By continuing, you agree to the Terms and Privacy Policy.</small>
        </div>
      </div>
    </div>
  )
}
