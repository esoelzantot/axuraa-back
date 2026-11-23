import CreateError from 'http-errors'
import { Model } from 'mongoose'

/** Throws 404 unless every given id exists. Empty input is accepted. */
export const ensureReferencesExist = async (
  model: Model<any>,
  ids: string | string[] | null | undefined,
  message: string
): Promise<void> => {
  const unique = [...new Set(([] as string[]).concat(ids ?? []))]
  if (unique.length === 0) return

  const found = await model.countDocuments({ _id: { $in: unique } })
  if (found !== unique.length) {
    throw CreateError(404, message)
  }
}
