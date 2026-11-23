import { ProjectStatus } from '@enums/project.enums.js'
import mongoose, { Schema } from 'mongoose'

import { localizedText } from '@interfaces/localizedText.interface.js'
import { ICaseStudyResult, IProject } from '@interfaces/project.interface.js'

const caseStudyResultSubSchema = new Schema<ICaseStudyResult>(
  {
    description: {
      type: localizedText
    },
    value: {
      type: String,
      required: true
    }
  },
  { _id: false }
)

const projectSchema = new Schema<IProject>(
  {
    title: {
      type: localizedText,
      required: true
    },
    main_image_url: {
      type: String,
      default: null
    },
    client_id: {
      type: Schema.Types.ObjectId,
      ref: 'Client'
    },
    project_manager: {
      type: String,
      default: null
    },
    second_image_url: {
      type: String,
      default: null
    },
    overview: {
      type: localizedText
    },
    // technology_stack: {
    //   type: [String],
    //   default: []
    // },
    case_study_results: {
      type: [caseStudyResultSubSchema],
      default: []
    },
    team_members: {
      type: [
        {
          type: Schema.Types.ObjectId,
          ref: 'TeamMember'
        }
      ],
      default: []
    },
    status: {
      type: String,
      enum: [...Object.values(ProjectStatus).map((s) => s.key)],
      default: ProjectStatus.planned.key
    },
    subTitle: {
      type: localizedText,
      required: true
    },
    url_deployment: {
      type: String,
      default: null
    },
    location: {
      type: String,
      default: null
    },
    start_work: {
      type: Date,
      default: null
    },
    end_work: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
)

// Indexes
projectSchema.index({ client_id: 1 }) // للبحث السريع بمشاريع العميل
projectSchema.index({ status: 1 }) // للفلترة حسب الحالة
projectSchema.index({ 'title.en': 'text', 'title.ar': 'text' }) // للبحث النصي في العنوان
projectSchema.index({ start_work: 1, end_work: 1 }) // للبحث بالتواريخ
projectSchema.index({ team_members: 1 }) // للبحث بمشاريع عضو الفريق
projectSchema.index({ createdAt: -1 }) // للترتيب حسب تاريخ الإنشاء

projectSchema.virtual('services', {
  ref: 'CompressSP',
  localField: '_id',
  foreignField: 'projects_id'
})

projectSchema.virtual('testimonials', {
  ref: 'Testimonial',
  localField: '_id',
  foreignField: 'project_id'
})

projectSchema.virtual('features', {
  ref: 'Feature',
  localField: '_id',
  foreignField: 'SP_id'
})

const Project = mongoose.model<IProject>('Project', projectSchema)
export default Project
