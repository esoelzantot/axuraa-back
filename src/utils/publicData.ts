import { Request } from 'express'

const PRIVATE_FIELDS = new Set(['email', 'phone_number'])

const removePrivateFields = (value: any): any => {
  if (Array.isArray(value)) return value.map(removePrivateFields)
  if (!value || typeof value !== 'object') return value

  return Object.fromEntries(
    Object.entries(value)
      .filter(([key]) => !PRIVATE_FIELDS.has(key))
      .map(([key, item]) => [key, removePrivateFields(item)])
  )
}

/**
 * Removes personal contact details, including those of embedded records,
 * unless the request comes from a signed-in admin.
 */
export const hideContactDetails = (req: Request, data: unknown): unknown => {
  if ((req as any).admin) return data
  // Serialize first: documents and ObjectIds become plain JSON values
  return removePrivateFields(JSON.parse(JSON.stringify(data)))
}

/** ?raw=true returns every language, which edit forms need */
export const wantsAllLanguages = (req: Request): boolean =>
  req.query.raw === 'true'
