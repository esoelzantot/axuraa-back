import { Model } from 'mongoose'

const isPlainObject = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) &&
  typeof value === 'object' &&
  !Array.isArray(value) &&
  Object.getPrototypeOf(value) === Object.prototype

const deepMerge = (
  current: unknown,
  update: unknown
): Record<string, unknown> | unknown => {
  if (!isPlainObject(current) || !isPlainObject(update)) return update

  const result: Record<string, unknown> = { ...current }
  for (const [key, value] of Object.entries(update)) {
    result[key] = deepMerge(current[key], value)
  }
  return result
}

/**
 * Merges object fields of an update (localized text and the like) with the
 * stored values. $set replaces whole subdocuments, so without this an update
 * that carries only one language would delete the others.
 */
export const mergeLocalizedUpdate = async <T extends Record<string, any>>(
  model: Model<any>,
  id: string,
  update: T
): Promise<T> => {
  const fields = Object.keys(update).filter((key) => isPlainObject(update[key]))
  if (fields.length === 0) return update

  const current: any = await model.findById(id).select(fields).lean()
  if (!current) return update

  const merged: Record<string, any> = { ...update }
  for (const field of fields) {
    merged[field] = deepMerge(current[field], update[field])
  }
  return merged as T
}
