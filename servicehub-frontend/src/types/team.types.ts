
export type TeamMemberStatus = 'Active' | 'Inactive'

export type TeamMemberStatusFilter = 'All' | TeamMemberStatus

export interface TeamMember {
  id: string
  employeeId: string
  name: string
  email: string
  phone: string
  department: string
  designation: string
  role: string
  joiningDate: string
  status: TeamMemberStatus
  createdAt: string
}
