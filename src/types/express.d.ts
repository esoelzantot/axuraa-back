import 'express'

declare module 'express-serve-static-core' {
  interface Request {
    setLocale?: (locale: string) => void
    getLocale?: () => string
    __?: (phraseOrOptions: any, ...replace: any[]) => string
    __n?: (singular: string, plural: string, count: number) => string
  }
}

export {}
