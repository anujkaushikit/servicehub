
import { useState } from 'react'
import {
  Plus,
  ArrowLeft,
  Pencil,
  Download,
} from 'lucide-react'
import { generateEmployeeId } from '../../utils/generateEmployeeId'
import DataTable from '../data-table/DataTable'
import DynamicForm from '../forms/DynamicForm'
import StatCard from '../dashboard/StatCard'
import Button from '../ui/Button'

import { useAuth } from '../../context/AuthContext'

import { teamData } from '../../config/team.config'
import { teamColumns } from '../../config/team-table.config'
import { teamFormConfig } from '../../config/team-form.config'

import { hasPermission } from '../../config/permissions.config'

import type {
  TeamMember,
  TeamMemberStatus,
  TeamMemberStatusFilter,
} from '../../types/team.types'

import type { FormValues } from '../../types/form.types'
import type { DashboardStat } from '../../types/dashboard.types'
import type { TableAction } from '../../types/table.types'

import { exportToCsv } from '../../utils/exportToCsv'

export default function TeamPage() {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(teamData)

  const [showForm, setShowForm] = useState(false)
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null)
  const [viewingMember, setViewingMember] = useState<TeamMember | null>(null)

  const [statusFilter, setStatusFilter] = useState<TeamMemberStatusFilter>('All')

  const [searchTerm, setSearchTerm] = useState('')

  const { user } = useAuth()

  const canCreate = Boolean(
    user && hasPermission(user.role, 'team.create')
  )

  const canUpdate = Boolean(
    user && hasPermission(user.role, 'team.update')
  )

  const canDelete = Boolean(
    user && hasPermission(user.role, 'team.delete')
  )
  const canView = Boolean(user && hasPermission(user.role, 'team.view'))
  // Dashboard statistics
  const activeMembers = teamMembers.filter(
    member => member.status === 'Active'
  ).length

  const inactiveMembers = teamMembers.filter(
    member => member.status === 'Inactive'
  ).length

  const totalDepartments = new Set(
    teamMembers.map(member => member.department)
  ).size

  const teamStats: DashboardStat[] = [
    {
      id: 'total-team',
      title: 'Total Team Members',
      value: teamMembers.length.toString(),
      icon: 'users',
      description: 'Registered employees',
      trend: 'neutral',
    },
    {
      id: 'active-members',
      title: 'Active Members',
      value: activeMembers.toString(),
      icon: 'user-check',
      description: 'Currently active employees',
      trend: 'up',
    },
    {
      id: 'inactive-members',
      title: 'Inactive Members',
      value: inactiveMembers.toString(),
      icon: 'user-x',
      description: 'Inactive employees',
      trend: 'neutral',
    },
    {
      id: 'departments',
      title: 'Departments',
      value: totalDepartments.toString(),
      icon: 'building-2',
      description: 'Departments with employees',
      trend: 'neutral',
    },
  ]

  // Apply status filter
  const filteredTeamMembers = teamMembers.filter(member => {
    return (
      statusFilter === 'All' || member.status === statusFilter
    )
  })

  // Apply search for CSV export
  const exportMembers = filteredTeamMembers.filter(member => {
    const query = searchTerm.trim().toLowerCase()

    if (!query) return true

    return [
      member.id,
      member.employeeId,
      member.name,
      member.email,
      member.phone,
      member.department,
      member.designation,
      member.role,
      member.joiningDate,
      member.status,
    ].some(value =>
      String(value ?? '').toLowerCase().includes(query)
    )
  })

  const handleAddMember = () => {
    if (!canCreate) return
    setEditingMember(null)
    setShowForm(true)
  }

  const handleEditMember = (member: TeamMember) => {
    if (!canUpdate) return
    setViewingMember(null)
    setEditingMember(member)
    setShowForm(true)
  }

  const handleDeleteMember = (member: TeamMember) => {
    if (!canDelete) return
    const confirmed = window.confirm(
      `Are you sure you want to delete ${member.name}?`
    )

    if (!confirmed) return

    setTeamMembers(previous =>
      previous.filter(item => item.id !== member.id)
    )

    alert('Team member deleted successfully!')
  }

  const handleSubmit = (values: FormValues) => {
    if (editingMember && !canUpdate) return
    if (!editingMember && !canCreate) return

    if (editingMember) {
      setTeamMembers(previous =>
        previous.map(member =>
          member.id === editingMember.id
            ? {
                ...member,
                employeeId: editingMember ? editingMember.employeeId : generateEmployeeId(teamMembers),
                name: values.name,
                email: values.email,
                phone: values.phone,
                department: values.department,
                designation: values.designation,
                role: values.role,
                joiningDate: values.joiningDate,
                status: values.status as TeamMemberStatus,
              }
            : member
        )
      )

      alert('Team member updated successfully!')
    } else {
      const newMember: TeamMember = {
        id: `TM-${String(Date.now()).slice(-6)}`,
        employeeId: generateEmployeeId(teamMembers),
        name: values.name,
        email: values.email,
        phone: values.phone,
        department: values.department,
        designation: values.designation,
        role: values.role,
        joiningDate: values.joiningDate,
        status: values.status as TeamMemberStatus,
        createdAt: new Date().toISOString().split('T')[0],
      }

      setTeamMembers(previous => [newMember, ...previous])

      alert('Team member created successfully!')
    }

    setShowForm(false)
    setEditingMember(null)
  }

  const handleExportMembers = () => {
    exportToCsv({
      data: exportMembers,
      columns: [
        { key: 'id', label: 'ID' },
        { key: 'employeeId', label: 'Employee ID' },
        { key: 'name', label: 'Name' },
        { key: 'email', label: 'Email' },
        { key: 'phone', label: 'Phone' },
        { key: 'department', label: 'Department' },
        { key: 'designation', label: 'Designation' },
        { key: 'role', label: 'Role' },
        { key: 'joiningDate', label: 'Joining Date' },
        { key: 'status', label: 'Status' },
        { key: 'createdAt', label: 'Created Date' },
      ],
      fileName: 'servicehub-team-members',
    })
  }

  const teamActions: TableAction<TeamMember>[] = [
  {
    label: 'View',
    onClick: member => setViewingMember(member),
  },
  ...(canUpdate
    ? [
        {
          label: 'Edit',
          onClick: handleEditMember,
        } satisfies TableAction<TeamMember>,
      ]
    : []),
      ...(canDelete
        ? [
            {
              label: 'Delete',
              variant: 'danger' as const,
              onClick: handleDeleteMember,
            },
          ]
        : []),
    ]

  const activeFormConfig = editingMember
    ? {
        ...teamFormConfig,
        title: 'Edit Team Member',
        description: 'Update employee information and work details.',
        submitLabel: 'Update Team Member',
      }
    : teamFormConfig

  const initialFormValues: FormValues = editingMember ? {
      employeeId: editingMember.employeeId,
      name: editingMember.name,
      email: editingMember.email,
      phone: editingMember.phone,
      department: editingMember.department,
      designation: editingMember.designation,
      role: editingMember.role,
      joiningDate: editingMember.joiningDate,
      status: editingMember.status,
    }
  : {
      employeeId: generateEmployeeId(teamMembers),
      status: 'Active',
      role: 'Employee',
    }

  // Team member details view
  if (viewingMember) {
    return (
      <div className="space-y-6">
        <Button
          type="button"
          variant="outline"
          onClick={() => setViewingMember(null)}
        >
          <ArrowLeft size={16} />
          Back to Team
        </Button>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold text-text-primary">
              Employee Details
            </h2>
            <p className="mt-1 text-sm text-text-secondary">
              View complete employee information.
            </p>
          </div>

          {canUpdate && (
            <Button onClick={() => handleEditMember(viewingMember)}>
              <Pencil size={16} />
              Edit Employee
            </Button>
          )}
        </div>

        <div className="rounded-xl border border-border bg-surface p-6">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-text-primary">
              {viewingMember.name}
            </h3>
            <p className="text-sm text-text-secondary">
              {viewingMember.employeeId}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {[
              { label: 'Employee ID', value: viewingMember.employeeId },
              { label: 'Full Name', value: viewingMember.name },
              { label: 'Email', value: viewingMember.email },
              { label: 'Phone', value: viewingMember.phone },
              { label: 'Department', value: viewingMember.department },
              { label: 'Designation', value: viewingMember.designation },
              { label: 'System Role', value: viewingMember.role },
              { label: 'Joining Date', value: viewingMember.joiningDate },
              { label: 'Status', value: viewingMember.status },
              { label: 'Created Date', value: viewingMember.createdAt },
            ].map(item => (
              <div key={item.label}>
                <p className="text-xs text-text-secondary">
                  {item.label}
                </p>
                <p className="mt-1 break-words text-sm font-medium text-text-primary">
                  {item.value || 'Not provided'}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  // Add / Edit form
  if (showForm) {
    return (
      <div className="space-y-6">
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            setShowForm(false)
            setEditingMember(null)
          }}
        >
          <ArrowLeft size={16} />
          Back to Team
        </Button>

        <DynamicForm
          key={editingMember?.id ?? 'new-team-member'}
          config={activeFormConfig}
          initialValues={initialFormValues}
          onSubmit={handleSubmit}
        />
      </div>
    )
  }
  if (!canView) {
    return (
      <div className="p-6 text-center">
        <h2 className="text-xl font-semibold">Access Denied</h2>
        <p className="mt-2 text-gray-500">
          You don't have permission to view team members.
        </p>
      </div>
    )
  }
  // Main Team Management page
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-text-primary">
            Team Management
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            Manage employees, departments and work roles.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={handleExportMembers}
          >
            <Download size={18} />
            Export CSV
          </Button>

          {canCreate && (
            <Button onClick={handleAddMember}>
              <Plus size={18} />
              Add Team Member
            </Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {teamStats.map(stat => (
          <StatCard key={stat.id} stat={stat} />
        ))}
      </div>

      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold text-text-primary">
            All Team Members
          </h3>
          <p className="text-sm text-text-secondary">
            Search, filter, sort and manage your employees.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-sm font-medium text-text-secondary">
            Status:
          </span>

          {(['All', 'Active', 'Inactive'] as TeamMemberStatusFilter[]).map(status => (
            <Button
              key={status}
              type="button"
              size="sm"
              variant={statusFilter === status ? 'primary' : 'outline'}
              onClick={() => setStatusFilter(status)}
            >
              {status === 'All' ? 'All Statuses' : status}
            </Button>
          ))}

          {(searchTerm || statusFilter !== 'All') && (
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => {
                setSearchTerm('')
                setStatusFilter('All')
              }}
            >
              Clear Filters
            </Button>
          )}
        </div>

        <DataTable
          columns={teamColumns}
          data={filteredTeamMembers}
          rowKey="id"
          searchable
          searchPlaceholder="Search by employee name, ID, department or role..."
          searchValue={searchTerm}
          onSearchChange={setSearchTerm}
          selectable
          pageSize={5}
          pageSizeOptions={[5, 10, 25, 50]}
          actions={teamActions}
          emptyMessage="No team members found."
          onSelectionChange={selectedMembers =>
            console.log('Selected team members:', selectedMembers)
          }
        />
      </div>
    </div>
  )
}
