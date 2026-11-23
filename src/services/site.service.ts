import { createRequire } from 'module'
import SiteContent from '@models/siteContent.model.js'
import { Request } from 'express'
import CreateError from 'http-errors'

import { wantsAllLanguages } from '@utils/publicData.js'
import { localizeData } from '@utils/rewriteLocalize.js'

const require = createRequire(import.meta.url)

// Shown until an admin saves the section for the first time
const DEFAULTS = {
  partners: require('../constants/homePartners.json'),
  trackRecord: require('../constants/homeTrackRecord.json'),
  history: require('../constants/aboutHistory.json'),
  contact: require('../constants/contactInfo.json')
}

export type SiteSection = keyof typeof DEFAULTS

const TEXT = 'text:'

const getSection = async (req: Request, section: SiteSection): Promise<any> => {
  const saved = await SiteContent.findOne({ key: `section:${section}` }).lean()
  const data = saved?.value ?? DEFAULTS[section]
  return wantsAllLanguages(req) ? data : localizeData(data, (req as any).lang)
}

const updateSection = async (
  req: Request,
  section: SiteSection
): Promise<any> => {
  const saved = await SiteContent.findOneAndUpdate(
    { key: `section:${section}` },
    { value: req.body },
    { upsert: true, new: true }
  ).lean()
  return {
    status: 'success',
    message: 'Site section updated successfully',
    data: saved?.value
  }
}

const isEmpty = (value: any): boolean =>
  value === undefined || value === null || value === ''

const getContent = async (req: Request): Promise<any> => {
  const docs = await SiteContent.find({ key: /^text:/ }).lean()
  const lang = (req as any).lang
  const data: Record<string, unknown> = {}
  for (const { key, value } of docs) {
    const name = key.slice(TEXT.length)
    if (wantsAllLanguages(req)) data[name] = value
    // A missing translation is left out, so the site shows its own text
    else if (!isEmpty(value?.[lang])) data[name] = value[lang]
  }
  return {
    status: 'success',
    message: 'Site content retrieved successfully',
    data
  }
}

const updateContent = async (req: Request): Promise<any> => {
  const entries: { key: string; value: any }[] = req.body.entries
  if (new Set(entries.map((e) => e.key)).size !== entries.length) {
    throw CreateError(400, 'Duplicate content key')
  }
  await SiteContent.bulkWrite(
    entries.map(({ key, value }) =>
      value === null
        ? { deleteOne: { filter: { key: TEXT + key } } }
        : {
            updateOne: {
              filter: { key: TEXT + key },
              update: { $set: { value } },
              upsert: true
            }
          }
    )
  )
  return { status: 'success', message: 'Site content updated successfully' }
}

const uploadImage = (req: Request): any => {
  if (!req.file) throw CreateError(400, 'No image uploaded')
  return {
    status: 'success',
    message: 'Image uploaded successfully',
    data: { url: req.file.path }
  }
}

export default {
  getSection,
  updateSection,
  getContent,
  updateContent,
  uploadImage
}
