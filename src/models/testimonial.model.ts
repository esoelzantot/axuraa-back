import { Rating } from '@enums/rating.enums.js'
import mongoose, { Schema } from 'mongoose'

import { localizedText } from '@interfaces/localizedText.interface.js'
import { ITestimonial } from '@interfaces/testimonial.interface.js'

const testimonialSchema = new Schema<ITestimonial>(
  {
    client_id: {
      type: Schema.Types.ObjectId,
      ref: 'Client',
      default: null
    },
    project_id: {
      type: Schema.Types.ObjectId,
      ref: 'Project',
      default: null
    },
    rating: {
      type: Number,
      enum: [...Object.values(Rating)],
      default: Rating.eight
    },
    message: {
      type: localizedText
    }
  },
  { timestamps: true }
)

// Indexes
testimonialSchema.index({ client_id: 1 }) // للبحث بشهادات العميل
testimonialSchema.index({ project_id: 1 }) // للبحث بشهادات المشروع
testimonialSchema.index({ rating: -1 }) // للترتيب حسب التقييم
testimonialSchema.index({ client_id: 1, project_id: 1 }) // Compound index للبحث المشترك
testimonialSchema.index({ createdAt: -1 }) // للترتيب حسب تاريخ الإنشاء

const Testimonial = mongoose.model<ITestimonial>(
  'Testimonial',
  testimonialSchema
)
export default Testimonial
