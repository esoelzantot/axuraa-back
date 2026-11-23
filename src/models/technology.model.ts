import { TechnologyType } from '@enums/technology.enums.js'
import mongoose, { Schema } from 'mongoose'

import { ITechnology } from '@interfaces/technology.interface.js'

const technologySchema = new Schema<ITechnology>(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    type: {
      type: String,
      required: true,
      trim: true,
      enum: [...Object.values(TechnologyType)]
    },
    version: {
      type: String,
      trim: true,
      default: null
    },
    description: {
      type: Schema.Types.Mixed,
      default: null
    }
  },
  { timestamps: true }
)

// Indexes
technologySchema.index({ name: 1 }, { unique: true }) // unique index للاسم
technologySchema.index({ type: 1 }) // للفلترة حسب النوع
technologySchema.index({ name: 'text' }) // للبحث النصي
technologySchema.index({ type: 1, name: 1 }) // Compound index

const Technology = mongoose.model<ITechnology>('Technology', technologySchema)
export default Technology
