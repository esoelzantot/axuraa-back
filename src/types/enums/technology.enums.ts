export const TechnologyType = {
  Frontend: 'Frontend',
  Backend: 'Backend',
  Mobile: 'Mobile',
  DevOps: 'DevOps',
  Database: 'Database',
  Cloud: 'Cloud',
  AI: 'AI'
} as const

export type TechnologyTypeName =
  (typeof TechnologyType)[keyof typeof TechnologyType]
