import { v2 as cloudinary } from 'cloudinary'
import CreateError from 'http-errors'

import logger from '@utils/logger.js'

const UPLOAD_ROOT = 'Axuraa/'

/**
 * Returns the Cloudinary public id, including its folders. Returns null for
 * anything this application did not upload, so foreign images are never deleted.
 */
export const getPublicId = (url: string): string | null => {
  let parsed: URL
  try {
    parsed = new URL(url)
  } catch {
    return null
  }
  if (parsed.hostname !== 'res.cloudinary.com') return null

  const match = /^\/([^/]+)\/image\/upload\/(?:.*?\/)?v\d+\/(.+)\.[^./]+$/.exec(
    parsed.pathname
  )
  if (!match || match[1] !== cloudinary.config().cloud_name) return null

  try {
    const publicId = decodeURIComponent(match[2])
    return publicId.startsWith(UPLOAD_ROOT) ? publicId : null
  } catch {
    return null
  }
}

/** A leftover image must not fail the request, so errors are only logged */
const destroyImage = async (publicId: string): Promise<void> => {
  try {
    await cloudinary.uploader.destroy(publicId)
  } catch (error: any) {
    logger.warn(`Could not delete image ${publicId}: ${error?.message}`)
  }
}

interface ReplaceImageOptions<C, S> {
  file: Express.Multer.File
  notFoundMessage: string
  findCurrent: () => Promise<C | null>
  getUrl: (current: C) => string | null | undefined
  save: (url: string) => Promise<S | null>
}

/**
 * Stores the uploaded image on a record. The old image is deleted only after
 * the record is saved, and the new one is deleted if saving fails.
 */
export const replaceImage = async <C, S>({
  file,
  notFoundMessage,
  findCurrent,
  getUrl,
  save
}: ReplaceImageOptions<C, S>): Promise<S> => {
  let oldUrl: string | null | undefined
  let saved: S | null

  try {
    const current = await findCurrent()
    if (!current) throw CreateError(404, notFoundMessage)
    oldUrl = getUrl(current)

    saved = await save(file.path)
    if (!saved) throw CreateError(404, notFoundMessage)
  } catch (error) {
    await destroyImage(file.filename)
    throw error
  }

  const oldPublicId = oldUrl ? getPublicId(oldUrl) : null
  if (oldPublicId && oldPublicId !== file.filename) {
    await destroyImage(oldPublicId)
  }
  return saved
}
