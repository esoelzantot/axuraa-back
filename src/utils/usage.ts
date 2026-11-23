import CreateError from 'http-errors'
import { Model } from 'mongoose'

interface Usage {
  model: Model<any>
  filter: Record<string, unknown>
  label: string
}

/** Throws 409 when other records still refer to the one being deleted */
export const ensureNotInUse = async (usages: Usage[]): Promise<void> => {
  for (const { model, filter, label } of usages) {
    if (await model.exists(filter)) {
      throw CreateError(409, `Cannot delete: still used by ${label}`)
    }
  }
}
