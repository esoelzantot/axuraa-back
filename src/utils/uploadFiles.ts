import crypto from 'crypto'
import path from 'path'
import CreateError from 'http-errors'
import multer from 'multer'

import { CloudinaryStorage } from '@utils/cloudinaryStorage.js'

const generatePublicId = (file: Express.Multer.File) => {
  // Cloudinary rejects some characters (? & # \ % < >) in public ids
  const name =
    path
      .parse(file.originalname)
      .name.replace(/[^\p{L}\p{N}_-]+/gu, '-')
      .slice(0, 80) || 'image'
  const hash = crypto.randomBytes(6).toString('hex')
  return `${name}-${hash}`
}

const createImageUpload = (folder: string, maxSize: number) => {
  const storage = new CloudinaryStorage((file) => ({
    folder,
    public_id: generatePublicId(file),
    resource_type: 'image',
    format: 'png',
    transformation: [
      { width: maxSize, height: maxSize, crop: 'limit' },
      { quality: 'auto' },
      { fetch_format: 'auto' }
    ]
  }))

  return multer({
    storage,
    limits: {
      fileSize: 5 * 1024 * 1024, // 5MB max
      files: 1
    },
    fileFilter: (req, file, cb) => {
      const allowed = ['image/jpeg', 'image/png', 'image/webp']
      if (!allowed.includes(file.mimetype)) {
        return cb(CreateError(400, 'Only JPG, PNG, WEBP images are allowed'))
      }
      cb(null, true)
    }
  })
}

// Folders must stay under Axuraa/, see utils/images.ts
export const projectImageUpload = createImageUpload('Axuraa/projects', 1920)
export const clientImageUpload = createImageUpload('Axuraa/clients', 800)
export const teamImageUpload = createImageUpload('Axuraa/team', 800)

export const siteImageUpload = createImageUpload('Axuraa/site', 1920)

const iconUpload = createImageUpload('Axuraa/features/icons', 300)

export default iconUpload
