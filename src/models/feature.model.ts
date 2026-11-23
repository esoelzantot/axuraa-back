import mongoose, { Schema } from 'mongoose'

import { IFeature } from '@interfaces/feature.interface.js'
import { localizedText } from '@interfaces/localizedText.interface.js'

const featureSchema = new Schema<IFeature>(
  {
    title: {
      type: localizedText,
      required: true
    },
    description: {
      type: localizedText,
      required: true
    },
    icon: {
      type: String,
      default: null
    },
    SP_id: { type: Schema.Types.ObjectId, required: true },
    SP_type: { type: String, required: true, enum: ['Service', 'Project'] }
  },
  { timestamps: true }
)

// Indexes
featureSchema.index({ SP_id: 1 }) // للبحث السريع بخصائص الخدمة
featureSchema.index({ 'title.en': 'text', 'title.ar': 'text' }) // للبحث النصي في العنوان
featureSchema.index({ SP_id: 1, createdAt: -1 }) // Compound index للترتيب

const Feature = mongoose.model<IFeature>('Feature', featureSchema)
export default Feature
