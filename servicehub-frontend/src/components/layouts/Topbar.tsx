
import { useState } from 'react'
import {
  Menu,
  Search,
  Bell,
  ChevronDown,
  UserRound,
  Settings,
  LogOut,
} from 'lucide-react'

interface TopbarProps {
  onMenuClick: () => void
  activeItem: string
}

export default function Topbar({
  onMenuClick,
  activeItem,
}: TopbarProps) {
  const [showProfile, setShowProfile] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-border bg-surface px-4 sm:px-6">

      {/* Left section */}
      <div className="flex min-w-0 items-center gap-3">
        <button
          onClick={onMenuClick}
          className="rounded-lg p-2 text-text-secondary hover:bg-background lg:hidden"
          aria-label="Open sidebar"
        >
          <Menu size={22} />
        </button>

        <div className="min-w-0">
          <h1 className="truncate text-base font-semibold text-text-primary">
            {activeItem}
          </h1>
          <p className="hidden text-xs text-text-secondary sm:block">
            Manage your business efficiently
          </p>
        </div>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-2 sm:gap-4">

        {/* Search */}
        <div className="hidden items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 md:flex">
          <Search size={17} className="text-text-secondary" />

          <input
            type="search"
            placeholder="Search anything..."
            className="w-40 bg-transparent text-sm text-text-primary outline-none placeholder:text-text-secondary lg:w-56"
          />
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications)
              setShowProfile(false)
            }}
            className="relative rounded-lg p-2 text-text-secondary hover:bg-background"
            aria-label="Notifications"
          >
            <Bell size={20} />

            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-danger" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 top-12 w-64 rounded-xl border border-border bg-surface p-4 shadow-lg">
              <p className="font-semibold text-text-primary">
                Notifications
              </p>
              <p className="mt-2 text-sm text-text-secondary">
                You're all caught up!
              </p>
            </div>
          )}
        </div>

        {/* Profile */}
        <div className="relative">
          <button
            onClick={() => {
              setShowProfile(!showProfile)
              setShowNotifications(false)
            }}
            className="flex items-center gap-2 rounded-lg p-1.5 hover:bg-background"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
              AK
            </div>

            <div className="hidden text-left sm:block">
              <p className="text-sm font-semibold text-text-primary">
                Admin User
              </p>
              <p className="text-xs text-text-secondary">
                Administrator
              </p>
            </div>

            <ChevronDown size={16} className="hidden text-text-secondary sm:block" />
          </button>

          {showProfile && (
            <div className="absolute right-0 top-12 w-52 rounded-xl border border-border bg-surface p-2 shadow-lg">
              <div className="border-b border-border px-3 py-2">
                <p className="text-sm font-semibold text-text-primary">
                  Admin User
                </p>
                <p className="text-xs text-text-secondary">
                  admin@servicehub.com
                </p>
              </div>

              <button className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-text-primary hover:bg-background">
                <UserRound size={17} />
                My Profile
              </button>

              <button className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-text-primary hover:bg-background">
                <Settings size={17} />
                Settings
              </button>

              <button className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-danger hover:bg-background">
                <LogOut size={17} />
                Sign Out
              </button>
            </div>
          )}
        </div>

      </div>
    </header>
  )
}
