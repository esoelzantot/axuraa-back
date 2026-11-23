import { Request } from 'express'
import CreateError from 'http-errors'
import { Model } from 'mongoose'

const DEFAULT_LIMIT = 20
const MAX_LIMIT = 100

export interface ListOptions {
  filter: Record<string, unknown>
  page?: number
  limit?: number
}

const parsePositive = (value: unknown, name: string): number | undefined => {
  if (value === undefined) return undefined
  const number = Number(value)
  if (
    typeof value !== 'string' ||
    !Number.isSafeInteger(number) ||
    number < 1 ||
    number > 1_000_000
  ) {
    throw CreateError(400, `${name} must be a positive number`)
  }
  return number
}

/** Pagination is opt-in: without page or limit the whole list is returned */
export const getListOptions = (
  req: Request,
  filter: Record<string, unknown> = {}
): ListOptions => {
  const page = parsePositive(req.query.page, 'page')
  const limit = parsePositive(req.query.limit, 'limit')
  if (page === undefined && limit === undefined) return { filter }

  return {
    filter,
    page: page ?? 1,
    limit: Math.min(limit ?? DEFAULT_LIMIT, MAX_LIMIT)
  }
}

export const findList = (model: Model<any>, options: ListOptions): any => {
  const query = model.find(options.filter)
  if (!options.page || !options.limit) return query
  return query
    .sort({ _id: 1 }) // pages need a stable order
    .skip((options.page - 1) * options.limit)
    .limit(options.limit)
}

export const getPaginationInfo = async (
  model: Model<any>,
  { filter, page, limit }: ListOptions
): Promise<Record<string, unknown>> => {
  if (!page || !limit) return {}
  const total = await model.countDocuments(filter)
  return {
    pagination: { page, limit, total, pages: Math.ceil(total / limit) }
  }
}
