import type { WorkspaceType } from '../types/dashboard.types'
import type { WorkspaceSettings } from '../types/settings.types'

export const settingsConfig: Record<WorkspaceType, WorkspaceSettings> = {
  shop: {
    workspaceType: 'shop',

    profile: {
      businessName: 'My Shop',
      legalName: '',
      email: 'shop@example.com',
      phone: '',
      website: '',
      address: '',
      city: '',
      state: '',
      country: 'India',
      postalCode: '',
      logoUrl: '',
    },

    preferences: {
      currency: 'INR',
      timezone: 'Asia/Kolkata',
      dateFormat: 'DD/MM/YYYY',
      language: 'English',
    },

    notifications: {
      emailNotifications: true,
      bookingNotifications: true,
      customerNotifications: true,
      teamNotifications: true,
      taskNotifications: true,
      marketingNotifications: false,
    },

    departments: [
      {
        id: 'DEP-001',
        name: 'Sales',
        description: 'Sales and customer acquisition',
        manager: '',
        status: 'Active',
        createdAt: '2026-01-01',
      },
      {
        id: 'DEP-002',
        name: 'Operations',
        description: 'Daily shop operations',
        manager: '',
        status: 'Active',
        createdAt: '2026-01-01',
      },
    ],
  },

  company: {
    workspaceType: 'company',

    profile: {
      businessName: 'My Company',
      legalName: '',
      email: 'company@example.com',
      phone: '',
      website: '',
      address: '',
      city: '',
      state: '',
      country: 'India',
      postalCode: '',
      logoUrl: '',
    },

    preferences: {
      currency: 'INR',
      timezone: 'Asia/Kolkata',
      dateFormat: 'DD/MM/YYYY',
      language: 'English',
    },

    notifications: {
      emailNotifications: true,
      bookingNotifications: true,
      customerNotifications: true,
      teamNotifications: true,
      taskNotifications: true,
      marketingNotifications: false,
    },

    departments: [
      {
        id: 'DEP-001',
        name: 'Human Resources',
        description: 'Employee management and HR operations',
        manager: '',
        status: 'Active',
        createdAt: '2026-01-01',
      },
      {
        id: 'DEP-002',
        name: 'Finance',
        description: 'Financial management and accounting',
        manager: '',
        status: 'Active',
        createdAt: '2026-01-01',
      },
      {
        id: 'DEP-003',
        name: 'IT',
        description: 'Technology and IT operations',
        manager: '',
        status: 'Active',
        createdAt: '2026-01-01',
      },
      {
        id: 'DEP-004',
        name: 'Sales',
        description: 'Sales and business development',
        manager: '',
        status: 'Active',
        createdAt: '2026-01-01',
      },
    ],
  },
}