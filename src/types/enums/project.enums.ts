export const ProjectStatus = {
  planned: {
    key: 'planned',
    name: { en: 'Planned', ar: 'مخطط' }
  },
  in_progress: {
    key: 'in_progress',
    name: { en: 'In Progress', ar: 'قيد التنفيذ' }
  },
  completed: {
    key: 'completed',
    name: { en: 'Completed', ar: 'مكتمل' }
  }
} as const

export type ProjectStatusType =
  (typeof ProjectStatus)[keyof typeof ProjectStatus]['key']
