import { DEFAULT_LANGUAGE } from '@enums/language.enums.js'
import { Request } from 'express'
import { Types } from 'mongoose'

import { wantsAllLanguages } from '@utils/publicData.js'

export const localizeData = (data: any, lang: string): any => {
  if (!data) return data

  // Primitive, Date, ObjectId
  if (
    typeof data !== 'object' ||
    data instanceof Date ||
    data instanceof Types.ObjectId
  ) {
    return data
  }

  // Mongoose documents hold internal state with circular references
  if (typeof data.toObject === 'function' && !Array.isArray(data)) {
    return localizeData(data.toObject(), lang)
  }

  // Array
  if (Array.isArray(data)) {
    return data.map((item) => localizeData(item, lang))
  }

  // Object يحتوي على لغات (ILocalizedText)
  if (DEFAULT_LANGUAGE in data) {
    return data[lang] || data[DEFAULT_LANGUAGE] || ''
  }

  // Object عادي → recursion على كل مفتاح
  const result: any = {}
  for (const key in data) {
    const value = data[key]

    if (Array.isArray(value)) {
      result[key] = value.map((el) => localizeData(el, lang))
    } else if (value && typeof value === 'object') {
      result[key] = localizeData(value, lang)
    } else {
      result[key] = value
    }
  }

  return result
}

/** Localizes only the given fields of a document; ?raw=true leaves it as is */
export const localizeFields = (
  req: Request,
  doc: any,
  fields: string[]
): any => {
  const plain = doc.toObject()
  if (wantsAllLanguages(req)) return plain
  for (const field of fields) {
    if (field in plain) {
      plain[field] = localizeData(plain[field], (req as any).lang)
    }
  }
  return plain
}
