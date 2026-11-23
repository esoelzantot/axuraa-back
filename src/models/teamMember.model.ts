import { TeamMemberStatus } from '@enums/team.enums.js'
import mongoose, { Schema } from 'mongoose'

import { ITeamMember } from '@interfaces/teamMember.interface.js'

const teamMemberSchema = new Schema<ITeamMember>(
  {
    name: {
      type: Schema.Types.Mixed,
      required: true,
      trim: true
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
    role_id: {
      type: Schema.Types.ObjectId,
      ref: 'Role',
      required: true
    },
    bio: {
      type: Schema.Types.Mixed,
      default: null
    },
    image_url: {
      type: String,
      default: null
    },
    status: {
      type: String,
      enum: [...Object.values(TeamMemberStatus)],
      default: TeamMemberStatus.active
    },
    is_displayed_in_website: {
      type: Boolean,
      default: false
    },
    technologies_used: {
      type: [
        {
          type: Schema.Types.ObjectId,
          ref: 'Technology'
        }
      ],
      default: []
    },
    start_at: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
)

// Indexes
teamMemberSchema.index({ email: 1 }, { unique: true, sparse: true }) // unique index للبريد (sparse لأن email optional)
teamMemberSchema.index({ role_id: 1 }) // للبحث السريع بأعضاء الفريق حسب الدور
teamMemberSchema.index({ status: 1 }) // للفلترة حسب الحالة
teamMemberSchema.index({ technologies_used: 1 }) // للبحث بالتقنيات المستخدمة
teamMemberSchema.index({ role_id: 1, status: 1 }) // Compound index للفلترة المشتركة
teamMemberSchema.index({ name: 'text' }) // للبحث النصي في الاسم
teamMemberSchema.index({ createdAt: -1 }) // للترتيب حسب تاريخ الإنشاء

teamMemberSchema.virtual('projects', {
  ref: 'Project',
  localField: '_id',
  foreignField: 'team_members'
})

const TeamMember = mongoose.model<ITeamMember>('TeamMember', teamMemberSchema)
export default TeamMember
