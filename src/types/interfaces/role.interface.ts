import { RoleLevelType } from '@enums/role.enums.js'
import { Document } from 'mongoose'

import { ILocalizedText } from './localizedText.interface.js'

export interface IRole extends Document {
  title: string | ILocalizedText
  level: RoleLevelType
  description?: string | ILocalizedText
  createdAt: Date
  updatedAt: Date
}
