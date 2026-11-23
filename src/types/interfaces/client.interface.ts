import { Document } from 'mongoose'

import { ILocalizedText } from './localizedText.interface.js'

export interface IClient extends Document {
  name: string | ILocalizedText
  company_name?: string | ILocalizedText
  email?: string
  phone_number?: string
  country?: string | ILocalizedText
  description?: string | ILocalizedText
  social_media?: string[]
  image_url?: string
  project_count?: number
  createdAt: Date
  updatedAt: Date
}
