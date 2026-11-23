import Joi from '@constants/joi.constant.js'
import { ProjectStatus } from '@enums/project.enums.js'

const caseStudyResultSchema = Joi.Object.keys({
  value: Joi.FlexibleText.required(),
  description: Joi.LocalizedText.required()
})

const createProjectSchema = Joi.Object.keys({
  title: Joi.LocalizedText.required(),
  subTitle: Joi.LocalizedText.required(),
  project_manager: Joi.FlexibleText.required(),
  overview: Joi.LocalizedText.optional().allow(null),
  // technology_stack: Joi.Array.items(Joi.String).optional(),
  case_study_results: Joi.Array.items(caseStudyResultSchema).optional(),
  client_id: Joi.ObjectId.optional().allow(null),
  team_members: Joi.Array.items(Joi.ObjectId).optional(),
  status: Joi.String.valid(
    ...Object.values(ProjectStatus).map((s) => s.key)
  ).optional(),
  url_deployment: Joi.URI.optional().allow(null),
  location: Joi.FlexibleText.optional(),
  start_work: Joi.DateISO.required(),
  end_work: Joi.DateISO.optional().allow(null)
})

const updateProjectSchema = Joi.Object.keys({
  title: Joi.LocalizedText.optional(),
  subTitle: Joi.LocalizedText.optional(),
  main_image_url: Joi.URI.optional().allow(null),
  client_id: Joi.ObjectId.optional().allow(null),
  project_manager: Joi.FlexibleText.optional(),
  second_image_url: Joi.URI.optional().allow(null),
  overview: Joi.LocalizedText.optional().allow(null),
  // technology_stack: Joi.Array.items(Joi.String).optional(),
  case_study_results: Joi.Array.items(caseStudyResultSchema).optional(),
  team_members: Joi.Array.items(Joi.ObjectId).optional(),
  status: Joi.String.valid(
    ...Object.values(ProjectStatus).map((s) => s.key)
  ).optional(),
  url_deployment: Joi.URI.optional().allow(null),
  location: Joi.FlexibleText.optional().allow(null),
  start_work: Joi.DateISO.optional(),
  end_work: Joi.DateISO.optional().allow(null)
}).min(1)

export default {
  createProjectSchema,
  updateProjectSchema
}
