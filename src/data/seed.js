const daysFromNow = (days, hour = 17) => {
  const date = new Date()
  date.setDate(date.getDate() + days)
  date.setHours(hour, 0, 0, 0)
  return date.toISOString()
}

const daysAgo = (days, hour = 12) => {
  const date = new Date()
  date.setDate(date.getDate() - days)
  date.setHours(hour, 0, 0, 0)
  return date.toISOString()
}

export const seedTasks = [
  {
    id: 'launch-checkout',
    title: 'Launch new checkout flow',
    project: 'Revenue Sprint',
    owner: 'You',
    priority: 'Critical',
    deadline: daysFromNow(3),
    startDate: daysAgo(9),
    progress: 48,
    expectedProgress: 82,
    lastUpdate: daysAgo(3),
    blocker: 'Payment gateway edge-case testing is taking longer than planned.',
    confidence: 2,
    notes: 'Must ship before the partner campaign goes live.',
    createdAt: daysAgo(10),
  },
  {
    id: 'investor-data-room',
    title: 'Complete investor data room',
    project: 'Fundraise',
    owner: 'Maya',
    priority: 'High',
    deadline: daysFromNow(6),
    startDate: daysAgo(7),
    progress: 61,
    expectedProgress: 68,
    lastUpdate: daysAgo(1),
    blocker: '',
    confidence: 4,
    notes: 'Financial model still needs final review.',
    createdAt: daysAgo(8),
  },
  {
    id: 'customer-onboarding',
    title: 'Prepare enterprise onboarding',
    project: 'Customer Success',
    owner: 'Noah',
    priority: 'High',
    deadline: daysFromNow(9),
    startDate: daysAgo(4),
    progress: 25,
    expectedProgress: 31,
    lastUpdate: daysAgo(0),
    blocker: '',
    confidence: 4,
    notes: 'Create checklist, training deck, and kickoff agenda.',
    createdAt: daysAgo(5),
  },
  {
    id: 'pricing-page',
    title: 'Publish pricing page refresh',
    project: 'Website',
    owner: 'You',
    priority: 'Medium',
    deadline: daysFromNow(12),
    startDate: daysAgo(2),
    progress: 22,
    expectedProgress: 18,
    lastUpdate: daysAgo(0),
    blocker: '',
    confidence: 5,
    notes: 'Copy and design are approved.',
    createdAt: daysAgo(3),
  },
  {
    id: 'security-questionnaire',
    title: 'Finish security questionnaire',
    project: 'Enterprise Deal',
    owner: 'Arjun',
    priority: 'Critical',
    deadline: daysFromNow(2),
    startDate: daysAgo(5),
    progress: 72,
    expectedProgress: 88,
    lastUpdate: daysAgo(2),
    blocker: 'Waiting on infrastructure answers from the engineering lead.',
    confidence: 3,
    notes: 'Deal cannot move to legal review until this is submitted.',
    createdAt: daysAgo(6),
  },
  {
    id: 'monthly-close',
    title: 'Close monthly finance reporting',
    project: 'Operations',
    owner: 'Maya',
    priority: 'Medium',
    deadline: daysFromNow(5),
    startDate: daysAgo(4),
    progress: 77,
    expectedProgress: 74,
    lastUpdate: daysAgo(0),
    blocker: '',
    confidence: 5,
    notes: 'Bank reconciliation is complete.',
    createdAt: daysAgo(5),
  },
]

export const seedActivity = [
  { id: 'a1', taskId: 'launch-checkout', type: 'risk', text: 'Moved to critical risk after 3 days without an update.', createdAt: daysAgo(0, 9) },
  { id: 'a2', taskId: 'security-questionnaire', type: 'blocker', text: 'Blocker added: waiting on infrastructure answers.', createdAt: daysAgo(1, 16) },
  { id: 'a3', taskId: 'investor-data-room', type: 'progress', text: 'Progress updated from 46% to 61%.', createdAt: daysAgo(1, 11) },
  { id: 'a4', taskId: 'pricing-page', type: 'created', text: 'Task created and baseline pace calculated.', createdAt: daysAgo(3, 14) },
]
