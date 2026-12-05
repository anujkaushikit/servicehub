import type { FormValues } from './form.types'
import type { WorkspaceType } from './dashboard.types'

export interface WorkspaceData {
  id: string
  workspaceType: WorkspaceType
  details: FormValues
  createdAt: string
  updatedAt: string
}