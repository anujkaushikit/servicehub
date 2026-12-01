
import { useState } from 'react'

import LoginPage from './pages/LoginPage'
import WelcomePage from './pages/WelcomePage'
import OnboardingPage from './pages/onboarding/OnboardingPage'
import DashboardPage from './components/dashboard/DashboardPage'
import DashboardLayout from './components/layouts/DashboardLayout'

import CustomersPage from './components/customers/CustomersPage'
import ProductsPage from './components/products/ProductsPage'

import type { WorkspaceType } from './types/dashboard.types'
import type { FormValues } from './types/form.types'

type AppPage = 'login' | 'welcome' | 'onboarding' | 'dashboard'

function App() {
  const [currentPage, setCurrentPage] = useState<AppPage>('login')

  const [selectedWorkspace, setSelectedWorkspace] =
    useState<WorkspaceType>('shop')

  const [workspaceData, setWorkspaceData] =
    useState<FormValues>({})

  const [activeItem, setActiveItem] = useState('Overview')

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
        onComplete={(values) => {
          setWorkspaceData(values)
          console.log('Completed workspace data:', values)

          setActiveItem('Overview')
          setCurrentPage('dashboard')
        }}
      />
    )
  }

  const renderPage = () => {
  if (activeItem === 'Overview') {
    return <DashboardPage workspace={selectedWorkspace} />
  }

  if (activeItem === 'Customers') {
    return <CustomersPage />
  }

  if (activeItem === 'Products') {
    return <ProductsPage />
  }
  
  return (
    <div className="rounded-xl border border-border bg-surface p-6">
      <h2 className="text-xl font-semibold text-text-primary">
        {activeItem}
      </h2>
      <p className="mt-2 text-text-secondary">
        This module is coming soon.
      </p>
    </div>
  )
}

  return (
    <DashboardLayout
      pageTitle={activeItem}
      activeItem={activeItem}
      onNavigate={setActiveItem}
    >
      {renderPage()}
    </DashboardLayout>
  )
}

export default App
