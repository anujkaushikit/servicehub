import { useState } from 'react'
import SettingsNavigation from './SettingsNavigation'
import { settingsConfig } from '../../config/settings.config'
import type {
  SettingsTab,
} from '../../types/settings.types'
import type { WorkspaceType } from '../../types/dashboard.types'

interface SettingsPageProps {
  workspace: WorkspaceType
}

const sectionDetails: Record<
  SettingsTab,
  { title: string; description: string }
> = {
  profile: {
    title: 'Business Profile',
    description: 'Manage your business information and contact details.',
  },
  workspace: {
    title: 'Workspace Settings',
    description: 'Configure your ServiceHub workspace.',
  },
  departments: {
    title: 'Departments',
    description: 'Create and manage your business departments.',
  },
  roles: {
    title: 'Roles & Permissions',
    description: 'Manage user roles and access permissions.',
  },
  preferences: {
    title: 'Preferences',
    description: 'Configure currency, timezone, language and date format.',
  },
  notifications: {
    title: 'Notifications',
    description: 'Control how your workspace receives notifications.',
  },
}

export default function SettingsPage({
  workspace,
}: SettingsPageProps) {
  const [activeTab, setActiveTab] = useState<SettingsTab>('profile')

  const settings = settingsConfig[workspace]
  const activeSection = sectionDetails[activeTab]

  return (
    <div className="w-full space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text-primary">
          Settings
        </h1>

        <p className="mt-1 text-sm text-text-secondary">
          Manage your {workspace} workspace configuration.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
        <div className="rounded-xl border border-border bg-surface p-4">
          <h2 className="mb-4 text-sm font-semibold text-text-primary">
            Settings Menu
          </h2>

          <SettingsNavigation
            activeTab={activeTab}
            onTabChange={setActiveTab} 
          />
        </div>

        <div className="min-w-0 rounded-xl border border-border bg-surface p-6">
          <div className="border-b border-border pb-5">
            <h2 className="text-xl font-semibold text-text-primary">
              {activeSection.title}
            </h2>

            <p className="mt-1 text-sm text-text-secondary">
              {activeSection.description}
            </p>
          </div>

          <div className="pt-6">
            {activeTab === 'profile' && (
              <div>
                <p className="text-sm text-text-secondary">
                  Business Name
                </p>
                <p className="mt-1 font-medium text-text-primary">
                  {settings.profile.businessName}
                </p>
              </div>
            )}

            {activeTab !== 'profile' && (
              <p className="text-sm text-text-secondary">
                This settings section will be configured in the next development steps.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}