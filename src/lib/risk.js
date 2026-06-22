const HOUR = 1000 * 60 * 60
const DAY = HOUR * 24

export const clamp = (value, min, max) => Math.min(Math.max(value, min), max)

export const daysBetween = (from, to) => Math.ceil((new Date(to).getTime() - new Date(from).getTime()) / DAY)

export function calculateRisk(task, warningThreshold = 45) {
  const now = new Date()
  const deadline = new Date(task.deadline)
  const lastUpdate = new Date(task.lastUpdate || task.createdAt || now)
  const daysLeft = Math.max(0, Math.ceil((deadline - now) / DAY))
  const inactivityDays = Math.max(0, Math.floor((now - lastUpdate) / DAY))
  const progressGap = Math.max(0, Number(task.expectedProgress || 0) - Number(task.progress || 0))

  let score = 0
  score += clamp(progressGap * 1.15, 0, 40)
  score += clamp(inactivityDays * 8, 0, 24)
  score += daysLeft <= 2 ? 22 : daysLeft <= 5 ? 14 : daysLeft <= 8 ? 7 : 0
  score += task.blocker?.trim() ? 14 : 0
  score += task.priority === 'Critical' ? 8 : task.priority === 'High' ? 4 : 0
  score += task.confidence <= 2 ? 10 : task.confidence === 3 ? 4 : 0
  score = Math.round(clamp(score, 0, 100))

  let status = 'Healthy'
  if (score >= Math.max(65, warningThreshold + 20)) status = 'Critical'
  else if (score >= warningThreshold) status = 'Warning'

  const signals = []
  if (progressGap >= 20) signals.push(`${progressGap}% behind expected pace`)
  else if (progressGap >= 8) signals.push(`${progressGap}% below expected pace`)
  if (inactivityDays >= 2) signals.push(`${inactivityDays} days without an update`)
  if (daysLeft <= 5) signals.push(`${daysLeft} day${daysLeft === 1 ? '' : 's'} remaining`)
  if (task.blocker?.trim()) signals.push('Active blocker reported')
  if (task.confidence <= 2) signals.push('Low delivery confidence')
  if (!signals.length) signals.push('Progress and momentum are on plan')

  return { score, status, signals, daysLeft, inactivityDays, progressGap }
}

export function buildRecoveryPlan(task, risk) {
  const actions = []

  if (task.blocker?.trim()) {
    actions.push({
      id: `unblock-${task.id}`,
      title: 'Remove the active blocker',
      detail: `Assign one owner and resolve or escalate: “${task.blocker}”`,
      effort: '30 min',
      impact: 'High',
    })
  }

  if (risk.progressGap >= 12) {
    actions.push({
      id: `scope-${task.id}`,
      title: 'Cut the delivery to its must-have scope',
      detail: 'Move non-essential work into a follow-up task and protect only the deadline-critical outcome.',
      effort: '20 min',
      impact: 'High',
    })
  }

  if (risk.daysLeft <= 5) {
    actions.push({
      id: `checkpoint-${task.id}`,
      title: 'Create a daily proof-of-progress checkpoint',
      detail: 'Require a concrete artifact or measurable progress update before the end of each day.',
      effort: '10 min/day',
      impact: 'Medium',
    })
  }

  if (risk.inactivityDays >= 2 || task.owner !== 'You') {
    actions.push({
      id: `owner-${task.id}`,
      title: 'Confirm the next owner action',
      detail: `Ask ${task.owner} for the exact next deliverable, due time, and dependency needed to complete it.`,
      effort: '10 min',
      impact: 'Medium',
    })
  }

  if (task.priority === 'Critical' && risk.score >= 65) {
    actions.push({
      id: `protect-${task.id}`,
      title: 'Protect a focused execution block',
      detail: 'Reserve a distraction-free block today and pause one lower-value commitment.',
      effort: '90 min',
      impact: 'High',
    })
  }

  if (actions.length < 3) {
    actions.push({
      id: `review-${task.id}`,
      title: 'Reconfirm the completion definition',
      detail: 'Write the smallest verifiable outcome that counts as done and remove ambiguous acceptance criteria.',
      effort: '15 min',
      impact: 'Medium',
    })
  }

  return actions.slice(0, 5)
}

export const formatDate = (value, options = {}) => new Intl.DateTimeFormat('en', {
  month: 'short',
  day: 'numeric',
  ...options,
}).format(new Date(value))

export const relativeTime = (value) => {
  const diff = Date.now() - new Date(value).getTime()
  const hours = Math.floor(diff / HOUR)
  if (hours < 1) return 'Just now'
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  return `${days}d ago`
}
