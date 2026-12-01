import type { UserRole } from '../types/auth.types'

export type Permission =
  | 'team.view'
  | 'team.create'
  | 'team.update'
  | 'team.delete'

export const rolePermissions: Record<UserRole, Permission[]> = {
  Owner: [
    'team.view',
    'team.create',
    'team.update',
    'team.delete',
  ],

  Admin: [
    'team.view',
  ],

  'HR Admin': [
    'team.view',
    'team.create',
    'team.update',
    'team.delete',
  ],

  Manager: [
    'team.view',
  ],

  Employee: [
    'team.view',
  ],
}

export function hasPermission(
  role: UserRole,
  permission: Permission
): boolean {
  return rolePermissions[role].includes(permission)
}