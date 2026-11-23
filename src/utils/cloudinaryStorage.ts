import { v2 as cloudinary, UploadApiOptions } from 'cloudinary'
import { Request } from 'express'
import { StorageEngine } from 'multer'

import logger from '@utils/logger.js'

type GetOptions = (file: Express.Multer.File) => UploadApiOptions

/** Streams multer uploads to Cloudinary */
export class CloudinaryStorage implements StorageEngine {
  constructor(private getOptions: GetOptions) {}

  _handleFile(
    req: Request,
    file: Express.Multer.File,
    callback: (error?: any, info?: Partial<Express.Multer.File>) => void
  ): void {
    const upload = cloudinary.uploader.upload_stream(
      this.getOptions(file),
      (error, result) => {
        if (error || !result) {
          return callback(error ?? new Error('Image upload failed'))
        }
        callback(null, {
          path: result.secure_url,
          filename: result.public_id,
          size: result.bytes
        })
      }
    )
    file.stream.on('error', (error) => upload.destroy(error))
    file.stream.pipe(upload)
  }

  _removeFile(
    req: Request,
    file: Express.Multer.File,
    callback: (error: Error | null) => void
  ): void {
    if (!file.filename) return callback(null)
    cloudinary.uploader
      .destroy(file.filename)
      .catch((error: any) => {
        logger.warn(`Could not delete ${file.filename}: ${error?.message}`)
      })
      .finally(() => callback(null))
  }
}
