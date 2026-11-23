import { TechnologyTypeName } from '@enums/technology.enums.js'
import { Document } from 'mongoose'

import { ILocalizedText } from './localizedText.interface.js'

export interface ITechnology extends Document {
  name: string
  type?: TechnologyTypeName // Frontend, Backend, AI, etc.
  version?: string
  description?: string | ILocalizedText
  createdAt: Date
  updatedAt: Date
}
