import { ServiceTypeKind } from '@enums/service.enums.js'
import { Document, Types } from 'mongoose'

import { ILocalizedText } from './localizedText.interface.js'

export interface IWhatWeDo {
  description: ILocalizedText
  units: ILocalizedText[]
}

export interface IServicePackage {
  title: ILocalizedText
  description?: ILocalizedText
  price?: ILocalizedText
  features: ILocalizedText[]
  is_popular: boolean
}

export interface IService extends Document {
  icon: string
  title: ILocalizedText
  subtitle?: ILocalizedText
  description: ILocalizedText
  what_we_do: IWhatWeDo
  technologies_used: Types.ObjectId[]
  description_features?: ILocalizedText
  description_stories?: ILocalizedText
  description_packages?: ILocalizedText
  packages: IServicePackage[]
  type: ServiceTypeKind
  is_active: boolean
  createdAt: Date
  updatedAt: Date
}
