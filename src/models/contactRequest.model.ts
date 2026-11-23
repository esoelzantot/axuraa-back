import { ContactServicesInterest, ContactStatus } from '@enums/contact.enums.js'
import mongoose, { Schema } from 'mongoose'

import { IContactRequest } from '@interfaces/contactRequest.interface.js'

const contactRequestSchema = new Schema<IContactRequest>(
  {
    full_name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      lowercase: true,
      trim: true,
      default: null
    },
    phone_number: {
      type: String,
      trim: true,
      default: null
    },
    message: {
      type: String,
      default: null
    },
    services_interest: {
      type: [String],
      required: true,
      enum: [...Object.values(ContactServicesInterest).map((s) => s.key)],
      default: []
    },
    status: {
      type: String,
      enum: [...Object.values(ContactStatus)],
      default: ContactStatus.new
    }
  },
  { timestamps: { createdAt: true, updatedAt: true } }
)

// Indexes
contactRequestSchema.index({ email: 1 }) // للبحث بالبريد الإلكتروني
contactRequestSchema.index({ createdAt: -1 }) // للترتيب حسب تاريخ الإنشاء
contactRequestSchema.index({ services_interest: 1 }) // للبحث باهتمامات الخدمات
contactRequestSchema.index({ email: 1, createdAt: -1 }) // Compound index

const ContactRequest = mongoose.model<IContactRequest>(
  'ContactRequest',
  contactRequestSchema
)
export default ContactRequest
