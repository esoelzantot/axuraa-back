import mongoose, { Schema } from 'mongoose'

import { IClient } from '@interfaces/client.interface.js'

const clientSchema = new Schema<IClient>(
  {
    name: {
      type: String,
      trim: true,
      default: null
    },
    company_name: {
      type: String,
      trim: true,
      default: null
    },
    // No null default: the sparse unique index skips missing values, not null
    email: {
      type: String,
      lowercase: true,
      trim: true
    },
    phone_number: {
      type: String,
      trim: true,
      default: null
    },
    country: {
      type: String,
      trim: true,
      default: null
    },
    description: {
      type: String,
      trim: true,
      default: null
    },
    social_media: {
      type: [String],
      default: []
    },
    image_url: {
      type: String,
      default: null
    },
    project_count: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
)

// Indexes
clientSchema.index({ email: 1 }, { unique: true, sparse: true }) // unique index للبريد (sparse لأن email optional)
clientSchema.index({ name: 'text', company_name: 'text' }) // للبحث النصي
clientSchema.index({ company_name: 1 }) // للبحث باسم الشركة
clientSchema.index({ project_count: -1 }) // للترتيب حسب عدد المشاريع
clientSchema.index({ createdAt: -1 }) // للترتيب حسب تاريخ الإنشاء

clientSchema.virtual('projects', {
  ref: 'Project',
  localField: '_id',
  foreignField: 'client_id'
})

clientSchema.virtual('testimonials', {
  ref: 'Testimonial',
  localField: '_id',
  foreignField: 'client_id'
})

const Client = mongoose.model<IClient>('Client', clientSchema)
export default Client
