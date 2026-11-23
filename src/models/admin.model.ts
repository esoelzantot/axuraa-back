import { AdminRole } from '@enums/admin.enums.js'
import mongoose, { Schema } from 'mongoose'

import { IAdmin } from '@interfaces/admin.interface.js'

const adminSchema = new Schema<IAdmin>(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    password: {
      type: String,
      required: true,
      select: false // Don't include password in queries by default
    },
    // Tokens issued before this moment are rejected
    passwordChangedAt: {
      type: Date,
      select: false
    },
    role: {
      type: String,
      enum: Object.values(AdminRole),
      default: AdminRole.EDITOR,
      required: true
    }
  },
  { timestamps: true }
)

const Admin = mongoose.model<IAdmin>('Admin', adminSchema)
export default Admin
