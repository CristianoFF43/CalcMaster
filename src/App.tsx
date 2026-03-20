import { Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/layout/app-shell'
import { AdminRoute } from './components/layout/admin-route'
import { ProtectedRoute } from './components/layout/protected-route'
import { LoginPage } from './pages/auth/login-page'
import { CallbackPage } from './pages/auth/callback-page'
import { OnboardingPage } from './pages/onboarding/onboarding-page'
import { DashboardPage } from './pages/dashboard/dashboard-page'
import { SkillTreePage } from './pages/skill-tree/skill-tree-page'
import { LessonPage } from './pages/lesson/lesson-page'
import { ChallengePage } from './pages/challenge/challenge-page'
import { ReviewPage } from './pages/review/review-page'
import { AchievementsPage } from './pages/achievements/achievements-page'
import { ProfilePage } from './pages/profile/profile-page'
import { PaywallPage } from './pages/paywall/paywall-page'
import { AdminPage } from './pages/admin/admin-page'

function App() {
  return (
    <Routes>
      <Route path="/auth/login" element={<LoginPage />} />
      <Route path="/auth/callback" element={<CallbackPage />} />
      <Route path="/paywall" element={<PaywallPage />} />

      <Route
        element={
          <ProtectedRoute>
            <AppShell />
          </ProtectedRoute>
        }
      >
        <Route path="/onboarding" element={<OnboardingPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/skill-tree" element={<SkillTreePage />} />
        <Route path="/lesson/:lessonId" element={<LessonPage />} />
        <Route path="/challenge" element={<ChallengePage />} />
        <Route path="/review" element={<ReviewPage />} />
        <Route path="/achievements" element={<AchievementsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Route>

      <Route
        path="/admin"
        element={
          <AdminRoute>
            <div className="mx-auto min-h-screen max-w-6xl px-4 py-6 md:px-6">
              <AdminPage />
            </div>
          </AdminRoute>
        }
      />

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}

export default App
