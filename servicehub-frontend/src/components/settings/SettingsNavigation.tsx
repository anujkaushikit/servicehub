import {  Building2,  Store,  Users,  ShieldCheck,  SlidersHorizontal,  Bell,} from 'lucide-react'

import type { SettingsTab } from '../../types/settings.types'

interface SettingsNavigationProps {
  activeTab: SettingsTab
  onTabChange: (tab: SettingsTab) => void
}

const navigationItems: {
  id: SettingsTab
  label: string
  description: string
  icon: typeof Building2
}[] = [
  {
    id: 'profile',
    label: 'Business Profile',
    description: 'Business details and contact information',
    icon: Building2,
  },
  {
    id: 'workspace',
    label: 'Workspace',
    description: 'Workspace configuration',
    icon: Store,
  },
  {
    id: 'departments',
    label: 'Departments',
    description: 'Manage business departments',
    icon: Users,
  },
  {
    id: 'roles',
    label: 'Roles & Permissions',
    description: 'Manage access and permissions',
    icon: ShieldCheck,
  },
  {
    id: 'preferences',
    label: 'Preferences',
    description: 'Language, currency and timezone',
    icon: SlidersHorizontal,
  },
  {
    id: 'notifications',
    label: 'Notifications',
    description: 'Manage notification preferences',
    icon: Bell,
  },
]

export default function SettingsNavigation({
  activeTab,
  onTabChange, 
}: SettingsNavigationProps) {
  return (
    <nav className="space-y-2">
      {navigationItems.map((item) => {
        const Icon = item.icon
        const isActive = activeTab === item.id

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onTabChange(item.id)}
            className={`flex w-full items-start gap-3 rounded-xl p-3 text-left transition-colors ${
              isActive
                ? 'bg-primary text-white'
                : 'text-text-secondary hover:bg-background hover:text-text-primary'
            }`}
          >
            <Icon size={20} className="mt-0.5 shrink-0" />

            <span className="min-w-0">
              <span className="block text-sm font-medium">
                {item.label}
              </span>

              <span
                className={`mt-1 block text-xs ${
                  isActive ? 'text-white/80' : 'text-text-secondary'
                }`}
              >
                {item.description}
              </span>
            </span>
          </button>
        )
      })}
    </nav>
  )
}