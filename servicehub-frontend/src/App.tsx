import { lazy, Suspense, useState } from 'react'
import { useAuth } from './context/AuthContext'
import DashboardLayout from './components/layouts/DashboardLayout'
import LoginPage from './pages/LoginPage'
import WelcomePage from './pages/WelcomePage'
import type { WorkspaceType } from './types/dashboard.types'
import {
  getActiveWorkspace,
  getWorkspaces,
  saveWorkspace,
  setActiveWorkspace,
} from './utils/workspaceStorage'

const OnboardingPage = lazy(
  () => import('./pages/onboarding/OnboardingPage')
)
const OverviewPage = lazy(
  () => import('./components/overview/OverviewPage')
)
const CustomersPage = lazy(
  () => import('./components/customers/CustomersPage')
)
const ProductsPage = lazy(
  () => import('./components/products/ProductsPage')
)
const BookingsPage = lazy(
  () => import('./components/bookings/BookingsPage')
)
const TeamPage = lazy(
  () => import('./components/team/TeamPage')
)
const ReportsPage = lazy(
  () => import('./components/reports/ReportsPage')
)
const ProfilePage = lazy(
  () => import('./components/profile/ProfilePage')
)
const SettingsPage = lazy(
  () => import('./components/settings/SettingsPage')
)

function PageLoader() {
  return (
    <div className="flex min-h-[300px] items-center justify-center">
      <div className="text-center">
        <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        <p className="mt-3 text-sm text-text-secondary">
          Loading page...
        </p>
      </div>
    </div>
  )
}

type AppPage = 'login' | 'welcome' | 'onboarding' | 'dashboard'

function App() {
  const { login, logout } = useAuth()

  const [currentPage, setCurrentPage] = useState<AppPage>('login')

  const [selectedWorkspace, setSelectedWorkspace] =
    useState<WorkspaceType>(() => getActiveWorkspace() ?? 'shop')

  const [activeItem, setActiveItem] = useState('Dashboard')

  const handleLogin = (email: string) => {
    const authenticated = login(email)

    if (!authenticated) return false

    const workspaces = getWorkspaces()
    const savedActiveWorkspace = getActiveWorkspace()

    const existingWorkspace =
      savedActiveWorkspace && workspaces[savedActiveWorkspace]
        ? savedActiveWorkspace
        : workspaces.shop
          ? 'shop'
          : workspaces.company
            ? 'company'
            : null

    if (existingWorkspace) {
      setSelectedWorkspace(existingWorkspace)
      setActiveWorkspace(existingWorkspace)
      setCurrentPage('dashboard')
    } else {
      setCurrentPage('welcome')
    }

    return true
  }

  if (currentPage === 'login') {
    return <LoginPage onLogin={handleLogin} />
  }

  if (currentPage === 'welcome') {
    return (
      <WelcomePage
        onWorkspaceSelected={(workspace) => {
          setSelectedWorkspace(workspace)
          setActiveWorkspace(workspace)
          setCurrentPage('onboarding')
        }}
      />
    )
  }

  if (currentPage === 'onboarding') {
    return (
      <Suspense fallback={<PageLoader />}>
        <OnboardingPage
          workspace={selectedWorkspace}
          onBack={() => setCurrentPage('welcome')}
          onComplete={(values) => {
            saveWorkspace(selectedWorkspace, values)
            setActiveItem('Dashboard')
            setCurrentPage('dashboard')
          }}
        />
      </Suspense>
    )
  }

const handleLogout = () => {
  logout()
  // Clear ServiceHub workspace data
  localStorage.removeItem('servicehub-workspaces')
  localStorage.removeItem('servicehub-active-workspace')

  setSelectedWorkspace('shop')
  setActiveItem('Dashboard')
  setCurrentPage('login')
}
  const renderPage = () => {
    if (activeItem === 'Dashboard') {
      return <OverviewPage workspace={selectedWorkspace} />
    }

    if (activeItem === 'Customers') return <CustomersPage />
    if (activeItem === 'Products') return <ProductsPage />
    if (activeItem === 'Bookings') return <BookingsPage />
    if (activeItem === 'Team') return <TeamPage />

    if (activeItem === 'Reports') {
      return <ReportsPage workspace={selectedWorkspace} />
    }

    if (activeItem === 'Settings') {
      return <SettingsPage workspace={selectedWorkspace} />
    }
    if (activeItem === 'My Profile') {
      return <ProfilePage />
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
      workspace={selectedWorkspace}
      onLogout={handleLogout}
    >
      <Suspense fallback={<PageLoader />}>
        {renderPage()}
      </Suspense>
    </DashboardLayout>
  )
}

export default App
