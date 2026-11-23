import { TeamMemberStatusType } from '@enums/team.enums.js'
import { Document, Types } from 'mongoose'

import { ILocalizedText } from './localizedText.interface.js'

export interface ITeamMember extends Document {
  name: string | ILocalizedText
  email?: string
  phone_number?: string
  role_id: Types.ObjectId // ref Role
  bio?: string | ILocalizedText
  image_url?: string
  status?: TeamMemberStatusType
  is_displayed_in_website: boolean
  technologies_used: Types.ObjectId[] // refs Technology
  start_at?: Date
  createdAt: Date
  updatedAt: Date
}
