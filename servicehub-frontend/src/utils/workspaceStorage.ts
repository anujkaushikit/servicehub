import type { FormValues } from '../types/form.types'
import type { WorkspaceType } from '../types/dashboard.types'
import type { WorkspaceData } from '../types/workspace.types'

type WorkspaceStore = Partial<Record<WorkspaceType, WorkspaceData>>

const STORAGE_KEY = 'servicehub-workspaces'
const ACTIVE_WORKSPACE_KEY = 'servicehub-active-workspace'

export function getWorkspaces(): WorkspaceStore {
  try {
    const storedData = localStorage.getItem(STORAGE_KEY)

    if (!storedData) return {}

    return JSON.parse(storedData) as WorkspaceStore
  } catch {
    return {}
  }
}

export function getWorkspace(
  workspaceType: WorkspaceType
): WorkspaceData | null {
  return getWorkspaces()[workspaceType] ?? null
}

export function saveWorkspace(
  workspaceType: WorkspaceType,
  details: FormValues
): WorkspaceData {
  const workspaces = getWorkspaces()
  const existingWorkspace = workspaces[workspaceType]
  const now = new Date().toISOString()

  const workspace: WorkspaceData = {
    id: existingWorkspace?.id ?? `${workspaceType}-${Date.now()}`,
    workspaceType,
    details,
    createdAt: existingWorkspace?.createdAt ?? now,
    updatedAt: now,
  }

  workspaces[workspaceType] = workspace

  localStorage.setItem(STORAGE_KEY, JSON.stringify(workspaces))
  setActiveWorkspace(workspaceType)

  return workspace
}

export function getActiveWorkspace(): WorkspaceType | null {
  const activeWorkspace = localStorage.getItem(ACTIVE_WORKSPACE_KEY)

  if (activeWorkspace === 'shop' || activeWorkspace === 'company') {
    return activeWorkspace
  }

  return null
}

export function setActiveWorkspace(
  workspaceType: WorkspaceType
): void {
  localStorage.setItem(ACTIVE_WORKSPACE_KEY, workspaceType)
}