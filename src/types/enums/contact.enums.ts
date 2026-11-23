export const ContactStatus = {
  new: 'new',
  read: 'read',
  replied: 'replied'
} as const

export type ContactStatusType =
  (typeof ContactStatus)[keyof typeof ContactStatus]

export const ContactServicesInterest = {
  ERP: {
    key: 'ERP',
    name: { en: 'ERP', ar: 'أنظمة ERP' }
  },
  E_commerce: {
    key: 'E_commerce',
    name: { en: 'E-commerce', ar: 'التجارة الإلكترونية' }
  },
  Website: {
    key: 'Website',
    name: { en: 'Website', ar: 'موقع ويب' }
  },
  Mobile_App: {
    key: 'Mobile_App',
    name: { en: 'Mobile App', ar: 'تطبيق جوال' }
  },
  Cloud_Migration: {
    key: 'Cloud_Migration',
    name: { en: 'Cloud Migration', ar: 'الانتقال إلى السحابة' }
  },
  AI_Integration: {
    key: 'AI_Integration',
    name: { en: 'AI Integration', ar: 'تكامل الذكاء الاصطناعي' }
  }
} as const

export type ContactServicesInterestType =
  (typeof ContactServicesInterest)[keyof typeof ContactServicesInterest]['key']
