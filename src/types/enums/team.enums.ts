export const TeamMemberStatus = {
  active: 'active',
  inactive: 'inactive'
} as const

export type TeamMemberStatusType =
  (typeof TeamMemberStatus)[keyof typeof TeamMemberStatus]
