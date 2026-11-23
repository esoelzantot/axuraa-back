export const SUPPORTED_LANGUAGES = ['en', 'ar'] as const

export type LanguageType = (typeof SUPPORTED_LANGUAGES)[number]

export const DEFAULT_LANGUAGE: LanguageType = 'en'

export const isSupportedLanguage = (lang: string): lang is LanguageType => {
  return SUPPORTED_LANGUAGES.includes(lang as LanguageType)
}
