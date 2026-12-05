import type { WorkspaceType } from './dashboard.types'

export type SettingsTab =
  | 'profile'
  | 'workspace'
  | 'departments'
  | 'roles'
  | 'preferences'
  | 'notifications'

export interface BusinessProfile {
  businessName: string
  legalName: string
  email: string
  phone: string
  website: string
  address: string
  city: string
  state: string
  country: string
  postalCode: string
  logoUrl: string
}

export interface WorkspacePreferences {
  currency: string
  timezone: string
  dateFormat: string
  language: string
}

export interface NotificationPreferences {
  emailNotifications: boolean
  bookingNotifications: boolean
  customerNotifications: boolean
  teamNotifications: boolean
  taskNotifications: boolean
  marketingNotifications: boolean
}

export type DepartmentStatus = 'Active' | 'Inactive'

export interface Department {
  id: string
  name: string
  description: string
  manager: string
  status: DepartmentStatus
  createdAt: string
}

export interface WorkspaceSettings {
  workspaceType: WorkspaceType
  profile: BusinessProfile
  preferences: WorkspacePreferences
  notifications: NotificationPreferences
  departments: Department[]
}