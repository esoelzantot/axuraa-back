import {
  DEFAULT_LANGUAGE,
  LanguageType,
  SUPPORTED_LANGUAGES
} from '@enums/language.enums.js'

export type ILocalizedText = {
  [key in LanguageType]?: string
} & {
  en: string
}
const schemaDefinition: any = {}
SUPPORTED_LANGUAGES.forEach((lang) => {
  schemaDefinition[lang] = {
    type: String,
    trim: true,
    required: lang === DEFAULT_LANGUAGE
  }
})
export const localizedText = {
  ...schemaDefinition,
  _id: false
}
