import type { TeamMember } from '../types/team.types'

export function generateEmployeeId(
  teamMembers: TeamMember[]
): string {
  const highestNumber = teamMembers.reduce((highest, member) => {
    const match = member.employeeId.match(/^EMP-(\d+)$/)

    if (!match) return highest

    return Math.max(highest, Number(match[1]))
  }, 0)

  const nextNumber = highestNumber + 1

  return `EMP-${String(nextNumber).padStart(3, '0')}`
}