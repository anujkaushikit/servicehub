
import { useState } from 'react'
import type { ReactNode } from 'react'
import Sidebar from './Sidebar'
import Topbar from './Topbar'
import { useAuth } from '../../context/AuthContext'
import { getWorkspace } from '../../utils/workspaceStorage'
import type { WorkspaceType } from '../../types/dashboard.types'

interface DashboardLayoutProps {
  children: ReactNode
  pageTitle?: string
  activeItem?: string
  onNavigate?: (item: string) => void
  workspace: WorkspaceType
  onLogout: () => void
}

export default function DashboardLayout({
  children,
  pageTitle = 'Overview',
  activeItem,
  onNavigate,
  workspace,
  onLogout,
}: DashboardLayoutProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [isCollapsed, setIsCollapsed] = useState(false)

  const [internalActiveItem, setInternalActiveItem] =
    useState(pageTitle)

  const { user } = useAuth()
  const workspaceData = getWorkspace(workspace)

  const workspaceName =
    workspaceData?.details.businessName ||
    workspaceData?.details.companyName ||
    ''

  const currentActiveItem = activeItem ?? internalActiveItem

  const handleNavigate = (item: string) => {
    setInternalActiveItem(item)
    setIsMobileOpen(false)
    onNavigate?.(item)
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar
        isOpen={isMobileOpen}
        isCollapsed={isCollapsed}
        activeItem={currentActiveItem}
        onClose={() => setIsMobileOpen(false)}
        onToggleCollapse={() => setIsCollapsed((prev) => !prev)}
        onNavigate={handleNavigate}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar
          activeItem={currentActiveItem}
          onMenuClick={() => setIsMobileOpen(true)}
          user={user}
          workspaceName={workspaceName}
          onNavigate={handleNavigate}
          onLogout={onLogout}
        />

        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}
