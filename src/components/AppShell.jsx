import { createElement, useMemo, useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import {
  Activity, Bell, ChevronLeft, ChevronRight, CircleHelp,
  LayoutDashboard, ListChecks, Menu, Plus, Search, Settings, ShieldAlert, X,
} from 'lucide-react'
import Logo from './Logo'
import AddTaskModal from './AddTaskModal'
import StatusBadge from './StatusBadge'
import { useApp } from '../context/AppContext'

const navItems = [
  { to: '/app/dashboard', label: 'Command center', icon: LayoutDashboard },
  { to: '/app/tasks', label: 'All tasks', icon: ListChecks },
  { to: '/app/recovery', label: 'Recovery plans', icon: ShieldAlert },
  { to: '/app/activity', label: 'Activity', icon: Activity },
]

const pageTitles = {
  '/app/dashboard': ['Command center', 'See what needs attention before the day gets noisy.'],
  '/app/tasks': ['Monitored tasks', 'Every deadline, pace signal, and risk state in one place.'],
  '/app/recovery': ['Recovery plans', 'Turn critical signals into specific next actions.'],
  '/app/activity': ['Activity log', 'A clear history of progress, blockers, and risk changes.'],
  '/app/settings': ['Workspace settings', 'Tune how Slippage Prevention watches your work.'],
}

export default function AppShell() {
  const { tasks, settings } = useApp()
  const location = useLocation()
  const navigate = useNavigate()
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [addOpen, setAddOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const criticalTasks = useMemo(() => tasks.filter((task) => task.risk.status === 'Critical'), [tasks])
  const titleInfo = location.pathname.startsWith('/app/tasks/')
    ? ['Task intelligence', 'Understand the cause, then recover the deadline.']
    : pageTitles[location.pathname] || pageTitles['/app/dashboard']

  return (
    <div className={`app-shell ${collapsed ? 'app-shell--collapsed' : ''}`}>
      <aside className={`sidebar ${mobileOpen ? 'sidebar--open' : ''}`}>
        <div className="sidebar__top">
          <Logo compact={collapsed} to="/app/dashboard" />
          <button className="icon-btn sidebar__mobile-close" onClick={() => setMobileOpen(false)} aria-label="Close navigation"><X size={20} /></button>
        </div>
        <button className="btn btn--yellow sidebar__create" onClick={() => { setAddOpen(true); setMobileOpen(false) }}>
          <Plus size={17} />{!collapsed && 'Monitor task'}
        </button>
        <nav className="sidebar__nav" aria-label="Main navigation">
          <span className="nav-label">{collapsed ? '—' : 'Workspace'}</span>
          {navItems.map(({ to, label, icon }) => (
            <NavLink key={to} to={to} onClick={() => setMobileOpen(false)} className={({ isActive }) => `nav-item ${isActive ? 'nav-item--active' : ''}`}>
              {createElement(icon, { size: 18 })}<span>{label}</span>
              {label === 'Recovery plans' && criticalTasks.length > 0 && <b>{criticalTasks.length}</b>}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar__footer">
          <NavLink to="/app/settings" onClick={() => setMobileOpen(false)} className={({ isActive }) => `nav-item ${isActive ? 'nav-item--active' : ''}`}>
            <Settings size={18} /><span>Settings</span>
          </NavLink>
          <a className="nav-item" href="mailto:support@example.com"><CircleHelp size={18} /><span>Help & feedback</span></a>
          <div className="workspace-card">
            <span className="workspace-card__avatar">{settings.company?.slice(0, 1) || 'N'}</span>
            <div><strong>{settings.company}</strong><small>Founder workspace</small></div>
          </div>
        </div>
        <button className="sidebar__collapse" onClick={() => setCollapsed((value) => !value)} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}>
          {collapsed ? <ChevronRight size={16} /> : <><ChevronLeft size={16} /><span>Collapse</span></>}
        </button>
      </aside>
      {mobileOpen && <button className="mobile-backdrop" onClick={() => setMobileOpen(false)} aria-label="Close mobile navigation" />}

      <div className="app-main">
        <header className="topbar">
          <div className="topbar__title">
            <button className="icon-btn topbar__menu" onClick={() => setMobileOpen(true)} aria-label="Open navigation"><Menu size={21} /></button>
            <div><h1>{titleInfo[0]}</h1><p>{titleInfo[1]}</p></div>
          </div>
          <div className="topbar__actions">
            <button className="search-trigger" onClick={() => navigate('/app/tasks')}><Search size={17} /><span>Search tasks</span><kbd>⌘ K</kbd></button>
            <div className="notification-wrap">
              <button className="icon-btn icon-btn--border" onClick={() => setNotificationsOpen((value) => !value)} aria-label="Notifications">
                <Bell size={18} />{criticalTasks.length > 0 && <i />}
              </button>
              {notificationsOpen && (
                <div className="notification-popover">
                  <div className="popover-header"><strong>Attention required</strong><span>{criticalTasks.length} critical</span></div>
                  {criticalTasks.length ? criticalTasks.slice(0, 3).map((task) => (
                    <button key={task.id} onClick={() => { navigate(`/app/tasks/${task.id}`); setNotificationsOpen(false) }}>
                      <div><strong>{task.title}</strong><small>{task.risk.signals[0]}</small></div>
                      <StatusBadge status={task.risk.status} small />
                    </button>
                  )) : <p className="popover-empty">No critical alerts. Your deadlines are under control.</p>}
                </div>
              )}
            </div>
            <button className="btn btn--primary topbar__add" onClick={() => setAddOpen(true)}><Plus size={16} /> Add task</button>
          </div>
        </header>
        <main className="page"><Outlet context={{ openAddTask: () => setAddOpen(true) }} /></main>
      </div>
      <AddTaskModal open={addOpen} onClose={() => setAddOpen(false)} />
    </div>
  )
}
