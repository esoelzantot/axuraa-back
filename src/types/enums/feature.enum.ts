export const FeatureSP = {
  SERVICE: 'Service',
  PROJECT: 'Project'
} as const

export type FeatureSPType = (typeof FeatureSP)[keyof typeof FeatureSP]
