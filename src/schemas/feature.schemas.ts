import Joi from '@constants/joi.constant.js'
import { FeatureSP } from '@enums/feature.enum.js'

const createFeatureSchema = Joi.Object.keys({
  title: Joi.LocalizedText.required(),
  description: Joi.LocalizedText.required(),
  icon: Joi.String.optional(),
  SP_id: Joi.ObjectId.required(),
  SP_type: Joi.String.valid(...Object.values(FeatureSP)).required()
})

const updateFeatureSchema = Joi.Object.keys({
  title: Joi.LocalizedText.optional(),
  description: Joi.LocalizedText.optional(),
  icon: Joi.String.optional().allow(null),
  SP_id: Joi.ObjectId.optional(),
  SP_type: Joi.String.valid(...Object.values(FeatureSP)).optional()
}).min(1)

export default {
  createFeatureSchema,
  updateFeatureSchema
}
