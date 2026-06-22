import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AppProvider, useApp } from './context/AppContext'
import AppShell from './components/AppShell'
import Toast from './components/Toast'
import LandingPage from './pages/LandingPage'
import SignInPage from './pages/SignInPage'
import OnboardingPage from './pages/OnboardingPage'
import DashboardPage from './pages/DashboardPage'
import TasksPage from './pages/TasksPage'
import TaskDetailPage from './pages/TaskDetailPage'
import RecoveryPage from './pages/RecoveryPage'
import ActivityPage from './pages/ActivityPage'
import SettingsPage from './pages/SettingsPage'

function ProtectedApp() {
  const { user, onboardingComplete } = useApp()
  const location = useLocation()
  if (!user) return <Navigate to="/signin" replace state={{ from: location.pathname }} />
  if (!onboardingComplete) return <Navigate to="/onboarding" replace />
  return <AppShell />
}

function OnboardingGate() {
  const { user, onboardingComplete } = useApp()
  if (!user) return <Navigate to="/signin" replace />
  if (onboardingComplete) return <Navigate to="/app/dashboard" replace />
  return <OnboardingPage />
}

function AppRoutes() {
  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/signin" element={<SignInPage />} />
        <Route path="/onboarding" element={<OnboardingGate />} />
        <Route path="/app" element={<ProtectedApp />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="tasks" element={<TasksPage />} />
          <Route path="tasks/:id" element={<TaskDetailPage />} />
          <Route path="recovery" element={<RecoveryPage />} />
          <Route path="activity" element={<ActivityPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Toast />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AppRoutes />
      </AppProvider>
    </BrowserRouter>
  )
}
