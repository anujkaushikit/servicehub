
import { useState } from 'react'

import LoginPage from './pages/LoginPage'
import WelcomePage from './pages/WelcomePage'
import OnboardingPage from './pages/onboarding/OnboardingPage' 
import DashboardPage from './components/dashboard/DashboardPage'
import DashboardLayout from './components/layouts/DashboardLayout'

type WorkspaceType = 'shop' | 'company'

type AppPage =
  | 'login'
  | 'welcome'
  | 'onboarding'
  | 'dashboard'

function App() {
  const [currentPage, setCurrentPage] = useState<AppPage>('login')

  const [selectedWorkspace, setSelectedWorkspace] =
    useState<WorkspaceType>('shop')

  if (currentPage === 'login') {
    return (
      <LoginPage
        onLogin={() => setCurrentPage('welcome')}
      />
    )
  }

  if (currentPage === 'welcome') {
    return (
      <WelcomePage
        onWorkspaceSelected={(workspace) => {
          setSelectedWorkspace(workspace)
          setCurrentPage('onboarding')
        }}
      />
    )
  }

  if (currentPage === 'onboarding') {
    return (
      <OnboardingPage
        workspace={selectedWorkspace}
        onBack={() => setCurrentPage('welcome')}
        onComplete={() => setCurrentPage('dashboard')}
      />
    )
  }

  return (
    <DashboardLayout>
      <DashboardPage workspace={selectedWorkspace} />
    </DashboardLayout>
  )
}

export default App
