import { RoleLevel } from '@enums/role.enums.js'
import mongoose, { Schema } from 'mongoose'

import { IRole } from '@interfaces/role.interface.js'

const roleSchema = new Schema<IRole>(
  {
    title: {
      type: Schema.Types.Mixed,
      required: true,
      trim: true,
      unique: true
    },
    level: {
      type: Number,
      required: true,
      enum: [...Object.values(RoleLevel)],
      default: RoleLevel.founder
    },
    description: {
      type: Schema.Types.Mixed,
      default: null
    }
  },
  { timestamps: true }
)

// Indexes
roleSchema.index({ level: 1 }) // للفلترة والترتيب حسب المستوى

const Role = mongoose.model<IRole>('Role', roleSchema)
export default Role
