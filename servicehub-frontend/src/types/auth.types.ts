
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
  phone?: string
  jobTitle?: string
  employeeId?: string
  profileImage?: string
  accountStatus?: 'Active' | 'Inactive'
  createdAt?: string
  updatedAt?: string
}

export interface AuthSession {
  user: AuthUser
  accessToken: string
}
