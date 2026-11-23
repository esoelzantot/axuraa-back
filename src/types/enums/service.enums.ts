export const ServiceType = {
  solution: {
    key: 'solution',
    name: { en: 'Solution', ar: 'حل' }
  },
  service: {
    key: 'service',
    name: { en: 'Service', ar: 'خدمة' }
  }
} as const

export type ServiceTypeKind =
  (typeof ServiceType)[keyof typeof ServiceType]['key']

export const ServiceName = {
  ERP_Systems: {
    key: 'ERP_Systems',
    name: { en: 'ERP Systems', ar: 'أنظمة ERP' }
  },
  E_commerce_Platforms: {
    key: 'E_commerce_Platforms',
    name: { en: 'E-commerce Platforms', ar: 'منصات التجارة الإلكترونية' }
  },
  CRM_Solutions: {
    key: 'CRM_Solutions',
    name: { en: 'CRM Solutions', ar: 'حلول CRM' }
  },
  Data_Analytics: {
    key: 'Data_Analytics',
    name: { en: 'Data Analytics', ar: 'تحليل البيانات' }
  },
  AI_Automation: {
    key: 'AI_Automation',
    name: { en: 'AI Automation', ar: 'أتمتة الذكاء الاصطناعي' }
  }
} as const

export type ServiceNameType =
  (typeof ServiceName)[keyof typeof ServiceName]['key']
