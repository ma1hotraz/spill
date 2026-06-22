import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AlertTriangle, ArrowRight, Check, Clock3, TrendingDown } from 'lucide-react'
import Logo from '../components/Logo'

export default function LandingPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const start = (event) => {
    event?.preventDefault()
    navigate('/signin', { state: { email } })
  }

  return (
    <div className="landing">
      <header className="landing-nav">
        <div className="landing-container landing-nav__inner">
          <Logo compact />
          <nav><a href="#problem">Problem</a><a href="#system">System</a><a href="#workflow">Workflow</a></nav>
          <Link className="btn btn--primary btn--sharp" to="/signin">Open app</Link>
        </div>
      </header>

      <main>
        <section className="landing-hero landing-container">
          <div className="landing-hero__copy">
            <span className="signal-label"><AlertTriangle size={13} /> Critical: slippage detected</span>
            <h1>Slippage<br />Prevention</h1>
            <h2>For Time-Sensitive Founders.</h2>
            <p>Know the exact moment important work starts slipping—then get a focused recovery plan before the deadline becomes a fire drill.</p>
            <form className="hero-form" onSubmit={start}>
              <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="founder@company.com" aria-label="Email address" />
              <button className="btn btn--primary btn--sharp">Start free <ArrowRight size={15} /></button>
            </form>
            <small>No setup maze. Demo data included. Your first task takes under a minute.</small>
          </div>
          <div className="hero-board" aria-label="Product preview">
            <div className="hero-board__header"><span>Project Alpha</span><b>•••</b></div>
            <div className="hero-columns">
              <div><label><i className="dot dot--healthy" /> Fine</label><article><b>Pricing refresh</b><span className="mini-line" /><small>On pace · 12d left</small></article><article><b>Onboarding kit</b><span className="mini-line mini-line--short" /><small>Updated today</small></article></div>
              <div><label><i className="dot dot--warning" /> Warning</label><article className="warning-card"><b>Data room</b><span className="mini-progress"><i /></span><small><Clock3 size={12} /> Pace slowing</small></article></div>
              <div><label><i className="dot dot--critical" /> Critical</label><article className="critical-card"><small><AlertTriangle size={12} /> Slipping</small><b>Checkout launch</b><span className="mini-progress mini-progress--critical"><i /></span><em>Recover now</em></article></div>
            </div>
          </div>
        </section>

        <section className="landing-problem landing-container" id="problem">
          <div className="landing-section-title">
            <span>01 / The problem</span>
            <h2>Tasks don’t fail<br />on deadline day.</h2>
            <strong>They fail slowly, silently, day by day.</strong>
          </div>
          <div className="failure-steps">
            <article><div className="failure-visual failure-visual--fine"><Check size={62} /></div><div><span>Status: fine</span><h3>The optimistic start</h3><p>The task is created. The deadline feels far away. Traditional tools show “in progress,” so nothing feels urgent.</p></div></article>
            <article><div><span className="label-warning">Warning: slowing</span><h3>The invisible friction</h3><p>Updates become sparse, blockers linger, and pace drops. The task still looks active—but the probability of finishing is falling.</p></div><div className="failure-visual failure-visual--warning"><TrendingDown size={68} /></div></article>
            <article><div className="failure-visual failure-visual--critical"><AlertTriangle size={68} /></div><div><span className="label-dark">Critical: slipped</span><h3>The sudden failure</h3><p>The deadline arrives. The failure feels sudden to you, but the signals were visible days earlier.</p></div></article>
          </div>
        </section>

        <section className="system-section" id="system">
          <div className="landing-container">
            <div className="landing-section-title landing-section-title--left"><span>02 / The system</span><h2>One signal.<br />One decision.</h2><p>SP watches only the inputs that help a founder act: pace, inactivity, blockers, confidence, priority, and time remaining.</p></div>
            <div className="system-grid">
              <article><span>01</span><h3>Detect</h3><p>Calculates a live slippage score from actual momentum—not a manually selected status.</p></article>
              <article><span>02</span><h3>Explain</h3><p>Shows the exact signals creating risk, so you know why the task is moving toward failure.</p></article>
              <article><span>03</span><h3>Recover</h3><p>Turns risk into concrete actions: remove a blocker, cut scope, assign ownership, or protect focus time.</p></article>
            </div>
          </div>
        </section>

        <section className="workflow-section landing-container" id="workflow">
          <div className="landing-section-title landing-section-title--left"><span>03 / Core workflow</span><h2>Built for the daily<br />founder check-in.</h2></div>
          <div className="workflow-rail">
            <div><b>01</b><strong>Add the hard deadline</strong><span>Define owner, expected pace, priority, and what “done” means.</span></div>
            <i />
            <div><b>02</b><strong>Update real progress</strong><span>A 20-second check-in keeps the signal honest.</span></div>
            <i />
            <div><b>03</b><strong>Act on risk early</strong><span>Follow the recovery plan while the deadline is still recoverable.</span></div>
          </div>
        </section>

        <section className="landing-cta landing-container">
          <div>
            <AlertTriangle className="landing-cta__ghost" size={220} />
            <h2>Know before<br />it slips.</h2>
            <p>Stop discovering deadline risk when it is already too late.</p>
            <button className="btn btn--primary btn--sharp" onClick={start}>Open the live product <ArrowRight size={16} /></button>
            <small>Includes a ready-to-use founder workspace.</small>
          </div>
        </section>
      </main>

      <footer className="landing-footer"><div className="landing-container"><Logo compact /><span>© 2026 Slippage Prevention</span><nav><a href="#problem">Privacy</a><a href="#system">Terms</a><a href="mailto:support@example.com">Contact</a></nav></div></footer>
    </div>
  )
}
