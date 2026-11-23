import { TechnologyTypeName } from '@enums/technology.enums.js'
import { Document } from 'mongoose'

export interface ITechnology extends Document {
  name: string
  type?: TechnologyTypeName // Frontend, Backend, AI, etc.
  version?: string
  description?: string
  createdAt: Date
  updatedAt: Date
}
