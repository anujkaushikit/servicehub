import { useState } from 'react'
import type { ReactNode } from 'react'
import Sidebar from './Sidebar'
import Topbar from './Topbar'

interface DashboardLayoutProps {
  children: ReactNode
}

export default function DashboardLayout({
  children,
}: DashboardLayoutProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [activeItem, setActiveItem] = useState('Overview')

  const handleNavigate = (item: string) => {
    setActiveItem(item)
    setIsMobileOpen(false)
  }

  return (
    <div className="flex min-h-screen bg-background">

      <Sidebar
        isOpen={isMobileOpen}
        isCollapsed={isCollapsed}
        activeItem={activeItem}
        onClose={() => setIsMobileOpen(false)}
        onToggleCollapse={() => setIsCollapsed(!isCollapsed)}
        onNavigate={handleNavigate}
      />

      <div className="flex min-w-0 flex-1 flex-col">

        <Topbar
          activeItem={activeItem}
          onMenuClick={() => setIsMobileOpen(true)}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {children}
        </main>

      </div>
    </div>
  )
}
