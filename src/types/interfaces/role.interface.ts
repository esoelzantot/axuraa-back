import { RoleLevelType } from '@enums/role.enums.js'
import { Document } from 'mongoose'

export interface IRole extends Document {
  title: string
  level: RoleLevelType
  description?: string
  createdAt: Date
  updatedAt: Date
}
