
import { useState } from 'react'

import LoginPage from './pages/LoginPage'
import WelcomePage from './pages/WelcomePage'
import OnboardingPage from './pages/onboarding/OnboardingPage'

type WorkspaceType = 'shop' | 'company'

type AppPage = 'login' | 'welcome' | 'onboarding'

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

  return (
    <OnboardingPage
      workspace={selectedWorkspace}
      onBack={() => setCurrentPage('welcome')}
    />
  )
}

export default App
