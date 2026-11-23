export const RoleLevel = {
  founder: 1,
  manager: 2,
  developer: 3
} as const

export type RoleLevelType = (typeof RoleLevel)[keyof typeof RoleLevel]
