import { AdminRoleType } from '@enums/admin.enums.js'
import { Document } from 'mongoose'

export interface IAdmin extends Document {
  name: string
  email: string
  password: string
  passwordChangedAt?: Date
  role: AdminRoleType
  createdAt: Date
  updatedAt: Date
}

export interface IJWTPayload {
  adminId: string
  iat?: number
  email: string
  role: AdminRoleType
}
