import { ServiceTypeKind } from '@enums/service.enums.js'
import { Document, Types } from 'mongoose'

import { ILocalizedText } from './localizedText.interface.js'

export interface IWhatWeDo {
  description: ILocalizedText
  units: ILocalizedText[]
}

export interface IService extends Document {
  icon: string
  title: ILocalizedText
  subtitle?: ILocalizedText
  description: ILocalizedText
  what_we_do: IWhatWeDo
  technologies_used: Types.ObjectId[]
  // description_stories?: ILocalizedText
  type: ServiceTypeKind
  is_active: boolean
  createdAt: Date
  updatedAt: Date
}
