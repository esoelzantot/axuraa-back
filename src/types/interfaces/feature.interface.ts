import { FeatureSPType } from '@enums/feature.enum.js'
import { Document, Types } from 'mongoose'

import { ILocalizedText } from './localizedText.interface.js'

export interface IFeature extends Document {
  title: ILocalizedText
  description: ILocalizedText
  icon?: string
  SP_id: Types.ObjectId
  SP_type: FeatureSPType
  createdAt: Date
  updatedAt: Date
}
