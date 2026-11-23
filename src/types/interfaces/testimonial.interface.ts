import { RatingType } from '@enums/rating.enums.js'
import { Document, Types } from 'mongoose'

import { ILocalizedText } from './localizedText.interface.js'

export interface ITestimonial extends Document {
  client_id?: Types.ObjectId
  project_id?: Types.ObjectId
  rating: RatingType
  message?: ILocalizedText
  createdAt: Date
  updatedAt: Date
}
