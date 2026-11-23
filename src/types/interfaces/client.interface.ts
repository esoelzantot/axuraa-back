import { Document } from 'mongoose'

export interface IClient extends Document {
  name: string
  company_name?: string
  email?: string
  phone_number?: string
  country?: string
  description?: string
  social_media?: string[]
  image_url?: string
  project_count?: number
  createdAt: Date
  updatedAt: Date
}
