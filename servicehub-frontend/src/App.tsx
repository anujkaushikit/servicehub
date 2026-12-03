
import { useState } from 'react'
import { useAuth } from './context/AuthContext'
import LoginPage from './pages/LoginPage'
import WelcomePage from './pages/WelcomePage'
import OnboardingPage from './pages/onboarding/OnboardingPage'
 
import DashboardLayout from './components/layouts/DashboardLayout'
import OverviewPage from './components/overview/OverviewPage'
import CustomersPage from './components/customers/CustomersPage'
import ProductsPage from './components/products/ProductsPage'
import BookingsPage from './components/bookings/BookingsPage'
import TeamPage from './components/team/TeamPage'
import ReportsPage from './components/reports/ReportsPage'

import type { WorkspaceType } from './types/dashboard.types'




type AppPage = 'login' | 'welcome' | 'onboarding' | 'dashboard'

function App() {
  
  const { login } = useAuth()
  
  const [currentPage, setCurrentPage] = useState<AppPage>('login')

  const [selectedWorkspace, setSelectedWorkspace] =  useState<WorkspaceType>('shop')

  const [activeItem, setActiveItem] = useState('Overview')
  if (currentPage === 'login') {
    return (
      <LoginPage
        onLogin={(email) => {
          const authenticated = login(email)

          if (authenticated) {
            setCurrentPage('welcome')
          }

          return authenticated
        }}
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
          console.log('Completed workspace data:', values)
          setActiveItem('dashboard')
          setCurrentPage('dashboard')
        }}
      />
    )
  }

  const renderPage = () => {
   
  if (activeItem === 'Dashboard') {
    return <OverviewPage workspace={selectedWorkspace} />
  }

  if (activeItem === 'Customers') {
    return <CustomersPage />
  }

  if (activeItem === 'Products') {
    return <ProductsPage />
  }
  if (activeItem === 'Bookings') {
    return <BookingsPage />
  }
  if (activeItem === 'Team') {
    return <TeamPage />
  }
  if (activeItem === 'Reports') {
    return <ReportsPage workspace={selectedWorkspace} />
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
