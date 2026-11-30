
import { useState } from 'react'
import type { ReactNode } from 'react'

import Sidebar from './Sidebar'
import Topbar from './Topbar'

interface DashboardLayoutProps {
  children: ReactNode
  pageTitle?: string
  activeItem?: string
  onNavigate?: (item: string) => void
}

export default function DashboardLayout({
  children,
  pageTitle = 'Overview',
  activeItem,
  onNavigate,
}: DashboardLayoutProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [internalActiveItem, setInternalActiveItem] = useState(pageTitle)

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
        />

        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}
