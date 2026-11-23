import Joi from '@constants/joi.constant.js'

const createClientSchema = Joi.Object.keys({
  name: Joi.FlexibleText.optional(),
  company_name: Joi.FlexibleText.optional(),
  email: Joi.Email.optional(),
  social_media: Joi.Array.items(Joi.URI).optional(),
  phone_number: Joi.PhoneNumber.optional(),
  country: Joi.FlexibleText.optional(),
  description: Joi.FlexibleText.optional(),
  image_url: Joi.URI.optional(),
  project_count: Joi.Number.min(0).optional()
}).or('name', 'company_name')

const updateClientSchema = Joi.Object.keys({
  name: Joi.FlexibleText.optional().allow(null),
  company_name: Joi.FlexibleText.optional().allow(null),
  email: Joi.Email.optional().allow(null),
  social_media: Joi.Array.items(Joi.URI).optional(),
  phone_number: Joi.PhoneNumber.optional().allow(null),
  country: Joi.FlexibleText.optional().allow(null),
  description: Joi.FlexibleText.optional().allow(null),
  image_url: Joi.URI.optional().allow(null),
  project_count: Joi.Number.min(0).optional()
}).min(1)

export default {
  createClientSchema,
  updateClientSchema
}
