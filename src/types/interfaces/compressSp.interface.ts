import { CompressSPPriorityType } from '@enums/compressSP.enums.js'
import { Document, Types } from 'mongoose'

export interface ICompressSP extends Document {
  services_id: Types.ObjectId
  projects_id: Types.ObjectId
  priority: CompressSPPriorityType
  createdAt: Date
  updatedAt: Date
}
