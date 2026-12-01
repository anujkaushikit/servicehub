import type { AuthUser, UserRole } from '../types/auth.types'

export const demoUsers: AuthUser[] = [
  {
    id: 'USR-001',
    tenantId: 'TENANT-001',
    name: 'ServiceHub Owner',
    email: 'owner@servicehub.demo',
    role: 'Owner',
  },
  {
    id: 'USR-002',
    tenantId: 'TENANT-001',
    name: 'HR Administrator',
    email: 'hr@servicehub.demo',
    role: 'HR Admin',
    department: 'HR',
  },
  {
    id: 'USR-003',
    tenantId: 'TENANT-001',
    name: 'Team Manager',
    email: 'manager@servicehub.demo',
    role: 'Manager',
    department: 'Operations',
  },
  {
    id: 'USR-004',
    tenantId: 'TENANT-001',
    name: 'Team Employee',
    email: 'employee@servicehub.demo',
    role: 'Employee',
    department: 'Sales',
  },
]

export const defaultDemoRole: UserRole = 'Owner'