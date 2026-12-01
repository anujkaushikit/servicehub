
import type { TableColumn } from '../types/table.types'
import type { TeamMember } from '../types/team.types'
import Badge from '../components/ui/Badge'

export const teamColumns: TableColumn<TeamMember>[] = [
  {
    key: 'employeeId',
    title: 'Employee ID',
    sortable: true,
  },
  {
    key: 'name',
    title: 'Name',
    sortable: true,
  },
  {
    key: 'email',
    title: 'Email',
    sortable: true,
  },
  {
    key: 'phone',
    title: 'Phone',
  },
  {
    key: 'department',
    title: 'Department',
    sortable: true,
  },
  {
    key: 'designation',
    title: 'Designation',
    sortable: true,
  },
  {
    key: 'role',
    title: 'Role',
    sortable: true,
  },
  {
    key: 'joiningDate',
    title: 'Joining Date',
    sortable: true,
  },
  {
    key: 'status',
    title: 'Status',
    sortable: true,
    render: (member) => (
      <Badge
        variant={member.status === 'Active' ? 'success' : 'danger'}
      >
        {member.status}
      </Badge>
    ),
  },
]
