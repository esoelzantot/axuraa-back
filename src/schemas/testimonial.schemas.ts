import Joi from '@constants/joi.constant.js'

const createTestimonialSchema = Joi.Object.keys({
  client_id: Joi.ObjectId.optional().allow(null),
  project_id: Joi.ObjectId.optional().allow(null),
  rating: Joi.Rating.optional(),
  message: Joi.LocalizedText.required()
})

const updateTestimonialSchema = Joi.Object.keys({
  client_id: Joi.ObjectId.optional().allow(null),
  project_id: Joi.ObjectId.optional().allow(null),
  rating: Joi.Rating.optional(),
  message: Joi.LocalizedText.optional()
}).min(1)

export default {
  createTestimonialSchema,
  updateTestimonialSchema
}
