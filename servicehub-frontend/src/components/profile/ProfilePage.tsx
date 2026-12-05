
import { useEffect, useState } from 'react'
import { Camera, Pencil, Save, X, UserRound } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import Button from '../ui/Button'
import Card from '../ui/Card'
import Input from '../ui/Input'
import type { AuthUser } from '../../types/auth.types'

type ProfileForm = {
  name: string
  email: string
  phone: string
  jobTitle: string
  department: string
  employeeId: string
  profileImage: string
}

export default function ProfilePage() {
  const { user, updateProfile } = useAuth()

  const [isEditing, setIsEditing] = useState(false)
  const [form, setForm] = useState<ProfileForm>({
    name: '',
    email: '',
    phone: '',
    jobTitle: '',
    department: '',
    employeeId: '',
    profileImage: '',
  })

  useEffect(() => {
    if (!user) return

    setForm({
      name: user.name,
      email: user.email,
      phone: user.phone ?? '',
      jobTitle: user.jobTitle ?? '',
      department: user.department ?? '',
      employeeId: user.employeeId ?? '',
      profileImage: user.profileImage ?? '',
    })
  }, [user])

  if (!user) return null

  const handleChange = (field: keyof ProfileForm, value: string) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }))
  }

  const handleCancel = () => {
    setForm({
      name: user.name,
      email: user.email,
      phone: user.phone ?? '',
      jobTitle: user.jobTitle ?? '',
      department: user.department ?? '',
      employeeId: user.employeeId ?? '',
      profileImage: user.profileImage ?? '',
    })

    setIsEditing(false)
  }

  const handleSave = () => {
    const updates: Partial<AuthUser> = {
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      jobTitle: form.jobTitle.trim(),
      department: form.department.trim(),
      employeeId: form.employeeId.trim(),
      profileImage: form.profileImage.trim(),
    }

    if (!updates.name || !updates.email) return

    updateProfile(updates)
    setIsEditing(false)
  }

  const initials = user.name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('')

  return (
    <div className="w-full space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">
            My Profile
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            Manage your personal account information.
          </p>
        </div>

        {!isEditing ? (
          <Button onClick={() => setIsEditing(true)}>
            <Pencil size={16} />
            Edit Profile
          </Button>
        ) : (
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleCancel}>
              <X size={16} />
              Cancel
            </Button>
            <Button onClick={handleSave}>
              <Save size={16} />
              Save Changes
            </Button>
          </div>
        )}
      </div>

      <Card>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-blue-100 to-violet-200 text-2xl font-bold text-blue-700">
            {form.profileImage ? (
              <img
                src={form.profileImage}
                alt="Profile"
                className="h-full w-full object-cover"
              />
            ) : (
              initials || 'U'
            )}
          </div>

          <div>
            <h2 className="text-xl font-semibold text-text-primary">
              {user.name}
            </h2>
            <p className="mt-1 text-sm text-text-secondary">
              {user.role}
            </p>
            <p className="mt-1 text-sm text-text-secondary">
              {user.email}
            </p>
          </div>
        </div>
      </Card>

      <Card>
        <div className="mb-5 flex items-center gap-2">
          <UserRound size={20} className="text-primary" />
          <h2 className="text-lg font-semibold text-text-primary">
            Personal Information
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <Input
            label="Full Name"
            value={form.name}
            disabled={!isEditing}
            onChange={(value) => handleChange('name', value)}
            placeholder="Enter your full name"
          />

          <Input
            label="Email Address"
            type="email"
            value={form.email}
            disabled={!isEditing}
            onChange={(value) => handleChange('email', value)}
            placeholder="Enter email address"
          />

          <Input
            label="Phone Number"
            value={form.phone}
            disabled={!isEditing}
            onChange={(value) => handleChange('phone', value)}
            placeholder="Enter phone number"
          />

          <Input
            label="Job Title"
            value={form.jobTitle}
            disabled={!isEditing}
            onChange={(value) => handleChange('jobTitle', value)}
            placeholder="Enter job title"
          />

          <Input
            label="Department"
            value={form.department}
            disabled={!isEditing}
            onChange={(value) => handleChange('department', value)}
            placeholder="Enter department"
          />

          <Input
            label="Employee ID"
            value={form.employeeId}
            disabled={!isEditing}
            onChange={(value) => handleChange('employeeId', value)}
            placeholder="Enter employee ID"
          />

          <div className="md:col-span-2">
            <Input
              label="Profile Image URL"
              value={form.profileImage}
              disabled={!isEditing}
              onChange={(value) => handleChange('profileImage', value)}
              placeholder="Enter profile image URL"
            />
          </div>
        </div>
      </Card>

      <Card>
        <div className="mb-5">
          <h2 className="text-lg font-semibold text-text-primary">
            Account Information
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            These details are managed by your workspace.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <p className="text-sm text-text-secondary">Role</p>
            <p className="mt-1 font-medium text-text-primary">
              {user.role}
            </p>
          </div>

          <div>
            <p className="text-sm text-text-secondary">Account Status</p>
            <p className="mt-1 font-medium text-text-primary">
              {user.accountStatus ?? 'Active'}
            </p>
          </div>

          <div>
            <p className="text-sm text-text-secondary">User ID</p>
            <p className="mt-1 font-medium text-text-primary">
              {user.id}
            </p>
          </div>

          <div>
            <p className="text-sm text-text-secondary">Workspace ID</p>
            <p className="mt-1 font-medium text-text-primary">
              {user.tenantId}
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}
