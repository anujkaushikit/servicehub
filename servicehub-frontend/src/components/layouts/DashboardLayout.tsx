
import { useState } from 'react'
import type { ReactNode } from 'react'

import Sidebar from './Sidebar'
import Topbar from './Topbar'

interface DashboardLayoutProps {
  children: ReactNode
  pageTitle?: string
}

export default function DashboardLayout({
  children,
  pageTitle = 'Overview',
}: DashboardLayoutProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [activeItem, setActiveItem] = useState(pageTitle)

  const handleNavigate = (item: string) => {
    setActiveItem(item)
    setIsMobileOpen(false)
  }

  return (
    <div className="flex min-h-screen bg-background">

      {/* Sidebar */}
      <Sidebar
        isOpen={isMobileOpen}
        isCollapsed={isCollapsed}
        activeItem={activeItem}
        onClose={() => setIsMobileOpen(false)}
        onToggleCollapse={() => setIsCollapsed((prev) => !prev)}
        onNavigate={handleNavigate}
      />

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">

        {/* Top Navigation */}
        <Topbar
          activeItem={activeItem}
          onMenuClick={() => setIsMobileOpen(true)}
        />

        {/* Page Content */}
        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
          {children}
        </main>

      </div>
    </div>
  )
}
