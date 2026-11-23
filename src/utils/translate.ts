import { DEFAULT_LANGUAGE } from '@enums/language.enums.js'
import i18n from 'i18n'

/**
 * Looks a message up in the translation catalog, or returns it unchanged.
 *
 * req.__() must not be used for runtime messages: it records every unknown
 * message as a new catalog entry and expands templates inside it, and these
 * messages contain user input.
 */
export const translate = (
  message: string,
  lang: string = DEFAULT_LANGUAGE
): string => {
  const catalog = i18n.getCatalog(lang) as unknown as
    | Record<string, unknown>
    | undefined
  if (!catalog || !Object.prototype.hasOwnProperty.call(catalog, message)) {
    return message
  }
  const translated = catalog[message]
  return typeof translated === 'string' && translated ? translated : message
}
