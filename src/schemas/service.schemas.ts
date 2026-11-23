import Joi from '@constants/joi.constant.js'
import { ServiceType } from '@enums/service.enums.js'

const whatWeDoSchema = Joi.Object.keys({
  description: Joi.LocalizedText.required(),
  units: Joi.Array.items(Joi.LocalizedText).optional()
})

const createServiceSchema = Joi.Object.keys({
  icon: Joi.String.required(),
  title: Joi.LocalizedText.required(),
  subtitle: Joi.LocalizedText.optional(),
  description: Joi.LocalizedText.required(),
  what_we_do: whatWeDoSchema.required(),
  technologies_used: Joi.Array.items(Joi.ObjectId).optional(),
  description_features: Joi.LocalizedText.optional(),
  // description_stories: Joi.LocalizedText.optional(),
  type: Joi.String.valid(
    ...Object.values(ServiceType).map((s) => s.key)
  ).required(),
  is_active: Joi.Boolean.optional()
})

const updateServiceSchema = Joi.Object.keys({
  icon: Joi.String.optional(),
  title: Joi.LocalizedText.optional(),
  subtitle: Joi.LocalizedText.optional(),
  description: Joi.LocalizedText.optional(),
  what_we_do: whatWeDoSchema.optional(),
  technologies_used: Joi.Array.items(Joi.ObjectId).optional(),
  // description_stories: Joi.LocalizedText.optional(),
  type: Joi.String.valid(
    ...Object.values(ServiceType).map((s) => s.key)
  ).optional(),
  is_active: Joi.Boolean.optional()
}).min(1)
export default {
  createServiceSchema,
  updateServiceSchema
}
