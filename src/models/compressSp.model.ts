import { CompressSPPriority } from '@enums/compressSP.enums.js'
import mongoose, { Schema } from 'mongoose'

import { ICompressSP } from '@interfaces/compressSp.interface.js'

const compressSPSchema = new Schema<ICompressSP>(
  {
    services_id: {
      type: Schema.Types.ObjectId,
      ref: 'Service',
      required: true
    },
    projects_id: {
      type: Schema.Types.ObjectId,
      ref: 'Project',
      required: true
    },
    priority: {
      type: Number,
      enum: [...Object.values(CompressSPPriority)],
      default: CompressSPPriority.one
    }
  },
  { timestamps: true }
)

// Indexes
compressSPSchema.index({ services_id: 1 }) // للبحث بالخدمة
compressSPSchema.index({ projects_id: 1 }) // للبحث بالمشروع
compressSPSchema.index({ priority: -1 }) // للترتيب حسب الأولوية
compressSPSchema.index({ services_id: 1, projects_id: 1 }, { unique: true }) // Compound unique index لمنع التكرار
compressSPSchema.index({ services_id: 1, priority: -1 }) // Compound index للبحث والترتيب

const CompressSP = mongoose.model<ICompressSP>('CompressSP', compressSPSchema)
export default CompressSP
