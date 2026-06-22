import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { seedActivity, seedTasks } from '../data/seed'
import { calculateRisk } from '../lib/risk'

const AppContext = createContext(null)
const STORAGE_KEY = 'sp-mini-saas-v1'

const defaultState = {
  user: null,
  onboardingComplete: false,
  tasks: seedTasks,
  activity: seedActivity,
  settings: {
    company: 'Northstar Labs',
    warningThreshold: 45,
    dailyDigest: true,
    criticalAlerts: true,
    quietHours: false,
  },
  completedActions: {},
}

const loadState = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? { ...defaultState, ...JSON.parse(saved) } : defaultState
  } catch {
    return defaultState
  }
}

export function AppProvider({ children }) {
  const [state, setState] = useState(loadState)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => setToast(null), 3200)
    return () => window.clearTimeout(timer)
  }, [toast])

  const notify = (message, tone = 'neutral') => setToast({ message, tone, id: Date.now() })

  const signIn = (email) => {
    const name = email?.split('@')[0]?.replace(/[._-]/g, ' ') || 'Founder'
    setState((current) => ({ ...current, user: { email, name } }))
    notify('Signed in successfully')
  }

  const signOut = () => {
    setState((current) => ({ ...current, user: null }))
    notify('Signed out')
  }

  const finishOnboarding = ({ name, company }) => {
    setState((current) => ({
      ...current,
      user: { ...(current.user || {}), name: name || current.user?.name || 'Founder' },
      onboardingComplete: true,
      settings: { ...current.settings, company: company || current.settings.company },
    }))
    notify('Workspace is ready', 'success')
  }

  const addActivity = (taskId, type, text) => {
    setState((current) => ({
      ...current,
      activity: [
        { id: crypto.randomUUID?.() || String(Date.now()), taskId, type, text, createdAt: new Date().toISOString() },
        ...current.activity,
      ],
    }))
  }

  const addTask = (input) => {
    const now = new Date().toISOString()
    const newTask = {
      id: crypto.randomUUID?.() || String(Date.now()),
      owner: 'You',
      priority: 'High',
      progress: 0,
      expectedProgress: 0,
      confidence: 4,
      blocker: '',
      notes: '',
      startDate: now,
      lastUpdate: now,
      createdAt: now,
      ...input,
    }
    setState((current) => ({
      ...current,
      tasks: [newTask, ...current.tasks],
      activity: [
        { id: `${newTask.id}-created`, taskId: newTask.id, type: 'created', text: 'Task created and monitoring started.', createdAt: now },
        ...current.activity,
      ],
    }))
    notify('Task added to monitoring', 'success')
    return newTask.id
  }

  const updateTask = (taskId, patch, activityText = 'Task details updated.') => {
    const now = new Date().toISOString()
    setState((current) => ({
      ...current,
      tasks: current.tasks.map((task) => task.id === taskId ? { ...task, ...patch, lastUpdate: patch.lastUpdate || now } : task),
      activity: [
        { id: `${taskId}-${Date.now()}`, taskId, type: 'progress', text: activityText, createdAt: now },
        ...current.activity,
      ],
    }))
    notify('Task updated', 'success')
  }

  const deleteTask = (taskId) => {
    setState((current) => ({
      ...current,
      tasks: current.tasks.filter((task) => task.id !== taskId),
      activity: current.activity.filter((item) => item.taskId !== taskId),
    }))
    notify('Task removed')
  }

  const toggleAction = (taskId, actionId) => {
    setState((current) => {
      const existing = current.completedActions[taskId] || []
      const next = existing.includes(actionId)
        ? existing.filter((id) => id !== actionId)
        : [...existing, actionId]
      return { ...current, completedActions: { ...current.completedActions, [taskId]: next } }
    })
  }

  const updateSettings = (patch) => {
    setState((current) => ({ ...current, settings: { ...current.settings, ...patch } }))
    notify('Settings saved', 'success')
  }

  const resetDemo = () => {
    setState({ ...defaultState, user: state.user, onboardingComplete: true })
    notify('Demo data restored')
  }

  const enrichedTasks = useMemo(() => state.tasks.map((task) => ({
    ...task,
    risk: calculateRisk(task, state.settings.warningThreshold),
  })), [state.tasks, state.settings.warningThreshold])

  const value = {
    ...state,
    tasks: enrichedTasks,
    toast,
    notify,
    signIn,
    signOut,
    finishOnboarding,
    addTask,
    updateTask,
    deleteTask,
    addActivity,
    toggleAction,
    updateSettings,
    resetDemo,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) throw new Error('useApp must be used inside AppProvider')
  return context
}
