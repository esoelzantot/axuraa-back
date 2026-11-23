import { ServiceType } from '@enums/service.enums.js'
import mongoose, { Schema } from 'mongoose'

import { localizedText } from '@interfaces/localizedText.interface.js'
import {
  IService,
  IServicePackage,
  IWhatWeDo
} from '@interfaces/service.interface.js'

const whatWeDoSubSchema = new Schema<IWhatWeDo>(
  {
    description: {
      type: localizedText,
      required: true
    },
    units: {
      type: [localizedText],
      default: []
    }
  },
  { _id: false }
)

const packageSubSchema = new Schema<IServicePackage>(
  {
    title: { type: localizedText, required: true },
    description: { type: localizedText },
    price: { type: localizedText },
    features: { type: [localizedText], default: [] },
    is_popular: { type: Boolean, default: false }
  },
  { _id: false }
)

const serviceSchema = new Schema<IService>(
  {
    icon: {
      type: String,
      required: true,
      trim: true
    },
    title: {
      type: localizedText,
      required: true
    },
    subtitle: {
      type: localizedText
    },
    description: {
      type: localizedText,
      required: true
    },
    what_we_do: {
      type: whatWeDoSubSchema,
      required: true,
      default: () => ({
        description: { en: '' },
        units: []
      })
    },
    technologies_used: {
      type: [
        {
          type: Schema.Types.ObjectId,
          ref: 'Technology'
        }
      ],
      default: []
    },
    // Intro texts of the features, success stories and packages sections
    description_features: {
      type: localizedText
    },
    description_stories: {
      type: localizedText
    },
    description_packages: {
      type: localizedText
    },
    // Shown in array order
    packages: {
      type: [packageSubSchema],
      default: []
    },
    type: {
      type: String,
      required: true,
      enum: [...Object.values(ServiceType).map((s) => s.key)]
    },
    is_active: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
)

// Indexes
serviceSchema.index({ type: 1 }) // للفلترة حسب نوع الخدمة
serviceSchema.index({ is_active: 1 }) // للفلترة حسب الحالة
serviceSchema.index({ 'title.en': 'text', 'title.ar': 'text' }) // للبحث النصي في العنوان
serviceSchema.index({ technologies_used: 1 }) // للبحث بالتقنيات المستخدمة
serviceSchema.index({ type: 1, is_active: 1 }) // Compound index للفلترة المشتركة

serviceSchema.virtual('projects', {
  ref: 'CompressSP',
  localField: '_id',
  foreignField: 'services_id'
})

serviceSchema.virtual('features', {
  ref: 'Feature',
  localField: '_id',
  foreignField: 'SP_id'
})

const Service = mongoose.model<IService>('Service', serviceSchema)
export default Service
