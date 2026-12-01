export type UserRole =
  | 'Owner'
  | 'Admin'
  | 'HR Admin'
  | 'Manager'
  | 'Employee'

export interface AuthUser {
  id: string
  tenantId: string
  name: string
  email: string
  role: UserRole
  department?: string
}

export interface AuthSession {
  user: AuthUser
  accessToken: string
}